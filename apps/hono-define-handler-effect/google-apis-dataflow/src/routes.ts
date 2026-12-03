import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

type PositionType = {
  byteOffset?: string
  concatPosition?: Schema.Schema.Type<typeof ConcatPositionSchema>
  end?: boolean
  key?: string
  recordIndex?: string
  shufflePosition?: string
}

export const PositionSchema: Schema.Codec<PositionType, unknown> = Schema.Struct({
  byteOffset: Schema.optionalKey(
    Schema.String.annotate({ description: 'Position is a byte offset.' }),
  ),
  concatPosition: Schema.optionalKey(
    Schema.suspend(() => ConcatPositionSchema).annotate({
      description: 'CloudPosition is a concat position.',
    }),
  ),
  end: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Position is past all other positions. Also useful for the end position of an unbounded range.',
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Position is a string key, ordered lexicographically.' }),
  ),
  recordIndex: Schema.optionalKey(
    Schema.String.annotate({ description: 'Position is a record index.' }),
  ),
  shufflePosition: Schema.optionalKey(
    Schema.String.annotate({
      description: 'CloudPosition is a base64 encoded BatchShufflePosition (with FIXED sharding).',
    }),
  ),
}).annotate({
  description:
    'Position defines a position within a collection of data. The value can be either the end position, a key (used with ordered collections), a byte offset, or a record index.',
})

export type Position = Schema.Schema.Type<typeof PositionSchema>

type ConcatPositionType = { index?: number; position?: Schema.Schema.Type<typeof PositionSchema> }

export const ConcatPositionSchema: Schema.Codec<ConcatPositionType, unknown> = Schema.Struct({
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Index of the inner source.' }),
  ),
  position: Schema.optionalKey(
    Schema.suspend(() => PositionSchema).annotate({
      description: 'Position within the inner source.',
    }),
  ),
}).annotate({
  description:
    'A position that encapsulates an inner position and an index for the inner position. A ConcatPosition can be used by a reader of a source that encapsulates a set of other sources.',
})

export type ConcatPosition = Schema.Schema.Type<typeof ConcatPositionSchema>

export const ApproximateProgressSchema = Schema.Struct({
  percentComplete: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Obsolete.' }),
  ),
  position: Schema.optionalKey(PositionSchema.annotate({ description: 'Obsolete.' })),
  remainingTime: Schema.optionalKey(Schema.String.annotate({ description: 'Obsolete.' })),
}).annotate({
  description: 'Obsolete in favor of ApproximateReportedProgress and ApproximateSplitRequest.',
})

export type ApproximateProgress = Schema.Schema.Type<typeof ApproximateProgressSchema>

export const ReportedParallelismSchema = Schema.Struct({
  isInfinite: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies whether the parallelism is infinite. If true, "value" is ignored. Infinite parallelism means the service will assume that the work item can always be split into more non-empty work items by dynamic splitting. This is a work-around for lack of support for infinity by the current JSON-based Java RPC stack.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Specifies the level of parallelism in case it is finite.',
    }),
  ),
}).annotate({
  description: "Represents the level of parallelism in a WorkItem's input, reported by the worker.",
})

export type ReportedParallelism = Schema.Schema.Type<typeof ReportedParallelismSchema>

export const ApproximateReportedProgressSchema = Schema.Struct({
  consumedParallelism: Schema.optionalKey(
    ReportedParallelismSchema.annotate({
      description:
        'Total amount of parallelism in the portion of input of this task that has already been consumed and is no longer active. In the first two examples above (see remaining_parallelism), the value should be 29 or 2 respectively. The sum of remaining_parallelism and consumed_parallelism should equal the total amount of parallelism in this work item. If specified, must be finite.',
    }),
  ),
  fractionConsumed: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Completion as fraction of the input consumed, from 0.0 (beginning, nothing consumed), to 1.0 (end of the input, entire input consumed).',
    }),
  ),
  position: Schema.optionalKey(
    PositionSchema.annotate({ description: 'A Position within the work to represent a progress.' }),
  ),
  remainingParallelism: Schema.optionalKey(
    ReportedParallelismSchema.annotate({
      description:
        'Total amount of parallelism in the input of this task that remains, (i.e. can be delegated to this task and any new tasks via dynamic splitting). Always at least 1 for non-finished work items and 0 for finished. "Amount of parallelism" refers to how many non-empty parts of the input can be read in parallel. This does not necessarily equal number of records. An input that can be read in parallel down to the individual records is called "perfectly splittable". An example of non-perfectly parallelizable input is a block-compressed file format where a block of records has to be read as a whole, but different blocks can be read in parallel. Examples: * If we are processing record #30 (starting at 1) out of 50 in a perfectly splittable 50-record input, this value should be 21 (20 remaining + 1 current). * If we are reading through block 3 in a block-compressed file consisting of 5 blocks, this value should be 3 (since blocks 4 and 5 can be processed in parallel by new tasks via dynamic splitting and the current task remains processing block 3). * If we are reading through the last block in a block-compressed file, or reading or processing the last record in a perfectly splittable input, this value should be 1, because apart from the current task, no additional remainder can be split off.',
    }),
  ),
}).annotate({ description: 'A progress measurement of a WorkItem by a worker.' })

export type ApproximateReportedProgress = Schema.Schema.Type<
  typeof ApproximateReportedProgressSchema
>

export const ApproximateSplitRequestSchema = Schema.Struct({
  fractionConsumed: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'A fraction at which to split the work item, from 0.0 (beginning of the input) to 1.0 (end of the input).',
    }),
  ),
  fractionOfRemainder: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The fraction of the remainder of work to split the work item at, from 0.0 (split at the current position) to 1.0 (end of the input).',
    }),
  ),
  position: Schema.optionalKey(
    PositionSchema.annotate({ description: 'A Position at which to split the work item.' }),
  ),
}).annotate({
  description: 'A suggestion by the service to the worker to dynamically split the WorkItem.',
})

export type ApproximateSplitRequest = Schema.Schema.Type<typeof ApproximateSplitRequestSchema>

export const ParameterSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Key or name for this parameter.' }),
  ),
  value: Schema.optionalKey(Schema.Unknown.annotate({ description: 'Value for this parameter.' })),
}).annotate({ description: 'Structured data associated with this message.' })

export type Parameter = Schema.Schema.Type<typeof ParameterSchema>

export const StructuredMessageSchema = Schema.Struct({
  messageKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier for this message type. Used by external systems to internationalize or personalize message.',
    }),
  ),
  messageText: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable version of message.' }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(ParameterSchema).annotate({
      description: 'The structured data associated with this message.',
    }),
  ),
}).annotate({
  description:
    'A rich message format, including a human readable string, a key for identifying the message, and structured data associated with the message for programmatic consumption.',
})

export type StructuredMessage = Schema.Schema.Type<typeof StructuredMessageSchema>

export const AutoscalingEventSchema = Schema.Struct({
  currentNumWorkers: Schema.optionalKey(
    Schema.String.annotate({ description: 'The current number of workers the job has.' }),
  ),
  description: Schema.optionalKey(
    StructuredMessageSchema.annotate({
      description:
        'A message describing why the system decided to adjust the current number of workers, why it failed, or why the system decided to not make any changes to the number of workers.',
    }),
  ),
  eventType: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNKNOWN',
      'TARGET_NUM_WORKERS_CHANGED',
      'CURRENT_NUM_WORKERS_CHANGED',
      'ACTUATION_FAILURE',
      'NO_CHANGE',
    ]).annotate({ description: 'The type of autoscaling event to report.' }),
  ),
  targetNumWorkers: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The target number of workers the worker pool wants to resize to use.',
    }),
  ),
  time: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time this event was emitted to indicate a new target or current num_workers value.',
    }),
  ),
  workerPool: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A short and friendly name for the worker pool this event refers to.',
    }),
  ),
}).annotate({
  description:
    'A structured message reporting an autoscaling decision made by the Dataflow service.',
})

export type AutoscalingEvent = Schema.Schema.Type<typeof AutoscalingEventSchema>

export const AutoscalingSettingsSchema = Schema.Struct({
  algorithm: Schema.optionalKey(
    Schema.Literals([
      'AUTOSCALING_ALGORITHM_UNKNOWN',
      'AUTOSCALING_ALGORITHM_NONE',
      'AUTOSCALING_ALGORITHM_BASIC',
    ]).annotate({ description: 'The algorithm to use for autoscaling.' }),
  ),
  maxNumWorkers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum number of workers to cap scaling at.',
    }),
  ),
}).annotate({ description: 'Settings for WorkerPool autoscaling.' })

export type AutoscalingSettings = Schema.Schema.Type<typeof AutoscalingSettingsSchema>

export const BigQueryIODetailsSchema = Schema.Struct({
  dataset: Schema.optionalKey(
    Schema.String.annotate({ description: 'Dataset accessed in the connection.' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Project accessed in the connection.' }),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({ description: 'Query used to access data in the connection.' }),
  ),
  table: Schema.optionalKey(
    Schema.String.annotate({ description: 'Table accessed in the connection.' }),
  ),
}).annotate({ description: 'Metadata for a BigQuery connector used by the job.' })

export type BigQueryIODetails = Schema.Schema.Type<typeof BigQueryIODetailsSchema>

export const BigTableIODetailsSchema = Schema.Struct({
  instanceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'InstanceId accessed in the connection.' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ProjectId accessed in the connection.' }),
  ),
  tableId: Schema.optionalKey(
    Schema.String.annotate({ description: 'TableId accessed in the connection.' }),
  ),
}).annotate({ description: 'Metadata for a Cloud Bigtable connector used by the job.' })

export type BigTableIODetails = Schema.Schema.Type<typeof BigTableIODetailsSchema>

export const CPUTimeSchema = Schema.Struct({
  rate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Average CPU utilization rate (% non-idle cpu / second) since previous sample.',
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp of the measurement.' }),
  ),
  totalMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Total active CPU time across all cores (ie., non-idle) in milliseconds since start-up.',
    }),
  ),
}).annotate({ description: 'Modeled after information exposed by /proc/stat.' })

export type CPUTime = Schema.Schema.Type<typeof CPUTimeSchema>

export const ComponentSourceSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Dataflow service generated name for this source.' }),
  ),
  originalTransformOrCollection: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User name for the original user transform or collection with which this source is most closely associated.',
    }),
  ),
  userName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable name for this transform; may be user or system generated.',
    }),
  ),
}).annotate({
  description: 'Description of an interstitial value between transforms in an execution stage.',
})

export type ComponentSource = Schema.Schema.Type<typeof ComponentSourceSchema>

export const ComponentTransformSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Dataflow service generated name for this source.' }),
  ),
  originalTransform: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User name for the original user transform with which this transform is most closely associated.',
    }),
  ),
  userName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable name for this transform; may be user or system generated.',
    }),
  ),
}).annotate({ description: 'Description of a transform executed as part of an execution stage.' })

export type ComponentTransform = Schema.Schema.Type<typeof ComponentTransformSchema>

export const CustomSourceLocationSchema = Schema.Struct({
  stateful: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this source is stateful.' }),
  ),
}).annotate({ description: 'Identifies the location of a custom souce.' })

export type CustomSourceLocation = Schema.Schema.Type<typeof CustomSourceLocationSchema>

export const PubsubLocationSchema = Schema.Struct({
  dropLateData: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the pipeline allows late-arriving data.',
    }),
  ),
  idLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If set, contains a pubsub label from which to extract record ids. If left empty, record deduplication will be strictly best effort.',
    }),
  ),
  subscription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A pubsub subscription, in the form of "pubsub.googleapis.com/subscriptions//"',
    }),
  ),
  timestampLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If set, contains a pubsub label from which to extract record timestamps. If left empty, record timestamps will be generated upon arrival.',
    }),
  ),
  topic: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A pubsub topic, in the form of "pubsub.googleapis.com/topics//"',
    }),
  ),
  trackingSubscription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If set, specifies the pubsub subscription that will be used for tracking custom time timestamps for watermark estimation.',
    }),
  ),
  withAttributes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, then the client has requested to get pubsub attributes.',
    }),
  ),
}).annotate({
  description:
    'Identifies a pubsub location to use for transferring data into or out of a streaming Dataflow job.',
})

export type PubsubLocation = Schema.Schema.Type<typeof PubsubLocationSchema>

export const StreamingSideInputLocationSchema = Schema.Struct({
  stateFamily: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifies the state family where this side input is stored.',
    }),
  ),
  tag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifies the particular side input within the streaming Dataflow job.',
    }),
  ),
}).annotate({ description: 'Identifies the location of a streaming side input.' })

export type StreamingSideInputLocation = Schema.Schema.Type<typeof StreamingSideInputLocationSchema>

export const StreamingStageLocationSchema = Schema.Struct({
  streamId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifies the particular stream within the streaming Dataflow job.',
    }),
  ),
}).annotate({
  description:
    'Identifies the location of a streaming computation stage, for stage-to-stage communication.',
})

export type StreamingStageLocation = Schema.Schema.Type<typeof StreamingStageLocationSchema>

export const StreamLocationSchema = Schema.Struct({
  customSourceLocation: Schema.optionalKey(
    CustomSourceLocationSchema.annotate({ description: 'The stream is a custom source.' }),
  ),
  pubsubLocation: Schema.optionalKey(
    PubsubLocationSchema.annotate({ description: 'The stream is a pubsub stream.' }),
  ),
  sideInputLocation: Schema.optionalKey(
    StreamingSideInputLocationSchema.annotate({
      description: 'The stream is a streaming side input.',
    }),
  ),
  streamingStageLocation: Schema.optionalKey(
    StreamingStageLocationSchema.annotate({
      description:
        'The stream is part of another computation within the current streaming Dataflow job.',
    }),
  ),
}).annotate({
  description:
    'Describes a stream of data, either as input to be processed or as output of a streaming Dataflow job.',
})

export type StreamLocation = Schema.Schema.Type<typeof StreamLocationSchema>

export const KeyRangeLocationSchema = Schema.Struct({
  dataDisk: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the data disk where data for this range is stored. This name is local to the Google Cloud Platform project and uniquely identifies the disk within that project, for example "myproject-1014-104817-4c2-harness-0-disk-1".',
    }),
  ),
  deliveryEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The physical location of this range assignment to be used for streaming computation cross-worker message delivery.',
    }),
  ),
  deprecatedPersistentDirectory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'DEPRECATED. The location of the persistent state for this range, as a persistent directory in the worker local filesystem.',
    }),
  ),
  end: Schema.optionalKey(
    Schema.String.annotate({ description: 'The end (exclusive) of the key range.' }),
  ),
  start: Schema.optionalKey(
    Schema.String.annotate({ description: 'The start (inclusive) of the key range.' }),
  ),
}).annotate({
  description:
    'Location information for a specific key-range of a sharded computation. Currently we only support UTF-8 character splits to simplify encoding into JSON.',
})

export type KeyRangeLocation = Schema.Schema.Type<typeof KeyRangeLocationSchema>

export const StateFamilyConfigSchema = Schema.Struct({
  isRead: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, this family corresponds to a read operation.',
    }),
  ),
  stateFamily: Schema.optionalKey(
    Schema.String.annotate({ description: 'The state family value.' }),
  ),
}).annotate({ description: 'State family configuration.' })

export type StateFamilyConfig = Schema.Schema.Type<typeof StateFamilyConfigSchema>

export const ComputationTopologySchema = Schema.Struct({
  computationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the computation.' }),
  ),
  inputs: Schema.optionalKey(
    Schema.Array(StreamLocationSchema).annotate({ description: 'The inputs to the computation.' }),
  ),
  keyRanges: Schema.optionalKey(
    Schema.Array(KeyRangeLocationSchema).annotate({
      description: 'The key ranges processed by the computation.',
    }),
  ),
  outputs: Schema.optionalKey(
    Schema.Array(StreamLocationSchema).annotate({
      description: 'The outputs from the computation.',
    }),
  ),
  stateFamilies: Schema.optionalKey(
    Schema.Array(StateFamilyConfigSchema).annotate({ description: 'The state family values.' }),
  ),
  systemStageName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The system stage name.' }),
  ),
}).annotate({ description: 'All configuration data for a particular Computation.' })

export type ComputationTopology = Schema.Schema.Type<typeof ComputationTopologySchema>

export const FlexTemplateRuntimeEnvironmentSchema = Schema.Struct({
  additionalExperiments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Additional experiment flags for the job.',
    }),
  ),
  additionalUserLabels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional user labels to be specified for the job. Keys and values must follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) page. An object containing a list of "key": value pairs. Example: { "name": "wrench", "mass": "1kg", "count": "3" }.',
    }),
  ),
  autoscalingAlgorithm: Schema.optionalKey(
    Schema.Literals([
      'AUTOSCALING_ALGORITHM_UNKNOWN',
      'AUTOSCALING_ALGORITHM_NONE',
      'AUTOSCALING_ALGORITHM_BASIC',
    ]).annotate({ description: 'The algorithm to use for autoscaling' }),
  ),
  diskSizeGb: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Worker disk size, in gigabytes.',
    }),
  ),
  dumpHeapOnOom: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, when processing time is spent almost entirely on garbage collection (GC), saves a heap dump before ending the thread or process. If false, ends the thread or process without saving a heap dump. Does not save a heap dump when the Java Virtual Machine (JVM) has an out of memory error during processing. The location of the heap file is either echoed back to the user, or the user is given the opportunity to download the heap file.',
    }),
  ),
  enableLauncherVmSerialPortLogging: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true serial port logging will be enabled for the launcher VM.',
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
  launcherMachineType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The machine type to use for launching the job. The default is n1-standard-1.',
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
        'The maximum number of Google Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000.',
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
      description: 'The initial number of Google Compute Engine instances for the job.',
    }),
  ),
  saveHeapDumpsToGcsPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Cloud Storage bucket (directory) to upload heap dumps to. Enabling this field implies that `dump_heap_on_oom` is set to true.',
    }),
  ),
  sdkContainerImage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Docker registry location of container image to use for the 'worker harness. Default is the container for the version of the SDK. Note this field is only valid for portable pipelines.",
    }),
  ),
  serviceAccountEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address of the service account to run the job as.',
    }),
  ),
  stagingLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Cloud Storage path for staging local files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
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
}).annotate({ description: 'The environment values to be set at runtime for flex template.' })

export type FlexTemplateRuntimeEnvironment = Schema.Schema.Type<
  typeof FlexTemplateRuntimeEnvironmentSchema
>

