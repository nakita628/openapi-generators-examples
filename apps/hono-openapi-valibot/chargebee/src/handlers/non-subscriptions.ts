import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  NonSubscriptionSchema,
} from '../components'

export const nonSubscriptionsHandler = new Hono().post(
  '/non_subscriptions/:non-subscription-app-id/one_time_purchase',
  describeRoute({
    tags: ['non_subscriptions'],
    summary: 'One time purchase',
    description:
      'This API is used to sync consumable, non-consumable, and non-renewing product payments in Chargebee.\n',
    operationId: 'one_time_purchase',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              v.pipe(
                v.object({
                  non_subscription: v.pipe(
                    NonSubscriptionSchema,
                    v.description('Resource object representing non_subscription\n'),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
          },
        },
      },
      '400': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_400Schema) } },
      },
      '401': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_401Schema) } },
      },
      '403': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_403Schema) } },
      },
      '404': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_404Schema) } },
      },
      '405': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_405Schema) } },
      },
      '409': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_409Schema) } },
      },
      '422': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_422Schema) } },
      },
      '429': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_429Schema) } },
      },
      '500': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_500Schema) } },
      },
      '503': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_503Schema) } },
      },
    },
    deprecated: false,
    security: [{ BasicAuth: [] }],
  }),
  validator(
    'param',
    v.object({ 'non-subscription-app-id': v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  ),
  validator(
    'header',
    v.partial(
      v.object({
        'chargebee-request-origin-device': v.pipe(
          v.string(),
          v.description('The device from which the customer has made the request'),
          v.metadata({ examples: ['Android'] }),
        ),
        'chargebee-request-origin-user': v.pipe(
          v.pipe(v.string(), v.email()),
          v.description(
            'The email address of your customer/user. Use this when the email address has only ASCII characters.',
          ),
          v.metadata({ examples: ['user@example.com'] }),
        ),
        'chargebee-request-origin-user-encoded': v.pipe(
          v.pipe(v.string(), v.email()),
          v.description(
            'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
          ),
          v.metadata({ examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'] }),
        ),
        'chargebee-request-origin-ip': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
            ),
          ),
          v.description('The IP address of the customer where the request originated'),
          v.metadata({ examples: ['192.168.1.2'] }),
        ),
        'chargebee-event-actions': v.pipe(
          v.literal('all-disabled'),
          v.description('skip all actions to be done on the events'),
        ),
        'chargebee-event-email': v.pipe(
          v.literal('all-disabled'),
          v.description('skip only emails'),
        ),
        'chargebee-event-webhook': v.pipe(
          v.literal('all-disabled'),
          v.description(' skip only webhooks'),
        ),
        'chargebee-business-entity-id': v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description(
            'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          ),
        ),
      }),
    ),
  ),
  validator(
    'form',
    v.pipe(
      v.object({
        receipt: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(65000)),
          v.description(
            '**Google Play Store** :\nThe purchase `token`\ntaken from the Android device after successful creation of the in-app purchase.\n\n**Apple App Store** :\nThe Base64 encoded [App Store in-app purchase receipt](https://developer.apple.com/documentation/storekit/original_api_for_in-app_purchase/validating_receipts_with_the_app_store?language=objc#overview)\ntaken from the Apple device after successful creation of the in-app purchase.\n',
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        product: v.optional(
          v.pipe(
            v.object({
              id: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(96)),
                v.description(
                  '**Google Play Store** : The unique identifier of the product purchased. The value of this parameter is the `productId` or `sku` received from the [Google Play Store](https://developers.google.com/android-publisher/api-ref/rest/v3/inappproducts/get).  \n**Note:**\nThe `max chars`\nlimit is `95`\nfor the Google Play Store.\n\n**Apple App Store** : The [unique identifier](https://developer.apple.com/documentation/storekit/product/id/) (created in [App Store Connect](https://appstoreconnect.apple.com/login)) of the product purchased.\n',
                ),
                v.metadata({ examples: [null], deprecated: false }),
              ),
              currency_code: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(3)),
                v.description(
                  '**Google Play Store** :\nThis parameter is **not applicable**\nto the **Google Play Store**.\nIf the value is passed, it will return a validation error.\n\n**Apple App Store**:\nThe currency code (ISO 4217 format) for the product.\n',
                ),
                v.metadata({ examples: [null], deprecated: false }),
              ),
              price: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                  v.minValue(0),
                ),
                v.description(
                  '**Google Play Store** :\nThis parameter is **not applicable**\nto the **Google Play Store**.\nIf the value is passed, it will return a validation error.\n\n**Apple App Store** :\nThe price paid by the customer for this product. The unit [depends on the type of currency](/docs/api/getting-started).\nProvide either this or `product[price_in_decimal]`\n.\n',
                ),
                v.metadata({ examples: [null], deprecated: false }),
              ),
              type: v.pipe(
                v.picklist(['consumable', 'non_consumable', 'non_renewing_subscription']),
                v.description(
                  'The type of product for one time purchase.\n\n* consumable - This value represents a type of one-time purchase that provides users with in-app benefits or effects that can be consumed or depleted over time, such as lives, gems, boosts, or digital tips. Once consumed, the purchased item is no longer available and must be repurchased to obtain its benefits again.\n* non_consumable - The value represents a type of in-app purchase that provides a permanent benefit to the user and can be purchased once without expiration. This type of purchase is typically used to offer premium features or content that enhance the user experience of the app, such as additional filters or cosmetic items in a game.\n* non_renewing_subscription - The value represents a type of subscription that grants access to services or content for a limited period of time, such as a season pass to in-game content. Unlike other subscription models, this type of subscription does not renew automatically and requires people to purchase a new subscription once it concludes to continue accessing the content or services.\n',
                ),
                v.metadata({ examples: [null], deprecated: false }),
              ),
              name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(96)),
                  v.description(
                    '**Google Play Store** :\nThe name (created in [Play Store Console](https://play.google.com/console/about/)\n) of the product purchased. If not passed then the `product[id]`\nwill be considered as the value of `product[name]`.\n\n**Apple App Store** :\nThe name (created in [App Store Connect](https://appstoreconnect.apple.com/login)\n) of the product purchased.\n',
                  ),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
              ),
              price_in_decimal: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(39)),
                  v.description(
                    '**Google Play Store** :\nThis parameter is **not applicable** to the **Google Play Store**. If the value is passed, it will return a validation error.\n\n**Apple App Store** : The price paid by the customer for the product. The value is in decimal and in major units of the currency. Provide either this or `product[price]`.\n',
                  ),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
              ),
            }),
            v.description('Parameters for product\n'),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        customer: v.optional(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(50)),
                  v.description(
                    '**Google Play Store** :\nThe unique [id](/docs/api/customers/create-a-customer#id)\nin Chargebee for the customer who made this purchase via Google Play Store. If not provided, a random unique ID generated for the purchase token will be the `customer[id]`.\nIf the customer record is not found in Chargebee, it is created.\n\n**Apple App Store** :\nThe unique [id](/docs/api/customers/create-a-customer#id)\nin Chargebee for the customer who made this purchase. If not provided, the value is considered to be [original_transaction_id](https://developer.apple.com/documentation/appstorereceipts/original_transaction_id?language=objc)\n(the transaction identifier at Apple, of the original purchase). If the customer record is not found in Chargebee, it is created.\n',
                  ),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
                email: v.pipe(
                  v.pipe(v.string(), v.email(), v.maxCodePoints(70)),
                  v.description('The email address of the customer who made the purchase.\n'),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
                first_name: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(150)),
                  v.description('The first name of the customer who made the purchase.\n'),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
                last_name: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(150)),
                  v.description('The last name of the customer who made the purchase.\n'),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
              }),
            ),
            v.description('Parameters for customer\n'),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
