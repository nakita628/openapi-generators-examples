import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const recordedPurchasesHandler = new Hono()
  .get(
    '/recorded_purchases/:recorded-purchase-id',
    sValidator('param', v.object({ 'recorded-purchase-id': v.string() })),
    sValidator(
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
          'chargebee-business-entity-id': v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recorded_purchases',
    sValidator(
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
    sValidator(
      'form',
      v.pipe(
        v.object({
          app_id: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              'App Identifier in Chargebee. This is the handle created by Chargebee for your app. To get the `app_id`:\n\n* For **Apple** , follow [these steps](https://www.chargebee.com/docs/billing/2.0/mobile-subscriptions/omnichannel-app-store#create-an-omnichannel-subscription-for-in-app-purchases).\n* For **Google** , follow [these steps](https://www.chargebee.com/docs/billing/2.0/mobile-subscriptions/omnichannel-play-store#connect-google-app-to-chargebee-to-generate-unique-app-id-and-notifications-url).\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
          customer: v.optional(
            v.pipe(
              v.object({
                id: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(50)),
                  v.description(
                    'The `id` of the [customer](/docs/api/customers/customer-object#id)\nobject associated with this purchase. The customer is created if one does not already exist.\n',
                  ),
                  v.metadata({ examples: [null], deprecated: false }),
                ),
                email: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.email(), v.maxCodePoints(70)),
                    v.description(
                      'Email of the customer. Used only when the customer is being created.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                first_name: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description(
                      'First name of the customer. Used only when the customer is being created.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
                last_name: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(150)),
                    v.description(
                      'Last name of the customer. Used only when the customer is being created.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                ),
              }),
              v.description(
                'Customer parameters for associating (or creating) the Chargebee customer for this purchase.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          apple_app_store: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  transaction_id: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(100)),
                    v.description(
                      '**Apple App Store** : The StoreKit transaction identifier for the purchase to record (new subscription, expired re-purchase, or one-time product). Prefer this over `apple_app_store[receipt]` when you already have a transaction ID. Mutually exclusive with the receipt + product_id pair.\n\n**Google Play Store**: Not applicable.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  receipt: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(65000)),
                    v.description(
                      '**Apple App Store** : The Base64-encoded App Store receipt used to locate and record the purchase. Use together with `apple_app_store[product_id]`. Mutually exclusive with `apple_app_store[transaction_id]` --- prefer `transaction_id` when you already have it.\n\n**Google Play Store**: Not applicable.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  product_id: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(255)),
                    v.description(
                      '**Apple App Store** : The App Store Connect `product_id` for the purchase. Required when recording via `apple_app_store[receipt]` (use together with `receipt`). Not required when using `apple_app_store[transaction_id]`.\n\n**Google Play Store**: Not applicable.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                }),
              ),
              v.description(
                'Apple App Store--specific payload used to record the purchase. Provide parameters as `apple_app_store[...]`.\n\n**Google Play Store**: Not applicable. Do not send this object for Google purchases.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          google_play_store: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  purchase_token: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(500)),
                    v.description(
                      '**Google Play Store** : Purchase token from the Android billing client. For subscriptions, you can record tokens when the subscription state in Google is [`SUBSCRIPTION_STATE_ACTIVE`](https://developers.google.com/android-publisher/api-ref/rest/v3/purchases.subscriptionsv2#subscriptionstate)\n(or other supported states for your flow). For one-time orders, also pass `google_play_store[product_id]`. Prefer `order_id` when you have it. Mutually exclusive with `google_play_store[order_id]`.\n\n**Apple App Store**: Not applicable.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  product_id: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(255)),
                    v.description(
                      '**Google Play Store** : In-app `product_id` on Google Play for which the purchase must be recorded. Required when recording a one-time order via `google_play_store[purchase_token]`. Not required when using `google_play_store[order_id]`.\n\n**Apple App Store**: Not applicable.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  order_id: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(100)),
                    v.description(
                      '**Google Play Store** : Google Play `orderId`. Recommended for both subscriptions and one-time orders. Prefer this over `purchase_token` when available. Mutually exclusive with `google_play_store[purchase_token]` (+ optional `product_id` for OTO).\n\n**Apple App Store**: Not applicable.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                }),
              ),
              v.description(
                'Google Play Store--specific payload used to record the purchase. Provide parameters as `google_play_store[...]`.\n\n**Apple App Store**: Not applicable. Do not send this object for Apple purchases.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
          omnichannel_subscription: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description(
                      'Specifies the `id`\nto assign as the omnichannel subscription identifier for this purchase. If not provided, Chargebee automatically generates an ID. Applicable to subscription purchases.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                }),
              ),
              v.description(
                'Optional parameters for the omnichannel subscription created from this purchase.\n',
              ),
              v.metadata({ examples: [null], deprecated: false }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
