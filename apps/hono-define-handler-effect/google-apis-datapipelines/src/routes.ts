import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleCloudDatapipelinesV1SdkVersionSchema = Schema.Struct({
  sdkSupportStatus: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'SUPPORTED', 'STALE', 'DEPRECATED', 'UNSUPPORTED']).annotate({
      description: 'The support status for this SDK version.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'The version of the SDK used to run the job.' }),
  ),
  versionDisplayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'A readable string describing the version of the SDK.' }),
  ),
}).annotate({ description: 'The version of the SDK used to run the job.' })

export type GoogleCloudDatapipelinesV1SdkVersion = Schema.Schema.Type<
  typeof GoogleCloudDatapipelinesV1SdkVersionSchema
>

export const GoogleCloudDatapipelinesV1DataflowJobDetailsSchema = Schema.Struct({
  currentWorkers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. The current number of workers used to run the jobs. Only set to a value if the job is still running.',
      readOnly: true,
    }),
  ),
  resourceInfo: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number).annotate({
      description:
        'Cached version of all the metrics of interest for the job. This value gets stored here when the job is terminated. As long as the job is running, this field is populated from the Dataflow API.',
    }),
  ),
  sdkVersion: Schema.optionalKey(
    GoogleCloudDatapipelinesV1SdkVersionSchema.annotate({
      description: 'Output only. The SDK version used to run the job.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Pipeline job details specific to the Dataflow API. This is encapsulated here to allow for more executors to store their specific details separately.',
})

export type GoogleCloudDatapipelinesV1DataflowJobDetails = Schema.Schema.Type<
  typeof GoogleCloudDatapipelinesV1DataflowJobDetailsSchema
>

export const GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironmentSchema = Schema.Struct({
  additionalExperiments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Additional experiment flags for the job.',
    }),
  ),
  additionalUserLabels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional user labels to be specified for the job. Keys and values must follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions). An object containing a list of key/value pairs. Example: `{ "name": "wrench", "mass": "1kg", "count": "3" }`.',
    }),
  ),
  enableStreamingEngine: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to enable Streaming Engine for the job.' }),
  ),
  flexrsGoal: Schema.optionalKey(
    Schema.Literals([
      'FLEXRS_UNSPECIFIED',
      'FLEXRS_SPEED_OPTIMIZED',
      'FLEXRS_COST_OPTIMIZED',
    ]).annotate({
      description:
        'Set FlexRS goal for the job. https://cloud.google.com/dataflow/docs/guides/flexrs',
    }),
  ),
  ipConfiguration: Schema.optionalKey(
    Schema.Literals(['WORKER_IP_UNSPECIFIED', 'WORKER_IP_PUBLIC', 'WORKER_IP_PRIVATE']).annotate({
      description: 'Configuration for VM IPs.',
    }),
  ),
  kmsKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name for the Cloud KMS key for the job. Key format is: projects//locations//keyRings//cryptoKeys/',
    }),
  ),
  machineType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The machine type to use for the job. Defaults to the value from the template if not specified.',
    }),
  ),
  maxWorkers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000.',
    }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
    }),
  ),
  numWorkers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The initial number of Compute Engine instances for the job.',
    }),
  ),
  serviceAccountEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address of the service account to run the job as.',
    }),
  ),
  subnetwork: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subnetwork to which VMs will be assigned, if desired. You can specify a subnetwork using either a complete URL or an abbreviated path. Expected to be of the form "https://www.googleapis.com/compute/v1/projects/HOST_PROJECT_ID/regions/REGION/subnetworks/SUBNETWORK" or "regions/REGION/subnetworks/SUBNETWORK". If the subnetwork is located in a Shared VPC network, you must use the complete URL.',
    }),
  ),
  tempLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Cloud Storage path to use for temporary files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
    }),
  ),
  workerRegion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Compute Engine region (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1". Mutually exclusive with worker_zone. If neither worker_region nor worker_zone is specified, defaults to the control plane region.',
    }),
  ),
  workerZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane region is chosen based on available capacity. If both `worker_zone` and `zone` are set, `worker_zone` takes precedence.',
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Compute Engine [availability zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones) for launching worker instances to run your pipeline. In the future, worker_zone will take precedence.',
    }),
  ),
}).annotate({ description: 'The environment values to be set at runtime for a Flex Template.' })

