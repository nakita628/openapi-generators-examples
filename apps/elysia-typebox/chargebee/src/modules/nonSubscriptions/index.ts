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
  NonSubscriptionSchema,
} from '../../components/schemas'
import { NonSubscriptionsModel } from './model'

export const nonSubscriptions = new Elysia()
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
    NonSubscription: NonSubscriptionSchema,
  })
  .post(
    '/non_subscriptions/:non-subscription-app-id/one_time_purchase',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: NonSubscriptionsModel.one_time_purchaseParams,
      headers: NonSubscriptionsModel.one_time_purchaseHeaders,
      body: NonSubscriptionsModel.one_time_purchaseBody,
      response: {
        200: NonSubscriptionsModel.one_time_purchaseResponse200,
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
        tags: ['non_subscriptions'],
        summary: 'One time purchase',
        description:
          'This API is used to sync consumable, non-consumable, and non-renewing product payments in Chargebee.\n',
        operationId: 'one_time_purchase',
        security: [{ BasicAuth: [] }],
      },
    },
  )
