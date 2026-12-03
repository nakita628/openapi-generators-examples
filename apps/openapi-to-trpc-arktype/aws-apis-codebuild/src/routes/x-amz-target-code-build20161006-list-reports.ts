import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListReportsOutputSchema, ReportFilterSchema, SortOrderTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006ListReportsRouter = t.router({
  postXAmzTargetCodeBuild20161006ListReports: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'sortOrder?': type(SortOrderTypeSchema).and(
          type('unknown').describe(
            '<p> Specifies the sort order for the list of returned reports. Valid values are: </p> <ul> <li> <p> <code>ASCENDING</code>: return reports in chronological order based on their creation date. </p> </li> <li> <p> <code>DESCENDING</code>: return reports in the reverse chronological order based on their creation date. </p> </li> </ul>',
          ),
        ),
        'filter?': type(ReportFilterSchema).and(
          type('unknown').describe(
            ' A <code>ReportFilter</code> object used to filter the returned reports. ',
          ),
        ),
      }),
    )
    .output(ListReportsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