export type GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironment = Schema.Schema.Type<
  typeof GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironmentSchema
>

export const GoogleRpcStatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type GoogleRpcStatus = Schema.Schema.Type<typeof GoogleRpcStatusSchema>

export const GoogleCloudDatapipelinesV1JobSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time of job creation.',
      readOnly: true,
    }),
  ),
  dataflowJobDetails: Schema.optionalKey(
    GoogleCloudDatapipelinesV1DataflowJobDetailsSchema.annotate({
      description: 'All the details that are specific to a Dataflow job.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time of job termination. This is absent if the job is still running.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The internal ID for the job.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The fully qualified resource name for the job.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'STATE_PENDING',
      'STATE_RUNNING',
      'STATE_DONE',
      'STATE_FAILED',
      'STATE_CANCELLED',
    ]).annotate({ description: 'The current state of the job.' }),
  ),
  status: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description:
        'Status capturing any error code or message related to job creation or execution.',
    }),
  ),
}).annotate({
  description:
    'Definition of the job information maintained by the pipeline. Fields in this entity are retrieved from the executor API (e.g. Dataflow API).',
})

export type GoogleCloudDatapipelinesV1Job = Schema.Schema.Type<
  typeof GoogleCloudDatapipelinesV1JobSchema
>

export const GoogleCloudDatapipelinesV1LaunchFlexTemplateParameterSchema = Schema.Struct({
  containerSpecGcsPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cloud Storage path to a file with a JSON-serialized ContainerSpec as content.',
    }),
  ),
  environment: Schema.optionalKey(
    GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironmentSchema.annotate({
      description: 'The runtime environment for the Flex Template job.',
    }),
  ),
  jobName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The job name to use for the created job. For an update job request, the job name should be the same as the existing running job.',
    }),
  ),
  launchOptions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Launch options for this Flex Template job. This is a common set of options across languages and templates. This should not be used to pass job parameters.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The parameters for the Flex Template. Example: `{"num_workers":"5"}`',
    }),
  ),
  transformNameMappings: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Use this to pass transform name mappings for streaming update jobs. Example: `{"oldTransformName":"newTransformName",...}`',
    }),
  ),
  update: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set this to true if you are sending a request to update a running streaming job. When set, the job name should be the same as the running job.',
    }),
  ),
}).annotate({ description: 'Launch Flex Template parameter.' })

export type GoogleCloudDatapipelinesV1LaunchFlexTemplateParameter = Schema.Schema.Type<
  typeof GoogleCloudDatapipelinesV1LaunchFlexTemplateParameterSchema
>

export const GoogleCloudDatapipelinesV1LaunchFlexTemplateRequestSchema = Schema.Struct({
  launchParameter: Schema.optionalKey(
    GoogleCloudDatapipelinesV1LaunchFlexTemplateParameterSchema.annotate({
      description: 'Required. Parameter to launch a job from a Flex Template.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) to which to direct the request. For example, `us-central1`, `us-west1`.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The ID of the Cloud Platform project that the job belongs to.',
    }),
  ),
  validateOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the request is validated but not actually executed. Defaults to false.',
    }),
  ),
}).annotate({ description: 'A request to launch a Dataflow job from a Flex Template.' })

export type GoogleCloudDatapipelinesV1LaunchFlexTemplateRequest = Schema.Schema.Type<
  typeof GoogleCloudDatapipelinesV1LaunchFlexTemplateRequestSchema
>

