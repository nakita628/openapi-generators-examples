import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateAnEventSubscriptionParametersSchema,
  UpdateAnEventSubscriptionParametersSchema,
} from '../components'

export const eventSubscriptionsHandler = new Hono()
  .get(
    '/event_subscriptions',
    sValidator(
      'query',
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0')
          .describe(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/event_subscriptions',
    sValidator('json', CreateAnEventSubscriptionParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_subscriptions/:event_subscription_id',
    sValidator(
      'param',
      type({
        event_subscription_id: type('string').describe('The identifier of the Event Subscription.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/event_subscriptions/:event_subscription_id',
    sValidator(
      'param',
      type({
        event_subscription_id: type('string').describe('The identifier of the Event Subscription.'),
      }),
    ),
    sValidator('json', UpdateAnEventSubscriptionParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
