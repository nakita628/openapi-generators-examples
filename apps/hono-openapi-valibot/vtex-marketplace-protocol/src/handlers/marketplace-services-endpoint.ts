import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const marketplaceServicesEndpointHandler = new Hono()
  .post(
    '/:marketplaceServicesEndpoint/pvt/orders/:marketplaceOrderId/cancel',
    describeRoute({
      deprecated: false,
      description:
        'This request is sent by the external seller to the VTEX marketplace to cancel an order.',
      operationId: 'cancel-order-in-marketplace',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    date: '2021-06-09T15:22:56.7612218-02:00',
                    orderId: '1138342255777-01',
                    receipt: '527b1ae251264ef1b7a9b597cd8f16b9',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Cancel order in marketplace',
      tags: ['External Seller'],
    }),
    validator(
      'param',
      v.object({
        marketplaceServicesEndpoint: v.pipe(
          v.string(),
          v.metadata({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
        ),
        marketplaceOrderId: v.pipe(v.string(), v.metadata({ examples: ['1138342255777-01'] })),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    validator(
      'json',
      v.object({
        reason: v.pipe(
          v.string(),
          v.description("Insert here the reason for the order's cancellation."),
          v.metadata({ examples: ['Product is unavailable'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:marketplaceServicesEndpoint/pvt/orders/:marketplaceOrderId/invoice',
    describeRoute({
      deprecated: false,
      description:
        'This request is sent by the external seller to the VTEX marketplace to send invoice information.\n\nThis can be necessary in a regular order or in the case of a return. The `type` field is used to indicate which of these is the case.',
      operationId: 'send-invoice',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    date: '2021-06-09T15:22:56.7612218-02:00',
                    orderId: '1138342255777-01',
                    receipt: '527b1ae251264ef1b7a9b597cd8f16b9',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Send invoice',
      tags: ['External Seller'],
    }),
    validator(
      'param',
      v.object({
        marketplaceServicesEndpoint: v.pipe(
          v.string(),
          v.metadata({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
        ),
        marketplaceOrderId: v.pipe(v.string(), v.metadata({ examples: ['1138342255777-01'] })),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    validator(
      'json',
      v.object({
        courier: v.optional(
          v.pipe(
            v.string(),
            v.description('Courier, if available on invoice.'),
            v.metadata({ examples: ['courier-example'] }),
          ),
        ),
        invoiceNumber: v.pipe(
          v.string(),
          v.description('Invoice number'),
          v.metadata({ examples: ['NFe-00002'] }),
        ),
        invoiceValue: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Invoice value.'),
            v.metadata({ examples: [6000] }),
          ),
        ),
        issuanceDate: v.optional(
          v.pipe(
            v.string(),
            v.description('Issuance date.'),
            v.metadata({ examples: ['2021-05-21T10:00:00'] }),
          ),
        ),
        items: v.pipe(
          v.array(
            v.pipe(
              v.object({
                id: v.pipe(v.string(), v.description('SKU ID.'), v.metadata({ examples: ['6'] })),
                price: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Price of the item.'),
                  v.metadata({ examples: [5500] }),
                ),
                quantity: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Quantity of items of the SKU in the cart.'),
                  v.metadata({ examples: [1] }),
                ),
              }),
              v.description(''),
            ),
          ),
          v.description('Array containing the order items.'),
        ),
        trackingNumber: v.optional(
          v.pipe(
            v.string(),
            v.description('Tracking number.'),
            v.metadata({ examples: ['12345678abc'] }),
          ),
        ),
        trackingUrl: v.optional(
          v.pipe(
            v.string(),
            v.description('Tracking URL.'),
            v.metadata({ examples: ['https://courier-example.com/tracking'] }),
          ),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'Indicates the type of the invoice. Use `"Output"` for regular orders and `"Input"` for returns.',
          ),
          v.metadata({ examples: ['Output'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:marketplaceServicesEndpoint/pvt/orders/:marketplaceOrderId/invoice/:invoiceNumber',
    describeRoute({
      deprecated: false,
      description:
        "This request is sent by the external seller to the VTEX marketplace to add tracking information to a given order's invoice, in case it is necessary to do so after the invoice has been sent.",
      operationId: 'send-tracking-information',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    date: '2021-06-09T15:22:56.7612218-02:00',
                    orderId: '1138342255777-01',
                    receipt: '527b1ae251264ef1b7a9b597cd8f16b9',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Send tracking information',
      tags: ['External Seller'],
    }),
    validator(
      'param',
      v.object({
        marketplaceServicesEndpoint: v.pipe(
          v.string(),
          v.metadata({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
        ),
        marketplaceOrderId: v.pipe(v.string(), v.metadata({ examples: ['1138342255777-01'] })),
        invoiceNumber: v.pipe(v.string(), v.metadata({ examples: ['NFe-00002'] })),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          courier: v.pipe(
            v.string(),
            v.description('Courier.'),
            v.metadata({ examples: ['courier-example'] }),
          ),
          dispatchedDate: v.pipe(
            v.string(),
            v.description('Date of order dispatch.'),
            v.metadata({ examples: ['2021-06-09'] }),
          ),
          trackingNumber: v.pipe(
            v.string(),
            v.description('Tracking number.'),
            v.metadata({ examples: ['12345678abc'] }),
          ),
          trackingUrl: v.pipe(
            v.string(),
            v.description('Tracking URL.'),
            v.metadata({ examples: ['https://courier-example.com/tracking'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:marketplaceServicesEndpoint/pvt/orders/:marketplaceOrderId/invoice/:invoiceNumber/tracking',
    describeRoute({
      deprecated: false,
      description:
        "This request is sent by the external seller to the VTEX marketplace to update a given order's tracking status.",
      operationId: 'update-tracking-status',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    date: '2021-06-09T15:22:56.7612218-02:00',
                    orderId: '1138342255777-01',
                    receipt: '527b1ae251264ef1b7a9b597cd8f16b9',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Update tracking status',
      tags: ['External Seller'],
    }),
    validator(
      'param',
      v.object({
        marketplaceServicesEndpoint: v.pipe(
          v.string(),
          v.metadata({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
        ),
        marketplaceOrderId: v.pipe(v.string(), v.metadata({ examples: ['1138342255777-01'] })),
        invoiceNumber: v.pipe(v.string(), v.metadata({ examples: ['NFe-00002'] })),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    validator(
      'json',
      v.object({
        events: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  city: v.pipe(
                    v.string(),
                    v.description('City where the event ocurred.'),
                    v.metadata({ examples: ['Rio de Janeiro'] }),
                  ),
                  date: v.pipe(
                    v.string(),
                    v.description('Date when event ocurred.'),
                    v.metadata({ examples: ['2021-03-16'] }),
                  ),
                  description: v.pipe(
                    v.string(),
                    v.description('Description of the event.'),
                    v.metadata({ examples: ['Order delivered.'] }),
                  ),
                  state: v.pipe(
                    v.string(),
                    v.description('State where the event ocurred.'),
                    v.metadata({ examples: ['Rio de Janeiro'] }),
                  ),
                }),
              ),
            ),
            v.description('Array containing information on each tracking event received.'),
          ),
        ),
        isDelivered: v.pipe(
          v.boolean(),
          v.description('Indicates if order has been delivered. `false` if it is in transit.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
