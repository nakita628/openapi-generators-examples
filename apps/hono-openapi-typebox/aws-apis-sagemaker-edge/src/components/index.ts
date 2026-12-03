import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const EntityNameSchema = Type.String({
  ref: 'EntityName',
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*$',
  minLength: 1,
  maxLength: 63,
})

export type EntityName = Static<typeof EntityNameSchema>

export const DeploymentTypeSchema = Type.Literal('Model', { ref: 'DeploymentType' })

export type DeploymentType = Static<typeof DeploymentTypeSchema>

export const FailureHandlingPolicySchema = Type.Union(
  [Type.Literal('ROLLBACK_ON_FAILURE'), Type.Literal('DO_NOTHING')],
  { ref: 'FailureHandlingPolicy' },
)

export type FailureHandlingPolicy = Static<typeof FailureHandlingPolicySchema>

export const S3UriSchema = Type.String({
  ref: 'S3Uri',
  pattern: '^s3://([^/]+)/?(.*)$',
  maxLength: 1024,
})

export type S3Uri = Static<typeof S3UriSchema>

export const ChecksumTypeSchema = Type.Literal('SHA1', { ref: 'ChecksumType' })

export type ChecksumType = Static<typeof ChecksumTypeSchema>

export const ChecksumStringSchema = Type.String({
  ref: 'ChecksumString',
  pattern: '^[a-z0-9](-*[a-z0-9])*$',
  minLength: 1,
  maxLength: 63,
})

export type ChecksumString = Static<typeof ChecksumStringSchema>

export const ChecksumSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([ChecksumTypeSchema, Type.Any({ description: 'The type of the checksum.' })]),
    ),
    Sum: Type.Optional(
      Type.Intersect([
        ChecksumStringSchema,
        Type.Any({ description: 'The checksum of the model.' }),
      ]),
    ),
  },
  {
    ref: 'Checksum',
    description: 'Information about the checksum of a model deployed on a device.',
  },
)

export type Checksum = Static<typeof ChecksumSchema>

export const ModelStateSchema = Type.Union([Type.Literal('DEPLOY'), Type.Literal('UNDEPLOY')], {
  ref: 'ModelState',
})

export type ModelState = Static<typeof ModelStateSchema>

export const DefinitionSchema = Type.Object(
  {
    ModelHandle: Type.Optional(
      Type.Intersect([EntityNameSchema, Type.Any({ description: 'The unique model handle.' })]),
    ),
    S3Url: Type.Optional(
      Type.Intersect([
        S3UriSchema,
        Type.Any({ description: 'The absolute S3 location of the model.' }),
      ]),
    ),
    Checksum: Type.Optional(
      Type.Intersect([
        ChecksumSchema,
        Type.Any({ description: 'The checksum information of the model.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ModelStateSchema,
        Type.Any({ description: 'The desired state of the model.' }),
      ]),
    ),
  },
  { ref: 'Definition', description: '<p/>' },
)

export type Definition = Static<typeof DefinitionSchema>

export const DefinitionsSchema = Type.Array(DefinitionSchema, { ref: 'Definitions' })

export type Definitions = Static<typeof DefinitionsSchema>

export const EdgeDeploymentSchema = Type.Object(
  {
    DeploymentName: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({ description: 'The name and unique ID of the deployment.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        DeploymentTypeSchema,
        Type.Any({ description: 'The type of the deployment.' }),
      ]),
    ),
    FailureHandlingPolicy: Type.Optional(
      Type.Intersect([
        FailureHandlingPolicySchema,
        Type.Any({
          description:
            'Determines whether to rollback to previous configuration if deployment fails.',
        }),
      ]),
    ),
    Definitions: Type.Optional(
      Type.Intersect([
        DefinitionsSchema,
        Type.Any({ description: 'Returns a list of Definition objects.' }),
      ]),
    ),
  },
  {
    ref: 'EdgeDeployment',
    description:
      'Information about a deployment on an edge device that is registered with SageMaker Edge Manager.',
  },
)

export type EdgeDeployment = Static<typeof EdgeDeploymentSchema>

export const EdgeDeploymentsSchema = Type.Array(EdgeDeploymentSchema, { ref: 'EdgeDeployments' })

export type EdgeDeployments = Static<typeof EdgeDeploymentsSchema>

export const GetDeploymentsResultSchema = Type.Object(
  {
    Deployments: Type.Optional(
      Type.Intersect([
        EdgeDeploymentsSchema,
        Type.Any({
          description:
            'Returns a list of the configurations of the active deployments on the device.',
        }),
      ]),
    ),
  },
  { ref: 'GetDeploymentsResult' },
)

export type GetDeploymentsResult = Static<typeof GetDeploymentsResultSchema>

export const InternalServiceExceptionSchema = Type.Any({ ref: 'InternalServiceException' })

export type InternalServiceException = Static<typeof InternalServiceExceptionSchema>

export const DeviceRegistrationSchema = Type.String({
  ref: 'DeviceRegistration',
  minLength: 1,
  maxLength: 1000,
})

export type DeviceRegistration = Static<typeof DeviceRegistrationSchema>

export const CacheTTLSecondsSchema = Type.String({
  ref: 'CacheTTLSeconds',
  minLength: 1,
  maxLength: 1000,
})

export type CacheTTLSeconds = Static<typeof CacheTTLSecondsSchema>

export const GetDeviceRegistrationResultSchema = Type.Object(
  {
    DeviceRegistration: Type.Optional(
      Type.Intersect([
        DeviceRegistrationSchema,
        Type.Any({
          description:
            'Describes if the device is currently registered with SageMaker Edge Manager.',
        }),
      ]),
    ),
    CacheTTL: Type.Optional(
      Type.Intersect([
        CacheTTLSecondsSchema,
        Type.Any({
          description:
            'The amount of time, in seconds, that the registration status is stored on the device’s cache before it is refreshed.',
        }),
      ]),
    ),
  },
  { ref: 'GetDeviceRegistrationResult' },
)

export type GetDeviceRegistrationResult = Static<typeof GetDeviceRegistrationResultSchema>

export const DimensionSchema = Type.String({
  ref: 'Dimension',
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9\\/])*$',
  minLength: 1,
  maxLength: 1000,
})

