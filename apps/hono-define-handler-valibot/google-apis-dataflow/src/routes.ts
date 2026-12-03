import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

type PositionType = {
  byteOffset?: string | undefined
  concatPosition?: v.InferOutput<typeof ConcatPositionSchema> | undefined
  end?: boolean | undefined
  key?: string | undefined
  recordIndex?: string | undefined
  shufflePosition?: string | undefined
}

export const PositionSchema: v.GenericSchema<PositionType> = v.pipe(
  v.partial(
    v.object({
      byteOffset: v.pipe(v.string(), v.description('Position is a byte offset.')),
      concatPosition: v.pipe(
        v.lazy(() => ConcatPositionSchema),
        v.description('CloudPosition is a concat position.'),
      ),
      end: v.pipe(
        v.boolean(),
        v.description(
          'Position is past all other positions. Also useful for the end position of an unbounded range.',
        ),
      ),
      key: v.pipe(
        v.string(),
        v.description('Position is a string key, ordered lexicographically.'),
      ),
      recordIndex: v.pipe(v.string(), v.description('Position is a record index.')),
      shufflePosition: v.pipe(
        v.string(),
        v.description(
          'CloudPosition is a base64 encoded BatchShufflePosition (with FIXED sharding).',
        ),
      ),
    }),
  ),
  v.description(
    'Position defines a position within a collection of data. The value can be either the end position, a key (used with ordered collections), a byte offset, or a record index.',
  ),
)

export type Position = v.InferOutput<typeof PositionSchema>

type ConcatPositionType = {
  index?: number | undefined
  position?: v.InferOutput<typeof PositionSchema> | undefined
}

export const ConcatPositionSchema: v.GenericSchema<ConcatPositionType> = v.pipe(
  v.partial(
    v.object({
      index: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the inner source.'),
      ),
      position: v.pipe(
        v.lazy(() => PositionSchema),
        v.description('Position within the inner source.'),
      ),
    }),
  ),
  v.description(
    'A position that encapsulates an inner position and an index for the inner position. A ConcatPosition can be used by a reader of a source that encapsulates a set of other sources.',
  ),
)

export type ConcatPosition = v.InferOutput<typeof ConcatPositionSchema>

export const ApproximateProgressSchema = v.pipe(
  v.partial(
    v.object({
      percentComplete: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Obsolete.'),
      ),
      position: v.pipe(PositionSchema, v.description('Obsolete.')),
      remainingTime: v.pipe(v.string(), v.description('Obsolete.')),
    }),
  ),
  v.description('Obsolete in favor of ApproximateReportedProgress and ApproximateSplitRequest.'),
)

export type ApproximateProgress = v.InferOutput<typeof ApproximateProgressSchema>

export const ReportedParallelismSchema = v.pipe(
  v.partial(
    v.object({
      isInfinite: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether the parallelism is infinite. If true, "value" is ignored. Infinite parallelism means the service will assume that the work item can always be split into more non-empty work items by dynamic splitting. This is a work-around for lack of support for infinity by the current JSON-based Java RPC stack.',
        ),
      ),
      value: v.pipe(
        v.number(),
        v.description('Specifies the level of parallelism in case it is finite.'),
      ),
    }),
  ),
  v.description(
    "Represents the level of parallelism in a WorkItem's input, reported by the worker.",
  ),
)

export type ReportedParallelism = v.InferOutput<typeof ReportedParallelismSchema>

export const ApproximateReportedProgressSchema = v.pipe(
  v.partial(
    v.object({
      consumedParallelism: v.pipe(
        ReportedParallelismSchema,
        v.description(
          'Total amount of parallelism in the portion of input of this task that has already been consumed and is no longer active. In the first two examples above (see remaining_parallelism), the value should be 29 or 2 respectively. The sum of remaining_parallelism and consumed_parallelism should equal the total amount of parallelism in this work item. If specified, must be finite.',
        ),
      ),
      fractionConsumed: v.pipe(
        v.number(),
        v.description(
          'Completion as fraction of the input consumed, from 0.0 (beginning, nothing consumed), to 1.0 (end of the input, entire input consumed).',
        ),
      ),
      position: v.pipe(
        PositionSchema,
        v.description('A Position within the work to represent a progress.'),
      ),
      remainingParallelism: v.pipe(
        ReportedParallelismSchema,
        v.description(
          'Total amount of parallelism in the input of this task that remains, (i.e. can be delegated to this task and any new tasks via dynamic splitting). Always at least 1 for non-finished work items and 0 for finished. "Amount of parallelism" refers to how many non-empty parts of the input can be read in parallel. This does not necessarily equal number of records. An input that can be read in parallel down to the individual records is called "perfectly splittable". An example of non-perfectly parallelizable input is a block-compressed file format where a block of records has to be read as a whole, but different blocks can be read in parallel. Examples: * If we are processing record #30 (starting at 1) out of 50 in a perfectly splittable 50-record input, this value should be 21 (20 remaining + 1 current). * If we are reading through block 3 in a block-compressed file consisting of 5 blocks, this value should be 3 (since blocks 4 and 5 can be processed in parallel by new tasks via dynamic splitting and the current task remains processing block 3). * If we are reading through the last block in a block-compressed file, or reading or processing the last record in a perfectly splittable input, this value should be 1, because apart from the current task, no additional remainder can be split off.',
        ),
      ),
    }),
  ),
  v.description('A progress measurement of a WorkItem by a worker.'),
)

export type ApproximateReportedProgress = v.InferOutput<typeof ApproximateReportedProgressSchema>

export const ApproximateSplitRequestSchema = v.pipe(
  v.partial(
    v.object({
      fractionConsumed: v.pipe(
        v.number(),
        v.description(
          'A fraction at which to split the work item, from 0.0 (beginning of the input) to 1.0 (end of the input).',
        ),
      ),
      fractionOfRemainder: v.pipe(
        v.number(),
        v.description(
          'The fraction of the remainder of work to split the work item at, from 0.0 (split at the current position) to 1.0 (end of the input).',
        ),
      ),
      position: v.pipe(
        PositionSchema,
        v.description('A Position at which to split the work item.'),
      ),
    }),
  ),
  v.description('A suggestion by the service to the worker to dynamically split the WorkItem.'),
)

export type ApproximateSplitRequest = v.InferOutput<typeof ApproximateSplitRequestSchema>

export const ParameterSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('Key or name for this parameter.')),
      value: v.pipe(v.any(), v.description('Value for this parameter.')),
    }),
  ),
  v.description('Structured data associated with this message.'),
)

export type Parameter = v.InferOutput<typeof ParameterSchema>

export const StructuredMessageSchema = v.pipe(
  v.partial(
    v.object({
      messageKey: v.pipe(
        v.string(),
        v.description(
          'Identifier for this message type. Used by external systems to internationalize or personalize message.',
        ),
      ),
      messageText: v.pipe(v.string(), v.description('Human-readable version of message.')),
      parameters: v.pipe(
        v.array(ParameterSchema),
        v.description('The structured data associated with this message.'),
      ),
    }),
  ),
  v.description(
    'A rich message format, including a human readable string, a key for identifying the message, and structured data associated with the message for programmatic consumption.',
  ),
)

export type StructuredMessage = v.InferOutput<typeof StructuredMessageSchema>

export const AutoscalingEventSchema = v.pipe(
  v.partial(
    v.object({
      currentNumWorkers: v.pipe(
        v.string(),
        v.description('The current number of workers the job has.'),
      ),
      description: v.pipe(
        StructuredMessageSchema,
        v.description(
          'A message describing why the system decided to adjust the current number of workers, why it failed, or why the system decided to not make any changes to the number of workers.',
        ),
      ),
      eventType: v.pipe(
        v.picklist([
          'TYPE_UNKNOWN',
          'TARGET_NUM_WORKERS_CHANGED',
          'CURRENT_NUM_WORKERS_CHANGED',
          'ACTUATION_FAILURE',
          'NO_CHANGE',
        ]),
        v.description('The type of autoscaling event to report.'),
      ),
      targetNumWorkers: v.pipe(
        v.string(),
        v.description('The target number of workers the worker pool wants to resize to use.'),
      ),
      time: v.pipe(
        v.string(),
        v.description(
          'The time this event was emitted to indicate a new target or current num_workers value.',
        ),
      ),
      workerPool: v.pipe(
        v.string(),
        v.description('A short and friendly name for the worker pool this event refers to.'),
      ),
    }),
  ),
  v.description(
    'A structured message reporting an autoscaling decision made by the Dataflow service.',
  ),
)

export type AutoscalingEvent = v.InferOutput<typeof AutoscalingEventSchema>

export const AutoscalingSettingsSchema = v.pipe(
  v.partial(
    v.object({
      algorithm: v.pipe(
        v.picklist([
          'AUTOSCALING_ALGORITHM_UNKNOWN',
          'AUTOSCALING_ALGORITHM_NONE',
          'AUTOSCALING_ALGORITHM_BASIC',
        ]),
        v.description('The algorithm to use for autoscaling.'),
      ),
      maxNumWorkers: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of workers to cap scaling at.'),
      ),
    }),
  ),
  v.description('Settings for WorkerPool autoscaling.'),
)

export type AutoscalingSettings = v.InferOutput<typeof AutoscalingSettingsSchema>

export const BigQueryIODetailsSchema = v.pipe(
  v.partial(
    v.object({
      dataset: v.pipe(v.string(), v.description('Dataset accessed in the connection.')),
      projectId: v.pipe(v.string(), v.description('Project accessed in the connection.')),
      query: v.pipe(v.string(), v.description('Query used to access data in the connection.')),
      table: v.pipe(v.string(), v.description('Table accessed in the connection.')),
    }),
  ),
  v.description('Metadata for a BigQuery connector used by the job.'),
)

export type BigQueryIODetails = v.InferOutput<typeof BigQueryIODetailsSchema>

export const BigTableIODetailsSchema = v.pipe(
  v.partial(
    v.object({
      instanceId: v.pipe(v.string(), v.description('InstanceId accessed in the connection.')),
      projectId: v.pipe(v.string(), v.description('ProjectId accessed in the connection.')),
      tableId: v.pipe(v.string(), v.description('TableId accessed in the connection.')),
    }),
  ),
  v.description('Metadata for a Cloud Bigtable connector used by the job.'),
)

export type BigTableIODetails = v.InferOutput<typeof BigTableIODetailsSchema>

export const CPUTimeSchema = v.pipe(
  v.partial(
    v.object({
      rate: v.pipe(
        v.number(),
        v.description(
          'Average CPU utilization rate (% non-idle cpu / second) since previous sample.',
        ),
      ),
      timestamp: v.pipe(v.string(), v.description('Timestamp of the measurement.')),
      totalMs: v.pipe(
        v.string(),
        v.description(
          'Total active CPU time across all cores (ie., non-idle) in milliseconds since start-up.',
        ),
      ),
    }),
  ),
  v.description('Modeled after information exposed by /proc/stat.'),
)

export type CPUTime = v.InferOutput<typeof CPUTimeSchema>

export const ComponentSourceSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Dataflow service generated name for this source.')),
      originalTransformOrCollection: v.pipe(
        v.string(),
        v.description(
          'User name for the original user transform or collection with which this source is most closely associated.',
        ),
      ),
      userName: v.pipe(
        v.string(),
        v.description('Human-readable name for this transform; may be user or system generated.'),
      ),
    }),
  ),
  v.description('Description of an interstitial value between transforms in an execution stage.'),
)

export type ComponentSource = v.InferOutput<typeof ComponentSourceSchema>

export const ComponentTransformSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Dataflow service generated name for this source.')),
      originalTransform: v.pipe(
        v.string(),
        v.description(
          'User name for the original user transform with which this transform is most closely associated.',
        ),
      ),
      userName: v.pipe(
        v.string(),
        v.description('Human-readable name for this transform; may be user or system generated.'),
      ),
    }),
  ),
  v.description('Description of a transform executed as part of an execution stage.'),
)

export type ComponentTransform = v.InferOutput<typeof ComponentTransformSchema>

export const CustomSourceLocationSchema = v.pipe(
  v.partial(
    v.object({ stateful: v.pipe(v.boolean(), v.description('Whether this source is stateful.')) }),
  ),
  v.description('Identifies the location of a custom souce.'),
)

export type CustomSourceLocation = v.InferOutput<typeof CustomSourceLocationSchema>

export const PubsubLocationSchema = v.pipe(
  v.partial(
    v.object({
      dropLateData: v.pipe(
        v.boolean(),
        v.description('Indicates whether the pipeline allows late-arriving data.'),
      ),
      idLabel: v.pipe(
        v.string(),
        v.description(
          'If set, contains a pubsub label from which to extract record ids. If left empty, record deduplication will be strictly best effort.',
        ),
      ),
      subscription: v.pipe(
        v.string(),
        v.description(
          'A pubsub subscription, in the form of "pubsub.googleapis.com/subscriptions//"',
        ),
      ),
      timestampLabel: v.pipe(
        v.string(),
        v.description(
          'If set, contains a pubsub label from which to extract record timestamps. If left empty, record timestamps will be generated upon arrival.',
        ),
      ),
      topic: v.pipe(
        v.string(),
        v.description('A pubsub topic, in the form of "pubsub.googleapis.com/topics//"'),
      ),
      trackingSubscription: v.pipe(
        v.string(),
        v.description(
          'If set, specifies the pubsub subscription that will be used for tracking custom time timestamps for watermark estimation.',
        ),
      ),
      withAttributes: v.pipe(
        v.boolean(),
        v.description('If true, then the client has requested to get pubsub attributes.'),
      ),
    }),
  ),
  v.description(
    'Identifies a pubsub location to use for transferring data into or out of a streaming Dataflow job.',
  ),
)

export type PubsubLocation = v.InferOutput<typeof PubsubLocationSchema>

export const StreamingSideInputLocationSchema = v.pipe(
  v.partial(
    v.object({
      stateFamily: v.pipe(
        v.string(),
        v.description('Identifies the state family where this side input is stored.'),
      ),
      tag: v.pipe(
        v.string(),
        v.description('Identifies the particular side input within the streaming Dataflow job.'),
      ),
    }),
  ),
  v.description('Identifies the location of a streaming side input.'),
)

export type StreamingSideInputLocation = v.InferOutput<typeof StreamingSideInputLocationSchema>

export const StreamingStageLocationSchema = v.pipe(
  v.partial(
    v.object({
      streamId: v.pipe(
        v.string(),
        v.description('Identifies the particular stream within the streaming Dataflow job.'),
      ),
    }),
  ),
  v.description(
    'Identifies the location of a streaming computation stage, for stage-to-stage communication.',
  ),
)

export type StreamingStageLocation = v.InferOutput<typeof StreamingStageLocationSchema>

export const StreamLocationSchema = v.pipe(
  v.partial(
    v.object({
      customSourceLocation: v.pipe(
        CustomSourceLocationSchema,
        v.description('The stream is a custom source.'),
      ),
      pubsubLocation: v.pipe(PubsubLocationSchema, v.description('The stream is a pubsub stream.')),
      sideInputLocation: v.pipe(
        StreamingSideInputLocationSchema,
        v.description('The stream is a streaming side input.'),
      ),
      streamingStageLocation: v.pipe(
        StreamingStageLocationSchema,
        v.description(
          'The stream is part of another computation within the current streaming Dataflow job.',
        ),
      ),
    }),
  ),
  v.description(
    'Describes a stream of data, either as input to be processed or as output of a streaming Dataflow job.',
  ),
)

export type StreamLocation = v.InferOutput<typeof StreamLocationSchema>

export const KeyRangeLocationSchema = v.pipe(
  v.partial(
    v.object({
      dataDisk: v.pipe(
        v.string(),
        v.description(
          'The name of the data disk where data for this range is stored. This name is local to the Google Cloud Platform project and uniquely identifies the disk within that project, for example "myproject-1014-104817-4c2-harness-0-disk-1".',
        ),
      ),
      deliveryEndpoint: v.pipe(
        v.string(),
        v.description(
          'The physical location of this range assignment to be used for streaming computation cross-worker message delivery.',
        ),
      ),
      deprecatedPersistentDirectory: v.pipe(
        v.string(),
        v.description(
          'DEPRECATED. The location of the persistent state for this range, as a persistent directory in the worker local filesystem.',
        ),
      ),
      end: v.pipe(v.string(), v.description('The end (exclusive) of the key range.')),
      start: v.pipe(v.string(), v.description('The start (inclusive) of the key range.')),
    }),
  ),
  v.description(
    'Location information for a specific key-range of a sharded computation. Currently we only support UTF-8 character splits to simplify encoding into JSON.',
  ),
)

export type KeyRangeLocation = v.InferOutput<typeof KeyRangeLocationSchema>

export const StateFamilyConfigSchema = v.pipe(
  v.partial(
    v.object({
      isRead: v.pipe(
        v.boolean(),
        v.description('If true, this family corresponds to a read operation.'),
      ),
      stateFamily: v.pipe(v.string(), v.description('The state family value.')),
    }),
  ),
  v.description('State family configuration.'),
)

export type StateFamilyConfig = v.InferOutput<typeof StateFamilyConfigSchema>

export const ComputationTopologySchema = v.pipe(
  v.partial(
    v.object({
      computationId: v.pipe(v.string(), v.description('The ID of the computation.')),
      inputs: v.pipe(
        v.array(StreamLocationSchema),
        v.description('The inputs to the computation.'),
      ),
      keyRanges: v.pipe(
        v.array(KeyRangeLocationSchema),
        v.description('The key ranges processed by the computation.'),
      ),
      outputs: v.pipe(
        v.array(StreamLocationSchema),
        v.description('The outputs from the computation.'),
      ),
      stateFamilies: v.pipe(
        v.array(StateFamilyConfigSchema),
        v.description('The state family values.'),
      ),
      systemStageName: v.pipe(v.string(), v.description('The system stage name.')),
    }),
  ),
  v.description('All configuration data for a particular Computation.'),
)

export type ComputationTopology = v.InferOutput<typeof ComputationTopologySchema>

