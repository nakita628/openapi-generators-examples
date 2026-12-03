import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BuildBatchFilterSchema,
  ListBuildBatchesOutputSchema,
  SortOrderTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006ListBuildBatchesRouter = t.router({
  postXAmzTargetCodeBuild20161006ListBuildBatches: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filter?': type(BuildBatchFilterSchema).and(
          type('unknown').describe(
            'A <code>BuildBatchFilter</code> object that specifies the filters for the search.',
          ),
        ),
        'sortOrder?': type(SortOrderTypeSchema).and(
          type('unknown').describe(
            '<p>Specifies the sort order of the returned items. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the batch build identifiers in ascending order by identifier.</p> </li> <li> <p> <code>DESCENDING</code>: List the batch build identifiers in descending order by identifier.</p> </li> </ul>',
          ),
        ),
      }),
    )
    .output(ListBuildBatchesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
