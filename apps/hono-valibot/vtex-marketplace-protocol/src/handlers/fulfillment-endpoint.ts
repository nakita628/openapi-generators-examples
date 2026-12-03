import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FulfillmentItemSchema, OrderPlacementSchema } from '../components'

export const fulfillmentEndpointHandler = new Hono()
  .post(
    '/:fulfillmentEndpoint/pvt/orderForms/simulation',
    sValidator(
      'param',
      v.object({
        fulfillmentEndpoint: v.pipe(
          v.string(),
          v.metadata({ examples: ['marketplaceexample.externalseller.com'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator(
      'json',
      v.object({
        country: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ISO 3-digit code of the country where the delivery address is located.  This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
            ),
            v.metadata({ examples: ['USA'] }),
          ),
        ),
        geoCoordinates: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['00.00000000'] }))),
            v.description(
              'Geographic coordinates of the delivery address. This may be used instead of the postalCode, in case the marketplace is configured to accept geolocation. Example of value: `[-22.9443504,-43.1825635]`.',
            ),
          ),
        ),
        items: v.optional(
          v.pipe(v.array(FulfillmentItemSchema), v.description('Array containing the cart items.')),
        ),
        postalCode: v.pipe(
          v.string(),
          v.description(
            'Delivery address postal code. This field is mandatory for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
          ),
          v.metadata({ examples: ['12345678'] }),
        ),
        sc: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
            ),
            v.metadata({ examples: ['1'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:fulfillmentEndpoint/pvt/orders',
    sValidator(
      'param',
      v.object({
        fulfillmentEndpoint: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://marketplaceexample.externalseller.com'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-length': v.pipe(v.string(), v.metadata({ examples: ['2183'] })),
        authorization: v.pipe(
          v.string(),
          v.metadata({ examples: ['VTEX key="appKey" token="appToken"'] }),
        ),
        'x-vtex-api-appkey': v.pipe(v.string(), v.metadata({ examples: ['appKey'] })),
        'x-vtex-api-apptoken': v.pipe(v.string(), v.metadata({ examples: ['appToken'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'accept-enconding': v.pipe(v.string(), v.metadata({ examples: ['gzip, deflate'] })),
        'x-vtex-operation-id': v.pipe(
          v.string(),
          v.metadata({ examples: ['8032114b-63e9-4e64-b30c-f7afcf676d7a'] }),
        ),
        'x-forwarded-proto': v.pipe(v.string(), v.metadata({ examples: ['https'] })),
        'x-forwarded-for': v.pipe(
          v.string(),
          v.metadata({ examples: ['179.35.30.186, 130.176.35.67, 172.16.247.49'] }),
        ),
        'x-vtex-cache-client-bypass': v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        traceparent: v.pipe(
          v.string(),
          v.metadata({ examples: ['00-083c0ca18bc8d94183f333809a70cd64-bf5e9a641e230540-00'] }),
        ),
      }),
    ),
    sValidator('json', OrderPlacementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:fulfillmentEndpoint/pvt/orders/:orderId/cancel',
    sValidator(
      'param',
      v.object({
        fulfillmentEndpoint: v.pipe(
          v.string(),
          v.metadata({ examples: ['marketplaceexample.externalseller.com'] }),
        ),
        orderId: v.optional(v.string(), '1138342255777-01'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator(
      'json',
      v.object({
        marketplaceOrderId: v.pipe(
          v.optional(v.string(), '1138342255777-01'),
          v.description(
            'Identifies the order. The seller should use this ID to trigger the cancellation of the corresponding order.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:fulfillmentEndpoint/pvt/orders/:sellerOrderId/fulfill',
    sValidator(
      'param',
      v.object({
        fulfillmentEndpoint: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://marketplaceexample.externalseller.com'] }),
        ),
        sellerOrderId: v.pipe(v.string(), v.metadata({ examples: ['00-1268540501456-01'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        marketplaceOrderId: v.pipe(
          v.string(),
          v.description(
            'Identifies the order. The seller should use this ID to trigger the fulfillment process of the corresponding order.',
          ),
          v.metadata({ examples: ['1138342255777-01'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
