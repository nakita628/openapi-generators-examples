import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TypesExpandWildcardsSchema, TypesShardsOperationResponseBaseSchema } from '../components'

const t = initTRPC.create()

export const flushRouter = t.router({
  getFlush: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'force?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'wait_if_ongoing?': 'boolean',
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFlush: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'force?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'wait_if_ongoing?': 'boolean',
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
