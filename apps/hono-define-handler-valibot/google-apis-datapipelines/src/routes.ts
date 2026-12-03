import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleCloudDatapipelinesV1SdkVersionSchema = v.pipe(
  v.partial(
    v.object({
      sdkSupportStatus: v.pipe(
        v.picklist(['UNKNOWN', 'SUPPORTED', 'STALE', 'DEPRECATED', 'UNSUPPORTED']),
        v.description('The support status for this SDK version.'),
      ),
      version: v.pipe(v.string(), v.description('The version of the SDK used to run the job.')),
      versionDisplayName: v.pipe(
        v.string(),
        v.description('A readable string describing the version of the SDK.'),
      ),
    }),
  ),
  v.description('The version of the SDK used to run the job.'),
)

export type GoogleCloudDatapipelinesV1SdkVersion = v.InferOutput<
  typeof GoogleCloudDatapipelinesV1SdkVersionSchema
>

export const GoogleCloudDatapipelinesV1DataflowJobDetailsSchema = v.pipe(
  v.partial(
    v.object({
      currentWorkers: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Output only. The current number of workers used to run the jobs. Only set to a value if the job is still running.',
        ),
        v.metadata({ readOnly: true }),
      ),
      resourceInfo: v.pipe(
        v.record(v.string(), v.number()),
        v.description(
          'Cached version of all the metrics of interest for the job. This value gets stored here when the job is terminated. As long as the job is running, this field is populated from the Dataflow API.',
        ),
      ),
      sdkVersion: v.pipe(
        GoogleCloudDatapipelinesV1SdkVersionSchema,
        v.description('Output only. The SDK version used to run the job.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Pipeline job details specific to the Dataflow API. This is encapsulated here to allow for more executors to store their specific details separately.',
  ),
)

export type GoogleCloudDatapipelinesV1DataflowJobDetails = v.InferOutput<
  typeof GoogleCloudDatapipelinesV1DataflowJobDetailsSchema
>

export const GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironmentSchema = v.pipe(
  v.partial(
    v.object({
      additionalExperiments: v.pipe(
        v.array(v.string()),
        v.description('Additional experiment flags for the job.'),
      ),
      additionalUserLabels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Additional user labels to be specified for the job. Keys and values must follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions). An object containing a list of key/value pairs. Example: `{ "name": "wrench", "mass": "1kg", "count": "3" }`.',
        ),
      ),
      enableStreamingEngine: v.pipe(
        v.boolean(),
        v.description('Whether to enable Streaming Engine for the job.'),
      ),
      flexrsGoal: v.pipe(
        v.picklist(['FLEXRS_UNSPECIFIED', 'FLEXRS_SPEED_OPTIMIZED', 'FLEXRS_COST_OPTIMIZED']),
        v.description(
          'Set FlexRS goal for the job. https://cloud.google.com/dataflow/docs/guides/flexrs',
        ),
      ),
      ipConfiguration: v.pipe(
        v.picklist(['WORKER_IP_UNSPECIFIED', 'WORKER_IP_PUBLIC', 'WORKER_IP_PRIVATE']),
        v.description('Configuration for VM IPs.'),
      ),
      kmsKeyName: v.pipe(
        v.string(),
        v.description(
          'Name for the Cloud KMS key for the job. Key format is: projects//locations//keyRings//cryptoKeys/',
        ),
      ),
      machineType: v.pipe(
        v.string(),
        v.description(
          'The machine type to use for the job. Defaults to the value from the template if not specified.',
        ),
      ),
      maxWorkers: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000.',
        ),
      ),
      network: v.pipe(
        v.string(),
        v.description(
          'Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
        ),
      ),
      numWorkers: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The initial number of Compute Engine instances for the job.'),
      ),
      serviceAccountEmail: v.pipe(
        v.string(),
        v.description('The email address of the service account to run the job as.'),
      ),
      subnetwork: v.pipe(
        v.string(),
        v.description(
          'Subnetwork to which VMs will be assigned, if desired. You can specify a subnetwork using either a complete URL or an abbreviated path. Expected to be of the form "https://www.googleapis.com/compute/v1/projects/HOST_PROJECT_ID/regions/REGION/subnetworks/SUBNETWORK" or "regions/REGION/subnetworks/SUBNETWORK". If the subnetwork is located in a Shared VPC network, you must use the complete URL.',
        ),
      ),
      tempLocation: v.pipe(
        v.string(),
        v.description(
          'The Cloud Storage path to use for temporary files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
        ),
      ),
      workerRegion: v.pipe(
        v.string(),
        v.description(
          'The Compute Engine region (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1". Mutually exclusive with worker_zone. If neither worker_region nor worker_zone is specified, defaults to the control plane region.',
        ),
      ),
      workerZone: v.pipe(
        v.string(),
        v.description(
          'The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane region is chosen based on available capacity. If both `worker_zone` and `zone` are set, `worker_zone` takes precedence.',
        ),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'The Compute Engine [availability zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones) for launching worker instances to run your pipeline. In the future, worker_zone will take precedence.',
        ),
      ),
    }),
  ),
  v.description('The environment values to be set at runtime for a Flex Template.'),
)

