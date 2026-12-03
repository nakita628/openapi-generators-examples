import { t } from 'elysia'

export const GoogleCloudDatapipelinesV1SdkVersionSchema = t.Object(
  {
    sdkSupportStatus: t.Optional(
      t.UnionEnum(['UNKNOWN', 'SUPPORTED', 'STALE', 'DEPRECATED', 'UNSUPPORTED'], {
        description: 'The support status for this SDK version.',
        default: undefined,
      }),
    ),
    version: t.Optional(t.String({ description: 'The version of the SDK used to run the job.' })),
    versionDisplayName: t.Optional(
      t.String({ description: 'A readable string describing the version of the SDK.' }),
    ),
  },
  { description: 'The version of the SDK used to run the job.' },
)

export const GoogleCloudDatapipelinesV1DataflowJobDetailsSchema = t.Object(
  {
    currentWorkers: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. The current number of workers used to run the jobs. Only set to a value if the job is still running.',
        readOnly: true,
      }),
    ),
    resourceInfo: t.Optional(
      t.Record(t.String(), t.Number({ format: 'double' }), {
        description:
          'Cached version of all the metrics of interest for the job. This value gets stored here when the job is terminated. As long as the job is running, this field is populated from the Dataflow API.',
      }),
    ),
    sdkVersion: t.ReadonlyOptional(GoogleCloudDatapipelinesV1SdkVersionSchema),
  },
  {
    description:
      'Pipeline job details specific to the Dataflow API. This is encapsulated here to allow for more executors to store their specific details separately.',
  },
)

export const GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironmentSchema = t.Object(
  {
    additionalExperiments: t.Optional(
      t.Array(t.String(), { description: 'Additional experiment flags for the job.' }),
    ),
    additionalUserLabels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Additional user labels to be specified for the job. Keys and values must follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions). An object containing a list of key/value pairs. Example: `{ "name": "wrench", "mass": "1kg", "count": "3" }`.',
      }),
    ),
    enableStreamingEngine: t.Optional(
      t.Boolean({ description: 'Whether to enable Streaming Engine for the job.' }),
    ),
    flexrsGoal: t.Optional(
      t.UnionEnum(['FLEXRS_UNSPECIFIED', 'FLEXRS_SPEED_OPTIMIZED', 'FLEXRS_COST_OPTIMIZED'], {
        description:
          'Set FlexRS goal for the job. https://cloud.google.com/dataflow/docs/guides/flexrs',
        default: undefined,
      }),
    ),
    ipConfiguration: t.Optional(
      t.UnionEnum(['WORKER_IP_UNSPECIFIED', 'WORKER_IP_PUBLIC', 'WORKER_IP_PRIVATE'], {
        description: 'Configuration for VM IPs.',
        default: undefined,
      }),
    ),
    kmsKeyName: t.Optional(
      t.String({
        description:
          'Name for the Cloud KMS key for the job. Key format is: projects//locations//keyRings//cryptoKeys/',
      }),
    ),
    machineType: t.Optional(
      t.String({
        description:
          'The machine type to use for the job. Defaults to the value from the template if not specified.',
      }),
    ),
    maxWorkers: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000.',
      }),
    ),
    network: t.Optional(
      t.String({
        description:
          'Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
      }),
    ),
    numWorkers: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The initial number of Compute Engine instances for the job.',
      }),
    ),
    serviceAccountEmail: t.Optional(
      t.String({ description: 'The email address of the service account to run the job as.' }),
    ),
    subnetwork: t.Optional(
      t.String({
        description:
          'Subnetwork to which VMs will be assigned, if desired. You can specify a subnetwork using either a complete URL or an abbreviated path. Expected to be of the form "https://www.googleapis.com/compute/v1/projects/HOST_PROJECT_ID/regions/REGION/subnetworks/SUBNETWORK" or "regions/REGION/subnetworks/SUBNETWORK". If the subnetwork is located in a Shared VPC network, you must use the complete URL.',
      }),
    ),
    tempLocation: t.Optional(
      t.String({
        description:
          'The Cloud Storage path to use for temporary files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
      }),
    ),
    workerRegion: t.Optional(
      t.String({
        description:
          'The Compute Engine region (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1". Mutually exclusive with worker_zone. If neither worker_region nor worker_zone is specified, defaults to the control plane region.',
      }),
    ),
    workerZone: t.Optional(
      t.String({
        description:
          'The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane region is chosen based on available capacity. If both `worker_zone` and `zone` are set, `worker_zone` takes precedence.',
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'The Compute Engine [availability zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones) for launching worker instances to run your pipeline. In the future, worker_zone will take precedence.',
      }),
    ),
  },
  { description: 'The environment values to be set at runtime for a Flex Template.' },
)

