import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorV2Schema,
  CreateOrderRequestSchema,
  CustomerTokenCreationRequestSchema,
  CustomerTokenCreationResponseSchema,
  MerchantSessionSchema,
  OrderSchema,
  SessionSchema,
  SessionCreateSchema,
  SessionReadSchema,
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

export const paymentsHandler = new Hono()
  .delete(
    '/payments/v1/authorizations/:authorizationToken',
    describeRoute({
      description:
        'Use this API call to cancel/release an authorization. If the `authorization_token` received during a Klarna Payments won’t be used to place an order immediately you could release the authorization.\nRead more on **[Cancel an existing authorization](https://docs.klarna.com/klarna-payments/other-actions/cancel-an-authorization/)**.',
      operationId: 'cancelAuthorization',
      responses: {
        '204': { description: 'The authorization was cancelled successfully.' },
        '403': { description: 'You were not authorized to execute this operation.' },
        '404': { description: 'The authorization does not exist.' },
      },
      summary: 'Cancel an existing authorization',
      tags: ['orders'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ authorizationToken: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/v1/authorizations/:authorizationToken/customer-token',
    describeRoute({
      description:
        'Use this API call to create a Klarna Customer Token.<br/>After having obtained an `authorization_token` for a successful authorization, this can be used to create a purchase token instead of placing the order. Creating a Klarna Customer Token results in Klarna storing customer and payment method details.\nRead more on **[Generate a consumer token](https://docs.klarna.com/klarna-payments/in-depth-knowledge/customer-token/)**.',
      operationId: 'purchaseToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CustomerTokenCreationResponseSchema)),
            },
          },
          description: 'Token was successfully created.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorV2Schema)) } },
          description:
            'We were unable to create a customer token with the provided data. Some field constraint was violated.',
        },
        '403': { description: 'You were not authorized to execute this operation.' },
        '404': { description: 'The authorization does not exist.' },
        '409': {
          description: 'The data in the request does not match the session for the authorization.',
        },
      },
      summary: 'Generate a consumer token',
      tags: ['orders'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ authorizationToken: Type.String() }))),
    validator('json', toStandardSchemaV1(CustomerTokenCreationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/v1/authorizations/:authorizationToken/order',
    describeRoute({
      description:
        "Use this API call to create a new order. Placing an order towards Klarna means that the Klarna Payments session will be closed and that an order will be created in Klarna's system.<br/>When you have received the `authorization_token` for a successful authorization you can place the order. Among the other order details in this request, you include a URL to the confirmation page for the customer.<br/>When the Order has been successfully placed at Klarna, you need to handle it either through the Merchant Portal or using [Klarna’s Order Management API](#order-management-api).\nRead more on **[Create a new order](https://docs.klarna.com/klarna-payments/integrate-with-klarna-payments/step-3-create-an-order/)**.",
      operationId: 'createOrder',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(OrderSchema)) } },
          description: 'Order was successfully created.',
        },
        '400': {
          description:
            'We were unable to create an order with the provided data. Some field constraint was violated.',
        },
        '403': { description: 'You were not authorized to execute this operation.' },
        '404': { description: 'The authorization does not exist.' },
        '409': {
          description: 'The data in the request does not match the session for the authorization.',
        },
      },
      summary: 'Create a new order',
      tags: ['orders'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ authorizationToken: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/v1/sessions',
    describeRoute({
      description:
        'Use this API call to create a Klarna Payments session.<br/>When a session is created you will receive the available `payment_method_categories` for the session, a `session_id` and a `client_token`. The `session_id` can be used to read or update the session using the REST API. The `client_token` should be passed to the browser.\nRead more on **[Create a new payment session](https://docs.klarna.com/klarna-payments/integrate-with-klarna-payments/step-1-initiate-a-payment/)**.',
      operationId: 'createCreditSession',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MerchantSessionSchema)) },
          },
          description: 'successful operation',
        },
        '400': {
          description:
            'We were unable to create a session with the provided data. Some field constraint was violated.',
        },
        '403': { description: 'You were not authorized to execute this operation.' },
      },
      summary: 'Create a new payment session',
      tags: ['sessions'],
    }),
    validator('json', toStandardSchemaV1(SessionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payments/v1/sessions/:session_id',
    describeRoute({
      description:
        'Use this API call to read a Klarna Payments session. You can read the Klarna Payments session at any time after it has been created, to get information about it. This will return all data that has been collected during the session.\nRead more on **[Read an existing payment session](https://docs.klarna.com/klarna-payments/other-actions/check-the-details-of-a-payment-session/)**.',
      operationId: 'readCreditSession',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SessionReadSchema)) },
          },
          description: 'successful operation',
        },
        '403': { description: 'You were not authorized to execute this operation.' },
        '404': { description: 'The session does not exist.' },
      },
      summary: 'Read an existing payment session',
      tags: ['sessions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ session_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/v1/sessions/:session_id',
    describeRoute({
      description:
        'Use this API call to update a Klarna Payments session with new details, in case something in the order has changed and the checkout has been reloaded. Including if the consumer adds a new item to the cart or if consumer details are updated.\nRead more on **[Update an existing payment session](https://docs.klarna.com/klarna-payments/other-actions/update-the-cart/)**.',
      operationId: 'updateCreditSession',
      responses: {
        '204': { description: 'The session was updated successfully.' },
        '400': {
          description:
            'We were unable to update the session with the provided data. Some field constraint was violated.',
        },
        '403': { description: 'You were not authorized to execute this operation.' },
        '404': { description: 'The session does not exist.' },
      },
      summary: 'Update an existing payment session',
      tags: ['sessions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ session_id: Type.String() }))),
    validator('json', toStandardSchemaV1(SessionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
