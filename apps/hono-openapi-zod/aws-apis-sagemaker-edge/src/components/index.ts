import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const EntityNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*$/)
  .min(1)
  .max(63)
  .meta({ ref: 'EntityName' })

export type EntityName = z.infer<typeof EntityNameSchema>

export const DeploymentTypeSchema = z.literal('Model').meta({ ref: 'DeploymentType' })

export type DeploymentType = z.infer<typeof DeploymentTypeSchema>

export const FailureHandlingPolicySchema = z
  .enum(['ROLLBACK_ON_FAILURE', 'DO_NOTHING'])
  .meta({ ref: 'FailureHandlingPolicy' })

export type FailureHandlingPolicy = z.infer<typeof FailureHandlingPolicySchema>

export const S3UriSchema = z
  .string()
  .regex(/^s3:\/\/([^\/]+)\/?(.*)$/)
  .max(1024)
  .meta({ ref: 'S3Uri' })

export type S3Uri = z.infer<typeof S3UriSchema>

export const ChecksumTypeSchema = z.literal('SHA1').meta({ ref: 'ChecksumType' })

export type ChecksumType = z.infer<typeof ChecksumTypeSchema>

export const ChecksumStringSchema = z
  .string()
  .regex(/^[a-z0-9](-*[a-z0-9])*$/)
  .min(1)
  .max(63)
  .meta({ ref: 'ChecksumString' })

export type ChecksumString = z.infer<typeof ChecksumStringSchema>

