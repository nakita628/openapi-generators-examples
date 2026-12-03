import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CheckUserSubscriptionResponseSchema,
  GetBroadcasterSubscriptionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        'user_id?': 'string[]',
        'first?': 'string',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(GetBroadcasterSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsUser: t.procedure
    .input(type({ broadcaster_id: 'string', user_id: 'string' }))
    .output(CheckUserSubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
