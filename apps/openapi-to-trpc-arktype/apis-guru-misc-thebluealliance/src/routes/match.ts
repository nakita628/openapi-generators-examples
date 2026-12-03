import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MatchSchema, MatchSimpleSchema, ZebraSchema } from '../components'

const t = initTRPC.create()

export const matchRouter = t.router({
  getMatchMatchKey: t.procedure
    .input(type({ match_key: 'string' }))
    .output(MatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMatchMatchKeySimple: t.procedure
    .input(type({ match_key: 'string' }))
    .output(MatchSimpleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMatchMatchKeyTimeseries: t.procedure
    .input(type({ match_key: 'string' }))
    .output(type(type({})).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMatchMatchKeyZebraMotionworks: t.procedure
    .input(type({ match_key: 'string' }))
    .output(ZebraSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
