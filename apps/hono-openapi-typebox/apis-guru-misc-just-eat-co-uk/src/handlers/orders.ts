import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  _4XXErrorSchemaSchema,
  CreateRestaurantCompensationQuerySchema,
  LateOrderCompensationRestaurantResolutionSchema,
  LateOrderRestaurantResponseSchema,
  BulkDeliveryDetailsListSchema,
  DeliveryDetailsSchema,
  DeliveryDriverAssignedDetailsSchema,
  DeliveryDriverDetailsWithEtaSchema,
  DeliveryDriverLocationSchema,
  DeliveryDriverUnassignedDetailsSchema,
  EtaEstimateSchema,
  ExtensibleObjectSchema,
  OnItsWayDetailsSchema,
  OrderAcceptRequestSchema,
  OrderCancelRequestSchema,
  OrderDueDateRequestSchema,
  OrderRejectRequestSchema,
  OrderRequestV2Schema,
  _500ErrorResponseResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ordersHandler = new Hono()
  .post(
    '/orders',
    describeRoute({
      description: 'Create order',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ OrderId: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Created',
        },
        '400': {
          description:
            'Bad Request - Request is for deprecated API version or has failed validation in some way - see response body for details',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ OrderId: Type.Optional(Type.String()) })),
              ),
            },
          },
          description:
            "Conflict - you've already told us about an order with this `OrderReference`",
        },
      },
      summary: 'Create order',
      tags: ['Order API', 'publicly-accessible'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-je-api-version': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(OrderRequestV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/deliverystate/driverlocation',
    describeRoute({
      description: 'Current driver location (bulk upload)',
      responses: { '200': { description: 'OK' } },
      summary: 'Update current driver locations (bulk upload)',
      tags: ['Order Delivery API', 'publicly-accessible'],
    }),
    validator('json', toStandardSchemaV1(BulkDeliveryDetailsListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/accept',
    describeRoute({
      description:
        "Call when an order has been accepted. An order can only be accepted if it hasn't previously been accepted, rejected, cancelled or ignored",
      responses: {
        '200': { description: 'OK' },
        '404': { description: 'Order could not be found' },
        '409': {
          description:
            'Conflict. This order has either already been accepted, rejected or ignored by restaurant or cancelled by ops',
        },
      },
      summary: 'Accept order',
      tags: ['Order Acceptance API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderId: Type.String() }))),
    validator('json', toStandardSchemaV1(OrderAcceptRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/cancel',
    describeRoute({
      description:
        'Call when an order has been cancelled by Ops. Cancelling an order overrides any previous accept/reject calls. This should not be used for restaurant rejection but only from Ops involvement',
      responses: {
        '200': { description: 'OK' },
        '404': { description: 'Order could not be found' },
        '409': { description: 'Conflict. This order has already been cancelled' },
      },
      summary: 'Cancel order',
      tags: ['Order Acceptance API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderId: Type.String() }))),
    validator('json', toStandardSchemaV1(OrderCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:orderId/complete',
    describeRoute({
      description:
        "Call when an order is complete. An order can only be marked as complete if it hasn't already been marked as cancelled or complete.",
      responses: {
        '204': { description: 'No content - status updated successfully' },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Order could not be found' }],
                faultId: 'b6a1d658-dda4-41b6-a9a5-dbfb7ba7b2aa',
              },
              schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Not found - order could not be found',
        },
        '409': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description:
                      'Order cannot be marked as complete because it is already marked as cancelled',
                  },
                ],
                faultId: '9c63827b-6fad-46bf-9e9a-9aafec941824',
              },
              schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Conflict - this order has already been marked as cancelled or complete',
        },
        '500': _500ErrorResponseResponse,
      },
      summary: 'Complete order',
      tags: ['Order Acceptance API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/atdeliveryaddress',
    describeRoute({
      description:
        "<p>The _at delivery address_ callback should be sent when the driver thinks that they have arrived at the specified delivery address.</p><p>NB&semi; This callback should be distinct from the delivered callback, as Just Eat use this callback to understand how much time is spent locating the customer's address.</p>",
      responses: { '200': { description: 'OK' } },
      summary: 'Update order with driver at delivery address details',
      tags: ['Order Delivery API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderId: Type.String() }))),
    validator('json', toStandardSchemaV1(DeliveryDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/atrestaurant',
    describeRoute({
      description:
        'The _at restaurant_ callback should be sent when the driver arrives at the restaurant and is ready to collect the order.',
      responses: { '200': { description: 'OK' } },
      summary: 'Update order with driver at restaurant details',
      tags: ['Order Delivery API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderId: Type.String() }))),
    validator('json', toStandardSchemaV1(DeliveryDriverDetailsWithEtaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/atrestauranteta',
    describeRoute({
      description:
        '<p>In the UK, this endpoint updates the estimated arrival time at the restaurant. This value can be overridden from other endpoints like <a href="https://uk.api.just-eat.io/docs#tag/Order-Delivery-API/paths/~1orders~1{orderId}~1deliverystate~1driverlocation/put">Driver Locations</a> </p> <p> This endpoint should be used to set initial at restaurant ETAs prior to driver assignment where available. The earlier a delivery partner is able to provide an estimate of when the driver will arrive at the restaurant the more likely it is that driver arrival and order preparation will be aligned. </p> <p> In other tenants (Not UK):Note that if set for a given order, this Eta will NOT be overridden by any other at restaurant ETAs provided in `DriverAssigned` or `DriverLocation` requests</p> <p>This value is significant since it informs when a restaurant is instructed to start preparing food. When the time remaining between current time and the estimated time of arrival becomes less than the restaurant\'s configured preparation time, food preparation is initiated</p>',
      responses: { '200': { description: 'OK' } },
      summary: "Update the driver's estimated time to arrive at the Restaurant",
      tags: ['Order Delivery API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderId: Type.String() }))),
    validator('json', toStandardSchemaV1(EtaEstimateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/delivered',
    describeRoute({
      description:
        'The _delivered_ callback should be sent when the driver has handed the food to the customer and completed the order.',
      responses: { '200': { description: 'OK' } },
      summary: 'Update order with delivered details',
      tags: ['Order Delivery API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderId: Type.String() }))),
    validator('json', toStandardSchemaV1(DeliveryDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/driverassigned',
    describeRoute({
      description:
        'The _driver assigned_ callback should be sent when a driver is assigned to the order. It should communicate important details about the driver - and also an estimated time for the driver to arrive at the restaurant and delivery address.',
      responses: { '200': { description: 'OK' } },
      summary: 'Update order with driver assigned details',
      tags: ['Order Delivery API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderId: Type.String() }))),
    validator('json', toStandardSchemaV1(DeliveryDriverAssignedDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/driverlocation',
    describeRoute({
      description:
        "<p>Just Eat requires all delivery partners to send regular driver location callbacks, that record the GPS location of the drivers assigned to each order</p><p>Partners should aim to supply this callback approximately every 10 seconds.</p><p>Please provide an up-to-date ETA for when the driver will reach the restaurant in this request - this value is significant since it informs when a restaurant is instructed to start preparing food - when the time remaining between current time and the estimated time of arrival becomes less than the restaurant's configured preparation time, food preparation is initiated</p><p>Note that at restaurant Eta provided in this request will NOT override any ETA set in the Driver At Restaurant Eta request</p>",
      responses: { '200': { description: 'OK' } },
      summary: "Update the driver's current location",
      tags: ['Order Delivery API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderId: Type.String() }))),
    validator('json', toStandardSchemaV1(DeliveryDriverLocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/driverunassigned',
    describeRoute({
      description:
        'The _driver unassigned_ callback should be sent when a driver is unassigned from the order. It may details about the reason for cancelling the assignment, the driver details, and any newer at restaurant and customer estimations.',
      responses: {
        '200': { description: 'OK' },
        '400': {
          content: {
            'application/json': {
              example: { partnerId: ['Partner id was not found or could not be parsed'] },
              schema: resolver(toStandardSchemaV1(ExtensibleObjectSchema)),
            },
          },
          description: 'Bad Request.',
        },
      },
      summary: 'Update order with driver unassigned details',
      tags: ['Order Delivery API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderId: Type.String() }))),
    validator('json', toStandardSchemaV1(DeliveryDriverUnassignedDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/onitsway',
    describeRoute({
      description:
        "The _on its way_ callback should be sent when the driver departs the restaurant with the customer's order. It should contain an ETA that records when the driver expects to arrive at the customer's address.",
      responses: { '200': { description: 'OK' } },
      summary: 'Update order with driver on its way details',
      tags: ['Order Delivery API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderId: Type.String() }))),
    validator('json', toStandardSchemaV1(OnItsWayDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/duedate',
    describeRoute({
      description:
        'Use this to update the estimated time of arrival for an order (i.e. when you expect the customer to receive the food). NOTE: An initial estimate is given [upon acceptance](#/paths/~1orders~1{orderId}~1accept/put). This endpoint can be used to update that estimate.\n',
      responses: {
        '200': { description: 'OK' },
        '400': {
          description:
            'The due date is missing, or out of range (either in the past, or > 7 days in the future).',
        },
        '404': { description: 'The order could not be found.' },
      },
      summary: 'Update order ETA',
      tags: ['Order Acceptance API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderId: Type.String() }))),
    validator('json', toStandardSchemaV1(OrderDueDateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/ignore',
    describeRoute({
      description:
        "Call when an order has been ignored by restaurant. An order can only be ignored if it hasn't previously been accepted, rejected, cancelled or ignored",
      responses: {
        '200': { description: 'OK' },
        '404': { description: 'Order could not be found' },
        '409': {
          description:
            'Conflict. This order has either already been accepted, rejected or ignored by restaurant or cancelled by ops',
        },
      },
      summary: 'Ignore order',
      tags: ['Order Acceptance API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:orderId/readyforcollection',
    describeRoute({
      description:
        'Call when a collection order is ready to be collected by the customer. An order can only be marked as ready for collection if it is a collection order in the accepted state.',
      responses: {
        '204': { description: 'No content - status updated successfully' },
        '400': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description:
                      'Order cannot be marked as ready for collection because it is not a collection order',
                  },
                ],
                faultId: 'aa5d282c-498e-47dd-acca-d4bb811a8f9d',
              },
              schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description:
            'Bad request - order cannot be marked as ready for collection because it is not a collection order',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Order could not be found' }],
                faultId: '15c27f5b-5121-4c1f-bea3-34378dff2a79',
              },
              schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Not found - order could not be found',
        },
        '409': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description:
                      'Order cannot be marked as ready for collection because it is already marked as complete',
                  },
                ],
                faultId: '9c63827b-6fad-46bf-9e9a-9aafec941824',
              },
              schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Conflict - this order is not in the accepted state',
        },
        '500': _500ErrorResponseResponse,
      },
      summary: 'Mark order as ready for collection',
      tags: ['Order Acceptance API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/reject',
    describeRoute({
      description:
        "Call when an order has been rejected. An order can only be rejected if it hasn't previously been accepted, rejected, cancelled or ignored",
      responses: {
        '200': { description: 'OK' },
        '404': { description: 'Order could not be found' },
        '409': {
          description:
            'Conflict. This order has either already been accepted, rejected or ignored by restaurant or cancelled by ops',
        },
      },
      summary: 'Reject order',
      tags: ['Order Acceptance API', 'publicly-accessible'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderId: Type.String() }))),
    validator('json', toStandardSchemaV1(OrderRejectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:tenant/:orderId/consumerqueries/lateorder/restaurantresponse',
    describeRoute({
      description:
        'If a customer has requested an update on the status of a late order, a response can be given by calling this endpoint.',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description:
                      'Justification notes are required for this query. Query Type:type Tenant:tenant QueryId:queryId OrderId:orderId',
                    errorCode: 'BadRequest',
                  },
                ],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description:
            'Bad Request. Returned if the request is invalid i.e. missing a required parameters',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Unauthorized.', errorCode: 'Unauthorized' }],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Unauthorized. Consumer is not authorized to modify the resource',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Order 1234 was not found', errorCode: 'NotFound' }],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Not Found. Order query or Order not found',
        },
        '409': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'Query 1234 cannot be responded to at this time',
                    errorCode: 'Conflict',
                  },
                ],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Conflict. Query not in state to accept response',
        },
        '500': _500ErrorResponseResponse,
      },
      summary: 'Response to Late Order Update Request',
      tags: ['ConsumerQueries', 'publicly-accessible'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ tenant: Type.String(), orderId: Type.String() })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ authorization: Type.String() }))),
    validator('json', toStandardSchemaV1(LateOrderRestaurantResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:tenant/:orderId/consumerqueries/lateordercompensation/restaurantresponse',
    describeRoute({
      description:
        'If a customer has requested compensation for a late order, a restaurant response is given by calling this endpoint.',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'A reason is required when compensation is rejected.',
                    errorCode: 'BadRequest',
                  },
                ],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description:
            'Bad Request. Returned if the request is invalid - e.g. contains missing or invalid parameters.',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Unauthorized.', errorCode: 'Unauthorized' }],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Unauthorized. Consumer is not authorized to modify the resource',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Order 1234 was not found', errorCode: 'NotFound' }],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Not Found. Order query or Order not found',
        },
        '409': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'Query 1234 cannot be responded to at this time',
                    errorCode: 'Conflict',
                  },
                ],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Conflict. Query not in state to accept response',
        },
        '500': _500ErrorResponseResponse,
      },
      summary: 'Update late order compensation request with Restaurant response',
      tags: ['ConsumerQueries', 'publicly-accessible'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ tenant: Type.String(), orderId: Type.String() })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ authorization: Type.String() }))),
    validator('json', toStandardSchemaV1(LateOrderCompensationRestaurantResolutionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:tenant/:orderId/restaurantqueries/compensation',
    describeRoute({
      description:
        'When an order is cancelled the restaurant might be eligible for compensation, this endpoint allows a request for compensation to be created.',
      responses: {
        '201': { description: 'Created' },
        '400': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'The value provided in the field ReasonCode is invalid',
                    errorCode: 'InvalidReasonCode',
                  },
                  {
                    description: 'Comments field is too long, max 1000',
                    errorCode: 'CommentsTooLong',
                  },
                ],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description:
            'Bad Request - returned if providing invalid data such as an unacceptable reason code',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Invalid credentials', errorCode: 'Unauthorized' }],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Unauthorized - consumer has not provided the necessary credentials',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description:
                      "The credentials provided doesn't have permissions to perform the request",
                    errorCode: 'Forbidden',
                  },
                ],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description:
            'Forbidden - credentials provided by consumer do not allow access to this resource',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Resource not found', errorCode: 'NotFound' }],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Resource not found',
        },
        '409': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'This order is not eligible for compensation',
                    errorCode: 'OrderNotEligible',
                  },
                  {
                    description: 'A compensation request has already been requested for this order',
                    errorCode: 'CompensationAlreadyExists',
                  },
                ],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description:
            'Conflict - returned if tried to claim compensation for an order that is not eligible',
        },
        '500': _500ErrorResponseResponse,
      },
      summary: 'Create Compensation requests',
      tags: ['RestaurantQueries', 'publicly-accessible'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ tenant: Type.String(), orderId: Type.String() })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ authorization: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateRestaurantCompensationQuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
