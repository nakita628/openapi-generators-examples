import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListReportsForReportGroupOutputSchema,
  ReportFilterSchema,
  SortOrderTypeSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006ListReportsForReportGroupRouter = t.router({
  postXAmzTargetCodeBuild20161006ListReportsForReportGroup: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        reportGroupArn: type(StringSchema).and(
          type('unknown').describe(
            ' The ARN of the report group for which you want to return report ARNs. ',
          ),
        ),
        'sortOrder?': type(SortOrderTypeSchema).and(
          type('unknown').describe(
            ' Use to specify whether the results are returned in ascending or descending order. ',
          ),
        ),
        'filter?': type(ReportFilterSchema).and(
          type('unknown').describe(
            ' A <code>ReportFilter</code> object used to filter the returned reports. ',
          ),
        ),
      }),
    )
    .output(ListReportsForReportGroupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