export const GoogleCloudDatapipelinesV1RuntimeEnvironmentSchema = Schema.Struct({
  additionalExperiments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Additional experiment flags for the job.',
    }),
  ),
  additionalUserLabels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional user labels to be specified for the job. Keys and values should follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) page. An object containing a list of key/value pairs. Example: { "name": "wrench", "mass": "1kg", "count": "3" }.',
    }),
  ),
  bypassTempDirValidation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to bypass the safety checks for the job's temporary directory. Use with caution.",
    }),
  ),
  enableStreamingEngine: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to enable Streaming Engine for the job.' }),
  ),
  ipConfiguration: Schema.optionalKey(
    Schema.Literals(['WORKER_IP_UNSPECIFIED', 'WORKER_IP_PUBLIC', 'WORKER_IP_PRIVATE']).annotate({
      description: 'Configuration for VM IPs.',
    }),
  ),
  kmsKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name for the Cloud KMS key for the job. The key format is: projects//locations//keyRings//cryptoKeys/',
    }),
  ),
  machineType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The machine type to use for the job. Defaults to the value from the template if not specified.',
    }),
  ),
  maxWorkers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000.',
    }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
    }),
  ),
  numWorkers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The initial number of Compute Engine instances for the job.',
    }),
  ),
  serviceAccountEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address of the service account to run the job as.',
    }),
  ),
  subnetwork: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subnetwork to which VMs will be assigned, if desired. You can specify a subnetwork using either a complete URL or an abbreviated path. Expected to be of the form "https://www.googleapis.com/compute/v1/projects/HOST_PROJECT_ID/regions/REGION/subnetworks/SUBNETWORK" or "regions/REGION/subnetworks/SUBNETWORK". If the subnetwork is located in a Shared VPC network, you must use the complete URL.',
    }),
  ),
  tempLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Cloud Storage path to use for temporary files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
    }),
  ),
  workerRegion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Compute Engine region (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1". Mutually exclusive with worker_zone. If neither worker_region nor worker_zone is specified, default to the control plane\'s region.',
    }),
  ),
  workerZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane\'s region is chosen based on available capacity. If both `worker_zone` and `zone` are set, `worker_zone` takes precedence.',
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Compute Engine [availability zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones) for launching worker instances to run your pipeline. In the future, worker_zone will take precedence.',
    }),
  ),
}).annotate({ description: 'The environment values to set at runtime.' })

export type GoogleCloudDatapipelinesV1RuntimeEnvironment = Schema.Schema.Type<
  typeof GoogleCloudDatapipelinesV1RuntimeEnvironmentSchema
>

export const GoogleCloudDatapipelinesV1LaunchTemplateParametersSchema = Schema.Struct({
  environment: Schema.optionalKey(
    GoogleCloudDatapipelinesV1RuntimeEnvironmentSchema.annotate({
      description: 'The runtime environment for the job.',
    }),
  ),
  jobName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The job name to use for the created job.' }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The runtime parameters to pass to the job.',
    }),
  ),
  transformNameMapping: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job. Only applicable when updating a pipeline.',
    }),
  ),
  update: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set, replace the existing pipeline with the name specified by jobName with this pipeline, preserving state.',
    }),
  ),
}).annotate({ description: 'Parameters to provide to the template being launched.' })

export type GoogleCloudDatapipelinesV1LaunchTemplateParameters = Schema.Schema.Type<
  typeof GoogleCloudDatapipelinesV1LaunchTemplateParametersSchema
>

export const GoogleCloudDatapipelinesV1LaunchTemplateRequestSchema = Schema.Struct({
  gcsPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A Cloud Storage path to the template from which to create the job. Must be a valid Cloud Storage URL, beginning with 'gs://'.",
    }),
  ),
  launchParameters: Schema.optionalKey(
    GoogleCloudDatapipelinesV1LaunchTemplateParametersSchema.annotate({
      description:
        'The parameters of the template to launch. This should be part of the body of the POST request.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) to which to direct the request.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The ID of the Cloud Platform project that the job belongs to.',
    }),
  ),
  validateOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the request is validated but not actually executed. Defaults to false.',
    }),
  ),
}).annotate({ description: 'A request to launch a template.' })

