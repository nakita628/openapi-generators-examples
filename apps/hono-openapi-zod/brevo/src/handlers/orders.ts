import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().max(100n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        secondarySortByModifiedAt: z.stringbool().default(false).exactOptional(),
        modifiedSince: z.string().exactOptional(),
        createdSince: z.string().exactOptional(),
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
                z.object({
                  batchId: z
                    .number()
                    .meta({ description: 'Batch ID of the request', examples: ['1'] }),
                  count: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Number of orders', examples: [17655] })
                    .exactOptional(),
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
      z.object({
        historical: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Defines whether you want your orders to be considered as live data or as historical data (import of past data, synchronising data). True: orders will not trigger any automation workflows. False: orders will trigger workflows as usual.',
            examples: [true],
          })
          .exactOptional(),
        notifyUrl: z
          .string()
          .meta({
            description: 'Webhook URL to receive the status of the batch request',
            examples: ['https://en.wikipedia.org/wiki/Webhook'],
          })
          .exactOptional(),
        orders: z.array(OrderSchema).meta({ description: 'array of order objects' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
