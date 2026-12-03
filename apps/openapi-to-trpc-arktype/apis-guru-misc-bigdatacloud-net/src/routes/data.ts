import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const dataRouter = t.router({
  getDataIpGeolocationFull: t.procedure
    .input(type({ 'ip?': 'string', 'localityLanguage?': 'string', 'key?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataIpGeolocationWithConfidence: t.procedure
    .input(type({ 'ip?': 'string', 'localityLanguage?': 'string', 'key?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
