import { Elysia } from 'elysia'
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
  CustomerSchema,
  RecordedPurchaseSchema,
} from '../../components/schemas'
import { RecordedPurchasesModel } from './model'

export const recordedPurchases = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    Customer: CustomerSchema,
    RecordedPurchase: RecordedPurchaseSchema,
  })
  .get('/recorded_purchases/:recorded-purchase-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RecordedPurchasesModel.retrieve_a_recorded_purchaseParams,
    headers: RecordedPurchasesModel.retrieve_a_recorded_purchaseHeaders,
    response: {
      200: RecordedPurchasesModel.retrieve_a_recorded_purchaseResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['recorded_purchases'],
      summary: 'Retrieve a recorded purchase',
      description:
        'Retrieves a `recorded_purchase` object using the `recorded_purchase.id` returned by the [Record a Purchase API](/docs/api/recorded_purchases/record-a-purchase).\n\nUse this to poll job `status` and, when `completed`, obtain `omnichannel_transaction_id` plus either `linked_omnichannel_subscriptions` (subscription) or `linked_omnichannel_one_time_orders` (one-time order).\n',
      operationId: 'retrieve_a_recorded_purchase',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/recorded_purchases', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RecordedPurchasesModel.record_a_purchaseHeaders,
    body: RecordedPurchasesModel.record_a_purchaseBody,
    response: {
      200: RecordedPurchasesModel.record_a_purchaseResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['recorded_purchases'],
      summary: 'Record a purchase',
      description:
        'Records an in-app purchase from Apple App Store or Google Play Store in Chargebee. The API starts an asynchronous verification job and returns a `recorded_purchase` resource. Track progress with `status`: `in_process`, `completed`, `failed`, or `ignored`.\n\nHandle the **synchronous** API response first. The request can fail immediately (for example, an incorrect `app_id`, a malformed URL or request body, or a customer conflict on an already-recorded purchase) before any job is created---treat these as standard API errors (`4xx`). Only after the call is accepted and returns a `recorded_purchase` should you track the **asynchronous** job via `status` (`in_process` → `completed`, `failed`, or `ignored`). Omnichannel subscription or one-time order creation still happens asynchronously after a successful sync acceptance.\n\n### Prerequisites\n\n* Configure the omnichannel app (`app_id`) for Apple or Google in Chargebee.\n* Provide exactly one store payload: `apple_app_store[...]` **or** `google_play_store[...]`.\n* Associate the purchase with a Chargebee `customer[id]` (created automatically if missing when customer details are supplied).\n\n### Synchronous customer conflicts (existing purchase)\n\nIf the store purchase is already recorded in Chargebee under a **different** customer, Record a Purchase returns a synchronous `4xx` (`customer_id_conflict_use_move_api` / `customer_id_mismatch`) and does **not** create a `recorded_purchase` job. To reassign ownership, use [Move an omnichannel subscription](/docs/api/omnichannel_subscriptions/move-an-omnichannel-subscription). Re-recording the same purchase for the **same** customer typically completes asynchronously with `status` `ignored` when the subscription or one-time order already exists.\n\n### Apple App Store input (mutually exclusive paths)\n\n* Prefer `apple_app_store[transaction_id]` for subscriptions and one-time products when you have the StoreKit transaction ID.\n* Or pass `apple_app_store[receipt]` **and** `apple_app_store[product_id]`.\n\n### Google Play Store input (mutually exclusive paths)\n\n* Prefer `google_play_store[order_id]` for subscriptions and one-time orders.\n* Or pass `google_play_store[purchase_token]` for subscriptions; for one-time orders also pass `google_play_store[product_id]`.\n\n### Impacts (when `status` becomes `completed`)\n\n* **Subscription purchase** : Creates/links `linked_omnichannel_subscriptions`, sets `omnichannel_transaction_id`, and emits [`omnichannel_subscription_created`](/docs/api/events/webhook/omnichannel_subscription_created) (or [`omnichannel_subscription_imported`](/docs/api/events/webhook/omnichannel_subscription_imported) when historical transactions are present). Chargebee may also emit [`omnichannel_transaction_created`](/docs/api/events/webhook/omnichannel_transaction_created).\n* **One-time order purchase** : Creates/links `linked_omnichannel_one_time_orders`, sets `omnichannel_transaction_id`, and emits [`omnichannel_one_time_order_created`](/docs/api/events/webhook/omnichannel_one_time_order_created).\n\n### Impacts (when `status` is `failed`)\n\n* Review [`error_detail`](/docs/api/recorded_purchases/recorded_purchase-object#error_detail) and correct the payload. Chargebee emits [`record_purchase_failed`](/docs/api/events/webhook/record_purchase_failed).\n\n### Impacts (when `status` is `ignored`)\n\n* The purchase already has an omnichannel subscription or one-time order in Chargebee. No new linked resource is created for this job---use the existing resource. Linked IDs and `omnichannel_transaction_id` appear when `status` is `completed`, not for `ignored`.\n\nSee [omnichannel events](/docs/api/omnichannel_events) for the full recording and notification mapping tables.\n',
      operationId: 'record_a_purchase',
      security: [{ BasicAuth: [] }],
    },
  })
