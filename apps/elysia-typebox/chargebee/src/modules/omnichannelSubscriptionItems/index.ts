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
  OmnichannelSubscriptionItemScheduledChangeSchema,
} from '../../components/schemas'
import { OmnichannelSubscriptionItemsModel } from './model'

export const omnichannelSubscriptionItems = new Elysia()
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
    OmnichannelSubscriptionItemScheduledChange: OmnichannelSubscriptionItemScheduledChangeSchema,
  })
  .get(
    '/omnichannel_subscription_items/:omnichannel-subscription-item-id/scheduled_changes',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params:
        OmnichannelSubscriptionItemsModel.list_scheduled_changes_for_omnichannel_subscription_itemParams,
      query:
        OmnichannelSubscriptionItemsModel.list_scheduled_changes_for_omnichannel_subscription_itemQuery,
      headers:
        OmnichannelSubscriptionItemsModel.list_scheduled_changes_for_omnichannel_subscription_itemHeaders,
      response: {
        200: OmnichannelSubscriptionItemsModel.list_scheduled_changes_for_omnichannel_subscription_itemResponse200,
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
        tags: ['omnichannel_subscription_items'],
        summary: 'List scheduled changes for omnichannel subscription item',
        description:
          'Returns scheduled changes for the specified `omnichannel_subscription_item`.\n\nScheduled changes are created when the store will apply a product or pause change later (typically at term end), for example:\n\n* **Apple App Store** : Scheduled **downgrade** within the same subscription group.\n* **Google Play Store** : Product changes using the **`DEFERRED`** replacement mode. Immediate changes (`CHARGE_PRORATED_PRICE`) do **not** create a scheduled-change resource.\n\nUse this API when [`has_scheduled_changes`](/docs/api/omnichannel_subscription_items/omnichannel_subscription_item-object#has_scheduled_changes) is `true`. See also [`omnichannel_subscription_item_scheduled_change`](/docs/api/omnichannel_subscription_item_scheduled_changes) and [omnichannel events](/docs/api/omnichannel_events).\n',
        operationId: 'list_scheduled_changes_for_omnichannel_subscription_item',
        security: [{ BasicAuth: [] }],
      },
    },
  )
