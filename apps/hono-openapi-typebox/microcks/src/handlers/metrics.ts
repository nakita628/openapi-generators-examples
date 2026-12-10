import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  WeightedMetricValueSchema,
  DailyInvocationStatisticSchema,
  TestConformanceMetricSchema,
  CounterMapSchema,
  TestResultSummarySchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const metricsHandler = new Hono()
  .get(
    '/metrics/invocations/global',
    describeRoute({
      tags: ['metrics'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DailyInvocationStatisticSchema)),
            },
          },
          description: 'Aggregated invocation statistics for specified day',
        },
      },
      operationId: 'GetAggregatedInvocationsStats',
      summary: 'Get aggregated invocation statistics for a day',
    }),
    validator('query', toStandardSchemaV1(Type.Object({ day: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/conformance/aggregate',
    describeRoute({
      tags: ['metrics'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(WeightedMetricValueSchema))),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TestConformanceMetricSchema)),
            },
          },
          description: 'Test coverage metric for Service',
        },
      },
      operationId: 'GetServiceTestConformanceMetric',
      summary: 'Get conformance metrics for a Service',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/invocations/top',
    describeRoute({
      tags: ['metrics'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DailyInvocationStatisticSchema))),
            },
          },
          description: 'Top invocations for a defined day',
        },
      },
      operationId: 'GetTopIvnocationsStatsByDay',
      summary: 'Get top invocation statistics for a day',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          day: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DailyInvocationStatisticSchema)),
            },
          },
          description: 'Invocation statistics for service for specified day',
        },
      },
      operationId: 'GetInvocationStatsByService',
      summary: 'Get invocation statistics for Service',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ serviceName: Type.String(), serviceVersion: Type.String() }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ day: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/invocations/global/latest',
    describeRoute({
      tags: ['metrics'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CounterMapSchema)) },
          },
          description:
            'A map where keys are day (formatted using yyyyMMdd pattern) and values are counter of invocations on this day',
        },
      },
      operationId: 'GetLatestAggregatedInvocationsStats',
      summary: 'Get aggregated invocations statistics for latest days',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TestResultSummarySchema))),
            },
          },
          description: 'Test results summary for specified <limit> last days.',
        },
      },
      operationId: 'GetLatestTestResults',
      summary: 'Get latest tests results',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
