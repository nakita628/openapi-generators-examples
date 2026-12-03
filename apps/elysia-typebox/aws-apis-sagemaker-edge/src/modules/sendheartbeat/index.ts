import { Elysia, t } from 'elysia'
import {
  DeploymentModelSchema,
  DeploymentModelsSchema,
  DeploymentStatusSchema,
  DimensionSchema,
  EdgeMetricSchema,
  EdgeMetricsSchema,
  EntityNameSchema,
  InternalServiceExceptionSchema,
  MetricSchema,
  ModelSchema,
  ModelNameSchema,
  ModelStateSchema,
  StringSchema,
  TimestampSchema,
  ValueSchema,
  VersionSchema,
} from '../../components/schemas'
import { SendheartbeatModel } from './model'

export const sendheartbeat = new Elysia()
  .model({
    DeploymentModel: DeploymentModelSchema,
    DeploymentModels: DeploymentModelsSchema,
    DeploymentStatus: DeploymentStatusSchema,
    Dimension: DimensionSchema,
    EdgeMetric: EdgeMetricSchema,
    EdgeMetrics: EdgeMetricsSchema,
    EntityName: EntityNameSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    Metric: MetricSchema,
    Model: ModelSchema,
    ModelName: ModelNameSchema,
    ModelState: ModelStateSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    Value: ValueSchema,
    Version: VersionSchema,
  })
  .post('/SendHeartbeat', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SendheartbeatModel.SendHeartbeatHeaders,
    body: SendheartbeatModel.SendHeartbeatBody,
    response: { 200: t.Void(), 480: 'InternalServiceException' },
    detail: {
      tags: [],
      description: 'Use to get the current status of devices registered on SageMaker Edge Manager.',
      operationId: 'SendHeartbeat',
    },
  })
