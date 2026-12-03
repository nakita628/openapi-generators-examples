import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleCloudDatapipelinesV1SdkVersionSchema = z
  .object({
    sdkSupportStatus: z
      .enum(['UNKNOWN', 'SUPPORTED', 'STALE', 'DEPRECATED', 'UNSUPPORTED'])
      .meta({ description: 'The support status for this SDK version.' })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'The version of the SDK used to run the job.' })
      .exactOptional(),
    versionDisplayName: z
      .string()
      .meta({ description: 'A readable string describing the version of the SDK.' })
      .exactOptional(),
  })
  .meta({ description: 'The version of the SDK used to run the job.' })

export type GoogleCloudDatapipelinesV1SdkVersion = z.infer<
  typeof GoogleCloudDatapipelinesV1SdkVersionSchema
>

export const GoogleCloudDatapipelinesV1DataflowJobDetailsSchema = z
  .object({
    currentWorkers: z
      .int32()
      .meta({
        description:
          'Output only. The current number of workers used to run the jobs. Only set to a value if the job is still running.',
        readOnly: true,
      })
      .exactOptional(),
    resourceInfo: z
      .record(z.string(), z.number())
      .meta({
        description:
          'Cached version of all the metrics of interest for the job. This value gets stored here when the job is terminated. As long as the job is running, this field is populated from the Dataflow API.',
      })
      .exactOptional(),
    sdkVersion: GoogleCloudDatapipelinesV1SdkVersionSchema.meta({
      description: 'Output only. The SDK version used to run the job.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'Pipeline job details specific to the Dataflow API. This is encapsulated here to allow for more executors to store their specific details separately.',
  })

export type GoogleCloudDatapipelinesV1DataflowJobDetails = z.infer<
  typeof GoogleCloudDatapipelinesV1DataflowJobDetailsSchema
>

export const GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironmentSchema = z
  .object({
    additionalExperiments: z
      .array(z.string())
      .meta({ description: 'Additional experiment flags for the job.' })
      .exactOptional(),
    additionalUserLabels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional user labels to be specified for the job. Keys and values must follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions). An object containing a list of key/value pairs. Example: `{ "name": "wrench", "mass": "1kg", "count": "3" }`.',
      })
      .exactOptional(),
    enableStreamingEngine: z
      .boolean()
      .meta({ description: 'Whether to enable Streaming Engine for the job.' })
      .exactOptional(),
    flexrsGoal: z
      .enum(['FLEXRS_UNSPECIFIED', 'FLEXRS_SPEED_OPTIMIZED', 'FLEXRS_COST_OPTIMIZED'])
      .meta({
        description:
          'Set FlexRS goal for the job. https://cloud.google.com/dataflow/docs/guides/flexrs',
      })
      .exactOptional(),
    ipConfiguration: z
      .enum(['WORKER_IP_UNSPECIFIED', 'WORKER_IP_PUBLIC', 'WORKER_IP_PRIVATE'])
      .meta({ description: 'Configuration for VM IPs.' })
      .exactOptional(),
    kmsKeyName: z
      .string()
      .meta({
        description:
          'Name for the Cloud KMS key for the job. Key format is: projects//locations//keyRings//cryptoKeys/',
      })
      .exactOptional(),
    machineType: z
      .string()
      .meta({
        description:
          'The machine type to use for the job. Defaults to the value from the template if not specified.',
      })
      .exactOptional(),
    maxWorkers: z
      .int32()
      .meta({
        description:
          'The maximum number of Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000.',
      })
      .exactOptional(),
    network: z
      .string()
      .meta({
        description:
          'Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
      })
      .exactOptional(),
    numWorkers: z
      .int32()
      .meta({ description: 'The initial number of Compute Engine instances for the job.' })
      .exactOptional(),
    serviceAccountEmail: z
      .string()
      .meta({ description: 'The email address of the service account to run the job as.' })
      .exactOptional(),
    subnetwork: z
      .string()
      .meta({
        description:
          'Subnetwork to which VMs will be assigned, if desired. You can specify a subnetwork using either a complete URL or an abbreviated path. Expected to be of the form "https://www.googleapis.com/compute/v1/projects/HOST_PROJECT_ID/regions/REGION/subnetworks/SUBNETWORK" or "regions/REGION/subnetworks/SUBNETWORK". If the subnetwork is located in a Shared VPC network, you must use the complete URL.',
      })
      .exactOptional(),
    tempLocation: z
      .string()
      .meta({
        description:
          'The Cloud Storage path to use for temporary files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
      })
      .exactOptional(),
    workerRegion: z
      .string()
      .meta({
        description:
          'The Compute Engine region (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1". Mutually exclusive with worker_zone. If neither worker_region nor worker_zone is specified, defaults to the control plane region.',
      })
      .exactOptional(),
    workerZone: z
      .string()
      .meta({
        description:
          'The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane region is chosen based on available capacity. If both `worker_zone` and `zone` are set, `worker_zone` takes precedence.',
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'The Compute Engine [availability zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones) for launching worker instances to run your pipeline. In the future, worker_zone will take precedence.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The environment values to be set at runtime for a Flex Template.' })

export type GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironment = z.infer<
  typeof GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironmentSchema
>

export const GoogleRpcStatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type GoogleRpcStatus = z.infer<typeof GoogleRpcStatusSchema>

export const GoogleCloudDatapipelinesV1JobSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time of job creation.', readOnly: true })
      .exactOptional(),
    dataflowJobDetails: GoogleCloudDatapipelinesV1DataflowJobDetailsSchema.meta({
      description: 'All the details that are specific to a Dataflow job.',
    }).exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'Output only. The time of job termination. This is absent if the job is still running.',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Output only. The internal ID for the job.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Required. The fully qualified resource name for the job.' })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'STATE_PENDING',
        'STATE_RUNNING',
        'STATE_DONE',
        'STATE_FAILED',
        'STATE_CANCELLED',
      ])
      .meta({ description: 'The current state of the job.' })
      .exactOptional(),
    status: GoogleRpcStatusSchema.meta({
      description:
        'Status capturing any error code or message related to job creation or execution.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Definition of the job information maintained by the pipeline. Fields in this entity are retrieved from the executor API (e.g. Dataflow API).',
  })

