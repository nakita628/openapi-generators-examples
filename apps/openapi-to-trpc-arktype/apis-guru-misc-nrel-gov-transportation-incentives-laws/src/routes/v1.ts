import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1CategoryListOutputFormat: t.procedure
    .input(
      type({
        output_format: "'json' | 'xml'",
        api_key: 'string',
        'type?': "'tech' | 'user' | 'regulation' | 'incentive'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PocsOutputFormat: t.procedure
    .input(type({ output_format: "'json' | 'xml'", api_key: 'string', jurisdiction: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IdOutputFormat: t.procedure
    .input(
      type({
        output_format: "'json' | 'xml'",
        api_key: 'string',
        id: 'number.integer',
        'poc?': 'boolean',
        'expired?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