export type GoogleCloudDatapipelinesV1LaunchTemplateRequest = Schema.Schema.Type<
  typeof GoogleCloudDatapipelinesV1LaunchTemplateRequestSchema
>

export const GoogleCloudDatapipelinesV1ListJobsResponseSchema = Schema.Struct({
  jobs: Schema.optionalKey(
    Schema.Array(GoogleCloudDatapipelinesV1JobSchema).annotate({
      description:
        'Results that were accessible to the caller. Results are always in descending order of job creation date.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'Response message for ListJobs' })

export type GoogleCloudDatapipelinesV1ListJobsResponse = Schema.Schema.Type<
  typeof GoogleCloudDatapipelinesV1ListJobsResponseSchema
>

export const GoogleCloudDatapipelinesV1ScheduleSpecSchema = Schema.Struct({
  nextJobTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. When the next Scheduler job is going to run.',
      readOnly: true,
    }),
  ),
  schedule: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unix-cron format of the schedule. This information is retrieved from the linked Cloud Scheduler.',
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timezone ID. This matches the timezone IDs used by the Cloud Scheduler API. If empty, UTC time is assumed.',
    }),
  ),
}).annotate({ description: 'Details of the schedule the pipeline runs on.' })

export type GoogleCloudDatapipelinesV1ScheduleSpec = Schema.Schema.Type<
  typeof GoogleCloudDatapipelinesV1ScheduleSpecSchema
>

export const GoogleCloudDatapipelinesV1WorkloadSchema = Schema.Struct({
  dataflowFlexTemplateRequest: Schema.optionalKey(
    GoogleCloudDatapipelinesV1LaunchFlexTemplateRequestSchema.annotate({
      description:
        'Template information and additional parameters needed to launch a Dataflow job using the flex launch API.',
    }),
  ),
  dataflowLaunchTemplateRequest: Schema.optionalKey(
    GoogleCloudDatapipelinesV1LaunchTemplateRequestSchema.annotate({
      description:
        'Template information and additional parameters needed to launch a Dataflow job using the standard launch API.',
    }),
  ),
}).annotate({ description: 'Workload details for creating the pipeline jobs.' })

export type GoogleCloudDatapipelinesV1Workload = Schema.Schema.Type<
  typeof GoogleCloudDatapipelinesV1WorkloadSchema
>

export const GoogleCloudDatapipelinesV1PipelineSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Immutable. The timestamp when the pipeline was initially created. Set by the Data Pipelines service.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The display name of the pipeline. It can contain only letters ([A-Za-z]), numbers ([0-9]), hyphens (-), and underscores (_).',
    }),
  ),
  jobCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Number of jobs.',
      readOnly: true,
    }),
  ),
  lastUpdateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Immutable. The timestamp when the pipeline was last modified. Set by the Data Pipelines service.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The pipeline name. For example: `projects/PROJECT_ID/locations/LOCATION_ID/pipelines/PIPELINE_ID`. * `PROJECT_ID` can contain letters ([A-Za-z]), numbers ([0-9]), hyphens (-), colons (:), and periods (.). For more information, see [Identifying projects](https://cloud.google.com/resource-manager/docs/creating-managing-projects#identifying_projects). * `LOCATION_ID` is the canonical ID for the pipeline's location. The list of available locations can be obtained by calling `google.cloud.location.Locations.ListLocations`. Note that the Data Pipelines service is not available in all regions. It depends on Cloud Scheduler, an App Engine application, so it's only available in [App Engine regions](https://cloud.google.com/about/locations#region). * `PIPELINE_ID` is the ID of the pipeline. Must be unique for the selected project and location.",
    }),
  ),
  pipelineSources: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Immutable. The sources of the pipeline (for example, Dataplex). The keys and values are set by the corresponding sources during pipeline creation.',
    }),
  ),
  scheduleInfo: Schema.optionalKey(
    GoogleCloudDatapipelinesV1ScheduleSpecSchema.annotate({
      description:
        'Internal scheduling information for a pipeline. If this information is provided, periodic jobs will be created per the schedule. If not, users are responsible for creating jobs externally.',
    }),
  ),
  schedulerServiceAccountEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A service account email to be used with the Cloud Scheduler job. If not specified, the default compute engine service account will be used.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'STATE_RESUMING',
      'STATE_ACTIVE',
      'STATE_STOPPING',
      'STATE_ARCHIVED',
      'STATE_PAUSED',
    ]).annotate({
      description:
        "Required. The state of the pipeline. When the pipeline is created, the state is set to 'PIPELINE_STATE_ACTIVE' by default. State changes can be requested by setting the state to stopping, paused, or resuming. State cannot be changed through UpdatePipeline requests.",
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'PIPELINE_TYPE_UNSPECIFIED',
      'PIPELINE_TYPE_BATCH',
      'PIPELINE_TYPE_STREAMING',
    ]).annotate({
      description:
        'Required. The type of the pipeline. This field affects the scheduling of the pipeline and the type of metrics to show for the pipeline.',
    }),
  ),
  workload: Schema.optionalKey(
    GoogleCloudDatapipelinesV1WorkloadSchema.annotate({
      description: 'Workload information for creating new jobs.',
    }),
  ),
}).annotate({
  description:
    'The main pipeline entity and all the necessary metadata for launching and managing linked jobs.',
})

