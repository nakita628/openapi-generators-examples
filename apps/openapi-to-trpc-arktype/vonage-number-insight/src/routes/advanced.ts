import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  NiResponseAsyncSchema,
  NiResponseJsonAdvancedRoamingUnknownSchema,
  NiResponseJsonAdvancedSyncSchema,
} from '../components'

const t = initTRPC.create()

export const advancedRouter = t.router({
  getAdvancedAsyncFormat: t.procedure
    .input(
      type({
        format: "'json' | 'xml'",
        callback: 'string',
        number: type('string').and(/^[0-9-+\(\)\s]*$/),
        'country?': type('string').and(/[A-Z]{2}/),
        'cnam?': 'boolean',
        'ip?': 'string',
      }),
    )
    .output(NiResponseAsyncSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdvancedFormat: t.procedure
    .input(
      type({
        format: "'json' | 'xml'",
        'real_time_data?': 'boolean',
        number: type('string').and(/^[0-9-+\(\)\s]*$/),
        'country?': type('string').and(/[A-Z]{2}/),
        'cnam?': 'boolean',
        'ip?': 'string',
      }),
    )
    .output(type(NiResponseJsonAdvancedSyncSchema).or(NiResponseJsonAdvancedRoamingUnknownSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
