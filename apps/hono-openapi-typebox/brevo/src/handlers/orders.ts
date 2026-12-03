import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OrderSchema, ErrorModelResponse } from '../components'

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
  .get(
    '/orders',
    describeRoute({
      description: 'Get all the orders',
      operationId: 'getOrders',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    count: 1,
                    orders: [
                      {
                        amount: 2000,
                        billing: {
                          address: 'Sec 62, Noida',
                          city: 'Noida',
                          country: 'India',
                          countryCode: 'IN',
                          paymentMethod: 'Net banking',
                          phone: 9238283982,
                          postCode: 110001,
                          region: 'North India',
                        },
                        contact_id: 2,
                        coupons: ['flat50', 'flat40'],
                        createdAt: '2021-12-31T11:42:35.638Z',
                        email: 'testvisitor@sendinblue.com',
                        id: 'order1803',
                        identifiers: { ext_id: 'ab12', loyalty_subscription_id: '1234' },
                        products: [
                          {
                            price: 100,
                            productId: 21,
                            quantity: 2,
                            quantityFloat: 0,
                            variantId: 'P100',
                          },
                          {
                            price: 100,
                            productId: 21,
                            quantity: 0,
                            quantityFloat: 2.52,
                            variantId: 'P15756',
                          },
                        ],
                        status: 'complete',
                        storeId: '123',
                        updatedAt: '2022-03-03T14:48:31.867Z',
                      },
                    ],
                  },
                },
              },
            },
          },
          description: 'orders fetched successfully',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get order details',
      tags: ['Ecommerce'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
          ),
          secondarySortByModifiedAt: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          modifiedSince: Type.Optional(Type.String()),
          createdSince: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/status',
    describeRoute({
      description: 'Manages the transactional status of the order',
      operationId: 'createOrder',
      responses: {
        '204': { content: {}, description: 'Order Event posted' },
        '400': ErrorModelResponse,
      },
      summary: 'Managing the status of the order',
      tags: ['Ecommerce'],
    }),
    validator('json', toStandardSchemaV1(OrderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/status/batch',
    describeRoute({
      description: 'Create multiple orders at one time instead of one order at a time',
      operationId: 'createBatchOrder',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    batchId: Type.Number({
                      description: 'Batch ID of the request',
                      examples: ['1'],
                    }),
                    count: Type.Optional(
                      Type.Integer({ description: 'Number of orders', examples: [17655] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'batch id created',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Create orders in batch',
      tags: ['Ecommerce'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          historical: Type.Optional(
            Type.Boolean({
              description:
                'Defines whether you want your orders to be considered as live data or as historical data (import of past data, synchronising data). True: orders will not trigger any automation workflows. False: orders will trigger workflows as usual.',
              examples: [true],
              default: true,
            }),
          ),
          notifyUrl: Type.Optional(
            Type.String({
              description: 'Webhook URL to receive the status of the batch request',
              examples: ['https://en.wikipedia.org/wiki/Webhook'],
            }),
          ),
          orders: Type.Array(OrderSchema, { description: 'array of order objects' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