export type GoogleCloudDatapipelinesV1Pipeline = Schema.Schema.Type<
  typeof GoogleCloudDatapipelinesV1PipelineSchema
>

export const GoogleCloudDatapipelinesV1ListPipelinesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  pipelines: Schema.optionalKey(
    Schema.Array(GoogleCloudDatapipelinesV1PipelineSchema).annotate({
      description:
        'Results that matched the filter criteria and were accessible to the caller. Results are always in descending order of pipeline creation date.',
    }),
  ),
}).annotate({ description: 'Response message for ListPipelines.' })

export type GoogleCloudDatapipelinesV1ListPipelinesResponse = Schema.Schema.Type<
  typeof GoogleCloudDatapipelinesV1ListPipelinesResponseSchema
>

export const GoogleCloudDatapipelinesV1RunPipelineRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for RunPipeline',
})

export type GoogleCloudDatapipelinesV1RunPipelineRequest = Schema.Schema.Type<
  typeof GoogleCloudDatapipelinesV1RunPipelineRequestSchema
>

export const GoogleCloudDatapipelinesV1RunPipelineResponseSchema = Schema.Struct({
  job: Schema.optionalKey(
    GoogleCloudDatapipelinesV1JobSchema.annotate({
      description: 'Job that was created as part of RunPipeline operation.',
    }),
  ),
}).annotate({ description: 'Response message for RunPipeline' })

export type GoogleCloudDatapipelinesV1RunPipelineResponse = Schema.Schema.Type<
  typeof GoogleCloudDatapipelinesV1RunPipelineResponseSchema
>

export const GoogleCloudDatapipelinesV1StopPipelineRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for StopPipeline.',
})

export type GoogleCloudDatapipelinesV1StopPipelineRequest = Schema.Schema.Type<
  typeof GoogleCloudDatapipelinesV1StopPipelineRequestSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDatapipelinesV1PipelineSchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const patchV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDatapipelinesV1PipelineSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDatapipelinesV1PipelineSchema),
})

export const postV1NameRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDatapipelinesV1RunPipelineRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDatapipelinesV1RunPipelineResponseSchema),
})

export const postV1NameStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDatapipelinesV1StopPipelineRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDatapipelinesV1PipelineSchema),
})

export const getV1ParentJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDatapipelinesV1ListJobsResponseSchema),
})

export const getV1ParentPipelinesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDatapipelinesV1ListPipelinesResponseSchema),
})

export const postV1ParentPipelinesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDatapipelinesV1PipelineSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDatapipelinesV1PipelineSchema),
})
