import { t } from 'elysia'

export const EntityNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*$',
  minLength: 1,
  maxLength: 63,
})

export const DeploymentTypeSchema = t.Literal('Model')

export const FailureHandlingPolicySchema = t.UnionEnum(['ROLLBACK_ON_FAILURE', 'DO_NOTHING'], {
  default: undefined,
})

export const S3UriSchema = t.String({ pattern: '^s3://([^/]+)/?(.*)$', maxLength: 1024 })

export const ChecksumTypeSchema = t.Literal('SHA1')

export const ChecksumStringSchema = t.String({
  pattern: '^[a-z0-9](-*[a-z0-9])*$',
  minLength: 1,
  maxLength: 63,
})

export const ChecksumSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([ChecksumTypeSchema, t.Unknown()])),
    Sum: t.Optional(t.Intersect([ChecksumStringSchema, t.Unknown()])),
  },
  { description: 'Information about the checksum of a model deployed on a device.' },
)

export const ModelStateSchema = t.UnionEnum(['DEPLOY', 'UNDEPLOY'], { default: undefined })

export const DefinitionSchema = t.Object(
  {
    ModelHandle: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    S3Url: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    Checksum: t.Optional(t.Intersect([ChecksumSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ModelStateSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const DefinitionsSchema = t.Array(DefinitionSchema)

export const EdgeDeploymentSchema = t.Object(
  {
    DeploymentName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([DeploymentTypeSchema, t.Unknown()])),
    FailureHandlingPolicy: t.Optional(t.Intersect([FailureHandlingPolicySchema, t.Unknown()])),
    Definitions: t.Optional(t.Intersect([DefinitionsSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a deployment on an edge device that is registered with SageMaker Edge Manager.',
  },
)

export const EdgeDeploymentsSchema = t.Array(EdgeDeploymentSchema)

export const GetDeploymentsResultSchema = t.Object({
  Deployments: t.Optional(t.Intersect([EdgeDeploymentsSchema, t.Unknown()])),
})

export const InternalServiceExceptionSchema = t.Unknown()

export const DeviceRegistrationSchema = t.String({ minLength: 1, maxLength: 1000 })

export const CacheTTLSecondsSchema = t.String({ minLength: 1, maxLength: 1000 })

export const GetDeviceRegistrationResultSchema = t.Object({
  DeviceRegistration: t.Optional(t.Intersect([DeviceRegistrationSchema, t.Unknown()])),
  CacheTTL: t.Optional(t.Intersect([CacheTTLSecondsSchema, t.Unknown()])),
})

export const DimensionSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9\\/])*$',
  minLength: 1,
  maxLength: 1000,
})

export const MetricSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*$',
  minLength: 4,
  maxLength: 100,
})

export const ValueSchema = t.Number({ format: 'double' })

export const TimestampSchema = t.Date()

export const EdgeMetricSchema = t.Object(
  {
    Dimension: t.Optional(t.Intersect([DimensionSchema, t.Unknown()])),
    MetricName: t.Optional(t.Intersect([MetricSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([ValueSchema, t.Unknown()])),
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Information required for edge device metrics.' },
)

export const ModelNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*$',
  minLength: 4,
  maxLength: 255,
})

export const VersionSchema = t.String({
  pattern: '[a-zA-Z0-9\\ \\_\\.]+',
  minLength: 1,
  maxLength: 64,
})

export const EdgeMetricsSchema = t.Array(EdgeMetricSchema)

export const ModelSchema = t.Object(
  {
    ModelName: t.Optional(t.Intersect([ModelNameSchema, t.Unknown()])),
    ModelVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    LatestSampleTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LatestInference: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ModelMetrics: t.Optional(t.Intersect([EdgeMetricsSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a model deployed on an edge device that is registered with SageMaker Edge Manager.',
  },
)

export const StringSchema = t.String()

export const DeploymentStatusSchema = t.UnionEnum(['SUCCESS', 'FAIL'], { default: undefined })

export const DeploymentModelSchema = t.Object(
  {
    ModelHandle: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    ModelName: t.Optional(t.Intersect([ModelNameSchema, t.Unknown()])),
    ModelVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    DesiredState: t.Optional(t.Intersect([ModelStateSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ModelStateSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DeploymentStatusSchema, t.Unknown()])),
    StatusReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RollbackFailureReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const DeploymentModelsSchema = t.Array(DeploymentModelSchema)

export const DeploymentResultSchema = t.Object(
  {
    DeploymentName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    DeploymentStatus: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    DeploymentStatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeploymentStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DeploymentEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DeploymentModels: t.Optional(t.Intersect([DeploymentModelsSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the result of a deployment on an edge device that is registered with SageMaker Edge Manager.',
  },
)

export const DeviceFleetNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$',
  minLength: 1,
  maxLength: 63,
})

export const DeviceNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$',
  minLength: 1,
  maxLength: 63,
})

export const GetDeploymentsRequestSchema = t.Object(
  {
    DeviceName: t.Intersect([DeviceNameSchema, t.Unknown()]),
    DeviceFleetName: t.Intersect([DeviceFleetNameSchema, t.Unknown()]),
  },
  { title: 'GetDeploymentsRequest' },
)

export const GetDeviceRegistrationRequestSchema = t.Object(
  {
    DeviceName: t.Intersect([DeviceNameSchema, t.Unknown()]),
    DeviceFleetName: t.Intersect([DeviceFleetNameSchema, t.Unknown()]),
  },
  { title: 'GetDeviceRegistrationRequest' },
)

export const ModelsSchema = t.Array(ModelSchema)

export const SendHeartbeatRequestSchema = t.Object(
  {
    AgentMetrics: t.Optional(t.Intersect([EdgeMetricsSchema, t.Unknown()])),
    Models: t.Optional(t.Intersect([ModelsSchema, t.Unknown()])),
    AgentVersion: t.Intersect([VersionSchema, t.Unknown()]),
    DeviceName: t.Intersect([DeviceNameSchema, t.Unknown()]),
    DeviceFleetName: t.Intersect([DeviceFleetNameSchema, t.Unknown()]),
    DeploymentResult: t.Optional(t.Intersect([DeploymentResultSchema, t.Unknown()])),
  },
  { title: 'SendHeartbeatRequest' },
)
