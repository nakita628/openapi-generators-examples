import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FulfillmentItemSchema, OrderPlacementSchema } from '../components'

export const fulfillmentEndpointHandler = new Hono()
  .post(
    '/:fulfillmentEndpoint/pvt/orderForms/simulation',
    tbValidator(
      'param',
      Type.Object({
        fulfillmentEndpoint: Type.String({ examples: ['marketplaceexample.externalseller.com'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        country: Type.Optional(
          Type.String({
            description:
              'ISO 3-digit code of the country where the delivery address is located.  This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
            examples: ['USA'],
          }),
        ),
        geoCoordinates: Type.Optional(
          Type.Array(Type.String({ examples: ['00.00000000'] }), {
            description:
              'Geographic coordinates of the delivery address. This may be used instead of the postalCode, in case the marketplace is configured to accept geolocation. Example of value: `[-22.9443504,-43.1825635]`.',
          }),
        ),
        items: Type.Optional(
          Type.Array(FulfillmentItemSchema, { description: 'Array containing the cart items.' }),
        ),
        postalCode: Type.String({
          description:
            'Delivery address postal code. This field is mandatory for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
          examples: ['12345678'],
        }),
        sc: Type.Optional(
          Type.String({
            description:
              'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
            examples: ['1'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:fulfillmentEndpoint/pvt/orders',
    tbValidator(
      'param',
      Type.Object({
        fulfillmentEndpoint: Type.String({
          examples: ['https://marketplaceexample.externalseller.com'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-length': Type.String({ examples: ['2183'] }),
        authorization: Type.String({ examples: ['VTEX key="appKey" token="appToken"'] }),
        'x-vtex-api-appkey': Type.String({ examples: ['appKey'] }),
        'x-vtex-api-apptoken': Type.String({ examples: ['appToken'] }),
        accept: Type.String({ examples: ['application/json'] }),
        'accept-enconding': Type.String({ examples: ['gzip, deflate'] }),
        'x-vtex-operation-id': Type.String({ examples: ['8032114b-63e9-4e64-b30c-f7afcf676d7a'] }),
        'x-forwarded-proto': Type.String({ examples: ['https'] }),
        'x-forwarded-for': Type.String({
          examples: ['179.35.30.186, 130.176.35.67, 172.16.247.49'],
        }),
        'x-vtex-cache-client-bypass': Type.String({ examples: ['1'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
        traceparent: Type.String({
          examples: ['00-083c0ca18bc8d94183f333809a70cd64-bf5e9a641e230540-00'],
        }),
      }),
    ),
    tbValidator('json', OrderPlacementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:fulfillmentEndpoint/pvt/orders/:orderId/cancel',
    tbValidator(
      'param',
      Type.Object({
        fulfillmentEndpoint: Type.String({ examples: ['marketplaceexample.externalseller.com'] }),
        orderId: Type.Optional(Type.String({ default: '1138342255777-01' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        marketplaceOrderId: Type.Optional(
          Type.String({
            description:
              'Identifies the order. The seller should use this ID to trigger the cancellation of the corresponding order.',
            default: '1138342255777-01',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:fulfillmentEndpoint/pvt/orders/:sellerOrderId/fulfill',
    tbValidator(
      'param',
      Type.Object({
        fulfillmentEndpoint: Type.String({
          examples: ['https://marketplaceexample.externalseller.com'],
        }),
        sellerOrderId: Type.String({ examples: ['00-1268540501456-01'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        marketplaceOrderId: Type.String({
          description:
            'Identifies the order. The seller should use this ID to trigger the fulfillment process of the corresponding order.',
          examples: ['1138342255777-01'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