export const GoogleRpcStatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const GoogleCloudDatapipelinesV1JobSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time of job creation.', readOnly: true }),
    ),
    dataflowJobDetails: t.Optional(GoogleCloudDatapipelinesV1DataflowJobDetailsSchema),
    endTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time of job termination. This is absent if the job is still running.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ description: 'Output only. The internal ID for the job.', readOnly: true }),
    ),
    name: t.Optional(
      t.String({ description: 'Required. The fully qualified resource name for the job.' }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'STATE_PENDING',
          'STATE_RUNNING',
          'STATE_DONE',
          'STATE_FAILED',
          'STATE_CANCELLED',
        ],
        { description: 'The current state of the job.', default: undefined },
      ),
    ),
    status: t.Optional(GoogleRpcStatusSchema),
  },
  {
    description:
      'Definition of the job information maintained by the pipeline. Fields in this entity are retrieved from the executor API (e.g. Dataflow API).',
  },
)

export const GoogleCloudDatapipelinesV1LaunchFlexTemplateParameterSchema = t.Object(
  {
    containerSpecGcsPath: t.Optional(
      t.String({
        description:
          'Cloud Storage path to a file with a JSON-serialized ContainerSpec as content.',
      }),
    ),
    environment: t.Optional(GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironmentSchema),
    jobName: t.Optional(
      t.String({
        description:
          'Required. The job name to use for the created job. For an update job request, the job name should be the same as the existing running job.',
      }),
    ),
    launchOptions: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Launch options for this Flex Template job. This is a common set of options across languages and templates. This should not be used to pass job parameters.',
      }),
    ),
    parameters: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'The parameters for the Flex Template. Example: `{"num_workers":"5"}`',
      }),
    ),
    transformNameMappings: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Use this to pass transform name mappings for streaming update jobs. Example: `{"oldTransformName":"newTransformName",...}`',
      }),
    ),
    update: t.Optional(
      t.Boolean({
        description:
          'Set this to true if you are sending a request to update a running streaming job. When set, the job name should be the same as the running job.',
      }),
    ),
  },
  { description: 'Launch Flex Template parameter.' },
)

export const GoogleCloudDatapipelinesV1LaunchFlexTemplateRequestSchema = t.Object(
  {
    launchParameter: t.Optional(GoogleCloudDatapipelinesV1LaunchFlexTemplateParameterSchema),
    location: t.Optional(
      t.String({
        description:
          'Required. The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) to which to direct the request. For example, `us-central1`, `us-west1`.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description: 'Required. The ID of the Cloud Platform project that the job belongs to.',
      }),
    ),
    validateOnly: t.Optional(
      t.Boolean({
        description:
          'If true, the request is validated but not actually executed. Defaults to false.',
      }),
    ),
  },
  { description: 'A request to launch a Dataflow job from a Flex Template.' },
)

