import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SubscriptionsSchema } from '../components'

const t = initTRPC.create()

export const wellKnownRouter = t.router({
  getWellKnownMercure: t.procedure
    .input(type({ topic: 'string[]', 'Last-Event-ID?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWellKnownMercure: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWellKnownMercureSubscriptions: t.procedure.output(SubscriptionsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWellKnownMercureSubscriptionsTopic: t.procedure
    .input(type({ topic: 'string' }))
    .output(SubscriptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWellKnownMercureSubscriptionsTopicSubscriber: t.procedure
    .input(type({ topic: 'string', subscriber: 'string' }))
    .output(SubscriptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