export const FlexTemplateRuntimeEnvironmentSchema = v.pipe(
  v.partial(
    v.object({
      additionalExperiments: v.pipe(
        v.array(v.string()),
        v.description('Additional experiment flags for the job.'),
      ),
      additionalUserLabels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Additional user labels to be specified for the job. Keys and values must follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) page. An object containing a list of "key": value pairs. Example: { "name": "wrench", "mass": "1kg", "count": "3" }.',
        ),
      ),
      autoscalingAlgorithm: v.pipe(
        v.picklist([
          'AUTOSCALING_ALGORITHM_UNKNOWN',
          'AUTOSCALING_ALGORITHM_NONE',
          'AUTOSCALING_ALGORITHM_BASIC',
        ]),
        v.description('The algorithm to use for autoscaling'),
      ),
      diskSizeGb: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Worker disk size, in gigabytes.'),
      ),
      dumpHeapOnOom: v.pipe(
        v.boolean(),
        v.description(
          'If true, when processing time is spent almost entirely on garbage collection (GC), saves a heap dump before ending the thread or process. If false, ends the thread or process without saving a heap dump. Does not save a heap dump when the Java Virtual Machine (JVM) has an out of memory error during processing. The location of the heap file is either echoed back to the user, or the user is given the opportunity to download the heap file.',
        ),
      ),
      enableLauncherVmSerialPortLogging: v.pipe(
        v.boolean(),
        v.description('If true serial port logging will be enabled for the launcher VM.'),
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
      launcherMachineType: v.pipe(
        v.string(),
        v.description(
          'The machine type to use for launching the job. The default is n1-standard-1.',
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
          'The maximum number of Google Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000.',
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
        v.description('The initial number of Google Compute Engine instances for the job.'),
      ),
      saveHeapDumpsToGcsPath: v.pipe(
        v.string(),
        v.description(
          'Cloud Storage bucket (directory) to upload heap dumps to. Enabling this field implies that `dump_heap_on_oom` is set to true.',
        ),
      ),
      sdkContainerImage: v.pipe(
        v.string(),
        v.description(
          "Docker registry location of container image to use for the 'worker harness. Default is the container for the version of the SDK. Note this field is only valid for portable pipelines.",
        ),
      ),
      serviceAccountEmail: v.pipe(
        v.string(),
        v.description('The email address of the service account to run the job as.'),
      ),
      stagingLocation: v.pipe(
        v.string(),
        v.description(
          'The Cloud Storage path for staging local files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
        ),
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
  v.description('The environment values to be set at runtime for flex template.'),
)

export type FlexTemplateRuntimeEnvironment = v.InferOutput<
  typeof FlexTemplateRuntimeEnvironmentSchema
>

export const ParameterMetadataSchema = v.pipe(
  v.partial(
    v.object({
      customMetadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Optional. Additional metadata for describing this parameter.'),
      ),
      groupName: v.pipe(
        v.string(),
        v.description(
          'Optional. Specifies a group name for this parameter to be rendered under. Group header text will be rendered exactly as specified in this field. Only considered when parent_name is NOT provided.',
        ),
      ),
      helpText: v.pipe(
        v.string(),
        v.description('Required. The help text to display for the parameter.'),
      ),
      isOptional: v.pipe(
        v.boolean(),
        v.description('Optional. Whether the parameter is optional. Defaults to false.'),
      ),
      label: v.pipe(v.string(), v.description('Required. The label to display for the parameter.')),
      name: v.pipe(v.string(), v.description('Required. The name of the parameter.')),
      paramType: v.pipe(
        v.picklist([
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
        ]),
        v.description('Optional. The type of the parameter. Used for selecting input picker.'),
      ),
      parentName: v.pipe(
        v.string(),
        v.description(
          "Optional. Specifies the name of the parent parameter. Used in conjunction with 'parent_trigger_values' to make this parameter conditional (will only be rendered conditionally). Should be mappable to a ParameterMetadata.name field.",
        ),
      ),
      parentTriggerValues: v.pipe(
        v.array(v.string()),
        v.description(
          "Optional. The value(s) of the 'parent_name' parameter which will trigger this parameter to be shown. If left empty, ANY non-empty value in parent_name will trigger this parameter to be shown. Only considered when this parameter is conditional (when 'parent_name' has been provided).",
        ),
      ),
      regexes: v.pipe(
        v.array(v.string()),
        v.description('Optional. Regexes that the parameter must match.'),
      ),
    }),
  ),
  v.description('Metadata for a specific parameter.'),
)

export type ParameterMetadata = v.InferOutput<typeof ParameterMetadataSchema>

export const TemplateMetadataSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Optional. A description of the template.')),
      name: v.pipe(v.string(), v.description('Required. The name of the template.')),
      parameters: v.pipe(
        v.array(ParameterMetadataSchema),
        v.description('The parameters for the template.'),
      ),
    }),
  ),
  v.description('Metadata describing a template.'),
)

export type TemplateMetadata = v.InferOutput<typeof TemplateMetadataSchema>

export const SDKInfoSchema = v.pipe(
  v.partial(
    v.object({
      language: v.pipe(
        v.picklist(['UNKNOWN', 'JAVA', 'PYTHON', 'GO']),
        v.description('Required. The SDK Language.'),
      ),
      version: v.pipe(v.string(), v.description('Optional. The SDK version.')),
    }),
  ),
  v.description('SDK Information.'),
)

export type SDKInfo = v.InferOutput<typeof SDKInfoSchema>

export const ContainerSpecSchema = v.pipe(
  v.partial(
    v.object({
      defaultEnvironment: v.pipe(
        FlexTemplateRuntimeEnvironmentSchema,
        v.description('Default runtime environment for the job.'),
      ),
      image: v.pipe(
        v.string(),
        v.description('Name of the docker container image. E.g., gcr.io/project/some-image'),
      ),
      imageRepositoryCertPath: v.pipe(
        v.string(),
        v.description('Cloud Storage path to self-signed certificate of private registry.'),
      ),
      imageRepositoryPasswordSecretId: v.pipe(
        v.string(),
        v.description('Secret Manager secret id for password to authenticate to private registry.'),
      ),
      imageRepositoryUsernameSecretId: v.pipe(
        v.string(),
        v.description('Secret Manager secret id for username to authenticate to private registry.'),
      ),
      metadata: v.pipe(
        TemplateMetadataSchema,
        v.description('Metadata describing a template including description and validation rules.'),
      ),
      sdkInfo: v.pipe(SDKInfoSchema, v.description('Required. SDK info of the Flex Template.')),
    }),
  ),
  v.description('Container Spec.'),
)

export type ContainerSpec = v.InferOutput<typeof ContainerSpecSchema>

export const CounterMetadataSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('Human-readable description of the counter semantics.'),
      ),
      kind: v.pipe(
        v.picklist([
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
        ]),
        v.description('Counter aggregation kind.'),
      ),
      otherUnits: v.pipe(v.string(), v.description('A string referring to the unit type.')),
      standardUnits: v.pipe(
        v.picklist([
          'BYTES',
          'BYTES_PER_SEC',
          'MILLISECONDS',
          'MICROSECONDS',
          'NANOSECONDS',
          'TIMESTAMP_MSEC',
          'TIMESTAMP_USEC',
          'TIMESTAMP_NSEC',
        ]),
        v.description('System defined Units, see above enum.'),
      ),
    }),
  ),
  v.description('CounterMetadata includes all static non-name non-value counter attributes.'),
)

export type CounterMetadata = v.InferOutput<typeof CounterMetadataSchema>

export const CounterStructuredNameSchema = v.pipe(
  v.partial(
    v.object({
      componentStepName: v.pipe(
        v.string(),
        v.description('Name of the optimized step being executed by the workers.'),
      ),
      executionStepName: v.pipe(
        v.string(),
        v.description('Name of the stage. An execution step contains multiple component steps.'),
      ),
      inputIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Index of an input collection that's being read from/written to as a side input. The index identifies a step's side inputs starting by 1 (e.g. the first side input has input_index 1, the third has input_index 3). Side inputs are identified by a pair of (original_step_name, input_index). This field helps uniquely identify them.",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Counter name. Not necessarily globally-unique, but unique within the context of the other fields. Required.',
        ),
      ),
      origin: v.pipe(
        v.picklist(['SYSTEM', 'USER']),
        v.description('One of the standard Origins defined above.'),
      ),
      originNamespace: v.pipe(
        v.string(),
        v.description("A string containing a more specific namespace of the counter's origin."),
      ),
      originalRequestingStepName: v.pipe(
        v.string(),
        v.description(
          'The step name requesting an operation, such as GBK. I.e. the ParDo causing a read/write from shuffle to occur, or a read from side inputs.',
        ),
      ),
      originalStepName: v.pipe(
        v.string(),
        v.description(
          "System generated name of the original step in the user's graph, before optimization.",
        ),
      ),
      portion: v.pipe(
        v.picklist(['ALL', 'KEY', 'VALUE']),
        v.description('Portion of this counter, either key or value.'),
      ),
      workerId: v.pipe(v.string(), v.description('ID of a particular worker.')),
    }),
  ),
  v.description(
    'Identifies a counter within a per-job namespace. Counters whose structured names are the same get merged into a single value for the job.',
  ),
)

export type CounterStructuredName = v.InferOutput<typeof CounterStructuredNameSchema>

export const CounterStructuredNameAndMetadataSchema = v.pipe(
  v.partial(
    v.object({
      metadata: v.pipe(CounterMetadataSchema, v.description('Metadata associated with a counter')),
      name: v.pipe(CounterStructuredNameSchema, v.description('Structured name of the counter.')),
    }),
  ),
  v.description(
    'A single message which encapsulates structured name and metadata for a given counter.',
  ),
)

export type CounterStructuredNameAndMetadata = v.InferOutput<
  typeof CounterStructuredNameAndMetadataSchema
>

export const SplitInt64Schema = v.pipe(
  v.partial(
    v.object({
      highBits: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The high order bits, including the sign: n >> 32.'),
      ),
      lowBits: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('The low order bits: n & 0xffffffff.'),
      ),
    }),
  ),
  v.description(
    'A representation of an int64, n, that is immune to precision loss when encoded in JSON.',
  ),
)

export type SplitInt64 = v.InferOutput<typeof SplitInt64Schema>

export const HistogramSchema = v.pipe(
  v.partial(
    v.object({
      bucketCounts: v.pipe(
        v.array(v.string()),
        v.description(
          'Counts of values in each bucket. For efficiency, prefix and trailing buckets with count = 0 are elided. Buckets can store the full range of values of an unsigned long, with ULLONG_MAX falling into the 59th bucket with range [1e19, 2e19).',
        ),
      ),
      firstBucketOffset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Starting index of first stored bucket. The non-inclusive upper-bound of the ith bucket is given by: pow(10,(i-first_bucket_offset)/3) * (1,2,5)[(i-first_bucket_offset)%3]',
        ),
      ),
    }),
  ),
  v.description(
    'Histogram of value counts for a distribution. Buckets have an inclusive lower bound and exclusive upper bound and use "1,2,5 bucketing": The first bucket range is from [0,1) and all subsequent bucket boundaries are powers of ten multiplied by 1, 2, or 5. Thus, bucket boundaries are 0, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, ... Negative values are not supported.',
  ),
)

export type Histogram = v.InferOutput<typeof HistogramSchema>

export const DistributionUpdateSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        SplitInt64Schema,
        v.description('The count of the number of elements present in the distribution.'),
      ),
      histogram: v.pipe(
        HistogramSchema,
        v.description('(Optional) Histogram of value counts for the distribution.'),
      ),
      max: v.pipe(
        SplitInt64Schema,
        v.description('The maximum value present in the distribution.'),
      ),
      min: v.pipe(
        SplitInt64Schema,
        v.description('The minimum value present in the distribution.'),
      ),
      sum: v.pipe(
        SplitInt64Schema,
        v.description(
          "Use an int64 since we'd prefer the added precision. If overflow is a common problem we can detect it and use an additional int64 or a double.",
        ),
      ),
      sumOfSquares: v.pipe(
        v.number(),
        v.description('Use a double since the sum of squares is likely to overflow int64.'),
      ),
    }),
  ),
  v.description('A metric value representing a distribution.'),
)

export type DistributionUpdate = v.InferOutput<typeof DistributionUpdateSchema>

export const FloatingPointListSchema = v.pipe(
  v.partial(
    v.object({ elements: v.pipe(v.array(v.number()), v.description('Elements of the list.')) }),
  ),
  v.description('A metric value representing a list of floating point numbers.'),
)

export type FloatingPointList = v.InferOutput<typeof FloatingPointListSchema>

export const FloatingPointMeanSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(SplitInt64Schema, v.description('The number of values being aggregated.')),
      sum: v.pipe(v.number(), v.description('The sum of all values being aggregated.')),
    }),
  ),
  v.description('A representation of a floating point mean metric contribution.'),
)

export type FloatingPointMean = v.InferOutput<typeof FloatingPointMeanSchema>

export const IntegerGaugeSchema = v.pipe(
  v.partial(
    v.object({
      timestamp: v.pipe(
        v.string(),
        v.description('The time at which this value was measured. Measured as msecs from epoch.'),
      ),
      value: v.pipe(
        SplitInt64Schema,
        v.description('The value of the variable represented by this gauge.'),
      ),
    }),
  ),
  v.description('A metric value representing temporal values of a variable.'),
)

export type IntegerGauge = v.InferOutput<typeof IntegerGaugeSchema>

export const IntegerListSchema = v.pipe(
  v.partial(
    v.object({
      elements: v.pipe(v.array(SplitInt64Schema), v.description('Elements of the list.')),
    }),
  ),
  v.description('A metric value representing a list of integers.'),
)

export type IntegerList = v.InferOutput<typeof IntegerListSchema>

export const IntegerMeanSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(SplitInt64Schema, v.description('The number of values being aggregated.')),
      sum: v.pipe(SplitInt64Schema, v.description('The sum of all values being aggregated.')),
    }),
  ),
  v.description('A representation of an integer mean metric contribution.'),
)

export type IntegerMean = v.InferOutput<typeof IntegerMeanSchema>

export const NameAndKindSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.picklist([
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
        ]),
        v.description('Counter aggregation kind.'),
      ),
      name: v.pipe(v.string(), v.description('Name of the counter.')),
    }),
  ),
  v.description('Basic metadata about a counter.'),
)

export type NameAndKind = v.InferOutput<typeof NameAndKindSchema>

export const StringListSchema = v.pipe(
  v.partial(
    v.object({ elements: v.pipe(v.array(v.string()), v.description('Elements of the list.')) }),
  ),
  v.description('A metric value representing a list of strings.'),
)

export type StringList = v.InferOutput<typeof StringListSchema>

export const CounterUpdateSchema = v.pipe(
  v.partial(
    v.object({
      boolean: v.pipe(v.boolean(), v.description('Boolean value for And, Or.')),
      cumulative: v.pipe(
        v.boolean(),
        v.description(
          'True if this counter is reported as the total cumulative aggregate value accumulated since the worker started working on this WorkItem. By default this is false, indicating that this counter is reported as a delta.',
        ),
      ),
      distribution: v.pipe(DistributionUpdateSchema, v.description('Distribution data')),
      floatingPoint: v.pipe(v.number(), v.description('Floating point value for Sum, Max, Min.')),
      floatingPointList: v.pipe(
        FloatingPointListSchema,
        v.description('List of floating point numbers, for Set.'),
      ),
      floatingPointMean: v.pipe(
        FloatingPointMeanSchema,
        v.description('Floating point mean aggregation value for Mean.'),
      ),
      integer: v.pipe(SplitInt64Schema, v.description('Integer value for Sum, Max, Min.')),
      integerGauge: v.pipe(IntegerGaugeSchema, v.description('Gauge data')),
      integerList: v.pipe(IntegerListSchema, v.description('List of integers, for Set.')),
      integerMean: v.pipe(
        IntegerMeanSchema,
        v.description('Integer mean aggregation value for Mean.'),
      ),
      internal: v.pipe(
        v.any(),
        v.description('Value for internally-defined counters used by the Dataflow service.'),
      ),
      nameAndKind: v.pipe(NameAndKindSchema, v.description('Counter name and aggregation type.')),
      shortId: v.pipe(
        v.string(),
        v.description(
          'The service-generated short identifier for this counter. The short_id -> (name, metadata) mapping is constant for the lifetime of a job.',
        ),
      ),
      stringList: v.pipe(StringListSchema, v.description('List of strings, for Set.')),
      structuredNameAndMetadata: v.pipe(
        CounterStructuredNameAndMetadataSchema,
        v.description('Counter structured name and metadata.'),
      ),
    }),
  ),
  v.description('An update to a Counter sent from a worker.'),
)

export type CounterUpdate = v.InferOutput<typeof CounterUpdateSchema>

export const RuntimeEnvironmentSchema = v.pipe(
  v.partial(
    v.object({
      additionalExperiments: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. Additional experiment flags for the job, specified with the `--experiments` option.',
        ),
      ),
      additionalUserLabels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. Additional user labels to be specified for the job. Keys and values should follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) page. An object containing a list of "key": value pairs. Example: { "name": "wrench", "mass": "1kg", "count": "3" }.',
        ),
      ),
      bypassTempDirValidation: v.pipe(
        v.boolean(),
        v.description(
          "Optional. Whether to bypass the safety checks for the job's temporary directory. Use with caution.",
        ),
      ),
      enableStreamingEngine: v.pipe(
        v.boolean(),
        v.description('Optional. Whether to enable Streaming Engine for the job.'),
      ),
      ipConfiguration: v.pipe(
        v.picklist(['WORKER_IP_UNSPECIFIED', 'WORKER_IP_PUBLIC', 'WORKER_IP_PRIVATE']),
        v.description('Optional. Configuration for VM IPs.'),
      ),
      kmsKeyName: v.pipe(
        v.string(),
        v.description(
          'Optional. Name for the Cloud KMS key for the job. Key format is: projects//locations//keyRings//cryptoKeys/',
        ),
      ),
      machineType: v.pipe(
        v.string(),
        v.description(
          'Optional. The machine type to use for the job. Defaults to the value from the template if not specified.',
        ),
      ),
      maxWorkers: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The maximum number of Google Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000. The default value is 1.',
        ),
      ),
      network: v.pipe(
        v.string(),
        v.description(
          'Optional. Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
        ),
      ),
      numWorkers: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The initial number of Google Compute Engine instances for the job. The default value is 11.',
        ),
      ),
      serviceAccountEmail: v.pipe(
        v.string(),
        v.description('Optional. The email address of the service account to run the job as.'),
      ),
      subnetwork: v.pipe(
        v.string(),
        v.description(
          'Optional. Subnetwork to which VMs will be assigned, if desired. You can specify a subnetwork using either a complete URL or an abbreviated path. Expected to be of the form "https://www.googleapis.com/compute/v1/projects/HOST_PROJECT_ID/regions/REGION/subnetworks/SUBNETWORK" or "regions/REGION/subnetworks/SUBNETWORK". If the subnetwork is located in a Shared VPC network, you must use the complete URL.',
        ),
      ),
      tempLocation: v.pipe(
        v.string(),
        v.description(
          'Required. The Cloud Storage path to use for temporary files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
        ),
      ),
      workerRegion: v.pipe(
        v.string(),
        v.description(
          'Required. The Compute Engine region (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1". Mutually exclusive with worker_zone. If neither worker_region nor worker_zone is specified, default to the control plane\'s region.',
        ),
      ),
      workerZone: v.pipe(
        v.string(),
        v.description(
          'Optional. The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane\'s region is chosen based on available capacity. If both `worker_zone` and `zone` are set, `worker_zone` takes precedence.',
        ),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'Optional. The Compute Engine [availability zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones) for launching worker instances to run your pipeline. In the future, worker_zone will take precedence.',
        ),
      ),
    }),
  ),
  v.description('The environment values to set at runtime.'),
)

export type RuntimeEnvironment = v.InferOutput<typeof RuntimeEnvironmentSchema>

export const CreateJobFromTemplateRequestSchema = v.pipe(
  v.partial(
    v.object({
      environment: v.pipe(
        RuntimeEnvironmentSchema,
        v.description('The runtime environment for the job.'),
      ),
      gcsPath: v.pipe(
        v.string(),
        v.description(
          'Required. A Cloud Storage path to the template from which to create the job. Must be a valid Cloud Storage URL, beginning with `gs://`.',
        ),
      ),
      jobName: v.pipe(
        v.string(),
        v.description('Required. The job name to use for the created job.'),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) to which to direct the request.',
        ),
      ),
      parameters: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The runtime parameters to pass to the job.'),
      ),
    }),
  ),
  v.description('A request to create a Cloud Dataflow job from a template.'),
)

export type CreateJobFromTemplateRequest = v.InferOutput<typeof CreateJobFromTemplateRequestSchema>

export const DataDiskAssignmentSchema = v.pipe(
  v.partial(
    v.object({
      dataDisks: v.pipe(
        v.array(v.string()),
        v.description(
          'Mounted data disks. The order is important a data disk\'s 0-based index in this list defines which persistent directory the disk is mounted to, for example the list of { "myproject-1014-104817-4c2-harness-0-disk-0" }, { "myproject-1014-104817-4c2-harness-0-disk-1" }.',
        ),
      ),
      vmInstance: v.pipe(
        v.string(),
        v.description(
          'VM instance name the data disks mounted to, for example "myproject-1014-104817-4c2-harness-0".',
        ),
      ),
    }),
  ),
  v.description('Data disk assignment for a given VM instance.'),
)

export type DataDiskAssignment = v.InferOutput<typeof DataDiskAssignmentSchema>

export const DatastoreIODetailsSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.pipe(v.string(), v.description('Namespace used in the connection.')),
      projectId: v.pipe(v.string(), v.description('ProjectId accessed in the connection.')),
    }),
  ),
  v.description('Metadata for a Datastore connector used by the job.'),
)

export type DatastoreIODetails = v.InferOutput<typeof DatastoreIODetailsSchema>

export const DebugOptionsSchema = v.pipe(
  v.partial(
    v.object({
      enableHotKeyLogging: v.pipe(
        v.boolean(),
        v.description(
          "When true, enables the logging of the literal hot key to the user's Cloud Logging.",
        ),
      ),
    }),
  ),
  v.description('Describes any options that have an effect on the debugging of pipelines.'),
)

export type DebugOptions = v.InferOutput<typeof DebugOptionsSchema>