export const GoogleCloudDatapipelinesV1RuntimeEnvironmentSchema = t.Object(
  {
    additionalExperiments: t.Optional(
      t.Array(t.String(), { description: 'Additional experiment flags for the job.' }),
    ),
    additionalUserLabels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Additional user labels to be specified for the job. Keys and values should follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) page. An object containing a list of key/value pairs. Example: { "name": "wrench", "mass": "1kg", "count": "3" }.',
      }),
    ),
    bypassTempDirValidation: t.Optional(
      t.Boolean({
        description:
          "Whether to bypass the safety checks for the job's temporary directory. Use with caution.",
      }),
    ),
    enableStreamingEngine: t.Optional(
      t.Boolean({ description: 'Whether to enable Streaming Engine for the job.' }),
    ),
    ipConfiguration: t.Optional(
      t.UnionEnum(['WORKER_IP_UNSPECIFIED', 'WORKER_IP_PUBLIC', 'WORKER_IP_PRIVATE'], {
        description: 'Configuration for VM IPs.',
        default: undefined,
      }),
    ),
    kmsKeyName: t.Optional(
      t.String({
        description:
          'Name for the Cloud KMS key for the job. The key format is: projects//locations//keyRings//cryptoKeys/',
      }),
    ),
    machineType: t.Optional(
      t.String({
        description:
          'The machine type to use for the job. Defaults to the value from the template if not specified.',
      }),
    ),
    maxWorkers: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000.',
      }),
    ),
    network: t.Optional(
      t.String({
        description:
          'Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
      }),
    ),
    numWorkers: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The initial number of Compute Engine instances for the job.',
      }),
    ),
    serviceAccountEmail: t.Optional(
      t.String({ description: 'The email address of the service account to run the job as.' }),
    ),
    subnetwork: t.Optional(
      t.String({
        description:
          'Subnetwork to which VMs will be assigned, if desired. You can specify a subnetwork using either a complete URL or an abbreviated path. Expected to be of the form "https://www.googleapis.com/compute/v1/projects/HOST_PROJECT_ID/regions/REGION/subnetworks/SUBNETWORK" or "regions/REGION/subnetworks/SUBNETWORK". If the subnetwork is located in a Shared VPC network, you must use the complete URL.',
      }),
    ),
    tempLocation: t.Optional(
      t.String({
        description:
          'The Cloud Storage path to use for temporary files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
      }),
    ),
    workerRegion: t.Optional(
      t.String({
        description:
          'The Compute Engine region (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1". Mutually exclusive with worker_zone. If neither worker_region nor worker_zone is specified, default to the control plane\'s region.',
      }),
    ),
    workerZone: t.Optional(
      t.String({
        description:
          'The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane\'s region is chosen based on available capacity. If both `worker_zone` and `zone` are set, `worker_zone` takes precedence.',
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'The Compute Engine [availability zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones) for launching worker instances to run your pipeline. In the future, worker_zone will take precedence.',
      }),
    ),
  },
  { description: 'The environment values to set at runtime.' },
)

export const GoogleCloudDatapipelinesV1LaunchTemplateParametersSchema = t.Object(
  {
    environment: t.Optional(GoogleCloudDatapipelinesV1RuntimeEnvironmentSchema),
    jobName: t.Optional(
      t.String({ description: 'Required. The job name to use for the created job.' }),
    ),
    parameters: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'The runtime parameters to pass to the job.',
      }),
    ),
    transformNameMapping: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job. Only applicable when updating a pipeline.',
      }),
    ),
    update: t.Optional(
      t.Boolean({
        description:
          'If set, replace the existing pipeline with the name specified by jobName with this pipeline, preserving state.',
      }),
    ),
  },
  { description: 'Parameters to provide to the template being launched.' },
)

export const GoogleCloudDatapipelinesV1LaunchTemplateRequestSchema = t.Object(
  {
    gcsPath: t.Optional(
      t.String({
        description:
          "A Cloud Storage path to the template from which to create the job. Must be a valid Cloud Storage URL, beginning with 'gs://'.",
      }),
    ),
    launchParameters: t.Optional(GoogleCloudDatapipelinesV1LaunchTemplateParametersSchema),
    location: t.Optional(
      t.String({
        description:
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) to which to direct the request.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description: 'Required. The ID of the Cloud Platform project that the job belongs to.',
      }),
    ),
    validateOnly: t.Optional(
      t.Boolean({
        description:
          'If true, the request is validated but not actually executed. Defaults to false.',
      }),
    ),
  },
  { description: 'A request to launch a template.' },
)

export const GoogleCloudDatapipelinesV1ListJobsResponseSchema = t.Object(
  {
    jobs: t.Optional(
      t.Array(GoogleCloudDatapipelinesV1JobSchema, {
        description:
          'Results that were accessible to the caller. Results are always in descending order of job creation date.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response message for ListJobs' },
)

export const GoogleCloudDatapipelinesV1ScheduleSpecSchema = t.Object(
  {
    nextJobTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. When the next Scheduler job is going to run.',
        readOnly: true,
      }),
    ),
    schedule: t.Optional(
      t.String({
        description:
          'Unix-cron format of the schedule. This information is retrieved from the linked Cloud Scheduler.',
      }),
    ),
    timeZone: t.Optional(
      t.String({
        description:
          'Timezone ID. This matches the timezone IDs used by the Cloud Scheduler API. If empty, UTC time is assumed.',
      }),
    ),
  },
  { description: 'Details of the schedule the pipeline runs on.' },
)