export const ParameterMetadataSchema = Schema.Struct({
  customMetadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Optional. Additional metadata for describing this parameter.',
    }),
  ),
  groupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Specifies a group name for this parameter to be rendered under. Group header text will be rendered exactly as specified in this field. Only considered when parent_name is NOT provided.',
    }),
  ),
  helpText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The help text to display for the parameter.',
    }),
  ),
  isOptional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Whether the parameter is optional. Defaults to false.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The label to display for the parameter.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The name of the parameter.' }),
  ),
  paramType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Optional. The type of the parameter. Used for selecting input picker.',
    }),
  ),
  parentName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Specifies the name of the parent parameter. Used in conjunction with 'parent_trigger_values' to make this parameter conditional (will only be rendered conditionally). Should be mappable to a ParameterMetadata.name field.",
    }),
  ),
  parentTriggerValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Optional. The value(s) of the 'parent_name' parameter which will trigger this parameter to be shown. If left empty, ANY non-empty value in parent_name will trigger this parameter to be shown. Only considered when this parameter is conditional (when 'parent_name' has been provided).",
    }),
  ),
  regexes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional. Regexes that the parameter must match.',
    }),
  ),
}).annotate({ description: 'Metadata for a specific parameter.' })

export type ParameterMetadata = Schema.Schema.Type<typeof ParameterMetadataSchema>

export const TemplateMetadataSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. A description of the template.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The name of the template.' }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(ParameterMetadataSchema).annotate({
      description: 'The parameters for the template.',
    }),
  ),
}).annotate({ description: 'Metadata describing a template.' })

export type TemplateMetadata = Schema.Schema.Type<typeof TemplateMetadataSchema>

export const SDKInfoSchema = Schema.Struct({
  language: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'JAVA', 'PYTHON', 'GO']).annotate({
      description: 'Required. The SDK Language.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The SDK version.' }),
  ),
}).annotate({ description: 'SDK Information.' })

export type SDKInfo = Schema.Schema.Type<typeof SDKInfoSchema>

export const ContainerSpecSchema = Schema.Struct({
  defaultEnvironment: Schema.optionalKey(
    FlexTemplateRuntimeEnvironmentSchema.annotate({
      description: 'Default runtime environment for the job.',
    }),
  ),
  image: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the docker container image. E.g., gcr.io/project/some-image',
    }),
  ),
  imageRepositoryCertPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cloud Storage path to self-signed certificate of private registry.',
    }),
  ),
  imageRepositoryPasswordSecretId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Secret Manager secret id for password to authenticate to private registry.',
    }),
  ),
  imageRepositoryUsernameSecretId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Secret Manager secret id for username to authenticate to private registry.',
    }),
  ),
  metadata: Schema.optionalKey(
    TemplateMetadataSchema.annotate({
      description: 'Metadata describing a template including description and validation rules.',
    }),
  ),
  sdkInfo: Schema.optionalKey(
    SDKInfoSchema.annotate({ description: 'Required. SDK info of the Flex Template.' }),
  ),
}).annotate({ description: 'Container Spec.' })

export type ContainerSpec = Schema.Schema.Type<typeof ContainerSpecSchema>

export const CounterMetadataSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable description of the counter semantics.' }),
  ),
  kind: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Counter aggregation kind.' }),
  ),
  otherUnits: Schema.optionalKey(
    Schema.String.annotate({ description: 'A string referring to the unit type.' }),
  ),
  standardUnits: Schema.optionalKey(
    Schema.Literals([
      'BYTES',
      'BYTES_PER_SEC',
      'MILLISECONDS',
      'MICROSECONDS',
      'NANOSECONDS',
      'TIMESTAMP_MSEC',
      'TIMESTAMP_USEC',
      'TIMESTAMP_NSEC',
    ]).annotate({ description: 'System defined Units, see above enum.' }),
  ),
}).annotate({
  description: 'CounterMetadata includes all static non-name non-value counter attributes.',
})

export type CounterMetadata = Schema.Schema.Type<typeof CounterMetadataSchema>

export const CounterStructuredNameSchema = Schema.Struct({
  componentStepName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the optimized step being executed by the workers.',
    }),
  ),
  executionStepName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the stage. An execution step contains multiple component steps.',
    }),
  ),
  inputIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Index of an input collection that's being read from/written to as a side input. The index identifies a step's side inputs starting by 1 (e.g. the first side input has input_index 1, the third has input_index 3). Side inputs are identified by a pair of (original_step_name, input_index). This field helps uniquely identify them.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Counter name. Not necessarily globally-unique, but unique within the context of the other fields. Required.',
    }),
  ),
  origin: Schema.optionalKey(
    Schema.Literals(['SYSTEM', 'USER']).annotate({
      description: 'One of the standard Origins defined above.',
    }),
  ),
  originNamespace: Schema.optionalKey(
    Schema.String.annotate({
      description: "A string containing a more specific namespace of the counter's origin.",
    }),
  ),
  originalRequestingStepName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The step name requesting an operation, such as GBK. I.e. the ParDo causing a read/write from shuffle to occur, or a read from side inputs.',
    }),
  ),
  originalStepName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "System generated name of the original step in the user's graph, before optimization.",
    }),
  ),
  portion: Schema.optionalKey(
    Schema.Literals(['ALL', 'KEY', 'VALUE']).annotate({
      description: 'Portion of this counter, either key or value.',
    }),
  ),
  workerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of a particular worker.' }),
  ),
}).annotate({
  description:
    'Identifies a counter within a per-job namespace. Counters whose structured names are the same get merged into a single value for the job.',
})

export type CounterStructuredName = Schema.Schema.Type<typeof CounterStructuredNameSchema>

export const CounterStructuredNameAndMetadataSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    CounterMetadataSchema.annotate({ description: 'Metadata associated with a counter' }),
  ),
  name: Schema.optionalKey(
    CounterStructuredNameSchema.annotate({ description: 'Structured name of the counter.' }),
  ),
}).annotate({
  description:
    'A single message which encapsulates structured name and metadata for a given counter.',
})

export type CounterStructuredNameAndMetadata = Schema.Schema.Type<
  typeof CounterStructuredNameAndMetadataSchema
>

export const SplitInt64Schema = Schema.Struct({
  highBits: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The high order bits, including the sign: n >> 32.',
    }),
  ),
  lowBits: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The low order bits: n & 0xffffffff.',
    }),
  ),
}).annotate({
  description:
    'A representation of an int64, n, that is immune to precision loss when encoded in JSON.',
})

export type SplitInt64 = Schema.Schema.Type<typeof SplitInt64Schema>

export const HistogramSchema = Schema.Struct({
  bucketCounts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Counts of values in each bucket. For efficiency, prefix and trailing buckets with count = 0 are elided. Buckets can store the full range of values of an unsigned long, with ULLONG_MAX falling into the 59th bucket with range [1e19, 2e19).',
    }),
  ),
  firstBucketOffset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Starting index of first stored bucket. The non-inclusive upper-bound of the ith bucket is given by: pow(10,(i-first_bucket_offset)/3) * (1,2,5)[(i-first_bucket_offset)%3]',
    }),
  ),
}).annotate({
  description:
    'Histogram of value counts for a distribution. Buckets have an inclusive lower bound and exclusive upper bound and use "1,2,5 bucketing": The first bucket range is from [0,1) and all subsequent bucket boundaries are powers of ten multiplied by 1, 2, or 5. Thus, bucket boundaries are 0, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, ... Negative values are not supported.',
})

export type Histogram = Schema.Schema.Type<typeof HistogramSchema>

export const DistributionUpdateSchema = Schema.Struct({
  count: Schema.optionalKey(
    SplitInt64Schema.annotate({
      description: 'The count of the number of elements present in the distribution.',
    }),
  ),
  histogram: Schema.optionalKey(
    HistogramSchema.annotate({
      description: '(Optional) Histogram of value counts for the distribution.',
    }),
  ),
  max: Schema.optionalKey(
    SplitInt64Schema.annotate({ description: 'The maximum value present in the distribution.' }),
  ),
  min: Schema.optionalKey(
    SplitInt64Schema.annotate({ description: 'The minimum value present in the distribution.' }),
  ),
  sum: Schema.optionalKey(
    SplitInt64Schema.annotate({
      description:
        "Use an int64 since we'd prefer the added precision. If overflow is a common problem we can detect it and use an additional int64 or a double.",
    }),
  ),
  sumOfSquares: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Use a double since the sum of squares is likely to overflow int64.',
    }),
  ),
}).annotate({ description: 'A metric value representing a distribution.' })

export type DistributionUpdate = Schema.Schema.Type<typeof DistributionUpdateSchema>

export const FloatingPointListSchema = Schema.Struct({
  elements: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({ description: 'Elements of the list.' }),
  ),
}).annotate({ description: 'A metric value representing a list of floating point numbers.' })

export type FloatingPointList = Schema.Schema.Type<typeof FloatingPointListSchema>

export const FloatingPointMeanSchema = Schema.Struct({
  count: Schema.optionalKey(
    SplitInt64Schema.annotate({ description: 'The number of values being aggregated.' }),
  ),
  sum: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The sum of all values being aggregated.' }),
  ),
}).annotate({ description: 'A representation of a floating point mean metric contribution.' })

export type FloatingPointMean = Schema.Schema.Type<typeof FloatingPointMeanSchema>

export const IntegerGaugeSchema = Schema.Struct({
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time at which this value was measured. Measured as msecs from epoch.',
    }),
  ),
  value: Schema.optionalKey(
    SplitInt64Schema.annotate({
      description: 'The value of the variable represented by this gauge.',
    }),
  ),
}).annotate({ description: 'A metric value representing temporal values of a variable.' })

export type IntegerGauge = Schema.Schema.Type<typeof IntegerGaugeSchema>

export const IntegerListSchema = Schema.Struct({
  elements: Schema.optionalKey(
    Schema.Array(SplitInt64Schema).annotate({ description: 'Elements of the list.' }),
  ),
}).annotate({ description: 'A metric value representing a list of integers.' })

export type IntegerList = Schema.Schema.Type<typeof IntegerListSchema>

export const IntegerMeanSchema = Schema.Struct({
  count: Schema.optionalKey(
    SplitInt64Schema.annotate({ description: 'The number of values being aggregated.' }),
  ),
  sum: Schema.optionalKey(
    SplitInt64Schema.annotate({ description: 'The sum of all values being aggregated.' }),
  ),
}).annotate({ description: 'A representation of an integer mean metric contribution.' })

export type IntegerMean = Schema.Schema.Type<typeof IntegerMeanSchema>

export const NameAndKindSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Counter aggregation kind.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the counter.' })),
}).annotate({ description: 'Basic metadata about a counter.' })

export type NameAndKind = Schema.Schema.Type<typeof NameAndKindSchema>

export const StringListSchema = Schema.Struct({
  elements: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Elements of the list.' }),
  ),
}).annotate({ description: 'A metric value representing a list of strings.' })

export type StringList = Schema.Schema.Type<typeof StringListSchema>

export const CounterUpdateSchema = Schema.Struct({
  boolean: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Boolean value for And, Or.' }),
  ),
  cumulative: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if this counter is reported as the total cumulative aggregate value accumulated since the worker started working on this WorkItem. By default this is false, indicating that this counter is reported as a delta.',
    }),
  ),
  distribution: Schema.optionalKey(
    DistributionUpdateSchema.annotate({ description: 'Distribution data' }),
  ),
  floatingPoint: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Floating point value for Sum, Max, Min.' }),
  ),
  floatingPointList: Schema.optionalKey(
    FloatingPointListSchema.annotate({ description: 'List of floating point numbers, for Set.' }),
  ),
  floatingPointMean: Schema.optionalKey(
    FloatingPointMeanSchema.annotate({
      description: 'Floating point mean aggregation value for Mean.',
    }),
  ),
  integer: Schema.optionalKey(
    SplitInt64Schema.annotate({ description: 'Integer value for Sum, Max, Min.' }),
  ),
  integerGauge: Schema.optionalKey(IntegerGaugeSchema.annotate({ description: 'Gauge data' })),
  integerList: Schema.optionalKey(
    IntegerListSchema.annotate({ description: 'List of integers, for Set.' }),
  ),
  integerMean: Schema.optionalKey(
    IntegerMeanSchema.annotate({ description: 'Integer mean aggregation value for Mean.' }),
  ),
  internal: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'Value for internally-defined counters used by the Dataflow service.',
    }),
  ),
  nameAndKind: Schema.optionalKey(
    NameAndKindSchema.annotate({ description: 'Counter name and aggregation type.' }),
  ),
  shortId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The service-generated short identifier for this counter. The short_id -> (name, metadata) mapping is constant for the lifetime of a job.',
    }),
  ),
  stringList: Schema.optionalKey(
    StringListSchema.annotate({ description: 'List of strings, for Set.' }),
  ),
  structuredNameAndMetadata: Schema.optionalKey(
    CounterStructuredNameAndMetadataSchema.annotate({
      description: 'Counter structured name and metadata.',
    }),
  ),
}).annotate({ description: 'An update to a Counter sent from a worker.' })

export type CounterUpdate = Schema.Schema.Type<typeof CounterUpdateSchema>

export const RuntimeEnvironmentSchema = Schema.Struct({
  additionalExperiments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Additional experiment flags for the job, specified with the `--experiments` option.',
    }),
  ),
  additionalUserLabels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. Additional user labels to be specified for the job. Keys and values should follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) page. An object containing a list of "key": value pairs. Example: { "name": "wrench", "mass": "1kg", "count": "3" }.',
    }),
  ),
  bypassTempDirValidation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. Whether to bypass the safety checks for the job's temporary directory. Use with caution.",
    }),
  ),
  enableStreamingEngine: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Whether to enable Streaming Engine for the job.',
    }),
  ),
  ipConfiguration: Schema.optionalKey(
    Schema.Literals(['WORKER_IP_UNSPECIFIED', 'WORKER_IP_PUBLIC', 'WORKER_IP_PRIVATE']).annotate({
      description: 'Optional. Configuration for VM IPs.',
    }),
  ),
  kmsKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Name for the Cloud KMS key for the job. Key format is: projects//locations//keyRings//cryptoKeys/',
    }),
  ),
  machineType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The machine type to use for the job. Defaults to the value from the template if not specified.',
    }),
  ),
  maxWorkers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The maximum number of Google Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000. The default value is 1.',
    }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
    }),
  ),
  numWorkers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The initial number of Google Compute Engine instances for the job. The default value is 11.',
    }),
  ),
  serviceAccountEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The email address of the service account to run the job as.',
    }),
  ),
  subnetwork: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Subnetwork to which VMs will be assigned, if desired. You can specify a subnetwork using either a complete URL or an abbreviated path. Expected to be of the form "https://www.googleapis.com/compute/v1/projects/HOST_PROJECT_ID/regions/REGION/subnetworks/SUBNETWORK" or "regions/REGION/subnetworks/SUBNETWORK". If the subnetwork is located in a Shared VPC network, you must use the complete URL.',
    }),
  ),
  tempLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The Cloud Storage path to use for temporary files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
    }),
  ),
  workerRegion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The Compute Engine region (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1". Mutually exclusive with worker_zone. If neither worker_region nor worker_zone is specified, default to the control plane\'s region.',
    }),
  ),
  workerZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane\'s region is chosen based on available capacity. If both `worker_zone` and `zone` are set, `worker_zone` takes precedence.',
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Compute Engine [availability zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones) for launching worker instances to run your pipeline. In the future, worker_zone will take precedence.',
    }),
  ),
}).annotate({ description: 'The environment values to set at runtime.' })

export type RuntimeEnvironment = Schema.Schema.Type<typeof RuntimeEnvironmentSchema>

export const CreateJobFromTemplateRequestSchema = Schema.Struct({
  environment: Schema.optionalKey(
    RuntimeEnvironmentSchema.annotate({ description: 'The runtime environment for the job.' }),
  ),
  gcsPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A Cloud Storage path to the template from which to create the job. Must be a valid Cloud Storage URL, beginning with `gs://`.',
    }),
  ),
  jobName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The job name to use for the created job.' }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) to which to direct the request.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The runtime parameters to pass to the job.',
    }),
  ),
}).annotate({ description: 'A request to create a Cloud Dataflow job from a template.' })

export type CreateJobFromTemplateRequest = Schema.Schema.Type<
  typeof CreateJobFromTemplateRequestSchema
>

export const DataDiskAssignmentSchema = Schema.Struct({
  dataDisks: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Mounted data disks. The order is important a data disk\'s 0-based index in this list defines which persistent directory the disk is mounted to, for example the list of { "myproject-1014-104817-4c2-harness-0-disk-0" }, { "myproject-1014-104817-4c2-harness-0-disk-1" }.',
    }),
  ),
  vmInstance: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'VM instance name the data disks mounted to, for example "myproject-1014-104817-4c2-harness-0".',
    }),
  ),
}).annotate({ description: 'Data disk assignment for a given VM instance.' })

export type DataDiskAssignment = Schema.Schema.Type<typeof DataDiskAssignmentSchema>

export const DatastoreIODetailsSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'Namespace used in the connection.' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ProjectId accessed in the connection.' }),
  ),
}).annotate({ description: 'Metadata for a Datastore connector used by the job.' })

export type DatastoreIODetails = Schema.Schema.Type<typeof DatastoreIODetailsSchema>

export const DebugOptionsSchema = Schema.Struct({
  enableHotKeyLogging: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When true, enables the logging of the literal hot key to the user's Cloud Logging.",
    }),
  ),
}).annotate({
  description: 'Describes any options that have an effect on the debugging of pipelines.',
})

export type DebugOptions = Schema.Schema.Type<typeof DebugOptionsSchema>

export const DeleteSnapshotResponseSchema = Schema.Struct({}).annotate({
  description: 'Response from deleting a snapshot.',
})

export type DeleteSnapshotResponse = Schema.Schema.Type<typeof DeleteSnapshotResponseSchema>

export const SourceMetadataSchema = Schema.Struct({
  estimatedSizeBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An estimate of the total size (in bytes) of the data that would be read from this source. This estimate is in terms of external storage size, before any decompression or other processing done by the reader.',
    }),
  ),
  infinite: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies that the size of this source is known to be infinite (this is a streaming source).',
    }),
  ),
  producesSortedKeys: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this source is known to produce key/value pairs with the (encoded) keys in lexicographically sorted order.',
    }),
  ),
}).annotate({
  description:
    'Metadata about a Source useful for automatically optimizing and tuning the pipeline, etc.',
})

export type SourceMetadata = Schema.Schema.Type<typeof SourceMetadataSchema>

