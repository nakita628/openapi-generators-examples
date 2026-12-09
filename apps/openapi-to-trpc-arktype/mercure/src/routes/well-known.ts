import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProtectedResourceMetadataSchema, SubscriptionsSchema } from '../components'

const t = initTRPC.create()

export const wellKnownRouter = t.router({
  getWellKnownMercure: t.procedure
    .input(
      type({ 'match?': 'string[]', 'match_urlpattern?': 'string[]', 'last_event_id?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWellKnownMercure: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWellKnownOauthProtectedResourceWellKnownMercure: t.procedure
    .output(ProtectedResourceMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWellKnownMercureSubscriptions: t.procedure.output(SubscriptionsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWellKnownMercureSubscriptionsMatchTypeMatch: t.procedure
    .input(type({ match_type: 'string', match: 'string' }))
    .output(SubscriptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWellKnownMercureSubscriptionsMatchTypeMatchSubscriber: t.procedure
    .input(type({ match_type: 'string', match: 'string', subscriber: 'string' }))
    .output(SubscriptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