export type GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironment = v.InferOutput<
  typeof GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironmentSchema
>

export const GoogleRpcStatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type GoogleRpcStatus = v.InferOutput<typeof GoogleRpcStatusSchema>

export const GoogleCloudDatapipelinesV1JobSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time of job creation.'),
        v.metadata({ readOnly: true }),
      ),
      dataflowJobDetails: v.pipe(
        GoogleCloudDatapipelinesV1DataflowJobDetailsSchema,
        v.description('All the details that are specific to a Dataflow job.'),
      ),
      endTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time of job termination. This is absent if the job is still running.',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Output only. The internal ID for the job.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Required. The fully qualified resource name for the job.'),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'STATE_PENDING',
          'STATE_RUNNING',
          'STATE_DONE',
          'STATE_FAILED',
          'STATE_CANCELLED',
        ]),
        v.description('The current state of the job.'),
      ),
      status: v.pipe(
        GoogleRpcStatusSchema,
        v.description(
          'Status capturing any error code or message related to job creation or execution.',
        ),
      ),
    }),
  ),
  v.description(
    'Definition of the job information maintained by the pipeline. Fields in this entity are retrieved from the executor API (e.g. Dataflow API).',
  ),
)

export type GoogleCloudDatapipelinesV1Job = v.InferOutput<
  typeof GoogleCloudDatapipelinesV1JobSchema
>

export const GoogleCloudDatapipelinesV1LaunchFlexTemplateParameterSchema = v.pipe(
  v.partial(
    v.object({
      containerSpecGcsPath: v.pipe(
        v.string(),
        v.description(
          'Cloud Storage path to a file with a JSON-serialized ContainerSpec as content.',
        ),
      ),
      environment: v.pipe(
        GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironmentSchema,
        v.description('The runtime environment for the Flex Template job.'),
      ),
      jobName: v.pipe(
        v.string(),
        v.description(
          'Required. The job name to use for the created job. For an update job request, the job name should be the same as the existing running job.',
        ),
      ),
      launchOptions: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Launch options for this Flex Template job. This is a common set of options across languages and templates. This should not be used to pass job parameters.',
        ),
      ),
      parameters: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The parameters for the Flex Template. Example: `{"num_workers":"5"}`'),
      ),
      transformNameMappings: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Use this to pass transform name mappings for streaming update jobs. Example: `{"oldTransformName":"newTransformName",...}`',
        ),
      ),
      update: v.pipe(
        v.boolean(),
        v.description(
          'Set this to true if you are sending a request to update a running streaming job. When set, the job name should be the same as the running job.',
        ),
      ),
    }),
  ),
  v.description('Launch Flex Template parameter.'),
)

export type GoogleCloudDatapipelinesV1LaunchFlexTemplateParameter = v.InferOutput<
  typeof GoogleCloudDatapipelinesV1LaunchFlexTemplateParameterSchema
>

export const GoogleCloudDatapipelinesV1LaunchFlexTemplateRequestSchema = v.pipe(
  v.partial(
    v.object({
      launchParameter: v.pipe(
        GoogleCloudDatapipelinesV1LaunchFlexTemplateParameterSchema,
        v.description('Required. Parameter to launch a job from a Flex Template.'),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'Required. The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) to which to direct the request. For example, `us-central1`, `us-west1`.',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('Required. The ID of the Cloud Platform project that the job belongs to.'),
      ),
      validateOnly: v.pipe(
        v.boolean(),
        v.description(
          'If true, the request is validated but not actually executed. Defaults to false.',
        ),
      ),
    }),
  ),
  v.description('A request to launch a Dataflow job from a Flex Template.'),
)

export type GoogleCloudDatapipelinesV1LaunchFlexTemplateRequest = v.InferOutput<
  typeof GoogleCloudDatapipelinesV1LaunchFlexTemplateRequestSchema
