import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeMetricSetResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeMetricSetRouter = t.router({
  postDescribeMetricSet: t.procedure
    .input(
      type({
        MetricSetArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ARN of the dataset.'),
      }),
    )
    .output(DescribeMetricSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