export const DeleteSnapshotResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response from deleting a snapshot.'),
)

export type DeleteSnapshotResponse = v.InferOutput<typeof DeleteSnapshotResponseSchema>

export const SourceMetadataSchema = v.pipe(
  v.partial(
    v.object({
      estimatedSizeBytes: v.pipe(
        v.string(),
        v.description(
          'An estimate of the total size (in bytes) of the data that would be read from this source. This estimate is in terms of external storage size, before any decompression or other processing done by the reader.',
        ),
      ),
      infinite: v.pipe(
        v.boolean(),
        v.description(
          'Specifies that the size of this source is known to be infinite (this is a streaming source).',
        ),
      ),
      producesSortedKeys: v.pipe(
        v.boolean(),
        v.description(
          'Whether this source is known to produce key/value pairs with the (encoded) keys in lexicographically sorted order.',
        ),
      ),
    }),
  ),
  v.description(
    'Metadata about a Source useful for automatically optimizing and tuning the pipeline, etc.',
  ),
)

export type SourceMetadata = v.InferOutput<typeof SourceMetadataSchema>

export const SourceSchema = v.pipe(
  v.partial(
    v.object({
      baseSpecs: v.pipe(
        v.array(v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.')))),
        v.description(
          'While splitting, sources may specify the produced bundles as differences against another source, in order to save backend-side memory and allow bigger jobs. For details, see SourceSplitRequest. To support this use case, the full set of parameters of the source is logically obtained by taking the latest explicitly specified value of each parameter in the order: base_specs (later items win), spec (overrides anything in base_specs).',
        ),
      ),
      codec: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('The codec to use to decode data read from the source.'),
      ),
      doesNotNeedSplitting: v.pipe(
        v.boolean(),
        v.description(
          "Setting this value to true hints to the framework that the source doesn't need splitting, and using SourceSplitRequest on it would yield SOURCE_SPLIT_OUTCOME_USE_CURRENT. E.g. a file splitter may set this to true when splitting a single file into a set of byte ranges of appropriate size, and set this to false when splitting a filepattern into individual files. However, for efficiency, a file splitter may decide to produce file subranges directly from the filepattern to avoid a splitting round-trip. See SourceSplitRequest for an overview of the splitting process. This field is meaningful only in the Source objects populated by the user (e.g. when filling in a DerivedSource). Source objects supplied by the framework to the user don't have this field populated.",
        ),
      ),
      metadata: v.pipe(
        SourceMetadataSchema,
        v.description(
          "Optionally, metadata for this source can be supplied right away, avoiding a SourceGetMetadataOperation roundtrip (see SourceOperationRequest). This field is meaningful only in the Source objects populated by the user (e.g. when filling in a DerivedSource). Source objects supplied by the framework to the user don't have this field populated.",
        ),
      ),
      spec: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('The source to read from, plus its parameters.'),
      ),
    }),
  ),
  v.description('A source that records can be read and decoded from.'),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const DerivedSourceSchema = v.pipe(
  v.partial(
    v.object({
      derivationMode: v.pipe(
        v.picklist([
          'SOURCE_DERIVATION_MODE_UNKNOWN',
          'SOURCE_DERIVATION_MODE_INDEPENDENT',
          'SOURCE_DERIVATION_MODE_CHILD_OF_CURRENT',
          'SOURCE_DERIVATION_MODE_SIBLING_OF_CURRENT',
        ]),
        v.description('What source to base the produced source on (if any).'),
      ),
      source: v.pipe(SourceSchema, v.description('Specification of the source.')),
    }),
  ),
  v.description(
    'Specification of one of the bundles produced as a result of splitting a Source (e.g. when executing a SourceSplitRequest, or when splitting an active task using WorkItemStatus.dynamic_source_split), relative to the source being split.',
  ),
)

export type DerivedSource = v.InferOutput<typeof DerivedSourceSchema>

export const DiskSchema = v.pipe(
  v.partial(
    v.object({
      diskType: v.pipe(
        v.string(),
        v.description(
          'Disk storage type, as defined by Google Compute Engine. This must be a disk type appropriate to the project and zone in which the workers will run. If unknown or unspecified, the service will attempt to choose a reasonable default. For example, the standard persistent disk type is a resource name typically ending in "pd-standard". If SSD persistent disks are available, the resource name typically ends with "pd-ssd". The actual valid values are defined the Google Compute Engine API, not by the Cloud Dataflow API; consult the Google Compute Engine documentation for more information about determining the set of available disk types for a particular project and zone. Google Compute Engine Disk types are local to a particular project in a particular zone, and so the resource name will typically look something like this: compute.googleapis.com/projects/project-id/zones/zone/diskTypes/pd-standard',
        ),
      ),
      mountPoint: v.pipe(v.string(), v.description('Directory in a VM where disk is mounted.')),
      sizeGb: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Size of disk in GB. If zero or unspecified, the service will attempt to choose a reasonable default.',
        ),
      ),
    }),
  ),
  v.description('Describes the data disk used by a workflow job.'),
)

export type Disk = v.InferOutput<typeof DiskSchema>

export const DisplayDataSchema = v.pipe(
  v.partial(
    v.object({
      boolValue: v.pipe(
        v.boolean(),
        v.description('Contains value if the data is of a boolean type.'),
      ),
      durationValue: v.pipe(
        v.string(),
        v.description('Contains value if the data is of duration type.'),
      ),
      floatValue: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Contains value if the data is of float type.'),
      ),
      int64Value: v.pipe(v.string(), v.description('Contains value if the data is of int64 type.')),
      javaClassValue: v.pipe(
        v.string(),
        v.description('Contains value if the data is of java class type.'),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'The key identifying the display data. This is intended to be used as a label for the display data when viewed in a dax monitoring system.',
        ),
      ),
      label: v.pipe(
        v.string(),
        v.description('An optional label to display in a dax UI for the element.'),
      ),
      namespace: v.pipe(
        v.string(),
        v.description(
          'The namespace for the key. This is usually a class name or programming language namespace (i.e. python module) which defines the display data. This allows a dax monitoring system to specially handle the data and perform custom rendering.',
        ),
      ),
      shortStrValue: v.pipe(
        v.string(),
        v.description(
          'A possible additional shorter value to display. For example a java_class_name_value of com.mypackage.MyDoFn will be stored with MyDoFn as the short_str_value and com.mypackage.MyDoFn as the java_class_name value. short_str_value can be displayed and java_class_name_value will be displayed as a tooltip.',
        ),
      ),
      strValue: v.pipe(v.string(), v.description('Contains value if the data is of string type.')),
      timestampValue: v.pipe(
        v.string(),
        v.description('Contains value if the data is of timestamp type.'),
      ),
      url: v.pipe(v.string(), v.description('An optional full URL.')),
    }),
  ),
  v.description('Data provided with a pipeline or transform to provide descriptive info.'),
)

export type DisplayData = v.InferOutput<typeof DisplayDataSchema>

export const DynamicSourceSplitSchema = v.pipe(
  v.partial(
    v.object({
      primary: v.pipe(
        DerivedSourceSchema,
        v.description(
          'Primary part (continued to be processed by worker). Specified relative to the previously-current source. Becomes current.',
        ),
      ),
      residual: v.pipe(
        DerivedSourceSchema,
        v.description(
          'Residual part (returned to the pool of work). Specified relative to the previously-current source.',
        ),
      ),
    }),
  ),
  v.description(
    "When a task splits using WorkItemStatus.dynamic_source_split, this message describes the two parts of the split relative to the description of the current task's input.",
  ),
)

export type DynamicSourceSplit = v.InferOutput<typeof DynamicSourceSplitSchema>

export const PackageSchema = v.pipe(
  v.partial(
    v.object({
      location: v.pipe(
        v.string(),
        v.description(
          'The resource to read the package from. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket} bucket.storage.googleapis.com/',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the package.')),
    }),
  ),
  v.description(
    "The packages that must be installed in order for a worker to run the steps of the Cloud Dataflow job that will be assigned to its worker pool. This is the mechanism by which the Cloud Dataflow SDK causes code to be loaded onto the workers. For example, the Cloud Dataflow Java SDK might use this to install jars containing the user's code and all of the various dependencies (libraries, data files, etc.) required in order for that code to run.",
  ),
)

export type Package = v.InferOutput<typeof PackageSchema>

export const SdkHarnessContainerImageSchema = v.pipe(
  v.partial(
    v.object({
      capabilities: v.pipe(
        v.array(v.string()),
        v.description(
          'The set of capabilities enumerated in the above Environment proto. See also [beam_runner_api.proto](https://github.com/apache/beam/blob/master/model/pipeline/src/main/proto/org/apache/beam/model/pipeline/v1/beam_runner_api.proto)',
        ),
      ),
      containerImage: v.pipe(
        v.string(),
        v.description('A docker container image that resides in Google Container Registry.'),
      ),
      environmentId: v.pipe(
        v.string(),
        v.description(
          'Environment ID for the Beam runner API proto Environment that corresponds to the current SDK Harness.',
        ),
      ),
      useSingleCorePerContainer: v.pipe(
        v.boolean(),
        v.description(
          'If true, recommends the Dataflow service to use only one core per SDK container instance with this image. If false (or unset) recommends using more than one core per SDK container instance with this image for efficiency. Note that Dataflow service may choose to override this property if needed.',
        ),
      ),
    }),
  ),
  v.description('Defines an SDK harness container for executing Dataflow pipelines.'),
)

export type SdkHarnessContainerImage = v.InferOutput<typeof SdkHarnessContainerImageSchema>

export const WorkerSettingsSchema = v.pipe(
  v.partial(
    v.object({
      baseUrl: v.pipe(
        v.string(),
        v.description(
          'The base URL for accessing Google Cloud APIs. When workers access Google Cloud APIs, they logically do so via relative URLs. If this field is specified, it supplies the base URL to use for resolving these relative URLs. The normative algorithm used is defined by RFC 1808, "Relative Uniform Resource Locators". If not specified, the default value is "http://www.googleapis.com/"',
        ),
      ),
      reportingEnabled: v.pipe(
        v.boolean(),
        v.description('Whether to send work progress updates to the service.'),
      ),
      servicePath: v.pipe(
        v.string(),
        v.description(
          'The Cloud Dataflow service path relative to the root URL, for example, "dataflow/v1b3/projects".',
        ),
      ),
      shuffleServicePath: v.pipe(
        v.string(),
        v.description(
          'The Shuffle service path relative to the root URL, for example, "shuffle/v1beta1".',
        ),
      ),
      tempStoragePrefix: v.pipe(
        v.string(),
        v.description(
          'The prefix of the resources the system should use for temporary storage. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
        ),
      ),
      workerId: v.pipe(v.string(), v.description('The ID of the worker running this pipeline.')),
    }),
  ),
  v.description('Provides data to pass through to the worker harness.'),
)

export type WorkerSettings = v.InferOutput<typeof WorkerSettingsSchema>

export const TaskRunnerSettingsSchema = v.pipe(
  v.partial(
    v.object({
      alsologtostderr: v.pipe(
        v.boolean(),
        v.description('Whether to also send taskrunner log info to stderr.'),
      ),
      baseTaskDir: v.pipe(
        v.string(),
        v.description('The location on the worker for task-specific subdirectories.'),
      ),
      baseUrl: v.pipe(
        v.string(),
        v.description(
          'The base URL for the taskrunner to use when accessing Google Cloud APIs. When workers access Google Cloud APIs, they logically do so via relative URLs. If this field is specified, it supplies the base URL to use for resolving these relative URLs. The normative algorithm used is defined by RFC 1808, "Relative Uniform Resource Locators". If not specified, the default value is "http://www.googleapis.com/"',
        ),
      ),
      commandlinesFileName: v.pipe(
        v.string(),
        v.description('The file to store preprocessing commands in.'),
      ),
      continueOnException: v.pipe(
        v.boolean(),
        v.description('Whether to continue taskrunner if an exception is hit.'),
      ),
      dataflowApiVersion: v.pipe(
        v.string(),
        v.description('The API version of endpoint, e.g. "v1b3"'),
      ),
      harnessCommand: v.pipe(
        v.string(),
        v.description('The command to launch the worker harness.'),
      ),
      languageHint: v.pipe(v.string(), v.description('The suggested backend language.')),
      logDir: v.pipe(v.string(), v.description('The directory on the VM to store logs.')),
      logToSerialconsole: v.pipe(
        v.boolean(),
        v.description(
          'Whether to send taskrunner log info to Google Compute Engine VM serial console.',
        ),
      ),
      logUploadLocation: v.pipe(
        v.string(),
        v.description(
          'Indicates where to put logs. If this is not specified, the logs will not be uploaded. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
        ),
      ),
      oauthScopes: v.pipe(
        v.array(v.string()),
        v.description(
          'The OAuth2 scopes to be requested by the taskrunner in order to access the Cloud Dataflow API.',
        ),
      ),
      parallelWorkerSettings: v.pipe(
        WorkerSettingsSchema,
        v.description('The settings to pass to the parallel worker harness.'),
      ),
      streamingWorkerMainClass: v.pipe(
        v.string(),
        v.description('The streaming worker main class name.'),
      ),
      taskGroup: v.pipe(
        v.string(),
        v.description(
          'The UNIX group ID on the worker VM to use for tasks launched by taskrunner; e.g. "wheel".',
        ),
      ),
      taskUser: v.pipe(
        v.string(),
        v.description(
          'The UNIX user ID on the worker VM to use for tasks launched by taskrunner; e.g. "root".',
        ),
      ),
      tempStoragePrefix: v.pipe(
        v.string(),
        v.description(
          'The prefix of the resources the taskrunner should use for temporary storage. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
        ),
      ),
      vmId: v.pipe(v.string(), v.description('The ID string of the VM.')),
      workflowFileName: v.pipe(v.string(), v.description('The file to store the workflow in.')),
    }),
  ),
  v.description('Taskrunner configuration settings.'),
)

export type TaskRunnerSettings = v.InferOutput<typeof TaskRunnerSettingsSchema>

export const WorkerPoolSchema = v.pipe(
  v.partial(
    v.object({
      autoscalingSettings: v.pipe(
        AutoscalingSettingsSchema,
        v.description('Settings for autoscaling of this WorkerPool.'),
      ),
      dataDisks: v.pipe(
        v.array(DiskSchema),
        v.description('Data disks that are used by a VM in this workflow.'),
      ),
      defaultPackageSet: v.pipe(
        v.picklist([
          'DEFAULT_PACKAGE_SET_UNKNOWN',
          'DEFAULT_PACKAGE_SET_NONE',
          'DEFAULT_PACKAGE_SET_JAVA',
          'DEFAULT_PACKAGE_SET_PYTHON',
        ]),
        v.description(
          'The default package set to install. This allows the service to select a default set of packages which are useful to worker harnesses written in a particular language.',
        ),
      ),
      diskSizeGb: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Size of root disk for VMs, in GB. If zero or unspecified, the service will attempt to choose a reasonable default.',
        ),
      ),
      diskSourceImage: v.pipe(v.string(), v.description('Fully qualified source image for disks.')),
      diskType: v.pipe(
        v.string(),
        v.description(
          'Type of root disk for VMs. If empty or unspecified, the service will attempt to choose a reasonable default.',
        ),
      ),
      ipConfiguration: v.pipe(
        v.picklist(['WORKER_IP_UNSPECIFIED', 'WORKER_IP_PUBLIC', 'WORKER_IP_PRIVATE']),
        v.description('Configuration for VM IPs.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'The kind of the worker pool; currently only `harness` and `shuffle` are supported.',
        ),
      ),
      machineType: v.pipe(
        v.string(),
        v.description(
          'Machine type (e.g. "n1-standard-1"). If empty or unspecified, the service will attempt to choose a reasonable default.',
        ),
      ),
      metadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Metadata to set on the Google Compute Engine VMs.'),
      ),
      network: v.pipe(
        v.string(),
        v.description(
          'Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
        ),
      ),
      numThreadsPerWorker: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of threads per worker harness. If empty or unspecified, the service will choose a number of threads (according to the number of cores on the selected machine type for batch, or 1 by convention for streaming).',
        ),
      ),
      numWorkers: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of Google Compute Engine workers in this pool needed to execute the job. If zero or unspecified, the service will attempt to choose a reasonable default.',
        ),
      ),
      onHostMaintenance: v.pipe(
        v.string(),
        v.description(
          'The action to take on host maintenance, as defined by the Google Compute Engine API.',
        ),
      ),
      packages: v.pipe(
        v.array(PackageSchema),
        v.description('Packages to be installed on workers.'),
      ),
      poolArgs: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description('Extra arguments for this worker pool.'),
      ),
      sdkHarnessContainerImages: v.pipe(
        v.array(SdkHarnessContainerImageSchema),
        v.description(
          'Set of SDK harness containers needed to execute this pipeline. This will only be set in the Fn API path. For non-cross-language pipelines this should have only one entry. Cross-language pipelines will have two or more entries.',
        ),
      ),
      subnetwork: v.pipe(
        v.string(),
        v.description(
          'Subnetwork to which VMs will be assigned, if desired. Expected to be of the form "regions/REGION/subnetworks/SUBNETWORK".',
        ),
      ),
      taskrunnerSettings: v.pipe(
        TaskRunnerSettingsSchema,
        v.description(
          'Settings passed through to Google Compute Engine workers when using the standard Dataflow task runner. Users should ignore this field.',
        ),
      ),
      teardownPolicy: v.pipe(
        v.picklist([
          'TEARDOWN_POLICY_UNKNOWN',
          'TEARDOWN_ALWAYS',
          'TEARDOWN_ON_SUCCESS',
          'TEARDOWN_NEVER',
        ]),
        v.description(
          "Sets the policy for determining when to turndown worker pool. Allowed values are: `TEARDOWN_ALWAYS`, `TEARDOWN_ON_SUCCESS`, and `TEARDOWN_NEVER`. `TEARDOWN_ALWAYS` means workers are always torn down regardless of whether the job succeeds. `TEARDOWN_ON_SUCCESS` means workers are torn down if the job succeeds. `TEARDOWN_NEVER` means the workers are never torn down. If the workers are not torn down by the service, they will continue to run and use Google Compute Engine VM resources in the user's project until they are explicitly terminated by the user. Because of this, Google recommends using the `TEARDOWN_ALWAYS` policy except for small, manually supervised test jobs. If unknown or unspecified, the service will attempt to choose a reasonable default.",
        ),
      ),
      workerHarnessContainerImage: v.pipe(
        v.string(),
        v.description(
          'Required. Docker container image that executes the Cloud Dataflow worker harness, residing in Google Container Registry. Deprecated for the Fn API path. Use sdk_harness_container_images instead.',
        ),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'Zone to run the worker pools in. If empty or unspecified, the service will attempt to choose a reasonable default.',
        ),
      ),
    }),
  ),
  v.description(
    'Describes one particular pool of Cloud Dataflow workers to be instantiated by the Cloud Dataflow service in order to perform the computations required by a job. Note that a workflow job may use multiple pools, in order to match the various computational requirements of the various stages of the job.',
  ),
)

export type WorkerPool = v.InferOutput<typeof WorkerPoolSchema>

