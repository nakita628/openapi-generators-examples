import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleCloudDatapipelinesV1SdkVersionSchema = type({
  'sdkSupportStatus?': type(
    "'UNKNOWN' | 'SUPPORTED' | 'STALE' | 'DEPRECATED' | 'UNSUPPORTED'",
  ).describe('The support status for this SDK version.'),
  'version?': type('string').describe('The version of the SDK used to run the job.'),
  'versionDisplayName?': type('string').describe(
    'A readable string describing the version of the SDK.',
  ),
}).describe('The version of the SDK used to run the job.')

export type GoogleCloudDatapipelinesV1SdkVersion =
  typeof GoogleCloudDatapipelinesV1SdkVersionSchema.infer

export const GoogleCloudDatapipelinesV1DataflowJobDetailsSchema = type({
  'currentWorkers?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The current number of workers used to run the jobs. Only set to a value if the job is still running.',
  ),
  'resourceInfo?': type({ '[string]': 'number' }).describe(
    'Cached version of all the metrics of interest for the job. This value gets stored here when the job is terminated. As long as the job is running, this field is populated from the Dataflow API.',
  ),
  'sdkVersion?': GoogleCloudDatapipelinesV1SdkVersionSchema.describe(
    'Output only. The SDK version used to run the job.',
  ),
}).describe(
  'Pipeline job details specific to the Dataflow API. This is encapsulated here to allow for more executors to store their specific details separately.',
)

export type GoogleCloudDatapipelinesV1DataflowJobDetails =
  typeof GoogleCloudDatapipelinesV1DataflowJobDetailsSchema.infer

export const GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironmentSchema = type({
  'additionalExperiments?': type('string[]').describe('Additional experiment flags for the job.'),
  'additionalUserLabels?': type({ '[string]': 'string' }).describe(
    'Additional user labels to be specified for the job. Keys and values must follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions). An object containing a list of key/value pairs. Example: `{ "name": "wrench", "mass": "1kg", "count": "3" }`.',
  ),
  'enableStreamingEngine?': type('boolean').describe(
    'Whether to enable Streaming Engine for the job.',
  ),
  'flexrsGoal?': type(
    "'FLEXRS_UNSPECIFIED' | 'FLEXRS_SPEED_OPTIMIZED' | 'FLEXRS_COST_OPTIMIZED'",
  ).describe('Set FlexRS goal for the job. https://cloud.google.com/dataflow/docs/guides/flexrs'),
  'ipConfiguration?': type(
    "'WORKER_IP_UNSPECIFIED' | 'WORKER_IP_PUBLIC' | 'WORKER_IP_PRIVATE'",
  ).describe('Configuration for VM IPs.'),
  'kmsKeyName?': type('string').describe(
    'Name for the Cloud KMS key for the job. Key format is: projects//locations//keyRings//cryptoKeys/',
  ),
  'machineType?': type('string').describe(
    'The machine type to use for the job. Defaults to the value from the template if not specified.',
  ),
  'maxWorkers?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000.',
  ),
  'network?': type('string').describe(
    'Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
  ),
  'numWorkers?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The initial number of Compute Engine instances for the job.',
  ),
  'serviceAccountEmail?': type('string').describe(
    'The email address of the service account to run the job as.',
  ),
  'subnetwork?': type('string').describe(
    'Subnetwork to which VMs will be assigned, if desired. You can specify a subnetwork using either a complete URL or an abbreviated path. Expected to be of the form "https://www.googleapis.com/compute/v1/projects/HOST_PROJECT_ID/regions/REGION/subnetworks/SUBNETWORK" or "regions/REGION/subnetworks/SUBNETWORK". If the subnetwork is located in a Shared VPC network, you must use the complete URL.',
  ),
  'tempLocation?': type('string').describe(
    'The Cloud Storage path to use for temporary files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
  ),
  'workerRegion?': type('string').describe(
    'The Compute Engine region (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1". Mutually exclusive with worker_zone. If neither worker_region nor worker_zone is specified, defaults to the control plane region.',
  ),
  'workerZone?': type('string').describe(
    'The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane region is chosen based on available capacity. If both `worker_zone` and `zone` are set, `worker_zone` takes precedence.',
  ),
  'zone?': type('string').describe(
    'The Compute Engine [availability zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones) for launching worker instances to run your pipeline. In the future, worker_zone will take precedence.',
  ),
}).describe('The environment values to be set at runtime for a Flex Template.')

