import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListSharedReportGroupsOutputSchema,
  SharedResourceSortByTypeSchema,
  SortOrderTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006ListSharedReportGroupsRouter = t.router({
  postXAmzTargetCodeBuild20161006ListSharedReportGroups: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'sortOrder?': type(SortOrderTypeSchema).and(
          type('unknown').describe(
            '<p>The order in which to list shared report groups. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List in ascending order.</p> </li> <li> <p> <code>DESCENDING</code>: List in descending order.</p> </li> </ul>',
          ),
        ),
        'sortBy?': type(SharedResourceSortByTypeSchema).and(
          type('unknown').describe(
            '<p> The criterion to be used to list report groups shared with the current Amazon Web Services account or user. Valid values include: </p> <ul> <li> <p> <code>ARN</code>: List based on the ARN. </p> </li> <li> <p> <code>MODIFIED_TIME</code>: List based on when information about the shared report group was last changed. </p> </li> </ul>',
          ),
        ),
      }),
    )
    .output(ListSharedReportGroupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