export const EnvironmentSchema = v.pipe(
  v.partial(
    v.object({
      clusterManagerApiService: v.pipe(
        v.string(),
        v.description(
          'The type of cluster manager API to use. If unknown or unspecified, the service will attempt to choose a reasonable default. This should be in the form of the API service name, e.g. "compute.googleapis.com".',
        ),
      ),
      dataset: v.pipe(
        v.string(),
        v.description(
          'The dataset for the current project where various workflow related tables are stored. The supported resource type is: Google BigQuery: bigquery.googleapis.com/{dataset}',
        ),
      ),
      debugOptions: v.pipe(
        DebugOptionsSchema,
        v.description('Any debugging options to be supplied to the job.'),
      ),
      experiments: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of experiments to enable. This field should be used for SDK related experiments and not for service related experiments. The proper field for service related experiments is service_options.',
        ),
      ),
      flexResourceSchedulingGoal: v.pipe(
        v.picklist(['FLEXRS_UNSPECIFIED', 'FLEXRS_SPEED_OPTIMIZED', 'FLEXRS_COST_OPTIMIZED']),
        v.description('Which Flexible Resource Scheduling mode to run in.'),
      ),
      internalExperiments: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description('Experimental settings.'),
      ),
      sdkPipelineOptions: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'The Cloud Dataflow SDK pipeline options specified by the user. These options are passed through the service and are used to recreate the SDK pipeline options on the worker in a language agnostic and platform independent way.',
        ),
      ),
      serviceAccountEmail: v.pipe(
        v.string(),
        v.description('Identity to run virtual machines as. Defaults to the default account.'),
      ),
      serviceKmsKeyName: v.pipe(
        v.string(),
        v.description(
          'If set, contains the Cloud KMS key identifier used to encrypt data at rest, AKA a Customer Managed Encryption Key (CMEK). Format: projects/PROJECT_ID/locations/LOCATION/keyRings/KEY_RING/cryptoKeys/KEY',
        ),
      ),
      serviceOptions: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of service options to enable. This field should be used for service related experiments only. These experiments, when graduating to GA, should be replaced by dedicated fields or become default (i.e. always on).',
        ),
      ),
      shuffleMode: v.pipe(
        v.picklist(['SHUFFLE_MODE_UNSPECIFIED', 'VM_BASED', 'SERVICE_BASED']),
        v.description('Output only. The shuffle mode used for the job.'),
        v.metadata({ readOnly: true }),
      ),
      tempStoragePrefix: v.pipe(
        v.string(),
        v.description(
          'The prefix of the resources the system should use for temporary storage. The system will append the suffix "/temp-{JOBNAME} to this resource prefix, where {JOBNAME} is the value of the job_name field. The resulting bucket and object prefix is used as the prefix of the resources used to store temporary data needed during the job execution. NOTE: This will override the value in taskrunner_settings. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
        ),
      ),
      userAgent: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('A description of the process that generated the request.'),
      ),
      version: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'A structure describing which components and their versions of the service are required in order to run the job.',
        ),
      ),
      workerPools: v.pipe(
        v.array(WorkerPoolSchema),
        v.description(
          'The worker pools. At least one "harness" worker pool must be specified in order for the job to have workers.',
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
          'The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane\'s region is chosen based on available capacity.',
        ),
      ),
    }),
  ),
  v.description('Describes the environment in which a Dataflow Job runs.'),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const ExecutionStageStateSchema = v.pipe(
  v.partial(
    v.object({
      currentStateTime: v.pipe(
        v.string(),
        v.description('The time at which the stage transitioned to this state.'),
      ),
      executionStageName: v.pipe(v.string(), v.description('The name of the execution stage.')),
      executionStageState: v.pipe(
        v.picklist([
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
        ]),
        v.description('Executions stage states allow the same set of values as JobState.'),
      ),
    }),
  ),
  v.description('A message describing the state of a particular execution stage.'),
)

export type ExecutionStageState = v.InferOutput<typeof ExecutionStageStateSchema>

export const StageSourceSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Dataflow service generated name for this source.')),
      originalTransformOrCollection: v.pipe(
        v.string(),
        v.description(
          'User name for the original user transform or collection with which this source is most closely associated.',
        ),
      ),
      sizeBytes: v.pipe(v.string(), v.description('Size of the source, if measurable.')),
      userName: v.pipe(
        v.string(),
        v.description('Human-readable name for this source; may be user or system generated.'),
      ),
    }),
  ),
  v.description('Description of an input or output of an execution stage.'),
)

export type StageSource = v.InferOutput<typeof StageSourceSchema>

export const ExecutionStageSummarySchema = v.pipe(
  v.partial(
    v.object({
      componentSource: v.pipe(
        v.array(ComponentSourceSchema),
        v.description('Collections produced and consumed by component transforms of this stage.'),
      ),
      componentTransform: v.pipe(
        v.array(ComponentTransformSchema),
        v.description('Transforms that comprise this execution stage.'),
      ),
      id: v.pipe(v.string(), v.description('Dataflow service generated id for this stage.')),
      inputSource: v.pipe(
        v.array(StageSourceSchema),
        v.description('Input sources for this stage.'),
      ),
      kind: v.pipe(
        v.picklist([
          'UNKNOWN_KIND',
          'PAR_DO_KIND',
          'GROUP_BY_KEY_KIND',
          'FLATTEN_KIND',
          'READ_KIND',
          'WRITE_KIND',
          'CONSTANT_KIND',
          'SINGLETON_KIND',
          'SHUFFLE_KIND',
        ]),
        v.description('Type of transform this stage is executing.'),
      ),
      name: v.pipe(v.string(), v.description('Dataflow service generated name for this stage.')),
      outputSource: v.pipe(
        v.array(StageSourceSchema),
        v.description('Output sources for this stage.'),
      ),
      prerequisiteStage: v.pipe(
        v.array(v.string()),
        v.description('Other stages that must complete before this stage can run.'),
      ),
    }),
  ),
  v.description(
    'Description of the composing transforms, names/ids, and input/outputs of a stage of execution. Some composing transforms and sources may have been generated by the Dataflow service during execution planning.',
  ),
)

export type ExecutionStageSummary = v.InferOutput<typeof ExecutionStageSummarySchema>

export const FailedLocationSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that failed to respond.',
        ),
      ),
    }),
  ),
  v.description(
    'Indicates which [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) failed to respond to a request for data.',
  ),
)

export type FailedLocation = v.InferOutput<typeof FailedLocationSchema>

export const FileIODetailsSchema = v.pipe(
  v.partial(
    v.object({
      filePattern: v.pipe(
        v.string(),
        v.description('File Pattern used to access files by the connector.'),
      ),
    }),
  ),
  v.description('Metadata for a File connector used by the job.'),
)

export type FileIODetails = v.InferOutput<typeof FileIODetailsSchema>

export const InstructionInputSchema = v.pipe(
  v.partial(
    v.object({
      outputNum: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The output index (origin zero) within the producer.'),
      ),
      producerInstructionIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "The index (origin zero) of the parallel instruction that produces the output to be consumed by this input. This index is relative to the list of instructions in this input's instruction's containing MapTask.",
        ),
      ),
    }),
  ),
  v.description(
    'An input of an instruction, as a reference to an output of a producer instruction.',
  ),
)

export type InstructionInput = v.InferOutput<typeof InstructionInputSchema>

export const FlattenInstructionSchema = v.pipe(
  v.partial(
    v.object({
      inputs: v.pipe(
        v.array(InstructionInputSchema),
        v.description('Describes the inputs to the flatten instruction.'),
      ),
    }),
  ),
  v.description('An instruction that copies its inputs (zero or more) to its (single) output.'),
)

export type FlattenInstruction = v.InferOutput<typeof FlattenInstructionSchema>

export const GetDebugConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      componentId: v.pipe(
        v.string(),
        v.description('The internal component id for which debug configuration is requested.'),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job specified by job_id.',
        ),
      ),
      workerId: v.pipe(v.string(), v.description('The worker id, i.e., VM hostname.')),
    }),
  ),
  v.description('Request to get updated debug configuration for component.'),
)

export type GetDebugConfigRequest = v.InferOutput<typeof GetDebugConfigRequestSchema>

export const GetDebugConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      config: v.pipe(
        v.string(),
        v.description('The encoded debug configuration for the requested component.'),
      ),
    }),
  ),
  v.description('Response to a get debug configuration request.'),
)

export type GetDebugConfigResponse = v.InferOutput<typeof GetDebugConfigResponseSchema>

export const RuntimeMetadataSchema = v.pipe(
  v.partial(
    v.object({
      parameters: v.pipe(
        v.array(ParameterMetadataSchema),
        v.description('The parameters for the template.'),
      ),
      sdkInfo: v.pipe(SDKInfoSchema, v.description('SDK Info for the template.')),
    }),
  ),
  v.description('RuntimeMetadata describing a runtime environment.'),
)

export type RuntimeMetadata = v.InferOutput<typeof RuntimeMetadataSchema>

export const StatusSchema = v.pipe(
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

export type Status = v.InferOutput<typeof StatusSchema>

export const GetTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      metadata: v.pipe(
        TemplateMetadataSchema,
        v.description(
          'The template metadata describing the template name, available parameters, etc.',
        ),
      ),
      runtimeMetadata: v.pipe(
        RuntimeMetadataSchema,
        v.description('Describes the runtime metadata with SDKInfo and available parameters.'),
      ),
      status: v.pipe(
        StatusSchema,
        v.description(
          'The status of the get template request. Any problems with the request will be indicated in the error_details.',
        ),
      ),
      templateType: v.pipe(
        v.picklist(['UNKNOWN', 'LEGACY', 'FLEX']),
        v.description('Template Type.'),
      ),
    }),
  ),
  v.description('The response to a GetTemplate request.'),
)

export type GetTemplateResponse = v.InferOutput<typeof GetTemplateResponseSchema>

export const HotKeyInfoSchema = v.pipe(
  v.partial(
    v.object({
      hotKeyAge: v.pipe(
        v.string(),
        v.description('The age of the hot key measured from when it was first detected.'),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'A detected hot key that is causing limited parallelism. This field will be populated only if the following flag is set to true: "--enable_hot_key_logging".',
        ),
      ),
      keyTruncated: v.pipe(
        v.boolean(),
        v.description(
          'If true, then the above key is truncated and cannot be deserialized. This occurs if the key above is populated and the key size is >5MB.',
        ),
      ),
    }),
  ),
  v.description('Information about a hot key.'),
)

export type HotKeyInfo = v.InferOutput<typeof HotKeyInfoSchema>

export const HotKeyDebuggingInfoSchema = v.pipe(
  v.partial(
    v.object({
      detectedHotKeys: v.pipe(
        v.record(v.string(), HotKeyInfoSchema),
        v.description(
          'Debugging information for each detected hot key. Keyed by a hash of the key.',
        ),
      ),
    }),
  ),
  v.description('Information useful for debugging a hot key detection.'),
)

export type HotKeyDebuggingInfo = v.InferOutput<typeof HotKeyDebuggingInfoSchema>

export const HotKeyDetectionSchema = v.pipe(
  v.partial(
    v.object({
      hotKeyAge: v.pipe(
        v.string(),
        v.description('The age of the hot key measured from when it was first detected.'),
      ),
      systemName: v.pipe(
        v.string(),
        v.description(
          'System-defined name of the step containing this hot key. Unique across the workflow.',
        ),
      ),
      userStepName: v.pipe(
        v.string(),
        v.description('User-provided name of the step that contains this hot key.'),
      ),
    }),
  ),
  v.description('Proto describing a hot key detected on a given WorkItem.'),
)

export type HotKeyDetection = v.InferOutput<typeof HotKeyDetectionSchema>

export const InstructionOutputSchema = v.pipe(
  v.partial(
    v.object({
      codec: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('The codec to use to encode data being written via this output.'),
      ),
      name: v.pipe(v.string(), v.description('The user-provided name of this output.')),
      onlyCountKeyBytes: v.pipe(
        v.boolean(),
        v.description(
          'For system-generated byte and mean byte metrics, certain instructions should only report the key size.',
        ),
      ),
      onlyCountValueBytes: v.pipe(
        v.boolean(),
        v.description(
          'For system-generated byte and mean byte metrics, certain instructions should only report the value size.',
        ),
      ),
      originalName: v.pipe(
        v.string(),
        v.description(
          'System-defined name for this output in the original workflow graph. Outputs that do not contribute to an original instruction do not set this.',
        ),
      ),
      systemName: v.pipe(
        v.string(),
        v.description('System-defined name of this output. Unique across the workflow.'),
      ),
    }),
  ),
  v.description('An output of an instruction.'),
)

export type InstructionOutput = v.InferOutput<typeof InstructionOutputSchema>

export const JobExecutionStageInfoSchema = v.pipe(
  v.partial(
    v.object({
      stepName: v.pipe(
        v.array(v.string()),
        v.description(
          'The steps associated with the execution stage. Note that stages may have several steps, and that a given step might be run by more than one stage.',
        ),
      ),
    }),
  ),
  v.description(
    'Contains information about how a particular google.dataflow.v1beta3.Step will be executed.',
  ),
)

export type JobExecutionStageInfo = v.InferOutput<typeof JobExecutionStageInfoSchema>

export const JobExecutionInfoSchema = v.pipe(
  v.partial(
    v.object({
      stages: v.pipe(
        v.record(v.string(), JobExecutionStageInfoSchema),
        v.description('A mapping from each stage to the information about that stage.'),
      ),
    }),
  ),
  v.description(
    "Additional information about how a Cloud Dataflow job will be executed that isn't contained in the submitted job.",
  ),
)

export type JobExecutionInfo = v.InferOutput<typeof JobExecutionInfoSchema>

export const PubSubIODetailsSchema = v.pipe(
  v.partial(
    v.object({
      subscription: v.pipe(v.string(), v.description('Subscription used in the connection.')),
      topic: v.pipe(v.string(), v.description('Topic accessed in the connection.')),
    }),
  ),
  v.description('Metadata for a Pub/Sub connector used by the job.'),
)

export type PubSubIODetails = v.InferOutput<typeof PubSubIODetailsSchema>

export const SdkVersionSchema = v.pipe(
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

export type SdkVersion = v.InferOutput<typeof SdkVersionSchema>

export const SpannerIODetailsSchema = v.pipe(
  v.partial(
    v.object({
      databaseId: v.pipe(v.string(), v.description('DatabaseId accessed in the connection.')),
      instanceId: v.pipe(v.string(), v.description('InstanceId accessed in the connection.')),
      projectId: v.pipe(v.string(), v.description('ProjectId accessed in the connection.')),
    }),
  ),
  v.description('Metadata for a Spanner connector used by the job.'),
)

export type SpannerIODetails = v.InferOutput<typeof SpannerIODetailsSchema>

export const JobMetadataSchema = v.pipe(
  v.partial(
    v.object({
      bigTableDetails: v.pipe(
        v.array(BigTableIODetailsSchema),
        v.description('Identification of a Cloud Bigtable source used in the Dataflow job.'),
      ),
      bigqueryDetails: v.pipe(
        v.array(BigQueryIODetailsSchema),
        v.description('Identification of a BigQuery source used in the Dataflow job.'),
      ),
      datastoreDetails: v.pipe(
        v.array(DatastoreIODetailsSchema),
        v.description('Identification of a Datastore source used in the Dataflow job.'),
      ),
      fileDetails: v.pipe(
        v.array(FileIODetailsSchema),
        v.description('Identification of a File source used in the Dataflow job.'),
      ),
      pubsubDetails: v.pipe(
        v.array(PubSubIODetailsSchema),
        v.description('Identification of a Pub/Sub source used in the Dataflow job.'),
      ),
      sdkVersion: v.pipe(SdkVersionSchema, v.description('The SDK version used to run the job.')),
      spannerDetails: v.pipe(
        v.array(SpannerIODetailsSchema),
        v.description('Identification of a Spanner source used in the Dataflow job.'),
      ),
      userDisplayProperties: v.pipe(
        v.record(v.string(), v.string()),
        v.description('List of display properties to help UI filter jobs.'),
      ),
    }),
  ),
  v.description(
    'Metadata available primarily for filtering jobs. Will be included in the ListJob response and Job SUMMARY view.',
  ),
)

export type JobMetadata = v.InferOutput<typeof JobMetadataSchema>

export const TransformSummarySchema = v.pipe(
  v.partial(
    v.object({
      displayData: v.pipe(
        v.array(DisplayDataSchema),
        v.description('Transform-specific display data.'),
      ),
      id: v.pipe(v.string(), v.description('SDK generated id of this transform instance.')),
      inputCollectionName: v.pipe(
        v.array(v.string()),
        v.description('User names for all collection inputs to this transform.'),
      ),
      kind: v.pipe(
        v.picklist([
          'UNKNOWN_KIND',
          'PAR_DO_KIND',
          'GROUP_BY_KEY_KIND',
          'FLATTEN_KIND',
          'READ_KIND',
          'WRITE_KIND',
          'CONSTANT_KIND',
          'SINGLETON_KIND',
          'SHUFFLE_KIND',
        ]),
        v.description('Type of transform.'),
      ),
      name: v.pipe(v.string(), v.description('User provided name for this transform instance.')),
      outputCollectionName: v.pipe(
        v.array(v.string()),
        v.description('User names for all collection outputs to this transform.'),
      ),
    }),
  ),
  v.description('Description of the type, names/ids, and input/outputs for a transform.'),
)

export type TransformSummary = v.InferOutput<typeof TransformSummarySchema>

export const PipelineDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      displayData: v.pipe(
        v.array(DisplayDataSchema),
        v.description('Pipeline level display data.'),
      ),
      executionPipelineStage: v.pipe(
        v.array(ExecutionStageSummarySchema),
        v.description('Description of each stage of execution of the pipeline.'),
      ),
      originalPipelineTransform: v.pipe(
        v.array(TransformSummarySchema),
        v.description(
          'Description of each transform in the pipeline and collections between them.',
        ),
      ),
      stepNamesHash: v.pipe(
        v.string(),
        v.description(
          'A hash value of the submitted pipeline portable graph step names if exists.',
        ),
      ),
    }),
  ),
  v.description(
    'A descriptive representation of submitted pipeline as well as the executed form. This data is provided by the Dataflow service for ease of visualizing the pipeline and interpreting Dataflow provided metrics.',
  ),
)

export type PipelineDescription = v.InferOutput<typeof PipelineDescriptionSchema>

export const StepSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(v.string(), v.description('The kind of step in the Cloud Dataflow job.')),
      name: v.pipe(
        v.string(),
        v.description(
          'The name that identifies the step. This must be unique for each step with respect to all other steps in the Cloud Dataflow job.',
        ),
      ),
      properties: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'Named properties associated with the step. Each kind of predefined step has its own required set of properties. Must be provided on Create. Only retrieved with JOB_VIEW_ALL.',
        ),
      ),
    }),
  ),
  v.description(
    "Defines a particular step within a Cloud Dataflow job. A job consists of multiple steps, each of which performs some specific operation as part of the overall job. Data is typically passed from one step to another as part of the job. **Note:** The properties of this object are not stable and might change. Here's an example of a sequence of steps which together implement a Map-Reduce job: * Read a collection of data from some source, parsing the collection's elements. * Validate the elements. * Apply a user-defined function to map each element to some value and extract an element-specific key value. * Group elements with the same key into a single element with that key, transforming a multiply-keyed collection into a uniquely-keyed collection. * Write the elements out to some data sink. Note that the Cloud Dataflow service may be used to run many different types of jobs, not just Map-Reduce.",
  ),
)

export type Step = v.InferOutput<typeof StepSchema>

export const JobSchema = v.pipe(
  v.partial(
    v.object({
      clientRequestId: v.pipe(
        v.string(),
        v.description(
          "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description(
          'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
        ),
      ),
      createdFromSnapshotId: v.pipe(
        v.string(),
        v.description(
          "If this is specified, the job's initial state is populated from the given snapshot.",
        ),
      ),
      currentState: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
        ),
      ),
      currentStateTime: v.pipe(
        v.string(),
        v.description('The timestamp associated with the current state.'),
      ),
      environment: v.pipe(EnvironmentSchema, v.description('The environment for the job.')),
      executionInfo: v.pipe(JobExecutionInfoSchema, v.description('Deprecated.')),
      id: v.pipe(
        v.string(),
        v.description(
          'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
        ),
      ),
      jobMetadata: v.pipe(
        JobMetadataSchema,
        v.description(
          'This field is populated by the Dataflow service to support filtering jobs by the metadata values provided here. Populated for ListJobs and all GetJob views SUMMARY and higher.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains this job.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
        ),
      ),
      pipelineDescription: v.pipe(
        PipelineDescriptionSchema,
        v.description(
          'Preliminary field: The format of this data may change at any time. A description of the user pipeline and stages through which it is executed. Created by Cloud Dataflow service. Only retrieved with JOB_VIEW_DESCRIPTION or JOB_VIEW_ALL.',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('The ID of the Cloud Platform project that the job belongs to.'),
      ),
      replaceJobId: v.pipe(
        v.string(),
        v.description(
          'If this job is an update of an existing job, this field is the job ID of the job it replaced. When sending a `CreateJobRequest`, you can update a job by specifying it here. The job named here is stopped, and its intermediate state is transferred to this job.',
        ),
      ),
      replacedByJobId: v.pipe(
        v.string(),
        v.description(
          'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
        ),
      ),
      requestedState: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
        ),
      ),
      satisfiesPzs: v.pipe(
        v.boolean(),
        v.description(
          'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
        ),
      ),
      stageStates: v.pipe(
        v.array(ExecutionStageStateSchema),
        v.description(
          'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
        ),
      ),
      steps: v.pipe(
        v.array(StepSchema),
        v.description(
          'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
        ),
      ),
      stepsLocation: v.pipe(
        v.string(),
        v.description('The Cloud Storage location where the steps are stored.'),
      ),
      tempFiles: v.pipe(
        v.array(v.string()),
        v.description(
          'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
        ),
      ),
      transformNameMapping: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
        ),
      ),
      type: v.pipe(
        v.picklist(['JOB_TYPE_UNKNOWN', 'JOB_TYPE_BATCH', 'JOB_TYPE_STREAMING']),
        v.description('The type of Cloud Dataflow job.'),
      ),
    }),
  ),
  v.description(
    'Defines a job to be run by the Cloud Dataflow service. Do not enter confidential information when you supply string values using the API.',
  ),
)

