import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                non_subscription: NonSubscriptionSchema.describe(
                  'Resource object representing non_subscription\n',
                ),
              }),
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
  validator('param', type({ 'non-subscription-app-id': 'string' })),
  validator(
    'header',
    type({
      'chargebee-request-origin-device?': type('string').describe(
        'The device from which the customer has made the request',
      ),
      'chargebee-request-origin-user?': type('string.email').describe(
        'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      ),
      'chargebee-request-origin-user-encoded?': type('string.email').describe(
        'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      ),
      'chargebee-request-origin-ip?': type('string')
        .and(
          /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
        )
        .describe('The IP address of the customer where the request originated'),
      'chargebee-event-actions?': type("'all-disabled'").describe(
        'skip all actions to be done on the events',
      ),
      'chargebee-event-email?': type("'all-disabled'").describe('skip only emails'),
      'chargebee-event-webhook?': type("'all-disabled'").describe(' skip only webhooks'),
      'chargebee-business-entity-id?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
        ),
    }),
  ),
  validator(
    'form',
    type({
      receipt: type('string')
        .narrow((data, ctx) => [...data].length <= 65000 || ctx.mustBe('at most 65000 characters'))
        .describe(
          '**Google Play Store** :\nThe purchase `token`\ntaken from the Android device after successful creation of the in-app purchase.\n\n**Apple App Store** :\nThe Base64 encoded [App Store in-app purchase receipt](https://developer.apple.com/documentation/storekit/original_api_for_in-app_purchase/validating_receipts_with_the_app_store?language=objc#overview)\ntaken from the Apple device after successful creation of the in-app purchase.\n',
        ),
      'product?': type({
        id: type('string')
          .narrow((data, ctx) => [...data].length <= 96 || ctx.mustBe('at most 96 characters'))
          .describe(
            '**Google Play Store** : The unique identifier of the product purchased. The value of this parameter is the `productId` or `sku` received from the [Google Play Store](https://developers.google.com/android-publisher/api-ref/rest/v3/inappproducts/get).  \n**Note:**\nThe `max chars`\nlimit is `95`\nfor the Google Play Store.\n\n**Apple App Store** : The [unique identifier](https://developer.apple.com/documentation/storekit/product/id/) (created in [App Store Connect](https://appstoreconnect.apple.com/login)) of the product purchased.\n',
          ),
        currency_code: type('string')
          .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
          .describe(
            '**Google Play Store** :\nThis parameter is **not applicable**\nto the **Google Play Store**.\nIf the value is passed, it will return a validation error.\n\n**Apple App Store**:\nThe currency code (ISO 4217 format) for the product.\n',
          ),
        price: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0')
          .describe(
            '**Google Play Store** :\nThis parameter is **not applicable**\nto the **Google Play Store**.\nIf the value is passed, it will return a validation error.\n\n**Apple App Store** :\nThe price paid by the customer for this product. The unit [depends on the type of currency](/docs/api/getting-started).\nProvide either this or `product[price_in_decimal]`\n.\n',
          ),
        type: type("'consumable' | 'non_consumable' | 'non_renewing_subscription'").describe(
          'The type of product for one time purchase.\n\n* consumable - This value represents a type of one-time purchase that provides users with in-app benefits or effects that can be consumed or depleted over time, such as lives, gems, boosts, or digital tips. Once consumed, the purchased item is no longer available and must be repurchased to obtain its benefits again.\n* non_consumable - The value represents a type of in-app purchase that provides a permanent benefit to the user and can be purchased once without expiration. This type of purchase is typically used to offer premium features or content that enhance the user experience of the app, such as additional filters or cosmetic items in a game.\n* non_renewing_subscription - The value represents a type of subscription that grants access to services or content for a limited period of time, such as a season pass to in-game content. Unlike other subscription models, this type of subscription does not renew automatically and requires people to purchase a new subscription once it concludes to continue accessing the content or services.\n',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 96 || ctx.mustBe('at most 96 characters'))
          .describe(
            '**Google Play Store** :\nThe name (created in [Play Store Console](https://play.google.com/console/about/)\n) of the product purchased. If not passed then the `product[id]`\nwill be considered as the value of `product[name]`.\n\n**Apple App Store** :\nThe name (created in [App Store Connect](https://appstoreconnect.apple.com/login)\n) of the product purchased.\n',
          ),
        'price_in_decimal?': type('string')
          .narrow((data, ctx) => [...data].length <= 39 || ctx.mustBe('at most 39 characters'))
          .describe(
            '**Google Play Store** :\nThis parameter is **not applicable** to the **Google Play Store**. If the value is passed, it will return a validation error.\n\n**Apple App Store** : The price paid by the customer for the product. The value is in decimal and in major units of the currency. Provide either this or `product[price]`.\n',
          ),
      }).describe('Parameters for product\n'),
      'customer?': type({
        'id?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            '**Google Play Store** :\nThe unique [id](/docs/api/customers/create-a-customer#id)\nin Chargebee for the customer who made this purchase via Google Play Store. If not provided, a random unique ID generated for the purchase token will be the `customer[id]`.\nIf the customer record is not found in Chargebee, it is created.\n\n**Apple App Store** :\nThe unique [id](/docs/api/customers/create-a-customer#id)\nin Chargebee for the customer who made this purchase. If not provided, the value is considered to be [original_transaction_id](https://developer.apple.com/documentation/appstorereceipts/original_transaction_id?language=objc)\n(the transaction identifier at Apple, of the original purchase). If the customer record is not found in Chargebee, it is created.\n',
          ),
        'email?': type('string.email')
          .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
          .describe('The email address of the customer who made the purchase.\n'),
        'first_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
          .describe('The first name of the customer who made the purchase.\n'),
        'last_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
          .describe('The last name of the customer who made the purchase.\n'),
      }).describe('Parameters for customer\n'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