export type GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironment =
  typeof GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironmentSchema.infer

export const GoogleRpcStatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type GoogleRpcStatus = typeof GoogleRpcStatusSchema.infer

export const GoogleCloudDatapipelinesV1JobSchema = type({
  'createTime?': type('string').describe('Output only. The time of job creation.'),
  'dataflowJobDetails?': GoogleCloudDatapipelinesV1DataflowJobDetailsSchema.describe(
    'All the details that are specific to a Dataflow job.',
  ),
  'endTime?': type('string').describe(
    'Output only. The time of job termination. This is absent if the job is still running.',
  ),
  'id?': type('string').describe('Output only. The internal ID for the job.'),
  'name?': type('string').describe('Required. The fully qualified resource name for the job.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'STATE_PENDING' | 'STATE_RUNNING' | 'STATE_DONE' | 'STATE_FAILED' | 'STATE_CANCELLED'",
  ).describe('The current state of the job.'),
  'status?': GoogleRpcStatusSchema.describe(
    'Status capturing any error code or message related to job creation or execution.',
  ),
}).describe(
  'Definition of the job information maintained by the pipeline. Fields in this entity are retrieved from the executor API (e.g. Dataflow API).',
)

export type GoogleCloudDatapipelinesV1Job = typeof GoogleCloudDatapipelinesV1JobSchema.infer

export const GoogleCloudDatapipelinesV1LaunchFlexTemplateParameterSchema = type({
  'containerSpecGcsPath?': type('string').describe(
    'Cloud Storage path to a file with a JSON-serialized ContainerSpec as content.',
  ),
  'environment?': GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironmentSchema.describe(
    'The runtime environment for the Flex Template job.',
  ),
  'jobName?': type('string').describe(
    'Required. The job name to use for the created job. For an update job request, the job name should be the same as the existing running job.',
  ),
  'launchOptions?': type({ '[string]': 'string' }).describe(
    'Launch options for this Flex Template job. This is a common set of options across languages and templates. This should not be used to pass job parameters.',
  ),
  'parameters?': type({ '[string]': 'string' }).describe(
    'The parameters for the Flex Template. Example: `{"num_workers":"5"}`',
  ),
  'transformNameMappings?': type({ '[string]': 'string' }).describe(
    'Use this to pass transform name mappings for streaming update jobs. Example: `{"oldTransformName":"newTransformName",...}`',
  ),
  'update?': type('boolean').describe(
    'Set this to true if you are sending a request to update a running streaming job. When set, the job name should be the same as the running job.',
  ),
}).describe('Launch Flex Template parameter.')

export type GoogleCloudDatapipelinesV1LaunchFlexTemplateParameter =
  typeof GoogleCloudDatapipelinesV1LaunchFlexTemplateParameterSchema.infer

export const GoogleCloudDatapipelinesV1LaunchFlexTemplateRequestSchema = type({
  'launchParameter?': GoogleCloudDatapipelinesV1LaunchFlexTemplateParameterSchema.describe(
    'Required. Parameter to launch a job from a Flex Template.',
  ),
  'location?': type('string').describe(
    'Required. The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) to which to direct the request. For example, `us-central1`, `us-west1`.',
  ),
  'projectId?': type('string').describe(
    'Required. The ID of the Cloud Platform project that the job belongs to.',
  ),
  'validateOnly?': type('boolean').describe(
    'If true, the request is validated but not actually executed. Defaults to false.',
  ),
}).describe('A request to launch a Dataflow job from a Flex Template.')

export type GoogleCloudDatapipelinesV1LaunchFlexTemplateRequest =
  typeof GoogleCloudDatapipelinesV1LaunchFlexTemplateRequestSchema.infer

