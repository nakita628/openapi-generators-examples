import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeFlowExecutionRecordsResponseSchema } from '../components'

const t = initTRPC.create()

export const describeFlowExecutionRecordsRouter = t.router({
  postDescribeFlowExecutionRecords: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        flowName: type('string')
          .and(/[a-zA-Z0-9][\w!@#.-]+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
          ),
      }),
    )
    .output(DescribeFlowExecutionRecordsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