export type Job = v.InferOutput<typeof JobSchema>

export const MetricStructuredNameSchema = v.pipe(
  v.partial(
    v.object({
      context: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          "Zero or more labeled fields which identify the part of the job this metric is associated with, such as the name of a step or collection. For example, built-in counters associated with steps will have context['step'] = . Counters associated with PCollections in the SDK will have context['pcollection'] = .",
        ),
      ),
      name: v.pipe(v.string(), v.description('Worker-defined metric name.')),
      origin: v.pipe(
        v.string(),
        v.description(
          'Origin (namespace) of metric name. May be blank for user-define metrics; will be "dataflow" for metrics defined by the Dataflow service or SDK.',
        ),
      ),
    }),
  ),
  v.description('Identifies a metric, by describing the source which generated the metric.'),
)

export type MetricStructuredName = v.InferOutput<typeof MetricStructuredNameSchema>

export const MetricUpdateSchema = v.pipe(
  v.partial(
    v.object({
      cumulative: v.pipe(
        v.boolean(),
        v.description(
          'True if this metric is reported as the total cumulative aggregate value accumulated since the worker started working on this WorkItem. By default this is false, indicating that this metric is reported as a delta that is not associated with any WorkItem.',
        ),
      ),
      distribution: v.pipe(
        v.any(),
        v.description('A struct value describing properties of a distribution of numeric values.'),
      ),
      gauge: v.pipe(
        v.any(),
        v.description(
          'A struct value describing properties of a Gauge. Metrics of gauge type show the value of a metric across time, and is aggregated based on the newest value.',
        ),
      ),
      internal: v.pipe(
        v.any(),
        v.description('Worker-computed aggregate value for internal use by the Dataflow service.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Metric aggregation kind. The possible metric aggregation kinds are "Sum", "Max", "Min", "Mean", "Set", "And", "Or", and "Distribution". The specified aggregation kind is case-insensitive. If omitted, this is not an aggregated value but instead a single metric sample value.',
        ),
      ),
      meanCount: v.pipe(
        v.any(),
        v.description(
          'Worker-computed aggregate value for the "Mean" aggregation kind. This holds the count of the aggregated values and is used in combination with mean_sum above to obtain the actual mean aggregate value. The only possible value type is Long.',
        ),
      ),
      meanSum: v.pipe(
        v.any(),
        v.description(
          'Worker-computed aggregate value for the "Mean" aggregation kind. This holds the sum of the aggregated values and is used in combination with mean_count below to obtain the actual mean aggregate value. The only possible value types are Long and Double.',
        ),
      ),
      name: v.pipe(MetricStructuredNameSchema, v.description('Name of the metric.')),
      scalar: v.pipe(
        v.any(),
        v.description(
          'Worker-computed aggregate value for aggregation kinds "Sum", "Max", "Min", "And", and "Or". The possible value types are Long, Double, and Boolean.',
        ),
      ),
      set: v.pipe(
        v.any(),
        v.description(
          'Worker-computed aggregate value for the "Set" aggregation kind. The only possible value type is a list of Values whose type can be Long, Double, or String, according to the metric\'s type. All Values in the list must be of the same type.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Timestamp associated with the metric value. Optional when workers are reporting work progress; it will be filled in responses from the metrics API.',
        ),
      ),
    }),
  ),
  v.description('Describes the state of a metric.'),
)

export type MetricUpdate = v.InferOutput<typeof MetricUpdateSchema>

export const PointSchema = v.pipe(
  v.partial(
    v.object({
      time: v.pipe(v.string(), v.description('The timestamp of the point.')),
      value: v.pipe(v.number(), v.description('The value of the point.')),
    }),
  ),
  v.description('A point in the timeseries.'),
)

export type Point = v.InferOutput<typeof PointSchema>

export const ProgressTimeseriesSchema = v.pipe(
  v.partial(
    v.object({
      currentProgress: v.pipe(
        v.number(),
        v.description('The current progress of the component, in the range [0,1].'),
      ),
      dataPoints: v.pipe(
        v.array(PointSchema),
        v.description('History of progress for the component. Points are sorted by time.'),
      ),
    }),
  ),
  v.description('Information about the progress of some component of job execution.'),
)

export type ProgressTimeseries = v.InferOutput<typeof ProgressTimeseriesSchema>

export const StragglerDebuggingInfoSchema = v.pipe(
  v.partial(
    v.object({
      hotKey: v.pipe(HotKeyDebuggingInfoSchema, v.description('Hot key debugging details.')),
    }),
  ),
  v.description(
    'Information useful for debugging a straggler. Each type will provide specialized debugging information relevant for a particular cause. The StragglerDebuggingInfo will be 1:1 mapping to the StragglerCause enum.',
  ),
)

export type StragglerDebuggingInfo = v.InferOutput<typeof StragglerDebuggingInfoSchema>

export const StragglerInfoSchema = v.pipe(
  v.partial(
    v.object({
      causes: v.pipe(
        v.record(v.string(), StragglerDebuggingInfoSchema),
        v.description(
          'The straggler causes, keyed by the string representation of the StragglerCause enum and contains specialized debugging information for each straggler cause.',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('The time when the work item attempt became a straggler.'),
      ),
    }),
  ),
  v.description('Information useful for straggler identification and debugging.'),
)

export type StragglerInfo = v.InferOutput<typeof StragglerInfoSchema>

export const StreamingStragglerInfoSchema = v.pipe(
  v.partial(
    v.object({
      dataWatermarkLag: v.pipe(
        v.string(),
        v.description('The event-time watermark lag at the time of the straggler detection.'),
      ),
      endTime: v.pipe(v.string(), v.description('End time of this straggler.')),
      startTime: v.pipe(v.string(), v.description('Start time of this straggler.')),
      systemWatermarkLag: v.pipe(
        v.string(),
        v.description('The system watermark lag at the time of the straggler detection.'),
      ),
      workerName: v.pipe(
        v.string(),
        v.description('Name of the worker where the straggler was detected.'),
      ),
    }),
  ),
  v.description('Information useful for streaming straggler identification and debugging.'),
)

export type StreamingStragglerInfo = v.InferOutput<typeof StreamingStragglerInfoSchema>

export const StragglerSchema = v.pipe(
  v.partial(
    v.object({
      batchStraggler: v.pipe(
        StragglerInfoSchema,
        v.description('Batch straggler identification and debugging information.'),
      ),
      streamingStraggler: v.pipe(
        StreamingStragglerInfoSchema,
        v.description('Streaming straggler identification and debugging information.'),
      ),
    }),
  ),
  v.description('Information for a straggler.'),
)

export type Straggler = v.InferOutput<typeof StragglerSchema>

export const StragglerSummarySchema = v.pipe(
  v.partial(
    v.object({
      recentStragglers: v.pipe(
        v.array(StragglerSchema),
        v.description('The most recent stragglers.'),
      ),
      stragglerCauseCount: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Aggregated counts of straggler causes, keyed by the string representation of the StragglerCause enum.',
        ),
      ),
      totalStragglerCount: v.pipe(v.string(), v.description('The total count of stragglers.')),
    }),
  ),
  v.description('Summarized straggler identification details.'),
)

export type StragglerSummary = v.InferOutput<typeof StragglerSummarySchema>

export const StageSummarySchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description(
          'End time of this stage. If the work item is completed, this is the actual end time of the stage. Otherwise, it is the predicted end time.',
        ),
      ),
      metrics: v.pipe(v.array(MetricUpdateSchema), v.description('Metrics for this stage.')),
      progress: v.pipe(
        ProgressTimeseriesSchema,
        v.description('Progress for this stage. Only applicable to Batch jobs.'),
      ),
      stageId: v.pipe(v.string(), v.description('ID of this stage')),
      startTime: v.pipe(v.string(), v.description('Start time of this stage.')),
      state: v.pipe(
        v.picklist([
          'EXECUTION_STATE_UNKNOWN',
          'EXECUTION_STATE_NOT_STARTED',
          'EXECUTION_STATE_RUNNING',
          'EXECUTION_STATE_SUCCEEDED',
          'EXECUTION_STATE_FAILED',
          'EXECUTION_STATE_CANCELLED',
        ]),
        v.description('State of this stage.'),
      ),
      stragglerSummary: v.pipe(
        StragglerSummarySchema,
        v.description('Straggler summary for this stage.'),
      ),
    }),
  ),
  v.description('Information about a particular execution stage of a job.'),
)

export type StageSummary = v.InferOutput<typeof StageSummarySchema>

export const JobExecutionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If present, this response does not contain all requested tasks. To obtain the next page of results, repeat the request with page_token set to this value.',
        ),
      ),
      stages: v.pipe(
        v.array(StageSummarySchema),
        v.description('The stages of the job execution.'),
      ),
    }),
  ),
  v.description('Information about the execution of a job.'),
)

export type JobExecutionDetails = v.InferOutput<typeof JobExecutionDetailsSchema>

export const JobMessageSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('Deprecated.')),
      messageImportance: v.pipe(
        v.picklist([
          'JOB_MESSAGE_IMPORTANCE_UNKNOWN',
          'JOB_MESSAGE_DEBUG',
          'JOB_MESSAGE_DETAILED',
          'JOB_MESSAGE_BASIC',
          'JOB_MESSAGE_WARNING',
          'JOB_MESSAGE_ERROR',
        ]),
        v.description('Importance level of the message.'),
      ),
      messageText: v.pipe(v.string(), v.description('The text of the message.')),
      time: v.pipe(v.string(), v.description('The timestamp of the message.')),
    }),
  ),
  v.description('A particular message pertaining to a Dataflow job.'),
)

export type JobMessage = v.InferOutput<typeof JobMessageSchema>

export const JobMetricsSchema = v.pipe(
  v.partial(
    v.object({
      metricTime: v.pipe(
        v.string(),
        v.description('Timestamp as of which metric values are current.'),
      ),
      metrics: v.pipe(v.array(MetricUpdateSchema), v.description('All metrics for this job.')),
    }),
  ),
  v.description(
    'JobMetrics contains a collection of metrics describing the detailed progress of a Dataflow job. Metrics correspond to user-defined and system-defined metrics in the job. For more information, see [Dataflow job metrics] (https://cloud.google.com/dataflow/docs/guides/using-monitoring-intf). This resource captures only the most recent values of each metric; time-series data can be queried for them (under the same metric names) from Cloud Monitoring.',
  ),
)

export type JobMetrics = v.InferOutput<typeof JobMetricsSchema>

export const KeyRangeDataDiskAssignmentSchema = v.pipe(
  v.partial(
    v.object({
      dataDisk: v.pipe(
        v.string(),
        v.description(
          'The name of the data disk where data for this range is stored. This name is local to the Google Cloud Platform project and uniquely identifies the disk within that project, for example "myproject-1014-104817-4c2-harness-0-disk-1".',
        ),
      ),
      end: v.pipe(v.string(), v.description('The end (exclusive) of the key range.')),
      start: v.pipe(v.string(), v.description('The start (inclusive) of the key range.')),
    }),
  ),
  v.description(
    'Data disk assignment information for a specific key-range of a sharded computation. Currently we only support UTF-8 character splits to simplify encoding into JSON.',
  ),
)

export type KeyRangeDataDiskAssignment = v.InferOutput<typeof KeyRangeDataDiskAssignmentSchema>

export const LaunchFlexTemplateParameterSchema = v.pipe(
  v.partial(
    v.object({
      containerSpec: v.pipe(
        ContainerSpecSchema,
        v.description('Spec about the container image to launch.'),
      ),
      containerSpecGcsPath: v.pipe(
        v.string(),
        v.description(
          'Cloud Storage path to a file with json serialized ContainerSpec as content.',
        ),
      ),
      environment: v.pipe(
        FlexTemplateRuntimeEnvironmentSchema,
        v.description('The runtime environment for the FlexTemplate job'),
      ),
      jobName: v.pipe(
        v.string(),
        v.description(
          'Required. The job name to use for the created job. For update job request, job name should be same as the existing running job.',
        ),
      ),
      launchOptions: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Launch options for this flex template job. This is a common set of options across languages and templates. This should not be used to pass job parameters.',
        ),
      ),
      parameters: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The parameters for FlexTemplate. Ex. {"num_workers":"5"}'),
      ),
      transformNameMappings: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Use this to pass transform_name_mappings for streaming update jobs. Ex:{"oldTransformName":"newTransformName",...}\'',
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
  v.description('Launch FlexTemplate Parameter.'),
)

export type LaunchFlexTemplateParameter = v.InferOutput<typeof LaunchFlexTemplateParameterSchema>

export const LaunchFlexTemplateRequestSchema = v.pipe(
  v.partial(
    v.object({
      launchParameter: v.pipe(
        LaunchFlexTemplateParameterSchema,
        v.description('Required. Parameter to launch a job form Flex Template.'),
      ),
      validateOnly: v.pipe(
        v.boolean(),
        v.description(
          'If true, the request is validated but not actually executed. Defaults to false.',
        ),
      ),
    }),
  ),
  v.description('A request to launch a Cloud Dataflow job from a FlexTemplate.'),
)

export type LaunchFlexTemplateRequest = v.InferOutput<typeof LaunchFlexTemplateRequestSchema>

export const LaunchFlexTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      job: v.pipe(
        JobSchema,
        v.description(
          'The job that was launched, if the request was not a dry run and the job was successfully launched.',
        ),
      ),
    }),
  ),
  v.description('Response to the request to launch a job from Flex Template.'),
)

export type LaunchFlexTemplateResponse = v.InferOutput<typeof LaunchFlexTemplateResponseSchema>

export const LaunchTemplateParametersSchema = v.pipe(
  v.partial(
    v.object({
      environment: v.pipe(
        RuntimeEnvironmentSchema,
        v.description('The runtime environment for the job.'),
      ),
      jobName: v.pipe(
        v.string(),
        v.description(
          'Required. The job name to use for the created job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
        ),
      ),
      parameters: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The runtime parameters to pass to the job.'),
      ),
      transformNameMapping: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Only applicable when updating a pipeline. Map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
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
  v.description(
    'Parameters to provide to the template being launched. Note that the [metadata in the pipeline code] (https://cloud.google.com/dataflow/docs/guides/templates/creating-templates#metadata) determines which runtime parameters are valid.',
  ),
)

export type LaunchTemplateParameters = v.InferOutput<typeof LaunchTemplateParametersSchema>

export const LaunchTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      job: v.pipe(
        JobSchema,
        v.description(
          'The job that was launched, if the request was not a dry run and the job was successfully launched.',
        ),
      ),
    }),
  ),
  v.description('Response to the request to launch a template.'),
)

export type LaunchTemplateResponse = v.InferOutput<typeof LaunchTemplateResponseSchema>

export const LeaseWorkItemRequestSchema = v.pipe(
  v.partial(
    v.object({
      currentWorkerTime: v.pipe(v.string(), v.description('The current timestamp at the worker.')),
      location: v.pipe(
        v.string(),
        v.description(
          "The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the WorkItem's job.",
        ),
      ),
      requestedLeaseDuration: v.pipe(v.string(), v.description('The initial lease period.')),
      unifiedWorkerRequest: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description('Untranslated bag-of-bytes WorkRequest from UnifiedWorker.'),
      ),
      workItemTypes: v.pipe(v.array(v.string()), v.description('Filter for WorkItem type.')),
      workerCapabilities: v.pipe(
        v.array(v.string()),
        v.description(
          'Worker capabilities. WorkItems might be limited to workers with specific capabilities.',
        ),
      ),
      workerId: v.pipe(
        v.string(),
        v.description(
          'Identifies the worker leasing work -- typically the ID of the virtual machine running the worker.',
        ),
      ),
    }),
  ),
  v.description('Request to lease WorkItems.'),
)

export type LeaseWorkItemRequest = v.InferOutput<typeof LeaseWorkItemRequestSchema>

export const MultiOutputInfoSchema = v.pipe(
  v.partial(
    v.object({
      tag: v.pipe(
        v.string(),
        v.description(
          'The id of the tag the user code will emit to this output by; this should correspond to the tag of some SideInputInfo.',
        ),
      ),
    }),
  ),
  v.description('Information about an output of a multi-output DoFn.'),
)

export type MultiOutputInfo = v.InferOutput<typeof MultiOutputInfoSchema>

export const SideInputInfoSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('How to interpret the source element(s) as a side input value.'),
      ),
      sources: v.pipe(
        v.array(SourceSchema),
        v.description(
          'The source(s) to read element(s) from to get the value of this side input. If more than one source, then the elements are taken from the sources, in the specified order if order matters. At least one source is required.',
        ),
      ),
      tag: v.pipe(
        v.string(),
        v.description(
          'The id of the tag the user code will access this side input by; this should correspond to the tag of some MultiOutputInfo.',
        ),
      ),
    }),
  ),
  v.description('Information about a side input of a DoFn or an input of a SeqDoFn.'),
)

export type SideInputInfo = v.InferOutput<typeof SideInputInfoSchema>

export const ParDoInstructionSchema = v.pipe(
  v.partial(
    v.object({
      input: v.pipe(InstructionInputSchema, v.description('The input.')),
      multiOutputInfos: v.pipe(
        v.array(MultiOutputInfoSchema),
        v.description('Information about each of the outputs, if user_fn is a MultiDoFn.'),
      ),
      numOutputs: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of outputs.'),
      ),
      sideInputs: v.pipe(v.array(SideInputInfoSchema), v.description('Zero or more side inputs.')),
      userFn: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('The user function to invoke.'),
      ),
    }),
  ),
  v.description(
    'An instruction that does a ParDo operation. Takes one main input and zero or more side inputs, and produces zero or more outputs. Runs user code.',
  ),
)

export type ParDoInstruction = v.InferOutput<typeof ParDoInstructionSchema>

export const PartialGroupByKeyInstructionSchema = v.pipe(
  v.partial(
    v.object({
      input: v.pipe(
        InstructionInputSchema,
        v.description('Describes the input to the partial group-by-key instruction.'),
      ),
      inputElementCodec: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('The codec to use for interpreting an element in the input PTable.'),
      ),
      originalCombineValuesInputStoreName: v.pipe(
        v.string(),
        v.description(
          'If this instruction includes a combining function this is the name of the intermediate store between the GBK and the CombineValues.',
        ),
      ),
      originalCombineValuesStepName: v.pipe(
        v.string(),
        v.description(
          'If this instruction includes a combining function, this is the name of the CombineValues instruction lifted into this instruction.',
        ),
      ),
      sideInputs: v.pipe(v.array(SideInputInfoSchema), v.description('Zero or more side inputs.')),
      valueCombiningFn: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('The value combining function to invoke.'),
      ),
    }),
  ),
  v.description('An instruction that does a partial group-by-key. One input and one output.'),
)

export type PartialGroupByKeyInstruction = v.InferOutput<typeof PartialGroupByKeyInstructionSchema>

export const ReadInstructionSchema = v.pipe(
  v.partial(v.object({ source: v.pipe(SourceSchema, v.description('The source to read from.')) })),
  v.description('An instruction that reads records. Takes no inputs, produces one output.'),
)

