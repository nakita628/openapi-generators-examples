import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EventSchema } from '../components'

const t = initTRPC.create()

export const busRouter = t.router({
  postBusV1Events: t.procedure
    .input(
      type({
        event: EventSchema,
        'notifiedSubscribers?': type('string[]').describe(
          'The IDs of subscriptions that have already received this event',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBusV1SubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        subscriptionId: 'string',
        topics: type('string[]').describe('The topics to subscribe to'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusV1SubscriptionsSubscriptionIdEvents: t.procedure
    .input(type({ subscriptionId: 'string' }))
    .output(type({ events: type(EventSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