export const SourceSchema = Schema.Struct({
  baseSpecs: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({ description: 'Properties of the object.' }),
      ),
    ).annotate({
      description:
        'While splitting, sources may specify the produced bundles as differences against another source, in order to save backend-side memory and allow bigger jobs. For details, see SourceSplitRequest. To support this use case, the full set of parameters of the source is logically obtained by taking the latest explicitly specified value of each parameter in the order: base_specs (later items win), spec (overrides anything in base_specs).',
    }),
  ),
  codec: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'The codec to use to decode data read from the source.' }),
  ),
  doesNotNeedSplitting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Setting this value to true hints to the framework that the source doesn't need splitting, and using SourceSplitRequest on it would yield SOURCE_SPLIT_OUTCOME_USE_CURRENT. E.g. a file splitter may set this to true when splitting a single file into a set of byte ranges of appropriate size, and set this to false when splitting a filepattern into individual files. However, for efficiency, a file splitter may decide to produce file subranges directly from the filepattern to avoid a splitting round-trip. See SourceSplitRequest for an overview of the splitting process. This field is meaningful only in the Source objects populated by the user (e.g. when filling in a DerivedSource). Source objects supplied by the framework to the user don't have this field populated.",
    }),
  ),
  metadata: Schema.optionalKey(
    SourceMetadataSchema.annotate({
      description:
        "Optionally, metadata for this source can be supplied right away, avoiding a SourceGetMetadataOperation roundtrip (see SourceOperationRequest). This field is meaningful only in the Source objects populated by the user (e.g. when filling in a DerivedSource). Source objects supplied by the framework to the user don't have this field populated.",
    }),
  ),
  spec: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'The source to read from, plus its parameters.' }),
  ),
}).annotate({ description: 'A source that records can be read and decoded from.' })

export type Source = Schema.Schema.Type<typeof SourceSchema>

export const DerivedSourceSchema = Schema.Struct({
  derivationMode: Schema.optionalKey(
    Schema.Literals([
      'SOURCE_DERIVATION_MODE_UNKNOWN',
      'SOURCE_DERIVATION_MODE_INDEPENDENT',
      'SOURCE_DERIVATION_MODE_CHILD_OF_CURRENT',
      'SOURCE_DERIVATION_MODE_SIBLING_OF_CURRENT',
    ]).annotate({ description: 'What source to base the produced source on (if any).' }),
  ),
  source: Schema.optionalKey(
    SourceSchema.annotate({ description: 'Specification of the source.' }),
  ),
}).annotate({
  description:
    'Specification of one of the bundles produced as a result of splitting a Source (e.g. when executing a SourceSplitRequest, or when splitting an active task using WorkItemStatus.dynamic_source_split), relative to the source being split.',
})

export type DerivedSource = Schema.Schema.Type<typeof DerivedSourceSchema>

export const DiskSchema = Schema.Struct({
  diskType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Disk storage type, as defined by Google Compute Engine. This must be a disk type appropriate to the project and zone in which the workers will run. If unknown or unspecified, the service will attempt to choose a reasonable default. For example, the standard persistent disk type is a resource name typically ending in "pd-standard". If SSD persistent disks are available, the resource name typically ends with "pd-ssd". The actual valid values are defined the Google Compute Engine API, not by the Cloud Dataflow API; consult the Google Compute Engine documentation for more information about determining the set of available disk types for a particular project and zone. Google Compute Engine Disk types are local to a particular project in a particular zone, and so the resource name will typically look something like this: compute.googleapis.com/projects/project-id/zones/zone/diskTypes/pd-standard',
    }),
  ),
  mountPoint: Schema.optionalKey(
    Schema.String.annotate({ description: 'Directory in a VM where disk is mounted.' }),
  ),
  sizeGb: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Size of disk in GB. If zero or unspecified, the service will attempt to choose a reasonable default.',
    }),
  ),
}).annotate({ description: 'Describes the data disk used by a workflow job.' })

export type Disk = Schema.Schema.Type<typeof DiskSchema>

export const DisplayDataSchema = Schema.Struct({
  boolValue: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Contains value if the data is of a boolean type.' }),
  ),
  durationValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contains value if the data is of duration type.' }),
  ),
  floatValue: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Contains value if the data is of float type.' }),
  ),
  int64Value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contains value if the data is of int64 type.' }),
  ),
  javaClassValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contains value if the data is of java class type.' }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The key identifying the display data. This is intended to be used as a label for the display data when viewed in a dax monitoring system.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional label to display in a dax UI for the element.',
    }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The namespace for the key. This is usually a class name or programming language namespace (i.e. python module) which defines the display data. This allows a dax monitoring system to specially handle the data and perform custom rendering.',
    }),
  ),
  shortStrValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A possible additional shorter value to display. For example a java_class_name_value of com.mypackage.MyDoFn will be stored with MyDoFn as the short_str_value and com.mypackage.MyDoFn as the java_class_name value. short_str_value can be displayed and java_class_name_value will be displayed as a tooltip.',
    }),
  ),
  strValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contains value if the data is of string type.' }),
  ),
  timestampValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contains value if the data is of timestamp type.' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'An optional full URL.' })),
}).annotate({
  description: 'Data provided with a pipeline or transform to provide descriptive info.',
})

export type DisplayData = Schema.Schema.Type<typeof DisplayDataSchema>

export const DynamicSourceSplitSchema = Schema.Struct({
  primary: Schema.optionalKey(
    DerivedSourceSchema.annotate({
      description:
        'Primary part (continued to be processed by worker). Specified relative to the previously-current source. Becomes current.',
    }),
  ),
  residual: Schema.optionalKey(
    DerivedSourceSchema.annotate({
      description:
        'Residual part (returned to the pool of work). Specified relative to the previously-current source.',
    }),
  ),
}).annotate({
  description:
    "When a task splits using WorkItemStatus.dynamic_source_split, this message describes the two parts of the split relative to the description of the current task's input.",
})

export type DynamicSourceSplit = Schema.Schema.Type<typeof DynamicSourceSplitSchema>

export const PackageSchema = Schema.Struct({
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource to read the package from. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket} bucket.storage.googleapis.com/',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the package.' })),
}).annotate({
  description:
    "The packages that must be installed in order for a worker to run the steps of the Cloud Dataflow job that will be assigned to its worker pool. This is the mechanism by which the Cloud Dataflow SDK causes code to be loaded onto the workers. For example, the Cloud Dataflow Java SDK might use this to install jars containing the user's code and all of the various dependencies (libraries, data files, etc.) required in order for that code to run.",
})

export type Package = Schema.Schema.Type<typeof PackageSchema>

export const SdkHarnessContainerImageSchema = Schema.Struct({
  capabilities: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of capabilities enumerated in the above Environment proto. See also [beam_runner_api.proto](https://github.com/apache/beam/blob/master/model/pipeline/src/main/proto/org/apache/beam/model/pipeline/v1/beam_runner_api.proto)',
    }),
  ),
  containerImage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A docker container image that resides in Google Container Registry.',
    }),
  ),
  environmentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Environment ID for the Beam runner API proto Environment that corresponds to the current SDK Harness.',
    }),
  ),
  useSingleCorePerContainer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, recommends the Dataflow service to use only one core per SDK container instance with this image. If false (or unset) recommends using more than one core per SDK container instance with this image for efficiency. Note that Dataflow service may choose to override this property if needed.',
    }),
  ),
}).annotate({ description: 'Defines an SDK harness container for executing Dataflow pipelines.' })

export type SdkHarnessContainerImage = Schema.Schema.Type<typeof SdkHarnessContainerImageSchema>

export const WorkerSettingsSchema = Schema.Struct({
  baseUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The base URL for accessing Google Cloud APIs. When workers access Google Cloud APIs, they logically do so via relative URLs. If this field is specified, it supplies the base URL to use for resolving these relative URLs. The normative algorithm used is defined by RFC 1808, "Relative Uniform Resource Locators". If not specified, the default value is "http://www.googleapis.com/"',
    }),
  ),
  reportingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to send work progress updates to the service.',
    }),
  ),
  servicePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Cloud Dataflow service path relative to the root URL, for example, "dataflow/v1b3/projects".',
    }),
  ),
  shuffleServicePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Shuffle service path relative to the root URL, for example, "shuffle/v1beta1".',
    }),
  ),
  tempStoragePrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The prefix of the resources the system should use for temporary storage. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
    }),
  ),
  workerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the worker running this pipeline.' }),
  ),
}).annotate({ description: 'Provides data to pass through to the worker harness.' })

export type WorkerSettings = Schema.Schema.Type<typeof WorkerSettingsSchema>

export const TaskRunnerSettingsSchema = Schema.Struct({
  alsologtostderr: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to also send taskrunner log info to stderr.' }),
  ),
  baseTaskDir: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The location on the worker for task-specific subdirectories.',
    }),
  ),
  baseUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The base URL for the taskrunner to use when accessing Google Cloud APIs. When workers access Google Cloud APIs, they logically do so via relative URLs. If this field is specified, it supplies the base URL to use for resolving these relative URLs. The normative algorithm used is defined by RFC 1808, "Relative Uniform Resource Locators". If not specified, the default value is "http://www.googleapis.com/"',
    }),
  ),
  commandlinesFileName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The file to store preprocessing commands in.' }),
  ),
  continueOnException: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to continue taskrunner if an exception is hit.',
    }),
  ),
  dataflowApiVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The API version of endpoint, e.g. "v1b3"' }),
  ),
  harnessCommand: Schema.optionalKey(
    Schema.String.annotate({ description: 'The command to launch the worker harness.' }),
  ),
  languageHint: Schema.optionalKey(
    Schema.String.annotate({ description: 'The suggested backend language.' }),
  ),
  logDir: Schema.optionalKey(
    Schema.String.annotate({ description: 'The directory on the VM to store logs.' }),
  ),
  logToSerialconsole: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to send taskrunner log info to Google Compute Engine VM serial console.',
    }),
  ),
  logUploadLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates where to put logs. If this is not specified, the logs will not be uploaded. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
    }),
  ),
  oauthScopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The OAuth2 scopes to be requested by the taskrunner in order to access the Cloud Dataflow API.',
    }),
  ),
  parallelWorkerSettings: Schema.optionalKey(
    WorkerSettingsSchema.annotate({
      description: 'The settings to pass to the parallel worker harness.',
    }),
  ),
  streamingWorkerMainClass: Schema.optionalKey(
    Schema.String.annotate({ description: 'The streaming worker main class name.' }),
  ),
  taskGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The UNIX group ID on the worker VM to use for tasks launched by taskrunner; e.g. "wheel".',
    }),
  ),
  taskUser: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The UNIX user ID on the worker VM to use for tasks launched by taskrunner; e.g. "root".',
    }),
  ),
  tempStoragePrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The prefix of the resources the taskrunner should use for temporary storage. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
    }),
  ),
  vmId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID string of the VM.' })),
  workflowFileName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The file to store the workflow in.' }),
  ),
}).annotate({ description: 'Taskrunner configuration settings.' })

export type TaskRunnerSettings = Schema.Schema.Type<typeof TaskRunnerSettingsSchema>

export const WorkerPoolSchema = Schema.Struct({
  autoscalingSettings: Schema.optionalKey(
    AutoscalingSettingsSchema.annotate({
      description: 'Settings for autoscaling of this WorkerPool.',
    }),
  ),
  dataDisks: Schema.optionalKey(
    Schema.Array(DiskSchema).annotate({
      description: 'Data disks that are used by a VM in this workflow.',
    }),
  ),
  defaultPackageSet: Schema.optionalKey(
    Schema.Literals([
      'DEFAULT_PACKAGE_SET_UNKNOWN',
      'DEFAULT_PACKAGE_SET_NONE',
      'DEFAULT_PACKAGE_SET_JAVA',
      'DEFAULT_PACKAGE_SET_PYTHON',
    ]).annotate({
      description:
        'The default package set to install. This allows the service to select a default set of packages which are useful to worker harnesses written in a particular language.',
    }),
  ),
  diskSizeGb: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Size of root disk for VMs, in GB. If zero or unspecified, the service will attempt to choose a reasonable default.',
    }),
  ),
  diskSourceImage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Fully qualified source image for disks.' }),
  ),
  diskType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of root disk for VMs. If empty or unspecified, the service will attempt to choose a reasonable default.',
    }),
  ),
  ipConfiguration: Schema.optionalKey(
    Schema.Literals(['WORKER_IP_UNSPECIFIED', 'WORKER_IP_PUBLIC', 'WORKER_IP_PRIVATE']).annotate({
      description: 'Configuration for VM IPs.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The kind of the worker pool; currently only `harness` and `shuffle` are supported.',
    }),
  ),
  machineType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Machine type (e.g. "n1-standard-1"). If empty or unspecified, the service will attempt to choose a reasonable default.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Metadata to set on the Google Compute Engine VMs.',
    }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
    }),
  ),
  numThreadsPerWorker: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of threads per worker harness. If empty or unspecified, the service will choose a number of threads (according to the number of cores on the selected machine type for batch, or 1 by convention for streaming).',
    }),
  ),
  numWorkers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of Google Compute Engine workers in this pool needed to execute the job. If zero or unspecified, the service will attempt to choose a reasonable default.',
    }),
  ),
  onHostMaintenance: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The action to take on host maintenance, as defined by the Google Compute Engine API.',
    }),
  ),
  packages: Schema.optionalKey(
    Schema.Array(PackageSchema).annotate({ description: 'Packages to be installed on workers.' }),
  ),
  poolArgs: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({ description: 'Extra arguments for this worker pool.' }),
  ),
  sdkHarnessContainerImages: Schema.optionalKey(
    Schema.Array(SdkHarnessContainerImageSchema).annotate({
      description:
        'Set of SDK harness containers needed to execute this pipeline. This will only be set in the Fn API path. For non-cross-language pipelines this should have only one entry. Cross-language pipelines will have two or more entries.',
    }),
  ),
  subnetwork: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subnetwork to which VMs will be assigned, if desired. Expected to be of the form "regions/REGION/subnetworks/SUBNETWORK".',
    }),
  ),
  taskrunnerSettings: Schema.optionalKey(
    TaskRunnerSettingsSchema.annotate({
      description:
        'Settings passed through to Google Compute Engine workers when using the standard Dataflow task runner. Users should ignore this field.',
    }),
  ),
  teardownPolicy: Schema.optionalKey(
    Schema.Literals([
      'TEARDOWN_POLICY_UNKNOWN',
      'TEARDOWN_ALWAYS',
      'TEARDOWN_ON_SUCCESS',
      'TEARDOWN_NEVER',
    ]).annotate({
      description:
        "Sets the policy for determining when to turndown worker pool. Allowed values are: `TEARDOWN_ALWAYS`, `TEARDOWN_ON_SUCCESS`, and `TEARDOWN_NEVER`. `TEARDOWN_ALWAYS` means workers are always torn down regardless of whether the job succeeds. `TEARDOWN_ON_SUCCESS` means workers are torn down if the job succeeds. `TEARDOWN_NEVER` means the workers are never torn down. If the workers are not torn down by the service, they will continue to run and use Google Compute Engine VM resources in the user's project until they are explicitly terminated by the user. Because of this, Google recommends using the `TEARDOWN_ALWAYS` policy except for small, manually supervised test jobs. If unknown or unspecified, the service will attempt to choose a reasonable default.",
    }),
  ),
  workerHarnessContainerImage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Docker container image that executes the Cloud Dataflow worker harness, residing in Google Container Registry. Deprecated for the Fn API path. Use sdk_harness_container_images instead.',
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Zone to run the worker pools in. If empty or unspecified, the service will attempt to choose a reasonable default.',
    }),
  ),
}).annotate({
  description:
    'Describes one particular pool of Cloud Dataflow workers to be instantiated by the Cloud Dataflow service in order to perform the computations required by a job. Note that a workflow job may use multiple pools, in order to match the various computational requirements of the various stages of the job.',
})

export type WorkerPool = Schema.Schema.Type<typeof WorkerPoolSchema>

export const EnvironmentSchema = Schema.Struct({
  clusterManagerApiService: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of cluster manager API to use. If unknown or unspecified, the service will attempt to choose a reasonable default. This should be in the form of the API service name, e.g. "compute.googleapis.com".',
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The dataset for the current project where various workflow related tables are stored. The supported resource type is: Google BigQuery: bigquery.googleapis.com/{dataset}',
    }),
  ),
  debugOptions: Schema.optionalKey(
    DebugOptionsSchema.annotate({
      description: 'Any debugging options to be supplied to the job.',
    }),
  ),
  experiments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of experiments to enable. This field should be used for SDK related experiments and not for service related experiments. The proper field for service related experiments is service_options.',
    }),
  ),
  flexResourceSchedulingGoal: Schema.optionalKey(
    Schema.Literals([
      'FLEXRS_UNSPECIFIED',
      'FLEXRS_SPEED_OPTIMIZED',
      'FLEXRS_COST_OPTIMIZED',
    ]).annotate({ description: 'Which Flexible Resource Scheduling mode to run in.' }),
  ),
  internalExperiments: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({ description: 'Experimental settings.' }),
  ),
  sdkPipelineOptions: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'The Cloud Dataflow SDK pipeline options specified by the user. These options are passed through the service and are used to recreate the SDK pipeline options on the worker in a language agnostic and platform independent way.',
    }),
  ),
  serviceAccountEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identity to run virtual machines as. Defaults to the default account.',
    }),
  ),
  serviceKmsKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If set, contains the Cloud KMS key identifier used to encrypt data at rest, AKA a Customer Managed Encryption Key (CMEK). Format: projects/PROJECT_ID/locations/LOCATION/keyRings/KEY_RING/cryptoKeys/KEY',
    }),
  ),
  serviceOptions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of service options to enable. This field should be used for service related experiments only. These experiments, when graduating to GA, should be replaced by dedicated fields or become default (i.e. always on).',
    }),
  ),
  shuffleMode: Schema.optionalKey(
    Schema.Literals(['SHUFFLE_MODE_UNSPECIFIED', 'VM_BASED', 'SERVICE_BASED']).annotate({
      description: 'Output only. The shuffle mode used for the job.',
      readOnly: true,
    }),
  ),
  tempStoragePrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The prefix of the resources the system should use for temporary storage. The system will append the suffix "/temp-{JOBNAME} to this resource prefix, where {JOBNAME} is the value of the job_name field. The resulting bucket and object prefix is used as the prefix of the resources used to store temporary data needed during the job execution. NOTE: This will override the value in taskrunner_settings. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
    }),
  ),
  userAgent: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'A description of the process that generated the request.' }),
  ),
  version: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'A structure describing which components and their versions of the service are required in order to run the job.',
    }),
  ),
  workerPools: Schema.optionalKey(
    Schema.Array(WorkerPoolSchema).annotate({
      description:
        'The worker pools. At least one "harness" worker pool must be specified in order for the job to have workers.',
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
        'The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane\'s region is chosen based on available capacity.',
    }),
  ),
}).annotate({ description: 'Describes the environment in which a Dataflow Job runs.' })

