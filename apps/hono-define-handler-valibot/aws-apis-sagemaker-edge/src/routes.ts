import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EntityNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*$/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type EntityName = v.InferOutput<typeof EntityNameSchema>

export const DeploymentTypeSchema = v.literal('Model')

export type DeploymentType = v.InferOutput<typeof DeploymentTypeSchema>

export const FailureHandlingPolicySchema = v.picklist(['ROLLBACK_ON_FAILURE', 'DO_NOTHING'])

export type FailureHandlingPolicy = v.InferOutput<typeof FailureHandlingPolicySchema>

export const S3UriSchema = v.pipe(
  v.string(),
  v.regex(/^s3:\/\/([^\/]+)\/?(.*)$/),
  v.maxCodePoints(1024),
)

export type S3Uri = v.InferOutput<typeof S3UriSchema>

export const ChecksumTypeSchema = v.literal('SHA1')

export type ChecksumType = v.InferOutput<typeof ChecksumTypeSchema>

export const ChecksumStringSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9](-*[a-z0-9])*$/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type ChecksumString = v.InferOutput<typeof ChecksumStringSchema>

export const ChecksumSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        ChecksumTypeSchema,
        v.pipe(v.any(), v.description('The type of the checksum.')),
      ]),
      Sum: v.intersect([
        ChecksumStringSchema,
        v.pipe(v.any(), v.description('The checksum of the model.')),
      ]),
    }),
  ),
  v.description('Information about the checksum of a model deployed on a device.'),
)

export type Checksum = v.InferOutput<typeof ChecksumSchema>

export const ModelStateSchema = v.picklist(['DEPLOY', 'UNDEPLOY'])

export type ModelState = v.InferOutput<typeof ModelStateSchema>

export const DefinitionSchema = v.pipe(
  v.partial(
    v.object({
      ModelHandle: v.intersect([
        EntityNameSchema,
        v.pipe(v.any(), v.description('The unique model handle.')),
      ]),
      S3Url: v.intersect([
        S3UriSchema,
        v.pipe(v.any(), v.description('The absolute S3 location of the model.')),
      ]),
      Checksum: v.intersect([
        ChecksumSchema,
        v.pipe(v.any(), v.description('The checksum information of the model.')),
      ]),
      State: v.intersect([
        ModelStateSchema,
        v.pipe(v.any(), v.description('The desired state of the model.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type Definition = v.InferOutput<typeof DefinitionSchema>

export const DefinitionsSchema = v.array(DefinitionSchema)

export type Definitions = v.InferOutput<typeof DefinitionsSchema>

export const EdgeDeploymentSchema = v.pipe(
  v.partial(
    v.object({
      DeploymentName: v.intersect([
        EntityNameSchema,
        v.pipe(v.any(), v.description('The name and unique ID of the deployment.')),
      ]),
      Type: v.intersect([
        DeploymentTypeSchema,
        v.pipe(v.any(), v.description('The type of the deployment.')),
      ]),
      FailureHandlingPolicy: v.intersect([
        FailureHandlingPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether to rollback to previous configuration if deployment fails.',
          ),
        ),
      ]),
      Definitions: v.intersect([
        DefinitionsSchema,
        v.pipe(v.any(), v.description('Returns a list of Definition objects.')),
      ]),
    }),
  ),
  v.description(
    'Information about a deployment on an edge device that is registered with SageMaker Edge Manager.',
  ),
)

export type EdgeDeployment = v.InferOutput<typeof EdgeDeploymentSchema>

export const EdgeDeploymentsSchema = v.array(EdgeDeploymentSchema)

export type EdgeDeployments = v.InferOutput<typeof EdgeDeploymentsSchema>

export const GetDeploymentsResultSchema = v.partial(
  v.object({
    Deployments: v.intersect([
      EdgeDeploymentsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Returns a list of the configurations of the active deployments on the device.',
        ),
      ),
    ]),
  }),
)

export type GetDeploymentsResult = v.InferOutput<typeof GetDeploymentsResultSchema>

export const InternalServiceExceptionSchema = v.any()

export type InternalServiceException = v.InferOutput<typeof InternalServiceExceptionSchema>

export const DeviceRegistrationSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1000),
)

export type DeviceRegistration = v.InferOutput<typeof DeviceRegistrationSchema>

export const CacheTTLSecondsSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000))

export type CacheTTLSeconds = v.InferOutput<typeof CacheTTLSecondsSchema>

export const GetDeviceRegistrationResultSchema = v.partial(
  v.object({
    DeviceRegistration: v.intersect([
      DeviceRegistrationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes if the device is currently registered with SageMaker Edge Manager.',
        ),
      ),
    ]),
    CacheTTL: v.intersect([
      CacheTTLSecondsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The amount of time, in seconds, that the registration status is stored on the device’s cache before it is refreshed.',
        ),
      ),
    ]),
  }),
)

export type GetDeviceRegistrationResult = v.InferOutput<typeof GetDeviceRegistrationResultSchema>

export const DimensionSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9\/])*$/),
  v.minCodePoints(1),
  v.maxCodePoints(1000),
)

export type Dimension = v.InferOutput<typeof DimensionSchema>