export type Dimension = Static<typeof DimensionSchema>

export const MetricSchema = Type.String({
  ref: 'Metric',
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*$',
  minLength: 4,
  maxLength: 100,
})

export type Metric = Static<typeof MetricSchema>

export const ValueSchema = Type.Number({ ref: 'Value' })

export type Value = Static<typeof ValueSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const EdgeMetricSchema = Type.Object(
  {
    Dimension: Type.Optional(
      Type.Intersect([
        DimensionSchema,
        Type.Any({ description: 'The dimension of metrics published.' }),
      ]),
    ),
    MetricName: Type.Optional(
      Type.Intersect([MetricSchema, Type.Any({ description: 'Returns the name of the metric.' })]),
    ),
    Value: Type.Optional(
      Type.Intersect([ValueSchema, Type.Any({ description: 'Returns the value of the metric.' })]),
    ),
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Timestamp of when the metric was requested.' }),
      ]),
    ),
  },
  { ref: 'EdgeMetric', description: 'Information required for edge device metrics.' },
)

export type EdgeMetric = Static<typeof EdgeMetricSchema>

export const ModelNameSchema = Type.String({
  ref: 'ModelName',
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*$',
  minLength: 4,
  maxLength: 255,
})

export type ModelName = Static<typeof ModelNameSchema>

export const VersionSchema = Type.String({
  ref: 'Version',
  pattern: '[a-zA-Z0-9\\ \\_\\.]+',
  minLength: 1,
  maxLength: 64,
})

export type Version = Static<typeof VersionSchema>

export const EdgeMetricsSchema = Type.Array(EdgeMetricSchema, { ref: 'EdgeMetrics' })

export type EdgeMetrics = Static<typeof EdgeMetricsSchema>

export const ModelSchema = Type.Object(
  {
    ModelName: Type.Optional(
      Type.Intersect([ModelNameSchema, Type.Any({ description: 'The name of the model.' })]),
    ),
    ModelVersion: Type.Optional(
      Type.Intersect([VersionSchema, Type.Any({ description: 'The version of the model.' })]),
    ),
    LatestSampleTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of the last data sample taken.' }),
      ]),
    ),
    LatestInference: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of the last inference that was made.' }),
      ]),
    ),
    ModelMetrics: Type.Optional(
      Type.Intersect([
        EdgeMetricsSchema,
        Type.Any({ description: 'Information required for model metrics.' }),
      ]),
    ),
  },
  {
    ref: 'Model',
    description:
      'Information about a model deployed on an edge device that is registered with SageMaker Edge Manager.',
  },
)

export type Model = Static<typeof ModelSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const DeploymentStatusSchema = Type.Union([Type.Literal('SUCCESS'), Type.Literal('FAIL')], {
  ref: 'DeploymentStatus',
})

export type DeploymentStatus = Static<typeof DeploymentStatusSchema>

export const DeploymentModelSchema = Type.Object(
  {
    ModelHandle: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({ description: 'The unique handle of the model.' }),
      ]),
    ),
    ModelName: Type.Optional(
      Type.Intersect([ModelNameSchema, Type.Any({ description: 'The name of the model.' })]),
    ),
    ModelVersion: Type.Optional(
      Type.Intersect([VersionSchema, Type.Any({ description: 'The version of the model.' })]),
    ),
    DesiredState: Type.Optional(
      Type.Intersect([
        ModelStateSchema,
        Type.Any({ description: 'The desired state of the model.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ModelStateSchema,
        Type.Any({ description: 'Returns the current state of the model.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DeploymentStatusSchema,
        Type.Any({ description: 'Returns the deployment status of the model.' }),
      ]),
    ),
    StatusReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Returns the error message for the deployment status result.' }),
      ]),
    ),
    RollbackFailureReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Returns the error message if there is a rollback.' }),
      ]),
    ),
  },
  { ref: 'DeploymentModel', description: '<p/>' },
)

