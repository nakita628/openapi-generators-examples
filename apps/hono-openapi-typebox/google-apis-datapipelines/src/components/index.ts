import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const GoogleCloudDatapipelinesV1SdkVersionSchema = Type.Object(
  {
    sdkSupportStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('SUPPORTED'),
          Type.Literal('STALE'),
          Type.Literal('DEPRECATED'),
          Type.Literal('UNSUPPORTED'),
        ],
        { description: 'The support status for this SDK version.' },
      ),
    ),
    version: Type.Optional(
      Type.String({ description: 'The version of the SDK used to run the job.' }),
    ),
    versionDisplayName: Type.Optional(
      Type.String({ description: 'A readable string describing the version of the SDK.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatapipelinesV1SdkVersion',
    description: 'The version of the SDK used to run the job.',
  },
)

export type GoogleCloudDatapipelinesV1SdkVersion = Static<
  typeof GoogleCloudDatapipelinesV1SdkVersionSchema
>

export const GoogleCloudDatapipelinesV1DataflowJobDetailsSchema = Type.Object(
  {
    currentWorkers: Type.Optional(
      Type.Integer({
        description:
          'Output only. The current number of workers used to run the jobs. Only set to a value if the job is still running.',
        readOnly: true,
      }),
    ),
    resourceInfo: Type.Optional(
      Type.Record(Type.String(), Type.Number(), {
        description:
          'Cached version of all the metrics of interest for the job. This value gets stored here when the job is terminated. As long as the job is running, this field is populated from the Dataflow API.',
      }),
    ),
    sdkVersion: Type.Optional(GoogleCloudDatapipelinesV1SdkVersionSchema),
  },
  {
    ref: 'GoogleCloudDatapipelinesV1DataflowJobDetails',
    description:
      'Pipeline job details specific to the Dataflow API. This is encapsulated here to allow for more executors to store their specific details separately.',
  },
)

export type GoogleCloudDatapipelinesV1DataflowJobDetails = Static<
  typeof GoogleCloudDatapipelinesV1DataflowJobDetailsSchema
>

export const GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironmentSchema = Type.Object(
  {
    additionalExperiments: Type.Optional(
      Type.Array(Type.String(), { description: 'Additional experiment flags for the job.' }),
    ),
    additionalUserLabels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional user labels to be specified for the job. Keys and values must follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions). An object containing a list of key/value pairs. Example: `{ "name": "wrench", "mass": "1kg", "count": "3" }`.',
      }),
    ),
    enableStreamingEngine: Type.Optional(
      Type.Boolean({ description: 'Whether to enable Streaming Engine for the job.' }),
    ),
    flexrsGoal: Type.Optional(
      Type.Union(
        [
          Type.Literal('FLEXRS_UNSPECIFIED'),
          Type.Literal('FLEXRS_SPEED_OPTIMIZED'),
          Type.Literal('FLEXRS_COST_OPTIMIZED'),
        ],
        {
          description:
            'Set FlexRS goal for the job. https://cloud.google.com/dataflow/docs/guides/flexrs',
        },
      ),
    ),
    ipConfiguration: Type.Optional(
      Type.Union(
        [
          Type.Literal('WORKER_IP_UNSPECIFIED'),
          Type.Literal('WORKER_IP_PUBLIC'),
          Type.Literal('WORKER_IP_PRIVATE'),
        ],
        { description: 'Configuration for VM IPs.' },
      ),
    ),
    kmsKeyName: Type.Optional(
      Type.String({
        description:
          'Name for the Cloud KMS key for the job. Key format is: projects//locations//keyRings//cryptoKeys/',
      }),
    ),
    machineType: Type.Optional(
      Type.String({
        description:
          'The machine type to use for the job. Defaults to the value from the template if not specified.',
      }),
    ),
    maxWorkers: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000.',
      }),
    ),
    network: Type.Optional(
      Type.String({
        description:
          'Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
      }),
    ),
    numWorkers: Type.Optional(
      Type.Integer({ description: 'The initial number of Compute Engine instances for the job.' }),
    ),
    serviceAccountEmail: Type.Optional(
      Type.String({ description: 'The email address of the service account to run the job as.' }),
    ),
    subnetwork: Type.Optional(
      Type.String({
        description:
          'Subnetwork to which VMs will be assigned, if desired. You can specify a subnetwork using either a complete URL or an abbreviated path. Expected to be of the form "https://www.googleapis.com/compute/v1/projects/HOST_PROJECT_ID/regions/REGION/subnetworks/SUBNETWORK" or "regions/REGION/subnetworks/SUBNETWORK". If the subnetwork is located in a Shared VPC network, you must use the complete URL.',
      }),
    ),
    tempLocation: Type.Optional(
      Type.String({
        description:
          'The Cloud Storage path to use for temporary files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
      }),
    ),
    workerRegion: Type.Optional(
      Type.String({
        description:
          'The Compute Engine region (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1". Mutually exclusive with worker_zone. If neither worker_region nor worker_zone is specified, defaults to the control plane region.',
      }),
    ),
    workerZone: Type.Optional(
      Type.String({
        description:
          'The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane region is chosen based on available capacity. If both `worker_zone` and `zone` are set, `worker_zone` takes precedence.',
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'The Compute Engine [availability zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones) for launching worker instances to run your pipeline. In the future, worker_zone will take precedence.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironment',
    description: 'The environment values to be set at runtime for a Flex Template.',
  },
)

export type GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironment = Static<
  typeof GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironmentSchema
>

export const GoogleRpcStatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'GoogleRpcStatus',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type GoogleRpcStatus = Static<typeof GoogleRpcStatusSchema>

export const GoogleCloudDatapipelinesV1JobSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The time of job creation.', readOnly: true }),
    ),
    dataflowJobDetails: Type.Optional(GoogleCloudDatapipelinesV1DataflowJobDetailsSchema),
    endTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time of job termination. This is absent if the job is still running.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Output only. The internal ID for the job.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Required. The fully qualified resource name for the job.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('STATE_PENDING'),
          Type.Literal('STATE_RUNNING'),
          Type.Literal('STATE_DONE'),
          Type.Literal('STATE_FAILED'),
          Type.Literal('STATE_CANCELLED'),
        ],
        { description: 'The current state of the job.' },
      ),
    ),
    status: Type.Optional(GoogleRpcStatusSchema),
  },
  {
    ref: 'GoogleCloudDatapipelinesV1Job',
    description:
      'Definition of the job information maintained by the pipeline. Fields in this entity are retrieved from the executor API (e.g. Dataflow API).',
  },
)

