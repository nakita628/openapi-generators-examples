import { defineHandler } from 'hono/factory'
import * as z from 'zod'

type PositionType = {
  byteOffset?: string
  concatPosition?: z.infer<typeof ConcatPositionSchema>
  end?: boolean
  key?: string
  recordIndex?: string
  shufflePosition?: string
}

export const PositionSchema: z.ZodType<PositionType> = z
  .object({
    byteOffset: z.string().meta({ description: 'Position is a byte offset.' }).exactOptional(),
    concatPosition: z
      .lazy(() => ConcatPositionSchema)
      .meta({ description: 'CloudPosition is a concat position.' })
      .exactOptional(),
    end: z
      .boolean()
      .meta({
        description:
          'Position is past all other positions. Also useful for the end position of an unbounded range.',
      })
      .exactOptional(),
    key: z
      .string()
      .meta({ description: 'Position is a string key, ordered lexicographically.' })
      .exactOptional(),
    recordIndex: z.string().meta({ description: 'Position is a record index.' }).exactOptional(),
    shufflePosition: z
      .string()
      .meta({
        description:
          'CloudPosition is a base64 encoded BatchShufflePosition (with FIXED sharding).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Position defines a position within a collection of data. The value can be either the end position, a key (used with ordered collections), a byte offset, or a record index.',
  })

export type Position = z.infer<typeof PositionSchema>

type ConcatPositionType = { index?: number; position?: z.infer<typeof PositionSchema> }

export const ConcatPositionSchema: z.ZodType<ConcatPositionType> = z
  .object({
    index: z.int32().meta({ description: 'Index of the inner source.' }).exactOptional(),
    position: z
      .lazy(() => PositionSchema)
      .meta({ description: 'Position within the inner source.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A position that encapsulates an inner position and an index for the inner position. A ConcatPosition can be used by a reader of a source that encapsulates a set of other sources.',
  })

export type ConcatPosition = z.infer<typeof ConcatPositionSchema>

export const ApproximateProgressSchema = z
  .object({
    percentComplete: z.float32().meta({ description: 'Obsolete.' }).exactOptional(),
    position: PositionSchema.meta({ description: 'Obsolete.' }).exactOptional(),
    remainingTime: z.string().meta({ description: 'Obsolete.' }).exactOptional(),
  })
  .meta({
    description: 'Obsolete in favor of ApproximateReportedProgress and ApproximateSplitRequest.',
  })

export type ApproximateProgress = z.infer<typeof ApproximateProgressSchema>

export const ReportedParallelismSchema = z
  .object({
    isInfinite: z
      .boolean()
      .meta({
        description:
          'Specifies whether the parallelism is infinite. If true, "value" is ignored. Infinite parallelism means the service will assume that the work item can always be split into more non-empty work items by dynamic splitting. This is a work-around for lack of support for infinity by the current JSON-based Java RPC stack.',
      })
      .exactOptional(),
    value: z
      .number()
      .meta({ description: 'Specifies the level of parallelism in case it is finite.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents the level of parallelism in a WorkItem's input, reported by the worker.",
  })

export type ReportedParallelism = z.infer<typeof ReportedParallelismSchema>

export const ApproximateReportedProgressSchema = z
  .object({
    consumedParallelism: ReportedParallelismSchema.meta({
      description:
        'Total amount of parallelism in the portion of input of this task that has already been consumed and is no longer active. In the first two examples above (see remaining_parallelism), the value should be 29 or 2 respectively. The sum of remaining_parallelism and consumed_parallelism should equal the total amount of parallelism in this work item. If specified, must be finite.',
    }).exactOptional(),
    fractionConsumed: z
      .number()
      .meta({
        description:
          'Completion as fraction of the input consumed, from 0.0 (beginning, nothing consumed), to 1.0 (end of the input, entire input consumed).',
      })
      .exactOptional(),
    position: PositionSchema.meta({
      description: 'A Position within the work to represent a progress.',
    }).exactOptional(),
    remainingParallelism: ReportedParallelismSchema.meta({
      description:
        'Total amount of parallelism in the input of this task that remains, (i.e. can be delegated to this task and any new tasks via dynamic splitting). Always at least 1 for non-finished work items and 0 for finished. "Amount of parallelism" refers to how many non-empty parts of the input can be read in parallel. This does not necessarily equal number of records. An input that can be read in parallel down to the individual records is called "perfectly splittable". An example of non-perfectly parallelizable input is a block-compressed file format where a block of records has to be read as a whole, but different blocks can be read in parallel. Examples: * If we are processing record #30 (starting at 1) out of 50 in a perfectly splittable 50-record input, this value should be 21 (20 remaining + 1 current). * If we are reading through block 3 in a block-compressed file consisting of 5 blocks, this value should be 3 (since blocks 4 and 5 can be processed in parallel by new tasks via dynamic splitting and the current task remains processing block 3). * If we are reading through the last block in a block-compressed file, or reading or processing the last record in a perfectly splittable input, this value should be 1, because apart from the current task, no additional remainder can be split off.',
    }).exactOptional(),
  })
  .meta({ description: 'A progress measurement of a WorkItem by a worker.' })

export type ApproximateReportedProgress = z.infer<typeof ApproximateReportedProgressSchema>

export const ApproximateSplitRequestSchema = z
  .object({
    fractionConsumed: z
      .number()
      .meta({
        description:
          'A fraction at which to split the work item, from 0.0 (beginning of the input) to 1.0 (end of the input).',
      })
      .exactOptional(),
    fractionOfRemainder: z
      .number()
      .meta({
        description:
          'The fraction of the remainder of work to split the work item at, from 0.0 (split at the current position) to 1.0 (end of the input).',
      })
      .exactOptional(),
    position: PositionSchema.meta({
      description: 'A Position at which to split the work item.',
    }).exactOptional(),
  })
  .meta({
    description: 'A suggestion by the service to the worker to dynamically split the WorkItem.',
  })

export type ApproximateSplitRequest = z.infer<typeof ApproximateSplitRequestSchema>

export const ParameterSchema = z
  .object({
    key: z.string().meta({ description: 'Key or name for this parameter.' }).exactOptional(),
    value: z.any().meta({ description: 'Value for this parameter.' }).exactOptional(),
  })
  .meta({ description: 'Structured data associated with this message.' })

export type Parameter = z.infer<typeof ParameterSchema>

export const StructuredMessageSchema = z
  .object({
    messageKey: z
      .string()
      .meta({
        description:
          'Identifier for this message type. Used by external systems to internationalize or personalize message.',
      })
      .exactOptional(),
    messageText: z
      .string()
      .meta({ description: 'Human-readable version of message.' })
      .exactOptional(),
    parameters: z
      .array(ParameterSchema)
      .meta({ description: 'The structured data associated with this message.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A rich message format, including a human readable string, a key for identifying the message, and structured data associated with the message for programmatic consumption.',
  })

export type StructuredMessage = z.infer<typeof StructuredMessageSchema>

export const AutoscalingEventSchema = z
  .object({
    currentNumWorkers: z
      .string()
      .meta({ description: 'The current number of workers the job has.' })
      .exactOptional(),
    description: StructuredMessageSchema.meta({
      description:
        'A message describing why the system decided to adjust the current number of workers, why it failed, or why the system decided to not make any changes to the number of workers.',
    }).exactOptional(),
    eventType: z
      .enum([
        'TYPE_UNKNOWN',
        'TARGET_NUM_WORKERS_CHANGED',
        'CURRENT_NUM_WORKERS_CHANGED',
        'ACTUATION_FAILURE',
        'NO_CHANGE',
      ])
      .meta({ description: 'The type of autoscaling event to report.' })
      .exactOptional(),
    targetNumWorkers: z
      .string()
      .meta({ description: 'The target number of workers the worker pool wants to resize to use.' })
      .exactOptional(),
    time: z
      .string()
      .meta({
        description:
          'The time this event was emitted to indicate a new target or current num_workers value.',
      })
      .exactOptional(),
    workerPool: z
      .string()
      .meta({ description: 'A short and friendly name for the worker pool this event refers to.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A structured message reporting an autoscaling decision made by the Dataflow service.',
  })

export type AutoscalingEvent = z.infer<typeof AutoscalingEventSchema>

export const AutoscalingSettingsSchema = z
  .object({
    algorithm: z
      .enum([
        'AUTOSCALING_ALGORITHM_UNKNOWN',
        'AUTOSCALING_ALGORITHM_NONE',
        'AUTOSCALING_ALGORITHM_BASIC',
      ])
      .meta({ description: 'The algorithm to use for autoscaling.' })
      .exactOptional(),
    maxNumWorkers: z
      .int32()
      .meta({ description: 'The maximum number of workers to cap scaling at.' })
      .exactOptional(),
  })
  .meta({ description: 'Settings for WorkerPool autoscaling.' })

export type AutoscalingSettings = z.infer<typeof AutoscalingSettingsSchema>

export const BigQueryIODetailsSchema = z
  .object({
    dataset: z
      .string()
      .meta({ description: 'Dataset accessed in the connection.' })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'Project accessed in the connection.' })
      .exactOptional(),
    query: z
      .string()
      .meta({ description: 'Query used to access data in the connection.' })
      .exactOptional(),
    table: z.string().meta({ description: 'Table accessed in the connection.' }).exactOptional(),
  })
  .meta({ description: 'Metadata for a BigQuery connector used by the job.' })

export type BigQueryIODetails = z.infer<typeof BigQueryIODetailsSchema>

export const BigTableIODetailsSchema = z
  .object({
    instanceId: z
      .string()
      .meta({ description: 'InstanceId accessed in the connection.' })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'ProjectId accessed in the connection.' })
      .exactOptional(),
    tableId: z
      .string()
      .meta({ description: 'TableId accessed in the connection.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for a Cloud Bigtable connector used by the job.' })

export type BigTableIODetails = z.infer<typeof BigTableIODetailsSchema>

export const CPUTimeSchema = z
  .object({
    rate: z
      .number()
      .meta({
        description:
          'Average CPU utilization rate (% non-idle cpu / second) since previous sample.',
      })
      .exactOptional(),
    timestamp: z.string().meta({ description: 'Timestamp of the measurement.' }).exactOptional(),
    totalMs: z
      .string()
      .meta({
        description:
          'Total active CPU time across all cores (ie., non-idle) in milliseconds since start-up.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Modeled after information exposed by /proc/stat.' })

export type CPUTime = z.infer<typeof CPUTimeSchema>

export const ComponentSourceSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Dataflow service generated name for this source.' })
      .exactOptional(),
    originalTransformOrCollection: z
      .string()
      .meta({
        description:
          'User name for the original user transform or collection with which this source is most closely associated.',
      })
      .exactOptional(),
    userName: z
      .string()
      .meta({
        description: 'Human-readable name for this transform; may be user or system generated.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Description of an interstitial value between transforms in an execution stage.',
  })

export type ComponentSource = z.infer<typeof ComponentSourceSchema>

export const ComponentTransformSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Dataflow service generated name for this source.' })
      .exactOptional(),
    originalTransform: z
      .string()
      .meta({
        description:
          'User name for the original user transform with which this transform is most closely associated.',
      })
      .exactOptional(),
    userName: z
      .string()
      .meta({
        description: 'Human-readable name for this transform; may be user or system generated.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Description of a transform executed as part of an execution stage.' })

export type ComponentTransform = z.infer<typeof ComponentTransformSchema>

export const CustomSourceLocationSchema = z
  .object({
    stateful: z.boolean().meta({ description: 'Whether this source is stateful.' }).exactOptional(),
  })
  .meta({ description: 'Identifies the location of a custom souce.' })

export type CustomSourceLocation = z.infer<typeof CustomSourceLocationSchema>

export const PubsubLocationSchema = z
  .object({
    dropLateData: z
      .boolean()
      .meta({ description: 'Indicates whether the pipeline allows late-arriving data.' })
      .exactOptional(),
    idLabel: z
      .string()
      .meta({
        description:
          'If set, contains a pubsub label from which to extract record ids. If left empty, record deduplication will be strictly best effort.',
      })
      .exactOptional(),
    subscription: z
      .string()
      .meta({
        description:
          'A pubsub subscription, in the form of "pubsub.googleapis.com/subscriptions//"',
      })
      .exactOptional(),
    timestampLabel: z
      .string()
      .meta({
        description:
          'If set, contains a pubsub label from which to extract record timestamps. If left empty, record timestamps will be generated upon arrival.',
      })
      .exactOptional(),
    topic: z
      .string()
      .meta({ description: 'A pubsub topic, in the form of "pubsub.googleapis.com/topics//"' })
      .exactOptional(),
    trackingSubscription: z
      .string()
      .meta({
        description:
          'If set, specifies the pubsub subscription that will be used for tracking custom time timestamps for watermark estimation.',
      })
      .exactOptional(),
    withAttributes: z
      .boolean()
      .meta({ description: 'If true, then the client has requested to get pubsub attributes.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Identifies a pubsub location to use for transferring data into or out of a streaming Dataflow job.',
  })

export type PubsubLocation = z.infer<typeof PubsubLocationSchema>

export const StreamingSideInputLocationSchema = z
  .object({
    stateFamily: z
      .string()
      .meta({ description: 'Identifies the state family where this side input is stored.' })
      .exactOptional(),
    tag: z
      .string()
      .meta({
        description: 'Identifies the particular side input within the streaming Dataflow job.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Identifies the location of a streaming side input.' })

export type StreamingSideInputLocation = z.infer<typeof StreamingSideInputLocationSchema>

export const StreamingStageLocationSchema = z
  .object({
    streamId: z
      .string()
      .meta({ description: 'Identifies the particular stream within the streaming Dataflow job.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Identifies the location of a streaming computation stage, for stage-to-stage communication.',
  })

export type StreamingStageLocation = z.infer<typeof StreamingStageLocationSchema>

export const StreamLocationSchema = z
  .object({
    customSourceLocation: CustomSourceLocationSchema.meta({
      description: 'The stream is a custom source.',
    }).exactOptional(),
    pubsubLocation: PubsubLocationSchema.meta({
      description: 'The stream is a pubsub stream.',
    }).exactOptional(),
    sideInputLocation: StreamingSideInputLocationSchema.meta({
      description: 'The stream is a streaming side input.',
    }).exactOptional(),
    streamingStageLocation: StreamingStageLocationSchema.meta({
      description:
        'The stream is part of another computation within the current streaming Dataflow job.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Describes a stream of data, either as input to be processed or as output of a streaming Dataflow job.',
  })

export type StreamLocation = z.infer<typeof StreamLocationSchema>

export const KeyRangeLocationSchema = z
  .object({
    dataDisk: z
      .string()
      .meta({
        description:
          'The name of the data disk where data for this range is stored. This name is local to the Google Cloud Platform project and uniquely identifies the disk within that project, for example "myproject-1014-104817-4c2-harness-0-disk-1".',
      })
      .exactOptional(),
    deliveryEndpoint: z
      .string()
      .meta({
        description:
          'The physical location of this range assignment to be used for streaming computation cross-worker message delivery.',
      })
      .exactOptional(),
    deprecatedPersistentDirectory: z
      .string()
      .meta({
        description:
          'DEPRECATED. The location of the persistent state for this range, as a persistent directory in the worker local filesystem.',
      })
      .exactOptional(),
    end: z.string().meta({ description: 'The end (exclusive) of the key range.' }).exactOptional(),
    start: z
      .string()
      .meta({ description: 'The start (inclusive) of the key range.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Location information for a specific key-range of a sharded computation. Currently we only support UTF-8 character splits to simplify encoding into JSON.',
  })

export type KeyRangeLocation = z.infer<typeof KeyRangeLocationSchema>

export const StateFamilyConfigSchema = z
  .object({
    isRead: z
      .boolean()
      .meta({ description: 'If true, this family corresponds to a read operation.' })
      .exactOptional(),
    stateFamily: z.string().meta({ description: 'The state family value.' }).exactOptional(),
  })
  .meta({ description: 'State family configuration.' })

export type StateFamilyConfig = z.infer<typeof StateFamilyConfigSchema>

export const ComputationTopologySchema = z
  .object({
    computationId: z.string().meta({ description: 'The ID of the computation.' }).exactOptional(),
    inputs: z
      .array(StreamLocationSchema)
      .meta({ description: 'The inputs to the computation.' })
      .exactOptional(),
    keyRanges: z
      .array(KeyRangeLocationSchema)
      .meta({ description: 'The key ranges processed by the computation.' })
      .exactOptional(),
    outputs: z
      .array(StreamLocationSchema)
      .meta({ description: 'The outputs from the computation.' })
      .exactOptional(),
    stateFamilies: z
      .array(StateFamilyConfigSchema)
      .meta({ description: 'The state family values.' })
      .exactOptional(),
    systemStageName: z.string().meta({ description: 'The system stage name.' }).exactOptional(),
  })
  .meta({ description: 'All configuration data for a particular Computation.' })

export type ComputationTopology = z.infer<typeof ComputationTopologySchema>

export const FlexTemplateRuntimeEnvironmentSchema = z
  .object({
    additionalExperiments: z
      .array(z.string())
      .meta({ description: 'Additional experiment flags for the job.' })
      .exactOptional(),
    additionalUserLabels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Additional user labels to be specified for the job. Keys and values must follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) page. An object containing a list of "key": value pairs. Example: { "name": "wrench", "mass": "1kg", "count": "3" }.',
      })
      .exactOptional(),
    autoscalingAlgorithm: z
      .enum([
        'AUTOSCALING_ALGORITHM_UNKNOWN',
        'AUTOSCALING_ALGORITHM_NONE',
        'AUTOSCALING_ALGORITHM_BASIC',
      ])
      .meta({ description: 'The algorithm to use for autoscaling' })
      .exactOptional(),
    diskSizeGb: z.int32().meta({ description: 'Worker disk size, in gigabytes.' }).exactOptional(),
    dumpHeapOnOom: z
      .boolean()
      .meta({
        description:
          'If true, when processing time is spent almost entirely on garbage collection (GC), saves a heap dump before ending the thread or process. If false, ends the thread or process without saving a heap dump. Does not save a heap dump when the Java Virtual Machine (JVM) has an out of memory error during processing. The location of the heap file is either echoed back to the user, or the user is given the opportunity to download the heap file.',
      })
      .exactOptional(),
    enableLauncherVmSerialPortLogging: z
      .boolean()
      .meta({ description: 'If true serial port logging will be enabled for the launcher VM.' })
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
    launcherMachineType: z
      .string()
      .meta({
        description: 'The machine type to use for launching the job. The default is n1-standard-1.',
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
          'The maximum number of Google Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000.',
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
      .meta({ description: 'The initial number of Google Compute Engine instances for the job.' })
      .exactOptional(),
    saveHeapDumpsToGcsPath: z
      .string()
      .meta({
        description:
          'Cloud Storage bucket (directory) to upload heap dumps to. Enabling this field implies that `dump_heap_on_oom` is set to true.',
      })
      .exactOptional(),
    sdkContainerImage: z
      .string()
      .meta({
        description:
          "Docker registry location of container image to use for the 'worker harness. Default is the container for the version of the SDK. Note this field is only valid for portable pipelines.",
      })
      .exactOptional(),
    serviceAccountEmail: z
      .string()
      .meta({ description: 'The email address of the service account to run the job as.' })
      .exactOptional(),
    stagingLocation: z
      .string()
      .meta({
        description:
          'The Cloud Storage path for staging local files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
      })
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
  .meta({ description: 'The environment values to be set at runtime for flex template.' })

export type FlexTemplateRuntimeEnvironment = z.infer<typeof FlexTemplateRuntimeEnvironmentSchema>

export const ParameterMetadataSchema = z
  .object({
    customMetadata: z
      .record(z.string(), z.string())
      .meta({ description: 'Optional. Additional metadata for describing this parameter.' })
      .exactOptional(),
    groupName: z
      .string()
      .meta({
        description:
          'Optional. Specifies a group name for this parameter to be rendered under. Group header text will be rendered exactly as specified in this field. Only considered when parent_name is NOT provided.',
      })
      .exactOptional(),
    helpText: z
      .string()
      .meta({ description: 'Required. The help text to display for the parameter.' })
      .exactOptional(),
    isOptional: z
      .boolean()
      .meta({ description: 'Optional. Whether the parameter is optional. Defaults to false.' })
      .exactOptional(),
    label: z
      .string()
      .meta({ description: 'Required. The label to display for the parameter.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Required. The name of the parameter.' }).exactOptional(),
    paramType: z
      .enum([
        'DEFAULT',
        'TEXT',
        'GCS_READ_BUCKET',
        'GCS_WRITE_BUCKET',
        'GCS_READ_FILE',
        'GCS_WRITE_FILE',
        'GCS_READ_FOLDER',
        'GCS_WRITE_FOLDER',
        'PUBSUB_TOPIC',
        'PUBSUB_SUBSCRIPTION',
        'BIGQUERY_TABLE',
        'JAVASCRIPT_UDF_FILE',
      ])
      .meta({
        description: 'Optional. The type of the parameter. Used for selecting input picker.',
      })
      .exactOptional(),
    parentName: z
      .string()
      .meta({
        description:
          "Optional. Specifies the name of the parent parameter. Used in conjunction with 'parent_trigger_values' to make this parameter conditional (will only be rendered conditionally). Should be mappable to a ParameterMetadata.name field.",
      })
      .exactOptional(),
    parentTriggerValues: z
      .array(z.string())
      .meta({
        description:
          "Optional. The value(s) of the 'parent_name' parameter which will trigger this parameter to be shown. If left empty, ANY non-empty value in parent_name will trigger this parameter to be shown. Only considered when this parameter is conditional (when 'parent_name' has been provided).",
      })
      .exactOptional(),
    regexes: z
      .array(z.string())
      .meta({ description: 'Optional. Regexes that the parameter must match.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for a specific parameter.' })

export type ParameterMetadata = z.infer<typeof ParameterMetadataSchema>

export const TemplateMetadataSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Optional. A description of the template.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Required. The name of the template.' }).exactOptional(),
    parameters: z
      .array(ParameterMetadataSchema)
      .meta({ description: 'The parameters for the template.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata describing a template.' })

export type TemplateMetadata = z.infer<typeof TemplateMetadataSchema>

export const SDKInfoSchema = z
  .object({
    language: z
      .enum(['UNKNOWN', 'JAVA', 'PYTHON', 'GO'])
      .meta({ description: 'Required. The SDK Language.' })
      .exactOptional(),
    version: z.string().meta({ description: 'Optional. The SDK version.' }).exactOptional(),
  })
  .meta({ description: 'SDK Information.' })

export type SDKInfo = z.infer<typeof SDKInfoSchema>

export const ContainerSpecSchema = z
  .object({
    defaultEnvironment: FlexTemplateRuntimeEnvironmentSchema.meta({
      description: 'Default runtime environment for the job.',
    }).exactOptional(),
    image: z
      .string()
      .meta({ description: 'Name of the docker container image. E.g., gcr.io/project/some-image' })
      .exactOptional(),
    imageRepositoryCertPath: z
      .string()
      .meta({ description: 'Cloud Storage path to self-signed certificate of private registry.' })
      .exactOptional(),
    imageRepositoryPasswordSecretId: z
      .string()
      .meta({
        description: 'Secret Manager secret id for password to authenticate to private registry.',
      })
      .exactOptional(),
    imageRepositoryUsernameSecretId: z
      .string()
      .meta({
        description: 'Secret Manager secret id for username to authenticate to private registry.',
      })
      .exactOptional(),
    metadata: TemplateMetadataSchema.meta({
      description: 'Metadata describing a template including description and validation rules.',
    }).exactOptional(),
    sdkInfo: SDKInfoSchema.meta({
      description: 'Required. SDK info of the Flex Template.',
    }).exactOptional(),
  })
  .meta({ description: 'Container Spec.' })

export type ContainerSpec = z.infer<typeof ContainerSpecSchema>

export const CounterMetadataSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Human-readable description of the counter semantics.' })
      .exactOptional(),
    kind: z
      .enum([
        'INVALID',
        'SUM',
        'MAX',
        'MIN',
        'MEAN',
        'OR',
        'AND',
        'SET',
        'DISTRIBUTION',
        'LATEST_VALUE',
      ])
      .meta({ description: 'Counter aggregation kind.' })
      .exactOptional(),
    otherUnits: z
      .string()
      .meta({ description: 'A string referring to the unit type.' })
      .exactOptional(),
    standardUnits: z
      .enum([
        'BYTES',
        'BYTES_PER_SEC',
        'MILLISECONDS',
        'MICROSECONDS',
        'NANOSECONDS',
        'TIMESTAMP_MSEC',
        'TIMESTAMP_USEC',
        'TIMESTAMP_NSEC',
      ])
      .meta({ description: 'System defined Units, see above enum.' })
      .exactOptional(),
  })
  .meta({
    description: 'CounterMetadata includes all static non-name non-value counter attributes.',
  })

export type CounterMetadata = z.infer<typeof CounterMetadataSchema>

export const CounterStructuredNameSchema = z
  .object({
    componentStepName: z
      .string()
      .meta({ description: 'Name of the optimized step being executed by the workers.' })
      .exactOptional(),
    executionStepName: z
      .string()
      .meta({
        description: 'Name of the stage. An execution step contains multiple component steps.',
      })
      .exactOptional(),
    inputIndex: z
      .int32()
      .meta({
        description:
          "Index of an input collection that's being read from/written to as a side input. The index identifies a step's side inputs starting by 1 (e.g. the first side input has input_index 1, the third has input_index 3). Side inputs are identified by a pair of (original_step_name, input_index). This field helps uniquely identify them.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Counter name. Not necessarily globally-unique, but unique within the context of the other fields. Required.',
      })
      .exactOptional(),
    origin: z
      .enum(['SYSTEM', 'USER'])
      .meta({ description: 'One of the standard Origins defined above.' })
      .exactOptional(),
    originNamespace: z
      .string()
      .meta({
        description: "A string containing a more specific namespace of the counter's origin.",
      })
      .exactOptional(),
    originalRequestingStepName: z
      .string()
      .meta({
        description:
          'The step name requesting an operation, such as GBK. I.e. the ParDo causing a read/write from shuffle to occur, or a read from side inputs.',
      })
      .exactOptional(),
    originalStepName: z
      .string()
      .meta({
        description:
          "System generated name of the original step in the user's graph, before optimization.",
      })
      .exactOptional(),
    portion: z
      .enum(['ALL', 'KEY', 'VALUE'])
      .meta({ description: 'Portion of this counter, either key or value.' })
      .exactOptional(),
    workerId: z.string().meta({ description: 'ID of a particular worker.' }).exactOptional(),
  })
  .meta({
    description:
      'Identifies a counter within a per-job namespace. Counters whose structured names are the same get merged into a single value for the job.',
  })

export type CounterStructuredName = z.infer<typeof CounterStructuredNameSchema>

export const CounterStructuredNameAndMetadataSchema = z
  .object({
    metadata: CounterMetadataSchema.meta({
      description: 'Metadata associated with a counter',
    }).exactOptional(),
    name: CounterStructuredNameSchema.meta({
      description: 'Structured name of the counter.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A single message which encapsulates structured name and metadata for a given counter.',
  })

export type CounterStructuredNameAndMetadata = z.infer<
  typeof CounterStructuredNameAndMetadataSchema
>

export const SplitInt64Schema = z
  .object({
    highBits: z
      .int32()
      .meta({ description: 'The high order bits, including the sign: n >> 32.' })
      .exactOptional(),
    lowBits: z
      .uint32()
      .meta({ description: 'The low order bits: n & 0xffffffff.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A representation of an int64, n, that is immune to precision loss when encoded in JSON.',
  })

export type SplitInt64 = z.infer<typeof SplitInt64Schema>

export const HistogramSchema = z
  .object({
    bucketCounts: z
      .array(z.string())
      .meta({
        description:
          'Counts of values in each bucket. For efficiency, prefix and trailing buckets with count = 0 are elided. Buckets can store the full range of values of an unsigned long, with ULLONG_MAX falling into the 59th bucket with range [1e19, 2e19).',
      })
      .exactOptional(),
    firstBucketOffset: z
      .int32()
      .meta({
        description:
          'Starting index of first stored bucket. The non-inclusive upper-bound of the ith bucket is given by: pow(10,(i-first_bucket_offset)/3) * (1,2,5)[(i-first_bucket_offset)%3]',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Histogram of value counts for a distribution. Buckets have an inclusive lower bound and exclusive upper bound and use "1,2,5 bucketing": The first bucket range is from [0,1) and all subsequent bucket boundaries are powers of ten multiplied by 1, 2, or 5. Thus, bucket boundaries are 0, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, ... Negative values are not supported.',
  })

export type Histogram = z.infer<typeof HistogramSchema>

export const DistributionUpdateSchema = z
  .object({
    count: SplitInt64Schema.meta({
      description: 'The count of the number of elements present in the distribution.',
    }).exactOptional(),
    histogram: HistogramSchema.meta({
      description: '(Optional) Histogram of value counts for the distribution.',
    }).exactOptional(),
    max: SplitInt64Schema.meta({
      description: 'The maximum value present in the distribution.',
    }).exactOptional(),
    min: SplitInt64Schema.meta({
      description: 'The minimum value present in the distribution.',
    }).exactOptional(),
    sum: SplitInt64Schema.meta({
      description:
        "Use an int64 since we'd prefer the added precision. If overflow is a common problem we can detect it and use an additional int64 or a double.",
    }).exactOptional(),
    sumOfSquares: z
      .number()
      .meta({ description: 'Use a double since the sum of squares is likely to overflow int64.' })
      .exactOptional(),
  })
  .meta({ description: 'A metric value representing a distribution.' })

export type DistributionUpdate = z.infer<typeof DistributionUpdateSchema>

export const FloatingPointListSchema = z
  .object({
    elements: z.array(z.number()).meta({ description: 'Elements of the list.' }).exactOptional(),
  })
  .meta({ description: 'A metric value representing a list of floating point numbers.' })

export type FloatingPointList = z.infer<typeof FloatingPointListSchema>

export const FloatingPointMeanSchema = z
  .object({
    count: SplitInt64Schema.meta({
      description: 'The number of values being aggregated.',
    }).exactOptional(),
    sum: z
      .number()
      .meta({ description: 'The sum of all values being aggregated.' })
      .exactOptional(),
  })
  .meta({ description: 'A representation of a floating point mean metric contribution.' })

export type FloatingPointMean = z.infer<typeof FloatingPointMeanSchema>

export const IntegerGaugeSchema = z
  .object({
    timestamp: z
      .string()
      .meta({
        description: 'The time at which this value was measured. Measured as msecs from epoch.',
      })
      .exactOptional(),
    value: SplitInt64Schema.meta({
      description: 'The value of the variable represented by this gauge.',
    }).exactOptional(),
  })
  .meta({ description: 'A metric value representing temporal values of a variable.' })

export type IntegerGauge = z.infer<typeof IntegerGaugeSchema>

export const IntegerListSchema = z
  .object({
    elements: z
      .array(SplitInt64Schema)
      .meta({ description: 'Elements of the list.' })
      .exactOptional(),
  })
  .meta({ description: 'A metric value representing a list of integers.' })

export type IntegerList = z.infer<typeof IntegerListSchema>

export const IntegerMeanSchema = z
  .object({
    count: SplitInt64Schema.meta({
      description: 'The number of values being aggregated.',
    }).exactOptional(),
    sum: SplitInt64Schema.meta({
      description: 'The sum of all values being aggregated.',
    }).exactOptional(),
  })
  .meta({ description: 'A representation of an integer mean metric contribution.' })

export type IntegerMean = z.infer<typeof IntegerMeanSchema>

export const NameAndKindSchema = z
  .object({
    kind: z
      .enum([
        'INVALID',
        'SUM',
        'MAX',
        'MIN',
        'MEAN',
        'OR',
        'AND',
        'SET',
        'DISTRIBUTION',
        'LATEST_VALUE',
      ])
      .meta({ description: 'Counter aggregation kind.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the counter.' }).exactOptional(),
  })
  .meta({ description: 'Basic metadata about a counter.' })

export type NameAndKind = z.infer<typeof NameAndKindSchema>

export const StringListSchema = z
  .object({
    elements: z.array(z.string()).meta({ description: 'Elements of the list.' }).exactOptional(),
  })
  .meta({ description: 'A metric value representing a list of strings.' })

export type StringList = z.infer<typeof StringListSchema>

export const CounterUpdateSchema = z
  .object({
    boolean: z.boolean().meta({ description: 'Boolean value for And, Or.' }).exactOptional(),
    cumulative: z
      .boolean()
      .meta({
        description:
          'True if this counter is reported as the total cumulative aggregate value accumulated since the worker started working on this WorkItem. By default this is false, indicating that this counter is reported as a delta.',
      })
      .exactOptional(),
    distribution: DistributionUpdateSchema.meta({
      description: 'Distribution data',
    }).exactOptional(),
    floatingPoint: z
      .number()
      .meta({ description: 'Floating point value for Sum, Max, Min.' })
      .exactOptional(),
    floatingPointList: FloatingPointListSchema.meta({
      description: 'List of floating point numbers, for Set.',
    }).exactOptional(),
    floatingPointMean: FloatingPointMeanSchema.meta({
      description: 'Floating point mean aggregation value for Mean.',
    }).exactOptional(),
    integer: SplitInt64Schema.meta({
      description: 'Integer value for Sum, Max, Min.',
    }).exactOptional(),
    integerGauge: IntegerGaugeSchema.meta({ description: 'Gauge data' }).exactOptional(),
    integerList: IntegerListSchema.meta({
      description: 'List of integers, for Set.',
    }).exactOptional(),
    integerMean: IntegerMeanSchema.meta({
      description: 'Integer mean aggregation value for Mean.',
    }).exactOptional(),
    internal: z
      .any()
      .meta({ description: 'Value for internally-defined counters used by the Dataflow service.' })
      .exactOptional(),
    nameAndKind: NameAndKindSchema.meta({
      description: 'Counter name and aggregation type.',
    }).exactOptional(),
    shortId: z
      .string()
      .meta({
        description:
          'The service-generated short identifier for this counter. The short_id -> (name, metadata) mapping is constant for the lifetime of a job.',
      })
      .exactOptional(),
    stringList: StringListSchema.meta({ description: 'List of strings, for Set.' }).exactOptional(),
    structuredNameAndMetadata: CounterStructuredNameAndMetadataSchema.meta({
      description: 'Counter structured name and metadata.',
    }).exactOptional(),
  })
  .meta({ description: 'An update to a Counter sent from a worker.' })

export type CounterUpdate = z.infer<typeof CounterUpdateSchema>

export const RuntimeEnvironmentSchema = z
  .object({
    additionalExperiments: z
      .array(z.string())
      .meta({
        description:
          'Optional. Additional experiment flags for the job, specified with the `--experiments` option.',
      })
      .exactOptional(),
    additionalUserLabels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. Additional user labels to be specified for the job. Keys and values should follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) page. An object containing a list of "key": value pairs. Example: { "name": "wrench", "mass": "1kg", "count": "3" }.',
      })
      .exactOptional(),
    bypassTempDirValidation: z
      .boolean()
      .meta({
        description:
          "Optional. Whether to bypass the safety checks for the job's temporary directory. Use with caution.",
      })
      .exactOptional(),
    enableStreamingEngine: z
      .boolean()
      .meta({ description: 'Optional. Whether to enable Streaming Engine for the job.' })
      .exactOptional(),
    ipConfiguration: z
      .enum(['WORKER_IP_UNSPECIFIED', 'WORKER_IP_PUBLIC', 'WORKER_IP_PRIVATE'])
      .meta({ description: 'Optional. Configuration for VM IPs.' })
      .exactOptional(),
    kmsKeyName: z
      .string()
      .meta({
        description:
          'Optional. Name for the Cloud KMS key for the job. Key format is: projects//locations//keyRings//cryptoKeys/',
      })
      .exactOptional(),
    machineType: z
      .string()
      .meta({
        description:
          'Optional. The machine type to use for the job. Defaults to the value from the template if not specified.',
      })
      .exactOptional(),
    maxWorkers: z
      .int32()
      .meta({
        description:
          'Optional. The maximum number of Google Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000. The default value is 1.',
      })
      .exactOptional(),
    network: z
      .string()
      .meta({
        description:
          'Optional. Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
      })
      .exactOptional(),
    numWorkers: z
      .int32()
      .meta({
        description:
          'Optional. The initial number of Google Compute Engine instances for the job. The default value is 11.',
      })
      .exactOptional(),
    serviceAccountEmail: z
      .string()
      .meta({
        description: 'Optional. The email address of the service account to run the job as.',
      })
      .exactOptional(),
    subnetwork: z
      .string()
      .meta({
        description:
          'Optional. Subnetwork to which VMs will be assigned, if desired. You can specify a subnetwork using either a complete URL or an abbreviated path. Expected to be of the form "https://www.googleapis.com/compute/v1/projects/HOST_PROJECT_ID/regions/REGION/subnetworks/SUBNETWORK" or "regions/REGION/subnetworks/SUBNETWORK". If the subnetwork is located in a Shared VPC network, you must use the complete URL.',
      })
      .exactOptional(),
    tempLocation: z
      .string()
      .meta({
        description:
          'Required. The Cloud Storage path to use for temporary files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
      })
      .exactOptional(),
    workerRegion: z
      .string()
      .meta({
        description:
          'Required. The Compute Engine region (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1". Mutually exclusive with worker_zone. If neither worker_region nor worker_zone is specified, default to the control plane\'s region.',
      })
      .exactOptional(),
    workerZone: z
      .string()
      .meta({
        description:
          'Optional. The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane\'s region is chosen based on available capacity. If both `worker_zone` and `zone` are set, `worker_zone` takes precedence.',
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Optional. The Compute Engine [availability zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones) for launching worker instances to run your pipeline. In the future, worker_zone will take precedence.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The environment values to set at runtime.' })

export type RuntimeEnvironment = z.infer<typeof RuntimeEnvironmentSchema>

export const CreateJobFromTemplateRequestSchema = z
  .object({
    environment: RuntimeEnvironmentSchema.meta({
      description: 'The runtime environment for the job.',
    }).exactOptional(),
    gcsPath: z
      .string()
      .meta({
        description:
          'Required. A Cloud Storage path to the template from which to create the job. Must be a valid Cloud Storage URL, beginning with `gs://`.',
      })
      .exactOptional(),
    jobName: z
      .string()
      .meta({ description: 'Required. The job name to use for the created job.' })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) to which to direct the request.',
      })
      .exactOptional(),
    parameters: z
      .record(z.string(), z.string())
      .meta({ description: 'The runtime parameters to pass to the job.' })
      .exactOptional(),
  })
  .meta({ description: 'A request to create a Cloud Dataflow job from a template.' })

export type CreateJobFromTemplateRequest = z.infer<typeof CreateJobFromTemplateRequestSchema>

export const DataDiskAssignmentSchema = z
  .object({
    dataDisks: z
      .array(z.string())
      .meta({
        description:
          'Mounted data disks. The order is important a data disk\'s 0-based index in this list defines which persistent directory the disk is mounted to, for example the list of { "myproject-1014-104817-4c2-harness-0-disk-0" }, { "myproject-1014-104817-4c2-harness-0-disk-1" }.',
      })
      .exactOptional(),
    vmInstance: z
      .string()
      .meta({
        description:
          'VM instance name the data disks mounted to, for example "myproject-1014-104817-4c2-harness-0".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Data disk assignment for a given VM instance.' })

export type DataDiskAssignment = z.infer<typeof DataDiskAssignmentSchema>

export const DatastoreIODetailsSchema = z
  .object({
    namespace: z
      .string()
      .meta({ description: 'Namespace used in the connection.' })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'ProjectId accessed in the connection.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for a Datastore connector used by the job.' })

export type DatastoreIODetails = z.infer<typeof DatastoreIODetailsSchema>

export const DebugOptionsSchema = z
  .object({
    enableHotKeyLogging: z
      .boolean()
      .meta({
        description:
          "When true, enables the logging of the literal hot key to the user's Cloud Logging.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes any options that have an effect on the debugging of pipelines.' })

export type DebugOptions = z.infer<typeof DebugOptionsSchema>

export const DeleteSnapshotResponseSchema = z
  .object({})
  .meta({ description: 'Response from deleting a snapshot.' })

export type DeleteSnapshotResponse = z.infer<typeof DeleteSnapshotResponseSchema>

export const SourceMetadataSchema = z
  .object({
    estimatedSizeBytes: z
      .string()
      .meta({
        description:
          'An estimate of the total size (in bytes) of the data that would be read from this source. This estimate is in terms of external storage size, before any decompression or other processing done by the reader.',
      })
      .exactOptional(),
    infinite: z
      .boolean()
      .meta({
        description:
          'Specifies that the size of this source is known to be infinite (this is a streaming source).',
      })
      .exactOptional(),
    producesSortedKeys: z
      .boolean()
      .meta({
        description:
          'Whether this source is known to produce key/value pairs with the (encoded) keys in lexicographically sorted order.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata about a Source useful for automatically optimizing and tuning the pipeline, etc.',
  })

export type SourceMetadata = z.infer<typeof SourceMetadataSchema>

export const SourceSchema = z
  .object({
    baseSpecs: z
      .array(z.record(z.string(), z.any().meta({ description: 'Properties of the object.' })))
      .meta({
        description:
          'While splitting, sources may specify the produced bundles as differences against another source, in order to save backend-side memory and allow bigger jobs. For details, see SourceSplitRequest. To support this use case, the full set of parameters of the source is logically obtained by taking the latest explicitly specified value of each parameter in the order: base_specs (later items win), spec (overrides anything in base_specs).',
      })
      .exactOptional(),
    codec: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'The codec to use to decode data read from the source.' })
      .exactOptional(),
    doesNotNeedSplitting: z
      .boolean()
      .meta({
        description:
          "Setting this value to true hints to the framework that the source doesn't need splitting, and using SourceSplitRequest on it would yield SOURCE_SPLIT_OUTCOME_USE_CURRENT. E.g. a file splitter may set this to true when splitting a single file into a set of byte ranges of appropriate size, and set this to false when splitting a filepattern into individual files. However, for efficiency, a file splitter may decide to produce file subranges directly from the filepattern to avoid a splitting round-trip. See SourceSplitRequest for an overview of the splitting process. This field is meaningful only in the Source objects populated by the user (e.g. when filling in a DerivedSource). Source objects supplied by the framework to the user don't have this field populated.",
      })
      .exactOptional(),
    metadata: SourceMetadataSchema.meta({
      description:
        "Optionally, metadata for this source can be supplied right away, avoiding a SourceGetMetadataOperation roundtrip (see SourceOperationRequest). This field is meaningful only in the Source objects populated by the user (e.g. when filling in a DerivedSource). Source objects supplied by the framework to the user don't have this field populated.",
    }).exactOptional(),
    spec: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'The source to read from, plus its parameters.' })
      .exactOptional(),
  })
  .meta({ description: 'A source that records can be read and decoded from.' })

export type Source = z.infer<typeof SourceSchema>

export const DerivedSourceSchema = z
  .object({
    derivationMode: z
      .enum([
        'SOURCE_DERIVATION_MODE_UNKNOWN',
        'SOURCE_DERIVATION_MODE_INDEPENDENT',
        'SOURCE_DERIVATION_MODE_CHILD_OF_CURRENT',
        'SOURCE_DERIVATION_MODE_SIBLING_OF_CURRENT',
      ])
      .meta({ description: 'What source to base the produced source on (if any).' })
      .exactOptional(),
    source: SourceSchema.meta({ description: 'Specification of the source.' }).exactOptional(),
  })
  .meta({
    description:
      'Specification of one of the bundles produced as a result of splitting a Source (e.g. when executing a SourceSplitRequest, or when splitting an active task using WorkItemStatus.dynamic_source_split), relative to the source being split.',
  })

export type DerivedSource = z.infer<typeof DerivedSourceSchema>

export const DiskSchema = z
  .object({
    diskType: z
      .string()
      .meta({
        description:
          'Disk storage type, as defined by Google Compute Engine. This must be a disk type appropriate to the project and zone in which the workers will run. If unknown or unspecified, the service will attempt to choose a reasonable default. For example, the standard persistent disk type is a resource name typically ending in "pd-standard". If SSD persistent disks are available, the resource name typically ends with "pd-ssd". The actual valid values are defined the Google Compute Engine API, not by the Cloud Dataflow API; consult the Google Compute Engine documentation for more information about determining the set of available disk types for a particular project and zone. Google Compute Engine Disk types are local to a particular project in a particular zone, and so the resource name will typically look something like this: compute.googleapis.com/projects/project-id/zones/zone/diskTypes/pd-standard',
      })
      .exactOptional(),
    mountPoint: z
      .string()
      .meta({ description: 'Directory in a VM where disk is mounted.' })
      .exactOptional(),
    sizeGb: z
      .int32()
      .meta({
        description:
          'Size of disk in GB. If zero or unspecified, the service will attempt to choose a reasonable default.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes the data disk used by a workflow job.' })

export type Disk = z.infer<typeof DiskSchema>

export const DisplayDataSchema = z
  .object({
    boolValue: z
      .boolean()
      .meta({ description: 'Contains value if the data is of a boolean type.' })
      .exactOptional(),
    durationValue: z
      .string()
      .meta({ description: 'Contains value if the data is of duration type.' })
      .exactOptional(),
    floatValue: z
      .float32()
      .meta({ description: 'Contains value if the data is of float type.' })
      .exactOptional(),
    int64Value: z
      .string()
      .meta({ description: 'Contains value if the data is of int64 type.' })
      .exactOptional(),
    javaClassValue: z
      .string()
      .meta({ description: 'Contains value if the data is of java class type.' })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'The key identifying the display data. This is intended to be used as a label for the display data when viewed in a dax monitoring system.',
      })
      .exactOptional(),
    label: z
      .string()
      .meta({ description: 'An optional label to display in a dax UI for the element.' })
      .exactOptional(),
    namespace: z
      .string()
      .meta({
        description:
          'The namespace for the key. This is usually a class name or programming language namespace (i.e. python module) which defines the display data. This allows a dax monitoring system to specially handle the data and perform custom rendering.',
      })
      .exactOptional(),
    shortStrValue: z
      .string()
      .meta({
        description:
          'A possible additional shorter value to display. For example a java_class_name_value of com.mypackage.MyDoFn will be stored with MyDoFn as the short_str_value and com.mypackage.MyDoFn as the java_class_name value. short_str_value can be displayed and java_class_name_value will be displayed as a tooltip.',
      })
      .exactOptional(),
    strValue: z
      .string()
      .meta({ description: 'Contains value if the data is of string type.' })
      .exactOptional(),
    timestampValue: z
      .string()
      .meta({ description: 'Contains value if the data is of timestamp type.' })
      .exactOptional(),
    url: z.string().meta({ description: 'An optional full URL.' }).exactOptional(),
  })
  .meta({ description: 'Data provided with a pipeline or transform to provide descriptive info.' })

export type DisplayData = z.infer<typeof DisplayDataSchema>

export const DynamicSourceSplitSchema = z
  .object({
    primary: DerivedSourceSchema.meta({
      description:
        'Primary part (continued to be processed by worker). Specified relative to the previously-current source. Becomes current.',
    }).exactOptional(),
    residual: DerivedSourceSchema.meta({
      description:
        'Residual part (returned to the pool of work). Specified relative to the previously-current source.',
    }).exactOptional(),
  })
  .meta({
    description:
      "When a task splits using WorkItemStatus.dynamic_source_split, this message describes the two parts of the split relative to the description of the current task's input.",
  })

export type DynamicSourceSplit = z.infer<typeof DynamicSourceSplitSchema>

export const PackageSchema = z
  .object({
    location: z
      .string()
      .meta({
        description:
          'The resource to read the package from. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket} bucket.storage.googleapis.com/',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the package.' }).exactOptional(),
  })
  .meta({
    description:
      "The packages that must be installed in order for a worker to run the steps of the Cloud Dataflow job that will be assigned to its worker pool. This is the mechanism by which the Cloud Dataflow SDK causes code to be loaded onto the workers. For example, the Cloud Dataflow Java SDK might use this to install jars containing the user's code and all of the various dependencies (libraries, data files, etc.) required in order for that code to run.",
  })

export type Package = z.infer<typeof PackageSchema>

export const SdkHarnessContainerImageSchema = z
  .object({
    capabilities: z
      .array(z.string())
      .meta({
        description:
          'The set of capabilities enumerated in the above Environment proto. See also [beam_runner_api.proto](https://github.com/apache/beam/blob/master/model/pipeline/src/main/proto/org/apache/beam/model/pipeline/v1/beam_runner_api.proto)',
      })
      .exactOptional(),
    containerImage: z
      .string()
      .meta({ description: 'A docker container image that resides in Google Container Registry.' })
      .exactOptional(),
    environmentId: z
      .string()
      .meta({
        description:
          'Environment ID for the Beam runner API proto Environment that corresponds to the current SDK Harness.',
      })
      .exactOptional(),
    useSingleCorePerContainer: z
      .boolean()
      .meta({
        description:
          'If true, recommends the Dataflow service to use only one core per SDK container instance with this image. If false (or unset) recommends using more than one core per SDK container instance with this image for efficiency. Note that Dataflow service may choose to override this property if needed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines an SDK harness container for executing Dataflow pipelines.' })

export type SdkHarnessContainerImage = z.infer<typeof SdkHarnessContainerImageSchema>

export const WorkerSettingsSchema = z
  .object({
    baseUrl: z
      .string()
      .meta({
        description:
          'The base URL for accessing Google Cloud APIs. When workers access Google Cloud APIs, they logically do so via relative URLs. If this field is specified, it supplies the base URL to use for resolving these relative URLs. The normative algorithm used is defined by RFC 1808, "Relative Uniform Resource Locators". If not specified, the default value is "http://www.googleapis.com/"',
      })
      .exactOptional(),
    reportingEnabled: z
      .boolean()
      .meta({ description: 'Whether to send work progress updates to the service.' })
      .exactOptional(),
    servicePath: z
      .string()
      .meta({
        description:
          'The Cloud Dataflow service path relative to the root URL, for example, "dataflow/v1b3/projects".',
      })
      .exactOptional(),
    shuffleServicePath: z
      .string()
      .meta({
        description:
          'The Shuffle service path relative to the root URL, for example, "shuffle/v1beta1".',
      })
      .exactOptional(),
    tempStoragePrefix: z
      .string()
      .meta({
        description:
          'The prefix of the resources the system should use for temporary storage. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
      })
      .exactOptional(),
    workerId: z
      .string()
      .meta({ description: 'The ID of the worker running this pipeline.' })
      .exactOptional(),
  })
  .meta({ description: 'Provides data to pass through to the worker harness.' })

export type WorkerSettings = z.infer<typeof WorkerSettingsSchema>

export const TaskRunnerSettingsSchema = z
  .object({
    alsologtostderr: z
      .boolean()
      .meta({ description: 'Whether to also send taskrunner log info to stderr.' })
      .exactOptional(),
    baseTaskDir: z
      .string()
      .meta({ description: 'The location on the worker for task-specific subdirectories.' })
      .exactOptional(),
    baseUrl: z
      .string()
      .meta({
        description:
          'The base URL for the taskrunner to use when accessing Google Cloud APIs. When workers access Google Cloud APIs, they logically do so via relative URLs. If this field is specified, it supplies the base URL to use for resolving these relative URLs. The normative algorithm used is defined by RFC 1808, "Relative Uniform Resource Locators". If not specified, the default value is "http://www.googleapis.com/"',
      })
      .exactOptional(),
    commandlinesFileName: z
      .string()
      .meta({ description: 'The file to store preprocessing commands in.' })
      .exactOptional(),
    continueOnException: z
      .boolean()
      .meta({ description: 'Whether to continue taskrunner if an exception is hit.' })
      .exactOptional(),
    dataflowApiVersion: z
      .string()
      .meta({ description: 'The API version of endpoint, e.g. "v1b3"' })
      .exactOptional(),
    harnessCommand: z
      .string()
      .meta({ description: 'The command to launch the worker harness.' })
      .exactOptional(),
    languageHint: z
      .string()
      .meta({ description: 'The suggested backend language.' })
      .exactOptional(),
    logDir: z
      .string()
      .meta({ description: 'The directory on the VM to store logs.' })
      .exactOptional(),
    logToSerialconsole: z
      .boolean()
      .meta({
        description:
          'Whether to send taskrunner log info to Google Compute Engine VM serial console.',
      })
      .exactOptional(),
    logUploadLocation: z
      .string()
      .meta({
        description:
          'Indicates where to put logs. If this is not specified, the logs will not be uploaded. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
      })
      .exactOptional(),
    oauthScopes: z
      .array(z.string())
      .meta({
        description:
          'The OAuth2 scopes to be requested by the taskrunner in order to access the Cloud Dataflow API.',
      })
      .exactOptional(),
    parallelWorkerSettings: WorkerSettingsSchema.meta({
      description: 'The settings to pass to the parallel worker harness.',
    }).exactOptional(),
    streamingWorkerMainClass: z
      .string()
      .meta({ description: 'The streaming worker main class name.' })
      .exactOptional(),
    taskGroup: z
      .string()
      .meta({
        description:
          'The UNIX group ID on the worker VM to use for tasks launched by taskrunner; e.g. "wheel".',
      })
      .exactOptional(),
    taskUser: z
      .string()
      .meta({
        description:
          'The UNIX user ID on the worker VM to use for tasks launched by taskrunner; e.g. "root".',
      })
      .exactOptional(),
    tempStoragePrefix: z
      .string()
      .meta({
        description:
          'The prefix of the resources the taskrunner should use for temporary storage. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
      })
      .exactOptional(),
    vmId: z.string().meta({ description: 'The ID string of the VM.' }).exactOptional(),
    workflowFileName: z
      .string()
      .meta({ description: 'The file to store the workflow in.' })
      .exactOptional(),
  })
  .meta({ description: 'Taskrunner configuration settings.' })

export type TaskRunnerSettings = z.infer<typeof TaskRunnerSettingsSchema>

export const WorkerPoolSchema = z
  .object({
    autoscalingSettings: AutoscalingSettingsSchema.meta({
      description: 'Settings for autoscaling of this WorkerPool.',
    }).exactOptional(),
    dataDisks: z
      .array(DiskSchema)
      .meta({ description: 'Data disks that are used by a VM in this workflow.' })
      .exactOptional(),
    defaultPackageSet: z
      .enum([
        'DEFAULT_PACKAGE_SET_UNKNOWN',
        'DEFAULT_PACKAGE_SET_NONE',
        'DEFAULT_PACKAGE_SET_JAVA',
        'DEFAULT_PACKAGE_SET_PYTHON',
      ])
      .meta({
        description:
          'The default package set to install. This allows the service to select a default set of packages which are useful to worker harnesses written in a particular language.',
      })
      .exactOptional(),
    diskSizeGb: z
      .int32()
      .meta({
        description:
          'Size of root disk for VMs, in GB. If zero or unspecified, the service will attempt to choose a reasonable default.',
      })
      .exactOptional(),
    diskSourceImage: z
      .string()
      .meta({ description: 'Fully qualified source image for disks.' })
      .exactOptional(),
    diskType: z
      .string()
      .meta({
        description:
          'Type of root disk for VMs. If empty or unspecified, the service will attempt to choose a reasonable default.',
      })
      .exactOptional(),
    ipConfiguration: z
      .enum(['WORKER_IP_UNSPECIFIED', 'WORKER_IP_PUBLIC', 'WORKER_IP_PRIVATE'])
      .meta({ description: 'Configuration for VM IPs.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'The kind of the worker pool; currently only `harness` and `shuffle` are supported.',
      })
      .exactOptional(),
    machineType: z
      .string()
      .meta({
        description:
          'Machine type (e.g. "n1-standard-1"). If empty or unspecified, the service will attempt to choose a reasonable default.',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({ description: 'Metadata to set on the Google Compute Engine VMs.' })
      .exactOptional(),
    network: z
      .string()
      .meta({
        description:
          'Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
      })
      .exactOptional(),
    numThreadsPerWorker: z
      .int32()
      .meta({
        description:
          'The number of threads per worker harness. If empty or unspecified, the service will choose a number of threads (according to the number of cores on the selected machine type for batch, or 1 by convention for streaming).',
      })
      .exactOptional(),
    numWorkers: z
      .int32()
      .meta({
        description:
          'Number of Google Compute Engine workers in this pool needed to execute the job. If zero or unspecified, the service will attempt to choose a reasonable default.',
      })
      .exactOptional(),
    onHostMaintenance: z
      .string()
      .meta({
        description:
          'The action to take on host maintenance, as defined by the Google Compute Engine API.',
      })
      .exactOptional(),
    packages: z
      .array(PackageSchema)
      .meta({ description: 'Packages to be installed on workers.' })
      .exactOptional(),
    poolArgs: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({ description: 'Extra arguments for this worker pool.' })
      .exactOptional(),
    sdkHarnessContainerImages: z
      .array(SdkHarnessContainerImageSchema)
      .meta({
        description:
          'Set of SDK harness containers needed to execute this pipeline. This will only be set in the Fn API path. For non-cross-language pipelines this should have only one entry. Cross-language pipelines will have two or more entries.',
      })
      .exactOptional(),
    subnetwork: z
      .string()
      .meta({
        description:
          'Subnetwork to which VMs will be assigned, if desired. Expected to be of the form "regions/REGION/subnetworks/SUBNETWORK".',
      })
      .exactOptional(),
    taskrunnerSettings: TaskRunnerSettingsSchema.meta({
      description:
        'Settings passed through to Google Compute Engine workers when using the standard Dataflow task runner. Users should ignore this field.',
    }).exactOptional(),
    teardownPolicy: z
      .enum(['TEARDOWN_POLICY_UNKNOWN', 'TEARDOWN_ALWAYS', 'TEARDOWN_ON_SUCCESS', 'TEARDOWN_NEVER'])
      .meta({
        description:
          "Sets the policy for determining when to turndown worker pool. Allowed values are: `TEARDOWN_ALWAYS`, `TEARDOWN_ON_SUCCESS`, and `TEARDOWN_NEVER`. `TEARDOWN_ALWAYS` means workers are always torn down regardless of whether the job succeeds. `TEARDOWN_ON_SUCCESS` means workers are torn down if the job succeeds. `TEARDOWN_NEVER` means the workers are never torn down. If the workers are not torn down by the service, they will continue to run and use Google Compute Engine VM resources in the user's project until they are explicitly terminated by the user. Because of this, Google recommends using the `TEARDOWN_ALWAYS` policy except for small, manually supervised test jobs. If unknown or unspecified, the service will attempt to choose a reasonable default.",
      })
      .exactOptional(),
    workerHarnessContainerImage: z
      .string()
      .meta({
        description:
          'Required. Docker container image that executes the Cloud Dataflow worker harness, residing in Google Container Registry. Deprecated for the Fn API path. Use sdk_harness_container_images instead.',
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Zone to run the worker pools in. If empty or unspecified, the service will attempt to choose a reasonable default.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes one particular pool of Cloud Dataflow workers to be instantiated by the Cloud Dataflow service in order to perform the computations required by a job. Note that a workflow job may use multiple pools, in order to match the various computational requirements of the various stages of the job.',
  })

export type WorkerPool = z.infer<typeof WorkerPoolSchema>

export const EnvironmentSchema = z
  .object({
    clusterManagerApiService: z
      .string()
      .meta({
        description:
          'The type of cluster manager API to use. If unknown or unspecified, the service will attempt to choose a reasonable default. This should be in the form of the API service name, e.g. "compute.googleapis.com".',
      })
      .exactOptional(),
    dataset: z
      .string()
      .meta({
        description:
          'The dataset for the current project where various workflow related tables are stored. The supported resource type is: Google BigQuery: bigquery.googleapis.com/{dataset}',
      })
      .exactOptional(),
    debugOptions: DebugOptionsSchema.meta({
      description: 'Any debugging options to be supplied to the job.',
    }).exactOptional(),
    experiments: z
      .array(z.string())
      .meta({
        description:
          'The list of experiments to enable. This field should be used for SDK related experiments and not for service related experiments. The proper field for service related experiments is service_options.',
      })
      .exactOptional(),
    flexResourceSchedulingGoal: z
      .enum(['FLEXRS_UNSPECIFIED', 'FLEXRS_SPEED_OPTIMIZED', 'FLEXRS_COST_OPTIMIZED'])
      .meta({ description: 'Which Flexible Resource Scheduling mode to run in.' })
      .exactOptional(),
    internalExperiments: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({ description: 'Experimental settings.' })
      .exactOptional(),
    sdkPipelineOptions: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'The Cloud Dataflow SDK pipeline options specified by the user. These options are passed through the service and are used to recreate the SDK pipeline options on the worker in a language agnostic and platform independent way.',
      })
      .exactOptional(),
    serviceAccountEmail: z
      .string()
      .meta({
        description: 'Identity to run virtual machines as. Defaults to the default account.',
      })
      .exactOptional(),
    serviceKmsKeyName: z
      .string()
      .meta({
        description:
          'If set, contains the Cloud KMS key identifier used to encrypt data at rest, AKA a Customer Managed Encryption Key (CMEK). Format: projects/PROJECT_ID/locations/LOCATION/keyRings/KEY_RING/cryptoKeys/KEY',
      })
      .exactOptional(),
    serviceOptions: z
      .array(z.string())
      .meta({
        description:
          'The list of service options to enable. This field should be used for service related experiments only. These experiments, when graduating to GA, should be replaced by dedicated fields or become default (i.e. always on).',
      })
      .exactOptional(),
    shuffleMode: z
      .enum(['SHUFFLE_MODE_UNSPECIFIED', 'VM_BASED', 'SERVICE_BASED'])
      .meta({ description: 'Output only. The shuffle mode used for the job.', readOnly: true })
      .exactOptional(),
    tempStoragePrefix: z
      .string()
      .meta({
        description:
          'The prefix of the resources the system should use for temporary storage. The system will append the suffix "/temp-{JOBNAME} to this resource prefix, where {JOBNAME} is the value of the job_name field. The resulting bucket and object prefix is used as the prefix of the resources used to store temporary data needed during the job execution. NOTE: This will override the value in taskrunner_settings. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
      })
      .exactOptional(),
    userAgent: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'A description of the process that generated the request.' })
      .exactOptional(),
    version: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'A structure describing which components and their versions of the service are required in order to run the job.',
      })
      .exactOptional(),
    workerPools: z
      .array(WorkerPoolSchema)
      .meta({
        description:
          'The worker pools. At least one "harness" worker pool must be specified in order for the job to have workers.',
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
          'The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane\'s region is chosen based on available capacity.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes the environment in which a Dataflow Job runs.' })

export type Environment = z.infer<typeof EnvironmentSchema>

export const ExecutionStageStateSchema = z
  .object({
    currentStateTime: z
      .string()
      .meta({ description: 'The time at which the stage transitioned to this state.' })
      .exactOptional(),
    executionStageName: z
      .string()
      .meta({ description: 'The name of the execution stage.' })
      .exactOptional(),
    executionStageState: z
      .enum([
        'JOB_STATE_UNKNOWN',
        'JOB_STATE_STOPPED',
        'JOB_STATE_RUNNING',
        'JOB_STATE_DONE',
        'JOB_STATE_FAILED',
        'JOB_STATE_CANCELLED',
        'JOB_STATE_UPDATED',
        'JOB_STATE_DRAINING',
        'JOB_STATE_DRAINED',
        'JOB_STATE_PENDING',
        'JOB_STATE_CANCELLING',
        'JOB_STATE_QUEUED',
        'JOB_STATE_RESOURCE_CLEANING_UP',
      ])
      .meta({ description: 'Executions stage states allow the same set of values as JobState.' })
      .exactOptional(),
  })
  .meta({ description: 'A message describing the state of a particular execution stage.' })

export type ExecutionStageState = z.infer<typeof ExecutionStageStateSchema>

export const StageSourceSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Dataflow service generated name for this source.' })
      .exactOptional(),
    originalTransformOrCollection: z
      .string()
      .meta({
        description:
          'User name for the original user transform or collection with which this source is most closely associated.',
      })
      .exactOptional(),
    sizeBytes: z
      .string()
      .meta({ description: 'Size of the source, if measurable.' })
      .exactOptional(),
    userName: z
      .string()
      .meta({
        description: 'Human-readable name for this source; may be user or system generated.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Description of an input or output of an execution stage.' })

export type StageSource = z.infer<typeof StageSourceSchema>

export const ExecutionStageSummarySchema = z
  .object({
    componentSource: z
      .array(ComponentSourceSchema)
      .meta({
        description: 'Collections produced and consumed by component transforms of this stage.',
      })
      .exactOptional(),
    componentTransform: z
      .array(ComponentTransformSchema)
      .meta({ description: 'Transforms that comprise this execution stage.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Dataflow service generated id for this stage.' })
      .exactOptional(),
    inputSource: z
      .array(StageSourceSchema)
      .meta({ description: 'Input sources for this stage.' })
      .exactOptional(),
    kind: z
      .enum([
        'UNKNOWN_KIND',
        'PAR_DO_KIND',
        'GROUP_BY_KEY_KIND',
        'FLATTEN_KIND',
        'READ_KIND',
        'WRITE_KIND',
        'CONSTANT_KIND',
        'SINGLETON_KIND',
        'SHUFFLE_KIND',
      ])
      .meta({ description: 'Type of transform this stage is executing.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Dataflow service generated name for this stage.' })
      .exactOptional(),
    outputSource: z
      .array(StageSourceSchema)
      .meta({ description: 'Output sources for this stage.' })
      .exactOptional(),
    prerequisiteStage: z
      .array(z.string())
      .meta({ description: 'Other stages that must complete before this stage can run.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Description of the composing transforms, names/ids, and input/outputs of a stage of execution. Some composing transforms and sources may have been generated by the Dataflow service during execution planning.',
  })

export type ExecutionStageSummary = z.infer<typeof ExecutionStageSummarySchema>

export const FailedLocationSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name of the [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that failed to respond.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates which [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) failed to respond to a request for data.',
  })

export type FailedLocation = z.infer<typeof FailedLocationSchema>

export const FileIODetailsSchema = z
  .object({
    filePattern: z
      .string()
      .meta({ description: 'File Pattern used to access files by the connector.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for a File connector used by the job.' })

export type FileIODetails = z.infer<typeof FileIODetailsSchema>

export const InstructionInputSchema = z
  .object({
    outputNum: z
      .int32()
      .meta({ description: 'The output index (origin zero) within the producer.' })
      .exactOptional(),
    producerInstructionIndex: z
      .int32()
      .meta({
        description:
          "The index (origin zero) of the parallel instruction that produces the output to be consumed by this input. This index is relative to the list of instructions in this input's instruction's containing MapTask.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An input of an instruction, as a reference to an output of a producer instruction.',
  })

export type InstructionInput = z.infer<typeof InstructionInputSchema>

export const FlattenInstructionSchema = z
  .object({
    inputs: z
      .array(InstructionInputSchema)
      .meta({ description: 'Describes the inputs to the flatten instruction.' })
      .exactOptional(),
  })
  .meta({
    description: 'An instruction that copies its inputs (zero or more) to its (single) output.',
  })

export type FlattenInstruction = z.infer<typeof FlattenInstructionSchema>

export const GetDebugConfigRequestSchema = z
  .object({
    componentId: z
      .string()
      .meta({
        description: 'The internal component id for which debug configuration is requested.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job specified by job_id.',
      })
      .exactOptional(),
    workerId: z.string().meta({ description: 'The worker id, i.e., VM hostname.' }).exactOptional(),
  })
  .meta({ description: 'Request to get updated debug configuration for component.' })

export type GetDebugConfigRequest = z.infer<typeof GetDebugConfigRequestSchema>

export const GetDebugConfigResponseSchema = z
  .object({
    config: z
      .string()
      .meta({ description: 'The encoded debug configuration for the requested component.' })
      .exactOptional(),
  })
  .meta({ description: 'Response to a get debug configuration request.' })

export type GetDebugConfigResponse = z.infer<typeof GetDebugConfigResponseSchema>

export const RuntimeMetadataSchema = z
  .object({
    parameters: z
      .array(ParameterMetadataSchema)
      .meta({ description: 'The parameters for the template.' })
      .exactOptional(),
    sdkInfo: SDKInfoSchema.meta({ description: 'SDK Info for the template.' }).exactOptional(),
  })
  .meta({ description: 'RuntimeMetadata describing a runtime environment.' })

export type RuntimeMetadata = z.infer<typeof RuntimeMetadataSchema>

export const StatusSchema = z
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

export type Status = z.infer<typeof StatusSchema>

export const GetTemplateResponseSchema = z
  .object({
    metadata: TemplateMetadataSchema.meta({
      description: 'The template metadata describing the template name, available parameters, etc.',
    }).exactOptional(),
    runtimeMetadata: RuntimeMetadataSchema.meta({
      description: 'Describes the runtime metadata with SDKInfo and available parameters.',
    }).exactOptional(),
    status: StatusSchema.meta({
      description:
        'The status of the get template request. Any problems with the request will be indicated in the error_details.',
    }).exactOptional(),
    templateType: z
      .enum(['UNKNOWN', 'LEGACY', 'FLEX'])
      .meta({ description: 'Template Type.' })
      .exactOptional(),
  })
  .meta({ description: 'The response to a GetTemplate request.' })

export type GetTemplateResponse = z.infer<typeof GetTemplateResponseSchema>

export const HotKeyInfoSchema = z
  .object({
    hotKeyAge: z
      .string()
      .meta({ description: 'The age of the hot key measured from when it was first detected.' })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'A detected hot key that is causing limited parallelism. This field will be populated only if the following flag is set to true: "--enable_hot_key_logging".',
      })
      .exactOptional(),
    keyTruncated: z
      .boolean()
      .meta({
        description:
          'If true, then the above key is truncated and cannot be deserialized. This occurs if the key above is populated and the key size is >5MB.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about a hot key.' })

export type HotKeyInfo = z.infer<typeof HotKeyInfoSchema>

export const HotKeyDebuggingInfoSchema = z
  .object({
    detectedHotKeys: z
      .record(z.string(), HotKeyInfoSchema)
      .meta({
        description: 'Debugging information for each detected hot key. Keyed by a hash of the key.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information useful for debugging a hot key detection.' })

export type HotKeyDebuggingInfo = z.infer<typeof HotKeyDebuggingInfoSchema>

export const HotKeyDetectionSchema = z
  .object({
    hotKeyAge: z
      .string()
      .meta({ description: 'The age of the hot key measured from when it was first detected.' })
      .exactOptional(),
    systemName: z
      .string()
      .meta({
        description:
          'System-defined name of the step containing this hot key. Unique across the workflow.',
      })
      .exactOptional(),
    userStepName: z
      .string()
      .meta({ description: 'User-provided name of the step that contains this hot key.' })
      .exactOptional(),
  })
  .meta({ description: 'Proto describing a hot key detected on a given WorkItem.' })

export type HotKeyDetection = z.infer<typeof HotKeyDetectionSchema>

export const InstructionOutputSchema = z
  .object({
    codec: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'The codec to use to encode data being written via this output.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The user-provided name of this output.' })
      .exactOptional(),
    onlyCountKeyBytes: z
      .boolean()
      .meta({
        description:
          'For system-generated byte and mean byte metrics, certain instructions should only report the key size.',
      })
      .exactOptional(),
    onlyCountValueBytes: z
      .boolean()
      .meta({
        description:
          'For system-generated byte and mean byte metrics, certain instructions should only report the value size.',
      })
      .exactOptional(),
    originalName: z
      .string()
      .meta({
        description:
          'System-defined name for this output in the original workflow graph. Outputs that do not contribute to an original instruction do not set this.',
      })
      .exactOptional(),
    systemName: z
      .string()
      .meta({ description: 'System-defined name of this output. Unique across the workflow.' })
      .exactOptional(),
  })
  .meta({ description: 'An output of an instruction.' })

export type InstructionOutput = z.infer<typeof InstructionOutputSchema>

export const JobExecutionStageInfoSchema = z
  .object({
    stepName: z
      .array(z.string())
      .meta({
        description:
          'The steps associated with the execution stage. Note that stages may have several steps, and that a given step might be run by more than one stage.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about how a particular google.dataflow.v1beta3.Step will be executed.',
  })

export type JobExecutionStageInfo = z.infer<typeof JobExecutionStageInfoSchema>

export const JobExecutionInfoSchema = z
  .object({
    stages: z
      .record(z.string(), JobExecutionStageInfoSchema)
      .meta({ description: 'A mapping from each stage to the information about that stage.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Additional information about how a Cloud Dataflow job will be executed that isn't contained in the submitted job.",
  })

export type JobExecutionInfo = z.infer<typeof JobExecutionInfoSchema>

export const PubSubIODetailsSchema = z
  .object({
    subscription: z
      .string()
      .meta({ description: 'Subscription used in the connection.' })
      .exactOptional(),
    topic: z.string().meta({ description: 'Topic accessed in the connection.' }).exactOptional(),
  })
  .meta({ description: 'Metadata for a Pub/Sub connector used by the job.' })

export type PubSubIODetails = z.infer<typeof PubSubIODetailsSchema>

export const SdkVersionSchema = z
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

export type SdkVersion = z.infer<typeof SdkVersionSchema>

export const SpannerIODetailsSchema = z
  .object({
    databaseId: z
      .string()
      .meta({ description: 'DatabaseId accessed in the connection.' })
      .exactOptional(),
    instanceId: z
      .string()
      .meta({ description: 'InstanceId accessed in the connection.' })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'ProjectId accessed in the connection.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for a Spanner connector used by the job.' })

export type SpannerIODetails = z.infer<typeof SpannerIODetailsSchema>

export const JobMetadataSchema = z
  .object({
    bigTableDetails: z
      .array(BigTableIODetailsSchema)
      .meta({ description: 'Identification of a Cloud Bigtable source used in the Dataflow job.' })
      .exactOptional(),
    bigqueryDetails: z
      .array(BigQueryIODetailsSchema)
      .meta({ description: 'Identification of a BigQuery source used in the Dataflow job.' })
      .exactOptional(),
    datastoreDetails: z
      .array(DatastoreIODetailsSchema)
      .meta({ description: 'Identification of a Datastore source used in the Dataflow job.' })
      .exactOptional(),
    fileDetails: z
      .array(FileIODetailsSchema)
      .meta({ description: 'Identification of a File source used in the Dataflow job.' })
      .exactOptional(),
    pubsubDetails: z
      .array(PubSubIODetailsSchema)
      .meta({ description: 'Identification of a Pub/Sub source used in the Dataflow job.' })
      .exactOptional(),
    sdkVersion: SdkVersionSchema.meta({
      description: 'The SDK version used to run the job.',
    }).exactOptional(),
    spannerDetails: z
      .array(SpannerIODetailsSchema)
      .meta({ description: 'Identification of a Spanner source used in the Dataflow job.' })
      .exactOptional(),
    userDisplayProperties: z
      .record(z.string(), z.string())
      .meta({ description: 'List of display properties to help UI filter jobs.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata available primarily for filtering jobs. Will be included in the ListJob response and Job SUMMARY view.',
  })

export type JobMetadata = z.infer<typeof JobMetadataSchema>

export const TransformSummarySchema = z
  .object({
    displayData: z
      .array(DisplayDataSchema)
      .meta({ description: 'Transform-specific display data.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'SDK generated id of this transform instance.' })
      .exactOptional(),
    inputCollectionName: z
      .array(z.string())
      .meta({ description: 'User names for all collection inputs to this transform.' })
      .exactOptional(),
    kind: z
      .enum([
        'UNKNOWN_KIND',
        'PAR_DO_KIND',
        'GROUP_BY_KEY_KIND',
        'FLATTEN_KIND',
        'READ_KIND',
        'WRITE_KIND',
        'CONSTANT_KIND',
        'SINGLETON_KIND',
        'SHUFFLE_KIND',
      ])
      .meta({ description: 'Type of transform.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'User provided name for this transform instance.' })
      .exactOptional(),
    outputCollectionName: z
      .array(z.string())
      .meta({ description: 'User names for all collection outputs to this transform.' })
      .exactOptional(),
  })
  .meta({ description: 'Description of the type, names/ids, and input/outputs for a transform.' })

export type TransformSummary = z.infer<typeof TransformSummarySchema>

export const PipelineDescriptionSchema = z
  .object({
    displayData: z
      .array(DisplayDataSchema)
      .meta({ description: 'Pipeline level display data.' })
      .exactOptional(),
    executionPipelineStage: z
      .array(ExecutionStageSummarySchema)
      .meta({ description: 'Description of each stage of execution of the pipeline.' })
      .exactOptional(),
    originalPipelineTransform: z
      .array(TransformSummarySchema)
      .meta({
        description: 'Description of each transform in the pipeline and collections between them.',
      })
      .exactOptional(),
    stepNamesHash: z
      .string()
      .meta({
        description: 'A hash value of the submitted pipeline portable graph step names if exists.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A descriptive representation of submitted pipeline as well as the executed form. This data is provided by the Dataflow service for ease of visualizing the pipeline and interpreting Dataflow provided metrics.',
  })

export type PipelineDescription = z.infer<typeof PipelineDescriptionSchema>

export const StepSchema = z
  .object({
    kind: z
      .string()
      .meta({ description: 'The kind of step in the Cloud Dataflow job.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name that identifies the step. This must be unique for each step with respect to all other steps in the Cloud Dataflow job.',
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Named properties associated with the step. Each kind of predefined step has its own required set of properties. Must be provided on Create. Only retrieved with JOB_VIEW_ALL.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Defines a particular step within a Cloud Dataflow job. A job consists of multiple steps, each of which performs some specific operation as part of the overall job. Data is typically passed from one step to another as part of the job. **Note:** The properties of this object are not stable and might change. Here's an example of a sequence of steps which together implement a Map-Reduce job: * Read a collection of data from some source, parsing the collection's elements. * Validate the elements. * Apply a user-defined function to map each element to some value and extract an element-specific key value. * Group elements with the same key into a single element with that key, transforming a multiply-keyed collection into a uniquely-keyed collection. * Write the elements out to some data sink. Note that the Cloud Dataflow service may be used to run many different types of jobs, not just Map-Reduce.",
  })

export type Step = z.infer<typeof StepSchema>

export const JobSchema = z
  .object({
    clientRequestId: z
      .string()
      .meta({
        description:
          "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
      })
      .exactOptional(),
    createdFromSnapshotId: z
      .string()
      .meta({
        description:
          "If this is specified, the job's initial state is populated from the given snapshot.",
      })
      .exactOptional(),
    currentState: z
      .enum([
        'JOB_STATE_UNKNOWN',
        'JOB_STATE_STOPPED',
        'JOB_STATE_RUNNING',
        'JOB_STATE_DONE',
        'JOB_STATE_FAILED',
        'JOB_STATE_CANCELLED',
        'JOB_STATE_UPDATED',
        'JOB_STATE_DRAINING',
        'JOB_STATE_DRAINED',
        'JOB_STATE_PENDING',
        'JOB_STATE_CANCELLING',
        'JOB_STATE_QUEUED',
        'JOB_STATE_RESOURCE_CLEANING_UP',
      ])
      .meta({
        description:
          'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
      })
      .exactOptional(),
    currentStateTime: z
      .string()
      .meta({ description: 'The timestamp associated with the current state.' })
      .exactOptional(),
    environment: EnvironmentSchema.meta({
      description: 'The environment for the job.',
    }).exactOptional(),
    executionInfo: JobExecutionInfoSchema.meta({ description: 'Deprecated.' }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
      })
      .exactOptional(),
    jobMetadata: JobMetadataSchema.meta({
      description:
        'This field is populated by the Dataflow service to support filtering jobs by the metadata values provided here. Populated for ListJobs and all GetJob views SUMMARY and higher.',
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains this job.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
      })
      .exactOptional(),
    pipelineDescription: PipelineDescriptionSchema.meta({
      description:
        'Preliminary field: The format of this data may change at any time. A description of the user pipeline and stages through which it is executed. Created by Cloud Dataflow service. Only retrieved with JOB_VIEW_DESCRIPTION or JOB_VIEW_ALL.',
    }).exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'The ID of the Cloud Platform project that the job belongs to.' })
      .exactOptional(),
    replaceJobId: z
      .string()
      .meta({
        description:
          'If this job is an update of an existing job, this field is the job ID of the job it replaced. When sending a `CreateJobRequest`, you can update a job by specifying it here. The job named here is stopped, and its intermediate state is transferred to this job.',
      })
      .exactOptional(),
    replacedByJobId: z
      .string()
      .meta({
        description:
          'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
      })
      .exactOptional(),
    requestedState: z
      .enum([
        'JOB_STATE_UNKNOWN',
        'JOB_STATE_STOPPED',
        'JOB_STATE_RUNNING',
        'JOB_STATE_DONE',
        'JOB_STATE_FAILED',
        'JOB_STATE_CANCELLED',
        'JOB_STATE_UPDATED',
        'JOB_STATE_DRAINING',
        'JOB_STATE_DRAINED',
        'JOB_STATE_PENDING',
        'JOB_STATE_CANCELLING',
        'JOB_STATE_QUEUED',
        'JOB_STATE_RESOURCE_CLEANING_UP',
      ])
      .meta({
        description:
          "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
      })
      .exactOptional(),
    satisfiesPzs: z
      .boolean()
      .meta({
        description:
          'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
      })
      .exactOptional(),
    stageStates: z
      .array(ExecutionStageStateSchema)
      .meta({
        description:
          'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
      })
      .exactOptional(),
    steps: z
      .array(StepSchema)
      .meta({
        description:
          'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
      })
      .exactOptional(),
    stepsLocation: z
      .string()
      .meta({ description: 'The Cloud Storage location where the steps are stored.' })
      .exactOptional(),
    tempFiles: z
      .array(z.string())
      .meta({
        description:
          'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
      })
      .exactOptional(),
    transformNameMapping: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
      })
      .exactOptional(),
    type: z
      .enum(['JOB_TYPE_UNKNOWN', 'JOB_TYPE_BATCH', 'JOB_TYPE_STREAMING'])
      .meta({ description: 'The type of Cloud Dataflow job.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines a job to be run by the Cloud Dataflow service. Do not enter confidential information when you supply string values using the API.',
  })

export type Job = z.infer<typeof JobSchema>

export const MetricStructuredNameSchema = z
  .object({
    context: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Zero or more labeled fields which identify the part of the job this metric is associated with, such as the name of a step or collection. For example, built-in counters associated with steps will have context['step'] = . Counters associated with PCollections in the SDK will have context['pcollection'] = .",
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Worker-defined metric name.' }).exactOptional(),
    origin: z
      .string()
      .meta({
        description:
          'Origin (namespace) of metric name. May be blank for user-define metrics; will be "dataflow" for metrics defined by the Dataflow service or SDK.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Identifies a metric, by describing the source which generated the metric.',
  })

export type MetricStructuredName = z.infer<typeof MetricStructuredNameSchema>

export const MetricUpdateSchema = z
  .object({
    cumulative: z
      .boolean()
      .meta({
        description:
          'True if this metric is reported as the total cumulative aggregate value accumulated since the worker started working on this WorkItem. By default this is false, indicating that this metric is reported as a delta that is not associated with any WorkItem.',
      })
      .exactOptional(),
    distribution: z
      .any()
      .meta({
        description: 'A struct value describing properties of a distribution of numeric values.',
      })
      .exactOptional(),
    gauge: z
      .any()
      .meta({
        description:
          'A struct value describing properties of a Gauge. Metrics of gauge type show the value of a metric across time, and is aggregated based on the newest value.',
      })
      .exactOptional(),
    internal: z
      .any()
      .meta({
        description: 'Worker-computed aggregate value for internal use by the Dataflow service.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Metric aggregation kind. The possible metric aggregation kinds are "Sum", "Max", "Min", "Mean", "Set", "And", "Or", and "Distribution". The specified aggregation kind is case-insensitive. If omitted, this is not an aggregated value but instead a single metric sample value.',
      })
      .exactOptional(),
    meanCount: z
      .any()
      .meta({
        description:
          'Worker-computed aggregate value for the "Mean" aggregation kind. This holds the count of the aggregated values and is used in combination with mean_sum above to obtain the actual mean aggregate value. The only possible value type is Long.',
      })
      .exactOptional(),
    meanSum: z
      .any()
      .meta({
        description:
          'Worker-computed aggregate value for the "Mean" aggregation kind. This holds the sum of the aggregated values and is used in combination with mean_count below to obtain the actual mean aggregate value. The only possible value types are Long and Double.',
      })
      .exactOptional(),
    name: MetricStructuredNameSchema.meta({ description: 'Name of the metric.' }).exactOptional(),
    scalar: z
      .any()
      .meta({
        description:
          'Worker-computed aggregate value for aggregation kinds "Sum", "Max", "Min", "And", and "Or". The possible value types are Long, Double, and Boolean.',
      })
      .exactOptional(),
    set: z
      .any()
      .meta({
        description:
          'Worker-computed aggregate value for the "Set" aggregation kind. The only possible value type is a list of Values whose type can be Long, Double, or String, according to the metric\'s type. All Values in the list must be of the same type.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Timestamp associated with the metric value. Optional when workers are reporting work progress; it will be filled in responses from the metrics API.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes the state of a metric.' })

export type MetricUpdate = z.infer<typeof MetricUpdateSchema>

export const PointSchema = z
  .object({
    time: z.string().meta({ description: 'The timestamp of the point.' }).exactOptional(),
    value: z.number().meta({ description: 'The value of the point.' }).exactOptional(),
  })
  .meta({ description: 'A point in the timeseries.' })

export type Point = z.infer<typeof PointSchema>

export const ProgressTimeseriesSchema = z
  .object({
    currentProgress: z
      .number()
      .meta({ description: 'The current progress of the component, in the range [0,1].' })
      .exactOptional(),
    dataPoints: z
      .array(PointSchema)
      .meta({ description: 'History of progress for the component. Points are sorted by time.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about the progress of some component of job execution.' })

export type ProgressTimeseries = z.infer<typeof ProgressTimeseriesSchema>

export const StragglerDebuggingInfoSchema = z
  .object({
    hotKey: HotKeyDebuggingInfoSchema.meta({
      description: 'Hot key debugging details.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Information useful for debugging a straggler. Each type will provide specialized debugging information relevant for a particular cause. The StragglerDebuggingInfo will be 1:1 mapping to the StragglerCause enum.',
  })

export type StragglerDebuggingInfo = z.infer<typeof StragglerDebuggingInfoSchema>

export const StragglerInfoSchema = z
  .object({
    causes: z
      .record(z.string(), StragglerDebuggingInfoSchema)
      .meta({
        description:
          'The straggler causes, keyed by the string representation of the StragglerCause enum and contains specialized debugging information for each straggler cause.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The time when the work item attempt became a straggler.' })
      .exactOptional(),
  })
  .meta({ description: 'Information useful for straggler identification and debugging.' })

export type StragglerInfo = z.infer<typeof StragglerInfoSchema>

export const StreamingStragglerInfoSchema = z
  .object({
    dataWatermarkLag: z
      .string()
      .meta({ description: 'The event-time watermark lag at the time of the straggler detection.' })
      .exactOptional(),
    endTime: z.string().meta({ description: 'End time of this straggler.' }).exactOptional(),
    startTime: z.string().meta({ description: 'Start time of this straggler.' }).exactOptional(),
    systemWatermarkLag: z
      .string()
      .meta({ description: 'The system watermark lag at the time of the straggler detection.' })
      .exactOptional(),
    workerName: z
      .string()
      .meta({ description: 'Name of the worker where the straggler was detected.' })
      .exactOptional(),
  })
  .meta({ description: 'Information useful for streaming straggler identification and debugging.' })

export type StreamingStragglerInfo = z.infer<typeof StreamingStragglerInfoSchema>

export const StragglerSchema = z
  .object({
    batchStraggler: StragglerInfoSchema.meta({
      description: 'Batch straggler identification and debugging information.',
    }).exactOptional(),
    streamingStraggler: StreamingStragglerInfoSchema.meta({
      description: 'Streaming straggler identification and debugging information.',
    }).exactOptional(),
  })
  .meta({ description: 'Information for a straggler.' })

export type Straggler = z.infer<typeof StragglerSchema>

export const StragglerSummarySchema = z
  .object({
    recentStragglers: z
      .array(StragglerSchema)
      .meta({ description: 'The most recent stragglers.' })
      .exactOptional(),
    stragglerCauseCount: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Aggregated counts of straggler causes, keyed by the string representation of the StragglerCause enum.',
      })
      .exactOptional(),
    totalStragglerCount: z
      .string()
      .meta({ description: 'The total count of stragglers.' })
      .exactOptional(),
  })
  .meta({ description: 'Summarized straggler identification details.' })

export type StragglerSummary = z.infer<typeof StragglerSummarySchema>

export const StageSummarySchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'End time of this stage. If the work item is completed, this is the actual end time of the stage. Otherwise, it is the predicted end time.',
      })
      .exactOptional(),
    metrics: z
      .array(MetricUpdateSchema)
      .meta({ description: 'Metrics for this stage.' })
      .exactOptional(),
    progress: ProgressTimeseriesSchema.meta({
      description: 'Progress for this stage. Only applicable to Batch jobs.',
    }).exactOptional(),
    stageId: z.string().meta({ description: 'ID of this stage' }).exactOptional(),
    startTime: z.string().meta({ description: 'Start time of this stage.' }).exactOptional(),
    state: z
      .enum([
        'EXECUTION_STATE_UNKNOWN',
        'EXECUTION_STATE_NOT_STARTED',
        'EXECUTION_STATE_RUNNING',
        'EXECUTION_STATE_SUCCEEDED',
        'EXECUTION_STATE_FAILED',
        'EXECUTION_STATE_CANCELLED',
      ])
      .meta({ description: 'State of this stage.' })
      .exactOptional(),
    stragglerSummary: StragglerSummarySchema.meta({
      description: 'Straggler summary for this stage.',
    }).exactOptional(),
  })
  .meta({ description: 'Information about a particular execution stage of a job.' })

export type StageSummary = z.infer<typeof StageSummarySchema>

export const JobExecutionDetailsSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'If present, this response does not contain all requested tasks. To obtain the next page of results, repeat the request with page_token set to this value.',
      })
      .exactOptional(),
    stages: z
      .array(StageSummarySchema)
      .meta({ description: 'The stages of the job execution.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about the execution of a job.' })

export type JobExecutionDetails = z.infer<typeof JobExecutionDetailsSchema>

export const JobMessageSchema = z
  .object({
    id: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
    messageImportance: z
      .enum([
        'JOB_MESSAGE_IMPORTANCE_UNKNOWN',
        'JOB_MESSAGE_DEBUG',
        'JOB_MESSAGE_DETAILED',
        'JOB_MESSAGE_BASIC',
        'JOB_MESSAGE_WARNING',
        'JOB_MESSAGE_ERROR',
      ])
      .meta({ description: 'Importance level of the message.' })
      .exactOptional(),
    messageText: z.string().meta({ description: 'The text of the message.' }).exactOptional(),
    time: z.string().meta({ description: 'The timestamp of the message.' }).exactOptional(),
  })
  .meta({ description: 'A particular message pertaining to a Dataflow job.' })

export type JobMessage = z.infer<typeof JobMessageSchema>

export const JobMetricsSchema = z
  .object({
    metricTime: z
      .string()
      .meta({ description: 'Timestamp as of which metric values are current.' })
      .exactOptional(),
    metrics: z
      .array(MetricUpdateSchema)
      .meta({ description: 'All metrics for this job.' })
      .exactOptional(),
  })
  .meta({
    description:
      'JobMetrics contains a collection of metrics describing the detailed progress of a Dataflow job. Metrics correspond to user-defined and system-defined metrics in the job. For more information, see [Dataflow job metrics] (https://cloud.google.com/dataflow/docs/guides/using-monitoring-intf). This resource captures only the most recent values of each metric; time-series data can be queried for them (under the same metric names) from Cloud Monitoring.',
  })

export type JobMetrics = z.infer<typeof JobMetricsSchema>

export const KeyRangeDataDiskAssignmentSchema = z
  .object({
    dataDisk: z
      .string()
      .meta({
        description:
          'The name of the data disk where data for this range is stored. This name is local to the Google Cloud Platform project and uniquely identifies the disk within that project, for example "myproject-1014-104817-4c2-harness-0-disk-1".',
      })
      .exactOptional(),
    end: z.string().meta({ description: 'The end (exclusive) of the key range.' }).exactOptional(),
    start: z
      .string()
      .meta({ description: 'The start (inclusive) of the key range.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Data disk assignment information for a specific key-range of a sharded computation. Currently we only support UTF-8 character splits to simplify encoding into JSON.',
  })

export type KeyRangeDataDiskAssignment = z.infer<typeof KeyRangeDataDiskAssignmentSchema>

export const LaunchFlexTemplateParameterSchema = z
  .object({
    containerSpec: ContainerSpecSchema.meta({
      description: 'Spec about the container image to launch.',
    }).exactOptional(),
    containerSpecGcsPath: z
      .string()
      .meta({
        description: 'Cloud Storage path to a file with json serialized ContainerSpec as content.',
      })
      .exactOptional(),
    environment: FlexTemplateRuntimeEnvironmentSchema.meta({
      description: 'The runtime environment for the FlexTemplate job',
    }).exactOptional(),
    jobName: z
      .string()
      .meta({
        description:
          'Required. The job name to use for the created job. For update job request, job name should be same as the existing running job.',
      })
      .exactOptional(),
    launchOptions: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Launch options for this flex template job. This is a common set of options across languages and templates. This should not be used to pass job parameters.',
      })
      .exactOptional(),
    parameters: z
      .record(z.string(), z.string())
      .meta({ description: 'The parameters for FlexTemplate. Ex. {"num_workers":"5"}' })
      .exactOptional(),
    transformNameMappings: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Use this to pass transform_name_mappings for streaming update jobs. Ex:{"oldTransformName":"newTransformName",...}\'',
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
  .meta({ description: 'Launch FlexTemplate Parameter.' })

export type LaunchFlexTemplateParameter = z.infer<typeof LaunchFlexTemplateParameterSchema>

export const LaunchFlexTemplateRequestSchema = z
  .object({
    launchParameter: LaunchFlexTemplateParameterSchema.meta({
      description: 'Required. Parameter to launch a job form Flex Template.',
    }).exactOptional(),
    validateOnly: z
      .boolean()
      .meta({
        description:
          'If true, the request is validated but not actually executed. Defaults to false.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to launch a Cloud Dataflow job from a FlexTemplate.' })

export type LaunchFlexTemplateRequest = z.infer<typeof LaunchFlexTemplateRequestSchema>

export const LaunchFlexTemplateResponseSchema = z
  .object({
    job: JobSchema.meta({
      description:
        'The job that was launched, if the request was not a dry run and the job was successfully launched.',
    }).exactOptional(),
  })
  .meta({ description: 'Response to the request to launch a job from Flex Template.' })

export type LaunchFlexTemplateResponse = z.infer<typeof LaunchFlexTemplateResponseSchema>

export const LaunchTemplateParametersSchema = z
  .object({
    environment: RuntimeEnvironmentSchema.meta({
      description: 'The runtime environment for the job.',
    }).exactOptional(),
    jobName: z
      .string()
      .meta({
        description:
          'Required. The job name to use for the created job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
      })
      .exactOptional(),
    parameters: z
      .record(z.string(), z.string())
      .meta({ description: 'The runtime parameters to pass to the job.' })
      .exactOptional(),
    transformNameMapping: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Only applicable when updating a pipeline. Map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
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
  .meta({
    description:
      'Parameters to provide to the template being launched. Note that the [metadata in the pipeline code] (https://cloud.google.com/dataflow/docs/guides/templates/creating-templates#metadata) determines which runtime parameters are valid.',
  })

export type LaunchTemplateParameters = z.infer<typeof LaunchTemplateParametersSchema>

export const LaunchTemplateResponseSchema = z
  .object({
    job: JobSchema.meta({
      description:
        'The job that was launched, if the request was not a dry run and the job was successfully launched.',
    }).exactOptional(),
  })
  .meta({ description: 'Response to the request to launch a template.' })

export type LaunchTemplateResponse = z.infer<typeof LaunchTemplateResponseSchema>

export const LeaseWorkItemRequestSchema = z
  .object({
    currentWorkerTime: z
      .string()
      .meta({ description: 'The current timestamp at the worker.' })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          "The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the WorkItem's job.",
      })
      .exactOptional(),
    requestedLeaseDuration: z
      .string()
      .meta({ description: 'The initial lease period.' })
      .exactOptional(),
    unifiedWorkerRequest: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({ description: 'Untranslated bag-of-bytes WorkRequest from UnifiedWorker.' })
      .exactOptional(),
    workItemTypes: z
      .array(z.string())
      .meta({ description: 'Filter for WorkItem type.' })
      .exactOptional(),
    workerCapabilities: z
      .array(z.string())
      .meta({
        description:
          'Worker capabilities. WorkItems might be limited to workers with specific capabilities.',
      })
      .exactOptional(),
    workerId: z
      .string()
      .meta({
        description:
          'Identifies the worker leasing work -- typically the ID of the virtual machine running the worker.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to lease WorkItems.' })

export type LeaseWorkItemRequest = z.infer<typeof LeaseWorkItemRequestSchema>

export const MultiOutputInfoSchema = z
  .object({
    tag: z
      .string()
      .meta({
        description:
          'The id of the tag the user code will emit to this output by; this should correspond to the tag of some SideInputInfo.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about an output of a multi-output DoFn.' })

export type MultiOutputInfo = z.infer<typeof MultiOutputInfoSchema>

export const SideInputInfoSchema = z
  .object({
    kind: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'How to interpret the source element(s) as a side input value.' })
      .exactOptional(),
    sources: z
      .array(SourceSchema)
      .meta({
        description:
          'The source(s) to read element(s) from to get the value of this side input. If more than one source, then the elements are taken from the sources, in the specified order if order matters. At least one source is required.',
      })
      .exactOptional(),
    tag: z
      .string()
      .meta({
        description:
          'The id of the tag the user code will access this side input by; this should correspond to the tag of some MultiOutputInfo.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about a side input of a DoFn or an input of a SeqDoFn.' })

export type SideInputInfo = z.infer<typeof SideInputInfoSchema>

export const ParDoInstructionSchema = z
  .object({
    input: InstructionInputSchema.meta({ description: 'The input.' }).exactOptional(),
    multiOutputInfos: z
      .array(MultiOutputInfoSchema)
      .meta({ description: 'Information about each of the outputs, if user_fn is a MultiDoFn.' })
      .exactOptional(),
    numOutputs: z.int32().meta({ description: 'The number of outputs.' }).exactOptional(),
    sideInputs: z
      .array(SideInputInfoSchema)
      .meta({ description: 'Zero or more side inputs.' })
      .exactOptional(),
    userFn: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'The user function to invoke.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An instruction that does a ParDo operation. Takes one main input and zero or more side inputs, and produces zero or more outputs. Runs user code.',
  })

export type ParDoInstruction = z.infer<typeof ParDoInstructionSchema>

export const PartialGroupByKeyInstructionSchema = z
  .object({
    input: InstructionInputSchema.meta({
      description: 'Describes the input to the partial group-by-key instruction.',
    }).exactOptional(),
    inputElementCodec: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'The codec to use for interpreting an element in the input PTable.' })
      .exactOptional(),
    originalCombineValuesInputStoreName: z
      .string()
      .meta({
        description:
          'If this instruction includes a combining function this is the name of the intermediate store between the GBK and the CombineValues.',
      })
      .exactOptional(),
    originalCombineValuesStepName: z
      .string()
      .meta({
        description:
          'If this instruction includes a combining function, this is the name of the CombineValues instruction lifted into this instruction.',
      })
      .exactOptional(),
    sideInputs: z
      .array(SideInputInfoSchema)
      .meta({ description: 'Zero or more side inputs.' })
      .exactOptional(),
    valueCombiningFn: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'The value combining function to invoke.' })
      .exactOptional(),
  })
  .meta({
    description: 'An instruction that does a partial group-by-key. One input and one output.',
  })

export type PartialGroupByKeyInstruction = z.infer<typeof PartialGroupByKeyInstructionSchema>

export const ReadInstructionSchema = z
  .object({
    source: SourceSchema.meta({ description: 'The source to read from.' }).exactOptional(),
  })
  .meta({ description: 'An instruction that reads records. Takes no inputs, produces one output.' })

export type ReadInstruction = z.infer<typeof ReadInstructionSchema>

export const SinkSchema = z
  .object({
    codec: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'The codec to use to encode data written to the sink.' })
      .exactOptional(),
    spec: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'The sink to write to, plus its parameters.' })
      .exactOptional(),
  })
  .meta({ description: 'A sink that records can be encoded and written to.' })

export type Sink = z.infer<typeof SinkSchema>

export const WriteInstructionSchema = z
  .object({
    input: InstructionInputSchema.meta({ description: 'The input.' }).exactOptional(),
    sink: SinkSchema.meta({ description: 'The sink to write to.' }).exactOptional(),
  })
  .meta({
    description: 'An instruction that writes records. Takes one input, produces no outputs.',
  })

export type WriteInstruction = z.infer<typeof WriteInstructionSchema>

export const ParallelInstructionSchema = z
  .object({
    flatten: FlattenInstructionSchema.meta({
      description: 'Additional information for Flatten instructions.',
    }).exactOptional(),
    name: z.string().meta({ description: 'User-provided name of this operation.' }).exactOptional(),
    originalName: z
      .string()
      .meta({
        description: 'System-defined name for the operation in the original workflow graph.',
      })
      .exactOptional(),
    outputs: z
      .array(InstructionOutputSchema)
      .meta({ description: 'Describes the outputs of the instruction.' })
      .exactOptional(),
    parDo: ParDoInstructionSchema.meta({
      description: 'Additional information for ParDo instructions.',
    }).exactOptional(),
    partialGroupByKey: PartialGroupByKeyInstructionSchema.meta({
      description: 'Additional information for PartialGroupByKey instructions.',
    }).exactOptional(),
    read: ReadInstructionSchema.meta({
      description: 'Additional information for Read instructions.',
    }).exactOptional(),
    systemName: z
      .string()
      .meta({ description: 'System-defined name of this operation. Unique across the workflow.' })
      .exactOptional(),
    write: WriteInstructionSchema.meta({
      description: 'Additional information for Write instructions.',
    }).exactOptional(),
  })
  .meta({ description: 'Describes a particular operation comprising a MapTask.' })

export type ParallelInstruction = z.infer<typeof ParallelInstructionSchema>

export const MapTaskSchema = z
  .object({
    counterPrefix: z
      .string()
      .meta({
        description:
          'Counter prefix that can be used to prefix counters. Not currently used in Dataflow.',
      })
      .exactOptional(),
    instructions: z
      .array(ParallelInstructionSchema)
      .meta({ description: 'The instructions in the MapTask.' })
      .exactOptional(),
    stageName: z
      .string()
      .meta({
        description:
          'System-defined name of the stage containing this MapTask. Unique across the workflow.',
      })
      .exactOptional(),
    systemName: z
      .string()
      .meta({ description: 'System-defined name of this MapTask. Unique across the workflow.' })
      .exactOptional(),
  })
  .meta({
    description:
      "MapTask consists of an ordered set of instructions, each of which describes one particular low-level operation for the worker to perform in order to accomplish the MapTask's WorkItem. Each instruction must appear in the list before any instructions which depends on its output.",
  })

export type MapTask = z.infer<typeof MapTaskSchema>

export const SeqMapTaskOutputInfoSchema = z
  .object({
    sink: SinkSchema.meta({
      description: 'The sink to write the output value to.',
    }).exactOptional(),
    tag: z
      .string()
      .meta({ description: 'The id of the TupleTag the user code will tag the output value by.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about an output of a SeqMapTask.' })

export type SeqMapTaskOutputInfo = z.infer<typeof SeqMapTaskOutputInfoSchema>

export const SeqMapTaskSchema = z
  .object({
    inputs: z
      .array(SideInputInfoSchema)
      .meta({ description: 'Information about each of the inputs.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The user-provided name of the SeqDo operation.' })
      .exactOptional(),
    outputInfos: z
      .array(SeqMapTaskOutputInfoSchema)
      .meta({ description: 'Information about each of the outputs.' })
      .exactOptional(),
    stageName: z
      .string()
      .meta({
        description:
          'System-defined name of the stage containing the SeqDo operation. Unique across the workflow.',
      })
      .exactOptional(),
    systemName: z
      .string()
      .meta({
        description: 'System-defined name of the SeqDo operation. Unique across the workflow.',
      })
      .exactOptional(),
    userFn: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'The user function to invoke.' })
      .exactOptional(),
  })
  .meta({ description: 'Describes a particular function to invoke.' })

export type SeqMapTask = z.infer<typeof SeqMapTaskSchema>

export const ShellTaskSchema = z
  .object({
    command: z.string().meta({ description: 'The shell command to run.' }).exactOptional(),
    exitCode: z.int32().meta({ description: 'Exit code for the task.' }).exactOptional(),
  })
  .meta({ description: 'A task which consists of a shell command for the worker to execute.' })

export type ShellTask = z.infer<typeof ShellTaskSchema>

export const SourceGetMetadataRequestSchema = z
  .object({
    source: SourceSchema.meta({
      description: 'Specification of the source whose metadata should be computed.',
    }).exactOptional(),
  })
  .meta({ description: 'A request to compute the SourceMetadata of a Source.' })

export type SourceGetMetadataRequest = z.infer<typeof SourceGetMetadataRequestSchema>

export const SourceSplitOptionsSchema = z
  .object({
    desiredBundleSizeBytes: z
      .string()
      .meta({
        description:
          'The source should be split into a set of bundles where the estimated size of each is approximately this many bytes.',
      })
      .exactOptional(),
    desiredShardSizeBytes: z
      .string()
      .meta({ description: 'DEPRECATED in favor of desired_bundle_size_bytes.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Hints for splitting a Source into bundles (parts for parallel processing) using SourceSplitRequest.',
  })

export type SourceSplitOptions = z.infer<typeof SourceSplitOptionsSchema>

export const SourceSplitRequestSchema = z
  .object({
    options: SourceSplitOptionsSchema.meta({
      description: 'Hints for tuning the splitting process.',
    }).exactOptional(),
    source: SourceSchema.meta({
      description: 'Specification of the source to be split.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents the operation to split a high-level Source specification into bundles (parts for parallel processing). At a high level, splitting of a source into bundles happens as follows: SourceSplitRequest is applied to the source. If it returns SOURCE_SPLIT_OUTCOME_USE_CURRENT, no further splitting happens and the source is used "as is". Otherwise, splitting is applied recursively to each produced DerivedSource. As an optimization, for any Source, if its does_not_need_splitting is true, the framework assumes that splitting this source would return SOURCE_SPLIT_OUTCOME_USE_CURRENT, and doesn\'t initiate a SourceSplitRequest. This applies both to the initial source being split and to bundles produced from it.',
  })

export type SourceSplitRequest = z.infer<typeof SourceSplitRequestSchema>

export const SourceOperationRequestSchema = z
  .object({
    getMetadata: SourceGetMetadataRequestSchema.meta({
      description: 'Information about a request to get metadata about a source.',
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'User-provided name of the Read instruction for this source.' })
      .exactOptional(),
    originalName: z
      .string()
      .meta({
        description:
          'System-defined name for the Read instruction for this source in the original workflow graph.',
      })
      .exactOptional(),
    split: SourceSplitRequestSchema.meta({
      description: 'Information about a request to split a source.',
    }).exactOptional(),
    stageName: z
      .string()
      .meta({
        description:
          'System-defined name of the stage containing the source operation. Unique across the workflow.',
      })
      .exactOptional(),
    systemName: z
      .string()
      .meta({
        description:
          'System-defined name of the Read instruction for this source. Unique across the workflow.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A work item that represents the different operations that can be performed on a user-defined Source specification.',
  })

export type SourceOperationRequest = z.infer<typeof SourceOperationRequestSchema>

export const StreamingComputationRangesSchema = z
  .object({
    computationId: z.string().meta({ description: 'The ID of the computation.' }).exactOptional(),
    rangeAssignments: z
      .array(KeyRangeDataDiskAssignmentSchema)
      .meta({ description: 'Data disk assignments for ranges from this computation.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes full or partial data disk assignment information of the computation ranges.',
  })

export type StreamingComputationRanges = z.infer<typeof StreamingComputationRangesSchema>

export const MountedDataDiskSchema = z
  .object({
    dataDisk: z
      .string()
      .meta({
        description:
          'The name of the data disk. This name is local to the Google Cloud Platform project and uniquely identifies the disk within that project, for example "myproject-1014-104817-4c2-harness-0-disk-1".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes mounted data disk.' })

export type MountedDataDisk = z.infer<typeof MountedDataDiskSchema>

export const StreamingComputationTaskSchema = z
  .object({
    computationRanges: z
      .array(StreamingComputationRangesSchema)
      .meta({
        description: 'Contains ranges of a streaming computation this task should apply to.',
      })
      .exactOptional(),
    dataDisks: z
      .array(MountedDataDiskSchema)
      .meta({ description: 'Describes the set of data disks this task should apply to.' })
      .exactOptional(),
    taskType: z
      .enum([
        'STREAMING_COMPUTATION_TASK_UNKNOWN',
        'STREAMING_COMPUTATION_TASK_STOP',
        'STREAMING_COMPUTATION_TASK_START',
      ])
      .meta({ description: 'A type of streaming computation task.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A task which describes what action should be performed for the specified streaming computation ranges.',
  })

export type StreamingComputationTask = z.infer<typeof StreamingComputationTaskSchema>

export const StreamingComputationConfigSchema = z
  .object({
    computationId: z
      .string()
      .meta({ description: 'Unique identifier for this computation.' })
      .exactOptional(),
    instructions: z
      .array(ParallelInstructionSchema)
      .meta({ description: 'Instructions that comprise the computation.' })
      .exactOptional(),
    stageName: z.string().meta({ description: 'Stage name of this computation.' }).exactOptional(),
    systemName: z
      .string()
      .meta({ description: 'System defined name for this computation.' })
      .exactOptional(),
    transformUserNameToStateFamily: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Map from user name of stateful transforms in this stage to their state family.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration information for a single streaming computation.' })

export type StreamingComputationConfig = z.infer<typeof StreamingComputationConfigSchema>

export const StreamingConfigTaskSchema = z
  .object({
    commitStreamChunkSizeBytes: z
      .string()
      .meta({ description: 'Chunk size for commit streams from the harness to windmill.' })
      .exactOptional(),
    getDataStreamChunkSizeBytes: z
      .string()
      .meta({ description: 'Chunk size for get data streams from the harness to windmill.' })
      .exactOptional(),
    maxWorkItemCommitBytes: z
      .string()
      .meta({ description: 'Maximum size for work item commit supported windmill storage layer.' })
      .exactOptional(),
    streamingComputationConfigs: z
      .array(StreamingComputationConfigSchema)
      .meta({ description: 'Set of computation configuration information.' })
      .exactOptional(),
    userStepToStateFamilyNameMap: z
      .record(z.string(), z.string())
      .meta({ description: 'Map from user step names to state families.' })
      .exactOptional(),
    windmillServiceEndpoint: z
      .string()
      .meta({
        description:
          'If present, the worker must use this endpoint to communicate with Windmill Service dispatchers, otherwise the worker must continue to use whatever endpoint it had been using.',
      })
      .exactOptional(),
    windmillServicePort: z
      .string()
      .meta({
        description:
          'If present, the worker must use this port to communicate with Windmill Service dispatchers. Only applicable when windmill_service_endpoint is specified.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A task that carries configuration information for streaming computations.',
  })

export type StreamingConfigTask = z.infer<typeof StreamingConfigTaskSchema>

export const StreamingApplianceSnapshotConfigSchema = z
  .object({
    importStateEndpoint: z
      .string()
      .meta({ description: 'Indicates which endpoint is used to import appliance state.' })
      .exactOptional(),
    snapshotId: z
      .string()
      .meta({ description: 'If set, indicates the snapshot id for the snapshot being performed.' })
      .exactOptional(),
  })
  .meta({ description: 'Streaming appliance snapshot configuration.' })

export type StreamingApplianceSnapshotConfig = z.infer<
  typeof StreamingApplianceSnapshotConfigSchema
>

export const TopologyConfigSchema = z
  .object({
    computations: z
      .array(ComputationTopologySchema)
      .meta({ description: 'The computations associated with a streaming Dataflow job.' })
      .exactOptional(),
    dataDiskAssignments: z
      .array(DataDiskAssignmentSchema)
      .meta({ description: 'The disks assigned to a streaming Dataflow job.' })
      .exactOptional(),
    forwardingKeyBits: z
      .int32()
      .meta({ description: 'The size (in bits) of keys that will be assigned to source messages.' })
      .exactOptional(),
    persistentStateVersion: z
      .int32()
      .meta({ description: 'Version number for persistent state.' })
      .exactOptional(),
    userStageToComputationNameMap: z
      .record(z.string(), z.string())
      .meta({ description: 'Maps user stage names to stable computation names.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Global topology of the streaming Dataflow job, including all computations and their sharded locations.',
  })

export type TopologyConfig = z.infer<typeof TopologyConfigSchema>

export const StreamingSetupTaskSchema = z
  .object({
    drain: z.boolean().meta({ description: 'The user has requested drain.' }).exactOptional(),
    receiveWorkPort: z
      .int32()
      .meta({
        description:
          'The TCP port on which the worker should listen for messages from other streaming computation workers.',
      })
      .exactOptional(),
    snapshotConfig: StreamingApplianceSnapshotConfigSchema.meta({
      description: 'Configures streaming appliance snapshot.',
    }).exactOptional(),
    streamingComputationTopology: TopologyConfigSchema.meta({
      description: 'The global topology of the streaming Dataflow job.',
    }).exactOptional(),
    workerHarnessPort: z
      .int32()
      .meta({
        description:
          'The TCP port used by the worker to communicate with the Dataflow worker harness.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A task which initializes part of a streaming Dataflow job.' })

export type StreamingSetupTask = z.infer<typeof StreamingSetupTaskSchema>

export const WorkItemSchema = z
  .object({
    configuration: z
      .string()
      .meta({ description: 'Work item-specific configuration as an opaque blob.' })
      .exactOptional(),
    id: z.string().meta({ description: 'Identifies this WorkItem.' }).exactOptional(),
    initialReportIndex: z
      .string()
      .meta({ description: 'The initial index to use when reporting the status of the WorkItem.' })
      .exactOptional(),
    jobId: z
      .string()
      .meta({ description: 'Identifies the workflow job this WorkItem belongs to.' })
      .exactOptional(),
    leaseExpireTime: z
      .string()
      .meta({ description: 'Time when the lease on this Work will expire.' })
      .exactOptional(),
    mapTask: MapTaskSchema.meta({
      description: 'Additional information for MapTask WorkItems.',
    }).exactOptional(),
    packages: z
      .array(PackageSchema)
      .meta({
        description:
          'Any required packages that need to be fetched in order to execute this WorkItem.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'Identifies the cloud project this WorkItem belongs to.' })
      .exactOptional(),
    reportStatusInterval: z
      .string()
      .meta({ description: 'Recommended reporting interval.' })
      .exactOptional(),
    seqMapTask: SeqMapTaskSchema.meta({
      description: 'Additional information for SeqMapTask WorkItems.',
    }).exactOptional(),
    shellTask: ShellTaskSchema.meta({
      description: 'Additional information for ShellTask WorkItems.',
    }).exactOptional(),
    sourceOperationTask: SourceOperationRequestSchema.meta({
      description: 'Additional information for source operation WorkItems.',
    }).exactOptional(),
    streamingComputationTask: StreamingComputationTaskSchema.meta({
      description: 'Additional information for StreamingComputationTask WorkItems.',
    }).exactOptional(),
    streamingConfigTask: StreamingConfigTaskSchema.meta({
      description: 'Additional information for StreamingConfigTask WorkItems.',
    }).exactOptional(),
    streamingSetupTask: StreamingSetupTaskSchema.meta({
      description: 'Additional information for StreamingSetupTask WorkItems.',
    }).exactOptional(),
  })
  .meta({
    description:
      'WorkItem represents basic information about a WorkItem to be executed in the cloud.',
  })

export type WorkItem = z.infer<typeof WorkItemSchema>

export const LeaseWorkItemResponseSchema = z
  .object({
    unifiedWorkerResponse: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({ description: 'Untranslated bag-of-bytes WorkResponse for UnifiedWorker.' })
      .exactOptional(),
    workItems: z
      .array(WorkItemSchema)
      .meta({ description: 'A list of the leased WorkItems.' })
      .exactOptional(),
  })
  .meta({ description: 'Response to a request to lease WorkItems.' })

export type LeaseWorkItemResponse = z.infer<typeof LeaseWorkItemResponseSchema>

export const ListJobMessagesResponseSchema = z
  .object({
    autoscalingEvents: z
      .array(AutoscalingEventSchema)
      .meta({ description: 'Autoscaling events in ascending timestamp order.' })
      .exactOptional(),
    jobMessages: z
      .array(JobMessageSchema)
      .meta({ description: 'Messages in ascending timestamp order.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The token to obtain the next page of results if there are more.' })
      .exactOptional(),
  })
  .meta({ description: 'Response to a request to list job messages.' })

export type ListJobMessagesResponse = z.infer<typeof ListJobMessagesResponseSchema>

export const ListJobsResponseSchema = z
  .object({
    failedLocation: z
      .array(FailedLocationSchema)
      .meta({
        description:
          'Zero or more messages describing the [regional endpoints] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that failed to respond.',
      })
      .exactOptional(),
    jobs: z
      .array(JobSchema)
      .meta({ description: 'A subset of the requested job information.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Set if there may be more results than fit in this response.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Response to a request to list Cloud Dataflow jobs in a project. This might be a partial response, depending on the page size in the ListJobsRequest. However, if the project does not have any jobs, an instance of ListJobsResponse is not returned and the requests's response body is empty {}.",
  })

export type ListJobsResponse = z.infer<typeof ListJobsResponseSchema>

export const PubsubSnapshotMetadataSchema = z
  .object({
    expireTime: z
      .string()
      .meta({ description: 'The expire time of the Pubsub snapshot.' })
      .exactOptional(),
    snapshotName: z
      .string()
      .meta({ description: 'The name of the Pubsub snapshot.' })
      .exactOptional(),
    topicName: z.string().meta({ description: 'The name of the Pubsub topic.' }).exactOptional(),
  })
  .meta({ description: 'Represents a Pubsub snapshot.' })

export type PubsubSnapshotMetadata = z.infer<typeof PubsubSnapshotMetadataSchema>

export const SnapshotSchema = z
  .object({
    creationTime: z
      .string()
      .meta({ description: 'The time this snapshot was created.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'User specified description of the snapshot. Maybe empty.' })
      .exactOptional(),
    diskSizeBytes: z
      .string()
      .meta({
        description:
          'The disk byte size of the snapshot. Only available for snapshots in READY state.',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique ID of this snapshot.' }).exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'The project this snapshot belongs to.' })
      .exactOptional(),
    pubsubMetadata: z
      .array(PubsubSnapshotMetadataSchema)
      .meta({ description: 'Pub/Sub snapshot metadata.' })
      .exactOptional(),
    region: z
      .string()
      .meta({ description: 'Cloud region where this snapshot lives in, e.g., "us-central1".' })
      .exactOptional(),
    sourceJobId: z
      .string()
      .meta({ description: 'The job this snapshot was created from.' })
      .exactOptional(),
    state: z
      .enum(['UNKNOWN_SNAPSHOT_STATE', 'PENDING', 'RUNNING', 'READY', 'FAILED', 'DELETED'])
      .meta({ description: 'State of the snapshot.' })
      .exactOptional(),
    ttl: z
      .string()
      .meta({ description: 'The time after which this snapshot will be automatically deleted.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a snapshot of a job.' })

export type Snapshot = z.infer<typeof SnapshotSchema>

export const ListSnapshotsResponseSchema = z
  .object({
    snapshots: z.array(SnapshotSchema).meta({ description: 'Returned snapshots.' }).exactOptional(),
  })
  .meta({ description: 'List of snapshots.' })

export type ListSnapshotsResponse = z.infer<typeof ListSnapshotsResponseSchema>

export const MemInfoSchema = z
  .object({
    currentLimitBytes: z
      .string()
      .meta({ description: 'Instantenous memory limit in bytes.' })
      .exactOptional(),
    currentOoms: z
      .string()
      .meta({
        description:
          'Number of Out of Memory (OOM) events recorded since the previous measurement.',
      })
      .exactOptional(),
    currentRssBytes: z
      .string()
      .meta({ description: 'Instantenous memory (RSS) size in bytes.' })
      .exactOptional(),
    timestamp: z.string().meta({ description: 'Timestamp of the measurement.' }).exactOptional(),
    totalGbMs: z
      .string()
      .meta({ description: 'Total memory (RSS) usage since start up in GB * ms.' })
      .exactOptional(),
  })
  .meta({
    description: 'Information about the memory usage of a worker or a container within a worker.',
  })

export type MemInfo = z.infer<typeof MemInfoSchema>

export const MetricShortIdSchema = z
  .object({
    metricIndex: z
      .int32()
      .meta({
        description:
          'The index of the corresponding metric in the ReportWorkItemStatusRequest. Required.',
      })
      .exactOptional(),
    shortId: z
      .string()
      .meta({ description: 'The service-generated short identifier for the metric.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The metric short id is returned to the user alongside an offset into ReportWorkItemStatusRequest',
  })

export type MetricShortId = z.infer<typeof MetricShortIdSchema>

export const SourceSplitShardSchema = z
  .object({
    derivationMode: z
      .enum([
        'SOURCE_DERIVATION_MODE_UNKNOWN',
        'SOURCE_DERIVATION_MODE_INDEPENDENT',
        'SOURCE_DERIVATION_MODE_CHILD_OF_CURRENT',
        'SOURCE_DERIVATION_MODE_SIBLING_OF_CURRENT',
      ])
      .meta({ description: 'DEPRECATED' })
      .exactOptional(),
    source: SourceSchema.meta({ description: 'DEPRECATED' }).exactOptional(),
  })
  .meta({ description: 'DEPRECATED in favor of DerivedSource.' })

export type SourceSplitShard = z.infer<typeof SourceSplitShardSchema>

export const SourceForkSchema = z
  .object({
    primary: SourceSplitShardSchema.meta({ description: 'DEPRECATED' }).exactOptional(),
    primarySource: DerivedSourceSchema.meta({ description: 'DEPRECATED' }).exactOptional(),
    residual: SourceSplitShardSchema.meta({ description: 'DEPRECATED' }).exactOptional(),
    residualSource: DerivedSourceSchema.meta({ description: 'DEPRECATED' }).exactOptional(),
  })
  .meta({ description: 'DEPRECATED in favor of DynamicSourceSplit.' })

export type SourceFork = z.infer<typeof SourceForkSchema>

export const SourceGetMetadataResponseSchema = z
  .object({
    metadata: SourceMetadataSchema.meta({ description: 'The computed metadata.' }).exactOptional(),
  })
  .meta({ description: 'The result of a SourceGetMetadataOperation.' })

export type SourceGetMetadataResponse = z.infer<typeof SourceGetMetadataResponseSchema>

export const SourceSplitResponseSchema = z
  .object({
    bundles: z
      .array(DerivedSourceSchema)
      .meta({
        description:
          'If outcome is SPLITTING_HAPPENED, then this is a list of bundles into which the source was split. Otherwise this field is ignored. This list can be empty, which means the source represents an empty input.',
      })
      .exactOptional(),
    outcome: z
      .enum([
        'SOURCE_SPLIT_OUTCOME_UNKNOWN',
        'SOURCE_SPLIT_OUTCOME_USE_CURRENT',
        'SOURCE_SPLIT_OUTCOME_SPLITTING_HAPPENED',
      ])
      .meta({
        description:
          'Indicates whether splitting happened and produced a list of bundles. If this is USE_CURRENT_SOURCE_AS_IS, the current source should be processed "as is" without splitting. "bundles" is ignored in this case. If this is SPLITTING_HAPPENED, then "bundles" contains a list of bundles into which the source was split.',
      })
      .exactOptional(),
    shards: z
      .array(SourceSplitShardSchema)
      .meta({ description: 'DEPRECATED in favor of bundles.' })
      .exactOptional(),
  })
  .meta({ description: 'The response to a SourceSplitRequest.' })

export type SourceSplitResponse = z.infer<typeof SourceSplitResponseSchema>

export const SourceOperationResponseSchema = z
  .object({
    getMetadata: SourceGetMetadataResponseSchema.meta({
      description: 'A response to a request to get metadata about a source.',
    }).exactOptional(),
    split: SourceSplitResponseSchema.meta({
      description: 'A response to a request to split a source.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The result of a SourceOperationRequest, specified in ReportWorkItemStatusRequest.source_operation when the work item is completed.',
  })

export type SourceOperationResponse = z.infer<typeof SourceOperationResponseSchema>

export const WorkItemStatusSchema = z
  .object({
    completed: z
      .boolean()
      .meta({ description: 'True if the WorkItem was completed (successfully or unsuccessfully).' })
      .exactOptional(),
    counterUpdates: z
      .array(CounterUpdateSchema)
      .meta({ description: 'Worker output counters for this WorkItem.' })
      .exactOptional(),
    dynamicSourceSplit: DynamicSourceSplitSchema.meta({
      description: 'See documentation of stop_position.',
    }).exactOptional(),
    errors: z
      .array(StatusSchema)
      .meta({
        description:
          'Specifies errors which occurred during processing. If errors are provided, and completed = true, then the WorkItem is considered to have failed.',
      })
      .exactOptional(),
    metricUpdates: z
      .array(MetricUpdateSchema)
      .meta({ description: 'DEPRECATED in favor of counter_updates.' })
      .exactOptional(),
    progress: ApproximateProgressSchema.meta({
      description: 'DEPRECATED in favor of reported_progress.',
    }).exactOptional(),
    reportIndex: z
      .string()
      .meta({
        description:
          "The report index. When a WorkItem is leased, the lease will contain an initial report index. When a WorkItem's status is reported to the system, the report should be sent with that report index, and the response will contain the index the worker should use for the next report. Reports received with unexpected index values will be rejected by the service. In order to preserve idempotency, the worker should not alter the contents of a report, even if the worker must submit the same report multiple times before getting back a response. The worker should not submit a subsequent report until the response for the previous report had been received from the service.",
      })
      .exactOptional(),
    reportedProgress: ApproximateReportedProgressSchema.meta({
      description: "The worker's progress through this WorkItem.",
    }).exactOptional(),
    requestedLeaseDuration: z
      .string()
      .meta({ description: 'Amount of time the worker requests for its lease.' })
      .exactOptional(),
    sourceFork: SourceForkSchema.meta({
      description: 'DEPRECATED in favor of dynamic_source_split.',
    }).exactOptional(),
    sourceOperationResponse: SourceOperationResponseSchema.meta({
      description:
        'If the work item represented a SourceOperationRequest, and the work is completed, contains the result of the operation.',
    }).exactOptional(),
    stopPosition: PositionSchema.meta({
      description:
        'A worker may split an active map task in two parts, "primary" and "residual", continuing to process the primary part and returning the residual part into the pool of available work. This event is called a "dynamic split" and is critical to the dynamic work rebalancing feature. The two obtained sub-tasks are called "parts" of the split. The parts, if concatenated, must represent the same input as would be read by the current task if the split did not happen. The exact way in which the original task is decomposed into the two parts is specified either as a position demarcating them (stop_position), or explicitly as two DerivedSources, if this task consumes a user-defined source type (dynamic_source_split). The "current" task is adjusted as a result of the split: after a task with range [A, B) sends a stop_position update at C, its range is considered to be [A, C), e.g.: * Progress should be interpreted relative to the new range, e.g. "75% completed" means "75% of [A, C) completed" * The worker should interpret proposed_stop_position relative to the new range, e.g. "split at 68%" should be interpreted as "split at 68% of [A, C)". * If the worker chooses to split again using stop_position, only stop_positions in [A, C) will be accepted. * Etc. dynamic_source_split has similar semantics: e.g., if a task with source S splits using dynamic_source_split into {P, R} (where P and R must be together equivalent to S), then subsequent progress and proposed_stop_position should be interpreted relative to P, and in a potential subsequent dynamic_source_split into {P\', R\'}, P\' and R\' must be together equivalent to P, etc.',
    }).exactOptional(),
    totalThrottlerWaitTimeSeconds: z
      .number()
      .meta({ description: 'Total time the worker spent being throttled by external systems.' })
      .exactOptional(),
    workItemId: z.string().meta({ description: 'Identifies the WorkItem.' }).exactOptional(),
  })
  .meta({ description: "Conveys a worker's progress through the work described by a WorkItem." })

export type WorkItemStatus = z.infer<typeof WorkItemStatusSchema>

export const ReportWorkItemStatusRequestSchema = z
  .object({
    currentWorkerTime: z
      .string()
      .meta({ description: 'The current timestamp at the worker.' })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          "The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the WorkItem's job.",
      })
      .exactOptional(),
    unifiedWorkerRequest: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description: 'Untranslated bag-of-bytes WorkProgressUpdateRequest from UnifiedWorker.',
      })
      .exactOptional(),
    workItemStatuses: z
      .array(WorkItemStatusSchema)
      .meta({
        description:
          'The order is unimportant, except that the order of the WorkItemServiceState messages in the ReportWorkItemStatusResponse corresponds to the order of WorkItemStatus messages here.',
      })
      .exactOptional(),
    workerId: z
      .string()
      .meta({
        description:
          'The ID of the worker reporting the WorkItem status. If this does not match the ID of the worker which the Dataflow service believes currently has the lease on the WorkItem, the report will be dropped (with an error response).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to report the status of WorkItems.' })

export type ReportWorkItemStatusRequest = z.infer<typeof ReportWorkItemStatusRequestSchema>

export const WorkItemServiceStateSchema = z
  .object({
    completeWorkStatus: StatusSchema.meta({
      description:
        'If set, a request to complete the work item with the given status. This will not be set to OK, unless supported by the specific kind of WorkItem. It can be used for the backend to indicate a WorkItem must terminate, e.g., for aborting work.',
    }).exactOptional(),
    harnessData: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Other data returned by the service, specific to the particular worker harness.',
      })
      .exactOptional(),
    hotKeyDetection: HotKeyDetectionSchema.meta({
      description:
        'A hot key is a symptom of poor data distribution in which there are enough elements mapped to a single key to impact pipeline performance. When present, this field includes metadata associated with any hot key.',
    }).exactOptional(),
    leaseExpireTime: z
      .string()
      .meta({ description: 'Time at which the current lease will expire.' })
      .exactOptional(),
    metricShortId: z
      .array(MetricShortIdSchema)
      .meta({
        description:
          'The short ids that workers should use in subsequent metric updates. Workers should strive to use short ids whenever possible, but it is ok to request the short_id again if a worker lost track of it (e.g. if the worker is recovering from a crash). NOTE: it is possible that the response may have short ids for a subset of the metrics.',
      })
      .exactOptional(),
    nextReportIndex: z
      .string()
      .meta({
        description:
          'The index value to use for the next report sent by the worker. Note: If the report call fails for whatever reason, the worker should reuse this index for subsequent report attempts.',
      })
      .exactOptional(),
    reportStatusInterval: z
      .string()
      .meta({ description: 'New recommended reporting interval.' })
      .exactOptional(),
    splitRequest: ApproximateSplitRequestSchema.meta({
      description:
        'The progress point in the WorkItem where the Dataflow service suggests that the worker truncate the task.',
    }).exactOptional(),
    suggestedStopPoint: ApproximateProgressSchema.meta({
      description: 'DEPRECATED in favor of split_request.',
    }).exactOptional(),
    suggestedStopPosition: PositionSchema.meta({
      description: 'Obsolete, always empty.',
    }).exactOptional(),
  })
  .meta({
    description:
      "The Dataflow service's idea of the current state of a WorkItem being processed by a worker.",
  })

export type WorkItemServiceState = z.infer<typeof WorkItemServiceStateSchema>

export const ReportWorkItemStatusResponseSchema = z
  .object({
    unifiedWorkerResponse: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description: 'Untranslated bag-of-bytes WorkProgressUpdateResponse for UnifiedWorker.',
      })
      .exactOptional(),
    workItemServiceStates: z
      .array(WorkItemServiceStateSchema)
      .meta({
        description:
          'A set of messages indicating the service-side state for each WorkItem whose status was reported, in the same order as the WorkItemStatus messages in the ReportWorkItemStatusRequest which resulting in this response.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response from a request to report the status of WorkItems.' })

export type ReportWorkItemStatusResponse = z.infer<typeof ReportWorkItemStatusResponseSchema>

type ResourceUtilizationReportType = {
  containers?: { [key: string]: ResourceUtilizationReportType }
  cpuTime?: z.infer<typeof CPUTimeSchema>[]
  memoryInfo?: z.infer<typeof MemInfoSchema>[]
}

export const ResourceUtilizationReportSchema: z.ZodType<ResourceUtilizationReportType> = z
  .object({
    containers: z
      .record(
        z.string(),
        z.lazy(() => ResourceUtilizationReportSchema),
      )
      .meta({ description: 'Per container information. Key: container name.' })
      .exactOptional(),
    cpuTime: z
      .array(CPUTimeSchema)
      .meta({ description: 'CPU utilization samples.' })
      .exactOptional(),
    memoryInfo: z
      .array(MemInfoSchema)
      .meta({ description: 'Memory utilization samples.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Worker metrics exported from workers. This contains resource utilization metrics accumulated from a variety of sources. For more information, see go/df-resource-signals.',
  })

export type ResourceUtilizationReport = z.infer<typeof ResourceUtilizationReportSchema>

export const ResourceUtilizationReportResponseSchema = z
  .object({})
  .meta({ description: 'Service-side response to WorkerMessage reporting resource utilization.' })

export type ResourceUtilizationReportResponse = z.infer<
  typeof ResourceUtilizationReportResponseSchema
>

export const SendDebugCaptureRequestSchema = z
  .object({
    componentId: z
      .string()
      .meta({ description: 'The internal component id for which debug information is sent.' })
      .exactOptional(),
    data: z.string().meta({ description: 'The encoded debug information.' }).exactOptional(),
    dataFormat: z
      .enum(['DATA_FORMAT_UNSPECIFIED', 'RAW', 'JSON', 'ZLIB', 'BROTLI'])
      .meta({ description: 'Format for the data field above (id=5).' })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job specified by job_id.',
      })
      .exactOptional(),
    workerId: z.string().meta({ description: 'The worker id, i.e., VM hostname.' }).exactOptional(),
  })
  .meta({ description: 'Request to send encoded debug information. Next ID: 8' })

export type SendDebugCaptureRequest = z.infer<typeof SendDebugCaptureRequestSchema>

export const SendDebugCaptureResponseSchema = z
  .object({})
  .meta({ description: 'Response to a send capture request. nothing' })

export type SendDebugCaptureResponse = z.infer<typeof SendDebugCaptureResponseSchema>

export const WorkerHealthReportSchema = z
  .object({
    msg: z
      .string()
      .meta({ description: 'Message describing any unusual health reports.' })
      .exactOptional(),
    pods: z
      .array(z.record(z.string(), z.any().meta({ description: 'Properties of the object.' })))
      .meta({
        description:
          'The pods running on the worker. See: http://kubernetes.io/v1.1/docs/api-reference/v1/definitions.html#_v1_pod This field is used by the worker to send the status of the indvidual containers running on each worker.',
      })
      .exactOptional(),
    reportInterval: z
      .string()
      .meta({
        description:
          'The interval at which the worker is sending health reports. The default value of 0 should be interpreted as the field is not being explicitly set by the worker.',
      })
      .exactOptional(),
    vmBrokenCode: z
      .string()
      .meta({
        description:
          'Code to describe a specific reason, if known, that a VM has reported broken state.',
      })
      .exactOptional(),
    vmIsBroken: z
      .boolean()
      .meta({
        description:
          'Whether the VM is in a permanently broken state. Broken VMs should be abandoned or deleted ASAP to avoid assigning or completing any work.',
      })
      .exactOptional(),
    vmIsHealthy: z
      .boolean()
      .meta({ description: 'Whether the VM is currently healthy.' })
      .exactOptional(),
    vmStartupTime: z.string().meta({ description: 'The time the VM was booted.' }).exactOptional(),
  })
  .meta({
    description:
      'WorkerHealthReport contains information about the health of a worker. The VM should be identified by the labels attached to the WorkerMessage that this health ping belongs to.',
  })

export type WorkerHealthReport = z.infer<typeof WorkerHealthReportSchema>

export const WorkerLifecycleEventSchema = z
  .object({
    containerStartTime: z
      .string()
      .meta({
        description:
          'The start time of this container. All events will report this so that events can be grouped together across container/VM restarts.',
      })
      .exactOptional(),
    event: z
      .enum([
        'UNKNOWN_EVENT',
        'OS_START',
        'CONTAINER_START',
        'NETWORK_UP',
        'STAGING_FILES_DOWNLOAD_START',
        'STAGING_FILES_DOWNLOAD_FINISH',
        'SDK_INSTALL_START',
        'SDK_INSTALL_FINISH',
      ])
      .meta({ description: 'The event being reported.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Other stats that can accompany an event. E.g. { "downloaded_bytes" : "123456" }',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A report of an event in a worker's lifecycle. The proto contains one event, because the worker is expected to asynchronously send each message immediately after the event. Due to this asynchrony, messages may arrive out of order (or missing), and it is up to the consumer to interpret. The timestamp of the event is in the enclosing WorkerMessage proto.",
  })

export type WorkerLifecycleEvent = z.infer<typeof WorkerLifecycleEventSchema>

export const WorkerMessageCodeSchema = z
  .object({
    code: z
      .string()
      .meta({
        description:
          'The code is a string intended for consumption by a machine that identifies the type of message being sent. Examples: 1. "HARNESS_STARTED" might be used to indicate the worker harness has started. 2. "GCS_DOWNLOAD_ERROR" might be used to indicate an error downloading a Cloud Storage file as part of the boot process of one of the worker containers. This is a string and not an enum to make it easy to add new codes without waiting for an API change.',
      })
      .exactOptional(),
    parameters: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Parameters contains specific information about the code. This is a struct to allow parameters of different types. Examples: 1. For a "HARNESS_STARTED" message parameters might provide the name of the worker and additional data like timing information. 2. For a "GCS_DOWNLOAD_ERROR" parameters might contain fields listing the Cloud Storage objects being downloaded and fields containing errors. In general complex data structures should be avoided. If a worker needs to send a specific and complicated data structure then please consider defining a new proto and adding it to the data oneof in WorkerMessageResponse. Conventions: Parameters should only be used for information that isn\'t typically passed as a label. hostname and other worker identifiers should almost always be passed as labels since they will be included on most messages.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A message code is used to report status and error messages to the service. The message codes are intended to be machine readable. The service will take care of translating these into user understandable messages if necessary. Example use cases: 1. Worker processes reporting successful startup. 2. Worker processes reporting specific errors (e.g. package staging failure).',
  })

export type WorkerMessageCode = z.infer<typeof WorkerMessageCodeSchema>

export const WorkerShutdownNoticeSchema = z
  .object({
    reason: z
      .string()
      .meta({
        description:
          'The reason for the worker shutdown. Current possible values are: "UNKNOWN": shutdown reason is unknown. "PREEMPTION": shutdown reason is preemption. Other possible reasons may be added in the future.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Shutdown notification from workers. This is to be sent by the shutdown script of the worker VM so that the backend knows that the VM is being shut down.',
  })

export type WorkerShutdownNotice = z.infer<typeof WorkerShutdownNoticeSchema>

export const WorkerThreadScalingReportSchema = z
  .object({
    currentThreadCount: z
      .int32()
      .meta({ description: 'Current number of active threads in a worker.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the thread scaling information of a worker.' })

export type WorkerThreadScalingReport = z.infer<typeof WorkerThreadScalingReportSchema>

export const WorkerMessageSchema = z
  .object({
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Labels are used to group WorkerMessages. For example, a worker_message about a particular container might have the labels: { "JOB_ID": "2015-04-22", "WORKER_ID": "wordcount-vm-2015…" "CONTAINER_TYPE": "worker", "CONTAINER_ID": "ac1234def"} Label tags typically correspond to Label enum values. However, for ease of development other strings can be used as tags. LABEL_UNSPECIFIED should not be used here.',
      })
      .exactOptional(),
    time: z.string().meta({ description: 'The timestamp of the worker_message.' }).exactOptional(),
    workerHealthReport: WorkerHealthReportSchema.meta({
      description: 'The health of a worker.',
    }).exactOptional(),
    workerLifecycleEvent: WorkerLifecycleEventSchema.meta({
      description: 'Record of worker lifecycle events.',
    }).exactOptional(),
    workerMessageCode: WorkerMessageCodeSchema.meta({
      description: 'A worker message code.',
    }).exactOptional(),
    workerMetrics: ResourceUtilizationReportSchema.meta({
      description: 'Resource metrics reported by workers.',
    }).exactOptional(),
    workerShutdownNotice: WorkerShutdownNoticeSchema.meta({
      description: 'Shutdown notice by workers.',
    }).exactOptional(),
    workerThreadScalingReport: WorkerThreadScalingReportSchema.meta({
      description: 'Thread scaling information reported by workers.',
    }).exactOptional(),
  })
  .meta({ description: 'WorkerMessage provides information to the backend about a worker.' })

export type WorkerMessage = z.infer<typeof WorkerMessageSchema>

export const SendWorkerMessagesRequestSchema = z
  .object({
    location: z
      .string()
      .meta({
        description:
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job.',
      })
      .exactOptional(),
    workerMessages: z
      .array(WorkerMessageSchema)
      .meta({ description: 'The WorkerMessages to send.' })
      .exactOptional(),
  })
  .meta({ description: 'A request for sending worker messages to the service.' })

export type SendWorkerMessagesRequest = z.infer<typeof SendWorkerMessagesRequestSchema>

export const WorkerHealthReportResponseSchema = z
  .object({
    reportInterval: z
      .string()
      .meta({
        description:
          'A positive value indicates the worker should change its reporting interval to the specified value. The default value of zero means no change in report rate is requested by the server.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'WorkerHealthReportResponse contains information returned to the worker in response to a health ping.',
  })

export type WorkerHealthReportResponse = z.infer<typeof WorkerHealthReportResponseSchema>

export const WorkerShutdownNoticeResponseSchema = z
  .object({})
  .meta({ description: 'Service-side response to WorkerMessage issuing shutdown notice.' })

export type WorkerShutdownNoticeResponse = z.infer<typeof WorkerShutdownNoticeResponseSchema>

export const WorkerThreadScalingReportResponseSchema = z
  .object({
    recommendedThreadCount: z
      .int32()
      .meta({ description: 'Recommended number of threads for a worker.' })
      .exactOptional(),
  })
  .meta({
    description: 'Contains the thread scaling recommendation for a worker from the backend.',
  })

export type WorkerThreadScalingReportResponse = z.infer<
  typeof WorkerThreadScalingReportResponseSchema
>

export const WorkerMessageResponseSchema = z
  .object({
    workerHealthReportResponse: WorkerHealthReportResponseSchema.meta({
      description: "The service's response to a worker's health report.",
    }).exactOptional(),
    workerMetricsResponse: ResourceUtilizationReportResponseSchema.meta({
      description: "Service's response to reporting worker metrics (currently empty).",
    }).exactOptional(),
    workerShutdownNoticeResponse: WorkerShutdownNoticeResponseSchema.meta({
      description: "Service's response to shutdown notice (currently empty).",
    }).exactOptional(),
    workerThreadScalingReportResponse: WorkerThreadScalingReportResponseSchema.meta({
      description: "Service's thread scaling recommendation for workers.",
    }).exactOptional(),
  })
  .meta({
    description: 'A worker_message response allows the server to pass information to the sender.',
  })

export type WorkerMessageResponse = z.infer<typeof WorkerMessageResponseSchema>

export const SendWorkerMessagesResponseSchema = z
  .object({
    workerMessageResponses: z
      .array(WorkerMessageResponseSchema)
      .meta({ description: 'The servers response to the worker messages.' })
      .exactOptional(),
  })
  .meta({ description: 'The response to the worker messages.' })

export type SendWorkerMessagesResponse = z.infer<typeof SendWorkerMessagesResponseSchema>

export const SnapshotJobRequestSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'User specified description of the snapshot. Maybe empty.' })
      .exactOptional(),
    location: z
      .string()
      .meta({ description: 'The location that contains this job.' })
      .exactOptional(),
    snapshotSources: z
      .boolean()
      .meta({ description: 'If true, perform snapshots for sources which support this.' })
      .exactOptional(),
    ttl: z.string().meta({ description: 'TTL for the snapshot.' }).exactOptional(),
  })
  .meta({ description: 'Request to create a snapshot of a job.' })

export type SnapshotJobRequest = z.infer<typeof SnapshotJobRequestSchema>

export const WorkItemDetailsSchema = z
  .object({
    attemptId: z.string().meta({ description: 'Attempt ID of this work item' }).exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'End time of this work item attempt. If the work item is completed, this is the actual end time of the work item. Otherwise, it is the predicted end time.',
      })
      .exactOptional(),
    metrics: z
      .array(MetricUpdateSchema)
      .meta({ description: 'Metrics for this work item.' })
      .exactOptional(),
    progress: ProgressTimeseriesSchema.meta({
      description: 'Progress of this work item.',
    }).exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Start time of this work item attempt.' })
      .exactOptional(),
    state: z
      .enum([
        'EXECUTION_STATE_UNKNOWN',
        'EXECUTION_STATE_NOT_STARTED',
        'EXECUTION_STATE_RUNNING',
        'EXECUTION_STATE_SUCCEEDED',
        'EXECUTION_STATE_FAILED',
        'EXECUTION_STATE_CANCELLED',
      ])
      .meta({ description: 'State of this work item.' })
      .exactOptional(),
    stragglerInfo: StragglerInfoSchema.meta({
      description: 'Information about straggler detections for this work item.',
    }).exactOptional(),
    taskId: z.string().meta({ description: 'Name of this work item.' }).exactOptional(),
  })
  .meta({ description: 'Information about an individual work item execution.' })

export type WorkItemDetails = z.infer<typeof WorkItemDetailsSchema>

export const WorkerDetailsSchema = z
  .object({
    workItems: z
      .array(WorkItemDetailsSchema)
      .meta({ description: 'Work items processed by this worker, sorted by time.' })
      .exactOptional(),
    workerName: z.string().meta({ description: 'Name of this worker' }).exactOptional(),
  })
  .meta({ description: 'Information about a worker' })

export type WorkerDetails = z.infer<typeof WorkerDetailsSchema>

export const StageExecutionDetailsSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'If present, this response does not contain all requested tasks. To obtain the next page of results, repeat the request with page_token set to this value.',
      })
      .exactOptional(),
    workers: z
      .array(WorkerDetailsSchema)
      .meta({ description: 'Workers that have done work on the stage.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about the workers and work items within a stage.' })

export type StageExecutionDetails = z.infer<typeof StageExecutionDetailsSchema>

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
        'https://www.googleapis.com/auth/compute':
          'View and manage your Google Compute Engine resources',
        'https://www.googleapis.com/auth/compute.readonly':
          'View your Google Compute Engine resources',
        'https://www.googleapis.com/auth/userinfo.email':
          'See your primary Google Account email address',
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
        'https://www.googleapis.com/auth/compute':
          'View and manage your Google Compute Engine resources',
        'https://www.googleapis.com/auth/compute.readonly':
          'View your Google Compute Engine resources',
        'https://www.googleapis.com/auth/userinfo.email':
          'See your primary Google Account email address',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postV1b3ProjectsProjectIdWorkerMessagesHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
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
  json: SendWorkerMessagesRequestSchema,
  response: SendWorkerMessagesResponseSchema,
})

export const getV1b3ProjectsProjectIdJobsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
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
    filter: z.enum(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE']).exactOptional(),
    location: z.string().exactOptional(),
    name: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z
      .enum(['JOB_VIEW_UNKNOWN', 'JOB_VIEW_SUMMARY', 'JOB_VIEW_ALL', 'JOB_VIEW_DESCRIPTION'])
      .exactOptional(),
  }),
  response: ListJobsResponseSchema,
})

export const postV1b3ProjectsProjectIdJobsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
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
    location: z.string().exactOptional(),
    replaceJobId: z.string().exactOptional(),
    view: z
      .enum(['JOB_VIEW_UNKNOWN', 'JOB_VIEW_SUMMARY', 'JOB_VIEW_ALL', 'JOB_VIEW_DESCRIPTION'])
      .exactOptional(),
  }),
  json: JobSchema,
  response: JobSchema,
})

export const getV1b3ProjectsProjectIdJobsJobIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), jobId: z.string() }),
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
    location: z.string().exactOptional(),
    view: z
      .enum(['JOB_VIEW_UNKNOWN', 'JOB_VIEW_SUMMARY', 'JOB_VIEW_ALL', 'JOB_VIEW_DESCRIPTION'])
      .exactOptional(),
  }),
  response: JobSchema,
})

export const putV1b3ProjectsProjectIdJobsJobIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), jobId: z.string() }),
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
    location: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: JobSchema,
  response: JobSchema,
})

export const postV1b3ProjectsProjectIdJobsJobIdDebugGetConfigHandler = defineHandler({
  param: z.object({ projectId: z.string(), jobId: z.string() }),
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
  json: GetDebugConfigRequestSchema,
  response: GetDebugConfigResponseSchema,
})

export const postV1b3ProjectsProjectIdJobsJobIdDebugSendCaptureHandler = defineHandler({
  param: z.object({ projectId: z.string(), jobId: z.string() }),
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
  json: SendDebugCaptureRequestSchema,
  response: SendDebugCaptureResponseSchema,
})

export const getV1b3ProjectsProjectIdJobsJobIdMessagesHandler = defineHandler({
  param: z.object({ projectId: z.string(), jobId: z.string() }),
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
    endTime: z.string().exactOptional(),
    location: z.string().exactOptional(),
    minimumImportance: z
      .enum([
        'JOB_MESSAGE_IMPORTANCE_UNKNOWN',
        'JOB_MESSAGE_DEBUG',
        'JOB_MESSAGE_DETAILED',
        'JOB_MESSAGE_BASIC',
        'JOB_MESSAGE_WARNING',
        'JOB_MESSAGE_ERROR',
      ])
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    startTime: z.string().exactOptional(),
  }),
  response: ListJobMessagesResponseSchema,
})

export const getV1b3ProjectsProjectIdJobsJobIdMetricsHandler = defineHandler({
  param: z.object({ projectId: z.string(), jobId: z.string() }),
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
    location: z.string().exactOptional(),
    startTime: z.string().exactOptional(),
  }),
  response: JobMetricsSchema,
})

export const postV1b3ProjectsProjectIdJobsJobIdWorkItemsLeaseHandler = defineHandler({
  param: z.object({ projectId: z.string(), jobId: z.string() }),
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
  json: LeaseWorkItemRequestSchema,
  response: LeaseWorkItemResponseSchema,
})

export const postV1b3ProjectsProjectIdJobsJobIdWorkItemsReportStatusHandler = defineHandler({
  param: z.object({ projectId: z.string(), jobId: z.string() }),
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
  json: ReportWorkItemStatusRequestSchema,
  response: ReportWorkItemStatusResponseSchema,
})

export const postV1b3ProjectsProjectIdJobsJobIdSnapshotHandler = defineHandler({
  param: z.object({ projectId: z.string(), jobId: z.string() }),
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
  json: SnapshotJobRequestSchema,
  response: SnapshotSchema,
})

export const getV1b3ProjectsProjectIdJobsAggregatedHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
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
    filter: z.enum(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE']).exactOptional(),
    location: z.string().exactOptional(),
    name: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z
      .enum(['JOB_VIEW_UNKNOWN', 'JOB_VIEW_SUMMARY', 'JOB_VIEW_ALL', 'JOB_VIEW_DESCRIPTION'])
      .exactOptional(),
  }),
  response: ListJobsResponseSchema,
})

export const postV1b3ProjectsProjectIdLocationsLocationWorkerMessagesHandler = defineHandler({
  param: z.object({ projectId: z.string(), location: z.string() }),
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
  json: SendWorkerMessagesRequestSchema,
  response: SendWorkerMessagesResponseSchema,
})

export const postV1b3ProjectsProjectIdLocationsLocationFlexTemplatesLaunchHandler = defineHandler({
  param: z.object({ projectId: z.string(), location: z.string() }),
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
  json: LaunchFlexTemplateRequestSchema,
  response: LaunchFlexTemplateResponseSchema,
})

export const getV1b3ProjectsProjectIdLocationsLocationJobsHandler = defineHandler({
  param: z.object({ projectId: z.string(), location: z.string() }),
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
    filter: z.enum(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE']).exactOptional(),
    name: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z
      .enum(['JOB_VIEW_UNKNOWN', 'JOB_VIEW_SUMMARY', 'JOB_VIEW_ALL', 'JOB_VIEW_DESCRIPTION'])
      .exactOptional(),
  }),
  response: ListJobsResponseSchema,
})

export const postV1b3ProjectsProjectIdLocationsLocationJobsHandler = defineHandler({
  param: z.object({ projectId: z.string(), location: z.string() }),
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
    replaceJobId: z.string().exactOptional(),
    view: z
      .enum(['JOB_VIEW_UNKNOWN', 'JOB_VIEW_SUMMARY', 'JOB_VIEW_ALL', 'JOB_VIEW_DESCRIPTION'])
      .exactOptional(),
  }),
  json: JobSchema,
  response: JobSchema,
})

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), location: z.string(), jobId: z.string() }),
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
    view: z
      .enum(['JOB_VIEW_UNKNOWN', 'JOB_VIEW_SUMMARY', 'JOB_VIEW_ALL', 'JOB_VIEW_DESCRIPTION'])
      .exactOptional(),
  }),
  response: JobSchema,
})

export const putV1b3ProjectsProjectIdLocationsLocationJobsJobIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), location: z.string(), jobId: z.string() }),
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
  json: JobSchema,
  response: JobSchema,
})

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugGetConfigHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), location: z.string(), jobId: z.string() }),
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
    json: GetDebugConfigRequestSchema,
    response: GetDebugConfigResponseSchema,
  })

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugSendCaptureHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), location: z.string(), jobId: z.string() }),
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
    json: SendDebugCaptureRequestSchema,
    response: SendDebugCaptureResponseSchema,
  })

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetailsHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), location: z.string(), jobId: z.string() }),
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
    response: JobExecutionDetailsSchema,
  })

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessagesHandler = defineHandler({
  param: z.object({ projectId: z.string(), location: z.string(), jobId: z.string() }),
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
    endTime: z.string().exactOptional(),
    minimumImportance: z
      .enum([
        'JOB_MESSAGE_IMPORTANCE_UNKNOWN',
        'JOB_MESSAGE_DEBUG',
        'JOB_MESSAGE_DETAILED',
        'JOB_MESSAGE_BASIC',
        'JOB_MESSAGE_WARNING',
        'JOB_MESSAGE_ERROR',
      ])
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    startTime: z.string().exactOptional(),
  }),
  response: ListJobMessagesResponseSchema,
})

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetricsHandler = defineHandler({
  param: z.object({ projectId: z.string(), location: z.string(), jobId: z.string() }),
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
    startTime: z.string().exactOptional(),
  }),
  response: JobMetricsSchema,
})

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshotsHandler = defineHandler({
  param: z.object({ projectId: z.string(), location: z.string(), jobId: z.string() }),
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
  response: ListSnapshotsResponseSchema,
})

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetailsHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      location: z.string(),
      jobId: z.string(),
      stageId: z.string(),
    }),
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
      endTime: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      startTime: z.string().exactOptional(),
    }),
    response: StageExecutionDetailsSchema,
  })

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsLeaseHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), location: z.string(), jobId: z.string() }),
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
    json: LeaseWorkItemRequestSchema,
    response: LeaseWorkItemResponseSchema,
  })

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsReportStatusHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), location: z.string(), jobId: z.string() }),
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
    json: ReportWorkItemStatusRequestSchema,
    response: ReportWorkItemStatusResponseSchema,
  })

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshotHandler = defineHandler({
  param: z.object({ projectId: z.string(), location: z.string(), jobId: z.string() }),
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
  json: SnapshotJobRequestSchema,
  response: SnapshotSchema,
})

