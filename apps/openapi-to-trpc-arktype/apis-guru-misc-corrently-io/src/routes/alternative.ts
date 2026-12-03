import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EaseeChargerSchema, OmmetersSchema } from '../components'

const t = initTRPC.create()

export const alternativeRouter = t.router({
  getAlternativeEaseeLastSessions: t.procedure
    .input(type({ 'username?': 'string', 'password?': 'string' }))
    .output(type(EaseeChargerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlternativeOcppLastSessions: t.procedure.output(type(EaseeChargerSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAlternativeOpenmeterActivities: t.procedure.output(type(OmmetersSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAlternativeOpenmeterMeters: t.procedure.output(type(OmmetersSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAlternativeOpenmeterReadings: t.procedure.output(type(OmmetersSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