export type Environment = Schema.Schema.Type<typeof EnvironmentSchema>

export const ExecutionStageStateSchema = Schema.Struct({
  currentStateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time at which the stage transitioned to this state.',
    }),
  ),
  executionStageName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the execution stage.' }),
  ),
  executionStageState: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Executions stage states allow the same set of values as JobState.',
    }),
  ),
}).annotate({ description: 'A message describing the state of a particular execution stage.' })

export type ExecutionStageState = Schema.Schema.Type<typeof ExecutionStageStateSchema>

export const StageSourceSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Dataflow service generated name for this source.' }),
  ),
  originalTransformOrCollection: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User name for the original user transform or collection with which this source is most closely associated.',
    }),
  ),
  sizeBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Size of the source, if measurable.' }),
  ),
  userName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable name for this source; may be user or system generated.',
    }),
  ),
}).annotate({ description: 'Description of an input or output of an execution stage.' })

export type StageSource = Schema.Schema.Type<typeof StageSourceSchema>

export const ExecutionStageSummarySchema = Schema.Struct({
  componentSource: Schema.optionalKey(
    Schema.Array(ComponentSourceSchema).annotate({
      description: 'Collections produced and consumed by component transforms of this stage.',
    }),
  ),
  componentTransform: Schema.optionalKey(
    Schema.Array(ComponentTransformSchema).annotate({
      description: 'Transforms that comprise this execution stage.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Dataflow service generated id for this stage.' }),
  ),
  inputSource: Schema.optionalKey(
    Schema.Array(StageSourceSchema).annotate({ description: 'Input sources for this stage.' }),
  ),
  kind: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN_KIND',
      'PAR_DO_KIND',
      'GROUP_BY_KEY_KIND',
      'FLATTEN_KIND',
      'READ_KIND',
      'WRITE_KIND',
      'CONSTANT_KIND',
      'SINGLETON_KIND',
      'SHUFFLE_KIND',
    ]).annotate({ description: 'Type of transform this stage is executing.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Dataflow service generated name for this stage.' }),
  ),
  outputSource: Schema.optionalKey(
    Schema.Array(StageSourceSchema).annotate({ description: 'Output sources for this stage.' }),
  ),
  prerequisiteStage: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Other stages that must complete before this stage can run.',
    }),
  ),
}).annotate({
  description:
    'Description of the composing transforms, names/ids, and input/outputs of a stage of execution. Some composing transforms and sources may have been generated by the Dataflow service during execution planning.',
})

export type ExecutionStageSummary = Schema.Schema.Type<typeof ExecutionStageSummarySchema>

export const FailedLocationSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that failed to respond.',
    }),
  ),
}).annotate({
  description:
    'Indicates which [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) failed to respond to a request for data.',
})

export type FailedLocation = Schema.Schema.Type<typeof FailedLocationSchema>

export const FileIODetailsSchema = Schema.Struct({
  filePattern: Schema.optionalKey(
    Schema.String.annotate({ description: 'File Pattern used to access files by the connector.' }),
  ),
}).annotate({ description: 'Metadata for a File connector used by the job.' })

export type FileIODetails = Schema.Schema.Type<typeof FileIODetailsSchema>

export const InstructionInputSchema = Schema.Struct({
  outputNum: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The output index (origin zero) within the producer.',
    }),
  ),
  producerInstructionIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "The index (origin zero) of the parallel instruction that produces the output to be consumed by this input. This index is relative to the list of instructions in this input's instruction's containing MapTask.",
    }),
  ),
}).annotate({
  description: 'An input of an instruction, as a reference to an output of a producer instruction.',
})

export type InstructionInput = Schema.Schema.Type<typeof InstructionInputSchema>

export const FlattenInstructionSchema = Schema.Struct({
  inputs: Schema.optionalKey(
    Schema.Array(InstructionInputSchema).annotate({
      description: 'Describes the inputs to the flatten instruction.',
    }),
  ),
}).annotate({
  description: 'An instruction that copies its inputs (zero or more) to its (single) output.',
})

export type FlattenInstruction = Schema.Schema.Type<typeof FlattenInstructionSchema>

export const GetDebugConfigRequestSchema = Schema.Struct({
  componentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The internal component id for which debug configuration is requested.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job specified by job_id.',
    }),
  ),
  workerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The worker id, i.e., VM hostname.' }),
  ),
}).annotate({ description: 'Request to get updated debug configuration for component.' })

export type GetDebugConfigRequest = Schema.Schema.Type<typeof GetDebugConfigRequestSchema>

export const GetDebugConfigResponseSchema = Schema.Struct({
  config: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The encoded debug configuration for the requested component.',
    }),
  ),
}).annotate({ description: 'Response to a get debug configuration request.' })

export type GetDebugConfigResponse = Schema.Schema.Type<typeof GetDebugConfigResponseSchema>

export const RuntimeMetadataSchema = Schema.Struct({
  parameters: Schema.optionalKey(
    Schema.Array(ParameterMetadataSchema).annotate({
      description: 'The parameters for the template.',
    }),
  ),
  sdkInfo: Schema.optionalKey(
    SDKInfoSchema.annotate({ description: 'SDK Info for the template.' }),
  ),
}).annotate({ description: 'RuntimeMetadata describing a runtime environment.' })

export type RuntimeMetadata = Schema.Schema.Type<typeof RuntimeMetadataSchema>

export const StatusSchema = Schema.Struct({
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

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const GetTemplateResponseSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    TemplateMetadataSchema.annotate({
      description: 'The template metadata describing the template name, available parameters, etc.',
    }),
  ),
  runtimeMetadata: Schema.optionalKey(
    RuntimeMetadataSchema.annotate({
      description: 'Describes the runtime metadata with SDKInfo and available parameters.',
    }),
  ),
  status: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        'The status of the get template request. Any problems with the request will be indicated in the error_details.',
    }),
  ),
  templateType: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'LEGACY', 'FLEX']).annotate({ description: 'Template Type.' }),
  ),
}).annotate({ description: 'The response to a GetTemplate request.' })

export type GetTemplateResponse = Schema.Schema.Type<typeof GetTemplateResponseSchema>

export const HotKeyInfoSchema = Schema.Struct({
  hotKeyAge: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The age of the hot key measured from when it was first detected.',
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A detected hot key that is causing limited parallelism. This field will be populated only if the following flag is set to true: "--enable_hot_key_logging".',
    }),
  ),
  keyTruncated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, then the above key is truncated and cannot be deserialized. This occurs if the key above is populated and the key size is >5MB.',
    }),
  ),
}).annotate({ description: 'Information about a hot key.' })

export type HotKeyInfo = Schema.Schema.Type<typeof HotKeyInfoSchema>

export const HotKeyDebuggingInfoSchema = Schema.Struct({
  detectedHotKeys: Schema.optionalKey(
    Schema.Record(Schema.String, HotKeyInfoSchema).annotate({
      description: 'Debugging information for each detected hot key. Keyed by a hash of the key.',
    }),
  ),
}).annotate({ description: 'Information useful for debugging a hot key detection.' })

export type HotKeyDebuggingInfo = Schema.Schema.Type<typeof HotKeyDebuggingInfoSchema>

export const HotKeyDetectionSchema = Schema.Struct({
  hotKeyAge: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The age of the hot key measured from when it was first detected.',
    }),
  ),
  systemName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'System-defined name of the step containing this hot key. Unique across the workflow.',
    }),
  ),
  userStepName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User-provided name of the step that contains this hot key.',
    }),
  ),
}).annotate({ description: 'Proto describing a hot key detected on a given WorkItem.' })

export type HotKeyDetection = Schema.Schema.Type<typeof HotKeyDetectionSchema>

export const InstructionOutputSchema = Schema.Struct({
  codec: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'The codec to use to encode data being written via this output.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user-provided name of this output.' }),
  ),
  onlyCountKeyBytes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For system-generated byte and mean byte metrics, certain instructions should only report the key size.',
    }),
  ),
  onlyCountValueBytes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For system-generated byte and mean byte metrics, certain instructions should only report the value size.',
    }),
  ),
  originalName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'System-defined name for this output in the original workflow graph. Outputs that do not contribute to an original instruction do not set this.',
    }),
  ),
  systemName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'System-defined name of this output. Unique across the workflow.',
    }),
  ),
}).annotate({ description: 'An output of an instruction.' })

export type InstructionOutput = Schema.Schema.Type<typeof InstructionOutputSchema>

export const JobExecutionStageInfoSchema = Schema.Struct({
  stepName: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The steps associated with the execution stage. Note that stages may have several steps, and that a given step might be run by more than one stage.',
    }),
  ),
}).annotate({
  description:
    'Contains information about how a particular google.dataflow.v1beta3.Step will be executed.',
})

export type JobExecutionStageInfo = Schema.Schema.Type<typeof JobExecutionStageInfoSchema>

export const JobExecutionInfoSchema = Schema.Struct({
  stages: Schema.optionalKey(
    Schema.Record(Schema.String, JobExecutionStageInfoSchema).annotate({
      description: 'A mapping from each stage to the information about that stage.',
    }),
  ),
}).annotate({
  description:
    "Additional information about how a Cloud Dataflow job will be executed that isn't contained in the submitted job.",
})

export type JobExecutionInfo = Schema.Schema.Type<typeof JobExecutionInfoSchema>

export const PubSubIODetailsSchema = Schema.Struct({
  subscription: Schema.optionalKey(
    Schema.String.annotate({ description: 'Subscription used in the connection.' }),
  ),
  topic: Schema.optionalKey(
    Schema.String.annotate({ description: 'Topic accessed in the connection.' }),
  ),
}).annotate({ description: 'Metadata for a Pub/Sub connector used by the job.' })

export type PubSubIODetails = Schema.Schema.Type<typeof PubSubIODetailsSchema>

export const SdkVersionSchema = Schema.Struct({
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

export type SdkVersion = Schema.Schema.Type<typeof SdkVersionSchema>

export const SpannerIODetailsSchema = Schema.Struct({
  databaseId: Schema.optionalKey(
    Schema.String.annotate({ description: 'DatabaseId accessed in the connection.' }),
  ),
  instanceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'InstanceId accessed in the connection.' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ProjectId accessed in the connection.' }),
  ),
}).annotate({ description: 'Metadata for a Spanner connector used by the job.' })

export type SpannerIODetails = Schema.Schema.Type<typeof SpannerIODetailsSchema>

export const JobMetadataSchema = Schema.Struct({
  bigTableDetails: Schema.optionalKey(
    Schema.Array(BigTableIODetailsSchema).annotate({
      description: 'Identification of a Cloud Bigtable source used in the Dataflow job.',
    }),
  ),
  bigqueryDetails: Schema.optionalKey(
    Schema.Array(BigQueryIODetailsSchema).annotate({
      description: 'Identification of a BigQuery source used in the Dataflow job.',
    }),
  ),
  datastoreDetails: Schema.optionalKey(
    Schema.Array(DatastoreIODetailsSchema).annotate({
      description: 'Identification of a Datastore source used in the Dataflow job.',
    }),
  ),
  fileDetails: Schema.optionalKey(
    Schema.Array(FileIODetailsSchema).annotate({
      description: 'Identification of a File source used in the Dataflow job.',
    }),
  ),
  pubsubDetails: Schema.optionalKey(
    Schema.Array(PubSubIODetailsSchema).annotate({
      description: 'Identification of a Pub/Sub source used in the Dataflow job.',
    }),
  ),
  sdkVersion: Schema.optionalKey(
    SdkVersionSchema.annotate({ description: 'The SDK version used to run the job.' }),
  ),
  spannerDetails: Schema.optionalKey(
    Schema.Array(SpannerIODetailsSchema).annotate({
      description: 'Identification of a Spanner source used in the Dataflow job.',
    }),
  ),
  userDisplayProperties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'List of display properties to help UI filter jobs.',
    }),
  ),
}).annotate({
  description:
    'Metadata available primarily for filtering jobs. Will be included in the ListJob response and Job SUMMARY view.',
})

export type JobMetadata = Schema.Schema.Type<typeof JobMetadataSchema>

export const TransformSummarySchema = Schema.Struct({
  displayData: Schema.optionalKey(
    Schema.Array(DisplayDataSchema).annotate({ description: 'Transform-specific display data.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'SDK generated id of this transform instance.' }),
  ),
  inputCollectionName: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'User names for all collection inputs to this transform.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN_KIND',
      'PAR_DO_KIND',
      'GROUP_BY_KEY_KIND',
      'FLATTEN_KIND',
      'READ_KIND',
      'WRITE_KIND',
      'CONSTANT_KIND',
      'SINGLETON_KIND',
      'SHUFFLE_KIND',
    ]).annotate({ description: 'Type of transform.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'User provided name for this transform instance.' }),
  ),
  outputCollectionName: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'User names for all collection outputs to this transform.',
    }),
  ),
}).annotate({
  description: 'Description of the type, names/ids, and input/outputs for a transform.',
})

export type TransformSummary = Schema.Schema.Type<typeof TransformSummarySchema>

export const PipelineDescriptionSchema = Schema.Struct({
  displayData: Schema.optionalKey(
    Schema.Array(DisplayDataSchema).annotate({ description: 'Pipeline level display data.' }),
  ),
  executionPipelineStage: Schema.optionalKey(
    Schema.Array(ExecutionStageSummarySchema).annotate({
      description: 'Description of each stage of execution of the pipeline.',
    }),
  ),
  originalPipelineTransform: Schema.optionalKey(
    Schema.Array(TransformSummarySchema).annotate({
      description: 'Description of each transform in the pipeline and collections between them.',
    }),
  ),
  stepNamesHash: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A hash value of the submitted pipeline portable graph step names if exists.',
    }),
  ),
}).annotate({
  description:
    'A descriptive representation of submitted pipeline as well as the executed form. This data is provided by the Dataflow service for ease of visualizing the pipeline and interpreting Dataflow provided metrics.',
})

export type PipelineDescription = Schema.Schema.Type<typeof PipelineDescriptionSchema>

export const StepSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'The kind of step in the Cloud Dataflow job.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name that identifies the step. This must be unique for each step with respect to all other steps in the Cloud Dataflow job.',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Named properties associated with the step. Each kind of predefined step has its own required set of properties. Must be provided on Create. Only retrieved with JOB_VIEW_ALL.',
    }),
  ),
}).annotate({
  description:
    "Defines a particular step within a Cloud Dataflow job. A job consists of multiple steps, each of which performs some specific operation as part of the overall job. Data is typically passed from one step to another as part of the job. **Note:** The properties of this object are not stable and might change. Here's an example of a sequence of steps which together implement a Map-Reduce job: * Read a collection of data from some source, parsing the collection's elements. * Validate the elements. * Apply a user-defined function to map each element to some value and extract an element-specific key value. * Group elements with the same key into a single element with that key, transforming a multiply-keyed collection into a uniquely-keyed collection. * Write the elements out to some data sink. Note that the Cloud Dataflow service may be used to run many different types of jobs, not just Map-Reduce.",
})

export type Step = Schema.Schema.Type<typeof StepSchema>

export const JobSchema = Schema.Struct({
  clientRequestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
    }),
  ),
  createdFromSnapshotId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If this is specified, the job's initial state is populated from the given snapshot.",
    }),
  ),
  currentState: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
    }),
  ),
  currentStateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp associated with the current state.' }),
  ),
  environment: Schema.optionalKey(
    EnvironmentSchema.annotate({ description: 'The environment for the job.' }),
  ),
  executionInfo: Schema.optionalKey(
    JobExecutionInfoSchema.annotate({ description: 'Deprecated.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
    }),
  ),
  jobMetadata: Schema.optionalKey(
    JobMetadataSchema.annotate({
      description:
        'This field is populated by the Dataflow service to support filtering jobs by the metadata values provided here. Populated for ListJobs and all GetJob views SUMMARY and higher.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains this job.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
    }),
  ),
  pipelineDescription: Schema.optionalKey(
    PipelineDescriptionSchema.annotate({
      description:
        'Preliminary field: The format of this data may change at any time. A description of the user pipeline and stages through which it is executed. Created by Cloud Dataflow service. Only retrieved with JOB_VIEW_DESCRIPTION or JOB_VIEW_ALL.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the Cloud Platform project that the job belongs to.',
    }),
  ),
  replaceJobId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If this job is an update of an existing job, this field is the job ID of the job it replaced. When sending a `CreateJobRequest`, you can update a job by specifying it here. The job named here is stopped, and its intermediate state is transferred to this job.',
    }),
  ),
  replacedByJobId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
    }),
  ),
  requestedState: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
    }),
  ),
  satisfiesPzs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
    }),
  ),
  stageStates: Schema.optionalKey(
    Schema.Array(ExecutionStageStateSchema).annotate({
      description:
        'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
    }),
  ),
  steps: Schema.optionalKey(
    Schema.Array(StepSchema).annotate({
      description:
        'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
    }),
  ),
  stepsLocation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Cloud Storage location where the steps are stored.',
    }),
  ),
  tempFiles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
    }),
  ),
  transformNameMapping: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['JOB_TYPE_UNKNOWN', 'JOB_TYPE_BATCH', 'JOB_TYPE_STREAMING']).annotate({
      description: 'The type of Cloud Dataflow job.',
    }),
  ),
}).annotate({
  description:
    'Defines a job to be run by the Cloud Dataflow service. Do not enter confidential information when you supply string values using the API.',
})

export type Job = Schema.Schema.Type<typeof JobSchema>

export const MetricStructuredNameSchema = Schema.Struct({
  context: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Zero or more labeled fields which identify the part of the job this metric is associated with, such as the name of a step or collection. For example, built-in counters associated with steps will have context['step'] = . Counters associated with PCollections in the SDK will have context['pcollection'] = .",
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Worker-defined metric name.' })),
  origin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Origin (namespace) of metric name. May be blank for user-define metrics; will be "dataflow" for metrics defined by the Dataflow service or SDK.',
    }),
  ),
}).annotate({
  description: 'Identifies a metric, by describing the source which generated the metric.',
})

export type MetricStructuredName = Schema.Schema.Type<typeof MetricStructuredNameSchema>