export type ReadInstruction = v.InferOutput<typeof ReadInstructionSchema>

export const SinkSchema = v.pipe(
  v.partial(
    v.object({
      codec: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('The codec to use to encode data written to the sink.'),
      ),
      spec: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('The sink to write to, plus its parameters.'),
      ),
    }),
  ),
  v.description('A sink that records can be encoded and written to.'),
)

export type Sink = v.InferOutput<typeof SinkSchema>

export const WriteInstructionSchema = v.pipe(
  v.partial(
    v.object({
      input: v.pipe(InstructionInputSchema, v.description('The input.')),
      sink: v.pipe(SinkSchema, v.description('The sink to write to.')),
    }),
  ),
  v.description('An instruction that writes records. Takes one input, produces no outputs.'),
)

export type WriteInstruction = v.InferOutput<typeof WriteInstructionSchema>

export const ParallelInstructionSchema = v.pipe(
  v.partial(
    v.object({
      flatten: v.pipe(
        FlattenInstructionSchema,
        v.description('Additional information for Flatten instructions.'),
      ),
      name: v.pipe(v.string(), v.description('User-provided name of this operation.')),
      originalName: v.pipe(
        v.string(),
        v.description('System-defined name for the operation in the original workflow graph.'),
      ),
      outputs: v.pipe(
        v.array(InstructionOutputSchema),
        v.description('Describes the outputs of the instruction.'),
      ),
      parDo: v.pipe(
        ParDoInstructionSchema,
        v.description('Additional information for ParDo instructions.'),
      ),
      partialGroupByKey: v.pipe(
        PartialGroupByKeyInstructionSchema,
        v.description('Additional information for PartialGroupByKey instructions.'),
      ),
      read: v.pipe(
        ReadInstructionSchema,
        v.description('Additional information for Read instructions.'),
      ),
      systemName: v.pipe(
        v.string(),
        v.description('System-defined name of this operation. Unique across the workflow.'),
      ),
      write: v.pipe(
        WriteInstructionSchema,
        v.description('Additional information for Write instructions.'),
      ),
    }),
  ),
  v.description('Describes a particular operation comprising a MapTask.'),
)

export type ParallelInstruction = v.InferOutput<typeof ParallelInstructionSchema>

export const MapTaskSchema = v.pipe(
  v.partial(
    v.object({
      counterPrefix: v.pipe(
        v.string(),
        v.description(
          'Counter prefix that can be used to prefix counters. Not currently used in Dataflow.',
        ),
      ),
      instructions: v.pipe(
        v.array(ParallelInstructionSchema),
        v.description('The instructions in the MapTask.'),
      ),
      stageName: v.pipe(
        v.string(),
        v.description(
          'System-defined name of the stage containing this MapTask. Unique across the workflow.',
        ),
      ),
      systemName: v.pipe(
        v.string(),
        v.description('System-defined name of this MapTask. Unique across the workflow.'),
      ),
    }),
  ),
  v.description(
    "MapTask consists of an ordered set of instructions, each of which describes one particular low-level operation for the worker to perform in order to accomplish the MapTask's WorkItem. Each instruction must appear in the list before any instructions which depends on its output.",
  ),
)

export type MapTask = v.InferOutput<typeof MapTaskSchema>

export const SeqMapTaskOutputInfoSchema = v.pipe(
  v.partial(
    v.object({
      sink: v.pipe(SinkSchema, v.description('The sink to write the output value to.')),
      tag: v.pipe(
        v.string(),
        v.description('The id of the TupleTag the user code will tag the output value by.'),
      ),
    }),
  ),
  v.description('Information about an output of a SeqMapTask.'),
)

export type SeqMapTaskOutputInfo = v.InferOutput<typeof SeqMapTaskOutputInfoSchema>

export const SeqMapTaskSchema = v.pipe(
  v.partial(
    v.object({
      inputs: v.pipe(
        v.array(SideInputInfoSchema),
        v.description('Information about each of the inputs.'),
      ),
      name: v.pipe(v.string(), v.description('The user-provided name of the SeqDo operation.')),
      outputInfos: v.pipe(
        v.array(SeqMapTaskOutputInfoSchema),
        v.description('Information about each of the outputs.'),
      ),
      stageName: v.pipe(
        v.string(),
        v.description(
          'System-defined name of the stage containing the SeqDo operation. Unique across the workflow.',
        ),
      ),
      systemName: v.pipe(
        v.string(),
        v.description('System-defined name of the SeqDo operation. Unique across the workflow.'),
      ),
      userFn: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('The user function to invoke.'),
      ),
    }),
  ),
  v.description('Describes a particular function to invoke.'),
)

export type SeqMapTask = v.InferOutput<typeof SeqMapTaskSchema>

export const ShellTaskSchema = v.pipe(
  v.partial(
    v.object({
      command: v.pipe(v.string(), v.description('The shell command to run.')),
      exitCode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Exit code for the task.'),
      ),
    }),
  ),
  v.description('A task which consists of a shell command for the worker to execute.'),
)

export type ShellTask = v.InferOutput<typeof ShellTaskSchema>

export const SourceGetMetadataRequestSchema = v.pipe(
  v.partial(
    v.object({
      source: v.pipe(
        SourceSchema,
        v.description('Specification of the source whose metadata should be computed.'),
      ),
    }),
  ),
  v.description('A request to compute the SourceMetadata of a Source.'),
)

export type SourceGetMetadataRequest = v.InferOutput<typeof SourceGetMetadataRequestSchema>

export const SourceSplitOptionsSchema = v.pipe(
  v.partial(
    v.object({
      desiredBundleSizeBytes: v.pipe(
        v.string(),
        v.description(
          'The source should be split into a set of bundles where the estimated size of each is approximately this many bytes.',
        ),
      ),
      desiredShardSizeBytes: v.pipe(
        v.string(),
        v.description('DEPRECATED in favor of desired_bundle_size_bytes.'),
      ),
    }),
  ),
  v.description(
    'Hints for splitting a Source into bundles (parts for parallel processing) using SourceSplitRequest.',
  ),
)

export type SourceSplitOptions = v.InferOutput<typeof SourceSplitOptionsSchema>

export const SourceSplitRequestSchema = v.pipe(
  v.partial(
    v.object({
      options: v.pipe(
        SourceSplitOptionsSchema,
        v.description('Hints for tuning the splitting process.'),
      ),
      source: v.pipe(SourceSchema, v.description('Specification of the source to be split.')),
    }),
  ),
  v.description(
    'Represents the operation to split a high-level Source specification into bundles (parts for parallel processing). At a high level, splitting of a source into bundles happens as follows: SourceSplitRequest is applied to the source. If it returns SOURCE_SPLIT_OUTCOME_USE_CURRENT, no further splitting happens and the source is used "as is". Otherwise, splitting is applied recursively to each produced DerivedSource. As an optimization, for any Source, if its does_not_need_splitting is true, the framework assumes that splitting this source would return SOURCE_SPLIT_OUTCOME_USE_CURRENT, and doesn\'t initiate a SourceSplitRequest. This applies both to the initial source being split and to bundles produced from it.',
  ),
)

export type SourceSplitRequest = v.InferOutput<typeof SourceSplitRequestSchema>

export const SourceOperationRequestSchema = v.pipe(
  v.partial(
    v.object({
      getMetadata: v.pipe(
        SourceGetMetadataRequestSchema,
        v.description('Information about a request to get metadata about a source.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('User-provided name of the Read instruction for this source.'),
      ),
      originalName: v.pipe(
        v.string(),
        v.description(
          'System-defined name for the Read instruction for this source in the original workflow graph.',
        ),
      ),
      split: v.pipe(
        SourceSplitRequestSchema,
        v.description('Information about a request to split a source.'),
      ),
      stageName: v.pipe(
        v.string(),
        v.description(
          'System-defined name of the stage containing the source operation. Unique across the workflow.',
        ),
      ),
      systemName: v.pipe(
        v.string(),
        v.description(
          'System-defined name of the Read instruction for this source. Unique across the workflow.',
        ),
      ),
    }),
  ),
  v.description(
    'A work item that represents the different operations that can be performed on a user-defined Source specification.',
  ),
)

export type SourceOperationRequest = v.InferOutput<typeof SourceOperationRequestSchema>

export const StreamingComputationRangesSchema = v.pipe(
  v.partial(
    v.object({
      computationId: v.pipe(v.string(), v.description('The ID of the computation.')),
      rangeAssignments: v.pipe(
        v.array(KeyRangeDataDiskAssignmentSchema),
        v.description('Data disk assignments for ranges from this computation.'),
      ),
    }),
  ),
  v.description(
    'Describes full or partial data disk assignment information of the computation ranges.',
  ),
)

export type StreamingComputationRanges = v.InferOutput<typeof StreamingComputationRangesSchema>

export const MountedDataDiskSchema = v.pipe(
  v.partial(
    v.object({
      dataDisk: v.pipe(
        v.string(),
        v.description(
          'The name of the data disk. This name is local to the Google Cloud Platform project and uniquely identifies the disk within that project, for example "myproject-1014-104817-4c2-harness-0-disk-1".',
        ),
      ),
    }),
  ),
  v.description('Describes mounted data disk.'),
)

export type MountedDataDisk = v.InferOutput<typeof MountedDataDiskSchema>

export const StreamingComputationTaskSchema = v.pipe(
  v.partial(
    v.object({
      computationRanges: v.pipe(
        v.array(StreamingComputationRangesSchema),
        v.description('Contains ranges of a streaming computation this task should apply to.'),
      ),
      dataDisks: v.pipe(
        v.array(MountedDataDiskSchema),
        v.description('Describes the set of data disks this task should apply to.'),
      ),
      taskType: v.pipe(
        v.picklist([
          'STREAMING_COMPUTATION_TASK_UNKNOWN',
          'STREAMING_COMPUTATION_TASK_STOP',
          'STREAMING_COMPUTATION_TASK_START',
        ]),
        v.description('A type of streaming computation task.'),
      ),
    }),
  ),
  v.description(
    'A task which describes what action should be performed for the specified streaming computation ranges.',
  ),
)

export type StreamingComputationTask = v.InferOutput<typeof StreamingComputationTaskSchema>

export const StreamingComputationConfigSchema = v.pipe(
  v.partial(
    v.object({
      computationId: v.pipe(v.string(), v.description('Unique identifier for this computation.')),
      instructions: v.pipe(
        v.array(ParallelInstructionSchema),
        v.description('Instructions that comprise the computation.'),
      ),
      stageName: v.pipe(v.string(), v.description('Stage name of this computation.')),
      systemName: v.pipe(v.string(), v.description('System defined name for this computation.')),
      transformUserNameToStateFamily: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Map from user name of stateful transforms in this stage to their state family.',
        ),
      ),
    }),
  ),
  v.description('Configuration information for a single streaming computation.'),
)

export type StreamingComputationConfig = v.InferOutput<typeof StreamingComputationConfigSchema>

export const StreamingConfigTaskSchema = v.pipe(
  v.partial(
    v.object({
      commitStreamChunkSizeBytes: v.pipe(
        v.string(),
        v.description('Chunk size for commit streams from the harness to windmill.'),
      ),
      getDataStreamChunkSizeBytes: v.pipe(
        v.string(),
        v.description('Chunk size for get data streams from the harness to windmill.'),
      ),
      maxWorkItemCommitBytes: v.pipe(
        v.string(),
        v.description('Maximum size for work item commit supported windmill storage layer.'),
      ),
      streamingComputationConfigs: v.pipe(
        v.array(StreamingComputationConfigSchema),
        v.description('Set of computation configuration information.'),
      ),
      userStepToStateFamilyNameMap: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Map from user step names to state families.'),
      ),
      windmillServiceEndpoint: v.pipe(
        v.string(),
        v.description(
          'If present, the worker must use this endpoint to communicate with Windmill Service dispatchers, otherwise the worker must continue to use whatever endpoint it had been using.',
        ),
      ),
      windmillServicePort: v.pipe(
        v.string(),
        v.description(
          'If present, the worker must use this port to communicate with Windmill Service dispatchers. Only applicable when windmill_service_endpoint is specified.',
        ),
      ),
    }),
  ),
  v.description('A task that carries configuration information for streaming computations.'),
)

export type StreamingConfigTask = v.InferOutput<typeof StreamingConfigTaskSchema>

export const StreamingApplianceSnapshotConfigSchema = v.pipe(
  v.partial(
    v.object({
      importStateEndpoint: v.pipe(
        v.string(),
        v.description('Indicates which endpoint is used to import appliance state.'),
      ),
      snapshotId: v.pipe(
        v.string(),
        v.description('If set, indicates the snapshot id for the snapshot being performed.'),
      ),
    }),
  ),
  v.description('Streaming appliance snapshot configuration.'),
)

export type StreamingApplianceSnapshotConfig = v.InferOutput<
  typeof StreamingApplianceSnapshotConfigSchema
>

export const TopologyConfigSchema = v.pipe(
  v.partial(
    v.object({
      computations: v.pipe(
        v.array(ComputationTopologySchema),
        v.description('The computations associated with a streaming Dataflow job.'),
      ),
      dataDiskAssignments: v.pipe(
        v.array(DataDiskAssignmentSchema),
        v.description('The disks assigned to a streaming Dataflow job.'),
      ),
      forwardingKeyBits: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The size (in bits) of keys that will be assigned to source messages.'),
      ),
      persistentStateVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Version number for persistent state.'),
      ),
      userStageToComputationNameMap: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Maps user stage names to stable computation names.'),
      ),
    }),
  ),
  v.description(
    'Global topology of the streaming Dataflow job, including all computations and their sharded locations.',
  ),
)

export type TopologyConfig = v.InferOutput<typeof TopologyConfigSchema>

export const StreamingSetupTaskSchema = v.pipe(
  v.partial(
    v.object({
      drain: v.pipe(v.boolean(), v.description('The user has requested drain.')),
      receiveWorkPort: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The TCP port on which the worker should listen for messages from other streaming computation workers.',
        ),
      ),
      snapshotConfig: v.pipe(
        StreamingApplianceSnapshotConfigSchema,
        v.description('Configures streaming appliance snapshot.'),
      ),
      streamingComputationTopology: v.pipe(
        TopologyConfigSchema,
        v.description('The global topology of the streaming Dataflow job.'),
      ),
      workerHarnessPort: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The TCP port used by the worker to communicate with the Dataflow worker harness.',
        ),
      ),
    }),
  ),
  v.description('A task which initializes part of a streaming Dataflow job.'),
)

export type StreamingSetupTask = v.InferOutput<typeof StreamingSetupTaskSchema>

export const WorkItemSchema = v.pipe(
  v.partial(
    v.object({
      configuration: v.pipe(
        v.string(),
        v.description('Work item-specific configuration as an opaque blob.'),
      ),
      id: v.pipe(v.string(), v.description('Identifies this WorkItem.')),
      initialReportIndex: v.pipe(
        v.string(),
        v.description('The initial index to use when reporting the status of the WorkItem.'),
      ),
      jobId: v.pipe(
        v.string(),
        v.description('Identifies the workflow job this WorkItem belongs to.'),
      ),
      leaseExpireTime: v.pipe(
        v.string(),
        v.description('Time when the lease on this Work will expire.'),
      ),
      mapTask: v.pipe(
        MapTaskSchema,
        v.description('Additional information for MapTask WorkItems.'),
      ),
      packages: v.pipe(
        v.array(PackageSchema),
        v.description(
          'Any required packages that need to be fetched in order to execute this WorkItem.',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('Identifies the cloud project this WorkItem belongs to.'),
      ),
      reportStatusInterval: v.pipe(v.string(), v.description('Recommended reporting interval.')),
      seqMapTask: v.pipe(
        SeqMapTaskSchema,
        v.description('Additional information for SeqMapTask WorkItems.'),
      ),
      shellTask: v.pipe(
        ShellTaskSchema,
        v.description('Additional information for ShellTask WorkItems.'),
      ),
      sourceOperationTask: v.pipe(
        SourceOperationRequestSchema,
        v.description('Additional information for source operation WorkItems.'),
      ),
      streamingComputationTask: v.pipe(
        StreamingComputationTaskSchema,
        v.description('Additional information for StreamingComputationTask WorkItems.'),
      ),
      streamingConfigTask: v.pipe(
        StreamingConfigTaskSchema,
        v.description('Additional information for StreamingConfigTask WorkItems.'),
      ),
      streamingSetupTask: v.pipe(
        StreamingSetupTaskSchema,
        v.description('Additional information for StreamingSetupTask WorkItems.'),
      ),
    }),
  ),
  v.description(
    'WorkItem represents basic information about a WorkItem to be executed in the cloud.',
  ),
)

export type WorkItem = v.InferOutput<typeof WorkItemSchema>

export const LeaseWorkItemResponseSchema = v.pipe(
  v.partial(
    v.object({
      unifiedWorkerResponse: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description('Untranslated bag-of-bytes WorkResponse for UnifiedWorker.'),
      ),
      workItems: v.pipe(v.array(WorkItemSchema), v.description('A list of the leased WorkItems.')),
    }),
  ),
  v.description('Response to a request to lease WorkItems.'),
)

export type LeaseWorkItemResponse = v.InferOutput<typeof LeaseWorkItemResponseSchema>

export const ListJobMessagesResponseSchema = v.pipe(
  v.partial(
    v.object({
      autoscalingEvents: v.pipe(
        v.array(AutoscalingEventSchema),
        v.description('Autoscaling events in ascending timestamp order.'),
      ),
      jobMessages: v.pipe(
        v.array(JobMessageSchema),
        v.description('Messages in ascending timestamp order.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('The token to obtain the next page of results if there are more.'),
      ),
    }),
  ),
  v.description('Response to a request to list job messages.'),
)

export type ListJobMessagesResponse = v.InferOutput<typeof ListJobMessagesResponseSchema>

export const ListJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      failedLocation: v.pipe(
        v.array(FailedLocationSchema),
        v.description(
          'Zero or more messages describing the [regional endpoints] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that failed to respond.',
        ),
      ),
      jobs: v.pipe(v.array(JobSchema), v.description('A subset of the requested job information.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Set if there may be more results than fit in this response.'),
      ),
    }),
  ),
  v.description(
    "Response to a request to list Cloud Dataflow jobs in a project. This might be a partial response, depending on the page size in the ListJobsRequest. However, if the project does not have any jobs, an instance of ListJobsResponse is not returned and the requests's response body is empty {}.",
  ),
)

export type ListJobsResponse = v.InferOutput<typeof ListJobsResponseSchema>

export const PubsubSnapshotMetadataSchema = v.pipe(
  v.partial(
    v.object({
      expireTime: v.pipe(v.string(), v.description('The expire time of the Pubsub snapshot.')),
      snapshotName: v.pipe(v.string(), v.description('The name of the Pubsub snapshot.')),
      topicName: v.pipe(v.string(), v.description('The name of the Pubsub topic.')),
    }),
  ),
  v.description('Represents a Pubsub snapshot.'),
)

export type PubsubSnapshotMetadata = v.InferOutput<typeof PubsubSnapshotMetadataSchema>

export const SnapshotSchema = v.pipe(
  v.partial(
    v.object({
      creationTime: v.pipe(v.string(), v.description('The time this snapshot was created.')),
      description: v.pipe(
        v.string(),
        v.description('User specified description of the snapshot. Maybe empty.'),
      ),
      diskSizeBytes: v.pipe(
        v.string(),
        v.description(
          'The disk byte size of the snapshot. Only available for snapshots in READY state.',
        ),
      ),
      id: v.pipe(v.string(), v.description('The unique ID of this snapshot.')),
      projectId: v.pipe(v.string(), v.description('The project this snapshot belongs to.')),
      pubsubMetadata: v.pipe(
        v.array(PubsubSnapshotMetadataSchema),
        v.description('Pub/Sub snapshot metadata.'),
      ),
      region: v.pipe(
        v.string(),
        v.description('Cloud region where this snapshot lives in, e.g., "us-central1".'),
      ),
      sourceJobId: v.pipe(v.string(), v.description('The job this snapshot was created from.')),
      state: v.pipe(
        v.picklist(['UNKNOWN_SNAPSHOT_STATE', 'PENDING', 'RUNNING', 'READY', 'FAILED', 'DELETED']),
        v.description('State of the snapshot.'),
      ),
      ttl: v.pipe(
        v.string(),
        v.description('The time after which this snapshot will be automatically deleted.'),
      ),
    }),
  ),
  v.description('Represents a snapshot of a job.'),
)