export type GoogleCloudDatapipelinesV1Job = z.infer<typeof GoogleCloudDatapipelinesV1JobSchema>

export const GoogleCloudDatapipelinesV1LaunchFlexTemplateParameterSchema = z
  .object({
    containerSpecGcsPath: z
      .string()
      .meta({
        description:
          'Cloud Storage path to a file with a JSON-serialized ContainerSpec as content.',
      })
      .exactOptional(),
    environment: GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironmentSchema.meta({
      description: 'The runtime environment for the Flex Template job.',
    }).exactOptional(),
    jobName: z
      .string()
      .meta({
        description:
          'Required. The job name to use for the created job. For an update job request, the job name should be the same as the existing running job.',
      })
      .exactOptional(),
    launchOptions: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Launch options for this Flex Template job. This is a common set of options across languages and templates. This should not be used to pass job parameters.',
      })
      .exactOptional(),
    parameters: z
      .record(z.string(), z.string())
      .meta({ description: 'The parameters for the Flex Template. Example: `{"num_workers":"5"}`' })
      .exactOptional(),
    transformNameMappings: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Use this to pass transform name mappings for streaming update jobs. Example: `{"oldTransformName":"newTransformName",...}`',
      })
      .exactOptional(),
    update: z
      .boolean()
      .meta({
        description:
          'Set this to true if you are sending a request to update a running streaming job. When set, the job name should be the same as the running job.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Launch Flex Template parameter.' })

export type GoogleCloudDatapipelinesV1LaunchFlexTemplateParameter = z.infer<
  typeof GoogleCloudDatapipelinesV1LaunchFlexTemplateParameterSchema
>

export const GoogleCloudDatapipelinesV1LaunchFlexTemplateRequestSchema = z
  .object({
    launchParameter: GoogleCloudDatapipelinesV1LaunchFlexTemplateParameterSchema.meta({
      description: 'Required. Parameter to launch a job from a Flex Template.',
    }).exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Required. The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) to which to direct the request. For example, `us-central1`, `us-west1`.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description: 'Required. The ID of the Cloud Platform project that the job belongs to.',
      })
      .exactOptional(),
    validateOnly: z
      .boolean()
      .meta({
        description:
          'If true, the request is validated but not actually executed. Defaults to false.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to launch a Dataflow job from a Flex Template.' })

export type GoogleCloudDatapipelinesV1LaunchFlexTemplateRequest = z.infer<
  typeof GoogleCloudDatapipelinesV1LaunchFlexTemplateRequestSchema
>

