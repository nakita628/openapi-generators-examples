import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
      type({ marketplaceServicesEndpoint: 'string', marketplaceOrderId: 'string' }),
    ),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    validator(
      'json',
      type({
        reason: type('string').describe("Insert here the reason for the order's cancellation."),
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
      type({ marketplaceServicesEndpoint: 'string', marketplaceOrderId: 'string' }),
    ),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    validator(
      'json',
      type({
        'courier?': type('string').describe('Courier, if available on invoice.'),
        invoiceNumber: type('string').describe('Invoice number'),
        'invoiceValue?': type('number.integer').describe('Invoice value.'),
        'issuanceDate?': type('string').describe('Issuance date.'),
        items: type(
          type({
            id: type('string').describe('SKU ID.'),
            price: type('number.integer').describe('Price of the item.'),
            quantity: type('number.integer').describe('Quantity of items of the SKU in the cart.'),
          }).describe(''),
        )
          .array()
          .describe('Array containing the order items.'),
        'trackingNumber?': type('string').describe('Tracking number.'),
        'trackingUrl?': type('string').describe('Tracking URL.'),
        type: type('string').describe(
          'Indicates the type of the invoice. Use `"Output"` for regular orders and `"Input"` for returns.',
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
      type({
        marketplaceServicesEndpoint: 'string',
        marketplaceOrderId: 'string',
        invoiceNumber: 'string',
      }),
    ),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    validator(
      'json',
      type({
        'courier?': type('string').describe('Courier.'),
        'dispatchedDate?': type('string').describe('Date of order dispatch.'),
        'trackingNumber?': type('string').describe('Tracking number.'),
        'trackingUrl?': type('string').describe('Tracking URL.'),
      }),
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
      type({
        marketplaceServicesEndpoint: 'string',
        marketplaceOrderId: 'string',
        invoiceNumber: 'string',
      }),
    ),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    validator(
      'json',
      type({
        'events?': type(
          type({
            'city?': type('string').describe('City where the event ocurred.'),
            'date?': type('string').describe('Date when event ocurred.'),
            'description?': type('string').describe('Description of the event.'),
            'state?': type('string').describe('State where the event ocurred.'),
          }),
        )
          .array()
          .describe('Array containing information on each tracking event received.'),
        isDelivered: type('boolean').describe(
          'Indicates if order has been delivered. `false` if it is in transit.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
