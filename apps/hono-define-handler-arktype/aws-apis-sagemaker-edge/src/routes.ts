import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const EntityNameSchema = type('string')
  .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type EntityName = typeof EntityNameSchema.infer

export const DeploymentTypeSchema = type("'Model'")

export type DeploymentType = typeof DeploymentTypeSchema.infer

export const FailureHandlingPolicySchema = type("'ROLLBACK_ON_FAILURE' | 'DO_NOTHING'")

export type FailureHandlingPolicy = typeof FailureHandlingPolicySchema.infer

export const S3UriSchema = type('string')
  .and(/^s3:\/\/([^\/]+)\/?(.*)$/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3Uri = typeof S3UriSchema.infer

export const ChecksumTypeSchema = type("'SHA1'")

export type ChecksumType = typeof ChecksumTypeSchema.infer

export const ChecksumStringSchema = type('string')
  .and(/^[a-z0-9](-*[a-z0-9])*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type ChecksumString = typeof ChecksumStringSchema.infer

export const ChecksumSchema = type({
  'Type?': type(ChecksumTypeSchema).and(type('unknown').describe('The type of the checksum.')),
  'Sum?': type(ChecksumStringSchema).and(type('unknown').describe('The checksum of the model.')),
}).describe('Information about the checksum of a model deployed on a device.')

export type Checksum = typeof ChecksumSchema.infer

export const ModelStateSchema = type("'DEPLOY' | 'UNDEPLOY'")

export type ModelState = typeof ModelStateSchema.infer

export const DefinitionSchema = type({
  'ModelHandle?': type(EntityNameSchema).and(type('unknown').describe('The unique model handle.')),
  'S3Url?': type(S3UriSchema).and(
    type('unknown').describe('The absolute S3 location of the model.'),
  ),
  'Checksum?': type(ChecksumSchema).and(
    type('unknown').describe('The checksum information of the model.'),
  ),
  'State?': type(ModelStateSchema).and(type('unknown').describe('The desired state of the model.')),
}).describe('<p/>')

export type Definition = typeof DefinitionSchema.infer

export const DefinitionsSchema = type(DefinitionSchema).array()

export type Definitions = typeof DefinitionsSchema.infer

export const EdgeDeploymentSchema = type({
  'DeploymentName?': type(EntityNameSchema).and(
    type('unknown').describe('The name and unique ID of the deployment.'),
  ),
  'Type?': type(DeploymentTypeSchema).and(type('unknown').describe('The type of the deployment.')),
  'FailureHandlingPolicy?': type(FailureHandlingPolicySchema).and(
    type('unknown').describe(
      'Determines whether to rollback to previous configuration if deployment fails.',
    ),
  ),
  'Definitions?': type(DefinitionsSchema).and(
    type('unknown').describe('Returns a list of Definition objects.'),
  ),
}).describe(
  'Information about a deployment on an edge device that is registered with SageMaker Edge Manager.',
)

export type EdgeDeployment = typeof EdgeDeploymentSchema.infer

export const EdgeDeploymentsSchema = type(EdgeDeploymentSchema).array()

export type EdgeDeployments = typeof EdgeDeploymentsSchema.infer

export const GetDeploymentsResultSchema = type({
  'Deployments?': type(EdgeDeploymentsSchema).and(
    type('unknown').describe(
      'Returns a list of the configurations of the active deployments on the device.',
    ),
  ),
})

export type GetDeploymentsResult = typeof GetDeploymentsResultSchema.infer

export const InternalServiceExceptionSchema = type('unknown')

export type InternalServiceException = typeof InternalServiceExceptionSchema.infer

export const DeviceRegistrationSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type DeviceRegistration = typeof DeviceRegistrationSchema.infer

export const CacheTTLSecondsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type CacheTTLSeconds = typeof CacheTTLSecondsSchema.infer

export const GetDeviceRegistrationResultSchema = type({
  'DeviceRegistration?': type(DeviceRegistrationSchema).and(
    type('unknown').describe(
      'Describes if the device is currently registered with SageMaker Edge Manager.',
    ),
  ),
  'CacheTTL?': type(CacheTTLSecondsSchema).and(
    type('unknown').describe(
      'The amount of time, in seconds, that the registration status is stored on the device’s cache before it is refreshed.',
    ),
  ),
})

export type GetDeviceRegistrationResult = typeof GetDeviceRegistrationResultSchema.infer

export const DimensionSchema = type('string')
  .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9\/])*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type Dimension = typeof DimensionSchema.infer