export const GoogleCloudDatapipelinesV1RuntimeEnvironmentSchema = type({
  'additionalExperiments?': type('string[]').describe('Additional experiment flags for the job.'),
  'additionalUserLabels?': type({ '[string]': 'string' }).describe(
    'Additional user labels to be specified for the job. Keys and values should follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) page. An object containing a list of key/value pairs. Example: { "name": "wrench", "mass": "1kg", "count": "3" }.',
  ),
  'bypassTempDirValidation?': type('boolean').describe(
    "Whether to bypass the safety checks for the job's temporary directory. Use with caution.",
  ),
  'enableStreamingEngine?': type('boolean').describe(
    'Whether to enable Streaming Engine for the job.',
  ),
  'ipConfiguration?': type(
    "'WORKER_IP_UNSPECIFIED' | 'WORKER_IP_PUBLIC' | 'WORKER_IP_PRIVATE'",
  ).describe('Configuration for VM IPs.'),
  'kmsKeyName?': type('string').describe(
    'Name for the Cloud KMS key for the job. The key format is: projects//locations//keyRings//cryptoKeys/',
  ),
  'machineType?': type('string').describe(
    'The machine type to use for the job. Defaults to the value from the template if not specified.',
  ),
  'maxWorkers?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000.',
  ),
  'network?': type('string').describe(
    'Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
  ),
  'numWorkers?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The initial number of Compute Engine instances for the job.',
  ),
  'serviceAccountEmail?': type('string').describe(
    'The email address of the service account to run the job as.',
  ),
  'subnetwork?': type('string').describe(
    'Subnetwork to which VMs will be assigned, if desired. You can specify a subnetwork using either a complete URL or an abbreviated path. Expected to be of the form "https://www.googleapis.com/compute/v1/projects/HOST_PROJECT_ID/regions/REGION/subnetworks/SUBNETWORK" or "regions/REGION/subnetworks/SUBNETWORK". If the subnetwork is located in a Shared VPC network, you must use the complete URL.',
  ),
  'tempLocation?': type('string').describe(
    'The Cloud Storage path to use for temporary files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
  ),
  'workerRegion?': type('string').describe(
    'The Compute Engine region (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1". Mutually exclusive with worker_zone. If neither worker_region nor worker_zone is specified, default to the control plane\'s region.',
  ),
  'workerZone?': type('string').describe(
    'The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane\'s region is chosen based on available capacity. If both `worker_zone` and `zone` are set, `worker_zone` takes precedence.',
  ),
  'zone?': type('string').describe(
    'The Compute Engine [availability zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones) for launching worker instances to run your pipeline. In the future, worker_zone will take precedence.',
  ),
}).describe('The environment values to set at runtime.')

export type GoogleCloudDatapipelinesV1RuntimeEnvironment =
  typeof GoogleCloudDatapipelinesV1RuntimeEnvironmentSchema.infer

export const GoogleCloudDatapipelinesV1LaunchTemplateParametersSchema = type({
  'environment?': GoogleCloudDatapipelinesV1RuntimeEnvironmentSchema.describe(
    'The runtime environment for the job.',
  ),
  'jobName?': type('string').describe('Required. The job name to use for the created job.'),
  'parameters?': type({ '[string]': 'string' }).describe(
    'The runtime parameters to pass to the job.',
  ),
  'transformNameMapping?': type({ '[string]': 'string' }).describe(
    'Map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job. Only applicable when updating a pipeline.',
  ),
  'update?': type('boolean').describe(
    'If set, replace the existing pipeline with the name specified by jobName with this pipeline, preserving state.',
  ),
}).describe('Parameters to provide to the template being launched.')

export type GoogleCloudDatapipelinesV1LaunchTemplateParameters =
  typeof GoogleCloudDatapipelinesV1LaunchTemplateParametersSchema.infer

export const GoogleCloudDatapipelinesV1LaunchTemplateRequestSchema = type({
  'gcsPath?': type('string').describe(
    "A Cloud Storage path to the template from which to create the job. Must be a valid Cloud Storage URL, beginning with 'gs://'.",
  ),
  'launchParameters?': GoogleCloudDatapipelinesV1LaunchTemplateParametersSchema.describe(
    'The parameters of the template to launch. This should be part of the body of the POST request.',
  ),
  'location?': type('string').describe(
    'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) to which to direct the request.',
  ),
  'projectId?': type('string').describe(
    'Required. The ID of the Cloud Platform project that the job belongs to.',
  ),
  'validateOnly?': type('boolean').describe(
    'If true, the request is validated but not actually executed. Defaults to false.',
  ),
}).describe('A request to launch a template.')