>

export const GoogleCloudDatapipelinesV1RuntimeEnvironmentSchema = v.pipe(
  v.partial(
    v.object({
      additionalExperiments: v.pipe(
        v.array(v.string()),
        v.description('Additional experiment flags for the job.'),
      ),
      additionalUserLabels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Additional user labels to be specified for the job. Keys and values should follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) page. An object containing a list of key/value pairs. Example: { "name": "wrench", "mass": "1kg", "count": "3" }.',
        ),
      ),
      bypassTempDirValidation: v.pipe(
        v.boolean(),
        v.description(
          "Whether to bypass the safety checks for the job's temporary directory. Use with caution.",
        ),
      ),
      enableStreamingEngine: v.pipe(
        v.boolean(),
        v.description('Whether to enable Streaming Engine for the job.'),
      ),
      ipConfiguration: v.pipe(
        v.picklist(['WORKER_IP_UNSPECIFIED', 'WORKER_IP_PUBLIC', 'WORKER_IP_PRIVATE']),
        v.description('Configuration for VM IPs.'),
      ),
      kmsKeyName: v.pipe(
        v.string(),
        v.description(
          'Name for the Cloud KMS key for the job. The key format is: projects//locations//keyRings//cryptoKeys/',
        ),
      ),
      machineType: v.pipe(
        v.string(),
        v.description(
          'The machine type to use for the job. Defaults to the value from the template if not specified.',
        ),
      ),
      maxWorkers: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000.',
        ),
      ),
      network: v.pipe(
        v.string(),
        v.description(
          'Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
        ),
      ),
      numWorkers: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The initial number of Compute Engine instances for the job.'),
      ),
      serviceAccountEmail: v.pipe(
        v.string(),
        v.description('The email address of the service account to run the job as.'),
      ),
      subnetwork: v.pipe(
        v.string(),
        v.description(
          'Subnetwork to which VMs will be assigned, if desired. You can specify a subnetwork using either a complete URL or an abbreviated path. Expected to be of the form "https://www.googleapis.com/compute/v1/projects/HOST_PROJECT_ID/regions/REGION/subnetworks/SUBNETWORK" or "regions/REGION/subnetworks/SUBNETWORK". If the subnetwork is located in a Shared VPC network, you must use the complete URL.',
        ),
      ),
      tempLocation: v.pipe(
        v.string(),
        v.description(
          'The Cloud Storage path to use for temporary files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
        ),
      ),
      workerRegion: v.pipe(
        v.string(),
        v.description(
          'The Compute Engine region (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1". Mutually exclusive with worker_zone. If neither worker_region nor worker_zone is specified, default to the control plane\'s region.',
        ),
      ),
      workerZone: v.pipe(
        v.string(),
        v.description(
          'The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane\'s region is chosen based on available capacity. If both `worker_zone` and `zone` are set, `worker_zone` takes precedence.',
        ),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'The Compute Engine [availability zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones) for launching worker instances to run your pipeline. In the future, worker_zone will take precedence.',
        ),
      ),
    }),
  ),
  v.description('The environment values to set at runtime.'),
)

export type GoogleCloudDatapipelinesV1RuntimeEnvironment = v.InferOutput<
  typeof GoogleCloudDatapipelinesV1RuntimeEnvironmentSchema
>

export const GoogleCloudDatapipelinesV1LaunchTemplateParametersSchema = v.pipe(
  v.partial(
    v.object({
      environment: v.pipe(
        GoogleCloudDatapipelinesV1RuntimeEnvironmentSchema,
        v.description('The runtime environment for the job.'),
      ),
      jobName: v.pipe(
        v.string(),
        v.description('Required. The job name to use for the created job.'),
      ),
      parameters: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The runtime parameters to pass to the job.'),
      ),
      transformNameMapping: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job. Only applicable when updating a pipeline.',
        ),
      ),
      update: v.pipe(
        v.boolean(),
        v.description(
          'If set, replace the existing pipeline with the name specified by jobName with this pipeline, preserving state.',
        ),
      ),
    }),
  ),
  v.description('Parameters to provide to the template being launched.'),
)

export type GoogleCloudDatapipelinesV1LaunchTemplateParameters = v.InferOutput<
  typeof GoogleCloudDatapipelinesV1LaunchTemplateParametersSchema
>

