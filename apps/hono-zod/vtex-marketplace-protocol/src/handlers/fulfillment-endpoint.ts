import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FulfillmentItemSchema, OrderPlacementSchema } from '../components'

export const fulfillmentEndpointHandler = new Hono()
  .post(
    '/:fulfillmentEndpoint/pvt/orderForms/simulation',
    sValidator(
      'param',
      z.object({
        fulfillmentEndpoint: z
          .string()
          .meta({ examples: ['marketplaceexample.externalseller.com'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        country: z
          .string()
          .meta({
            description:
              'ISO 3-digit code of the country where the delivery address is located.  This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
            examples: ['USA'],
          })
          .exactOptional(),
        geoCoordinates: z
          .array(z.string().meta({ examples: ['00.00000000'] }))
          .meta({
            description:
              'Geographic coordinates of the delivery address. This may be used instead of the postalCode, in case the marketplace is configured to accept geolocation. Example of value: `[-22.9443504,-43.1825635]`.',
          })
          .exactOptional(),
        items: z
          .array(FulfillmentItemSchema)
          .meta({ description: 'Array containing the cart items.' })
          .exactOptional(),
        postalCode: z
          .string()
          .meta({
            description:
              'Delivery address postal code. This field is mandatory for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
            examples: ['12345678'],
          }),
        sc: z
          .string()
          .meta({
            description:
              'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
            examples: ['1'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:fulfillmentEndpoint/pvt/orders',
    sValidator(
      'param',
      z.object({
        fulfillmentEndpoint: z
          .string()
          .meta({ examples: ['https://marketplaceexample.externalseller.com'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-length': z.string().meta({ examples: ['2183'] }),
        authorization: z.string().meta({ examples: ['VTEX key="appKey" token="appToken"'] }),
        'x-vtex-api-appkey': z.string().meta({ examples: ['appKey'] }),
        'x-vtex-api-apptoken': z.string().meta({ examples: ['appToken'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
        'accept-enconding': z.string().meta({ examples: ['gzip, deflate'] }),
        'x-vtex-operation-id': z
          .string()
          .meta({ examples: ['8032114b-63e9-4e64-b30c-f7afcf676d7a'] }),
        'x-forwarded-proto': z.string().meta({ examples: ['https'] }),
        'x-forwarded-for': z
          .string()
          .meta({ examples: ['179.35.30.186, 130.176.35.67, 172.16.247.49'] }),
        'x-vtex-cache-client-bypass': z.string().meta({ examples: ['1'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
        traceparent: z
          .string()
          .meta({ examples: ['00-083c0ca18bc8d94183f333809a70cd64-bf5e9a641e230540-00'] }),
      }),
    ),
    sValidator('json', OrderPlacementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:fulfillmentEndpoint/pvt/orders/:orderId/cancel',
    sValidator(
      'param',
      z.object({
        fulfillmentEndpoint: z
          .string()
          .meta({ examples: ['marketplaceexample.externalseller.com'] }),
        orderId: z.string().default('1138342255777-01'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        marketplaceOrderId: z
          .string()
          .default('1138342255777-01')
          .meta({
            description:
              'Identifies the order. The seller should use this ID to trigger the cancellation of the corresponding order.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:fulfillmentEndpoint/pvt/orders/:sellerOrderId/fulfill',
    sValidator(
      'param',
      z.object({
        fulfillmentEndpoint: z
          .string()
          .meta({ examples: ['https://marketplaceexample.externalseller.com'] }),
        sellerOrderId: z.string().meta({ examples: ['00-1268540501456-01'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        marketplaceOrderId: z
          .string()
          .meta({
            description:
              'Identifies the order. The seller should use this ID to trigger the fulfillment process of the corresponding order.',
            examples: ['1138342255777-01'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
