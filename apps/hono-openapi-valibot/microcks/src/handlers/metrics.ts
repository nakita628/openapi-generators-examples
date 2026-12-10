import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  WeightedMetricValueSchema,
  DailyInvocationStatisticSchema,
  TestConformanceMetricSchema,
  CounterMapSchema,
  TestResultSummarySchema,
} from '../components'

export const metricsHandler = new Hono()
  .get(
    '/metrics/invocations/global',
    describeRoute({
      tags: ['metrics'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DailyInvocationStatisticSchema) } },
          description: 'Aggregated invocation statistics for specified day',
        },
      },
      operationId: 'GetAggregatedInvocationsStats',
      summary: 'Get aggregated invocation statistics for a day',
    }),
    validator('query', v.partial(v.object({ day: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/conformance/aggregate',
    describeRoute({
      tags: ['metrics'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(WeightedMetricValueSchema)) } },
          description: 'Get aggregated coverage metric value',
        },
      },
      operationId: 'GetConformanceMetricsAggregation',
      summary: 'Get aggregation of conformance metrics',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/conformance/service/:serviceId',
    describeRoute({
      tags: ['metrics'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TestConformanceMetricSchema) } },
          description: 'Test coverage metric for Service',
        },
      },
      operationId: 'GetServiceTestConformanceMetric',
      summary: 'Get conformance metrics for a Service',
    }),
    validator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/invocations/top',
    describeRoute({
      tags: ['metrics'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(DailyInvocationStatisticSchema)) },
          },
          description: 'Top invocations for a defined day',
        },
      },
      operationId: 'GetTopIvnocationsStatsByDay',
      summary: 'Get top invocation statistics for a day',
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
      tags: ['metrics'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DailyInvocationStatisticSchema) } },
          description: 'Invocation statistics for service for specified day',
        },
      },
      operationId: 'GetInvocationStatsByService',
      summary: 'Get invocation statistics for Service',
    }),
    validator('param', v.object({ serviceName: v.string(), serviceVersion: v.string() })),
    validator('query', v.partial(v.object({ day: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/invocations/global/latest',
    describeRoute({
      tags: ['metrics'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CounterMapSchema) } },
          description:
            'A map where keys are day (formatted using yyyyMMdd pattern) and values are counter of invocations on this day',
        },
      },
      operationId: 'GetLatestAggregatedInvocationsStats',
      summary: 'Get aggregated invocations statistics for latest days',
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
    '/metrics/tests/latest',
    describeRoute({
      tags: ['metrics'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TestResultSummarySchema)) } },
          description: 'Test results summary for specified <limit> last days.',
        },
      },
      operationId: 'GetLatestTestResults',
      summary: 'Get latest tests results',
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