export type GoogleCloudDatapipelinesV1LaunchTemplateRequest =
  typeof GoogleCloudDatapipelinesV1LaunchTemplateRequestSchema.infer

export const GoogleCloudDatapipelinesV1ListJobsResponseSchema = type({
  'jobs?': type(GoogleCloudDatapipelinesV1JobSchema)
    .array()
    .describe(
      'Results that were accessible to the caller. Results are always in descending order of job creation date.',
    ),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Response message for ListJobs')

export type GoogleCloudDatapipelinesV1ListJobsResponse =
  typeof GoogleCloudDatapipelinesV1ListJobsResponseSchema.infer

export const GoogleCloudDatapipelinesV1ScheduleSpecSchema = type({
  'nextJobTime?': type('string').describe(
    'Output only. When the next Scheduler job is going to run.',
  ),
  'schedule?': type('string').describe(
    'Unix-cron format of the schedule. This information is retrieved from the linked Cloud Scheduler.',
  ),
  'timeZone?': type('string').describe(
    'Timezone ID. This matches the timezone IDs used by the Cloud Scheduler API. If empty, UTC time is assumed.',
  ),
}).describe('Details of the schedule the pipeline runs on.')

export type GoogleCloudDatapipelinesV1ScheduleSpec =
  typeof GoogleCloudDatapipelinesV1ScheduleSpecSchema.infer

export const GoogleCloudDatapipelinesV1WorkloadSchema = type({
  'dataflowFlexTemplateRequest?':
    GoogleCloudDatapipelinesV1LaunchFlexTemplateRequestSchema.describe(
      'Template information and additional parameters needed to launch a Dataflow job using the flex launch API.',
    ),
  'dataflowLaunchTemplateRequest?': GoogleCloudDatapipelinesV1LaunchTemplateRequestSchema.describe(
    'Template information and additional parameters needed to launch a Dataflow job using the standard launch API.',
  ),
}).describe('Workload details for creating the pipeline jobs.')

export type GoogleCloudDatapipelinesV1Workload =
  typeof GoogleCloudDatapipelinesV1WorkloadSchema.infer

export const GoogleCloudDatapipelinesV1PipelineSchema = type({
  'createTime?': type('string').describe(
    'Output only. Immutable. The timestamp when the pipeline was initially created. Set by the Data Pipelines service.',
  ),
  'displayName?': type('string').describe(
    'Required. The display name of the pipeline. It can contain only letters ([A-Za-z]), numbers ([0-9]), hyphens (-), and underscores (_).',
  ),
  'jobCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Number of jobs.',
  ),
  'lastUpdateTime?': type('string').describe(
    'Output only. Immutable. The timestamp when the pipeline was last modified. Set by the Data Pipelines service.',
  ),
  'name?': type('string').describe(
    "The pipeline name. For example: `projects/PROJECT_ID/locations/LOCATION_ID/pipelines/PIPELINE_ID`. * `PROJECT_ID` can contain letters ([A-Za-z]), numbers ([0-9]), hyphens (-), colons (:), and periods (.). For more information, see [Identifying projects](https://cloud.google.com/resource-manager/docs/creating-managing-projects#identifying_projects). * `LOCATION_ID` is the canonical ID for the pipeline's location. The list of available locations can be obtained by calling `google.cloud.location.Locations.ListLocations`. Note that the Data Pipelines service is not available in all regions. It depends on Cloud Scheduler, an App Engine application, so it's only available in [App Engine regions](https://cloud.google.com/about/locations#region). * `PIPELINE_ID` is the ID of the pipeline. Must be unique for the selected project and location.",
  ),
  'pipelineSources?': type({ '[string]': 'string' }).describe(
    'Immutable. The sources of the pipeline (for example, Dataplex). The keys and values are set by the corresponding sources during pipeline creation.',
  ),
  'scheduleInfo?': GoogleCloudDatapipelinesV1ScheduleSpecSchema.describe(
    'Internal scheduling information for a pipeline. If this information is provided, periodic jobs will be created per the schedule. If not, users are responsible for creating jobs externally.',
  ),
  'schedulerServiceAccountEmail?': type('string').describe(
    'Optional. A service account email to be used with the Cloud Scheduler job. If not specified, the default compute engine service account will be used.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'STATE_RESUMING' | 'STATE_ACTIVE' | 'STATE_STOPPING' | 'STATE_ARCHIVED' | 'STATE_PAUSED'",
  ).describe(
    "Required. The state of the pipeline. When the pipeline is created, the state is set to 'PIPELINE_STATE_ACTIVE' by default. State changes can be requested by setting the state to stopping, paused, or resuming. State cannot be changed through UpdatePipeline requests.",
  ),
  'type?': type(
    "'PIPELINE_TYPE_UNSPECIFIED' | 'PIPELINE_TYPE_BATCH' | 'PIPELINE_TYPE_STREAMING'",
  ).describe(
    'Required. The type of the pipeline. This field affects the scheduling of the pipeline and the type of metrics to show for the pipeline.',
  ),
  'workload?': GoogleCloudDatapipelinesV1WorkloadSchema.describe(
    'Workload information for creating new jobs.',
  ),
}).describe(
  'The main pipeline entity and all the necessary metadata for launching and managing linked jobs.',
)

export type GoogleCloudDatapipelinesV1Pipeline =
  typeof GoogleCloudDatapipelinesV1PipelineSchema.infer

export const GoogleCloudDatapipelinesV1ListPipelinesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'pipelines?': type(GoogleCloudDatapipelinesV1PipelineSchema)
    .array()
    .describe(
      'Results that matched the filter criteria and were accessible to the caller. Results are always in descending order of pipeline creation date.',
    ),
}).describe('Response message for ListPipelines.')