export const GoogleCloudDatapipelinesV1RuntimeEnvironmentSchema = z
  .object({
    additionalExperiments: z
      .array(z.string())
      .meta({ description: 'Additional experiment flags for the job.' })
      .exactOptional(),
    additionalUserLabels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional user labels to be specified for the job. Keys and values should follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) page. An object containing a list of key/value pairs. Example: { "name": "wrench", "mass": "1kg", "count": "3" }.',
      })
      .exactOptional(),
    bypassTempDirValidation: z
      .boolean()
      .meta({
        description:
          "Whether to bypass the safety checks for the job's temporary directory. Use with caution.",
      })
      .exactOptional(),
    enableStreamingEngine: z
      .boolean()
      .meta({ description: 'Whether to enable Streaming Engine for the job.' })
      .exactOptional(),
    ipConfiguration: z
      .enum(['WORKER_IP_UNSPECIFIED', 'WORKER_IP_PUBLIC', 'WORKER_IP_PRIVATE'])
      .meta({ description: 'Configuration for VM IPs.' })
      .exactOptional(),
    kmsKeyName: z
      .string()
      .meta({
        description:
          'Name for the Cloud KMS key for the job. The key format is: projects//locations//keyRings//cryptoKeys/',
      })
      .exactOptional(),
    machineType: z
      .string()
      .meta({
        description:
          'The machine type to use for the job. Defaults to the value from the template if not specified.',
      })
      .exactOptional(),
    maxWorkers: z
      .int32()
      .meta({
        description:
          'The maximum number of Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000.',
      })
      .exactOptional(),
    network: z
      .string()
      .meta({
        description:
          'Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
      })
      .exactOptional(),
    numWorkers: z
      .int32()
      .meta({ description: 'The initial number of Compute Engine instances for the job.' })
      .exactOptional(),
    serviceAccountEmail: z
      .string()
      .meta({ description: 'The email address of the service account to run the job as.' })
      .exactOptional(),
    subnetwork: z
      .string()
      .meta({
        description:
          'Subnetwork to which VMs will be assigned, if desired. You can specify a subnetwork using either a complete URL or an abbreviated path. Expected to be of the form "https://www.googleapis.com/compute/v1/projects/HOST_PROJECT_ID/regions/REGION/subnetworks/SUBNETWORK" or "regions/REGION/subnetworks/SUBNETWORK". If the subnetwork is located in a Shared VPC network, you must use the complete URL.',
      })
      .exactOptional(),
    tempLocation: z
      .string()
      .meta({
        description:
          'The Cloud Storage path to use for temporary files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
      })
      .exactOptional(),
    workerRegion: z
      .string()
      .meta({
        description:
          'The Compute Engine region (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1". Mutually exclusive with worker_zone. If neither worker_region nor worker_zone is specified, default to the control plane\'s region.',
      })
      .exactOptional(),
    workerZone: z
      .string()
      .meta({
        description:
          'The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane\'s region is chosen based on available capacity. If both `worker_zone` and `zone` are set, `worker_zone` takes precedence.',
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'The Compute Engine [availability zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones) for launching worker instances to run your pipeline. In the future, worker_zone will take precedence.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The environment values to set at runtime.' })

export type GoogleCloudDatapipelinesV1RuntimeEnvironment = z.infer<
  typeof GoogleCloudDatapipelinesV1RuntimeEnvironmentSchema
>

export const GoogleCloudDatapipelinesV1LaunchTemplateParametersSchema = z
  .object({
    environment: GoogleCloudDatapipelinesV1RuntimeEnvironmentSchema.meta({
      description: 'The runtime environment for the job.',
    }).exactOptional(),
    jobName: z
      .string()
      .meta({ description: 'Required. The job name to use for the created job.' })
      .exactOptional(),
    parameters: z
      .record(z.string(), z.string())
      .meta({ description: 'The runtime parameters to pass to the job.' })
      .exactOptional(),
    transformNameMapping: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job. Only applicable when updating a pipeline.',
      })
      .exactOptional(),
    update: z
      .boolean()
      .meta({
        description:
          'If set, replace the existing pipeline with the name specified by jobName with this pipeline, preserving state.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Parameters to provide to the template being launched.' })

export type GoogleCloudDatapipelinesV1LaunchTemplateParameters = z.infer<
  typeof GoogleCloudDatapipelinesV1LaunchTemplateParametersSchema
>

