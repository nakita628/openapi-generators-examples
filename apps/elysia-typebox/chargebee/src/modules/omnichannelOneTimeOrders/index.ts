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
  OmnichannelOneTimeOrderSchema,
} from '../../components/schemas'
import { OmnichannelOneTimeOrdersModel } from './model'

export const omnichannelOneTimeOrders = new Elysia()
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
    OmnichannelOneTimeOrder: OmnichannelOneTimeOrderSchema,
  })
  .get('/omnichannel_one_time_orders', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OmnichannelOneTimeOrdersModel.list_omnichannel_one_time_ordersQuery,
    headers: OmnichannelOneTimeOrdersModel.list_omnichannel_one_time_ordersHeaders,
    response: {
      200: OmnichannelOneTimeOrdersModel.list_omnichannel_one_time_ordersResponse200,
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
      tags: ['omnichannel_one_time_orders'],
      summary: 'List omnichannel one time orders',
      description:
        'Returns a list of `omnichannel_one_time_order` objects. Filter by `customer_id` or `source` (`apple_app_store` / `google_play_store`).\n\nUse this together with [record a purchase](/docs/api/recorded_purchases/record-a-purchase) and webhook events such as `omnichannel_one_time_order_created` to reconcile one-time purchases.\n',
      operationId: 'list_omnichannel_one_time_orders',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/omnichannel_one_time_orders/:omnichannel-one-time-order-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OmnichannelOneTimeOrdersModel.retrieve_an_omnichannel_one_time_orderParams,
    headers: OmnichannelOneTimeOrdersModel.retrieve_an_omnichannel_one_time_orderHeaders,
    response: {
      200: OmnichannelOneTimeOrdersModel.retrieve_an_omnichannel_one_time_orderResponse200,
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
      tags: ['omnichannel_one_time_orders'],
      summary: 'Retrieve a one time order',
      description:
        'Retrieves an `omnichannel_one_time_order` by its Chargebee `id`.\n\nYou can obtain the ID from:\n\n* A successful [record a purchase](/docs/api/recorded_purchases/record-a-purchase) response (`linked_omnichannel_one_time_orders`)\n* The [list omnichannel one-time orders](/docs/api/omnichannel_one_time_orders/list-omnichannel-one-time-orders) API\n* Omnichannel webhook events such as `omnichannel_one_time_order_created`\n',
      operationId: 'retrieve_an_omnichannel_one_time_order',
      security: [{ BasicAuth: [] }],
    },
  })