export const MetricSchema = type('string')
  .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*$/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type Metric = typeof MetricSchema.infer

export const ValueSchema = type('number')

export type Value = typeof ValueSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const EdgeMetricSchema = type({
  'Dimension?': type(DimensionSchema).and(
    type('unknown').describe('The dimension of metrics published.'),
  ),
  'MetricName?': type(MetricSchema).and(
    type('unknown').describe('Returns the name of the metric.'),
  ),
  'Value?': type(ValueSchema).and(type('unknown').describe('Returns the value of the metric.')),
  'Timestamp?': type(TimestampSchema).and(
    type('unknown').describe('Timestamp of when the metric was requested.'),
  ),
}).describe('Information required for edge device metrics.')

export type EdgeMetric = typeof EdgeMetricSchema.infer

export const ModelNameSchema = type('string')
  .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*$/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ModelName = typeof ModelNameSchema.infer

export const VersionSchema = type('string')
  .and(/[a-zA-Z0-9\ \_\.]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type Version = typeof VersionSchema.infer

export const EdgeMetricsSchema = type(EdgeMetricSchema).array()

export type EdgeMetrics = typeof EdgeMetricsSchema.infer

export const ModelSchema = type({
  'ModelName?': type(ModelNameSchema).and(type('unknown').describe('The name of the model.')),
  'ModelVersion?': type(VersionSchema).and(type('unknown').describe('The version of the model.')),
  'LatestSampleTime?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of the last data sample taken.'),
  ),
  'LatestInference?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of the last inference that was made.'),
  ),
  'ModelMetrics?': type(EdgeMetricsSchema).and(
    type('unknown').describe('Information required for model metrics.'),
  ),
}).describe(
  'Information about a model deployed on an edge device that is registered with SageMaker Edge Manager.',
)

export type Model = typeof ModelSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const DeploymentStatusSchema = type("'SUCCESS' | 'FAIL'")

export type DeploymentStatus = typeof DeploymentStatusSchema.infer

export const DeploymentModelSchema = type({
  'ModelHandle?': type(EntityNameSchema).and(
    type('unknown').describe('The unique handle of the model.'),
  ),
  'ModelName?': type(ModelNameSchema).and(type('unknown').describe('The name of the model.')),
  'ModelVersion?': type(VersionSchema).and(type('unknown').describe('The version of the model.')),
  'DesiredState?': type(ModelStateSchema).and(
    type('unknown').describe('The desired state of the model.'),
  ),
  'State?': type(ModelStateSchema).and(
    type('unknown').describe('Returns the current state of the model.'),
  ),
  'Status?': type(DeploymentStatusSchema).and(
    type('unknown').describe('Returns the deployment status of the model.'),
  ),
  'StatusReason?': type(StringSchema).and(
    type('unknown').describe('Returns the error message for the deployment status result.'),
  ),
  'RollbackFailureReason?': type(StringSchema).and(
    type('unknown').describe('Returns the error message if there is a rollback.'),
  ),
}).describe('<p/>')

export type DeploymentModel = typeof DeploymentModelSchema.infer

export const DeploymentModelsSchema = type(DeploymentModelSchema).array()

export type DeploymentModels = typeof DeploymentModelsSchema.infer

export const DeploymentResultSchema = type({
  'DeploymentName?': type(EntityNameSchema).and(
    type('unknown').describe('The name and unique ID of the deployment.'),
  ),
  'DeploymentStatus?': type(EntityNameSchema).and(
    type('unknown').describe('Returns the bucket error code.'),
  ),
  'DeploymentStatusMessage?': type(StringSchema).and(
    type('unknown').describe('Returns the detailed error message.'),
  ),
  'DeploymentStartTime?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the deployment was started on the agent.'),
  ),
  'DeploymentEndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp of when the deployment was ended, and the agent got the deployment results.',
    ),
  ),
  'DeploymentModels?': type(DeploymentModelsSchema).and(
    type('unknown').describe('Returns a list of models deployed on the agent.'),
  ),
}).describe(
  'Information about the result of a deployment on an edge device that is registered with SageMaker Edge Manager.',
)

export type DeploymentResult = typeof DeploymentResultSchema.infer

export const DeviceFleetNameSchema = type('string')
  .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type DeviceFleetName = typeof DeviceFleetNameSchema.infer

export const DeviceNameSchema = type('string')
  .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type DeviceName = typeof DeviceNameSchema.infer

