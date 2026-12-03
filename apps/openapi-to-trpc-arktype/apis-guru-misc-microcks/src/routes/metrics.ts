import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CounterMapSchema,
  DailyInvocationStatisticSchema,
  TestConformanceMetricSchema,
  TestResultSummarySchema,
  WeightedMetricValueSchema,
} from '../components'

const t = initTRPC.create()

export const metricsRouter = t.router({
  getMetricsConformanceAggregate: t.procedure
    .output(type(WeightedMetricValueSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsConformanceServiceServiceId: t.procedure
    .input(type({ serviceId: 'string' }))
    .output(TestConformanceMetricSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsInvocationsGlobal: t.procedure
    .input(type({ 'day?': 'string' }))
    .output(DailyInvocationStatisticSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsInvocationsGlobalLatest: t.procedure
    .input(type({ 'limit?': 'number.integer' }))
    .output(CounterMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsInvocationsTop: t.procedure
    .input(type({ 'day?': 'string', 'limit?': 'number.integer' }))
    .output(type(DailyInvocationStatisticSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsInvocationsServiceNameServiceVersion: t.procedure
    .input(type({ serviceName: 'string', serviceVersion: 'string', 'day?': 'string' }))
    .output(DailyInvocationStatisticSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsTestsLatest: t.procedure
    .input(type({ 'limit?': 'number.integer' }))
    .output(type(TestResultSummarySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