export const ChecksumSchema = z
  .object({
    Type: z
      .intersection(ChecksumTypeSchema, z.any().meta({ description: 'The type of the checksum.' }))
      .exactOptional(),
    Sum: z
      .intersection(
        ChecksumStringSchema,
        z.any().meta({ description: 'The checksum of the model.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the checksum of a model deployed on a device.' })
  .meta({ ref: 'Checksum' })

export type Checksum = z.infer<typeof ChecksumSchema>

export const ModelStateSchema = z.enum(['DEPLOY', 'UNDEPLOY']).meta({ ref: 'ModelState' })

export type ModelState = z.infer<typeof ModelStateSchema>

export const DefinitionSchema = z
  .object({
    ModelHandle: z
      .intersection(EntityNameSchema, z.any().meta({ description: 'The unique model handle.' }))
      .exactOptional(),
    S3Url: z
      .intersection(
        S3UriSchema,
        z.any().meta({ description: 'The absolute S3 location of the model.' }),
      )
      .exactOptional(),
    Checksum: z
      .intersection(
        ChecksumSchema,
        z.any().meta({ description: 'The checksum information of the model.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ModelStateSchema,
        z.any().meta({ description: 'The desired state of the model.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'Definition' })

export type Definition = z.infer<typeof DefinitionSchema>

export const DefinitionsSchema = z.array(DefinitionSchema).meta({ ref: 'Definitions' })

export type Definitions = z.infer<typeof DefinitionsSchema>

export const EdgeDeploymentSchema = z
  .object({
    DeploymentName: z
      .intersection(
        EntityNameSchema,
        z.any().meta({ description: 'The name and unique ID of the deployment.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        DeploymentTypeSchema,
        z.any().meta({ description: 'The type of the deployment.' }),
      )
      .exactOptional(),
    FailureHandlingPolicy: z
      .intersection(
        FailureHandlingPolicySchema,
        z
          .any()
          .meta({
            description:
              'Determines whether to rollback to previous configuration if deployment fails.',
          }),
      )
      .exactOptional(),
    Definitions: z
      .intersection(
        DefinitionsSchema,
        z.any().meta({ description: 'Returns a list of Definition objects.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a deployment on an edge device that is registered with SageMaker Edge Manager.',
  })
  .meta({ ref: 'EdgeDeployment' })

export type EdgeDeployment = z.infer<typeof EdgeDeploymentSchema>

export const EdgeDeploymentsSchema = z.array(EdgeDeploymentSchema).meta({ ref: 'EdgeDeployments' })

export type EdgeDeployments = z.infer<typeof EdgeDeploymentsSchema>

export const GetDeploymentsResultSchema = z
  .object({
    Deployments: z
      .intersection(
        EdgeDeploymentsSchema,
        z
          .any()
          .meta({
            description:
              'Returns a list of the configurations of the active deployments on the device.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetDeploymentsResult' })

export type GetDeploymentsResult = z.infer<typeof GetDeploymentsResultSchema>

export const InternalServiceExceptionSchema = z.any().meta({ ref: 'InternalServiceException' })

export type InternalServiceException = z.infer<typeof InternalServiceExceptionSchema>

export const DeviceRegistrationSchema = z
  .string()
  .min(1)
  .max(1000)
  .meta({ ref: 'DeviceRegistration' })

export type DeviceRegistration = z.infer<typeof DeviceRegistrationSchema>

export const CacheTTLSecondsSchema = z.string().min(1).max(1000).meta({ ref: 'CacheTTLSeconds' })

export type CacheTTLSeconds = z.infer<typeof CacheTTLSecondsSchema>

export const GetDeviceRegistrationResultSchema = z
  .object({
    DeviceRegistration: z
      .intersection(
        DeviceRegistrationSchema,
        z
          .any()
          .meta({
            description:
              'Describes if the device is currently registered with SageMaker Edge Manager.',
          }),
      )
      .exactOptional(),
    CacheTTL: z
      .intersection(
        CacheTTLSecondsSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time, in seconds, that the registration status is stored on the device’s cache before it is refreshed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetDeviceRegistrationResult' })

export type GetDeviceRegistrationResult = z.infer<typeof GetDeviceRegistrationResultSchema>

export const DimensionSchema = z
  .string()
  .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9\/])*$/)
  .min(1)
  .max(1000)
  .meta({ ref: 'Dimension' })

export type Dimension = z.infer<typeof DimensionSchema>

export const MetricSchema = z
  .string()
  .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*$/)
  .min(4)
  .max(100)
  .meta({ ref: 'Metric' })

export type Metric = z.infer<typeof MetricSchema>

export const ValueSchema = z.number().meta({ ref: 'Value' })

export type Value = z.infer<typeof ValueSchema>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const EdgeMetricSchema = z
  .object({
    Dimension: z
      .intersection(
        DimensionSchema,
        z.any().meta({ description: 'The dimension of metrics published.' }),
      )
      .exactOptional(),
    MetricName: z
      .intersection(MetricSchema, z.any().meta({ description: 'Returns the name of the metric.' }))
      .exactOptional(),
    Value: z
      .intersection(ValueSchema, z.any().meta({ description: 'Returns the value of the metric.' }))
      .exactOptional(),
    Timestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Timestamp of when the metric was requested.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information required for edge device metrics.' })
  .meta({ ref: 'EdgeMetric' })

export type EdgeMetric = z.infer<typeof EdgeMetricSchema>

export const ModelNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*$/)
  .min(4)
  .max(255)
  .meta({ ref: 'ModelName' })

export type ModelName = z.infer<typeof ModelNameSchema>

export const VersionSchema = z
  .string()
  .regex(/[a-zA-Z0-9\ \_\.]+/)
  .min(1)
  .max(64)
  .meta({ ref: 'Version' })

export type Version = z.infer<typeof VersionSchema>

export const EdgeMetricsSchema = z.array(EdgeMetricSchema).meta({ ref: 'EdgeMetrics' })

export type EdgeMetrics = z.infer<typeof EdgeMetricsSchema>

export const ModelSchema = z
  .object({
    ModelName: z
      .intersection(ModelNameSchema, z.any().meta({ description: 'The name of the model.' }))
      .exactOptional(),
    ModelVersion: z
      .intersection(VersionSchema, z.any().meta({ description: 'The version of the model.' }))
      .exactOptional(),
    LatestSampleTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp of the last data sample taken.' }),
      )
      .exactOptional(),
    LatestInference: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp of the last inference that was made.' }),
      )
      .exactOptional(),
    ModelMetrics: z
      .intersection(
        EdgeMetricsSchema,
        z.any().meta({ description: 'Information required for model metrics.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a model deployed on an edge device that is registered with SageMaker Edge Manager.',
  })
  .meta({ ref: 'Model' })

export type Model = z.infer<typeof ModelSchema>

export const StringSchema = z.string().meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const DeploymentStatusSchema = z.enum(['SUCCESS', 'FAIL']).meta({ ref: 'DeploymentStatus' })

export type DeploymentStatus = z.infer<typeof DeploymentStatusSchema>

export const DeploymentModelSchema = z
  .object({
    ModelHandle: z
      .intersection(
        EntityNameSchema,
        z.any().meta({ description: 'The unique handle of the model.' }),
      )
      .exactOptional(),
    ModelName: z
      .intersection(ModelNameSchema, z.any().meta({ description: 'The name of the model.' }))
      .exactOptional(),
    ModelVersion: z
      .intersection(VersionSchema, z.any().meta({ description: 'The version of the model.' }))
      .exactOptional(),
    DesiredState: z
      .intersection(
        ModelStateSchema,
        z.any().meta({ description: 'The desired state of the model.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ModelStateSchema,
        z.any().meta({ description: 'Returns the current state of the model.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        DeploymentStatusSchema,
        z.any().meta({ description: 'Returns the deployment status of the model.' }),
      )
      .exactOptional(),
    StatusReason: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Returns the error message for the deployment status result.' }),
      )
      .exactOptional(),
    RollbackFailureReason: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Returns the error message if there is a rollback.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DeploymentModel' })

export type DeploymentModel = z.infer<typeof DeploymentModelSchema>

export const DeploymentModelsSchema = z
  .array(DeploymentModelSchema)
  .meta({ ref: 'DeploymentModels' })

export type DeploymentModels = z.infer<typeof DeploymentModelsSchema>

export const DeploymentResultSchema = z
  .object({
    DeploymentName: z
      .intersection(
        EntityNameSchema,
        z.any().meta({ description: 'The name and unique ID of the deployment.' }),
      )
      .exactOptional(),
    DeploymentStatus: z
      .intersection(
        EntityNameSchema,
        z.any().meta({ description: 'Returns the bucket error code.' }),
      )
      .exactOptional(),
    DeploymentStatusMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Returns the detailed error message.' }),
      )
      .exactOptional(),
    DeploymentStartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The timestamp of when the deployment was started on the agent.' }),
      )
      .exactOptional(),
    DeploymentEndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp of when the deployment was ended, and the agent got the deployment results.',
          }),
      )
      .exactOptional(),
    DeploymentModels: z
      .intersection(
        DeploymentModelsSchema,
        z.any().meta({ description: 'Returns a list of models deployed on the agent.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the result of a deployment on an edge device that is registered with SageMaker Edge Manager.',
  })
  .meta({ ref: 'DeploymentResult' })

export type DeploymentResult = z.infer<typeof DeploymentResultSchema>

export const DeviceFleetNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
  .min(1)
  .max(63)
  .meta({ ref: 'DeviceFleetName' })

export type DeviceFleetName = z.infer<typeof DeviceFleetNameSchema>

export const DeviceNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
  .min(1)
  .max(63)
  .meta({ ref: 'DeviceName' })

export type DeviceName = z.infer<typeof DeviceNameSchema>

export const GetDeploymentsRequestSchema = z
  .object({
    DeviceName: z.intersection(
      DeviceNameSchema,
      z
        .any()
        .meta({
          description:
            'The unique name of the device you want to get the configuration of active deployments from.',
        }),
    ),
    DeviceFleetName: z.intersection(
      DeviceFleetNameSchema,
      z.any().meta({ description: 'The name of the fleet that the device belongs to.' }),
    ),
  })
  .meta({ ref: 'GetDeploymentsRequest' })

export type GetDeploymentsRequest = z.infer<typeof GetDeploymentsRequestSchema>

export const GetDeviceRegistrationRequestSchema = z
  .object({
    DeviceName: z.intersection(
      DeviceNameSchema,
      z
        .any()
        .meta({
          description:
            'The unique name of the device you want to get the registration status from.',
        }),
    ),
    DeviceFleetName: z.intersection(
      DeviceFleetNameSchema,
      z.any().meta({ description: 'The name of the fleet that the device belongs to.' }),
    ),
  })
  .meta({ ref: 'GetDeviceRegistrationRequest' })

export type GetDeviceRegistrationRequest = z.infer<typeof GetDeviceRegistrationRequestSchema>

export const ModelsSchema = z.array(ModelSchema).meta({ ref: 'Models' })

export type Models = z.infer<typeof ModelsSchema>

export const SendHeartbeatRequestSchema = z
  .object({
    AgentMetrics: z
      .intersection(
        EdgeMetricsSchema,
        z
          .any()
          .meta({
            description:
              'For internal use. Returns a list of SageMaker Edge Manager agent operating metrics.',
          }),
      )
      .exactOptional(),
    Models: z
      .intersection(
        ModelsSchema,
        z.any().meta({ description: 'Returns a list of models deployed on the the device.' }),
      )
      .exactOptional(),
    AgentVersion: z.intersection(
      VersionSchema,
      z.any().meta({ description: 'Returns the version of the agent.' }),
    ),
    DeviceName: z.intersection(
      DeviceNameSchema,
      z.any().meta({ description: 'The unique name of the device.' }),
    ),
    DeviceFleetName: z.intersection(
      DeviceFleetNameSchema,
      z.any().meta({ description: 'The name of the fleet that the device belongs to.' }),
    ),
    DeploymentResult: z
      .intersection(
        DeploymentResultSchema,
        z.any().meta({ description: 'Returns the result of a deployment on the device.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SendHeartbeatRequest' })

export type SendHeartbeatRequest = z.infer<typeof SendHeartbeatRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
