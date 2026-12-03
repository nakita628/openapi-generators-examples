import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v1OutputFormatRouter = t.router({
  getV1OutputFormat: t.procedure
    .input(
      type({
        output_format: "'json' | 'xml' | 'csv'",
        api_key: 'string',
        'limit?': 'number.integer',
        'jurisdiction?': 'string',
        'technology?': 'string',
        'incentive_type?': 'string',
        'regulation_type?': 'string',
        'user_type?': 'string',
        'poc?': 'boolean',
        'recent?': 'boolean',
        'expired?': 'boolean',
        'law_type?': 'string',
        'keyword?': 'string',
        'local?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
