import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateAnEventSubscriptionParametersSchema,
  EventSubscriptionListSchema,
  EventSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const eventSubscriptionsRouter = t.router({
  getEventSubscriptions: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('number.integer >= 0').describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      }),
    )
    .output(EventSubscriptionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventSubscriptions: t.procedure
    .input(CreateAnEventSubscriptionParametersSchema)
    .output(EventSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventSubscriptionsEventSubscriptionId: t.procedure
    .input(
      type({
        event_subscription_id: type('string').describe('The identifier of the Event Subscription.'),
      }),
    )
    .output(EventSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventSubscriptionsEventSubscriptionId: t.procedure
    .input(
      type({
        event_subscription_id: type('string').describe('The identifier of the Event Subscription.'),
        'status?': type("'active' | 'disabled' | 'deleted'").describe(
          'The status to update the Event Subscription with.',
        ),
      }),
    )
    .output(EventSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
