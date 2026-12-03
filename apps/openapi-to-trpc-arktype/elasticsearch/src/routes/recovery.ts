import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IndicesRecoveryRecoveryStatusSchema, TypesExpandWildcardsSchema } from '../components'

const t = initTRPC.create()

export const recoveryRouter = t.router({
  getRecovery: t.procedure
    .input(
      type({
        'active_only?': 'boolean',
        'detailed?': 'boolean',
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
      }),
    )
    .output(type({ '[string]': IndicesRecoveryRecoveryStatusSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
