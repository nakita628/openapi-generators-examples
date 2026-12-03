import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(100n),
          ),
          '50',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        secondarySortByModifiedAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        modifiedSince: v.optional(v.string()),
        createdSince: v.optional(v.string()),
      }),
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
    validator('json', OrderSchema),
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
                v.object({
                  batchId: v.pipe(
                    v.number(),
                    v.description('Batch ID of the request'),
                    v.metadata({ examples: ['1'] }),
                  ),
                  count: v.optional(
                    v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('Number of orders'),
                      v.metadata({ examples: [17655] }),
                    ),
                  ),
                }),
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
      v.object({
        historical: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Defines whether you want your orders to be considered as live data or as historical data (import of past data, synchronising data). True: orders will not trigger any automation workflows. False: orders will trigger workflows as usual.',
          ),
          v.metadata({ examples: [true] }),
        ),
        notifyUrl: v.optional(
          v.pipe(
            v.string(),
            v.description('Webhook URL to receive the status of the batch request'),
            v.metadata({ examples: ['https://en.wikipedia.org/wiki/Webhook'] }),
          ),
        ),
        orders: v.pipe(v.array(OrderSchema), v.description('array of order objects')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