export type GoogleCloudDatapipelinesV1Job = Static<typeof GoogleCloudDatapipelinesV1JobSchema>

export const GoogleCloudDatapipelinesV1LaunchFlexTemplateParameterSchema = Type.Object(
  {
    containerSpecGcsPath: Type.Optional(
      Type.String({
        description:
          'Cloud Storage path to a file with a JSON-serialized ContainerSpec as content.',
      }),
    ),
    environment: Type.Optional(GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironmentSchema),
    jobName: Type.Optional(
      Type.String({
        description:
          'Required. The job name to use for the created job. For an update job request, the job name should be the same as the existing running job.',
      }),
    ),
    launchOptions: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Launch options for this Flex Template job. This is a common set of options across languages and templates. This should not be used to pass job parameters.',
      }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The parameters for the Flex Template. Example: `{"num_workers":"5"}`',
      }),
    ),
    transformNameMappings: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Use this to pass transform name mappings for streaming update jobs. Example: `{"oldTransformName":"newTransformName",...}`',
      }),
    ),
    update: Type.Optional(
      Type.Boolean({
        description:
          'Set this to true if you are sending a request to update a running streaming job. When set, the job name should be the same as the running job.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatapipelinesV1LaunchFlexTemplateParameter',
    description: 'Launch Flex Template parameter.',
  },
)

export type GoogleCloudDatapipelinesV1LaunchFlexTemplateParameter = Static<
  typeof GoogleCloudDatapipelinesV1LaunchFlexTemplateParameterSchema
>

export const GoogleCloudDatapipelinesV1LaunchFlexTemplateRequestSchema = Type.Object(
  {
    launchParameter: Type.Optional(GoogleCloudDatapipelinesV1LaunchFlexTemplateParameterSchema),
    location: Type.Optional(
      Type.String({
        description:
          'Required. The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) to which to direct the request. For example, `us-central1`, `us-west1`.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description: 'Required. The ID of the Cloud Platform project that the job belongs to.',
      }),
    ),
    validateOnly: Type.Optional(
      Type.Boolean({
        description:
          'If true, the request is validated but not actually executed. Defaults to false.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatapipelinesV1LaunchFlexTemplateRequest',
    description: 'A request to launch a Dataflow job from a Flex Template.',
  },
)

export type GoogleCloudDatapipelinesV1LaunchFlexTemplateRequest = Static<
  typeof GoogleCloudDatapipelinesV1LaunchFlexTemplateRequestSchema
>

export const GoogleCloudDatapipelinesV1RuntimeEnvironmentSchema = Type.Object(
  {
    additionalExperiments: Type.Optional(
      Type.Array(Type.String(), { description: 'Additional experiment flags for the job.' }),
    ),
    additionalUserLabels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional user labels to be specified for the job. Keys and values should follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) page. An object containing a list of key/value pairs. Example: { "name": "wrench", "mass": "1kg", "count": "3" }.',
      }),
    ),
    bypassTempDirValidation: Type.Optional(
      Type.Boolean({
        description:
          "Whether to bypass the safety checks for the job's temporary directory. Use with caution.",
      }),
    ),
    enableStreamingEngine: Type.Optional(
      Type.Boolean({ description: 'Whether to enable Streaming Engine for the job.' }),
    ),
    ipConfiguration: Type.Optional(
      Type.Union(
        [
          Type.Literal('WORKER_IP_UNSPECIFIED'),
          Type.Literal('WORKER_IP_PUBLIC'),
          Type.Literal('WORKER_IP_PRIVATE'),
        ],
        { description: 'Configuration for VM IPs.' },
      ),
    ),
    kmsKeyName: Type.Optional(
      Type.String({
        description:
          'Name for the Cloud KMS key for the job. The key format is: projects//locations//keyRings//cryptoKeys/',
      }),
    ),
    machineType: Type.Optional(
      Type.String({
        description:
          'The machine type to use for the job. Defaults to the value from the template if not specified.',
      }),
    ),
    maxWorkers: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000.',
      }),
    ),
    network: Type.Optional(
      Type.String({
        description:
          'Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
      }),
    ),
    numWorkers: Type.Optional(
      Type.Integer({ description: 'The initial number of Compute Engine instances for the job.' }),
    ),
    serviceAccountEmail: Type.Optional(
      Type.String({ description: 'The email address of the service account to run the job as.' }),
    ),
    subnetwork: Type.Optional(
      Type.String({
        description:
          'Subnetwork to which VMs will be assigned, if desired. You can specify a subnetwork using either a complete URL or an abbreviated path. Expected to be of the form "https://www.googleapis.com/compute/v1/projects/HOST_PROJECT_ID/regions/REGION/subnetworks/SUBNETWORK" or "regions/REGION/subnetworks/SUBNETWORK". If the subnetwork is located in a Shared VPC network, you must use the complete URL.',
      }),
    ),
    tempLocation: Type.Optional(
      Type.String({
        description:
          'The Cloud Storage path to use for temporary files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
      }),
    ),
    workerRegion: Type.Optional(
      Type.String({
        description:
          'The Compute Engine region (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1". Mutually exclusive with worker_zone. If neither worker_region nor worker_zone is specified, default to the control plane\'s region.',
      }),
    ),
    workerZone: Type.Optional(
      Type.String({
        description:
          'The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane\'s region is chosen based on available capacity. If both `worker_zone` and `zone` are set, `worker_zone` takes precedence.',
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'The Compute Engine [availability zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones) for launching worker instances to run your pipeline. In the future, worker_zone will take precedence.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatapipelinesV1RuntimeEnvironment',
    description: 'The environment values to set at runtime.',
  },
)

export type GoogleCloudDatapipelinesV1RuntimeEnvironment = Static<
  typeof GoogleCloudDatapipelinesV1RuntimeEnvironmentSchema
>

export const GoogleCloudDatapipelinesV1LaunchTemplateParametersSchema = Type.Object(
  {
    environment: Type.Optional(GoogleCloudDatapipelinesV1RuntimeEnvironmentSchema),
    jobName: Type.Optional(
      Type.String({ description: 'Required. The job name to use for the created job.' }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The runtime parameters to pass to the job.',
      }),
    ),
    transformNameMapping: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job. Only applicable when updating a pipeline.',
      }),
    ),
    update: Type.Optional(
      Type.Boolean({
        description:
          'If set, replace the existing pipeline with the name specified by jobName with this pipeline, preserving state.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatapipelinesV1LaunchTemplateParameters',
    description: 'Parameters to provide to the template being launched.',
  },
)

export type GoogleCloudDatapipelinesV1LaunchTemplateParameters = Static<
  typeof GoogleCloudDatapipelinesV1LaunchTemplateParametersSchema
>

export const GoogleCloudDatapipelinesV1LaunchTemplateRequestSchema = Type.Object(
  {
    gcsPath: Type.Optional(
      Type.String({
        description:
          "A Cloud Storage path to the template from which to create the job. Must be a valid Cloud Storage URL, beginning with 'gs://'.",
      }),
    ),
    launchParameters: Type.Optional(GoogleCloudDatapipelinesV1LaunchTemplateParametersSchema),
    location: Type.Optional(
      Type.String({
        description:
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) to which to direct the request.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description: 'Required. The ID of the Cloud Platform project that the job belongs to.',
      }),
    ),
    validateOnly: Type.Optional(
      Type.Boolean({
        description:
          'If true, the request is validated but not actually executed. Defaults to false.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatapipelinesV1LaunchTemplateRequest',
    description: 'A request to launch a template.',
  },
)

export type GoogleCloudDatapipelinesV1LaunchTemplateRequest = Static<
  typeof GoogleCloudDatapipelinesV1LaunchTemplateRequestSchema
>

export const GoogleCloudDatapipelinesV1ListJobsResponseSchema = Type.Object(
  {
    jobs: Type.Optional(
      Type.Array(GoogleCloudDatapipelinesV1JobSchema, {
        description:
          'Results that were accessible to the caller. Results are always in descending order of job creation date.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatapipelinesV1ListJobsResponse',
    description: 'Response message for ListJobs',
  },
)

export type GoogleCloudDatapipelinesV1ListJobsResponse = Static<
  typeof GoogleCloudDatapipelinesV1ListJobsResponseSchema
>

export const GoogleCloudDatapipelinesV1ScheduleSpecSchema = Type.Object(
  {
    nextJobTime: Type.Optional(
      Type.String({
        description: 'Output only. When the next Scheduler job is going to run.',
        readOnly: true,
      }),
    ),
    schedule: Type.Optional(
      Type.String({
        description:
          'Unix-cron format of the schedule. This information is retrieved from the linked Cloud Scheduler.',
      }),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          'Timezone ID. This matches the timezone IDs used by the Cloud Scheduler API. If empty, UTC time is assumed.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatapipelinesV1ScheduleSpec',
    description: 'Details of the schedule the pipeline runs on.',
  },
)

export type GoogleCloudDatapipelinesV1ScheduleSpec = Static<
  typeof GoogleCloudDatapipelinesV1ScheduleSpecSchema
>

export const GoogleCloudDatapipelinesV1WorkloadSchema = Type.Object(
  {
    dataflowFlexTemplateRequest: Type.Optional(
      GoogleCloudDatapipelinesV1LaunchFlexTemplateRequestSchema,
    ),
    dataflowLaunchTemplateRequest: Type.Optional(
      GoogleCloudDatapipelinesV1LaunchTemplateRequestSchema,
    ),
  },
  {
    ref: 'GoogleCloudDatapipelinesV1Workload',
    description: 'Workload details for creating the pipeline jobs.',
  },
)

export type GoogleCloudDatapipelinesV1Workload = Static<
  typeof GoogleCloudDatapipelinesV1WorkloadSchema
>

export const GoogleCloudDatapipelinesV1PipelineSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. The timestamp when the pipeline was initially created. Set by the Data Pipelines service.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The display name of the pipeline. It can contain only letters ([A-Za-z]), numbers ([0-9]), hyphens (-), and underscores (_).',
      }),
    ),
    jobCount: Type.Optional(
      Type.Integer({ description: 'Output only. Number of jobs.', readOnly: true }),
    ),
    lastUpdateTime: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. The timestamp when the pipeline was last modified. Set by the Data Pipelines service.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "The pipeline name. For example: `projects/PROJECT_ID/locations/LOCATION_ID/pipelines/PIPELINE_ID`. * `PROJECT_ID` can contain letters ([A-Za-z]), numbers ([0-9]), hyphens (-), colons (:), and periods (.). For more information, see [Identifying projects](https://cloud.google.com/resource-manager/docs/creating-managing-projects#identifying_projects). * `LOCATION_ID` is the canonical ID for the pipeline's location. The list of available locations can be obtained by calling `google.cloud.location.Locations.ListLocations`. Note that the Data Pipelines service is not available in all regions. It depends on Cloud Scheduler, an App Engine application, so it's only available in [App Engine regions](https://cloud.google.com/about/locations#region). * `PIPELINE_ID` is the ID of the pipeline. Must be unique for the selected project and location.",
      }),
    ),
    pipelineSources: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Immutable. The sources of the pipeline (for example, Dataplex). The keys and values are set by the corresponding sources during pipeline creation.',
      }),
    ),
    scheduleInfo: Type.Optional(GoogleCloudDatapipelinesV1ScheduleSpecSchema),
    schedulerServiceAccountEmail: Type.Optional(
      Type.String({
        description:
          'Optional. A service account email to be used with the Cloud Scheduler job. If not specified, the default compute engine service account will be used.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('STATE_RESUMING'),
          Type.Literal('STATE_ACTIVE'),
          Type.Literal('STATE_STOPPING'),
          Type.Literal('STATE_ARCHIVED'),
          Type.Literal('STATE_PAUSED'),
        ],
        {
          description:
            "Required. The state of the pipeline. When the pipeline is created, the state is set to 'PIPELINE_STATE_ACTIVE' by default. State changes can be requested by setting the state to stopping, paused, or resuming. State cannot be changed through UpdatePipeline requests.",
        },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('PIPELINE_TYPE_UNSPECIFIED'),
          Type.Literal('PIPELINE_TYPE_BATCH'),
          Type.Literal('PIPELINE_TYPE_STREAMING'),
        ],
        {
          description:
            'Required. The type of the pipeline. This field affects the scheduling of the pipeline and the type of metrics to show for the pipeline.',
        },
      ),
    ),
    workload: Type.Optional(GoogleCloudDatapipelinesV1WorkloadSchema),
  },
  {
    ref: 'GoogleCloudDatapipelinesV1Pipeline',
    description:
      'The main pipeline entity and all the necessary metadata for launching and managing linked jobs.',
  },
)