export const GoogleCloudDatapipelinesV1LaunchTemplateRequestSchema = v.pipe(
  v.partial(
    v.object({
      gcsPath: v.pipe(
        v.string(),
        v.description(
          "A Cloud Storage path to the template from which to create the job. Must be a valid Cloud Storage URL, beginning with 'gs://'.",
        ),
      ),
      launchParameters: v.pipe(
        GoogleCloudDatapipelinesV1LaunchTemplateParametersSchema,
        v.description(
          'The parameters of the template to launch. This should be part of the body of the POST request.',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) to which to direct the request.',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('Required. The ID of the Cloud Platform project that the job belongs to.'),
      ),
      validateOnly: v.pipe(
        v.boolean(),
        v.description(
          'If true, the request is validated but not actually executed. Defaults to false.',
        ),
      ),
    }),
  ),
  v.description('A request to launch a template.'),
)

export type GoogleCloudDatapipelinesV1LaunchTemplateRequest = v.InferOutput<
  typeof GoogleCloudDatapipelinesV1LaunchTemplateRequestSchema
>

export const GoogleCloudDatapipelinesV1ListJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      jobs: v.pipe(
        v.array(GoogleCloudDatapipelinesV1JobSchema),
        v.description(
          'Results that were accessible to the caller. Results are always in descending order of job creation date.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListJobs'),
)

export type GoogleCloudDatapipelinesV1ListJobsResponse = v.InferOutput<
  typeof GoogleCloudDatapipelinesV1ListJobsResponseSchema
>

export const GoogleCloudDatapipelinesV1ScheduleSpecSchema = v.pipe(
  v.partial(
    v.object({
      nextJobTime: v.pipe(
        v.string(),
        v.description('Output only. When the next Scheduler job is going to run.'),
        v.metadata({ readOnly: true }),
      ),
      schedule: v.pipe(
        v.string(),
        v.description(
          'Unix-cron format of the schedule. This information is retrieved from the linked Cloud Scheduler.',
        ),
      ),
      timeZone: v.pipe(
        v.string(),
        v.description(
          'Timezone ID. This matches the timezone IDs used by the Cloud Scheduler API. If empty, UTC time is assumed.',
        ),
      ),
    }),
  ),
  v.description('Details of the schedule the pipeline runs on.'),
)

export type GoogleCloudDatapipelinesV1ScheduleSpec = v.InferOutput<
  typeof GoogleCloudDatapipelinesV1ScheduleSpecSchema
>

export const GoogleCloudDatapipelinesV1WorkloadSchema = v.pipe(
  v.partial(
    v.object({
      dataflowFlexTemplateRequest: v.pipe(
        GoogleCloudDatapipelinesV1LaunchFlexTemplateRequestSchema,
        v.description(
          'Template information and additional parameters needed to launch a Dataflow job using the flex launch API.',
        ),
      ),
      dataflowLaunchTemplateRequest: v.pipe(
        GoogleCloudDatapipelinesV1LaunchTemplateRequestSchema,
        v.description(
          'Template information and additional parameters needed to launch a Dataflow job using the standard launch API.',
        ),
      ),
    }),
  ),
  v.description('Workload details for creating the pipeline jobs.'),
)

export type GoogleCloudDatapipelinesV1Workload = v.InferOutput<
  typeof GoogleCloudDatapipelinesV1WorkloadSchema
>

