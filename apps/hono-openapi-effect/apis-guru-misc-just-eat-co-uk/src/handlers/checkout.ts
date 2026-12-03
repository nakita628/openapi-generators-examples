import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AvailableFulfilmentTimes409ErrorSchema,
  Checkout404ErrorSchema,
  Checkout409ErrorSchema,
  CheckoutDefaultErrorSchema,
  CheckoutGet400ErrorSchema,
  CheckoutGetResponseSchema,
  CheckoutUpdate400ErrorSchema,
  CheckoutUpdateRequestSchema,
  CheckoutUpdateResponseSchema,
  GetAvailableFulfilmentTimesResponseSchema,
} from '../components'

export const checkoutHandler = new Hono()
  .get(
    '/checkout/:tenant/:checkoutId',
    describeRoute({
      description:
        'Get the details required to fulfil an order, which includes:\n  - The restaurant selling the items to be purchased\n  - The customer making the purchase\n  - How, where and when the items will be received by the customer\n  - Instructions about the order\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                customer: { firstName: 'Joe', lastName: 'Bloggs', phoneNumber: '+447111111111' },
                fulfilment: {
                  location: {
                    address: {
                      administrativeArea: 'Somerset',
                      lines: ['1 Bristol Road'],
                      locality: 'Bristol',
                      postalCode: 'BS1 1AA',
                    },
                    geolocation: { latitude: 1, longitude: -1 },
                  },
                  time: {
                    asap: false,
                    scheduled: { from: '2020-01-01T00:30:00.000Z', to: '2020-01-01T00:30:00.000Z' },
                  },
                },
                isFulfillable: true,
                issues: [
                  { code: 'RESTAURANT_NOT_TAKING_ORDERS' },
                  {
                    additionalSpendRequired: 100,
                    code: 'MINIMUM_ORDER_VALUE_NOT_MET',
                    currency: 'GBP',
                    minimumOrderValue: 1000,
                  },
                ],
                restaurant: { availabilityId: '5678', id: '1234' },
                serviceType: 'delivery',
              },
              schema: resolver(Schema.toStandardSchemaV1(CheckoutGetResponseSchema)),
            },
          },
          description: 'OK : Request has succeeded.',
          headers: {
            'cache-control': {
              description: 'Response caching must not be applied.',
              schema: { enum: ['no-store'], type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              example: {
                fault: {
                  errors: [{ description: 'The tenant is invalid', errorCode: 'TENANT_INVALID' }],
                  faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                  traceId: '0HLOCKDKQPKIU',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CheckoutGet400ErrorSchema)),
            },
          },
          description: 'BAD REQUEST : Cannot process the request due to error by client.',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                fault: {
                  errors: [{ description: 'Authentication required to access this resource' }],
                  faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                  traceId: '0HLOCKDKQPKIU',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CheckoutDefaultErrorSchema)),
            },
          },
          description:
            'UNAUTHORIZED : Missing authentication credentials to access target resource.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                fault: {
                  errors: [{ description: 'Access to the resource is forbidden' }],
                  faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                  traceId: '0HLOCKDKQPKIU',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CheckoutDefaultErrorSchema)),
            },
          },
          description: 'FORBIDDEN : Not authorised to access target resource.',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                fault: {
                  errors: [
                    {
                      description: 'The tenant is not supported',
                      errorCode: 'TENANT_NOT_SUPPORTED',
                    },
                  ],
                  faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                  traceId: '0HLOCKDKQPKIU',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Checkout404ErrorSchema)),
            },
          },
          description: 'NOT FOUND : Target resource could not be found.',
        },
        '409': {
          content: {
            'application/json': {
              example: {
                fault: {
                  errors: [
                    {
                      description: 'The checkout is in an invalid state',
                      errorCode: 'CHECKOUT_INVALID',
                    },
                  ],
                  faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                  traceId: '0HLOCKDKQPKIU',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Checkout409ErrorSchema)),
            },
          },
          description: 'CONFLICT : Request not completed as it conflicts with target resource.',
        },
        '429': {
          content: {
            'application/json': {
              example: {
                fault: {
                  errors: [{ description: "Couldn't complete request" }],
                  faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                  traceId: '0HLOCKDKQPKIU',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CheckoutDefaultErrorSchema)),
            },
          },
          description:
            'TOO MANY REQUESTS : Request not completed as server has received too many requests in a given amount of time.',
        },
        '500': {
          content: {
            'application/json': {
              example: {
                fault: {
                  errors: [{ description: 'Internal Server Error' }],
                  faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                  traceId: '0HLOCKDKQPKIU',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CheckoutDefaultErrorSchema)),
            },
          },
          description:
            'INTERNAL SERVER ERROR : Error on server preventing request from being fulfilled.',
        },
        '503': {
          content: {
            'application/json': {
              example: {
                fault: {
                  errors: [{ description: "Couldn't complete request" }],
                  faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                  traceId: '0HLOCKDKQPKIU',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CheckoutDefaultErrorSchema)),
            },
          },
          description:
            'SERVICE UNAVAILABLE : Server currently unable to fulfil the request. The request can be retried.',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Get Checkout',
      tags: ['Checkout', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, checkoutId: Schema.String }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/checkout/:tenant/:checkoutId',
    describeRoute({
      description:
        'Update the details required to fulfil an order, which includes:\n  - The customer making the purchase\n  - Where and when the items will be received by the customer\n  - Instructions about the order\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                isFulfillable: true,
                issues: [
                  { code: 'RESTAURANT_NOT_TAKING_ORDERS' },
                  {
                    additionalSpendRequired: 100,
                    code: 'MINIMUM_ORDER_VALUE_NOT_MET',
                    currency: 'GBP',
                    minimumOrderValue: 1000,
                  },
                ],
              },
              schema: resolver(Schema.toStandardSchemaV1(CheckoutUpdateResponseSchema)),
            },
          },
          description: 'OK : Request has succeeded.',
          headers: {
            'cache-control': {
              description: 'Response caching must not be applied.',
              schema: { enum: ['no-store'], type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              example: {
                fault: {
                  errors: [{ description: 'The tenant is invalid', errorCode: 'TENANT_INVALID' }],
                  faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                  traceId: '0HLOCKDKQPKIU',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CheckoutUpdate400ErrorSchema)),
            },
          },
          description: 'BAD REQUEST : Cannot process the request due to error by client.',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                fault: {
                  errors: [{ description: 'Authentication required to access this resource' }],
                  faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                  traceId: '0HLOCKDKQPKIU',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CheckoutDefaultErrorSchema)),
            },
          },
          description:
            'UNAUTHORIZED : Missing authentication credentials to access target resource.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                fault: {
                  errors: [{ description: 'Access to the resource is forbidden' }],
                  faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                  traceId: '0HLOCKDKQPKIU',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CheckoutDefaultErrorSchema)),
            },
          },
          description: 'FORBIDDEN : Not authorised to access target resource.',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                fault: {
                  errors: [
                    {
                      description: 'The tenant is not supported',
                      errorCode: 'TENANT_NOT_SUPPORTED',
                    },
                  ],
                  faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                  traceId: '0HLOCKDKQPKIU',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Checkout404ErrorSchema)),
            },
          },
          description: 'NOT FOUND : Target resource could not be found.',
        },
        '409': {
          content: {
            'application/json': {
              example: {
                fault: {
                  errors: [
                    {
                      description: 'The checkout is in an invalid state',
                      errorCode: 'CHECKOUT_INVALID',
                    },
                  ],
                  faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                  traceId: '0HLOCKDKQPKIU',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Checkout409ErrorSchema)),
            },
          },
          description: 'CONFLICT : Request not completed as it conflicts with target resource.',
        },
        '429': {
          content: {
            'application/json': {
              example: {
                fault: {
                  errors: [{ description: "Couldn't complete request" }],
                  faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                  traceId: '0HLOCKDKQPKIU',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CheckoutDefaultErrorSchema)),
            },
          },
          description:
            'TOO MANY REQUESTS : Request not completed as server has received too many requests in a given amount of time.',
        },
        '500': {
          content: {
            'application/json': {
              example: {
                fault: {
                  errors: [{ description: 'Internal Server Error' }],
                  faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                  traceId: '0HLOCKDKQPKIU',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CheckoutDefaultErrorSchema)),
            },
          },
          description:
            'INTERNAL SERVER ERROR : Error on server preventing request from being fulfilled.',
        },
        '503': {
          content: {
            'application/json': {
              example: {
                fault: {
                  errors: [{ description: "Couldn't complete request" }],
                  faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                  traceId: '0HLOCKDKQPKIU',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CheckoutDefaultErrorSchema)),
            },
          },
          description:
            'SERVICE UNAVAILABLE : Server currently unable to fulfil the request. The request can be retried.',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Update Checkout',
      tags: ['Checkout', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, checkoutId: Schema.String }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CheckoutUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checkout/:tenant/:checkoutId/fulfilment/availabletimes',
    describeRoute({
      description: 'Gets a collection of times for when an order can be fulfilled.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                asapAvailable: true,
                times: [
                  { from: '2020-01-01T00:30:00.000Z', to: '2020-01-01T00:45:00.000Z' },
                  { from: '2020-01-01T00:45:00.000Z', to: '2020-01-01T01:00:00.000Z' },
                ],
              },
              schema: resolver(
                Schema.toStandardSchemaV1(GetAvailableFulfilmentTimesResponseSchema),
              ),
            },
          },
          description: 'OK : Request has succeeded.',
          headers: {
            'cache-control': {
              description: 'Response caching must not be applied.',
              schema: { enum: ['no-store'], type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              example: {
                fault: {
                  errors: [{ description: 'The tenant is invalid', errorCode: 'TENANT_INVALID' }],
                  faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                  traceId: '0HLOCKDKQPKIU',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CheckoutGet400ErrorSchema)),
            },
          },
          description: 'BAD REQUEST : Cannot process the request due to error by client.',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                fault: {
                  errors: [
                    {
                      description: 'The tenant is not supported',
                      errorCode: 'TENANT_NOT_SUPPORTED',
                    },
                  ],
                  faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                  traceId: '0HLOCKDKQPKIU',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Checkout404ErrorSchema)),
            },
          },
          description: 'NOT FOUND : Target resource could not be found.',
        },
        '409': {
          content: {
            'application/json': {
              example: {
                fault: {
                  errors: [
                    {
                      description: 'The fulfilment time bands are in an invalid state',
                      errorCode: 'FULFILMENT_TIME_BANDS_INVALID',
                    },
                  ],
                  faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                  traceId: '0HLOCKDKQPKIU',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(AvailableFulfilmentTimes409ErrorSchema)),
            },
          },
          description: 'CONFLICT : Request not completed as it conflicts with target resource.',
        },
        '429': {
          content: {
            'application/json': {
              example: {
                fault: {
                  errors: [{ description: "Couldn't complete request" }],
                  faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                  traceId: '0HLOCKDKQPKIU',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CheckoutDefaultErrorSchema)),
            },
          },
          description:
            'TOO MANY REQUESTS : Request not completed as server has received too many requests in a given amount of time.',
        },
        '500': {
          content: {
            'application/json': {
              example: {
                fault: {
                  errors: [{ description: 'Internal Server Error' }],
                  faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                  traceId: '0HLOCKDKQPKIU',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CheckoutDefaultErrorSchema)),
            },
          },
          description:
            'INTERNAL SERVER ERROR : Error on server preventing request from being fulfilled.',
        },
        '503': {
          content: {
            'application/json': {
              example: {
                fault: {
                  errors: [{ description: "Couldn't complete request" }],
                  faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                  traceId: '0HLOCKDKQPKIU',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CheckoutDefaultErrorSchema)),
            },
          },
          description:
            'SERVICE UNAVAILABLE : Server currently unable to fulfil the request. The request can be retried.',
        },
      },
      summary: 'Get Available Fulfilment Times',
      tags: ['Checkout', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, checkoutId: Schema.String }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
