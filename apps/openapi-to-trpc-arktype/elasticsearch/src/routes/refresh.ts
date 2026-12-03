import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TypesExpandWildcardsSchema, TypesShardsOperationResponseBaseSchema } from '../components'

const t = initTRPC.create()

export const refreshRouter = t.router({
  getRefresh: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRefresh: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
