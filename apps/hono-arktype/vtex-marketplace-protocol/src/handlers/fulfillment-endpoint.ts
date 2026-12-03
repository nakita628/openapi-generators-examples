import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FulfillmentItemSchema, OrderPlacementSchema } from '../components'

export const fulfillmentEndpointHandler = new Hono()
  .post(
    '/:fulfillmentEndpoint/pvt/orderForms/simulation',
    sValidator('param', type({ fulfillmentEndpoint: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator(
      'json',
      type({
        'country?': type('string').describe(
          'ISO 3-digit code of the country where the delivery address is located.  This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
        ),
        'geoCoordinates?': type('string[]').describe(
          'Geographic coordinates of the delivery address. This may be used instead of the postalCode, in case the marketplace is configured to accept geolocation. Example of value: `[-22.9443504,-43.1825635]`.',
        ),
        'items?': type(FulfillmentItemSchema).array().describe('Array containing the cart items.'),
        postalCode: type('string').describe(
          'Delivery address postal code. This field is mandatory for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
        ),
        'sc?': type('string').describe(
          'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:fulfillmentEndpoint/pvt/orders',
    sValidator('param', type({ fulfillmentEndpoint: 'string' })),
    sValidator(
      'header',
      type({
        'content-length': 'string',
        authorization: 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
        accept: 'string',
        'accept-enconding': 'string',
        'x-vtex-operation-id': 'string',
        'x-forwarded-proto': 'string',
        'x-forwarded-for': 'string',
        'x-vtex-cache-client-bypass': 'string',
        'content-type': 'string',
        traceparent: 'string',
      }),
    ),
    sValidator('json', OrderPlacementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:fulfillmentEndpoint/pvt/orders/:orderId/cancel',
    sValidator('param', type({ fulfillmentEndpoint: 'string', orderId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator(
      'json',
      type({
        marketplaceOrderId: type('string').describe(
          'Identifies the order. The seller should use this ID to trigger the cancellation of the corresponding order.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:fulfillmentEndpoint/pvt/orders/:sellerOrderId/fulfill',
    sValidator('param', type({ fulfillmentEndpoint: 'string', sellerOrderId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator(
      'json',
      type({
        marketplaceOrderId: type('string').describe(
          'Identifies the order. The seller should use this ID to trigger the fulfillment process of the corresponding order.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
