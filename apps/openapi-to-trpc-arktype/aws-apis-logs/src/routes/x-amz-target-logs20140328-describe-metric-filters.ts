import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeMetricFiltersResponseSchema,
  FilterNameSchema,
  LogGroupNameSchema,
  MetricNameSchema,
  MetricNamespaceSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DescribeMetricFiltersRouter = t.router({
  postXAmzTargetLogs20140328DescribeMetricFilters: t.procedure
    .input(
      type({
        'limit?': 'string',
        'nextToken?': 'string',
        'logGroupName?': type(LogGroupNameSchema).and(
          type('unknown').describe('The name of the log group.'),
        ),
        'filterNamePrefix?': type(FilterNameSchema).and(
          type('unknown').describe(
            'The prefix to match. CloudWatch Logs uses the value that you set here only if you also include the <code>logGroupName</code> parameter in your request.',
          ),
        ),
        'metricName?': type(MetricNameSchema).and(
          type('unknown').describe(
            'Filters results to include only those with the specified metric name. If you include this parameter in your request, you must also include the <code>metricNamespace</code> parameter.',
          ),
        ),
        'metricNamespace?': type(MetricNamespaceSchema).and(
          type('unknown').describe(
            'Filters results to include only those in the specified namespace. If you include this parameter in your request, you must also include the <code>metricName</code> parameter.',
          ),
        ),
      }),
    )
    .output(DescribeMetricFiltersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
