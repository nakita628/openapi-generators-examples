import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: {
            'application/json': { schema: resolver(type(WeightedMetricValueSchema).array()) },
          },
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
    validator('param', type({ serviceId: 'string' })),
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
    validator('query', type({ 'day?': 'string' })),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
            'application/json': { schema: resolver(type(DailyInvocationStatisticSchema).array()) },
          },
          description: 'Top invocations for a defined day',
        },
      },
      summary: 'Get top invocation statistics for a day',
      tags: ['metrics'],
    }),
    validator(
      'query',
      type({
        'day?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
    validator('param', type({ serviceName: 'string', serviceVersion: 'string' })),
    validator('query', type({ 'day?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/tests/latest',
    describeRoute({
      operationId: 'GetLatestTestResults',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(TestResultSummarySchema).array()) },
          },
          description: 'Test results summary for specified <limit> last days.',
        },
      },
      summary: 'Get latest tests results',
      tags: ['metrics'],
    }),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
