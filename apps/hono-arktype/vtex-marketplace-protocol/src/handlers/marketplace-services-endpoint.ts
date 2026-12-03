import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const marketplaceServicesEndpointHandler = new Hono()
  .post(
    '/:marketplaceServicesEndpoint/pvt/orders/:marketplaceOrderId/cancel',
    sValidator(
      'param',
      type({ marketplaceServicesEndpoint: 'string', marketplaceOrderId: 'string' }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator(
      'json',
      type({
        reason: type('string').describe("Insert here the reason for the order's cancellation."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:marketplaceServicesEndpoint/pvt/orders/:marketplaceOrderId/invoice',
    sValidator(
      'param',
      type({ marketplaceServicesEndpoint: 'string', marketplaceOrderId: 'string' }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator(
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
    sValidator(
      'param',
      type({
        marketplaceServicesEndpoint: 'string',
        marketplaceOrderId: 'string',
        invoiceNumber: 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator(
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
    sValidator(
      'param',
      type({
        marketplaceServicesEndpoint: 'string',
        marketplaceOrderId: 'string',
        invoiceNumber: 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator(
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
