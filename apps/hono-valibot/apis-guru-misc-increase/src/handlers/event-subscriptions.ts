import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateAnEventSubscriptionParametersSchema,
  UpdateAnEventSubscriptionParametersSchema,
} from '../components'

export const eventSubscriptionsHandler = new Hono()
  .get(
    '/event_subscriptions',
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        }),
      ),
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
      v.object({
        event_subscription_id: v.pipe(
          v.string(),
          v.description('The identifier of the Event Subscription.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/event_subscriptions/:event_subscription_id',
    sValidator(
      'param',
      v.object({
        event_subscription_id: v.pipe(
          v.string(),
          v.description('The identifier of the Event Subscription.'),
        ),
      }),
    ),
    sValidator('json', UpdateAnEventSubscriptionParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
