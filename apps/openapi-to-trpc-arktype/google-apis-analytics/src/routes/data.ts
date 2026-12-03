import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GaDataSchema, McfDataSchema, RealtimeDataSchema } from '../components'

const t = initTRPC.create()

export const dataRouter = t.router({
  getDataGa: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        ids: 'string',
        'start-date': 'string',
        'end-date': 'string',
        metrics: 'string',
        'dimensions?': 'string',
        'filters?': 'string',
        'include-empty-rows?': 'boolean',
        'max-results?': 'number.integer',
        'output?': "'dataTable' | 'json'",
        'samplingLevel?': "'DEFAULT' | 'FASTER' | 'HIGHER_PRECISION'",
        'segment?': 'string',
        'sort?': 'string',
        'start-index?': 'number.integer >= 1',
      }),
    )
    .output(GaDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataMcf: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        ids: 'string',
        'start-date': 'string',
        'end-date': 'string',
        metrics: 'string',
        'dimensions?': 'string',
        'filters?': 'string',
        'max-results?': 'number.integer',
        'samplingLevel?': "'DEFAULT' | 'FASTER' | 'HIGHER_PRECISION'",
        'sort?': 'string',
        'start-index?': 'number.integer >= 1',
      }),
    )
    .output(McfDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataRealtime: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        ids: 'string',
        metrics: 'string',
        'dimensions?': 'string',
        'filters?': 'string',
        'max-results?': 'number.integer',
        'sort?': 'string',
      }),
    )
    .output(RealtimeDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