export type GoogleCloudDatapipelinesV1ListPipelinesResponse =
  typeof GoogleCloudDatapipelinesV1ListPipelinesResponseSchema.infer

export const GoogleCloudDatapipelinesV1RunPipelineRequestSchema = type({}).describe(
  'Request message for RunPipeline',
)

export type GoogleCloudDatapipelinesV1RunPipelineRequest =
  typeof GoogleCloudDatapipelinesV1RunPipelineRequestSchema.infer

export const GoogleCloudDatapipelinesV1RunPipelineResponseSchema = type({
  'job?': GoogleCloudDatapipelinesV1JobSchema.describe(
    'Job that was created as part of RunPipeline operation.',
  ),
}).describe('Response message for RunPipeline')

export type GoogleCloudDatapipelinesV1RunPipelineResponse =
  typeof GoogleCloudDatapipelinesV1RunPipelineResponseSchema.infer

export const GoogleCloudDatapipelinesV1StopPipelineRequestSchema = type({}).describe(
  'Request message for StopPipeline.',
)

export type GoogleCloudDatapipelinesV1StopPipelineRequest =
  typeof GoogleCloudDatapipelinesV1StopPipelineRequestSchema.infer

export const GoogleProtobufEmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDatapipelinesV1PipelineSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDatapipelinesV1PipelineSchema['~standard'] },
  response: { '~standard': GoogleCloudDatapipelinesV1PipelineSchema['~standard'] },
})

export const postV1NameRunHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDatapipelinesV1RunPipelineRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudDatapipelinesV1RunPipelineResponseSchema['~standard'] },
})

export const postV1NameStopHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDatapipelinesV1StopPipelineRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudDatapipelinesV1PipelineSchema['~standard'] },
})

export const getV1ParentJobsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDatapipelinesV1ListJobsResponseSchema['~standard'] },
})

export const getV1ParentPipelinesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDatapipelinesV1ListPipelinesResponseSchema['~standard'] },
})

export const postV1ParentPipelinesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDatapipelinesV1PipelineSchema['~standard'] },
  response: { '~standard': GoogleCloudDatapipelinesV1PipelineSchema['~standard'] },
})