export type Snapshot = v.InferOutput<typeof SnapshotSchema>

export const ListSnapshotsResponseSchema = v.pipe(
  v.partial(
    v.object({ snapshots: v.pipe(v.array(SnapshotSchema), v.description('Returned snapshots.')) }),
  ),
  v.description('List of snapshots.'),
)

export type ListSnapshotsResponse = v.InferOutput<typeof ListSnapshotsResponseSchema>

export const MemInfoSchema = v.pipe(
  v.partial(
    v.object({
      currentLimitBytes: v.pipe(v.string(), v.description('Instantenous memory limit in bytes.')),
      currentOoms: v.pipe(
        v.string(),
        v.description(
          'Number of Out of Memory (OOM) events recorded since the previous measurement.',
        ),
      ),
      currentRssBytes: v.pipe(
        v.string(),
        v.description('Instantenous memory (RSS) size in bytes.'),
      ),
      timestamp: v.pipe(v.string(), v.description('Timestamp of the measurement.')),
      totalGbMs: v.pipe(
        v.string(),
        v.description('Total memory (RSS) usage since start up in GB * ms.'),
      ),
    }),
  ),
  v.description('Information about the memory usage of a worker or a container within a worker.'),
)

export type MemInfo = v.InferOutput<typeof MemInfoSchema>

export const MetricShortIdSchema = v.pipe(
  v.partial(
    v.object({
      metricIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The index of the corresponding metric in the ReportWorkItemStatusRequest. Required.',
        ),
      ),
      shortId: v.pipe(
        v.string(),
        v.description('The service-generated short identifier for the metric.'),
      ),
    }),
  ),
  v.description(
    'The metric short id is returned to the user alongside an offset into ReportWorkItemStatusRequest',
  ),
)

export type MetricShortId = v.InferOutput<typeof MetricShortIdSchema>

export const SourceSplitShardSchema = v.pipe(
  v.partial(
    v.object({
      derivationMode: v.pipe(
        v.picklist([
          'SOURCE_DERIVATION_MODE_UNKNOWN',
          'SOURCE_DERIVATION_MODE_INDEPENDENT',
          'SOURCE_DERIVATION_MODE_CHILD_OF_CURRENT',
          'SOURCE_DERIVATION_MODE_SIBLING_OF_CURRENT',
        ]),
        v.description('DEPRECATED'),
      ),
      source: v.pipe(SourceSchema, v.description('DEPRECATED')),
    }),
  ),
  v.description('DEPRECATED in favor of DerivedSource.'),
)

export type SourceSplitShard = v.InferOutput<typeof SourceSplitShardSchema>

export const SourceForkSchema = v.pipe(
  v.partial(
    v.object({
      primary: v.pipe(SourceSplitShardSchema, v.description('DEPRECATED')),
      primarySource: v.pipe(DerivedSourceSchema, v.description('DEPRECATED')),
      residual: v.pipe(SourceSplitShardSchema, v.description('DEPRECATED')),
      residualSource: v.pipe(DerivedSourceSchema, v.description('DEPRECATED')),
    }),
  ),
  v.description('DEPRECATED in favor of DynamicSourceSplit.'),
)

export type SourceFork = v.InferOutput<typeof SourceForkSchema>

export const SourceGetMetadataResponseSchema = v.pipe(
  v.partial(
    v.object({ metadata: v.pipe(SourceMetadataSchema, v.description('The computed metadata.')) }),
  ),
  v.description('The result of a SourceGetMetadataOperation.'),
)

export type SourceGetMetadataResponse = v.InferOutput<typeof SourceGetMetadataResponseSchema>

export const SourceSplitResponseSchema = v.pipe(
  v.partial(
    v.object({
      bundles: v.pipe(
        v.array(DerivedSourceSchema),
        v.description(
          'If outcome is SPLITTING_HAPPENED, then this is a list of bundles into which the source was split. Otherwise this field is ignored. This list can be empty, which means the source represents an empty input.',
        ),
      ),
      outcome: v.pipe(
        v.picklist([
          'SOURCE_SPLIT_OUTCOME_UNKNOWN',
          'SOURCE_SPLIT_OUTCOME_USE_CURRENT',
          'SOURCE_SPLIT_OUTCOME_SPLITTING_HAPPENED',
        ]),
        v.description(
          'Indicates whether splitting happened and produced a list of bundles. If this is USE_CURRENT_SOURCE_AS_IS, the current source should be processed "as is" without splitting. "bundles" is ignored in this case. If this is SPLITTING_HAPPENED, then "bundles" contains a list of bundles into which the source was split.',
        ),
      ),
      shards: v.pipe(
        v.array(SourceSplitShardSchema),
        v.description('DEPRECATED in favor of bundles.'),
      ),
    }),
  ),
  v.description('The response to a SourceSplitRequest.'),
)

export type SourceSplitResponse = v.InferOutput<typeof SourceSplitResponseSchema>

export const SourceOperationResponseSchema = v.pipe(
  v.partial(
    v.object({
      getMetadata: v.pipe(
        SourceGetMetadataResponseSchema,
        v.description('A response to a request to get metadata about a source.'),
      ),
      split: v.pipe(
        SourceSplitResponseSchema,
        v.description('A response to a request to split a source.'),
      ),
    }),
  ),
  v.description(
    'The result of a SourceOperationRequest, specified in ReportWorkItemStatusRequest.source_operation when the work item is completed.',
  ),
)

export type SourceOperationResponse = v.InferOutput<typeof SourceOperationResponseSchema>

export const WorkItemStatusSchema = v.pipe(
  v.partial(
    v.object({
      completed: v.pipe(
        v.boolean(),
        v.description('True if the WorkItem was completed (successfully or unsuccessfully).'),
      ),
      counterUpdates: v.pipe(
        v.array(CounterUpdateSchema),
        v.description('Worker output counters for this WorkItem.'),
      ),
      dynamicSourceSplit: v.pipe(
        DynamicSourceSplitSchema,
        v.description('See documentation of stop_position.'),
      ),
      errors: v.pipe(
        v.array(StatusSchema),
        v.description(
          'Specifies errors which occurred during processing. If errors are provided, and completed = true, then the WorkItem is considered to have failed.',
        ),
      ),
      metricUpdates: v.pipe(
        v.array(MetricUpdateSchema),
        v.description('DEPRECATED in favor of counter_updates.'),
      ),
      progress: v.pipe(
        ApproximateProgressSchema,
        v.description('DEPRECATED in favor of reported_progress.'),
      ),
      reportIndex: v.pipe(
        v.string(),
        v.description(
          "The report index. When a WorkItem is leased, the lease will contain an initial report index. When a WorkItem's status is reported to the system, the report should be sent with that report index, and the response will contain the index the worker should use for the next report. Reports received with unexpected index values will be rejected by the service. In order to preserve idempotency, the worker should not alter the contents of a report, even if the worker must submit the same report multiple times before getting back a response. The worker should not submit a subsequent report until the response for the previous report had been received from the service.",
        ),
      ),
      reportedProgress: v.pipe(
        ApproximateReportedProgressSchema,
        v.description("The worker's progress through this WorkItem."),
      ),
      requestedLeaseDuration: v.pipe(
        v.string(),
        v.description('Amount of time the worker requests for its lease.'),
      ),
      sourceFork: v.pipe(
        SourceForkSchema,
        v.description('DEPRECATED in favor of dynamic_source_split.'),
      ),
      sourceOperationResponse: v.pipe(
        SourceOperationResponseSchema,
        v.description(
          'If the work item represented a SourceOperationRequest, and the work is completed, contains the result of the operation.',
        ),
      ),
      stopPosition: v.pipe(
        PositionSchema,
        v.description(
          'A worker may split an active map task in two parts, "primary" and "residual", continuing to process the primary part and returning the residual part into the pool of available work. This event is called a "dynamic split" and is critical to the dynamic work rebalancing feature. The two obtained sub-tasks are called "parts" of the split. The parts, if concatenated, must represent the same input as would be read by the current task if the split did not happen. The exact way in which the original task is decomposed into the two parts is specified either as a position demarcating them (stop_position), or explicitly as two DerivedSources, if this task consumes a user-defined source type (dynamic_source_split). The "current" task is adjusted as a result of the split: after a task with range [A, B) sends a stop_position update at C, its range is considered to be [A, C), e.g.: * Progress should be interpreted relative to the new range, e.g. "75% completed" means "75% of [A, C) completed" * The worker should interpret proposed_stop_position relative to the new range, e.g. "split at 68%" should be interpreted as "split at 68% of [A, C)". * If the worker chooses to split again using stop_position, only stop_positions in [A, C) will be accepted. * Etc. dynamic_source_split has similar semantics: e.g., if a task with source S splits using dynamic_source_split into {P, R} (where P and R must be together equivalent to S), then subsequent progress and proposed_stop_position should be interpreted relative to P, and in a potential subsequent dynamic_source_split into {P\', R\'}, P\' and R\' must be together equivalent to P, etc.',
        ),
      ),
      totalThrottlerWaitTimeSeconds: v.pipe(
        v.number(),
        v.description('Total time the worker spent being throttled by external systems.'),
      ),
      workItemId: v.pipe(v.string(), v.description('Identifies the WorkItem.')),
    }),
  ),
  v.description("Conveys a worker's progress through the work described by a WorkItem."),
)

export type WorkItemStatus = v.InferOutput<typeof WorkItemStatusSchema>

export const ReportWorkItemStatusRequestSchema = v.pipe(
  v.partial(
    v.object({
      currentWorkerTime: v.pipe(v.string(), v.description('The current timestamp at the worker.')),
      location: v.pipe(
        v.string(),
        v.description(
          "The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the WorkItem's job.",
        ),
      ),
      unifiedWorkerRequest: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description('Untranslated bag-of-bytes WorkProgressUpdateRequest from UnifiedWorker.'),
      ),
      workItemStatuses: v.pipe(
        v.array(WorkItemStatusSchema),
        v.description(
          'The order is unimportant, except that the order of the WorkItemServiceState messages in the ReportWorkItemStatusResponse corresponds to the order of WorkItemStatus messages here.',
        ),
      ),
      workerId: v.pipe(
        v.string(),
        v.description(
          'The ID of the worker reporting the WorkItem status. If this does not match the ID of the worker which the Dataflow service believes currently has the lease on the WorkItem, the report will be dropped (with an error response).',
        ),
      ),
    }),
  ),
  v.description('Request to report the status of WorkItems.'),
)

export type ReportWorkItemStatusRequest = v.InferOutput<typeof ReportWorkItemStatusRequestSchema>

export const WorkItemServiceStateSchema = v.pipe(
  v.partial(
    v.object({
      completeWorkStatus: v.pipe(
        StatusSchema,
        v.description(
          'If set, a request to complete the work item with the given status. This will not be set to OK, unless supported by the specific kind of WorkItem. It can be used for the backend to indicate a WorkItem must terminate, e.g., for aborting work.',
        ),
      ),
      harnessData: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'Other data returned by the service, specific to the particular worker harness.',
        ),
      ),
      hotKeyDetection: v.pipe(
        HotKeyDetectionSchema,
        v.description(
          'A hot key is a symptom of poor data distribution in which there are enough elements mapped to a single key to impact pipeline performance. When present, this field includes metadata associated with any hot key.',
        ),
      ),
      leaseExpireTime: v.pipe(
        v.string(),
        v.description('Time at which the current lease will expire.'),
      ),
      metricShortId: v.pipe(
        v.array(MetricShortIdSchema),
        v.description(
          'The short ids that workers should use in subsequent metric updates. Workers should strive to use short ids whenever possible, but it is ok to request the short_id again if a worker lost track of it (e.g. if the worker is recovering from a crash). NOTE: it is possible that the response may have short ids for a subset of the metrics.',
        ),
      ),
      nextReportIndex: v.pipe(
        v.string(),
        v.description(
          'The index value to use for the next report sent by the worker. Note: If the report call fails for whatever reason, the worker should reuse this index for subsequent report attempts.',
        ),
      ),
      reportStatusInterval: v.pipe(
        v.string(),
        v.description('New recommended reporting interval.'),
      ),
      splitRequest: v.pipe(
        ApproximateSplitRequestSchema,
        v.description(
          'The progress point in the WorkItem where the Dataflow service suggests that the worker truncate the task.',
        ),
      ),
      suggestedStopPoint: v.pipe(
        ApproximateProgressSchema,
        v.description('DEPRECATED in favor of split_request.'),
      ),
      suggestedStopPosition: v.pipe(PositionSchema, v.description('Obsolete, always empty.')),
    }),
  ),
  v.description(
    "The Dataflow service's idea of the current state of a WorkItem being processed by a worker.",
  ),
)

export type WorkItemServiceState = v.InferOutput<typeof WorkItemServiceStateSchema>

export const ReportWorkItemStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      unifiedWorkerResponse: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description('Untranslated bag-of-bytes WorkProgressUpdateResponse for UnifiedWorker.'),
      ),
      workItemServiceStates: v.pipe(
        v.array(WorkItemServiceStateSchema),
        v.description(
          'A set of messages indicating the service-side state for each WorkItem whose status was reported, in the same order as the WorkItemStatus messages in the ReportWorkItemStatusRequest which resulting in this response.',
        ),
      ),
    }),
  ),
  v.description('Response from a request to report the status of WorkItems.'),
)

export type ReportWorkItemStatusResponse = v.InferOutput<typeof ReportWorkItemStatusResponseSchema>

type ResourceUtilizationReportType = {
  containers?: { [key: string]: ResourceUtilizationReportType } | undefined
  cpuTime?: v.InferOutput<typeof CPUTimeSchema>[] | undefined
  memoryInfo?: v.InferOutput<typeof MemInfoSchema>[] | undefined
}

export const ResourceUtilizationReportSchema: v.GenericSchema<ResourceUtilizationReportType> =
  v.pipe(
    v.partial(
      v.object({
        containers: v.pipe(
          v.record(
            v.string(),
            v.lazy(() => ResourceUtilizationReportSchema),
          ),
          v.description('Per container information. Key: container name.'),
        ),
        cpuTime: v.pipe(v.array(CPUTimeSchema), v.description('CPU utilization samples.')),
        memoryInfo: v.pipe(v.array(MemInfoSchema), v.description('Memory utilization samples.')),
      }),
    ),
    v.description(
      'Worker metrics exported from workers. This contains resource utilization metrics accumulated from a variety of sources. For more information, see go/df-resource-signals.',
    ),
  )

export type ResourceUtilizationReport = v.InferOutput<typeof ResourceUtilizationReportSchema>

export const ResourceUtilizationReportResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Service-side response to WorkerMessage reporting resource utilization.'),
)

export type ResourceUtilizationReportResponse = v.InferOutput<
  typeof ResourceUtilizationReportResponseSchema
>

export const SendDebugCaptureRequestSchema = v.pipe(
  v.partial(
    v.object({
      componentId: v.pipe(
        v.string(),
        v.description('The internal component id for which debug information is sent.'),
      ),
      data: v.pipe(v.string(), v.description('The encoded debug information.')),
      dataFormat: v.pipe(
        v.picklist(['DATA_FORMAT_UNSPECIFIED', 'RAW', 'JSON', 'ZLIB', 'BROTLI']),
        v.description('Format for the data field above (id=5).'),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job specified by job_id.',
        ),
      ),
      workerId: v.pipe(v.string(), v.description('The worker id, i.e., VM hostname.')),
    }),
  ),
  v.description('Request to send encoded debug information. Next ID: 8'),
)

export type SendDebugCaptureRequest = v.InferOutput<typeof SendDebugCaptureRequestSchema>

export const SendDebugCaptureResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response to a send capture request. nothing'),
)

export type SendDebugCaptureResponse = v.InferOutput<typeof SendDebugCaptureResponseSchema>

export const WorkerHealthReportSchema = v.pipe(
  v.partial(
    v.object({
      msg: v.pipe(v.string(), v.description('Message describing any unusual health reports.')),
      pods: v.pipe(
        v.array(v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.')))),
        v.description(
          'The pods running on the worker. See: http://kubernetes.io/v1.1/docs/api-reference/v1/definitions.html#_v1_pod This field is used by the worker to send the status of the indvidual containers running on each worker.',
        ),
      ),
      reportInterval: v.pipe(
        v.string(),
        v.description(
          'The interval at which the worker is sending health reports. The default value of 0 should be interpreted as the field is not being explicitly set by the worker.',
        ),
      ),
      vmBrokenCode: v.pipe(
        v.string(),
        v.description(
          'Code to describe a specific reason, if known, that a VM has reported broken state.',
        ),
      ),
      vmIsBroken: v.pipe(
        v.boolean(),
        v.description(
          'Whether the VM is in a permanently broken state. Broken VMs should be abandoned or deleted ASAP to avoid assigning or completing any work.',
        ),
      ),
      vmIsHealthy: v.pipe(v.boolean(), v.description('Whether the VM is currently healthy.')),
      vmStartupTime: v.pipe(v.string(), v.description('The time the VM was booted.')),
    }),
  ),
  v.description(
    'WorkerHealthReport contains information about the health of a worker. The VM should be identified by the labels attached to the WorkerMessage that this health ping belongs to.',
  ),
)

export type WorkerHealthReport = v.InferOutput<typeof WorkerHealthReportSchema>

export const WorkerLifecycleEventSchema = v.pipe(
  v.partial(
    v.object({
      containerStartTime: v.pipe(
        v.string(),
        v.description(
          'The start time of this container. All events will report this so that events can be grouped together across container/VM restarts.',
        ),
      ),
      event: v.pipe(
        v.picklist([
          'UNKNOWN_EVENT',
          'OS_START',
          'CONTAINER_START',
          'NETWORK_UP',
          'STAGING_FILES_DOWNLOAD_START',
          'STAGING_FILES_DOWNLOAD_FINISH',
          'SDK_INSTALL_START',
          'SDK_INSTALL_FINISH',
        ]),
        v.description('The event being reported.'),
      ),
      metadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Other stats that can accompany an event. E.g. { "downloaded_bytes" : "123456" }',
        ),
      ),
    }),
  ),
  v.description(
    "A report of an event in a worker's lifecycle. The proto contains one event, because the worker is expected to asynchronously send each message immediately after the event. Due to this asynchrony, messages may arrive out of order (or missing), and it is up to the consumer to interpret. The timestamp of the event is in the enclosing WorkerMessage proto.",
  ),
)

export type WorkerLifecycleEvent = v.InferOutput<typeof WorkerLifecycleEventSchema>

export const WorkerMessageCodeSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.string(),
        v.description(
          'The code is a string intended for consumption by a machine that identifies the type of message being sent. Examples: 1. "HARNESS_STARTED" might be used to indicate the worker harness has started. 2. "GCS_DOWNLOAD_ERROR" might be used to indicate an error downloading a Cloud Storage file as part of the boot process of one of the worker containers. This is a string and not an enum to make it easy to add new codes without waiting for an API change.',
        ),
      ),
      parameters: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'Parameters contains specific information about the code. This is a struct to allow parameters of different types. Examples: 1. For a "HARNESS_STARTED" message parameters might provide the name of the worker and additional data like timing information. 2. For a "GCS_DOWNLOAD_ERROR" parameters might contain fields listing the Cloud Storage objects being downloaded and fields containing errors. In general complex data structures should be avoided. If a worker needs to send a specific and complicated data structure then please consider defining a new proto and adding it to the data oneof in WorkerMessageResponse. Conventions: Parameters should only be used for information that isn\'t typically passed as a label. hostname and other worker identifiers should almost always be passed as labels since they will be included on most messages.',
        ),
      ),
    }),
  ),
  v.description(
    'A message code is used to report status and error messages to the service. The message codes are intended to be machine readable. The service will take care of translating these into user understandable messages if necessary. Example use cases: 1. Worker processes reporting successful startup. 2. Worker processes reporting specific errors (e.g. package staging failure).',
  ),
)

export type WorkerMessageCode = v.InferOutput<typeof WorkerMessageCodeSchema>

