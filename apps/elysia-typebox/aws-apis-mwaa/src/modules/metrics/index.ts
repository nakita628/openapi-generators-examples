import { Elysia } from 'elysia'
import {
  DimensionSchema,
  DimensionsSchema,
  DoubleSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  MetricDatumSchema,
  PublishMetricsOutputSchema,
  StatisticSetSchema,
  StringSchema,
  TimestampSchema,
  UnitSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { MetricsModel } from './model'

export const metrics = new Elysia()
  .model({
    Dimension: DimensionSchema,
    Dimensions: DimensionsSchema,
    Double: DoubleSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    MetricDatum: MetricDatumSchema,
    PublishMetricsOutput: PublishMetricsOutputSchema,
    StatisticSet: StatisticSetSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    Unit: UnitSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/metrics/environments/:EnvironmentName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: MetricsModel.PublishMetricsParams,
    headers: MetricsModel.PublishMetricsHeaders,
    body: MetricsModel.PublishMetricsBody,
    response: {
      200: 'PublishMetricsOutput',
      480: 'ValidationException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        ' <b>Internal only</b>. Publishes environment health metrics to Amazon CloudWatch.',
      operationId: 'PublishMetrics',
    },
  })