export const GoogleCloudDatapipelinesV1PipelineSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. The timestamp when the pipeline was initially created. Set by the Data Pipelines service.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The display name of the pipeline. It can contain only letters ([A-Za-z]), numbers ([0-9]), hyphens (-), and underscores (_).',
        ),
      ),
      jobCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Number of jobs.'),
        v.metadata({ readOnly: true }),
      ),
      lastUpdateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. The timestamp when the pipeline was last modified. Set by the Data Pipelines service.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "The pipeline name. For example: `projects/PROJECT_ID/locations/LOCATION_ID/pipelines/PIPELINE_ID`. * `PROJECT_ID` can contain letters ([A-Za-z]), numbers ([0-9]), hyphens (-), colons (:), and periods (.). For more information, see [Identifying projects](https://cloud.google.com/resource-manager/docs/creating-managing-projects#identifying_projects). * `LOCATION_ID` is the canonical ID for the pipeline's location. The list of available locations can be obtained by calling `google.cloud.location.Locations.ListLocations`. Note that the Data Pipelines service is not available in all regions. It depends on Cloud Scheduler, an App Engine application, so it's only available in [App Engine regions](https://cloud.google.com/about/locations#region). * `PIPELINE_ID` is the ID of the pipeline. Must be unique for the selected project and location.",
        ),
      ),
      pipelineSources: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Immutable. The sources of the pipeline (for example, Dataplex). The keys and values are set by the corresponding sources during pipeline creation.',
        ),
      ),
      scheduleInfo: v.pipe(
        GoogleCloudDatapipelinesV1ScheduleSpecSchema,
        v.description(
          'Internal scheduling information for a pipeline. If this information is provided, periodic jobs will be created per the schedule. If not, users are responsible for creating jobs externally.',
        ),
      ),
      schedulerServiceAccountEmail: v.pipe(
        v.string(),
        v.description(
          'Optional. A service account email to be used with the Cloud Scheduler job. If not specified, the default compute engine service account will be used.',
        ),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'STATE_RESUMING',
          'STATE_ACTIVE',
          'STATE_STOPPING',
          'STATE_ARCHIVED',
          'STATE_PAUSED',
        ]),
        v.description(
          "Required. The state of the pipeline. When the pipeline is created, the state is set to 'PIPELINE_STATE_ACTIVE' by default. State changes can be requested by setting the state to stopping, paused, or resuming. State cannot be changed through UpdatePipeline requests.",
        ),
      ),
      type: v.pipe(
        v.picklist(['PIPELINE_TYPE_UNSPECIFIED', 'PIPELINE_TYPE_BATCH', 'PIPELINE_TYPE_STREAMING']),
        v.description(
          'Required. The type of the pipeline. This field affects the scheduling of the pipeline and the type of metrics to show for the pipeline.',
        ),
      ),
      workload: v.pipe(
        GoogleCloudDatapipelinesV1WorkloadSchema,
        v.description('Workload information for creating new jobs.'),
      ),
    }),
  ),
  v.description(
    'The main pipeline entity and all the necessary metadata for launching and managing linked jobs.',
  ),
)

export type GoogleCloudDatapipelinesV1Pipeline = v.InferOutput<
  typeof GoogleCloudDatapipelinesV1PipelineSchema
>

export const GoogleCloudDatapipelinesV1ListPipelinesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      pipelines: v.pipe(
        v.array(GoogleCloudDatapipelinesV1PipelineSchema),
        v.description(
          'Results that matched the filter criteria and were accessible to the caller. Results are always in descending order of pipeline creation date.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListPipelines.'),
)

export type GoogleCloudDatapipelinesV1ListPipelinesResponse = v.InferOutput<
  typeof GoogleCloudDatapipelinesV1ListPipelinesResponseSchema
>

export const GoogleCloudDatapipelinesV1RunPipelineRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for RunPipeline'),
)

export type GoogleCloudDatapipelinesV1RunPipelineRequest = v.InferOutput<
  typeof GoogleCloudDatapipelinesV1RunPipelineRequestSchema
>

export const GoogleCloudDatapipelinesV1RunPipelineResponseSchema = v.pipe(
  v.partial(
    v.object({
      job: v.pipe(
        GoogleCloudDatapipelinesV1JobSchema,
        v.description('Job that was created as part of RunPipeline operation.'),
      ),
    }),
  ),
  v.description('Response message for RunPipeline'),
)

export type GoogleCloudDatapipelinesV1RunPipelineResponse = v.InferOutput<
  typeof GoogleCloudDatapipelinesV1RunPipelineResponseSchema
>

export const GoogleCloudDatapipelinesV1StopPipelineRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for StopPipeline.'),
)

export type GoogleCloudDatapipelinesV1StopPipelineRequest = v.InferOutput<
  typeof GoogleCloudDatapipelinesV1StopPipelineRequestSchema
>

export const GoogleProtobufEmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleCloudDatapipelinesV1PipelineSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleProtobufEmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: GoogleCloudDatapipelinesV1PipelineSchema,
  response: GoogleCloudDatapipelinesV1PipelineSchema,
})

export const postV1NameRunHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudDatapipelinesV1RunPipelineRequestSchema,
  response: GoogleCloudDatapipelinesV1RunPipelineResponseSchema,
})

export const postV1NameStopHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudDatapipelinesV1StopPipelineRequestSchema,
  response: GoogleCloudDatapipelinesV1PipelineSchema,
})

export const getV1ParentJobsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudDatapipelinesV1ListJobsResponseSchema,
})

export const getV1ParentPipelinesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudDatapipelinesV1ListPipelinesResponseSchema,
})

export const postV1ParentPipelinesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudDatapipelinesV1PipelineSchema,
  response: GoogleCloudDatapipelinesV1PipelineSchema,
})
