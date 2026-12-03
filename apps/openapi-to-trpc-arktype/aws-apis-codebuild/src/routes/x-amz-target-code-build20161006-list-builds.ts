import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListBuildsOutputSchema, SortOrderTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006ListBuildsRouter = t.router({
  postXAmzTargetCodeBuild20161006ListBuilds: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'sortOrder?': type(SortOrderTypeSchema).and(
          type('unknown').describe(
            '<p>The order to list build IDs. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the build IDs in ascending order by build ID.</p> </li> <li> <p> <code>DESCENDING</code>: List the build IDs in descending order by build ID.</p> </li> </ul>',
          ),
        ),
      }),
    )
    .output(ListBuildsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
