import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const featureRouter = t.router({
  getFeature: t.procedure
    .input(
      type({
        'type?': 'string',
        'date?': type('string').and(/date/),
        'start?': type('string').and(/date/),
        'end?': type('string').and(/date/),
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeatureFeatureId: t.procedure
    .input(type({ featureId: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