export const MetricSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*$/),
  v.minCodePoints(4),
  v.maxCodePoints(100),
)

export type Metric = v.InferOutput<typeof MetricSchema>

export const ValueSchema = v.number()

export type Value = v.InferOutput<typeof ValueSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const EdgeMetricSchema = v.pipe(
  v.partial(
    v.object({
      Dimension: v.intersect([
        DimensionSchema,
        v.pipe(v.any(), v.description('The dimension of metrics published.')),
      ]),
      MetricName: v.intersect([
        MetricSchema,
        v.pipe(v.any(), v.description('Returns the name of the metric.')),
      ]),
      Value: v.intersect([
        ValueSchema,
        v.pipe(v.any(), v.description('Returns the value of the metric.')),
      ]),
      Timestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('Timestamp of when the metric was requested.')),
      ]),
    }),
  ),
  v.description('Information required for edge device metrics.'),
)

export type EdgeMetric = v.InferOutput<typeof EdgeMetricSchema>

export const ModelNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*$/),
  v.minCodePoints(4),
  v.maxCodePoints(255),
)

export type ModelName = v.InferOutput<typeof ModelNameSchema>

export const VersionSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9\ \_\.]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const EdgeMetricsSchema = v.array(EdgeMetricSchema)

export type EdgeMetrics = v.InferOutput<typeof EdgeMetricsSchema>

export const ModelSchema = v.pipe(
  v.partial(
    v.object({
      ModelName: v.intersect([
        ModelNameSchema,
        v.pipe(v.any(), v.description('The name of the model.')),
      ]),
      ModelVersion: v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('The version of the model.')),
      ]),
      LatestSampleTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp of the last data sample taken.')),
      ]),
      LatestInference: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp of the last inference that was made.')),
      ]),
      ModelMetrics: v.intersect([
        EdgeMetricsSchema,
        v.pipe(v.any(), v.description('Information required for model metrics.')),
      ]),
    }),
  ),
  v.description(
    'Information about a model deployed on an edge device that is registered with SageMaker Edge Manager.',
  ),
)

export type Model = v.InferOutput<typeof ModelSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const DeploymentStatusSchema = v.picklist(['SUCCESS', 'FAIL'])

export type DeploymentStatus = v.InferOutput<typeof DeploymentStatusSchema>

export const DeploymentModelSchema = v.pipe(
  v.partial(
    v.object({
      ModelHandle: v.intersect([
        EntityNameSchema,
        v.pipe(v.any(), v.description('The unique handle of the model.')),
      ]),
      ModelName: v.intersect([
        ModelNameSchema,
        v.pipe(v.any(), v.description('The name of the model.')),
      ]),
      ModelVersion: v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('The version of the model.')),
      ]),
      DesiredState: v.intersect([
        ModelStateSchema,
        v.pipe(v.any(), v.description('The desired state of the model.')),
      ]),
      State: v.intersect([
        ModelStateSchema,
        v.pipe(v.any(), v.description('Returns the current state of the model.')),
      ]),
      Status: v.intersect([
        DeploymentStatusSchema,
        v.pipe(v.any(), v.description('Returns the deployment status of the model.')),
      ]),
      StatusReason: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Returns the error message for the deployment status result.'),
        ),
      ]),
      RollbackFailureReason: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Returns the error message if there is a rollback.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DeploymentModel = v.InferOutput<typeof DeploymentModelSchema>

export const DeploymentModelsSchema = v.array(DeploymentModelSchema)

export type DeploymentModels = v.InferOutput<typeof DeploymentModelsSchema>

export const DeploymentResultSchema = v.pipe(
  v.partial(
    v.object({
      DeploymentName: v.intersect([
        EntityNameSchema,
        v.pipe(v.any(), v.description('The name and unique ID of the deployment.')),
      ]),
      DeploymentStatus: v.intersect([
        EntityNameSchema,
        v.pipe(v.any(), v.description('Returns the bucket error code.')),
      ]),
      DeploymentStatusMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Returns the detailed error message.')),
      ]),
      DeploymentStartTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp of when the deployment was started on the agent.'),
        ),
      ]),
      DeploymentEndTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp of when the deployment was ended, and the agent got the deployment results.',
          ),
        ),
      ]),
      DeploymentModels: v.intersect([
        DeploymentModelsSchema,
        v.pipe(v.any(), v.description('Returns a list of models deployed on the agent.')),
      ]),
    }),
  ),
  v.description(
    'Information about the result of a deployment on an edge device that is registered with SageMaker Edge Manager.',
  ),
)

export type DeploymentResult = v.InferOutput<typeof DeploymentResultSchema>

export const DeviceFleetNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type DeviceFleetName = v.InferOutput<typeof DeviceFleetNameSchema>

export const DeviceNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type DeviceName = v.InferOutput<typeof DeviceNameSchema>

export const GetDeploymentsRequestSchema = v.object({
  DeviceName: v.intersect([
    DeviceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique name of the device you want to get the configuration of active deployments from.',
      ),
    ),
  ]),
  DeviceFleetName: v.intersect([
    DeviceFleetNameSchema,
    v.pipe(v.any(), v.description('The name of the fleet that the device belongs to.')),
  ]),
})