export const MetricUpdateSchema = Schema.Struct({
  cumulative: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if this metric is reported as the total cumulative aggregate value accumulated since the worker started working on this WorkItem. By default this is false, indicating that this metric is reported as a delta that is not associated with any WorkItem.',
    }),
  ),
  distribution: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'A struct value describing properties of a distribution of numeric values.',
    }),
  ),
  gauge: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'A struct value describing properties of a Gauge. Metrics of gauge type show the value of a metric across time, and is aggregated based on the newest value.',
    }),
  ),
  internal: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'Worker-computed aggregate value for internal use by the Dataflow service.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Metric aggregation kind. The possible metric aggregation kinds are "Sum", "Max", "Min", "Mean", "Set", "And", "Or", and "Distribution". The specified aggregation kind is case-insensitive. If omitted, this is not an aggregated value but instead a single metric sample value.',
    }),
  ),
  meanCount: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Worker-computed aggregate value for the "Mean" aggregation kind. This holds the count of the aggregated values and is used in combination with mean_sum above to obtain the actual mean aggregate value. The only possible value type is Long.',
    }),
  ),
  meanSum: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Worker-computed aggregate value for the "Mean" aggregation kind. This holds the sum of the aggregated values and is used in combination with mean_count below to obtain the actual mean aggregate value. The only possible value types are Long and Double.',
    }),
  ),
  name: Schema.optionalKey(
    MetricStructuredNameSchema.annotate({ description: 'Name of the metric.' }),
  ),
  scalar: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Worker-computed aggregate value for aggregation kinds "Sum", "Max", "Min", "And", and "Or". The possible value types are Long, Double, and Boolean.',
    }),
  ),
  set: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Worker-computed aggregate value for the "Set" aggregation kind. The only possible value type is a list of Values whose type can be Long, Double, or String, according to the metric\'s type. All Values in the list must be of the same type.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp associated with the metric value. Optional when workers are reporting work progress; it will be filled in responses from the metrics API.',
    }),
  ),
}).annotate({ description: 'Describes the state of a metric.' })

export type MetricUpdate = Schema.Schema.Type<typeof MetricUpdateSchema>

export const PointSchema = Schema.Struct({
  time: Schema.optionalKey(Schema.String.annotate({ description: 'The timestamp of the point.' })),
  value: Schema.optionalKey(Schema.Number.annotate({ description: 'The value of the point.' })),
}).annotate({ description: 'A point in the timeseries.' })

export type Point = Schema.Schema.Type<typeof PointSchema>

export const ProgressTimeseriesSchema = Schema.Struct({
  currentProgress: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The current progress of the component, in the range [0,1].',
    }),
  ),
  dataPoints: Schema.optionalKey(
    Schema.Array(PointSchema).annotate({
      description: 'History of progress for the component. Points are sorted by time.',
    }),
  ),
}).annotate({ description: 'Information about the progress of some component of job execution.' })

export type ProgressTimeseries = Schema.Schema.Type<typeof ProgressTimeseriesSchema>

export const StragglerDebuggingInfoSchema = Schema.Struct({
  hotKey: Schema.optionalKey(
    HotKeyDebuggingInfoSchema.annotate({ description: 'Hot key debugging details.' }),
  ),
}).annotate({
  description:
    'Information useful for debugging a straggler. Each type will provide specialized debugging information relevant for a particular cause. The StragglerDebuggingInfo will be 1:1 mapping to the StragglerCause enum.',
})

export type StragglerDebuggingInfo = Schema.Schema.Type<typeof StragglerDebuggingInfoSchema>

export const StragglerInfoSchema = Schema.Struct({
  causes: Schema.optionalKey(
    Schema.Record(Schema.String, StragglerDebuggingInfoSchema).annotate({
      description:
        'The straggler causes, keyed by the string representation of the StragglerCause enum and contains specialized debugging information for each straggler cause.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time when the work item attempt became a straggler.',
    }),
  ),
}).annotate({ description: 'Information useful for straggler identification and debugging.' })

export type StragglerInfo = Schema.Schema.Type<typeof StragglerInfoSchema>

export const StreamingStragglerInfoSchema = Schema.Struct({
  dataWatermarkLag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The event-time watermark lag at the time of the straggler detection.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'End time of this straggler.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Start time of this straggler.' }),
  ),
  systemWatermarkLag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The system watermark lag at the time of the straggler detection.',
    }),
  ),
  workerName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the worker where the straggler was detected.' }),
  ),
}).annotate({
  description: 'Information useful for streaming straggler identification and debugging.',
})

export type StreamingStragglerInfo = Schema.Schema.Type<typeof StreamingStragglerInfoSchema>

export const StragglerSchema = Schema.Struct({
  batchStraggler: Schema.optionalKey(
    StragglerInfoSchema.annotate({
      description: 'Batch straggler identification and debugging information.',
    }),
  ),
  streamingStraggler: Schema.optionalKey(
    StreamingStragglerInfoSchema.annotate({
      description: 'Streaming straggler identification and debugging information.',
    }),
  ),
}).annotate({ description: 'Information for a straggler.' })

export type Straggler = Schema.Schema.Type<typeof StragglerSchema>

export const StragglerSummarySchema = Schema.Struct({
  recentStragglers: Schema.optionalKey(
    Schema.Array(StragglerSchema).annotate({ description: 'The most recent stragglers.' }),
  ),
  stragglerCauseCount: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Aggregated counts of straggler causes, keyed by the string representation of the StragglerCause enum.',
    }),
  ),
  totalStragglerCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The total count of stragglers.' }),
  ),
}).annotate({ description: 'Summarized straggler identification details.' })

export type StragglerSummary = Schema.Schema.Type<typeof StragglerSummarySchema>

export const StageSummarySchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'End time of this stage. If the work item is completed, this is the actual end time of the stage. Otherwise, it is the predicted end time.',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(MetricUpdateSchema).annotate({ description: 'Metrics for this stage.' }),
  ),
  progress: Schema.optionalKey(
    ProgressTimeseriesSchema.annotate({
      description: 'Progress for this stage. Only applicable to Batch jobs.',
    }),
  ),
  stageId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of this stage' })),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Start time of this stage.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'EXECUTION_STATE_UNKNOWN',
      'EXECUTION_STATE_NOT_STARTED',
      'EXECUTION_STATE_RUNNING',
      'EXECUTION_STATE_SUCCEEDED',
      'EXECUTION_STATE_FAILED',
      'EXECUTION_STATE_CANCELLED',
    ]).annotate({ description: 'State of this stage.' }),
  ),
  stragglerSummary: Schema.optionalKey(
    StragglerSummarySchema.annotate({ description: 'Straggler summary for this stage.' }),
  ),
}).annotate({ description: 'Information about a particular execution stage of a job.' })

export type StageSummary = Schema.Schema.Type<typeof StageSummarySchema>

export const JobExecutionDetailsSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If present, this response does not contain all requested tasks. To obtain the next page of results, repeat the request with page_token set to this value.',
    }),
  ),
  stages: Schema.optionalKey(
    Schema.Array(StageSummarySchema).annotate({ description: 'The stages of the job execution.' }),
  ),
}).annotate({ description: 'Information about the execution of a job.' })

export type JobExecutionDetails = Schema.Schema.Type<typeof JobExecutionDetailsSchema>

export const JobMessageSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated.' })),
  messageImportance: Schema.optionalKey(
    Schema.Literals([
      'JOB_MESSAGE_IMPORTANCE_UNKNOWN',
      'JOB_MESSAGE_DEBUG',
      'JOB_MESSAGE_DETAILED',
      'JOB_MESSAGE_BASIC',
      'JOB_MESSAGE_WARNING',
      'JOB_MESSAGE_ERROR',
    ]).annotate({ description: 'Importance level of the message.' }),
  ),
  messageText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text of the message.' }),
  ),
  time: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp of the message.' }),
  ),
}).annotate({ description: 'A particular message pertaining to a Dataflow job.' })

export type JobMessage = Schema.Schema.Type<typeof JobMessageSchema>

export const JobMetricsSchema = Schema.Struct({
  metricTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp as of which metric values are current.' }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(MetricUpdateSchema).annotate({ description: 'All metrics for this job.' }),
  ),
}).annotate({
  description:
    'JobMetrics contains a collection of metrics describing the detailed progress of a Dataflow job. Metrics correspond to user-defined and system-defined metrics in the job. For more information, see [Dataflow job metrics] (https://cloud.google.com/dataflow/docs/guides/using-monitoring-intf). This resource captures only the most recent values of each metric; time-series data can be queried for them (under the same metric names) from Cloud Monitoring.',
})

export type JobMetrics = Schema.Schema.Type<typeof JobMetricsSchema>

export const KeyRangeDataDiskAssignmentSchema = Schema.Struct({
  dataDisk: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the data disk where data for this range is stored. This name is local to the Google Cloud Platform project and uniquely identifies the disk within that project, for example "myproject-1014-104817-4c2-harness-0-disk-1".',
    }),
  ),
  end: Schema.optionalKey(
    Schema.String.annotate({ description: 'The end (exclusive) of the key range.' }),
  ),
  start: Schema.optionalKey(
    Schema.String.annotate({ description: 'The start (inclusive) of the key range.' }),
  ),
}).annotate({
  description:
    'Data disk assignment information for a specific key-range of a sharded computation. Currently we only support UTF-8 character splits to simplify encoding into JSON.',
})

export type KeyRangeDataDiskAssignment = Schema.Schema.Type<typeof KeyRangeDataDiskAssignmentSchema>

export const LaunchFlexTemplateParameterSchema = Schema.Struct({
  containerSpec: Schema.optionalKey(
    ContainerSpecSchema.annotate({ description: 'Spec about the container image to launch.' }),
  ),
  containerSpecGcsPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cloud Storage path to a file with json serialized ContainerSpec as content.',
    }),
  ),
  environment: Schema.optionalKey(
    FlexTemplateRuntimeEnvironmentSchema.annotate({
      description: 'The runtime environment for the FlexTemplate job',
    }),
  ),
  jobName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The job name to use for the created job. For update job request, job name should be same as the existing running job.',
    }),
  ),
  launchOptions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Launch options for this flex template job. This is a common set of options across languages and templates. This should not be used to pass job parameters.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The parameters for FlexTemplate. Ex. {"num_workers":"5"}',
    }),
  ),
  transformNameMappings: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Use this to pass transform_name_mappings for streaming update jobs. Ex:{"oldTransformName":"newTransformName",...}\'',
    }),
  ),
  update: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set this to true if you are sending a request to update a running streaming job. When set, the job name should be the same as the running job.',
    }),
  ),
}).annotate({ description: 'Launch FlexTemplate Parameter.' })

export type LaunchFlexTemplateParameter = Schema.Schema.Type<
  typeof LaunchFlexTemplateParameterSchema
>

export const LaunchFlexTemplateRequestSchema = Schema.Struct({
  launchParameter: Schema.optionalKey(
    LaunchFlexTemplateParameterSchema.annotate({
      description: 'Required. Parameter to launch a job form Flex Template.',
    }),
  ),
  validateOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the request is validated but not actually executed. Defaults to false.',
    }),
  ),
}).annotate({ description: 'A request to launch a Cloud Dataflow job from a FlexTemplate.' })

export type LaunchFlexTemplateRequest = Schema.Schema.Type<typeof LaunchFlexTemplateRequestSchema>

export const LaunchFlexTemplateResponseSchema = Schema.Struct({
  job: Schema.optionalKey(
    JobSchema.annotate({
      description:
        'The job that was launched, if the request was not a dry run and the job was successfully launched.',
    }),
  ),
}).annotate({ description: 'Response to the request to launch a job from Flex Template.' })

export type LaunchFlexTemplateResponse = Schema.Schema.Type<typeof LaunchFlexTemplateResponseSchema>

export const LaunchTemplateParametersSchema = Schema.Struct({
  environment: Schema.optionalKey(
    RuntimeEnvironmentSchema.annotate({ description: 'The runtime environment for the job.' }),
  ),
  jobName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The job name to use for the created job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The runtime parameters to pass to the job.',
    }),
  ),
  transformNameMapping: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Only applicable when updating a pipeline. Map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
    }),
  ),
  update: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set, replace the existing pipeline with the name specified by jobName with this pipeline, preserving state.',
    }),
  ),
}).annotate({
  description:
    'Parameters to provide to the template being launched. Note that the [metadata in the pipeline code] (https://cloud.google.com/dataflow/docs/guides/templates/creating-templates#metadata) determines which runtime parameters are valid.',
})

export type LaunchTemplateParameters = Schema.Schema.Type<typeof LaunchTemplateParametersSchema>

export const LaunchTemplateResponseSchema = Schema.Struct({
  job: Schema.optionalKey(
    JobSchema.annotate({
      description:
        'The job that was launched, if the request was not a dry run and the job was successfully launched.',
    }),
  ),
}).annotate({ description: 'Response to the request to launch a template.' })

export type LaunchTemplateResponse = Schema.Schema.Type<typeof LaunchTemplateResponseSchema>

export const LeaseWorkItemRequestSchema = Schema.Struct({
  currentWorkerTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The current timestamp at the worker.' }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the WorkItem's job.",
    }),
  ),
  requestedLeaseDuration: Schema.optionalKey(
    Schema.String.annotate({ description: 'The initial lease period.' }),
  ),
  unifiedWorkerRequest: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({ description: 'Untranslated bag-of-bytes WorkRequest from UnifiedWorker.' }),
  ),
  workItemTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Filter for WorkItem type.' }),
  ),
  workerCapabilities: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Worker capabilities. WorkItems might be limited to workers with specific capabilities.',
    }),
  ),
  workerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies the worker leasing work -- typically the ID of the virtual machine running the worker.',
    }),
  ),
}).annotate({ description: 'Request to lease WorkItems.' })

export type LeaseWorkItemRequest = Schema.Schema.Type<typeof LeaseWorkItemRequestSchema>

export const MultiOutputInfoSchema = Schema.Struct({
  tag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the tag the user code will emit to this output by; this should correspond to the tag of some SideInputInfo.',
    }),
  ),
}).annotate({ description: 'Information about an output of a multi-output DoFn.' })

export type MultiOutputInfo = Schema.Schema.Type<typeof MultiOutputInfoSchema>

export const SideInputInfoSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'How to interpret the source element(s) as a side input value.' }),
  ),
  sources: Schema.optionalKey(
    Schema.Array(SourceSchema).annotate({
      description:
        'The source(s) to read element(s) from to get the value of this side input. If more than one source, then the elements are taken from the sources, in the specified order if order matters. At least one source is required.',
    }),
  ),
  tag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the tag the user code will access this side input by; this should correspond to the tag of some MultiOutputInfo.',
    }),
  ),
}).annotate({ description: 'Information about a side input of a DoFn or an input of a SeqDoFn.' })

export type SideInputInfo = Schema.Schema.Type<typeof SideInputInfoSchema>

export const ParDoInstructionSchema = Schema.Struct({
  input: Schema.optionalKey(InstructionInputSchema.annotate({ description: 'The input.' })),
  multiOutputInfos: Schema.optionalKey(
    Schema.Array(MultiOutputInfoSchema).annotate({
      description: 'Information about each of the outputs, if user_fn is a MultiDoFn.',
    }),
  ),
  numOutputs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The number of outputs.' }),
  ),
  sideInputs: Schema.optionalKey(
    Schema.Array(SideInputInfoSchema).annotate({ description: 'Zero or more side inputs.' }),
  ),
  userFn: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'The user function to invoke.' }),
  ),
}).annotate({
  description:
    'An instruction that does a ParDo operation. Takes one main input and zero or more side inputs, and produces zero or more outputs. Runs user code.',
})

export type ParDoInstruction = Schema.Schema.Type<typeof ParDoInstructionSchema>

export const PartialGroupByKeyInstructionSchema = Schema.Struct({
  input: Schema.optionalKey(
    InstructionInputSchema.annotate({
      description: 'Describes the input to the partial group-by-key instruction.',
    }),
  ),
  inputElementCodec: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description: 'The codec to use for interpreting an element in the input PTable.',
    }),
  ),
  originalCombineValuesInputStoreName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If this instruction includes a combining function this is the name of the intermediate store between the GBK and the CombineValues.',
    }),
  ),
  originalCombineValuesStepName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If this instruction includes a combining function, this is the name of the CombineValues instruction lifted into this instruction.',
    }),
  ),
  sideInputs: Schema.optionalKey(
    Schema.Array(SideInputInfoSchema).annotate({ description: 'Zero or more side inputs.' }),
  ),
  valueCombiningFn: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'The value combining function to invoke.' }),
  ),
}).annotate({
  description: 'An instruction that does a partial group-by-key. One input and one output.',
})

export type PartialGroupByKeyInstruction = Schema.Schema.Type<
  typeof PartialGroupByKeyInstructionSchema
>

export const ReadInstructionSchema = Schema.Struct({
  source: Schema.optionalKey(SourceSchema.annotate({ description: 'The source to read from.' })),
}).annotate({
  description: 'An instruction that reads records. Takes no inputs, produces one output.',
})

export type ReadInstruction = Schema.Schema.Type<typeof ReadInstructionSchema>

export const SinkSchema = Schema.Struct({
  codec: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'The codec to use to encode data written to the sink.' }),
  ),
  spec: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'The sink to write to, plus its parameters.' }),
  ),
}).annotate({ description: 'A sink that records can be encoded and written to.' })

export type Sink = Schema.Schema.Type<typeof SinkSchema>

export const WriteInstructionSchema = Schema.Struct({
  input: Schema.optionalKey(InstructionInputSchema.annotate({ description: 'The input.' })),
  sink: Schema.optionalKey(SinkSchema.annotate({ description: 'The sink to write to.' })),
}).annotate({
  description: 'An instruction that writes records. Takes one input, produces no outputs.',
})

export type WriteInstruction = Schema.Schema.Type<typeof WriteInstructionSchema>

export const ParallelInstructionSchema = Schema.Struct({
  flatten: Schema.optionalKey(
    FlattenInstructionSchema.annotate({
      description: 'Additional information for Flatten instructions.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided name of this operation.' }),
  ),
  originalName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'System-defined name for the operation in the original workflow graph.',
    }),
  ),
  outputs: Schema.optionalKey(
    Schema.Array(InstructionOutputSchema).annotate({
      description: 'Describes the outputs of the instruction.',
    }),
  ),
  parDo: Schema.optionalKey(
    ParDoInstructionSchema.annotate({
      description: 'Additional information for ParDo instructions.',
    }),
  ),
  partialGroupByKey: Schema.optionalKey(
    PartialGroupByKeyInstructionSchema.annotate({
      description: 'Additional information for PartialGroupByKey instructions.',
    }),
  ),
  read: Schema.optionalKey(
    ReadInstructionSchema.annotate({
      description: 'Additional information for Read instructions.',
    }),
  ),
  systemName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'System-defined name of this operation. Unique across the workflow.',
    }),
  ),
  write: Schema.optionalKey(
    WriteInstructionSchema.annotate({
      description: 'Additional information for Write instructions.',
    }),
  ),
}).annotate({ description: 'Describes a particular operation comprising a MapTask.' })