export const GetDeploymentsRequestSchema = type({
  DeviceName: type(DeviceNameSchema).and(
    type('unknown').describe(
      'The unique name of the device you want to get the configuration of active deployments from.',
    ),
  ),
  DeviceFleetName: type(DeviceFleetNameSchema).and(
    type('unknown').describe('The name of the fleet that the device belongs to.'),
  ),
})

export type GetDeploymentsRequest = typeof GetDeploymentsRequestSchema.infer

export const GetDeviceRegistrationRequestSchema = type({
  DeviceName: type(DeviceNameSchema).and(
    type('unknown').describe(
      'The unique name of the device you want to get the registration status from.',
    ),
  ),
  DeviceFleetName: type(DeviceFleetNameSchema).and(
    type('unknown').describe('The name of the fleet that the device belongs to.'),
  ),
})

export type GetDeviceRegistrationRequest = typeof GetDeviceRegistrationRequestSchema.infer

export const ModelsSchema = type(ModelSchema).array()

export type Models = typeof ModelsSchema.infer

export const SendHeartbeatRequestSchema = type({
  'AgentMetrics?': type(EdgeMetricsSchema).and(
    type('unknown').describe(
      'For internal use. Returns a list of SageMaker Edge Manager agent operating metrics.',
    ),
  ),
  'Models?': type(ModelsSchema).and(
    type('unknown').describe('Returns a list of models deployed on the the device.'),
  ),
  AgentVersion: type(VersionSchema).and(
    type('unknown').describe('Returns the version of the agent.'),
  ),
  DeviceName: type(DeviceNameSchema).and(
    type('unknown').describe('The unique name of the device.'),
  ),
  DeviceFleetName: type(DeviceFleetNameSchema).and(
    type('unknown').describe('The name of the fleet that the device belongs to.'),
  ),
  'DeploymentResult?': type(DeploymentResultSchema).and(
    type('unknown').describe('Returns the result of a deployment on the device.'),
  ),
})

export type SendHeartbeatRequest = typeof SendHeartbeatRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postGetDeploymentsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      DeviceName: type('string')
        .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe(
          'The unique name of the device you want to get the configuration of active deployments from.',
        ),
      DeviceFleetName: type('string')
        .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The name of the fleet that the device belongs to.'),
    })['~standard'],
  },
  response: { '~standard': GetDeploymentsResultSchema['~standard'] },
})

export const postGetDeviceRegistrationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      DeviceName: type('string')
        .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The unique name of the device you want to get the registration status from.'),
      DeviceFleetName: type('string')
        .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The name of the fleet that the device belongs to.'),
    })['~standard'],
  },
  response: { '~standard': GetDeviceRegistrationResultSchema['~standard'] },
})

export const postSendHeartbeatHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'AgentMetrics?': type(EdgeMetricSchema)
        .array()
        .describe(
          'For internal use. Returns a list of SageMaker Edge Manager agent operating metrics.',
        ),
      'Models?': type(ModelSchema)
        .array()
        .describe('Returns a list of models deployed on the the device.'),
      AgentVersion: type('string')
        .and(/[a-zA-Z0-9\ \_\.]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Returns the version of the agent.'),
      DeviceName: type('string')
        .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The unique name of the device.'),
      DeviceFleetName: type('string')
        .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The name of the fleet that the device belongs to.'),
      'DeploymentResult?': type({
        'DeploymentName?': type(EntityNameSchema).and(
          type('unknown').describe('The name and unique ID of the deployment.'),
        ),
        'DeploymentStatus?': type(EntityNameSchema).and(
          type('unknown').describe('Returns the bucket error code.'),
        ),
        'DeploymentStatusMessage?': type(StringSchema).and(
          type('unknown').describe('Returns the detailed error message.'),
        ),
        'DeploymentStartTime?': type(TimestampSchema).and(
          type('unknown').describe(
            'The timestamp of when the deployment was started on the agent.',
          ),
        ),
        'DeploymentEndTime?': type(TimestampSchema).and(
          type('unknown').describe(
            'The timestamp of when the deployment was ended, and the agent got the deployment results.',
          ),
        ),
        'DeploymentModels?': type(DeploymentModelsSchema).and(
          type('unknown').describe('Returns a list of models deployed on the agent.'),
        ),
      }).describe(
        'Information about the result of a deployment on an edge device that is registered with SageMaker Edge Manager.',
      ),
    })['~standard'],
  },
})