export const GoogleCloudDatapipelinesV1LaunchTemplateRequestSchema = z
  .object({
    gcsPath: z
      .string()
      .meta({
        description:
          "A Cloud Storage path to the template from which to create the job. Must be a valid Cloud Storage URL, beginning with 'gs://'.",
      })
      .exactOptional(),
    launchParameters: GoogleCloudDatapipelinesV1LaunchTemplateParametersSchema.meta({
      description:
        'The parameters of the template to launch. This should be part of the body of the POST request.',
    }).exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) to which to direct the request.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description: 'Required. The ID of the Cloud Platform project that the job belongs to.',
      })
      .exactOptional(),
    validateOnly: z
      .boolean()
      .meta({
        description:
          'If true, the request is validated but not actually executed. Defaults to false.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to launch a template.' })

export type GoogleCloudDatapipelinesV1LaunchTemplateRequest = z.infer<
  typeof GoogleCloudDatapipelinesV1LaunchTemplateRequestSchema
>

export const GoogleCloudDatapipelinesV1ListJobsResponseSchema = z
  .object({
    jobs: z
      .array(GoogleCloudDatapipelinesV1JobSchema)
      .meta({
        description:
          'Results that were accessible to the caller. Results are always in descending order of job creation date.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListJobs' })

export type GoogleCloudDatapipelinesV1ListJobsResponse = z.infer<
  typeof GoogleCloudDatapipelinesV1ListJobsResponseSchema
>

export const GoogleCloudDatapipelinesV1ScheduleSpecSchema = z
  .object({
    nextJobTime: z
      .string()
      .meta({
        description: 'Output only. When the next Scheduler job is going to run.',
        readOnly: true,
      })
      .exactOptional(),
    schedule: z
      .string()
      .meta({
        description:
          'Unix-cron format of the schedule. This information is retrieved from the linked Cloud Scheduler.',
      })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          'Timezone ID. This matches the timezone IDs used by the Cloud Scheduler API. If empty, UTC time is assumed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of the schedule the pipeline runs on.' })

export type GoogleCloudDatapipelinesV1ScheduleSpec = z.infer<
  typeof GoogleCloudDatapipelinesV1ScheduleSpecSchema
>

export const GoogleCloudDatapipelinesV1WorkloadSchema = z
  .object({
    dataflowFlexTemplateRequest: GoogleCloudDatapipelinesV1LaunchFlexTemplateRequestSchema.meta({
      description:
        'Template information and additional parameters needed to launch a Dataflow job using the flex launch API.',
    }).exactOptional(),
    dataflowLaunchTemplateRequest: GoogleCloudDatapipelinesV1LaunchTemplateRequestSchema.meta({
      description:
        'Template information and additional parameters needed to launch a Dataflow job using the standard launch API.',
    }).exactOptional(),
  })
  .meta({ description: 'Workload details for creating the pipeline jobs.' })

export type GoogleCloudDatapipelinesV1Workload = z.infer<
  typeof GoogleCloudDatapipelinesV1WorkloadSchema
>

export const GoogleCloudDatapipelinesV1PipelineSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description:
          'Output only. Immutable. The timestamp when the pipeline was initially created. Set by the Data Pipelines service.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The display name of the pipeline. It can contain only letters ([A-Za-z]), numbers ([0-9]), hyphens (-), and underscores (_).',
      })
      .exactOptional(),
    jobCount: z
      .int32()
      .meta({ description: 'Output only. Number of jobs.', readOnly: true })
      .exactOptional(),
    lastUpdateTime: z
      .string()
      .meta({
        description:
          'Output only. Immutable. The timestamp when the pipeline was last modified. Set by the Data Pipelines service.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The pipeline name. For example: `projects/PROJECT_ID/locations/LOCATION_ID/pipelines/PIPELINE_ID`. * `PROJECT_ID` can contain letters ([A-Za-z]), numbers ([0-9]), hyphens (-), colons (:), and periods (.). For more information, see [Identifying projects](https://cloud.google.com/resource-manager/docs/creating-managing-projects#identifying_projects). * `LOCATION_ID` is the canonical ID for the pipeline's location. The list of available locations can be obtained by calling `google.cloud.location.Locations.ListLocations`. Note that the Data Pipelines service is not available in all regions. It depends on Cloud Scheduler, an App Engine application, so it's only available in [App Engine regions](https://cloud.google.com/about/locations#region). * `PIPELINE_ID` is the ID of the pipeline. Must be unique for the selected project and location.",
      })
      .exactOptional(),
    pipelineSources: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Immutable. The sources of the pipeline (for example, Dataplex). The keys and values are set by the corresponding sources during pipeline creation.',
      })
      .exactOptional(),
    scheduleInfo: GoogleCloudDatapipelinesV1ScheduleSpecSchema.meta({
      description:
        'Internal scheduling information for a pipeline. If this information is provided, periodic jobs will be created per the schedule. If not, users are responsible for creating jobs externally.',
    }).exactOptional(),
    schedulerServiceAccountEmail: z
      .string()
      .meta({
        description:
          'Optional. A service account email to be used with the Cloud Scheduler job. If not specified, the default compute engine service account will be used.',
      })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'STATE_RESUMING',
        'STATE_ACTIVE',
        'STATE_STOPPING',
        'STATE_ARCHIVED',
        'STATE_PAUSED',
      ])
      .meta({
        description:
          "Required. The state of the pipeline. When the pipeline is created, the state is set to 'PIPELINE_STATE_ACTIVE' by default. State changes can be requested by setting the state to stopping, paused, or resuming. State cannot be changed through UpdatePipeline requests.",
      })
      .exactOptional(),
    type: z
      .enum(['PIPELINE_TYPE_UNSPECIFIED', 'PIPELINE_TYPE_BATCH', 'PIPELINE_TYPE_STREAMING'])
      .meta({
        description:
          'Required. The type of the pipeline. This field affects the scheduling of the pipeline and the type of metrics to show for the pipeline.',
      })
      .exactOptional(),
    workload: GoogleCloudDatapipelinesV1WorkloadSchema.meta({
      description: 'Workload information for creating new jobs.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The main pipeline entity and all the necessary metadata for launching and managing linked jobs.',
  })