export type ParallelInstruction = Schema.Schema.Type<typeof ParallelInstructionSchema>

export const MapTaskSchema = Schema.Struct({
  counterPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Counter prefix that can be used to prefix counters. Not currently used in Dataflow.',
    }),
  ),
  instructions: Schema.optionalKey(
    Schema.Array(ParallelInstructionSchema).annotate({
      description: 'The instructions in the MapTask.',
    }),
  ),
  stageName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'System-defined name of the stage containing this MapTask. Unique across the workflow.',
    }),
  ),
  systemName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'System-defined name of this MapTask. Unique across the workflow.',
    }),
  ),
}).annotate({
  description:
    "MapTask consists of an ordered set of instructions, each of which describes one particular low-level operation for the worker to perform in order to accomplish the MapTask's WorkItem. Each instruction must appear in the list before any instructions which depends on its output.",
})

export type MapTask = Schema.Schema.Type<typeof MapTaskSchema>

export const SeqMapTaskOutputInfoSchema = Schema.Struct({
  sink: Schema.optionalKey(
    SinkSchema.annotate({ description: 'The sink to write the output value to.' }),
  ),
  tag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the TupleTag the user code will tag the output value by.',
    }),
  ),
}).annotate({ description: 'Information about an output of a SeqMapTask.' })

export type SeqMapTaskOutputInfo = Schema.Schema.Type<typeof SeqMapTaskOutputInfoSchema>

export const SeqMapTaskSchema = Schema.Struct({
  inputs: Schema.optionalKey(
    Schema.Array(SideInputInfoSchema).annotate({
      description: 'Information about each of the inputs.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user-provided name of the SeqDo operation.' }),
  ),
  outputInfos: Schema.optionalKey(
    Schema.Array(SeqMapTaskOutputInfoSchema).annotate({
      description: 'Information about each of the outputs.',
    }),
  ),
  stageName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'System-defined name of the stage containing the SeqDo operation. Unique across the workflow.',
    }),
  ),
  systemName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'System-defined name of the SeqDo operation. Unique across the workflow.',
    }),
  ),
  userFn: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'The user function to invoke.' }),
  ),
}).annotate({ description: 'Describes a particular function to invoke.' })

export type SeqMapTask = Schema.Schema.Type<typeof SeqMapTaskSchema>

export const ShellTaskSchema = Schema.Struct({
  command: Schema.optionalKey(Schema.String.annotate({ description: 'The shell command to run.' })),
  exitCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Exit code for the task.' }),
  ),
}).annotate({ description: 'A task which consists of a shell command for the worker to execute.' })

export type ShellTask = Schema.Schema.Type<typeof ShellTaskSchema>

export const SourceGetMetadataRequestSchema = Schema.Struct({
  source: Schema.optionalKey(
    SourceSchema.annotate({
      description: 'Specification of the source whose metadata should be computed.',
    }),
  ),
}).annotate({ description: 'A request to compute the SourceMetadata of a Source.' })

export type SourceGetMetadataRequest = Schema.Schema.Type<typeof SourceGetMetadataRequestSchema>

export const SourceSplitOptionsSchema = Schema.Struct({
  desiredBundleSizeBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The source should be split into a set of bundles where the estimated size of each is approximately this many bytes.',
    }),
  ),
  desiredShardSizeBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'DEPRECATED in favor of desired_bundle_size_bytes.' }),
  ),
}).annotate({
  description:
    'Hints for splitting a Source into bundles (parts for parallel processing) using SourceSplitRequest.',
})

export type SourceSplitOptions = Schema.Schema.Type<typeof SourceSplitOptionsSchema>

export const SourceSplitRequestSchema = Schema.Struct({
  options: Schema.optionalKey(
    SourceSplitOptionsSchema.annotate({ description: 'Hints for tuning the splitting process.' }),
  ),
  source: Schema.optionalKey(
    SourceSchema.annotate({ description: 'Specification of the source to be split.' }),
  ),
}).annotate({
  description:
    'Represents the operation to split a high-level Source specification into bundles (parts for parallel processing). At a high level, splitting of a source into bundles happens as follows: SourceSplitRequest is applied to the source. If it returns SOURCE_SPLIT_OUTCOME_USE_CURRENT, no further splitting happens and the source is used "as is". Otherwise, splitting is applied recursively to each produced DerivedSource. As an optimization, for any Source, if its does_not_need_splitting is true, the framework assumes that splitting this source would return SOURCE_SPLIT_OUTCOME_USE_CURRENT, and doesn\'t initiate a SourceSplitRequest. This applies both to the initial source being split and to bundles produced from it.',
})

export type SourceSplitRequest = Schema.Schema.Type<typeof SourceSplitRequestSchema>

export const SourceOperationRequestSchema = Schema.Struct({
  getMetadata: Schema.optionalKey(
    SourceGetMetadataRequestSchema.annotate({
      description: 'Information about a request to get metadata about a source.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User-provided name of the Read instruction for this source.',
    }),
  ),
  originalName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'System-defined name for the Read instruction for this source in the original workflow graph.',
    }),
  ),
  split: Schema.optionalKey(
    SourceSplitRequestSchema.annotate({
      description: 'Information about a request to split a source.',
    }),
  ),
  stageName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'System-defined name of the stage containing the source operation. Unique across the workflow.',
    }),
  ),
  systemName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'System-defined name of the Read instruction for this source. Unique across the workflow.',
    }),
  ),
}).annotate({
  description:
    'A work item that represents the different operations that can be performed on a user-defined Source specification.',
})

export type SourceOperationRequest = Schema.Schema.Type<typeof SourceOperationRequestSchema>

export const StreamingComputationRangesSchema = Schema.Struct({
  computationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the computation.' }),
  ),
  rangeAssignments: Schema.optionalKey(
    Schema.Array(KeyRangeDataDiskAssignmentSchema).annotate({
      description: 'Data disk assignments for ranges from this computation.',
    }),
  ),
}).annotate({
  description:
    'Describes full or partial data disk assignment information of the computation ranges.',
})

export type StreamingComputationRanges = Schema.Schema.Type<typeof StreamingComputationRangesSchema>

export const MountedDataDiskSchema = Schema.Struct({
  dataDisk: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the data disk. This name is local to the Google Cloud Platform project and uniquely identifies the disk within that project, for example "myproject-1014-104817-4c2-harness-0-disk-1".',
    }),
  ),
}).annotate({ description: 'Describes mounted data disk.' })

export type MountedDataDisk = Schema.Schema.Type<typeof MountedDataDiskSchema>

export const StreamingComputationTaskSchema = Schema.Struct({
  computationRanges: Schema.optionalKey(
    Schema.Array(StreamingComputationRangesSchema).annotate({
      description: 'Contains ranges of a streaming computation this task should apply to.',
    }),
  ),
  dataDisks: Schema.optionalKey(
    Schema.Array(MountedDataDiskSchema).annotate({
      description: 'Describes the set of data disks this task should apply to.',
    }),
  ),
  taskType: Schema.optionalKey(
    Schema.Literals([
      'STREAMING_COMPUTATION_TASK_UNKNOWN',
      'STREAMING_COMPUTATION_TASK_STOP',
      'STREAMING_COMPUTATION_TASK_START',
    ]).annotate({ description: 'A type of streaming computation task.' }),
  ),
}).annotate({
  description:
    'A task which describes what action should be performed for the specified streaming computation ranges.',
})

export type StreamingComputationTask = Schema.Schema.Type<typeof StreamingComputationTaskSchema>

export const StreamingComputationConfigSchema = Schema.Struct({
  computationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for this computation.' }),
  ),
  instructions: Schema.optionalKey(
    Schema.Array(ParallelInstructionSchema).annotate({
      description: 'Instructions that comprise the computation.',
    }),
  ),
  stageName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stage name of this computation.' }),
  ),
  systemName: Schema.optionalKey(
    Schema.String.annotate({ description: 'System defined name for this computation.' }),
  ),
  transformUserNameToStateFamily: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Map from user name of stateful transforms in this stage to their state family.',
    }),
  ),
}).annotate({ description: 'Configuration information for a single streaming computation.' })

export type StreamingComputationConfig = Schema.Schema.Type<typeof StreamingComputationConfigSchema>

export const StreamingConfigTaskSchema = Schema.Struct({
  commitStreamChunkSizeBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Chunk size for commit streams from the harness to windmill.',
    }),
  ),
  getDataStreamChunkSizeBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Chunk size for get data streams from the harness to windmill.',
    }),
  ),
  maxWorkItemCommitBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Maximum size for work item commit supported windmill storage layer.',
    }),
  ),
  streamingComputationConfigs: Schema.optionalKey(
    Schema.Array(StreamingComputationConfigSchema).annotate({
      description: 'Set of computation configuration information.',
    }),
  ),
  userStepToStateFamilyNameMap: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Map from user step names to state families.',
    }),
  ),
  windmillServiceEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If present, the worker must use this endpoint to communicate with Windmill Service dispatchers, otherwise the worker must continue to use whatever endpoint it had been using.',
    }),
  ),
  windmillServicePort: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If present, the worker must use this port to communicate with Windmill Service dispatchers. Only applicable when windmill_service_endpoint is specified.',
    }),
  ),
}).annotate({
  description: 'A task that carries configuration information for streaming computations.',
})

export type StreamingConfigTask = Schema.Schema.Type<typeof StreamingConfigTaskSchema>

export const StreamingApplianceSnapshotConfigSchema = Schema.Struct({
  importStateEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates which endpoint is used to import appliance state.',
    }),
  ),
  snapshotId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If set, indicates the snapshot id for the snapshot being performed.',
    }),
  ),
}).annotate({ description: 'Streaming appliance snapshot configuration.' })

export type StreamingApplianceSnapshotConfig = Schema.Schema.Type<
  typeof StreamingApplianceSnapshotConfigSchema
>

export const TopologyConfigSchema = Schema.Struct({
  computations: Schema.optionalKey(
    Schema.Array(ComputationTopologySchema).annotate({
      description: 'The computations associated with a streaming Dataflow job.',
    }),
  ),
  dataDiskAssignments: Schema.optionalKey(
    Schema.Array(DataDiskAssignmentSchema).annotate({
      description: 'The disks assigned to a streaming Dataflow job.',
    }),
  ),
  forwardingKeyBits: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The size (in bits) of keys that will be assigned to source messages.',
    }),
  ),
  persistentStateVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Version number for persistent state.',
    }),
  ),
  userStageToComputationNameMap: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Maps user stage names to stable computation names.',
    }),
  ),
}).annotate({
  description:
    'Global topology of the streaming Dataflow job, including all computations and their sharded locations.',
})

export type TopologyConfig = Schema.Schema.Type<typeof TopologyConfigSchema>

export const StreamingSetupTaskSchema = Schema.Struct({
  drain: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The user has requested drain.' }),
  ),
  receiveWorkPort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The TCP port on which the worker should listen for messages from other streaming computation workers.',
    }),
  ),
  snapshotConfig: Schema.optionalKey(
    StreamingApplianceSnapshotConfigSchema.annotate({
      description: 'Configures streaming appliance snapshot.',
    }),
  ),
  streamingComputationTopology: Schema.optionalKey(
    TopologyConfigSchema.annotate({
      description: 'The global topology of the streaming Dataflow job.',
    }),
  ),
  workerHarnessPort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The TCP port used by the worker to communicate with the Dataflow worker harness.',
    }),
  ),
}).annotate({ description: 'A task which initializes part of a streaming Dataflow job.' })

export type StreamingSetupTask = Schema.Schema.Type<typeof StreamingSetupTaskSchema>

export const WorkItemSchema = Schema.Struct({
  configuration: Schema.optionalKey(
    Schema.String.annotate({ description: 'Work item-specific configuration as an opaque blob.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Identifies this WorkItem.' })),
  initialReportIndex: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The initial index to use when reporting the status of the WorkItem.',
    }),
  ),
  jobId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifies the workflow job this WorkItem belongs to.',
    }),
  ),
  leaseExpireTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when the lease on this Work will expire.' }),
  ),
  mapTask: Schema.optionalKey(
    MapTaskSchema.annotate({ description: 'Additional information for MapTask WorkItems.' }),
  ),
  packages: Schema.optionalKey(
    Schema.Array(PackageSchema).annotate({
      description:
        'Any required packages that need to be fetched in order to execute this WorkItem.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifies the cloud project this WorkItem belongs to.',
    }),
  ),
  reportStatusInterval: Schema.optionalKey(
    Schema.String.annotate({ description: 'Recommended reporting interval.' }),
  ),
  seqMapTask: Schema.optionalKey(
    SeqMapTaskSchema.annotate({ description: 'Additional information for SeqMapTask WorkItems.' }),
  ),
  shellTask: Schema.optionalKey(
    ShellTaskSchema.annotate({ description: 'Additional information for ShellTask WorkItems.' }),
  ),
  sourceOperationTask: Schema.optionalKey(
    SourceOperationRequestSchema.annotate({
      description: 'Additional information for source operation WorkItems.',
    }),
  ),
  streamingComputationTask: Schema.optionalKey(
    StreamingComputationTaskSchema.annotate({
      description: 'Additional information for StreamingComputationTask WorkItems.',
    }),
  ),
  streamingConfigTask: Schema.optionalKey(
    StreamingConfigTaskSchema.annotate({
      description: 'Additional information for StreamingConfigTask WorkItems.',
    }),
  ),
  streamingSetupTask: Schema.optionalKey(
    StreamingSetupTaskSchema.annotate({
      description: 'Additional information for StreamingSetupTask WorkItems.',
    }),
  ),
}).annotate({
  description:
    'WorkItem represents basic information about a WorkItem to be executed in the cloud.',
})

export type WorkItem = Schema.Schema.Type<typeof WorkItemSchema>

export const LeaseWorkItemResponseSchema = Schema.Struct({
  unifiedWorkerResponse: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({ description: 'Untranslated bag-of-bytes WorkResponse for UnifiedWorker.' }),
  ),
  workItems: Schema.optionalKey(
    Schema.Array(WorkItemSchema).annotate({ description: 'A list of the leased WorkItems.' }),
  ),
}).annotate({ description: 'Response to a request to lease WorkItems.' })

export type LeaseWorkItemResponse = Schema.Schema.Type<typeof LeaseWorkItemResponseSchema>

export const ListJobMessagesResponseSchema = Schema.Struct({
  autoscalingEvents: Schema.optionalKey(
    Schema.Array(AutoscalingEventSchema).annotate({
      description: 'Autoscaling events in ascending timestamp order.',
    }),
  ),
  jobMessages: Schema.optionalKey(
    Schema.Array(JobMessageSchema).annotate({
      description: 'Messages in ascending timestamp order.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token to obtain the next page of results if there are more.',
    }),
  ),
}).annotate({ description: 'Response to a request to list job messages.' })

export type ListJobMessagesResponse = Schema.Schema.Type<typeof ListJobMessagesResponseSchema>

export const ListJobsResponseSchema = Schema.Struct({
  failedLocation: Schema.optionalKey(
    Schema.Array(FailedLocationSchema).annotate({
      description:
        'Zero or more messages describing the [regional endpoints] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that failed to respond.',
    }),
  ),
  jobs: Schema.optionalKey(
    Schema.Array(JobSchema).annotate({ description: 'A subset of the requested job information.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Set if there may be more results than fit in this response.',
    }),
  ),
}).annotate({
  description:
    "Response to a request to list Cloud Dataflow jobs in a project. This might be a partial response, depending on the page size in the ListJobsRequest. However, if the project does not have any jobs, an instance of ListJobsResponse is not returned and the requests's response body is empty {}.",
})

export type ListJobsResponse = Schema.Schema.Type<typeof ListJobsResponseSchema>

export const PubsubSnapshotMetadataSchema = Schema.Struct({
  expireTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The expire time of the Pubsub snapshot.' }),
  ),
  snapshotName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the Pubsub snapshot.' }),
  ),
  topicName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the Pubsub topic.' }),
  ),
}).annotate({ description: 'Represents a Pubsub snapshot.' })

export type PubsubSnapshotMetadata = Schema.Schema.Type<typeof PubsubSnapshotMetadataSchema>

export const SnapshotSchema = Schema.Struct({
  creationTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time this snapshot was created.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User specified description of the snapshot. Maybe empty.',
    }),
  ),
  diskSizeBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The disk byte size of the snapshot. Only available for snapshots in READY state.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID of this snapshot.' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The project this snapshot belongs to.' }),
  ),
  pubsubMetadata: Schema.optionalKey(
    Schema.Array(PubsubSnapshotMetadataSchema).annotate({
      description: 'Pub/Sub snapshot metadata.',
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cloud region where this snapshot lives in, e.g., "us-central1".',
    }),
  ),
  sourceJobId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The job this snapshot was created from.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN_SNAPSHOT_STATE',
      'PENDING',
      'RUNNING',
      'READY',
      'FAILED',
      'DELETED',
    ]).annotate({ description: 'State of the snapshot.' }),
  ),
  ttl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time after which this snapshot will be automatically deleted.',
    }),
  ),
}).annotate({ description: 'Represents a snapshot of a job.' })

export type Snapshot = Schema.Schema.Type<typeof SnapshotSchema>

export const ListSnapshotsResponseSchema = Schema.Struct({
  snapshots: Schema.optionalKey(
    Schema.Array(SnapshotSchema).annotate({ description: 'Returned snapshots.' }),
  ),
}).annotate({ description: 'List of snapshots.' })

export type ListSnapshotsResponse = Schema.Schema.Type<typeof ListSnapshotsResponseSchema>

export const MemInfoSchema = Schema.Struct({
  currentLimitBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Instantenous memory limit in bytes.' }),
  ),
  currentOoms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of Out of Memory (OOM) events recorded since the previous measurement.',
    }),
  ),
  currentRssBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Instantenous memory (RSS) size in bytes.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp of the measurement.' }),
  ),
  totalGbMs: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total memory (RSS) usage since start up in GB * ms.' }),
  ),
}).annotate({
  description: 'Information about the memory usage of a worker or a container within a worker.',
})

export type MemInfo = Schema.Schema.Type<typeof MemInfoSchema>

export const MetricShortIdSchema = Schema.Struct({
  metricIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The index of the corresponding metric in the ReportWorkItemStatusRequest. Required.',
    }),
  ),
  shortId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The service-generated short identifier for the metric.',
    }),
  ),
}).annotate({
  description:
    'The metric short id is returned to the user alongside an offset into ReportWorkItemStatusRequest',
})

