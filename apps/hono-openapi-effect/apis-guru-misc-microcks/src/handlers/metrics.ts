import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(WeightedMetricValueSchema))),
            },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TestConformanceMetricSchema)),
            },
          },
          description: 'Test coverage metric for Service',
        },
      },
      summary: 'Get conformance metrics for a Service',
      tags: ['metrics'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/invocations/global',
    describeRoute({
      operationId: 'GetAggregatedInvocationsStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DailyInvocationStatisticSchema)),
            },
          },
          description: 'Aggregated invocation statistics for specified day',
        },
      },
      summary: 'Get aggregated invocation statistics for a day',
      tags: ['metrics'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ day: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/invocations/global/latest',
    describeRoute({
      operationId: 'GetLatestAggregatedInvocationsStats',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CounterMapSchema)) },
          },
          description:
            'A map where keys are day (formatted using yyyyMMdd pattern) and values are counter of invocations on this day',
        },
      },
      summary: 'Get aggregated invocations statistics for latest days',
      tags: ['metrics'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(DailyInvocationStatisticSchema)),
              ),
            },
          },
          description: 'Top invocations for a defined day',
        },
      },
      summary: 'Get top invocation statistics for a day',
      tags: ['metrics'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          day: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DailyInvocationStatisticSchema)),
            },
          },
          description: 'Invocation statistics for service for specified day',
        },
      },
      summary: 'Get invocation statistics for Service',
      tags: ['metrics'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceName: Schema.String, serviceVersion: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ day: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/tests/latest',
    describeRoute({
      operationId: 'GetLatestTestResults',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TestResultSummarySchema))),
            },
          },
          description: 'Test results summary for specified <limit> last days.',
        },
      },
      summary: 'Get latest tests results',
      tags: ['metrics'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