export type GoogleCloudDatapipelinesV1Pipeline = Static<
  typeof GoogleCloudDatapipelinesV1PipelineSchema
>

export const GoogleCloudDatapipelinesV1ListPipelinesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    pipelines: Type.Optional(
      Type.Array(GoogleCloudDatapipelinesV1PipelineSchema, {
        description:
          'Results that matched the filter criteria and were accessible to the caller. Results are always in descending order of pipeline creation date.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatapipelinesV1ListPipelinesResponse',
    description: 'Response message for ListPipelines.',
  },
)

export type GoogleCloudDatapipelinesV1ListPipelinesResponse = Static<
  typeof GoogleCloudDatapipelinesV1ListPipelinesResponseSchema
>

export const GoogleCloudDatapipelinesV1RunPipelineRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDatapipelinesV1RunPipelineRequest',
    description: 'Request message for RunPipeline',
  },
)

export type GoogleCloudDatapipelinesV1RunPipelineRequest = Static<
  typeof GoogleCloudDatapipelinesV1RunPipelineRequestSchema
>

export const GoogleCloudDatapipelinesV1RunPipelineResponseSchema = Type.Object(
  { job: Type.Optional(GoogleCloudDatapipelinesV1JobSchema) },
  {
    ref: 'GoogleCloudDatapipelinesV1RunPipelineResponse',
    description: 'Response message for RunPipeline',
  },
)

export type GoogleCloudDatapipelinesV1RunPipelineResponse = Static<
  typeof GoogleCloudDatapipelinesV1RunPipelineResponseSchema
>

export const GoogleCloudDatapipelinesV1StopPipelineRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDatapipelinesV1StopPipelineRequest',
    description: 'Request message for StopPipeline.',
  },
)

export type GoogleCloudDatapipelinesV1StopPipelineRequest = Static<
  typeof GoogleCloudDatapipelinesV1StopPipelineRequestSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