export type MetricShortId = Schema.Schema.Type<typeof MetricShortIdSchema>

export const SourceSplitShardSchema = Schema.Struct({
  derivationMode: Schema.optionalKey(
    Schema.Literals([
      'SOURCE_DERIVATION_MODE_UNKNOWN',
      'SOURCE_DERIVATION_MODE_INDEPENDENT',
      'SOURCE_DERIVATION_MODE_CHILD_OF_CURRENT',
      'SOURCE_DERIVATION_MODE_SIBLING_OF_CURRENT',
    ]).annotate({ description: 'DEPRECATED' }),
  ),
  source: Schema.optionalKey(SourceSchema.annotate({ description: 'DEPRECATED' })),
}).annotate({ description: 'DEPRECATED in favor of DerivedSource.' })

export type SourceSplitShard = Schema.Schema.Type<typeof SourceSplitShardSchema>

export const SourceForkSchema = Schema.Struct({
  primary: Schema.optionalKey(SourceSplitShardSchema.annotate({ description: 'DEPRECATED' })),
  primarySource: Schema.optionalKey(DerivedSourceSchema.annotate({ description: 'DEPRECATED' })),
  residual: Schema.optionalKey(SourceSplitShardSchema.annotate({ description: 'DEPRECATED' })),
  residualSource: Schema.optionalKey(DerivedSourceSchema.annotate({ description: 'DEPRECATED' })),
}).annotate({ description: 'DEPRECATED in favor of DynamicSourceSplit.' })

export type SourceFork = Schema.Schema.Type<typeof SourceForkSchema>

export const SourceGetMetadataResponseSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    SourceMetadataSchema.annotate({ description: 'The computed metadata.' }),
  ),
}).annotate({ description: 'The result of a SourceGetMetadataOperation.' })

export type SourceGetMetadataResponse = Schema.Schema.Type<typeof SourceGetMetadataResponseSchema>

export const SourceSplitResponseSchema = Schema.Struct({
  bundles: Schema.optionalKey(
    Schema.Array(DerivedSourceSchema).annotate({
      description:
        'If outcome is SPLITTING_HAPPENED, then this is a list of bundles into which the source was split. Otherwise this field is ignored. This list can be empty, which means the source represents an empty input.',
    }),
  ),
  outcome: Schema.optionalKey(
    Schema.Literals([
      'SOURCE_SPLIT_OUTCOME_UNKNOWN',
      'SOURCE_SPLIT_OUTCOME_USE_CURRENT',
      'SOURCE_SPLIT_OUTCOME_SPLITTING_HAPPENED',
    ]).annotate({
      description:
        'Indicates whether splitting happened and produced a list of bundles. If this is USE_CURRENT_SOURCE_AS_IS, the current source should be processed "as is" without splitting. "bundles" is ignored in this case. If this is SPLITTING_HAPPENED, then "bundles" contains a list of bundles into which the source was split.',
    }),
  ),
  shards: Schema.optionalKey(
    Schema.Array(SourceSplitShardSchema).annotate({
      description: 'DEPRECATED in favor of bundles.',
    }),
  ),
}).annotate({ description: 'The response to a SourceSplitRequest.' })

export type SourceSplitResponse = Schema.Schema.Type<typeof SourceSplitResponseSchema>

export const SourceOperationResponseSchema = Schema.Struct({
  getMetadata: Schema.optionalKey(
    SourceGetMetadataResponseSchema.annotate({
      description: 'A response to a request to get metadata about a source.',
    }),
  ),
  split: Schema.optionalKey(
    SourceSplitResponseSchema.annotate({
      description: 'A response to a request to split a source.',
    }),
  ),
}).annotate({
  description:
    'The result of a SourceOperationRequest, specified in ReportWorkItemStatusRequest.source_operation when the work item is completed.',
})

export type SourceOperationResponse = Schema.Schema.Type<typeof SourceOperationResponseSchema>

export const WorkItemStatusSchema = Schema.Struct({
  completed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the WorkItem was completed (successfully or unsuccessfully).',
    }),
  ),
  counterUpdates: Schema.optionalKey(
    Schema.Array(CounterUpdateSchema).annotate({
      description: 'Worker output counters for this WorkItem.',
    }),
  ),
  dynamicSourceSplit: Schema.optionalKey(
    DynamicSourceSplitSchema.annotate({ description: 'See documentation of stop_position.' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(StatusSchema).annotate({
      description:
        'Specifies errors which occurred during processing. If errors are provided, and completed = true, then the WorkItem is considered to have failed.',
    }),
  ),
  metricUpdates: Schema.optionalKey(
    Schema.Array(MetricUpdateSchema).annotate({
      description: 'DEPRECATED in favor of counter_updates.',
    }),
  ),
  progress: Schema.optionalKey(
    ApproximateProgressSchema.annotate({
      description: 'DEPRECATED in favor of reported_progress.',
    }),
  ),
  reportIndex: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The report index. When a WorkItem is leased, the lease will contain an initial report index. When a WorkItem's status is reported to the system, the report should be sent with that report index, and the response will contain the index the worker should use for the next report. Reports received with unexpected index values will be rejected by the service. In order to preserve idempotency, the worker should not alter the contents of a report, even if the worker must submit the same report multiple times before getting back a response. The worker should not submit a subsequent report until the response for the previous report had been received from the service.",
    }),
  ),
  reportedProgress: Schema.optionalKey(
    ApproximateReportedProgressSchema.annotate({
      description: "The worker's progress through this WorkItem.",
    }),
  ),
  requestedLeaseDuration: Schema.optionalKey(
    Schema.String.annotate({ description: 'Amount of time the worker requests for its lease.' }),
  ),
  sourceFork: Schema.optionalKey(
    SourceForkSchema.annotate({ description: 'DEPRECATED in favor of dynamic_source_split.' }),
  ),
  sourceOperationResponse: Schema.optionalKey(
    SourceOperationResponseSchema.annotate({
      description:
        'If the work item represented a SourceOperationRequest, and the work is completed, contains the result of the operation.',
    }),
  ),
  stopPosition: Schema.optionalKey(
    PositionSchema.annotate({
      description:
        'A worker may split an active map task in two parts, "primary" and "residual", continuing to process the primary part and returning the residual part into the pool of available work. This event is called a "dynamic split" and is critical to the dynamic work rebalancing feature. The two obtained sub-tasks are called "parts" of the split. The parts, if concatenated, must represent the same input as would be read by the current task if the split did not happen. The exact way in which the original task is decomposed into the two parts is specified either as a position demarcating them (stop_position), or explicitly as two DerivedSources, if this task consumes a user-defined source type (dynamic_source_split). The "current" task is adjusted as a result of the split: after a task with range [A, B) sends a stop_position update at C, its range is considered to be [A, C), e.g.: * Progress should be interpreted relative to the new range, e.g. "75% completed" means "75% of [A, C) completed" * The worker should interpret proposed_stop_position relative to the new range, e.g. "split at 68%" should be interpreted as "split at 68% of [A, C)". * If the worker chooses to split again using stop_position, only stop_positions in [A, C) will be accepted. * Etc. dynamic_source_split has similar semantics: e.g., if a task with source S splits using dynamic_source_split into {P, R} (where P and R must be together equivalent to S), then subsequent progress and proposed_stop_position should be interpreted relative to P, and in a potential subsequent dynamic_source_split into {P\', R\'}, P\' and R\' must be together equivalent to P, etc.',
    }),
  ),
  totalThrottlerWaitTimeSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total time the worker spent being throttled by external systems.',
    }),
  ),
  workItemId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifies the WorkItem.' }),
  ),
}).annotate({
  description: "Conveys a worker's progress through the work described by a WorkItem.",
})

export type WorkItemStatus = Schema.Schema.Type<typeof WorkItemStatusSchema>

export const ReportWorkItemStatusRequestSchema = Schema.Struct({
  currentWorkerTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The current timestamp at the worker.' }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the WorkItem's job.",
    }),
  ),
  unifiedWorkerRequest: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description: 'Untranslated bag-of-bytes WorkProgressUpdateRequest from UnifiedWorker.',
    }),
  ),
  workItemStatuses: Schema.optionalKey(
    Schema.Array(WorkItemStatusSchema).annotate({
      description:
        'The order is unimportant, except that the order of the WorkItemServiceState messages in the ReportWorkItemStatusResponse corresponds to the order of WorkItemStatus messages here.',
    }),
  ),
  workerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the worker reporting the WorkItem status. If this does not match the ID of the worker which the Dataflow service believes currently has the lease on the WorkItem, the report will be dropped (with an error response).',
    }),
  ),
}).annotate({ description: 'Request to report the status of WorkItems.' })

export type ReportWorkItemStatusRequest = Schema.Schema.Type<
  typeof ReportWorkItemStatusRequestSchema
>

export const WorkItemServiceStateSchema = Schema.Struct({
  completeWorkStatus: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        'If set, a request to complete the work item with the given status. This will not be set to OK, unless supported by the specific kind of WorkItem. It can be used for the backend to indicate a WorkItem must terminate, e.g., for aborting work.',
    }),
  ),
  harnessData: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description: 'Other data returned by the service, specific to the particular worker harness.',
    }),
  ),
  hotKeyDetection: Schema.optionalKey(
    HotKeyDetectionSchema.annotate({
      description:
        'A hot key is a symptom of poor data distribution in which there are enough elements mapped to a single key to impact pipeline performance. When present, this field includes metadata associated with any hot key.',
    }),
  ),
  leaseExpireTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time at which the current lease will expire.' }),
  ),
  metricShortId: Schema.optionalKey(
    Schema.Array(MetricShortIdSchema).annotate({
      description:
        'The short ids that workers should use in subsequent metric updates. Workers should strive to use short ids whenever possible, but it is ok to request the short_id again if a worker lost track of it (e.g. if the worker is recovering from a crash). NOTE: it is possible that the response may have short ids for a subset of the metrics.',
    }),
  ),
  nextReportIndex: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The index value to use for the next report sent by the worker. Note: If the report call fails for whatever reason, the worker should reuse this index for subsequent report attempts.',
    }),
  ),
  reportStatusInterval: Schema.optionalKey(
    Schema.String.annotate({ description: 'New recommended reporting interval.' }),
  ),
  splitRequest: Schema.optionalKey(
    ApproximateSplitRequestSchema.annotate({
      description:
        'The progress point in the WorkItem where the Dataflow service suggests that the worker truncate the task.',
    }),
  ),
  suggestedStopPoint: Schema.optionalKey(
    ApproximateProgressSchema.annotate({ description: 'DEPRECATED in favor of split_request.' }),
  ),
  suggestedStopPosition: Schema.optionalKey(
    PositionSchema.annotate({ description: 'Obsolete, always empty.' }),
  ),
}).annotate({
  description:
    "The Dataflow service's idea of the current state of a WorkItem being processed by a worker.",
})

export type WorkItemServiceState = Schema.Schema.Type<typeof WorkItemServiceStateSchema>

export const ReportWorkItemStatusResponseSchema = Schema.Struct({
  unifiedWorkerResponse: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description: 'Untranslated bag-of-bytes WorkProgressUpdateResponse for UnifiedWorker.',
    }),
  ),
  workItemServiceStates: Schema.optionalKey(
    Schema.Array(WorkItemServiceStateSchema).annotate({
      description:
        'A set of messages indicating the service-side state for each WorkItem whose status was reported, in the same order as the WorkItemStatus messages in the ReportWorkItemStatusRequest which resulting in this response.',
    }),
  ),
}).annotate({ description: 'Response from a request to report the status of WorkItems.' })

export type ReportWorkItemStatusResponse = Schema.Schema.Type<
  typeof ReportWorkItemStatusResponseSchema
>

type ResourceUtilizationReportType = {
  containers?: { [key: string]: ResourceUtilizationReportType }
  cpuTime?: readonly Schema.Schema.Type<typeof CPUTimeSchema>[]
  memoryInfo?: readonly Schema.Schema.Type<typeof MemInfoSchema>[]
}

export const ResourceUtilizationReportSchema: Schema.Codec<ResourceUtilizationReportType, unknown> =
  Schema.Struct({
    containers: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.suspend(() => ResourceUtilizationReportSchema),
      ).annotate({ description: 'Per container information. Key: container name.' }),
    ),
    cpuTime: Schema.optionalKey(
      Schema.Array(CPUTimeSchema).annotate({ description: 'CPU utilization samples.' }),
    ),
    memoryInfo: Schema.optionalKey(
      Schema.Array(MemInfoSchema).annotate({ description: 'Memory utilization samples.' }),
    ),
  }).annotate({
    description:
      'Worker metrics exported from workers. This contains resource utilization metrics accumulated from a variety of sources. For more information, see go/df-resource-signals.',
  })

export type ResourceUtilizationReport = Schema.Schema.Type<typeof ResourceUtilizationReportSchema>

export const ResourceUtilizationReportResponseSchema = Schema.Struct({}).annotate({
  description: 'Service-side response to WorkerMessage reporting resource utilization.',
})

export type ResourceUtilizationReportResponse = Schema.Schema.Type<
  typeof ResourceUtilizationReportResponseSchema
>

export const SendDebugCaptureRequestSchema = Schema.Struct({
  componentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The internal component id for which debug information is sent.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.String.annotate({ description: 'The encoded debug information.' }),
  ),
  dataFormat: Schema.optionalKey(
    Schema.Literals(['DATA_FORMAT_UNSPECIFIED', 'RAW', 'JSON', 'ZLIB', 'BROTLI']).annotate({
      description: 'Format for the data field above (id=5).',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job specified by job_id.',
    }),
  ),
  workerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The worker id, i.e., VM hostname.' }),
  ),
}).annotate({ description: 'Request to send encoded debug information. Next ID: 8' })

export type SendDebugCaptureRequest = Schema.Schema.Type<typeof SendDebugCaptureRequestSchema>

export const SendDebugCaptureResponseSchema = Schema.Struct({}).annotate({
  description: 'Response to a send capture request. nothing',
})

export type SendDebugCaptureResponse = Schema.Schema.Type<typeof SendDebugCaptureResponseSchema>

export const WorkerHealthReportSchema = Schema.Struct({
  msg: Schema.optionalKey(
    Schema.String.annotate({ description: 'Message describing any unusual health reports.' }),
  ),
  pods: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({ description: 'Properties of the object.' }),
      ),
    ).annotate({
      description:
        'The pods running on the worker. See: http://kubernetes.io/v1.1/docs/api-reference/v1/definitions.html#_v1_pod This field is used by the worker to send the status of the indvidual containers running on each worker.',
    }),
  ),
  reportInterval: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The interval at which the worker is sending health reports. The default value of 0 should be interpreted as the field is not being explicitly set by the worker.',
    }),
  ),
  vmBrokenCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Code to describe a specific reason, if known, that a VM has reported broken state.',
    }),
  ),
  vmIsBroken: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the VM is in a permanently broken state. Broken VMs should be abandoned or deleted ASAP to avoid assigning or completing any work.',
    }),
  ),
  vmIsHealthy: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the VM is currently healthy.' }),
  ),
  vmStartupTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the VM was booted.' }),
  ),
}).annotate({
  description:
    'WorkerHealthReport contains information about the health of a worker. The VM should be identified by the labels attached to the WorkerMessage that this health ping belongs to.',
})

export type WorkerHealthReport = Schema.Schema.Type<typeof WorkerHealthReportSchema>

export const WorkerLifecycleEventSchema = Schema.Struct({
  containerStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The start time of this container. All events will report this so that events can be grouped together across container/VM restarts.',
    }),
  ),
  event: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN_EVENT',
      'OS_START',
      'CONTAINER_START',
      'NETWORK_UP',
      'STAGING_FILES_DOWNLOAD_START',
      'STAGING_FILES_DOWNLOAD_FINISH',
      'SDK_INSTALL_START',
      'SDK_INSTALL_FINISH',
    ]).annotate({ description: 'The event being reported.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Other stats that can accompany an event. E.g. { "downloaded_bytes" : "123456" }',
    }),
  ),
}).annotate({
  description:
    "A report of an event in a worker's lifecycle. The proto contains one event, because the worker is expected to asynchronously send each message immediately after the event. Due to this asynchrony, messages may arrive out of order (or missing), and it is up to the consumer to interpret. The timestamp of the event is in the enclosing WorkerMessage proto.",
})

export type WorkerLifecycleEvent = Schema.Schema.Type<typeof WorkerLifecycleEventSchema>

export const WorkerMessageCodeSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The code is a string intended for consumption by a machine that identifies the type of message being sent. Examples: 1. "HARNESS_STARTED" might be used to indicate the worker harness has started. 2. "GCS_DOWNLOAD_ERROR" might be used to indicate an error downloading a Cloud Storage file as part of the boot process of one of the worker containers. This is a string and not an enum to make it easy to add new codes without waiting for an API change.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Parameters contains specific information about the code. This is a struct to allow parameters of different types. Examples: 1. For a "HARNESS_STARTED" message parameters might provide the name of the worker and additional data like timing information. 2. For a "GCS_DOWNLOAD_ERROR" parameters might contain fields listing the Cloud Storage objects being downloaded and fields containing errors. In general complex data structures should be avoided. If a worker needs to send a specific and complicated data structure then please consider defining a new proto and adding it to the data oneof in WorkerMessageResponse. Conventions: Parameters should only be used for information that isn\'t typically passed as a label. hostname and other worker identifiers should almost always be passed as labels since they will be included on most messages.',
    }),
  ),
}).annotate({
  description:
    'A message code is used to report status and error messages to the service. The message codes are intended to be machine readable. The service will take care of translating these into user understandable messages if necessary. Example use cases: 1. Worker processes reporting successful startup. 2. Worker processes reporting specific errors (e.g. package staging failure).',
})

export type WorkerMessageCode = Schema.Schema.Type<typeof WorkerMessageCodeSchema>

export const WorkerShutdownNoticeSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for the worker shutdown. Current possible values are: "UNKNOWN": shutdown reason is unknown. "PREEMPTION": shutdown reason is preemption. Other possible reasons may be added in the future.',
    }),
  ),
}).annotate({
  description:
    'Shutdown notification from workers. This is to be sent by the shutdown script of the worker VM so that the backend knows that the VM is being shut down.',
})

export type WorkerShutdownNotice = Schema.Schema.Type<typeof WorkerShutdownNoticeSchema>

export const WorkerThreadScalingReportSchema = Schema.Struct({
  currentThreadCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Current number of active threads in a worker.',
    }),
  ),
}).annotate({
  description: 'Contains information about the thread scaling information of a worker.',
})

export type WorkerThreadScalingReport = Schema.Schema.Type<typeof WorkerThreadScalingReportSchema>

