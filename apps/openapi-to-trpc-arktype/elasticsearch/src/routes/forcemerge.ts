import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IndicesForcemergeTypesForceMergeResponseBodySchema,
  TypesExpandWildcardsSchema,
} from '../components'

const t = initTRPC.create()

export const forcemergeRouter = t.router({
  postForcemerge: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'flush?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'max_num_segments?': 'number',
        'only_expunge_deletes?': 'boolean',
        'wait_for_completion?': 'boolean',
      }),
    )
    .output(IndicesForcemergeTypesForceMergeResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