export const WorkerShutdownNoticeSchema = v.pipe(
  v.partial(
    v.object({
      reason: v.pipe(
        v.string(),
        v.description(
          'The reason for the worker shutdown. Current possible values are: "UNKNOWN": shutdown reason is unknown. "PREEMPTION": shutdown reason is preemption. Other possible reasons may be added in the future.',
        ),
      ),
    }),
  ),
  v.description(
    'Shutdown notification from workers. This is to be sent by the shutdown script of the worker VM so that the backend knows that the VM is being shut down.',
  ),
)

export type WorkerShutdownNotice = v.InferOutput<typeof WorkerShutdownNoticeSchema>

export const WorkerThreadScalingReportSchema = v.pipe(
  v.partial(
    v.object({
      currentThreadCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Current number of active threads in a worker.'),
      ),
    }),
  ),
  v.description('Contains information about the thread scaling information of a worker.'),
)

export type WorkerThreadScalingReport = v.InferOutput<typeof WorkerThreadScalingReportSchema>

export const WorkerMessageSchema = v.pipe(
  v.partial(
    v.object({
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Labels are used to group WorkerMessages. For example, a worker_message about a particular container might have the labels: { "JOB_ID": "2015-04-22", "WORKER_ID": "wordcount-vm-2015…" "CONTAINER_TYPE": "worker", "CONTAINER_ID": "ac1234def"} Label tags typically correspond to Label enum values. However, for ease of development other strings can be used as tags. LABEL_UNSPECIFIED should not be used here.',
        ),
      ),
      time: v.pipe(v.string(), v.description('The timestamp of the worker_message.')),
      workerHealthReport: v.pipe(
        WorkerHealthReportSchema,
        v.description('The health of a worker.'),
      ),
      workerLifecycleEvent: v.pipe(
        WorkerLifecycleEventSchema,
        v.description('Record of worker lifecycle events.'),
      ),
      workerMessageCode: v.pipe(WorkerMessageCodeSchema, v.description('A worker message code.')),
      workerMetrics: v.pipe(
        ResourceUtilizationReportSchema,
        v.description('Resource metrics reported by workers.'),
      ),
      workerShutdownNotice: v.pipe(
        WorkerShutdownNoticeSchema,
        v.description('Shutdown notice by workers.'),
      ),
      workerThreadScalingReport: v.pipe(
        WorkerThreadScalingReportSchema,
        v.description('Thread scaling information reported by workers.'),
      ),
    }),
  ),
  v.description('WorkerMessage provides information to the backend about a worker.'),
)

export type WorkerMessage = v.InferOutput<typeof WorkerMessageSchema>

export const SendWorkerMessagesRequestSchema = v.pipe(
  v.partial(
    v.object({
      location: v.pipe(
        v.string(),
        v.description(
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job.',
        ),
      ),
      workerMessages: v.pipe(
        v.array(WorkerMessageSchema),
        v.description('The WorkerMessages to send.'),
      ),
    }),
  ),
  v.description('A request for sending worker messages to the service.'),
)

export type SendWorkerMessagesRequest = v.InferOutput<typeof SendWorkerMessagesRequestSchema>

export const WorkerHealthReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      reportInterval: v.pipe(
        v.string(),
        v.description(
          'A positive value indicates the worker should change its reporting interval to the specified value. The default value of zero means no change in report rate is requested by the server.',
        ),
      ),
    }),
  ),
  v.description(
    'WorkerHealthReportResponse contains information returned to the worker in response to a health ping.',
  ),
)

export type WorkerHealthReportResponse = v.InferOutput<typeof WorkerHealthReportResponseSchema>

export const WorkerShutdownNoticeResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Service-side response to WorkerMessage issuing shutdown notice.'),
)

export type WorkerShutdownNoticeResponse = v.InferOutput<typeof WorkerShutdownNoticeResponseSchema>

export const WorkerThreadScalingReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      recommendedThreadCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Recommended number of threads for a worker.'),
      ),
    }),
  ),
  v.description('Contains the thread scaling recommendation for a worker from the backend.'),
)

export type WorkerThreadScalingReportResponse = v.InferOutput<
  typeof WorkerThreadScalingReportResponseSchema
>

export const WorkerMessageResponseSchema = v.pipe(
  v.partial(
    v.object({
      workerHealthReportResponse: v.pipe(
        WorkerHealthReportResponseSchema,
        v.description("The service's response to a worker's health report."),
      ),
      workerMetricsResponse: v.pipe(
        ResourceUtilizationReportResponseSchema,
        v.description("Service's response to reporting worker metrics (currently empty)."),
      ),
      workerShutdownNoticeResponse: v.pipe(
        WorkerShutdownNoticeResponseSchema,
        v.description("Service's response to shutdown notice (currently empty)."),
      ),
      workerThreadScalingReportResponse: v.pipe(
        WorkerThreadScalingReportResponseSchema,
        v.description("Service's thread scaling recommendation for workers."),
      ),
    }),
  ),
  v.description('A worker_message response allows the server to pass information to the sender.'),
)

export type WorkerMessageResponse = v.InferOutput<typeof WorkerMessageResponseSchema>

export const SendWorkerMessagesResponseSchema = v.pipe(
  v.partial(
    v.object({
      workerMessageResponses: v.pipe(
        v.array(WorkerMessageResponseSchema),
        v.description('The servers response to the worker messages.'),
      ),
    }),
  ),
  v.description('The response to the worker messages.'),
)

export type SendWorkerMessagesResponse = v.InferOutput<typeof SendWorkerMessagesResponseSchema>

export const SnapshotJobRequestSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('User specified description of the snapshot. Maybe empty.'),
      ),
      location: v.pipe(v.string(), v.description('The location that contains this job.')),
      snapshotSources: v.pipe(
        v.boolean(),
        v.description('If true, perform snapshots for sources which support this.'),
      ),
      ttl: v.pipe(v.string(), v.description('TTL for the snapshot.')),
    }),
  ),
  v.description('Request to create a snapshot of a job.'),
)

export type SnapshotJobRequest = v.InferOutput<typeof SnapshotJobRequestSchema>

export const WorkItemDetailsSchema = v.pipe(
  v.partial(
    v.object({
      attemptId: v.pipe(v.string(), v.description('Attempt ID of this work item')),
      endTime: v.pipe(
        v.string(),
        v.description(
          'End time of this work item attempt. If the work item is completed, this is the actual end time of the work item. Otherwise, it is the predicted end time.',
        ),
      ),
      metrics: v.pipe(v.array(MetricUpdateSchema), v.description('Metrics for this work item.')),
      progress: v.pipe(ProgressTimeseriesSchema, v.description('Progress of this work item.')),
      startTime: v.pipe(v.string(), v.description('Start time of this work item attempt.')),
      state: v.pipe(
        v.picklist([
          'EXECUTION_STATE_UNKNOWN',
          'EXECUTION_STATE_NOT_STARTED',
          'EXECUTION_STATE_RUNNING',
          'EXECUTION_STATE_SUCCEEDED',
          'EXECUTION_STATE_FAILED',
          'EXECUTION_STATE_CANCELLED',
        ]),
        v.description('State of this work item.'),
      ),
      stragglerInfo: v.pipe(
        StragglerInfoSchema,
        v.description('Information about straggler detections for this work item.'),
      ),
      taskId: v.pipe(v.string(), v.description('Name of this work item.')),
    }),
  ),
  v.description('Information about an individual work item execution.'),
)

export type WorkItemDetails = v.InferOutput<typeof WorkItemDetailsSchema>

export const WorkerDetailsSchema = v.pipe(
  v.partial(
    v.object({
      workItems: v.pipe(
        v.array(WorkItemDetailsSchema),
        v.description('Work items processed by this worker, sorted by time.'),
      ),
      workerName: v.pipe(v.string(), v.description('Name of this worker')),
    }),
  ),
  v.description('Information about a worker'),
)

export type WorkerDetails = v.InferOutput<typeof WorkerDetailsSchema>

export const StageExecutionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If present, this response does not contain all requested tasks. To obtain the next page of results, repeat the request with page_token set to this value.',
        ),
      ),
      workers: v.pipe(
        v.array(WorkerDetailsSchema),
        v.description('Workers that have done work on the stage.'),
      ),
    }),
  ),
  v.description('Information about the workers and work items within a stage.'),
)

export type StageExecutionDetails = v.InferOutput<typeof StageExecutionDetailsSchema>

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
  param: v.object({ projectId: v.string() }),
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
  json: SendWorkerMessagesRequestSchema,
  response: SendWorkerMessagesResponseSchema,
})

export const getV1b3ProjectsProjectIdJobsHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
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
      filter: v.picklist(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE']),
      location: v.string(),
      name: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      view: v.picklist([
        'JOB_VIEW_UNKNOWN',
        'JOB_VIEW_SUMMARY',
        'JOB_VIEW_ALL',
        'JOB_VIEW_DESCRIPTION',
      ]),
    }),
  ),
  response: ListJobsResponseSchema,
})

export const postV1b3ProjectsProjectIdJobsHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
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
      location: v.string(),
      replaceJobId: v.string(),
      view: v.picklist([
        'JOB_VIEW_UNKNOWN',
        'JOB_VIEW_SUMMARY',
        'JOB_VIEW_ALL',
        'JOB_VIEW_DESCRIPTION',
      ]),
    }),
  ),
  json: JobSchema,
  response: JobSchema,
})

export const getV1b3ProjectsProjectIdJobsJobIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), jobId: v.string() }),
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
      location: v.string(),
      view: v.picklist([
        'JOB_VIEW_UNKNOWN',
        'JOB_VIEW_SUMMARY',
        'JOB_VIEW_ALL',
        'JOB_VIEW_DESCRIPTION',
      ]),
    }),
  ),
  response: JobSchema,
})

export const putV1b3ProjectsProjectIdJobsJobIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), jobId: v.string() }),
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
      location: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: JobSchema,
  response: JobSchema,
})

export const postV1b3ProjectsProjectIdJobsJobIdDebugGetConfigHandler = defineHandler({
  param: v.object({ projectId: v.string(), jobId: v.string() }),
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
  json: GetDebugConfigRequestSchema,
  response: GetDebugConfigResponseSchema,
})

export const postV1b3ProjectsProjectIdJobsJobIdDebugSendCaptureHandler = defineHandler({
  param: v.object({ projectId: v.string(), jobId: v.string() }),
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
  json: SendDebugCaptureRequestSchema,
  response: SendDebugCaptureResponseSchema,
})

export const getV1b3ProjectsProjectIdJobsJobIdMessagesHandler = defineHandler({
  param: v.object({ projectId: v.string(), jobId: v.string() }),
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
      endTime: v.string(),
      location: v.string(),
      minimumImportance: v.picklist([
        'JOB_MESSAGE_IMPORTANCE_UNKNOWN',
        'JOB_MESSAGE_DEBUG',
        'JOB_MESSAGE_DETAILED',
        'JOB_MESSAGE_BASIC',
        'JOB_MESSAGE_WARNING',
        'JOB_MESSAGE_ERROR',
      ]),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      startTime: v.string(),
    }),
  ),
  response: ListJobMessagesResponseSchema,
})

export const getV1b3ProjectsProjectIdJobsJobIdMetricsHandler = defineHandler({
  param: v.object({ projectId: v.string(), jobId: v.string() }),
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
      location: v.string(),
      startTime: v.string(),
    }),
  ),
  response: JobMetricsSchema,
})

export const postV1b3ProjectsProjectIdJobsJobIdWorkItemsLeaseHandler = defineHandler({
  param: v.object({ projectId: v.string(), jobId: v.string() }),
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
  json: LeaseWorkItemRequestSchema,
  response: LeaseWorkItemResponseSchema,
})

export const postV1b3ProjectsProjectIdJobsJobIdWorkItemsReportStatusHandler = defineHandler({
  param: v.object({ projectId: v.string(), jobId: v.string() }),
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
  json: ReportWorkItemStatusRequestSchema,
  response: ReportWorkItemStatusResponseSchema,
})

export const postV1b3ProjectsProjectIdJobsJobIdSnapshotHandler = defineHandler({
  param: v.object({ projectId: v.string(), jobId: v.string() }),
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
  json: SnapshotJobRequestSchema,
  response: SnapshotSchema,
})

export const getV1b3ProjectsProjectIdJobsAggregatedHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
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
      filter: v.picklist(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE']),
      location: v.string(),
      name: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      view: v.picklist([
        'JOB_VIEW_UNKNOWN',
        'JOB_VIEW_SUMMARY',
        'JOB_VIEW_ALL',
        'JOB_VIEW_DESCRIPTION',
      ]),
    }),
  ),
  response: ListJobsResponseSchema,
})

export const postV1b3ProjectsProjectIdLocationsLocationWorkerMessagesHandler = defineHandler({
  param: v.object({ projectId: v.string(), location: v.string() }),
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
  json: SendWorkerMessagesRequestSchema,
  response: SendWorkerMessagesResponseSchema,
})

export const postV1b3ProjectsProjectIdLocationsLocationFlexTemplatesLaunchHandler = defineHandler({
  param: v.object({ projectId: v.string(), location: v.string() }),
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
  json: LaunchFlexTemplateRequestSchema,
  response: LaunchFlexTemplateResponseSchema,
})

export const getV1b3ProjectsProjectIdLocationsLocationJobsHandler = defineHandler({
  param: v.object({ projectId: v.string(), location: v.string() }),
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
      filter: v.picklist(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE']),
      name: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      view: v.picklist([
        'JOB_VIEW_UNKNOWN',
        'JOB_VIEW_SUMMARY',
        'JOB_VIEW_ALL',
        'JOB_VIEW_DESCRIPTION',
      ]),
    }),
  ),
  response: ListJobsResponseSchema,
})

export const postV1b3ProjectsProjectIdLocationsLocationJobsHandler = defineHandler({
  param: v.object({ projectId: v.string(), location: v.string() }),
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
      replaceJobId: v.string(),
      view: v.picklist([
        'JOB_VIEW_UNKNOWN',
        'JOB_VIEW_SUMMARY',
        'JOB_VIEW_ALL',
        'JOB_VIEW_DESCRIPTION',
      ]),
    }),
  ),
  json: JobSchema,
  response: JobSchema,
})

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), location: v.string(), jobId: v.string() }),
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
      view: v.picklist([
        'JOB_VIEW_UNKNOWN',
        'JOB_VIEW_SUMMARY',
        'JOB_VIEW_ALL',
        'JOB_VIEW_DESCRIPTION',
      ]),
    }),
  ),
  response: JobSchema,
})

export const putV1b3ProjectsProjectIdLocationsLocationJobsJobIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), location: v.string(), jobId: v.string() }),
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
  json: JobSchema,
  response: JobSchema,
})

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugGetConfigHandler =
  defineHandler({
    param: v.object({ projectId: v.string(), location: v.string(), jobId: v.string() }),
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
    json: GetDebugConfigRequestSchema,
    response: GetDebugConfigResponseSchema,
  })

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugSendCaptureHandler =
  defineHandler({
    param: v.object({ projectId: v.string(), location: v.string(), jobId: v.string() }),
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
    json: SendDebugCaptureRequestSchema,
    response: SendDebugCaptureResponseSchema,
  })

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetailsHandler =
  defineHandler({
    param: v.object({ projectId: v.string(), location: v.string(), jobId: v.string() }),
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
    response: JobExecutionDetailsSchema,
  })

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessagesHandler = defineHandler({
  param: v.object({ projectId: v.string(), location: v.string(), jobId: v.string() }),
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
      endTime: v.string(),
      minimumImportance: v.picklist([
        'JOB_MESSAGE_IMPORTANCE_UNKNOWN',
        'JOB_MESSAGE_DEBUG',
        'JOB_MESSAGE_DETAILED',
        'JOB_MESSAGE_BASIC',
        'JOB_MESSAGE_WARNING',
        'JOB_MESSAGE_ERROR',
      ]),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      startTime: v.string(),
    }),
  ),
  response: ListJobMessagesResponseSchema,
})

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetricsHandler = defineHandler({
  param: v.object({ projectId: v.string(), location: v.string(), jobId: v.string() }),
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
      startTime: v.string(),
    }),
  ),
  response: JobMetricsSchema,
})

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshotsHandler = defineHandler({
  param: v.object({ projectId: v.string(), location: v.string(), jobId: v.string() }),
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
  response: ListSnapshotsResponseSchema,
})

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetailsHandler =
  defineHandler({
    param: v.object({
      projectId: v.string(),
      location: v.string(),
      jobId: v.string(),
      stageId: v.string(),
    }),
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
        endTime: v.string(),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
        startTime: v.string(),
      }),
    ),
    response: StageExecutionDetailsSchema,
  })

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsLeaseHandler =
  defineHandler({
    param: v.object({ projectId: v.string(), location: v.string(), jobId: v.string() }),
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
    json: LeaseWorkItemRequestSchema,
    response: LeaseWorkItemResponseSchema,
  })

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsReportStatusHandler =
  defineHandler({
    param: v.object({ projectId: v.string(), location: v.string(), jobId: v.string() }),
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
    json: ReportWorkItemStatusRequestSchema,
    response: ReportWorkItemStatusResponseSchema,
  })

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshotHandler = defineHandler({
  param: v.object({ projectId: v.string(), location: v.string(), jobId: v.string() }),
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
  json: SnapshotJobRequestSchema,
  response: SnapshotSchema,
})

export const getV1b3ProjectsProjectIdLocationsLocationSnapshotsHandler = defineHandler({
  param: v.object({ projectId: v.string(), location: v.string() }),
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
      jobId: v.string(),
    }),
  ),
  response: ListSnapshotsResponseSchema,
})

export const getV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), location: v.string(), snapshotId: v.string() }),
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
  response: SnapshotSchema,
})

export const deleteV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdHandler = defineHandler(
  {
    param: v.object({ projectId: v.string(), location: v.string(), snapshotId: v.string() }),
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
    response: DeleteSnapshotResponseSchema,
  },
)

export const postV1b3ProjectsProjectIdLocationsLocationTemplatesHandler = defineHandler({
  param: v.object({ projectId: v.string(), location: v.string() }),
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
  json: CreateJobFromTemplateRequestSchema,
  response: JobSchema,
})

export const getV1b3ProjectsProjectIdLocationsLocationTemplatesGetHandler = defineHandler({
  param: v.object({ projectId: v.string(), location: v.string() }),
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
      gcsPath: v.string(),
      view: v.literal('METADATA_ONLY'),
    }),
  ),
  response: GetTemplateResponseSchema,
})

export const postV1b3ProjectsProjectIdLocationsLocationTemplatesLaunchHandler = defineHandler({
  param: v.object({ projectId: v.string(), location: v.string() }),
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
      'dynamicTemplate.gcsPath': v.string(),
      'dynamicTemplate.stagingLocation': v.string(),
      gcsPath: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: LaunchTemplateParametersSchema,
  response: LaunchTemplateResponseSchema,
})

export const getV1b3ProjectsProjectIdSnapshotsHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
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
      jobId: v.string(),
      location: v.string(),
    }),
  ),
  response: ListSnapshotsResponseSchema,
})

export const deleteV1b3ProjectsProjectIdSnapshotsHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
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
      location: v.string(),
      snapshotId: v.string(),
    }),
  ),
  response: DeleteSnapshotResponseSchema,
})

export const getV1b3ProjectsProjectIdSnapshotsSnapshotIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), snapshotId: v.string() }),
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
      location: v.string(),
    }),
  ),
  response: SnapshotSchema,
})

export const postV1b3ProjectsProjectIdTemplatesHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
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
  json: CreateJobFromTemplateRequestSchema,
  response: JobSchema,
})

export const getV1b3ProjectsProjectIdTemplatesGetHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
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
      gcsPath: v.string(),
      location: v.string(),
      view: v.literal('METADATA_ONLY'),
    }),
  ),
  response: GetTemplateResponseSchema,
})

export const postV1b3ProjectsProjectIdTemplatesLaunchHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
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
      'dynamicTemplate.gcsPath': v.string(),
      'dynamicTemplate.stagingLocation': v.string(),
      gcsPath: v.string(),
      location: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: LaunchTemplateParametersSchema,
  response: LaunchTemplateResponseSchema,
})
