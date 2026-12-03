import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CounterMapSchema,
  DailyInvocationStatisticSchema,
  TestConformanceMetricSchema,
  TestResultSummarySchema,
  WeightedMetricValueSchema,
} from '../components'

export const metricsHandler = new Hono()
  .get(
    '/metrics/conformance/aggregate',
    describeRoute({
      operationId: 'GetConformanceMetricsAggregation',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(WeightedMetricValueSchema)) } },
          description: 'Get aggregated coverage metric value',
        },
      },
      summary: 'Get aggregation of conformance metrics',
      tags: ['metrics'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/conformance/service/:serviceId',
    describeRoute({
      operationId: 'GetServiceTestConformanceMetric',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TestConformanceMetricSchema) } },
          description: 'Test coverage metric for Service',
        },
      },
      summary: 'Get conformance metrics for a Service',
      tags: ['metrics'],
    }),
    validator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/invocations/global',
    describeRoute({
      operationId: 'GetAggregatedInvocationsStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DailyInvocationStatisticSchema) } },
          description: 'Aggregated invocation statistics for specified day',
        },
      },
      summary: 'Get aggregated invocation statistics for a day',
      tags: ['metrics'],
    }),
    validator('query', v.partial(v.object({ day: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/invocations/global/latest',
    describeRoute({
      operationId: 'GetLatestAggregatedInvocationsStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CounterMapSchema) } },
          description:
            'A map where keys are day (formatted using yyyyMMdd pattern) and values are counter of invocations on this day',
        },
      },
      summary: 'Get aggregated invocations statistics for latest days',
      tags: ['metrics'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/invocations/top',
    describeRoute({
      operationId: 'GetTopIvnocationsStatsByDay',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(DailyInvocationStatisticSchema)) },
          },
          description: 'Top invocations for a defined day',
        },
      },
      summary: 'Get top invocation statistics for a day',
      tags: ['metrics'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          day: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/invocations/:serviceName/:serviceVersion',
    describeRoute({
      operationId: 'GetInvocationStatsByService',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DailyInvocationStatisticSchema) } },
          description: 'Invocation statistics for service for specified day',
        },
      },
      summary: 'Get invocation statistics for Service',
      tags: ['metrics'],
    }),
    validator('param', v.object({ serviceName: v.string(), serviceVersion: v.string() })),
    validator('query', v.partial(v.object({ day: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/tests/latest',
    describeRoute({
      operationId: 'GetLatestTestResults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TestResultSummarySchema)) } },
          description: 'Test results summary for specified <limit> last days.',
        },
      },
      summary: 'Get latest tests results',
      tags: ['metrics'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