export type GetDeploymentsRequest = v.InferOutput<typeof GetDeploymentsRequestSchema>

export const GetDeviceRegistrationRequestSchema = v.object({
  DeviceName: v.intersect([
    DeviceNameSchema,
    v.pipe(
      v.any(),
      v.description('The unique name of the device you want to get the registration status from.'),
    ),
  ]),
  DeviceFleetName: v.intersect([
    DeviceFleetNameSchema,
    v.pipe(v.any(), v.description('The name of the fleet that the device belongs to.')),
  ]),
})

export type GetDeviceRegistrationRequest = v.InferOutput<typeof GetDeviceRegistrationRequestSchema>

export const ModelsSchema = v.array(ModelSchema)

export type Models = v.InferOutput<typeof ModelsSchema>

export const SendHeartbeatRequestSchema = v.object({
  AgentMetrics: v.optional(
    v.intersect([
      EdgeMetricsSchema,
      v.pipe(
        v.any(),
        v.description(
          'For internal use. Returns a list of SageMaker Edge Manager agent operating metrics.',
        ),
      ),
    ]),
  ),
  Models: v.optional(
    v.intersect([
      ModelsSchema,
      v.pipe(v.any(), v.description('Returns a list of models deployed on the the device.')),
    ]),
  ),
  AgentVersion: v.intersect([
    VersionSchema,
    v.pipe(v.any(), v.description('Returns the version of the agent.')),
  ]),
  DeviceName: v.intersect([
    DeviceNameSchema,
    v.pipe(v.any(), v.description('The unique name of the device.')),
  ]),
  DeviceFleetName: v.intersect([
    DeviceFleetNameSchema,
    v.pipe(v.any(), v.description('The name of the fleet that the device belongs to.')),
  ]),
  DeploymentResult: v.optional(
    v.intersect([
      DeploymentResultSchema,
      v.pipe(v.any(), v.description('Returns the result of a deployment on the device.')),
    ]),
  ),
})

export type SendHeartbeatRequest = v.InferOutput<typeof SendHeartbeatRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postGetDeploymentsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    DeviceName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
        v.minCodePoints(1),
        v.maxCodePoints(63),
      ),
      v.description(
        'The unique name of the device you want to get the configuration of active deployments from.',
      ),
    ),
    DeviceFleetName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
        v.minCodePoints(1),
        v.maxCodePoints(63),
      ),
      v.description('The name of the fleet that the device belongs to.'),
    ),
  }),
  response: GetDeploymentsResultSchema,
})

export const postGetDeviceRegistrationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    DeviceName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
        v.minCodePoints(1),
        v.maxCodePoints(63),
      ),
      v.description('The unique name of the device you want to get the registration status from.'),
    ),
    DeviceFleetName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
        v.minCodePoints(1),
        v.maxCodePoints(63),
      ),
      v.description('The name of the fleet that the device belongs to.'),
    ),
  }),
  response: GetDeviceRegistrationResultSchema,
})

export const postSendHeartbeatHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    AgentMetrics: v.optional(
      v.pipe(
        v.array(EdgeMetricSchema),
        v.description(
          'For internal use. Returns a list of SageMaker Edge Manager agent operating metrics.',
        ),
      ),
    ),
    Models: v.optional(
      v.pipe(
        v.array(ModelSchema),
        v.description('Returns a list of models deployed on the the device.'),
      ),
    ),
    AgentVersion: v.pipe(
      v.pipe(v.string(), v.regex(/[a-zA-Z0-9\ \_\.]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description('Returns the version of the agent.'),
    ),
    DeviceName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
        v.minCodePoints(1),
        v.maxCodePoints(63),
      ),
      v.description('The unique name of the device.'),
    ),
    DeviceFleetName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
        v.minCodePoints(1),
        v.maxCodePoints(63),
      ),
      v.description('The name of the fleet that the device belongs to.'),
    ),
    DeploymentResult: v.optional(
      v.pipe(
        v.partial(
          v.object({
            DeploymentName: v.intersect([
              EntityNameSchema,
              v.pipe(v.any(), v.description('The name and unique ID of the deployment.')),
            ]),
            DeploymentStatus: v.intersect([
              EntityNameSchema,
              v.pipe(v.any(), v.description('Returns the bucket error code.')),
            ]),
            DeploymentStatusMessage: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('Returns the detailed error message.')),
            ]),
            DeploymentStartTime: v.intersect([
              TimestampSchema,
              v.pipe(
                v.any(),
                v.description('The timestamp of when the deployment was started on the agent.'),
              ),
            ]),
            DeploymentEndTime: v.intersect([
              TimestampSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The timestamp of when the deployment was ended, and the agent got the deployment results.',
                ),
              ),
            ]),
            DeploymentModels: v.intersect([
              DeploymentModelsSchema,
              v.pipe(v.any(), v.description('Returns a list of models deployed on the agent.')),
            ]),
          }),
        ),
        v.description(
          'Information about the result of a deployment on an edge device that is registered with SageMaker Edge Manager.',
        ),
      ),
    ),
  }),
})
