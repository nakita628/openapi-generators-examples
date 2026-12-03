import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  TypesExpandWildcardsSchema,
  TypesFieldsSchema,
  TypesIndicesSchema,
  TypesShardsOperationResponseBaseSchema,
} from '../components'

const t = initTRPC.create()

export const cacheRouter = t.router({
  postCacheClear: t.procedure
    .input(
      type({
        'index?': TypesIndicesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'fielddata?': 'boolean',
        'fields?': TypesFieldsSchema,
        'ignore_unavailable?': 'boolean',
        'query?': 'boolean',
        'request?': 'boolean',
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