export const WorkerMessageSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Labels are used to group WorkerMessages. For example, a worker_message about a particular container might have the labels: { "JOB_ID": "2015-04-22", "WORKER_ID": "wordcount-vm-2015…" "CONTAINER_TYPE": "worker", "CONTAINER_ID": "ac1234def"} Label tags typically correspond to Label enum values. However, for ease of development other strings can be used as tags. LABEL_UNSPECIFIED should not be used here.',
    }),
  ),
  time: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp of the worker_message.' }),
  ),
  workerHealthReport: Schema.optionalKey(
    WorkerHealthReportSchema.annotate({ description: 'The health of a worker.' }),
  ),
  workerLifecycleEvent: Schema.optionalKey(
    WorkerLifecycleEventSchema.annotate({ description: 'Record of worker lifecycle events.' }),
  ),
  workerMessageCode: Schema.optionalKey(
    WorkerMessageCodeSchema.annotate({ description: 'A worker message code.' }),
  ),
  workerMetrics: Schema.optionalKey(
    ResourceUtilizationReportSchema.annotate({
      description: 'Resource metrics reported by workers.',
    }),
  ),
  workerShutdownNotice: Schema.optionalKey(
    WorkerShutdownNoticeSchema.annotate({ description: 'Shutdown notice by workers.' }),
  ),
  workerThreadScalingReport: Schema.optionalKey(
    WorkerThreadScalingReportSchema.annotate({
      description: 'Thread scaling information reported by workers.',
    }),
  ),
}).annotate({ description: 'WorkerMessage provides information to the backend about a worker.' })

export type WorkerMessage = Schema.Schema.Type<typeof WorkerMessageSchema>

export const SendWorkerMessagesRequestSchema = Schema.Struct({
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job.',
    }),
  ),
  workerMessages: Schema.optionalKey(
    Schema.Array(WorkerMessageSchema).annotate({ description: 'The WorkerMessages to send.' }),
  ),
}).annotate({ description: 'A request for sending worker messages to the service.' })

export type SendWorkerMessagesRequest = Schema.Schema.Type<typeof SendWorkerMessagesRequestSchema>

export const WorkerHealthReportResponseSchema = Schema.Struct({
  reportInterval: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A positive value indicates the worker should change its reporting interval to the specified value. The default value of zero means no change in report rate is requested by the server.',
    }),
  ),
}).annotate({
  description:
    'WorkerHealthReportResponse contains information returned to the worker in response to a health ping.',
})

export type WorkerHealthReportResponse = Schema.Schema.Type<typeof WorkerHealthReportResponseSchema>

export const WorkerShutdownNoticeResponseSchema = Schema.Struct({}).annotate({
  description: 'Service-side response to WorkerMessage issuing shutdown notice.',
})

export type WorkerShutdownNoticeResponse = Schema.Schema.Type<
  typeof WorkerShutdownNoticeResponseSchema
>

export const WorkerThreadScalingReportResponseSchema = Schema.Struct({
  recommendedThreadCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Recommended number of threads for a worker.',
    }),
  ),
}).annotate({
  description: 'Contains the thread scaling recommendation for a worker from the backend.',
})

export type WorkerThreadScalingReportResponse = Schema.Schema.Type<
  typeof WorkerThreadScalingReportResponseSchema
>

export const WorkerMessageResponseSchema = Schema.Struct({
  workerHealthReportResponse: Schema.optionalKey(
    WorkerHealthReportResponseSchema.annotate({
      description: "The service's response to a worker's health report.",
    }),
  ),
  workerMetricsResponse: Schema.optionalKey(
    ResourceUtilizationReportResponseSchema.annotate({
      description: "Service's response to reporting worker metrics (currently empty).",
    }),
  ),
  workerShutdownNoticeResponse: Schema.optionalKey(
    WorkerShutdownNoticeResponseSchema.annotate({
      description: "Service's response to shutdown notice (currently empty).",
    }),
  ),
  workerThreadScalingReportResponse: Schema.optionalKey(
    WorkerThreadScalingReportResponseSchema.annotate({
      description: "Service's thread scaling recommendation for workers.",
    }),
  ),
}).annotate({
  description: 'A worker_message response allows the server to pass information to the sender.',
})

export type WorkerMessageResponse = Schema.Schema.Type<typeof WorkerMessageResponseSchema>

export const SendWorkerMessagesResponseSchema = Schema.Struct({
  workerMessageResponses: Schema.optionalKey(
    Schema.Array(WorkerMessageResponseSchema).annotate({
      description: 'The servers response to the worker messages.',
    }),
  ),
}).annotate({ description: 'The response to the worker messages.' })

export type SendWorkerMessagesResponse = Schema.Schema.Type<typeof SendWorkerMessagesResponseSchema>

export const SnapshotJobRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User specified description of the snapshot. Maybe empty.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({ description: 'The location that contains this job.' }),
  ),
  snapshotSources: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, perform snapshots for sources which support this.',
    }),
  ),
  ttl: Schema.optionalKey(Schema.String.annotate({ description: 'TTL for the snapshot.' })),
}).annotate({ description: 'Request to create a snapshot of a job.' })

export type SnapshotJobRequest = Schema.Schema.Type<typeof SnapshotJobRequestSchema>

export const WorkItemDetailsSchema = Schema.Struct({
  attemptId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Attempt ID of this work item' }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'End time of this work item attempt. If the work item is completed, this is the actual end time of the work item. Otherwise, it is the predicted end time.',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(MetricUpdateSchema).annotate({ description: 'Metrics for this work item.' }),
  ),
  progress: Schema.optionalKey(
    ProgressTimeseriesSchema.annotate({ description: 'Progress of this work item.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Start time of this work item attempt.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'EXECUTION_STATE_UNKNOWN',
      'EXECUTION_STATE_NOT_STARTED',
      'EXECUTION_STATE_RUNNING',
      'EXECUTION_STATE_SUCCEEDED',
      'EXECUTION_STATE_FAILED',
      'EXECUTION_STATE_CANCELLED',
    ]).annotate({ description: 'State of this work item.' }),
  ),
  stragglerInfo: Schema.optionalKey(
    StragglerInfoSchema.annotate({
      description: 'Information about straggler detections for this work item.',
    }),
  ),
  taskId: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this work item.' })),
}).annotate({ description: 'Information about an individual work item execution.' })

export type WorkItemDetails = Schema.Schema.Type<typeof WorkItemDetailsSchema>

export const WorkerDetailsSchema = Schema.Struct({
  workItems: Schema.optionalKey(
    Schema.Array(WorkItemDetailsSchema).annotate({
      description: 'Work items processed by this worker, sorted by time.',
    }),
  ),
  workerName: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this worker' })),
}).annotate({ description: 'Information about a worker' })

export type WorkerDetails = Schema.Schema.Type<typeof WorkerDetailsSchema>

export const StageExecutionDetailsSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If present, this response does not contain all requested tasks. To obtain the next page of results, repeat the request with page_token set to this value.',
    }),
  ),
  workers: Schema.optionalKey(
    Schema.Array(WorkerDetailsSchema).annotate({
      description: 'Workers that have done work on the stage.',
    }),
  ),
}).annotate({ description: 'Information about the workers and work items within a stage.' })

export type StageExecutionDetails = Schema.Schema.Type<typeof StageExecutionDetailsSchema>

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(SendWorkerMessagesRequestSchema),
  response: Schema.toStandardSchemaV1(SendWorkerMessagesResponseSchema),
})

export const getV1b3ProjectsProjectIdJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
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
      filter: Schema.optionalKey(Schema.Literals(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE'])),
      location: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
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
      view: Schema.optionalKey(
        Schema.Literals([
          'JOB_VIEW_UNKNOWN',
          'JOB_VIEW_SUMMARY',
          'JOB_VIEW_ALL',
          'JOB_VIEW_DESCRIPTION',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListJobsResponseSchema),
})

export const postV1b3ProjectsProjectIdJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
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
      location: Schema.optionalKey(Schema.String),
      replaceJobId: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(
        Schema.Literals([
          'JOB_VIEW_UNKNOWN',
          'JOB_VIEW_SUMMARY',
          'JOB_VIEW_ALL',
          'JOB_VIEW_DESCRIPTION',
        ]),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(JobSchema),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const getV1b3ProjectsProjectIdJobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, jobId: Schema.String }),
  ),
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
      location: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(
        Schema.Literals([
          'JOB_VIEW_UNKNOWN',
          'JOB_VIEW_SUMMARY',
          'JOB_VIEW_ALL',
          'JOB_VIEW_DESCRIPTION',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const putV1b3ProjectsProjectIdJobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, jobId: Schema.String }),
  ),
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
      location: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(JobSchema),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const postV1b3ProjectsProjectIdJobsJobIdDebugGetConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, jobId: Schema.String }),
  ),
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
  json: Schema.toStandardSchemaV1(GetDebugConfigRequestSchema),
  response: Schema.toStandardSchemaV1(GetDebugConfigResponseSchema),
})

export const postV1b3ProjectsProjectIdJobsJobIdDebugSendCaptureHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, jobId: Schema.String }),
  ),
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
  json: Schema.toStandardSchemaV1(SendDebugCaptureRequestSchema),
  response: Schema.toStandardSchemaV1(SendDebugCaptureResponseSchema),
})

export const getV1b3ProjectsProjectIdJobsJobIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, jobId: Schema.String }),
  ),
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
      endTime: Schema.optionalKey(Schema.String),
      location: Schema.optionalKey(Schema.String),
      minimumImportance: Schema.optionalKey(
        Schema.Literals([
          'JOB_MESSAGE_IMPORTANCE_UNKNOWN',
          'JOB_MESSAGE_DEBUG',
          'JOB_MESSAGE_DETAILED',
          'JOB_MESSAGE_BASIC',
          'JOB_MESSAGE_WARNING',
          'JOB_MESSAGE_ERROR',
        ]),
      ),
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
      startTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListJobMessagesResponseSchema),
})

export const getV1b3ProjectsProjectIdJobsJobIdMetricsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, jobId: Schema.String }),
  ),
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
      location: Schema.optionalKey(Schema.String),
      startTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobMetricsSchema),
})

export const postV1b3ProjectsProjectIdJobsJobIdWorkItemsLeaseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, jobId: Schema.String }),
  ),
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
  json: Schema.toStandardSchemaV1(LeaseWorkItemRequestSchema),
  response: Schema.toStandardSchemaV1(LeaseWorkItemResponseSchema),
})

export const postV1b3ProjectsProjectIdJobsJobIdWorkItemsReportStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, jobId: Schema.String }),
  ),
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
  json: Schema.toStandardSchemaV1(ReportWorkItemStatusRequestSchema),
  response: Schema.toStandardSchemaV1(ReportWorkItemStatusResponseSchema),
})

export const postV1b3ProjectsProjectIdJobsJobIdSnapshotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, jobId: Schema.String }),
  ),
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
  json: Schema.toStandardSchemaV1(SnapshotJobRequestSchema),
  response: Schema.toStandardSchemaV1(SnapshotSchema),
})

export const getV1b3ProjectsProjectIdJobsAggregatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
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
      filter: Schema.optionalKey(Schema.Literals(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE'])),
      location: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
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
      view: Schema.optionalKey(
        Schema.Literals([
          'JOB_VIEW_UNKNOWN',
          'JOB_VIEW_SUMMARY',
          'JOB_VIEW_ALL',
          'JOB_VIEW_DESCRIPTION',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListJobsResponseSchema),
})

export const postV1b3ProjectsProjectIdLocationsLocationWorkerMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, location: Schema.String }),
  ),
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
  json: Schema.toStandardSchemaV1(SendWorkerMessagesRequestSchema),
  response: Schema.toStandardSchemaV1(SendWorkerMessagesResponseSchema),
})

export const postV1b3ProjectsProjectIdLocationsLocationFlexTemplatesLaunchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, location: Schema.String }),
  ),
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
  json: Schema.toStandardSchemaV1(LaunchFlexTemplateRequestSchema),
  response: Schema.toStandardSchemaV1(LaunchFlexTemplateResponseSchema),
})

export const getV1b3ProjectsProjectIdLocationsLocationJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, location: Schema.String }),
  ),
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
      filter: Schema.optionalKey(Schema.Literals(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE'])),
      name: Schema.optionalKey(Schema.String),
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
      view: Schema.optionalKey(
        Schema.Literals([
          'JOB_VIEW_UNKNOWN',
          'JOB_VIEW_SUMMARY',
          'JOB_VIEW_ALL',
          'JOB_VIEW_DESCRIPTION',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListJobsResponseSchema),
})

export const postV1b3ProjectsProjectIdLocationsLocationJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, location: Schema.String }),
  ),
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
      replaceJobId: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(
        Schema.Literals([
          'JOB_VIEW_UNKNOWN',
          'JOB_VIEW_SUMMARY',
          'JOB_VIEW_ALL',
          'JOB_VIEW_DESCRIPTION',
        ]),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(JobSchema),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, location: Schema.String, jobId: Schema.String }),
  ),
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
      view: Schema.optionalKey(
        Schema.Literals([
          'JOB_VIEW_UNKNOWN',
          'JOB_VIEW_SUMMARY',
          'JOB_VIEW_ALL',
          'JOB_VIEW_DESCRIPTION',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const putV1b3ProjectsProjectIdLocationsLocationJobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, location: Schema.String, jobId: Schema.String }),
  ),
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
  json: Schema.toStandardSchemaV1(JobSchema),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugGetConfigHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, location: Schema.String, jobId: Schema.String }),
    ),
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
    json: Schema.toStandardSchemaV1(GetDebugConfigRequestSchema),
    response: Schema.toStandardSchemaV1(GetDebugConfigResponseSchema),
  })

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugSendCaptureHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, location: Schema.String, jobId: Schema.String }),
    ),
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
    json: Schema.toStandardSchemaV1(SendDebugCaptureRequestSchema),
    response: Schema.toStandardSchemaV1(SendDebugCaptureResponseSchema),
  })

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetailsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, location: Schema.String, jobId: Schema.String }),
    ),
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
    response: Schema.toStandardSchemaV1(JobExecutionDetailsSchema),
  })

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, location: Schema.String, jobId: Schema.String }),
  ),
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
      endTime: Schema.optionalKey(Schema.String),
      minimumImportance: Schema.optionalKey(
        Schema.Literals([
          'JOB_MESSAGE_IMPORTANCE_UNKNOWN',
          'JOB_MESSAGE_DEBUG',
          'JOB_MESSAGE_DETAILED',
          'JOB_MESSAGE_BASIC',
          'JOB_MESSAGE_WARNING',
          'JOB_MESSAGE_ERROR',
        ]),
      ),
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
      startTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListJobMessagesResponseSchema),
})

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetricsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, location: Schema.String, jobId: Schema.String }),
  ),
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
      startTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobMetricsSchema),
})

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, location: Schema.String, jobId: Schema.String }),
  ),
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
  response: Schema.toStandardSchemaV1(ListSnapshotsResponseSchema),
})

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetailsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        location: Schema.String,
        jobId: Schema.String,
        stageId: Schema.String,
      }),
    ),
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
        endTime: Schema.optionalKey(Schema.String),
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
        startTime: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(StageExecutionDetailsSchema),
  })

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsLeaseHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, location: Schema.String, jobId: Schema.String }),
    ),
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
    json: Schema.toStandardSchemaV1(LeaseWorkItemRequestSchema),
    response: Schema.toStandardSchemaV1(LeaseWorkItemResponseSchema),
  })

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsReportStatusHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, location: Schema.String, jobId: Schema.String }),
    ),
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
    json: Schema.toStandardSchemaV1(ReportWorkItemStatusRequestSchema),
    response: Schema.toStandardSchemaV1(ReportWorkItemStatusResponseSchema),
  })

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, location: Schema.String, jobId: Schema.String }),
  ),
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
  json: Schema.toStandardSchemaV1(SnapshotJobRequestSchema),
  response: Schema.toStandardSchemaV1(SnapshotSchema),
})

export const getV1b3ProjectsProjectIdLocationsLocationSnapshotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, location: Schema.String }),
  ),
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
      jobId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSnapshotsResponseSchema),
})

export const getV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, location: Schema.String, snapshotId: Schema.String }),
  ),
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
  response: Schema.toStandardSchemaV1(SnapshotSchema),
})

export const deleteV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        location: Schema.String,
        snapshotId: Schema.String,
      }),
    ),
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
    response: Schema.toStandardSchemaV1(DeleteSnapshotResponseSchema),
  },
)

export const postV1b3ProjectsProjectIdLocationsLocationTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, location: Schema.String }),
  ),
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
  json: Schema.toStandardSchemaV1(CreateJobFromTemplateRequestSchema),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const getV1b3ProjectsProjectIdLocationsLocationTemplatesGetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, location: Schema.String }),
  ),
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
      gcsPath: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literal('METADATA_ONLY')),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetTemplateResponseSchema),
})

export const postV1b3ProjectsProjectIdLocationsLocationTemplatesLaunchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, location: Schema.String }),
  ),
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
      'dynamicTemplate.gcsPath': Schema.optionalKey(Schema.String),
      'dynamicTemplate.stagingLocation': Schema.optionalKey(Schema.String),
      gcsPath: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(LaunchTemplateParametersSchema),
  response: Schema.toStandardSchemaV1(LaunchTemplateResponseSchema),
})

export const getV1b3ProjectsProjectIdSnapshotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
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
      jobId: Schema.optionalKey(Schema.String),
      location: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSnapshotsResponseSchema),
})

export const deleteV1b3ProjectsProjectIdSnapshotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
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
      location: Schema.optionalKey(Schema.String),
      snapshotId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteSnapshotResponseSchema),
})

export const getV1b3ProjectsProjectIdSnapshotsSnapshotIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, snapshotId: Schema.String }),
  ),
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
      location: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SnapshotSchema),
})

export const postV1b3ProjectsProjectIdTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(CreateJobFromTemplateRequestSchema),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const getV1b3ProjectsProjectIdTemplatesGetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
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
      gcsPath: Schema.optionalKey(Schema.String),
      location: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literal('METADATA_ONLY')),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetTemplateResponseSchema),
})

export const postV1b3ProjectsProjectIdTemplatesLaunchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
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
      'dynamicTemplate.gcsPath': Schema.optionalKey(Schema.String),
      'dynamicTemplate.stagingLocation': Schema.optionalKey(Schema.String),
      gcsPath: Schema.optionalKey(Schema.String),
      location: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(LaunchTemplateParametersSchema),
  response: Schema.toStandardSchemaV1(LaunchTemplateResponseSchema),
})
