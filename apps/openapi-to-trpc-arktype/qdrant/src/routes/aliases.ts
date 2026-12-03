import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CollectionsAliasesResponseSchema, UsageSchema } from '../components'

const t = initTRPC.create()

export const aliasesRouter = t.router({
  getAliases: t.procedure
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': CollectionsAliasesResponseSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
