import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { OrderSchema, ErrorModelResponse } from '../components'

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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isLessThanOrEqualToBigInt(100n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(50n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          secondarySortByModifiedAt: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          modifiedSince: Schema.optionalKey(Schema.String),
          createdSince: Schema.optionalKey(Schema.String),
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
    validator('json', Schema.toStandardSchemaV1(OrderSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    batchId: Schema.Number.annotate({
                      description: 'Batch ID of the request',
                      jsonSchemaExamples: ['1'],
                    }),
                    count: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({ description: 'Number of orders', jsonSchemaExamples: [17655] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          historical: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Defines whether you want your orders to be considered as live data or as historical data (import of past data, synchronising data). True: orders will not trigger any automation workflows. False: orders will trigger workflows as usual.',
            jsonSchemaExamples: [true],
          }),
          notifyUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Webhook URL to receive the status of the batch request',
              jsonSchemaExamples: ['https://en.wikipedia.org/wiki/Webhook'],
            }),
          ),
          orders: Schema.Array(OrderSchema).annotate({ description: 'array of order objects' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