export type DeploymentModel = Static<typeof DeploymentModelSchema>

export const DeploymentModelsSchema = Type.Array(DeploymentModelSchema, { ref: 'DeploymentModels' })

export type DeploymentModels = Static<typeof DeploymentModelsSchema>

export const DeploymentResultSchema = Type.Object(
  {
    DeploymentName: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({ description: 'The name and unique ID of the deployment.' }),
      ]),
    ),
    DeploymentStatus: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({ description: 'Returns the bucket error code.' }),
      ]),
    ),
    DeploymentStatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Returns the detailed error message.' }),
      ]),
    ),
    DeploymentStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of when the deployment was started on the agent.' }),
      ]),
    ),
    DeploymentEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The timestamp of when the deployment was ended, and the agent got the deployment results.',
        }),
      ]),
    ),
    DeploymentModels: Type.Optional(
      Type.Intersect([
        DeploymentModelsSchema,
        Type.Any({ description: 'Returns a list of models deployed on the agent.' }),
      ]),
    ),
  },
  {
    ref: 'DeploymentResult',
    description:
      'Information about the result of a deployment on an edge device that is registered with SageMaker Edge Manager.',
  },
)

export type DeploymentResult = Static<typeof DeploymentResultSchema>

export const DeviceFleetNameSchema = Type.String({
  ref: 'DeviceFleetName',
  pattern: '^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$',
  minLength: 1,
  maxLength: 63,
})

export type DeviceFleetName = Static<typeof DeviceFleetNameSchema>

export const DeviceNameSchema = Type.String({
  ref: 'DeviceName',
  pattern: '^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$',
  minLength: 1,
  maxLength: 63,
})

export type DeviceName = Static<typeof DeviceNameSchema>

export const GetDeploymentsRequestSchema = Type.Object(
  {
    DeviceName: Type.Intersect([
      DeviceNameSchema,
      Type.Any({
        description:
          'The unique name of the device you want to get the configuration of active deployments from.',
      }),
    ]),
    DeviceFleetName: Type.Intersect([
      DeviceFleetNameSchema,
      Type.Any({ description: 'The name of the fleet that the device belongs to.' }),
    ]),
  },
  { ref: 'GetDeploymentsRequest' },
)

export type GetDeploymentsRequest = Static<typeof GetDeploymentsRequestSchema>

export const GetDeviceRegistrationRequestSchema = Type.Object(
  {
    DeviceName: Type.Intersect([
      DeviceNameSchema,
      Type.Any({
        description: 'The unique name of the device you want to get the registration status from.',
      }),
    ]),
    DeviceFleetName: Type.Intersect([
      DeviceFleetNameSchema,
      Type.Any({ description: 'The name of the fleet that the device belongs to.' }),
    ]),
  },
  { ref: 'GetDeviceRegistrationRequest' },
)

export type GetDeviceRegistrationRequest = Static<typeof GetDeviceRegistrationRequestSchema>

export const ModelsSchema = Type.Array(ModelSchema, { ref: 'Models' })

export type Models = Static<typeof ModelsSchema>

export const SendHeartbeatRequestSchema = Type.Object(
  {
    AgentMetrics: Type.Optional(
      Type.Intersect([
        EdgeMetricsSchema,
        Type.Any({
          description:
            'For internal use. Returns a list of SageMaker Edge Manager agent operating metrics.',
        }),
      ]),
    ),
    Models: Type.Optional(
      Type.Intersect([
        ModelsSchema,
        Type.Any({ description: 'Returns a list of models deployed on the the device.' }),
      ]),
    ),
    AgentVersion: Type.Intersect([
      VersionSchema,
      Type.Any({ description: 'Returns the version of the agent.' }),
    ]),
    DeviceName: Type.Intersect([
      DeviceNameSchema,
      Type.Any({ description: 'The unique name of the device.' }),
    ]),
    DeviceFleetName: Type.Intersect([
      DeviceFleetNameSchema,
      Type.Any({ description: 'The name of the fleet that the device belongs to.' }),
    ]),
    DeploymentResult: Type.Optional(
      Type.Intersect([
        DeploymentResultSchema,
        Type.Any({ description: 'Returns the result of a deployment on the device.' }),
      ]),
    ),
  },
  { ref: 'SendHeartbeatRequest' },
)

export type SendHeartbeatRequest = Static<typeof SendHeartbeatRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
