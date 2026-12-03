import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { FulfillmentItemSchema, OrderPlacementSchema } from '../components'

export const fulfillmentEndpointHandler = new Hono()
  .post(
    '/:fulfillmentEndpoint/pvt/orderForms/simulation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fulfillmentEndpoint: Schema.String.annotate({
            jsonSchemaExamples: ['marketplaceexample.externalseller.com'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ISO 3-digit code of the country where the delivery address is located.  This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
              jsonSchemaExamples: ['USA'],
            }),
          ),
          geoCoordinates: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['00.00000000'] })).annotate({
              description:
                'Geographic coordinates of the delivery address. This may be used instead of the postalCode, in case the marketplace is configured to accept geolocation. Example of value: `[-22.9443504,-43.1825635]`.',
            }),
          ),
          items: Schema.optionalKey(
            Schema.Array(FulfillmentItemSchema).annotate({
              description: 'Array containing the cart items.',
            }),
          ),
          postalCode: Schema.String.annotate({
            description:
              'Delivery address postal code. This field is mandatory for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
            jsonSchemaExamples: ['12345678'],
          }),
          sc: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
              jsonSchemaExamples: ['1'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:fulfillmentEndpoint/pvt/orders',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fulfillmentEndpoint: Schema.String.annotate({
            jsonSchemaExamples: ['https://marketplaceexample.externalseller.com'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-length': Schema.String.annotate({ jsonSchemaExamples: ['2183'] }),
          authorization: Schema.String.annotate({
            jsonSchemaExamples: ['VTEX key="appKey" token="appToken"'],
          }),
          'x-vtex-api-appkey': Schema.String.annotate({ jsonSchemaExamples: ['appKey'] }),
          'x-vtex-api-apptoken': Schema.String.annotate({ jsonSchemaExamples: ['appToken'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'accept-enconding': Schema.String.annotate({ jsonSchemaExamples: ['gzip, deflate'] }),
          'x-vtex-operation-id': Schema.String.annotate({
            jsonSchemaExamples: ['8032114b-63e9-4e64-b30c-f7afcf676d7a'],
          }),
          'x-forwarded-proto': Schema.String.annotate({ jsonSchemaExamples: ['https'] }),
          'x-forwarded-for': Schema.String.annotate({
            jsonSchemaExamples: ['179.35.30.186, 130.176.35.67, 172.16.247.49'],
          }),
          'x-vtex-cache-client-bypass': Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          traceparent: Schema.String.annotate({
            jsonSchemaExamples: ['00-083c0ca18bc8d94183f333809a70cd64-bf5e9a641e230540-00'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrderPlacementSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:fulfillmentEndpoint/pvt/orders/:orderId/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fulfillmentEndpoint: Schema.String.annotate({
            jsonSchemaExamples: ['marketplaceexample.externalseller.com'],
          }),
          orderId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1138342255777-01')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceOrderId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('1138342255777-01')),
          ).annotate({
            description:
              'Identifies the order. The seller should use this ID to trigger the cancellation of the corresponding order.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:fulfillmentEndpoint/pvt/orders/:sellerOrderId/fulfill',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fulfillmentEndpoint: Schema.String.annotate({
            jsonSchemaExamples: ['https://marketplaceexample.externalseller.com'],
          }),
          sellerOrderId: Schema.String.annotate({ jsonSchemaExamples: ['00-1268540501456-01'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceOrderId: Schema.String.annotate({
            description:
              'Identifies the order. The seller should use this ID to trigger the fulfillment process of the corresponding order.',
            jsonSchemaExamples: ['1138342255777-01'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
