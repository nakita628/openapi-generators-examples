import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeTestCasesOutputSchema, StringSchema, TestCaseFilterSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006DescribeTestCasesRouter = t.router({
  postXAmzTargetCodeBuild20161006DescribeTestCases: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        reportArn: type(StringSchema).and(
          type('unknown').describe(' The ARN of the report for which test cases are returned. '),
        ),
        'filter?': type(TestCaseFilterSchema).and(
          type('unknown').describe(
            ' A <code>TestCaseFilter</code> object used to filter the returned reports. ',
          ),
        ),
      }),
    )
    .output(DescribeTestCasesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