export type GoogleCloudDatapipelinesV1Pipeline = z.infer<
  typeof GoogleCloudDatapipelinesV1PipelineSchema
>

export const GoogleCloudDatapipelinesV1ListPipelinesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    pipelines: z
      .array(GoogleCloudDatapipelinesV1PipelineSchema)
      .meta({
        description:
          'Results that matched the filter criteria and were accessible to the caller. Results are always in descending order of pipeline creation date.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListPipelines.' })

export type GoogleCloudDatapipelinesV1ListPipelinesResponse = z.infer<
  typeof GoogleCloudDatapipelinesV1ListPipelinesResponseSchema
>

export const GoogleCloudDatapipelinesV1RunPipelineRequestSchema = z
  .object({})
  .meta({ description: 'Request message for RunPipeline' })

export type GoogleCloudDatapipelinesV1RunPipelineRequest = z.infer<
  typeof GoogleCloudDatapipelinesV1RunPipelineRequestSchema
>

export const GoogleCloudDatapipelinesV1RunPipelineResponseSchema = z
  .object({
    job: GoogleCloudDatapipelinesV1JobSchema.meta({
      description: 'Job that was created as part of RunPipeline operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message for RunPipeline' })

export type GoogleCloudDatapipelinesV1RunPipelineResponse = z.infer<
  typeof GoogleCloudDatapipelinesV1RunPipelineResponseSchema
>

export const GoogleCloudDatapipelinesV1StopPipelineRequestSchema = z
  .object({})
  .meta({ description: 'Request message for StopPipeline.' })

export type GoogleCloudDatapipelinesV1StopPipelineRequest = z.infer<
  typeof GoogleCloudDatapipelinesV1StopPipelineRequestSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleCloudDatapipelinesV1PipelineSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleProtobufEmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: GoogleCloudDatapipelinesV1PipelineSchema,
  response: GoogleCloudDatapipelinesV1PipelineSchema,
})

export const postV1NameRunHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDatapipelinesV1RunPipelineRequestSchema,
  response: GoogleCloudDatapipelinesV1RunPipelineResponseSchema,
})

export const postV1NameStopHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDatapipelinesV1StopPipelineRequestSchema,
  response: GoogleCloudDatapipelinesV1PipelineSchema,
})

export const getV1ParentJobsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDatapipelinesV1ListJobsResponseSchema,
})

export const getV1ParentPipelinesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDatapipelinesV1ListPipelinesResponseSchema,
})

export const postV1ParentPipelinesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudDatapipelinesV1PipelineSchema,
  response: GoogleCloudDatapipelinesV1PipelineSchema,
})