export const getV1b3ProjectsProjectIdLocationsLocationSnapshotsHandler = defineHandler({
  param: z.object({ projectId: z.string(), location: z.string() }),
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
    jobId: z.string().exactOptional(),
  }),
  response: ListSnapshotsResponseSchema,
})

export const getV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), location: z.string(), snapshotId: z.string() }),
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
  response: SnapshotSchema,
})

export const deleteV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdHandler = defineHandler(
  {
    param: z.object({ projectId: z.string(), location: z.string(), snapshotId: z.string() }),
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
    response: DeleteSnapshotResponseSchema,
  },
)

export const postV1b3ProjectsProjectIdLocationsLocationTemplatesHandler = defineHandler({
  param: z.object({ projectId: z.string(), location: z.string() }),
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
  json: CreateJobFromTemplateRequestSchema,
  response: JobSchema,
})

export const getV1b3ProjectsProjectIdLocationsLocationTemplatesGetHandler = defineHandler({
  param: z.object({ projectId: z.string(), location: z.string() }),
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
    gcsPath: z.string().exactOptional(),
    view: z.literal('METADATA_ONLY').exactOptional(),
  }),
  response: GetTemplateResponseSchema,
})

export const postV1b3ProjectsProjectIdLocationsLocationTemplatesLaunchHandler = defineHandler({
  param: z.object({ projectId: z.string(), location: z.string() }),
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
    'dynamicTemplate.gcsPath': z.string().exactOptional(),
    'dynamicTemplate.stagingLocation': z.string().exactOptional(),
    gcsPath: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: LaunchTemplateParametersSchema,
  response: LaunchTemplateResponseSchema,
})

export const getV1b3ProjectsProjectIdSnapshotsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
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
    jobId: z.string().exactOptional(),
    location: z.string().exactOptional(),
  }),
  response: ListSnapshotsResponseSchema,
})

export const deleteV1b3ProjectsProjectIdSnapshotsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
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
    location: z.string().exactOptional(),
    snapshotId: z.string().exactOptional(),
  }),
  response: DeleteSnapshotResponseSchema,
})

export const getV1b3ProjectsProjectIdSnapshotsSnapshotIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), snapshotId: z.string() }),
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
    location: z.string().exactOptional(),
  }),
  response: SnapshotSchema,
})

export const postV1b3ProjectsProjectIdTemplatesHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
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
  json: CreateJobFromTemplateRequestSchema,
  response: JobSchema,
})

export const getV1b3ProjectsProjectIdTemplatesGetHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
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
    gcsPath: z.string().exactOptional(),
    location: z.string().exactOptional(),
    view: z.literal('METADATA_ONLY').exactOptional(),
  }),
  response: GetTemplateResponseSchema,
})

export const postV1b3ProjectsProjectIdTemplatesLaunchHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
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
    'dynamicTemplate.gcsPath': z.string().exactOptional(),
    'dynamicTemplate.stagingLocation': z.string().exactOptional(),
    gcsPath: z.string().exactOptional(),
    location: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: LaunchTemplateParametersSchema,
  response: LaunchTemplateResponseSchema,
})
