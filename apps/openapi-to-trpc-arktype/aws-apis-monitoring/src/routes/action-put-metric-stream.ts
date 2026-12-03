import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MetricStreamFilterSchema,
  MetricStreamStatisticsConfigurationSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionPutMetricStreamRouter = t.router({
  getActionPutMetricStream: t.procedure
    .input(
      type({
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'IncludeFilters?': type(MetricStreamFilterSchema).array(),
        'ExcludeFilters?': type(MetricStreamFilterSchema).array(),
        FirehoseArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        RoleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        OutputFormat: "'json' | 'opentelemetry0.7'",
        'Tags?': type(TagSchema).array(),
        'StatisticsConfigurations?': type(MetricStreamStatisticsConfigurationSchema).array(),
        'IncludeLinkedAccountsMetrics?': 'boolean',
        Action: "'PutMetricStream'",
        Version: "'2010-08-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutMetricStream: t.procedure
    .input(type({ Action: "'PutMetricStream'", Version: "'2010-08-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
