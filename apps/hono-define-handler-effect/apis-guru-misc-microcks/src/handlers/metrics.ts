import { Hono } from 'hono'
import {
  getMetricsConformanceAggregateHandler,
  getMetricsConformanceServiceServiceIdHandler,
  getMetricsInvocationsGlobalHandler,
  getMetricsInvocationsGlobalLatestHandler,
  getMetricsInvocationsTopHandler,
  getMetricsInvocationsServiceNameServiceVersionHandler,
  getMetricsTestsLatestHandler,
} from '../routes'

export const metricsHandler = new Hono()
  .get(
    '/metrics/conformance/aggregate',
    getMetricsConformanceAggregateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/conformance/service/:serviceId',
    getMetricsConformanceServiceServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/invocations/global',
    getMetricsInvocationsGlobalHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/invocations/global/latest',
    getMetricsInvocationsGlobalLatestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/invocations/top',
    getMetricsInvocationsTopHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/invocations/:serviceName/:serviceVersion',
    getMetricsInvocationsServiceNameServiceVersionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/tests/latest',
    getMetricsTestsLatestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
