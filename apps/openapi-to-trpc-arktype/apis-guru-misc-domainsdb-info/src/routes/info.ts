import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { APIKeyInfoSchema, ZoneInfoSchema, ZoneStatsSchema } from '../components'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfoApi: t.procedure
    .input(type({ 'api_key?': 'string' }))
    .output(APIKeyInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInfoStat: t.procedure
    .input(type({ 'page?': 'string', 'limit?': 'number.integer' }))
    .output(type(ZoneStatsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInfoStatZone: t.procedure
    .input(type({ zone: 'string', 'page?': 'string', 'limit?': 'number.integer' }))
    .output(ZoneStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInfoTld: t.procedure.output(type(ZoneInfoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInfoTldZone: t.procedure
    .input(type({ zone: 'string', 'page?': 'string', 'limit?': 'number.integer' }))
    .output(ZoneInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