export const GoogleCloudDatapipelinesV1WorkloadSchema = t.Object(
  {
    dataflowFlexTemplateRequest: t.Optional(
      GoogleCloudDatapipelinesV1LaunchFlexTemplateRequestSchema,
    ),
    dataflowLaunchTemplateRequest: t.Optional(
      GoogleCloudDatapipelinesV1LaunchTemplateRequestSchema,
    ),
  },
  { description: 'Workload details for creating the pipeline jobs.' },
)

export const GoogleCloudDatapipelinesV1PipelineSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. The timestamp when the pipeline was initially created. Set by the Data Pipelines service.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The display name of the pipeline. It can contain only letters ([A-Za-z]), numbers ([0-9]), hyphens (-), and underscores (_).',
      }),
    ),
    jobCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Number of jobs.',
        readOnly: true,
      }),
    ),
    lastUpdateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. The timestamp when the pipeline was last modified. Set by the Data Pipelines service.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "The pipeline name. For example: `projects/PROJECT_ID/locations/LOCATION_ID/pipelines/PIPELINE_ID`. * `PROJECT_ID` can contain letters ([A-Za-z]), numbers ([0-9]), hyphens (-), colons (:), and periods (.). For more information, see [Identifying projects](https://cloud.google.com/resource-manager/docs/creating-managing-projects#identifying_projects). * `LOCATION_ID` is the canonical ID for the pipeline's location. The list of available locations can be obtained by calling `google.cloud.location.Locations.ListLocations`. Note that the Data Pipelines service is not available in all regions. It depends on Cloud Scheduler, an App Engine application, so it's only available in [App Engine regions](https://cloud.google.com/about/locations#region). * `PIPELINE_ID` is the ID of the pipeline. Must be unique for the selected project and location.",
      }),
    ),
    pipelineSources: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Immutable. The sources of the pipeline (for example, Dataplex). The keys and values are set by the corresponding sources during pipeline creation.',
      }),
    ),
    scheduleInfo: t.Optional(GoogleCloudDatapipelinesV1ScheduleSpecSchema),
    schedulerServiceAccountEmail: t.Optional(
      t.String({
        description:
          'Optional. A service account email to be used with the Cloud Scheduler job. If not specified, the default compute engine service account will be used.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'STATE_RESUMING',
          'STATE_ACTIVE',
          'STATE_STOPPING',
          'STATE_ARCHIVED',
          'STATE_PAUSED',
        ],
        {
          description:
            "Required. The state of the pipeline. When the pipeline is created, the state is set to 'PIPELINE_STATE_ACTIVE' by default. State changes can be requested by setting the state to stopping, paused, or resuming. State cannot be changed through UpdatePipeline requests.",
          default: undefined,
        },
      ),
    ),
    type: t.Optional(
      t.UnionEnum(['PIPELINE_TYPE_UNSPECIFIED', 'PIPELINE_TYPE_BATCH', 'PIPELINE_TYPE_STREAMING'], {
        description:
          'Required. The type of the pipeline. This field affects the scheduling of the pipeline and the type of metrics to show for the pipeline.',
        default: undefined,
      }),
    ),
    workload: t.Optional(GoogleCloudDatapipelinesV1WorkloadSchema),
  },
  {
    description:
      'The main pipeline entity and all the necessary metadata for launching and managing linked jobs.',
  },
)

export const GoogleCloudDatapipelinesV1ListPipelinesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    pipelines: t.Optional(
      t.Array(GoogleCloudDatapipelinesV1PipelineSchema, {
        description:
          'Results that matched the filter criteria and were accessible to the caller. Results are always in descending order of pipeline creation date.',
      }),
    ),
  },
  { description: 'Response message for ListPipelines.' },
)

export const GoogleCloudDatapipelinesV1RunPipelineRequestSchema = t.Object(
  {},
  { description: 'Request message for RunPipeline' },
)

export const GoogleCloudDatapipelinesV1RunPipelineResponseSchema = t.Object(
  { job: t.Optional(GoogleCloudDatapipelinesV1JobSchema) },
  { description: 'Response message for RunPipeline' },
)

export const GoogleCloudDatapipelinesV1StopPipelineRequestSchema = t.Object(
  {},
  { description: 'Request message for StopPipeline.' },
)

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)
