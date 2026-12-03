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
  OmnichannelSubscriptionSchema,
  OmnichannelTransactionSchema,
} from '../../components/schemas'
import { OmnichannelSubscriptionsModel } from './model'

export const omnichannelSubscriptions = new Elysia()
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
    OmnichannelSubscription: OmnichannelSubscriptionSchema,
    OmnichannelTransaction: OmnichannelTransactionSchema,
  })
  .post(
    '/omnichannel_subscriptions/:omnichannel-subscription-id/move',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OmnichannelSubscriptionsModel.move_an_omnichannel_subscriptionParams,
      headers: OmnichannelSubscriptionsModel.move_an_omnichannel_subscriptionHeaders,
      body: OmnichannelSubscriptionsModel.move_an_omnichannel_subscriptionBody,
      response: {
        200: OmnichannelSubscriptionsModel.move_an_omnichannel_subscriptionResponse200,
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
        tags: ['omnichannel_subscriptions'],
        summary: 'Move an omnichannel subscription',
        description:
          "Moves an `omnichannel_subscription` to another customer in Chargebee.\n\n### Prerequisites\n\n* The target customer must already exist in Chargebee (or be creatable via your usual customer APIs before calling this operation).\n* The omnichannel subscription must already be recorded in Chargebee.\n\n### Impacts\n\n* Updates the omnichannel subscription's `customer_id` and related records to the target customer.\n* Triggers the [`omnichannel_subscription_moved_in`](/docs/api/events/webhook/omnichannel_subscription_moved_in) webhook with the new customer details.\n\nThis operation does **not** change the underlying Apple or Google purchase; it only reassigns ownership inside Chargebee.\n",
        operationId: 'move_an_omnichannel_subscription',
        security: [{ BasicAuth: [] }],
      },
    },
  )
  .get('/omnichannel_subscriptions/:omnichannel-subscription-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OmnichannelSubscriptionsModel.retrieve_an_omnichannel_subscriptionParams,
    headers: OmnichannelSubscriptionsModel.retrieve_an_omnichannel_subscriptionHeaders,
    response: {
      200: OmnichannelSubscriptionsModel.retrieve_an_omnichannel_subscriptionResponse200,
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
      tags: ['omnichannel_subscriptions'],
      summary: 'Retrieve an omnichannel subscription',
      description:
        'Retrieves an `omnichannel_subscription` by its Chargebee `id`.\n\nYou can obtain the ID from:\n\n* A successful [record a purchase](/docs/api/recorded_purchases/record-a-purchase) response (`linked_omnichannel_subscriptions`)\n* The [list omnichannel subscriptions](/docs/api/omnichannel_subscriptions/list-omnichannel-subscriptions) API\n* Omnichannel webhook events such as `omnichannel_subscription_created`\n',
      operationId: 'retrieve_an_omnichannel_subscription',
      security: [{ BasicAuth: [] }],
    },
  })
  .get(
    '/omnichannel_subscriptions/:omnichannel-subscription-id/omnichannel_transactions',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params:
        OmnichannelSubscriptionsModel.list_omnichannel_transactions_of_an_omnichannel_subscriptionParams,
      query:
        OmnichannelSubscriptionsModel.list_omnichannel_transactions_of_an_omnichannel_subscriptionQuery,
      headers:
        OmnichannelSubscriptionsModel.list_omnichannel_transactions_of_an_omnichannel_subscriptionHeaders,
      response: {
        200: OmnichannelSubscriptionsModel.list_omnichannel_transactions_of_an_omnichannel_subscriptionResponse200,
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
        tags: ['omnichannel_subscriptions'],
        summary: 'List omnichannel transactions of an omnichannel subscription',
        description:
          "Returns the list of [`omnichannel_transaction`](/docs/api/omnichannel_transactions) objects associated with the specified `omnichannel_subscription`, including the initial purchase and subsequent renewals when available.\n\n**Apple App Store** : Each transaction's `id_at_source` is the App Store **Transaction ID** . Price and `transacted_at` are typically present.\n\n**Google Play Store** : Each transaction's `id_at_source` is the Google Play **Order ID** (typically `GPA....`), which differs from the parent subscription's purchase-token `id_at_source`. Price and `transacted_at` may be present depending on the data available from Google for that transaction.\n",
        operationId: 'list_omnichannel_transactions_of_an_omnichannel_subscription',
        security: [{ BasicAuth: [] }],
      },
    },
  )
  .get('/omnichannel_subscriptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OmnichannelSubscriptionsModel.list_omnichannel_subscriptionsQuery,
    headers: OmnichannelSubscriptionsModel.list_omnichannel_subscriptionsHeaders,
    response: {
      200: OmnichannelSubscriptionsModel.list_omnichannel_subscriptionsResponse200,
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
      tags: ['omnichannel_subscriptions'],
      summary: 'List omnichannel subscriptions',
      description:
        'Returns a list of `omnichannel_subscription` objects. Filter by Chargebee `id`, store-native `id_at_source`, `customer_id`, `source`, purchase/update timestamps, or nested item attributes.\n\n**Apple App Store** : Filter `id_at_source` with the original purchase **Transaction ID**.\n\n**Google Play Store** : Filter `id_at_source` with the subscription **purchase token** . Google may issue a new token after certain subscription changes; Chargebee updates `id_at_source` to the latest token, so use the current token when filtering.\n',
      operationId: 'list_omnichannel_subscriptions',
      security: [{ BasicAuth: [] }],
    },
  })
