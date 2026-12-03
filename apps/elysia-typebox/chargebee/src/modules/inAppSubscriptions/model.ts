import { t, type UnwrapSchema } from 'elysia'
import { InAppSubscriptionSchema } from '../../components/schemas'

export const InAppSubscriptionsModel = {
  retrieve_store_subscriptionParams: t.Object({
    'in-app-subscription-app-id': t.String({ example: null }),
  }),
  retrieve_store_subscriptionHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  retrieve_store_subscriptionBody: t.Object(
    {
      receipt: t.String({
        maxLength: 65000,
        example: null,
        description:
          '**Apple App Store** : The Base64 encoded [App Store in-app purchase receipt](https://developer.apple.com/documentation/storekit/original_api_for_in-app_purchase/validating_receipts_with_the_app_store?language=objc#overview) taken from the Apple device after successful creation of the in-app purchase subscription.\n**Google Play Store** : The purchase `token` taken from the Android device after the successful creation of an in-app purchase subscription.\n',
        deprecated: false,
      }),
    },
    { example: null },
  ),
  retrieve_store_subscriptionResponse200: t.Object(
    {
      in_app_subscriptions: t.Array(InAppSubscriptionSchema, {
        example: null,
        description: 'Array of in_app_subscription object\n',
      }),
    },
    { example: null },
  ),
  import_receiptParams: t.Object({ 'in-app-subscription-app-id': t.String({ example: null }) }),
  import_receiptHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  import_receiptBody: t.Object(
    {
      receipt: t.String({
        maxLength: 65000,
        example: null,
        description:
          '**Apple App Store** : The Base64 encoded [App Store in-app purchase receipt](https://developer.apple.com/documentation/storekit/original_api_for_in-app_purchase/validating_receipts_with_the_app_store?language=objc#overview) taken from the Apple device after successful creation of the in-app purchase subscription.\n**Google Play Store** : The purchase `token` taken from the Android device after the successful creation of an in-app purchase subscription.\n',
        deprecated: false,
      }),
      product: t.Optional(
        t.Object(
          {
            currency_code: t.String({
              maxLength: 3,
              example: null,
              description:
                '**Apple App Store** : The currency code ([ISO 4217 format](https://www.chargebee.com/docs/supported-currencies.html)) for the product.\n**Google Play Store** : This parameter is **not applicable** to the Google Play Store. If the value is passed, it will return a validation error.\n',
              deprecated: false,
            }),
          },
          { example: null, description: 'Parameters for product\n', deprecated: false },
        ),
      ),
      customer: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  '**Apple App Store** : The unique `id` in Chargebee for the customer who made this purchase. If not provided, the value is considered to be `original_transaction_id` (the transaction identifier at Apple, of the original purchase). If the customer record is not found in Chargebee, it is created.\n**Google Play Store** : The unique `id` of the customer who made this purchase via Google Play Store. This unique `id` will be used as customer ID within Chargebee. If not provided, `subscription_id` (random unique `id`) will be the customer ID. If the customer ID already exists in Chargebee then subscription will be associated with this customer ID.\n',
                deprecated: false,
              }),
            ),
            email: t.Optional(
              t.String({
                format: 'email',
                maxLength: 70,
                example: null,
                description:
                  '**Apple App Store** : The email ID of the customer who made this purchase.\n**Google Play Store**: The email ID of the customer who made this purchase.\n',
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for customer\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  import_receiptResponse200: t.Object(
    {
      in_app_subscriptions: t.Array(InAppSubscriptionSchema, {
        example: null,
        description: 'Array of in_app_subscription object\n',
      }),
    },
    { example: null },
  ),
  import_subscription_without_receiptParams: t.Object({
    'in-app-subscription-app-id': t.String({ example: null }),
  }),
  import_subscription_without_receiptHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  import_subscription_without_receiptBody: t.Object(
    {
      subscription: t.Optional(
        t.Object(
          {
            id: t.String({
              maxLength: 50,
              example: null,
              description:
                'This parameter is known as `original_transaction_id` in Apple App Store. You can get the value of `original_transaction_id` from the [`latest_receipt_info`](https://developer.apple.com/documentation/appstorereceipts/responsebody/latest_receipt_info). The `latest_receipt_info` is an array that contains all in-app purchase transactions.\n',
              deprecated: false,
            }),
            started_at: t.Integer({
              format: 'unix-time',
              maximum: 9007199254740991,
              example: null,
              description:
                'The time at which the subscription has started or going to be started. You can find this value from the oldest `purchase_date_ms`.\n',
              deprecated: false,
            }),
            term_start: t.Integer({
              format: 'unix-time',
              maximum: 9007199254740991,
              example: null,
              description:
                'Start date of the billing period for the subscription. You can find it from the `purchase_date_ms` field in receipt payload.\n',
              deprecated: false,
            }),
            term_end: t.Integer({
              format: 'unix-time',
              maximum: 9007199254740991,
              example: null,
              description:
                'End date of the billing period for the subscription. You can find it from the `expires_date_ms` field in receipt payload.\n',
              deprecated: false,
            }),
            product_id: t.String({
              maxLength: 96,
              example: null,
              description:
                'The unique identifier of the product as configured in App Store Connect.\n',
              deprecated: false,
            }),
            currency_code: t.String({
              maxLength: 3,
              example: null,
              description:
                'The currency code ([ISO 4217 format](https://www.chargebee.com/docs/supported-currencies.html)\n) for the product.\n',
              deprecated: false,
            }),
            transaction_id: t.String({
              maxLength: 43,
              example: null,
              description:
                'Transaction ID value as mentioned in the [`latest_receipt_info`](https://developer.apple.com/documentation/appstorereceipts/responsebody/latest_receipt_info).\nThis must be unique across subscriptions.\n',
              deprecated: false,
            }),
            is_trial: t.Optional(
              t.BooleanString({
                example: null,
                description:
                  'Indicates if the subscription is in trial for the term start and term end. The default value is `false`\n.\n',
                default: false,
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for subscription\n', deprecated: false },
        ),
      ),
      customer: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  'The unique [id](/docs/api/customers/create-a-customer#id) in Chargebee for the customer who made this purchase. If not provided, the value is considered to be [original_transaction_id](https://developer.apple.com/documentation/appstorereceipts/original_transaction_id?language=objc) (the transaction identifier at Apple, of the original purchase.). If the customer record is not found in Chargebee, it is created.\n',
                deprecated: false,
              }),
            ),
            email: t.Optional(
              t.String({
                format: 'email',
                maxLength: 70,
                example: null,
                description: 'The email ID of the customer who made this purchase.\n',
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for customer\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  import_subscription_without_receiptResponse200: t.Object(
    { in_app_subscription: InAppSubscriptionSchema },
    { example: null },
  ),
  process_purchase_commandParams: t.Object({
    'in-app-subscription-app-id': t.String({ example: null }),
  }),
  process_purchase_commandHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  process_purchase_commandBody: t.Object(
    {
      receipt: t.String({
        maxLength: 65000,
        example: null,
        description:
          '**Apple App Store** : The Base64 encoded [App Store in-app purchase receipt](https://developer.apple.com/documentation/storekit/original_api_for_in-app_purchase/validating_receipts_with_the_app_store?language=objc#overview) taken from the Apple device after successful creation of the in-app purchase subscription.\n**Google Play Store** : The purchase `token` taken from the Android device after the successful creation of an in-app purchase subscription.\n',
        deprecated: false,
      }),
      product: t.Optional(
        t.Object(
          {
            id: t.String({
              maxLength: 96,
              example: null,
              description:
                '**Google Play Store** :\nThe unique identifier of the product purchased. The value of this parameter is the `productId`\n/`subscriptionId`\nor `sku`\nreceived from the [Google Play Store](https://developers.google.com/android-publisher/api-ref/rest/v3/inappproducts/get).  \n**Note:**\nThe `max chars`\nlimit is `95`\nfor Google Play Store.\n\n**Apple App Store** :\nThe [unique identifier](https://developer.apple.com/documentation/storekit/product/id/)\n(created in [App Store Connect](https://appstoreconnect.apple.com/login)\n) of the product purchased.\n',
              deprecated: false,
            }),
            currency_code: t.String({
              maxLength: 3,
              example: null,
              description:
                '**Google Play Store** :\nThis parameter is **not applicable**\nto the Google Play Store. If the value is passed, it will return a validation error.\n\n**Apple App Store**:\nThe currency code (ISO 4217 format) for the product.\n',
              deprecated: false,
            }),
            price: t.Integer({
              format: 'int32',
              minimum: 0,
              maximum: 2147483647,
              example: null,
              description:
                '**Google Play Store** :\nThis parameter is **not applicable**\nto the Google Play Store. If the value is passed, it will return a validation error.\n\n**Apple App Store** :\nThe price paid by the customer for this product. The unit [depends on the type of currency](/docs/api/getting-started).\nProvide either this or `product[price_in_decimal]`\n.  \n**Note**:\n\n* When the value of `product[price]` is passed through this API then it will override the product price configured in Chargebee while creating a subscription.\n* When no `product[price]` is passed and the `product[id]` does not exist in Chargebee then this API will return an error.\n* During the reactivation of a subscription, the old price of the subscription will be considered irrespective of the value of the `product[price]` passed through this API.\n',
              deprecated: false,
            }),
            name: t.Optional(
              t.String({
                maxLength: 46,
                example: null,
                description:
                  '**Google Play Store** :\nThe name (created in [Play Store Console](https://play.google.com/console/about/)\n) of the product purchased. If not passed then the `product[id]`\nwill be considered as the value of `product[name]`\n.\noptional, string, max chars=46\n\n**Apple App Store** :\nThe name (created in [App Store Connect](https://appstoreconnect.apple.com/login)\n) of the product purchased.\n',
                deprecated: false,
              }),
            ),
            price_in_decimal: t.Optional(
              t.String({
                maxLength: 39,
                example: null,
                description:
                  '**Google Play Store** :\nThis parameter is **not applicable**\nto the Google Play Store. If the value is passed, it will return a validation error.\n\n**Apple App Store** :\nThe price paid by the customer for the product. The value is in decimal and in major units of the currency. Provide either this or `product[price]`\n.\n',
                deprecated: false,
              }),
            ),
            period: t.Optional(
              t.String({
                maxLength: 3,
                example: null,
                description:
                  '**Google Play Store** :\nThis parameter is **not applicable**\nto the Google Play Store. If the value is passed, it will return a validation error.\n\n**Apple App Store** :\nThis is the renewal period of the subscription. For example, 1, 2, 3, and so on. This is an `optional`\nparameter. The parameter value is `required`\nif the product(s) are not imported to Chargebee from Apple App Store.\n',
                deprecated: false,
              }),
            ),
            period_unit: t.Optional(
              t.String({
                maxLength: 3,
                example: null,
                description:
                  '**Google Play Store** :\nThis parameter is **not applicable**\nto the Google Play Store. If the value is passed, it will return a validation error.\n\n**Apple App Store** :\nThis is the unit of the renewal period. For example, `0`\nrepresents the `day`\n,`1`\nrepresents the `week`\n, `2`\nrepresents the `month`\n, and `3`\nrepresents the `year`.\nThis is an `optional`\nparameter. The parameter value is `required`\nif the product(s) are not imported to Chargebee from Apple App Store.  \n**Note**\nSince the Apple App Store receipt does not have the subscription renewal period information for trial subscriptions, `product[period]` and `product[period_unit]` are needed, to create a subscription in Chargebee with the trial period. If these parameters are not passed and the receipt has trial information then Chargebee will return a validation error.\n',
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for product\n', deprecated: false },
        ),
      ),
      customer: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.String({
                maxLength: 50,
                example: null,
                description:
                  '**Google Play Store** :\nThe unique [id](/docs/api/customers/create-a-customer#id)\nin Chargebee for the customer who made this purchase via Google Play Store. If not provided, `subscription_id`\n(random unique id) will be the `customer[id]`.\nIf the customer record is not found in Chargebee, it is created.\noptional, string, max chars=50\n\n**Apple App Store** :\nThe unique [id](/docs/api/customers/create-a-customer#id)\nin Chargebee for the customer who made this purchase. If not provided, the value is considered to be [original_transaction_id](https://developer.apple.com/documentation/appstorereceipts/original_transaction_id?language=objc)\n(the transaction identifier at Apple, of the original purchase). If the customer record is not found in Chargebee, it is created.\n',
                deprecated: false,
              }),
            ),
            email: t.Optional(
              t.String({
                format: 'email',
                maxLength: 70,
                example: null,
                description: 'The email address of the customer who made the purchase.\n',
                deprecated: false,
              }),
            ),
            first_name: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'The first name of the customer who made the purchase.\n',
                deprecated: false,
              }),
            ),
            last_name: t.Optional(
              t.String({
                maxLength: 150,
                example: null,
                description: 'The last name of the customer who made the purchase.\n',
                deprecated: false,
              }),
            ),
          },
          { example: null, description: 'Parameters for customer\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  process_purchase_commandResponse200: t.Object(
    { in_app_subscription: InAppSubscriptionSchema },
    { example: null },
  ),
} as const

export type InAppSubscriptionsModel = {
  [k in keyof typeof InAppSubscriptionsModel]: UnwrapSchema<(typeof InAppSubscriptionsModel)[k]>
}
