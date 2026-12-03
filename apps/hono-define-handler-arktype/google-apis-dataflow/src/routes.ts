import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const PositionSchema = scope({
  PositionSchema: [
    {
      'byteOffset?': ['string', '@', 'Position is a byte offset.'],
      'concatPosition?': ['ConcatPositionSchema', '@', 'CloudPosition is a concat position.'],
      'end?': [
        'boolean',
        '@',
        'Position is past all other positions. Also useful for the end position of an unbounded range.',
      ],
      'key?': ['string', '@', 'Position is a string key, ordered lexicographically.'],
      'recordIndex?': ['string', '@', 'Position is a record index.'],
      'shufflePosition?': [
        'string',
        '@',
        'CloudPosition is a base64 encoded BatchShufflePosition (with FIXED sharding).',
      ],
    },
    '@',
    'Position defines a position within a collection of data. The value can be either the end position, a key (used with ordered collections), a byte offset, or a record index.',
  ],
  ConcatPositionSchema: [
    {
      'index?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Index of the inner source.',
      ],
      'position?': ['PositionSchema', '@', 'Position within the inner source.'],
    },
    '@',
    'A position that encapsulates an inner position and an index for the inner position. A ConcatPosition can be used by a reader of a source that encapsulates a set of other sources.',
  ],
}).export().PositionSchema

export type Position = typeof PositionSchema.infer

export const ConcatPositionSchema = scope({
  PositionSchema: [
    {
      'byteOffset?': ['string', '@', 'Position is a byte offset.'],
      'concatPosition?': ['ConcatPositionSchema', '@', 'CloudPosition is a concat position.'],
      'end?': [
        'boolean',
        '@',
        'Position is past all other positions. Also useful for the end position of an unbounded range.',
      ],
      'key?': ['string', '@', 'Position is a string key, ordered lexicographically.'],
      'recordIndex?': ['string', '@', 'Position is a record index.'],
      'shufflePosition?': [
        'string',
        '@',
        'CloudPosition is a base64 encoded BatchShufflePosition (with FIXED sharding).',
      ],
    },
    '@',
    'Position defines a position within a collection of data. The value can be either the end position, a key (used with ordered collections), a byte offset, or a record index.',
  ],
  ConcatPositionSchema: [
    {
      'index?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Index of the inner source.',
      ],
      'position?': ['PositionSchema', '@', 'Position within the inner source.'],
    },
    '@',
    'A position that encapsulates an inner position and an index for the inner position. A ConcatPosition can be used by a reader of a source that encapsulates a set of other sources.',
  ],
}).export().ConcatPositionSchema

export type ConcatPosition = typeof ConcatPositionSchema.infer

export const ApproximateProgressSchema = type({
  'percentComplete?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Obsolete.'),
  'position?': PositionSchema.describe('Obsolete.'),
  'remainingTime?': type('string').describe('Obsolete.'),
}).describe('Obsolete in favor of ApproximateReportedProgress and ApproximateSplitRequest.')

export type ApproximateProgress = typeof ApproximateProgressSchema.infer

export const ReportedParallelismSchema = type({
  'isInfinite?': type('boolean').describe(
    'Specifies whether the parallelism is infinite. If true, "value" is ignored. Infinite parallelism means the service will assume that the work item can always be split into more non-empty work items by dynamic splitting. This is a work-around for lack of support for infinity by the current JSON-based Java RPC stack.',
  ),
  'value?': type('number').describe('Specifies the level of parallelism in case it is finite.'),
}).describe("Represents the level of parallelism in a WorkItem's input, reported by the worker.")

export type ReportedParallelism = typeof ReportedParallelismSchema.infer

export const ApproximateReportedProgressSchema = type({
  'consumedParallelism?': ReportedParallelismSchema.describe(
    'Total amount of parallelism in the portion of input of this task that has already been consumed and is no longer active. In the first two examples above (see remaining_parallelism), the value should be 29 or 2 respectively. The sum of remaining_parallelism and consumed_parallelism should equal the total amount of parallelism in this work item. If specified, must be finite.',
  ),
  'fractionConsumed?': type('number').describe(
    'Completion as fraction of the input consumed, from 0.0 (beginning, nothing consumed), to 1.0 (end of the input, entire input consumed).',
  ),
  'position?': PositionSchema.describe('A Position within the work to represent a progress.'),
  'remainingParallelism?': ReportedParallelismSchema.describe(
    'Total amount of parallelism in the input of this task that remains, (i.e. can be delegated to this task and any new tasks via dynamic splitting). Always at least 1 for non-finished work items and 0 for finished. "Amount of parallelism" refers to how many non-empty parts of the input can be read in parallel. This does not necessarily equal number of records. An input that can be read in parallel down to the individual records is called "perfectly splittable". An example of non-perfectly parallelizable input is a block-compressed file format where a block of records has to be read as a whole, but different blocks can be read in parallel. Examples: * If we are processing record #30 (starting at 1) out of 50 in a perfectly splittable 50-record input, this value should be 21 (20 remaining + 1 current). * If we are reading through block 3 in a block-compressed file consisting of 5 blocks, this value should be 3 (since blocks 4 and 5 can be processed in parallel by new tasks via dynamic splitting and the current task remains processing block 3). * If we are reading through the last block in a block-compressed file, or reading or processing the last record in a perfectly splittable input, this value should be 1, because apart from the current task, no additional remainder can be split off.',
  ),
}).describe('A progress measurement of a WorkItem by a worker.')

export type ApproximateReportedProgress = typeof ApproximateReportedProgressSchema.infer

export const ApproximateSplitRequestSchema = type({
  'fractionConsumed?': type('number').describe(
    'A fraction at which to split the work item, from 0.0 (beginning of the input) to 1.0 (end of the input).',
  ),
  'fractionOfRemainder?': type('number').describe(
    'The fraction of the remainder of work to split the work item at, from 0.0 (split at the current position) to 1.0 (end of the input).',
  ),
  'position?': PositionSchema.describe('A Position at which to split the work item.'),
}).describe('A suggestion by the service to the worker to dynamically split the WorkItem.')

export type ApproximateSplitRequest = typeof ApproximateSplitRequestSchema.infer

export const ParameterSchema = type({
  'key?': type('string').describe('Key or name for this parameter.'),
  'value?': type('unknown').describe('Value for this parameter.'),
}).describe('Structured data associated with this message.')

export type Parameter = typeof ParameterSchema.infer

export const StructuredMessageSchema = type({
  'messageKey?': type('string').describe(
    'Identifier for this message type. Used by external systems to internationalize or personalize message.',
  ),
  'messageText?': type('string').describe('Human-readable version of message.'),
  'parameters?': type(ParameterSchema)
    .array()
    .describe('The structured data associated with this message.'),
}).describe(
  'A rich message format, including a human readable string, a key for identifying the message, and structured data associated with the message for programmatic consumption.',
)

export type StructuredMessage = typeof StructuredMessageSchema.infer

export const AutoscalingEventSchema = type({
  'currentNumWorkers?': type('string').describe('The current number of workers the job has.'),
  'description?': StructuredMessageSchema.describe(
    'A message describing why the system decided to adjust the current number of workers, why it failed, or why the system decided to not make any changes to the number of workers.',
  ),
  'eventType?': type(
    "'TYPE_UNKNOWN' | 'TARGET_NUM_WORKERS_CHANGED' | 'CURRENT_NUM_WORKERS_CHANGED' | 'ACTUATION_FAILURE' | 'NO_CHANGE'",
  ).describe('The type of autoscaling event to report.'),
  'targetNumWorkers?': type('string').describe(
    'The target number of workers the worker pool wants to resize to use.',
  ),
  'time?': type('string').describe(
    'The time this event was emitted to indicate a new target or current num_workers value.',
  ),
  'workerPool?': type('string').describe(
    'A short and friendly name for the worker pool this event refers to.',
  ),
}).describe('A structured message reporting an autoscaling decision made by the Dataflow service.')

export type AutoscalingEvent = typeof AutoscalingEventSchema.infer

export const AutoscalingSettingsSchema = type({
  'algorithm?': type(
    "'AUTOSCALING_ALGORITHM_UNKNOWN' | 'AUTOSCALING_ALGORITHM_NONE' | 'AUTOSCALING_ALGORITHM_BASIC'",
  ).describe('The algorithm to use for autoscaling.'),
  'maxNumWorkers?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of workers to cap scaling at.',
  ),
}).describe('Settings for WorkerPool autoscaling.')

export type AutoscalingSettings = typeof AutoscalingSettingsSchema.infer

export const BigQueryIODetailsSchema = type({
  'dataset?': type('string').describe('Dataset accessed in the connection.'),
  'projectId?': type('string').describe('Project accessed in the connection.'),
  'query?': type('string').describe('Query used to access data in the connection.'),
  'table?': type('string').describe('Table accessed in the connection.'),
}).describe('Metadata for a BigQuery connector used by the job.')

export type BigQueryIODetails = typeof BigQueryIODetailsSchema.infer

export const BigTableIODetailsSchema = type({
  'instanceId?': type('string').describe('InstanceId accessed in the connection.'),
  'projectId?': type('string').describe('ProjectId accessed in the connection.'),
  'tableId?': type('string').describe('TableId accessed in the connection.'),
}).describe('Metadata for a Cloud Bigtable connector used by the job.')

export type BigTableIODetails = typeof BigTableIODetailsSchema.infer

export const CPUTimeSchema = type({
  'rate?': type('number').describe(
    'Average CPU utilization rate (% non-idle cpu / second) since previous sample.',
  ),
  'timestamp?': type('string').describe('Timestamp of the measurement.'),
  'totalMs?': type('string').describe(
    'Total active CPU time across all cores (ie., non-idle) in milliseconds since start-up.',
  ),
}).describe('Modeled after information exposed by /proc/stat.')

export type CPUTime = typeof CPUTimeSchema.infer

export const ComponentSourceSchema = type({
  'name?': type('string').describe('Dataflow service generated name for this source.'),
  'originalTransformOrCollection?': type('string').describe(
    'User name for the original user transform or collection with which this source is most closely associated.',
  ),
  'userName?': type('string').describe(
    'Human-readable name for this transform; may be user or system generated.',
  ),
}).describe('Description of an interstitial value between transforms in an execution stage.')

export type ComponentSource = typeof ComponentSourceSchema.infer

export const ComponentTransformSchema = type({
  'name?': type('string').describe('Dataflow service generated name for this source.'),
  'originalTransform?': type('string').describe(
    'User name for the original user transform with which this transform is most closely associated.',
  ),
  'userName?': type('string').describe(
    'Human-readable name for this transform; may be user or system generated.',
  ),
}).describe('Description of a transform executed as part of an execution stage.')

export type ComponentTransform = typeof ComponentTransformSchema.infer

export const CustomSourceLocationSchema = type({
  'stateful?': type('boolean').describe('Whether this source is stateful.'),
}).describe('Identifies the location of a custom souce.')

export type CustomSourceLocation = typeof CustomSourceLocationSchema.infer

export const PubsubLocationSchema = type({
  'dropLateData?': type('boolean').describe(
    'Indicates whether the pipeline allows late-arriving data.',
  ),
  'idLabel?': type('string').describe(
    'If set, contains a pubsub label from which to extract record ids. If left empty, record deduplication will be strictly best effort.',
  ),
  'subscription?': type('string').describe(
    'A pubsub subscription, in the form of "pubsub.googleapis.com/subscriptions//"',
  ),
  'timestampLabel?': type('string').describe(
    'If set, contains a pubsub label from which to extract record timestamps. If left empty, record timestamps will be generated upon arrival.',
  ),
  'topic?': type('string').describe(
    'A pubsub topic, in the form of "pubsub.googleapis.com/topics//"',
  ),
  'trackingSubscription?': type('string').describe(
    'If set, specifies the pubsub subscription that will be used for tracking custom time timestamps for watermark estimation.',
  ),
  'withAttributes?': type('boolean').describe(
    'If true, then the client has requested to get pubsub attributes.',
  ),
}).describe(
  'Identifies a pubsub location to use for transferring data into or out of a streaming Dataflow job.',
)

export type PubsubLocation = typeof PubsubLocationSchema.infer

export const StreamingSideInputLocationSchema = type({
  'stateFamily?': type('string').describe(
    'Identifies the state family where this side input is stored.',
  ),
  'tag?': type('string').describe(
    'Identifies the particular side input within the streaming Dataflow job.',
  ),
}).describe('Identifies the location of a streaming side input.')

export type StreamingSideInputLocation = typeof StreamingSideInputLocationSchema.infer

export const StreamingStageLocationSchema = type({
  'streamId?': type('string').describe(
    'Identifies the particular stream within the streaming Dataflow job.',
  ),
}).describe(
  'Identifies the location of a streaming computation stage, for stage-to-stage communication.',
)

export type StreamingStageLocation = typeof StreamingStageLocationSchema.infer

export const StreamLocationSchema = type({
  'customSourceLocation?': CustomSourceLocationSchema.describe('The stream is a custom source.'),
  'pubsubLocation?': PubsubLocationSchema.describe('The stream is a pubsub stream.'),
  'sideInputLocation?': StreamingSideInputLocationSchema.describe(
    'The stream is a streaming side input.',
  ),
  'streamingStageLocation?': StreamingStageLocationSchema.describe(
    'The stream is part of another computation within the current streaming Dataflow job.',
  ),
}).describe(
  'Describes a stream of data, either as input to be processed or as output of a streaming Dataflow job.',
)

export type StreamLocation = typeof StreamLocationSchema.infer

export const KeyRangeLocationSchema = type({
  'dataDisk?': type('string').describe(
    'The name of the data disk where data for this range is stored. This name is local to the Google Cloud Platform project and uniquely identifies the disk within that project, for example "myproject-1014-104817-4c2-harness-0-disk-1".',
  ),
  'deliveryEndpoint?': type('string').describe(
    'The physical location of this range assignment to be used for streaming computation cross-worker message delivery.',
  ),
  'deprecatedPersistentDirectory?': type('string').describe(
    'DEPRECATED. The location of the persistent state for this range, as a persistent directory in the worker local filesystem.',
  ),
  'end?': type('string').describe('The end (exclusive) of the key range.'),
  'start?': type('string').describe('The start (inclusive) of the key range.'),
}).describe(
  'Location information for a specific key-range of a sharded computation. Currently we only support UTF-8 character splits to simplify encoding into JSON.',
)

export type KeyRangeLocation = typeof KeyRangeLocationSchema.infer

export const StateFamilyConfigSchema = type({
  'isRead?': type('boolean').describe('If true, this family corresponds to a read operation.'),
  'stateFamily?': type('string').describe('The state family value.'),
}).describe('State family configuration.')

export type StateFamilyConfig = typeof StateFamilyConfigSchema.infer

export const ComputationTopologySchema = type({
  'computationId?': type('string').describe('The ID of the computation.'),
  'inputs?': type(StreamLocationSchema).array().describe('The inputs to the computation.'),
  'keyRanges?': type(KeyRangeLocationSchema)
    .array()
    .describe('The key ranges processed by the computation.'),
  'outputs?': type(StreamLocationSchema).array().describe('The outputs from the computation.'),
  'stateFamilies?': type(StateFamilyConfigSchema).array().describe('The state family values.'),
  'systemStageName?': type('string').describe('The system stage name.'),
}).describe('All configuration data for a particular Computation.')

export type ComputationTopology = typeof ComputationTopologySchema.infer

export const FlexTemplateRuntimeEnvironmentSchema = type({
  'additionalExperiments?': type('string[]').describe('Additional experiment flags for the job.'),
  'additionalUserLabels?': type({ '[string]': 'string' }).describe(
    'Additional user labels to be specified for the job. Keys and values must follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) page. An object containing a list of "key": value pairs. Example: { "name": "wrench", "mass": "1kg", "count": "3" }.',
  ),
  'autoscalingAlgorithm?': type(
    "'AUTOSCALING_ALGORITHM_UNKNOWN' | 'AUTOSCALING_ALGORITHM_NONE' | 'AUTOSCALING_ALGORITHM_BASIC'",
  ).describe('The algorithm to use for autoscaling'),
  'diskSizeGb?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Worker disk size, in gigabytes.',
  ),
  'dumpHeapOnOom?': type('boolean').describe(
    'If true, when processing time is spent almost entirely on garbage collection (GC), saves a heap dump before ending the thread or process. If false, ends the thread or process without saving a heap dump. Does not save a heap dump when the Java Virtual Machine (JVM) has an out of memory error during processing. The location of the heap file is either echoed back to the user, or the user is given the opportunity to download the heap file.',
  ),
  'enableLauncherVmSerialPortLogging?': type('boolean').describe(
    'If true serial port logging will be enabled for the launcher VM.',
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
  'launcherMachineType?': type('string').describe(
    'The machine type to use for launching the job. The default is n1-standard-1.',
  ),
  'machineType?': type('string').describe(
    'The machine type to use for the job. Defaults to the value from the template if not specified.',
  ),
  'maxWorkers?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of Google Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000.',
  ),
  'network?': type('string').describe(
    'Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
  ),
  'numWorkers?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The initial number of Google Compute Engine instances for the job.',
  ),
  'saveHeapDumpsToGcsPath?': type('string').describe(
    'Cloud Storage bucket (directory) to upload heap dumps to. Enabling this field implies that `dump_heap_on_oom` is set to true.',
  ),
  'sdkContainerImage?': type('string').describe(
    "Docker registry location of container image to use for the 'worker harness. Default is the container for the version of the SDK. Note this field is only valid for portable pipelines.",
  ),
  'serviceAccountEmail?': type('string').describe(
    'The email address of the service account to run the job as.',
  ),
  'stagingLocation?': type('string').describe(
    'The Cloud Storage path for staging local files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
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
}).describe('The environment values to be set at runtime for flex template.')

export type FlexTemplateRuntimeEnvironment = typeof FlexTemplateRuntimeEnvironmentSchema.infer

export const ParameterMetadataSchema = type({
  'customMetadata?': type({ '[string]': 'string' }).describe(
    'Optional. Additional metadata for describing this parameter.',
  ),
  'groupName?': type('string').describe(
    'Optional. Specifies a group name for this parameter to be rendered under. Group header text will be rendered exactly as specified in this field. Only considered when parent_name is NOT provided.',
  ),
  'helpText?': type('string').describe('Required. The help text to display for the parameter.'),
  'isOptional?': type('boolean').describe(
    'Optional. Whether the parameter is optional. Defaults to false.',
  ),
  'label?': type('string').describe('Required. The label to display for the parameter.'),
  'name?': type('string').describe('Required. The name of the parameter.'),
  'paramType?': type(
    "'DEFAULT' | 'TEXT' | 'GCS_READ_BUCKET' | 'GCS_WRITE_BUCKET' | 'GCS_READ_FILE' | 'GCS_WRITE_FILE' | 'GCS_READ_FOLDER' | 'GCS_WRITE_FOLDER' | 'PUBSUB_TOPIC' | 'PUBSUB_SUBSCRIPTION' | 'BIGQUERY_TABLE' | 'JAVASCRIPT_UDF_FILE'",
  ).describe('Optional. The type of the parameter. Used for selecting input picker.'),
  'parentName?': type('string').describe(
    "Optional. Specifies the name of the parent parameter. Used in conjunction with 'parent_trigger_values' to make this parameter conditional (will only be rendered conditionally). Should be mappable to a ParameterMetadata.name field.",
  ),
  'parentTriggerValues?': type('string[]').describe(
    "Optional. The value(s) of the 'parent_name' parameter which will trigger this parameter to be shown. If left empty, ANY non-empty value in parent_name will trigger this parameter to be shown. Only considered when this parameter is conditional (when 'parent_name' has been provided).",
  ),
  'regexes?': type('string[]').describe('Optional. Regexes that the parameter must match.'),
}).describe('Metadata for a specific parameter.')

export type ParameterMetadata = typeof ParameterMetadataSchema.infer

export const TemplateMetadataSchema = type({
  'description?': type('string').describe('Optional. A description of the template.'),
  'name?': type('string').describe('Required. The name of the template.'),
  'parameters?': type(ParameterMetadataSchema).array().describe('The parameters for the template.'),
}).describe('Metadata describing a template.')

export type TemplateMetadata = typeof TemplateMetadataSchema.infer

export const SDKInfoSchema = type({
  'language?': type("'UNKNOWN' | 'JAVA' | 'PYTHON' | 'GO'").describe('Required. The SDK Language.'),
  'version?': type('string').describe('Optional. The SDK version.'),
}).describe('SDK Information.')

export type SDKInfo = typeof SDKInfoSchema.infer

export const ContainerSpecSchema = type({
  'defaultEnvironment?': FlexTemplateRuntimeEnvironmentSchema.describe(
    'Default runtime environment for the job.',
  ),
  'image?': type('string').describe(
    'Name of the docker container image. E.g., gcr.io/project/some-image',
  ),
  'imageRepositoryCertPath?': type('string').describe(
    'Cloud Storage path to self-signed certificate of private registry.',
  ),
  'imageRepositoryPasswordSecretId?': type('string').describe(
    'Secret Manager secret id for password to authenticate to private registry.',
  ),
  'imageRepositoryUsernameSecretId?': type('string').describe(
    'Secret Manager secret id for username to authenticate to private registry.',
  ),
  'metadata?': TemplateMetadataSchema.describe(
    'Metadata describing a template including description and validation rules.',
  ),
  'sdkInfo?': SDKInfoSchema.describe('Required. SDK info of the Flex Template.'),
}).describe('Container Spec.')

export type ContainerSpec = typeof ContainerSpecSchema.infer

export const CounterMetadataSchema = type({
  'description?': type('string').describe('Human-readable description of the counter semantics.'),
  'kind?': type(
    "'INVALID' | 'SUM' | 'MAX' | 'MIN' | 'MEAN' | 'OR' | 'AND' | 'SET' | 'DISTRIBUTION' | 'LATEST_VALUE'",
  ).describe('Counter aggregation kind.'),
  'otherUnits?': type('string').describe('A string referring to the unit type.'),
  'standardUnits?': type(
    "'BYTES' | 'BYTES_PER_SEC' | 'MILLISECONDS' | 'MICROSECONDS' | 'NANOSECONDS' | 'TIMESTAMP_MSEC' | 'TIMESTAMP_USEC' | 'TIMESTAMP_NSEC'",
  ).describe('System defined Units, see above enum.'),
}).describe('CounterMetadata includes all static non-name non-value counter attributes.')

export type CounterMetadata = typeof CounterMetadataSchema.infer

export const CounterStructuredNameSchema = type({
  'componentStepName?': type('string').describe(
    'Name of the optimized step being executed by the workers.',
  ),
  'executionStepName?': type('string').describe(
    'Name of the stage. An execution step contains multiple component steps.',
  ),
  'inputIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Index of an input collection that's being read from/written to as a side input. The index identifies a step's side inputs starting by 1 (e.g. the first side input has input_index 1, the third has input_index 3). Side inputs are identified by a pair of (original_step_name, input_index). This field helps uniquely identify them.",
  ),
  'name?': type('string').describe(
    'Counter name. Not necessarily globally-unique, but unique within the context of the other fields. Required.',
  ),
  'origin?': type("'SYSTEM' | 'USER'").describe('One of the standard Origins defined above.'),
  'originNamespace?': type('string').describe(
    "A string containing a more specific namespace of the counter's origin.",
  ),
  'originalRequestingStepName?': type('string').describe(
    'The step name requesting an operation, such as GBK. I.e. the ParDo causing a read/write from shuffle to occur, or a read from side inputs.',
  ),
  'originalStepName?': type('string').describe(
    "System generated name of the original step in the user's graph, before optimization.",
  ),
  'portion?': type("'ALL' | 'KEY' | 'VALUE'").describe(
    'Portion of this counter, either key or value.',
  ),
  'workerId?': type('string').describe('ID of a particular worker.'),
}).describe(
  'Identifies a counter within a per-job namespace. Counters whose structured names are the same get merged into a single value for the job.',
)

export type CounterStructuredName = typeof CounterStructuredNameSchema.infer

export const CounterStructuredNameAndMetadataSchema = type({
  'metadata?': CounterMetadataSchema.describe('Metadata associated with a counter'),
  'name?': CounterStructuredNameSchema.describe('Structured name of the counter.'),
}).describe('A single message which encapsulates structured name and metadata for a given counter.')

export type CounterStructuredNameAndMetadata = typeof CounterStructuredNameAndMetadataSchema.infer

export const SplitInt64Schema = type({
  'highBits?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The high order bits, including the sign: n >> 32.',
  ),
  'lowBits?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The low order bits: n & 0xffffffff.',
  ),
}).describe(
  'A representation of an int64, n, that is immune to precision loss when encoded in JSON.',
)

export type SplitInt64 = typeof SplitInt64Schema.infer

export const HistogramSchema = type({
  'bucketCounts?': type('string[]').describe(
    'Counts of values in each bucket. For efficiency, prefix and trailing buckets with count = 0 are elided. Buckets can store the full range of values of an unsigned long, with ULLONG_MAX falling into the 59th bucket with range [1e19, 2e19).',
  ),
  'firstBucketOffset?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Starting index of first stored bucket. The non-inclusive upper-bound of the ith bucket is given by: pow(10,(i-first_bucket_offset)/3) * (1,2,5)[(i-first_bucket_offset)%3]',
  ),
}).describe(
  'Histogram of value counts for a distribution. Buckets have an inclusive lower bound and exclusive upper bound and use "1,2,5 bucketing": The first bucket range is from [0,1) and all subsequent bucket boundaries are powers of ten multiplied by 1, 2, or 5. Thus, bucket boundaries are 0, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, ... Negative values are not supported.',
)

export type Histogram = typeof HistogramSchema.infer

export const DistributionUpdateSchema = type({
  'count?': SplitInt64Schema.describe(
    'The count of the number of elements present in the distribution.',
  ),
  'histogram?': HistogramSchema.describe(
    '(Optional) Histogram of value counts for the distribution.',
  ),
  'max?': SplitInt64Schema.describe('The maximum value present in the distribution.'),
  'min?': SplitInt64Schema.describe('The minimum value present in the distribution.'),
  'sum?': SplitInt64Schema.describe(
    "Use an int64 since we'd prefer the added precision. If overflow is a common problem we can detect it and use an additional int64 or a double.",
  ),
  'sumOfSquares?': type('number').describe(
    'Use a double since the sum of squares is likely to overflow int64.',
  ),
}).describe('A metric value representing a distribution.')

export type DistributionUpdate = typeof DistributionUpdateSchema.infer

export const FloatingPointListSchema = type({
  'elements?': type('number[]').describe('Elements of the list.'),
}).describe('A metric value representing a list of floating point numbers.')

export type FloatingPointList = typeof FloatingPointListSchema.infer

export const FloatingPointMeanSchema = type({
  'count?': SplitInt64Schema.describe('The number of values being aggregated.'),
  'sum?': type('number').describe('The sum of all values being aggregated.'),
}).describe('A representation of a floating point mean metric contribution.')

export type FloatingPointMean = typeof FloatingPointMeanSchema.infer

export const IntegerGaugeSchema = type({
  'timestamp?': type('string').describe(
    'The time at which this value was measured. Measured as msecs from epoch.',
  ),
  'value?': SplitInt64Schema.describe('The value of the variable represented by this gauge.'),
}).describe('A metric value representing temporal values of a variable.')

export type IntegerGauge = typeof IntegerGaugeSchema.infer

export const IntegerListSchema = type({
  'elements?': type(SplitInt64Schema).array().describe('Elements of the list.'),
}).describe('A metric value representing a list of integers.')

export type IntegerList = typeof IntegerListSchema.infer

export const IntegerMeanSchema = type({
  'count?': SplitInt64Schema.describe('The number of values being aggregated.'),
  'sum?': SplitInt64Schema.describe('The sum of all values being aggregated.'),
}).describe('A representation of an integer mean metric contribution.')

export type IntegerMean = typeof IntegerMeanSchema.infer

export const NameAndKindSchema = type({
  'kind?': type(
    "'INVALID' | 'SUM' | 'MAX' | 'MIN' | 'MEAN' | 'OR' | 'AND' | 'SET' | 'DISTRIBUTION' | 'LATEST_VALUE'",
  ).describe('Counter aggregation kind.'),
  'name?': type('string').describe('Name of the counter.'),
}).describe('Basic metadata about a counter.')

export type NameAndKind = typeof NameAndKindSchema.infer

export const StringListSchema = type({
  'elements?': type('string[]').describe('Elements of the list.'),
}).describe('A metric value representing a list of strings.')

export type StringList = typeof StringListSchema.infer

export const CounterUpdateSchema = type({
  'boolean?': type('boolean').describe('Boolean value for And, Or.'),
  'cumulative?': type('boolean').describe(
    'True if this counter is reported as the total cumulative aggregate value accumulated since the worker started working on this WorkItem. By default this is false, indicating that this counter is reported as a delta.',
  ),
  'distribution?': DistributionUpdateSchema.describe('Distribution data'),
  'floatingPoint?': type('number').describe('Floating point value for Sum, Max, Min.'),
  'floatingPointList?': FloatingPointListSchema.describe(
    'List of floating point numbers, for Set.',
  ),
  'floatingPointMean?': FloatingPointMeanSchema.describe(
    'Floating point mean aggregation value for Mean.',
  ),
  'integer?': SplitInt64Schema.describe('Integer value for Sum, Max, Min.'),
  'integerGauge?': IntegerGaugeSchema.describe('Gauge data'),
  'integerList?': IntegerListSchema.describe('List of integers, for Set.'),
  'integerMean?': IntegerMeanSchema.describe('Integer mean aggregation value for Mean.'),
  'internal?': type('unknown').describe(
    'Value for internally-defined counters used by the Dataflow service.',
  ),
  'nameAndKind?': NameAndKindSchema.describe('Counter name and aggregation type.'),
  'shortId?': type('string').describe(
    'The service-generated short identifier for this counter. The short_id -> (name, metadata) mapping is constant for the lifetime of a job.',
  ),
  'stringList?': StringListSchema.describe('List of strings, for Set.'),
  'structuredNameAndMetadata?': CounterStructuredNameAndMetadataSchema.describe(
    'Counter structured name and metadata.',
  ),
}).describe('An update to a Counter sent from a worker.')

export type CounterUpdate = typeof CounterUpdateSchema.infer

export const RuntimeEnvironmentSchema = type({
  'additionalExperiments?': type('string[]').describe(
    'Optional. Additional experiment flags for the job, specified with the `--experiments` option.',
  ),
  'additionalUserLabels?': type({ '[string]': 'string' }).describe(
    'Optional. Additional user labels to be specified for the job. Keys and values should follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) page. An object containing a list of "key": value pairs. Example: { "name": "wrench", "mass": "1kg", "count": "3" }.',
  ),
  'bypassTempDirValidation?': type('boolean').describe(
    "Optional. Whether to bypass the safety checks for the job's temporary directory. Use with caution.",
  ),
  'enableStreamingEngine?': type('boolean').describe(
    'Optional. Whether to enable Streaming Engine for the job.',
  ),
  'ipConfiguration?': type(
    "'WORKER_IP_UNSPECIFIED' | 'WORKER_IP_PUBLIC' | 'WORKER_IP_PRIVATE'",
  ).describe('Optional. Configuration for VM IPs.'),
  'kmsKeyName?': type('string').describe(
    'Optional. Name for the Cloud KMS key for the job. Key format is: projects//locations//keyRings//cryptoKeys/',
  ),
  'machineType?': type('string').describe(
    'Optional. The machine type to use for the job. Defaults to the value from the template if not specified.',
  ),
  'maxWorkers?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. The maximum number of Google Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000. The default value is 1.',
  ),
  'network?': type('string').describe(
    'Optional. Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
  ),
  'numWorkers?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. The initial number of Google Compute Engine instances for the job. The default value is 11.',
  ),
  'serviceAccountEmail?': type('string').describe(
    'Optional. The email address of the service account to run the job as.',
  ),
  'subnetwork?': type('string').describe(
    'Optional. Subnetwork to which VMs will be assigned, if desired. You can specify a subnetwork using either a complete URL or an abbreviated path. Expected to be of the form "https://www.googleapis.com/compute/v1/projects/HOST_PROJECT_ID/regions/REGION/subnetworks/SUBNETWORK" or "regions/REGION/subnetworks/SUBNETWORK". If the subnetwork is located in a Shared VPC network, you must use the complete URL.',
  ),
  'tempLocation?': type('string').describe(
    'Required. The Cloud Storage path to use for temporary files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
  ),
  'workerRegion?': type('string').describe(
    'Required. The Compute Engine region (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1". Mutually exclusive with worker_zone. If neither worker_region nor worker_zone is specified, default to the control plane\'s region.',
  ),
  'workerZone?': type('string').describe(
    'Optional. The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane\'s region is chosen based on available capacity. If both `worker_zone` and `zone` are set, `worker_zone` takes precedence.',
  ),
  'zone?': type('string').describe(
    'Optional. The Compute Engine [availability zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones) for launching worker instances to run your pipeline. In the future, worker_zone will take precedence.',
  ),
}).describe('The environment values to set at runtime.')

export type RuntimeEnvironment = typeof RuntimeEnvironmentSchema.infer

export const CreateJobFromTemplateRequestSchema = type({
  'environment?': RuntimeEnvironmentSchema.describe('The runtime environment for the job.'),
  'gcsPath?': type('string').describe(
    'Required. A Cloud Storage path to the template from which to create the job. Must be a valid Cloud Storage URL, beginning with `gs://`.',
  ),
  'jobName?': type('string').describe('Required. The job name to use for the created job.'),
  'location?': type('string').describe(
    'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) to which to direct the request.',
  ),
  'parameters?': type({ '[string]': 'string' }).describe(
    'The runtime parameters to pass to the job.',
  ),
}).describe('A request to create a Cloud Dataflow job from a template.')

export type CreateJobFromTemplateRequest = typeof CreateJobFromTemplateRequestSchema.infer

export const DataDiskAssignmentSchema = type({
  'dataDisks?': type('string[]').describe(
    'Mounted data disks. The order is important a data disk\'s 0-based index in this list defines which persistent directory the disk is mounted to, for example the list of { "myproject-1014-104817-4c2-harness-0-disk-0" }, { "myproject-1014-104817-4c2-harness-0-disk-1" }.',
  ),
  'vmInstance?': type('string').describe(
    'VM instance name the data disks mounted to, for example "myproject-1014-104817-4c2-harness-0".',
  ),
}).describe('Data disk assignment for a given VM instance.')

export type DataDiskAssignment = typeof DataDiskAssignmentSchema.infer

export const DatastoreIODetailsSchema = type({
  'namespace?': type('string').describe('Namespace used in the connection.'),
  'projectId?': type('string').describe('ProjectId accessed in the connection.'),
}).describe('Metadata for a Datastore connector used by the job.')

export type DatastoreIODetails = typeof DatastoreIODetailsSchema.infer

export const DebugOptionsSchema = type({
  'enableHotKeyLogging?': type('boolean').describe(
    "When true, enables the logging of the literal hot key to the user's Cloud Logging.",
  ),
}).describe('Describes any options that have an effect on the debugging of pipelines.')

export type DebugOptions = typeof DebugOptionsSchema.infer

export const DeleteSnapshotResponseSchema = type({}).describe('Response from deleting a snapshot.')

export type DeleteSnapshotResponse = typeof DeleteSnapshotResponseSchema.infer

export const SourceMetadataSchema = type({
  'estimatedSizeBytes?': type('string').describe(
    'An estimate of the total size (in bytes) of the data that would be read from this source. This estimate is in terms of external storage size, before any decompression or other processing done by the reader.',
  ),
  'infinite?': type('boolean').describe(
    'Specifies that the size of this source is known to be infinite (this is a streaming source).',
  ),
  'producesSortedKeys?': type('boolean').describe(
    'Whether this source is known to produce key/value pairs with the (encoded) keys in lexicographically sorted order.',
  ),
}).describe(
  'Metadata about a Source useful for automatically optimizing and tuning the pipeline, etc.',
)

export type SourceMetadata = typeof SourceMetadataSchema.infer

export const SourceSchema = type({
  'baseSpecs?': type(type({ '[string]': type('unknown').describe('Properties of the object.') }))
    .array()
    .describe(
      'While splitting, sources may specify the produced bundles as differences against another source, in order to save backend-side memory and allow bigger jobs. For details, see SourceSplitRequest. To support this use case, the full set of parameters of the source is logically obtained by taking the latest explicitly specified value of each parameter in the order: base_specs (later items win), spec (overrides anything in base_specs).',
    ),
  'codec?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'The codec to use to decode data read from the source.',
  ),
  'doesNotNeedSplitting?': type('boolean').describe(
    "Setting this value to true hints to the framework that the source doesn't need splitting, and using SourceSplitRequest on it would yield SOURCE_SPLIT_OUTCOME_USE_CURRENT. E.g. a file splitter may set this to true when splitting a single file into a set of byte ranges of appropriate size, and set this to false when splitting a filepattern into individual files. However, for efficiency, a file splitter may decide to produce file subranges directly from the filepattern to avoid a splitting round-trip. See SourceSplitRequest for an overview of the splitting process. This field is meaningful only in the Source objects populated by the user (e.g. when filling in a DerivedSource). Source objects supplied by the framework to the user don't have this field populated.",
  ),
  'metadata?': SourceMetadataSchema.describe(
    "Optionally, metadata for this source can be supplied right away, avoiding a SourceGetMetadataOperation roundtrip (see SourceOperationRequest). This field is meaningful only in the Source objects populated by the user (e.g. when filling in a DerivedSource). Source objects supplied by the framework to the user don't have this field populated.",
  ),
  'spec?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'The source to read from, plus its parameters.',
  ),
}).describe('A source that records can be read and decoded from.')

export type Source = typeof SourceSchema.infer

export const DerivedSourceSchema = type({
  'derivationMode?': type(
    "'SOURCE_DERIVATION_MODE_UNKNOWN' | 'SOURCE_DERIVATION_MODE_INDEPENDENT' | 'SOURCE_DERIVATION_MODE_CHILD_OF_CURRENT' | 'SOURCE_DERIVATION_MODE_SIBLING_OF_CURRENT'",
  ).describe('What source to base the produced source on (if any).'),
  'source?': SourceSchema.describe('Specification of the source.'),
}).describe(
  'Specification of one of the bundles produced as a result of splitting a Source (e.g. when executing a SourceSplitRequest, or when splitting an active task using WorkItemStatus.dynamic_source_split), relative to the source being split.',
)

export type DerivedSource = typeof DerivedSourceSchema.infer

export const DiskSchema = type({
  'diskType?': type('string').describe(
    'Disk storage type, as defined by Google Compute Engine. This must be a disk type appropriate to the project and zone in which the workers will run. If unknown or unspecified, the service will attempt to choose a reasonable default. For example, the standard persistent disk type is a resource name typically ending in "pd-standard". If SSD persistent disks are available, the resource name typically ends with "pd-ssd". The actual valid values are defined the Google Compute Engine API, not by the Cloud Dataflow API; consult the Google Compute Engine documentation for more information about determining the set of available disk types for a particular project and zone. Google Compute Engine Disk types are local to a particular project in a particular zone, and so the resource name will typically look something like this: compute.googleapis.com/projects/project-id/zones/zone/diskTypes/pd-standard',
  ),
  'mountPoint?': type('string').describe('Directory in a VM where disk is mounted.'),
  'sizeGb?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Size of disk in GB. If zero or unspecified, the service will attempt to choose a reasonable default.',
  ),
}).describe('Describes the data disk used by a workflow job.')

export type Disk = typeof DiskSchema.infer

export const DisplayDataSchema = type({
  'boolValue?': type('boolean').describe('Contains value if the data is of a boolean type.'),
  'durationValue?': type('string').describe('Contains value if the data is of duration type.'),
  'floatValue?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Contains value if the data is of float type.'),
  'int64Value?': type('string').describe('Contains value if the data is of int64 type.'),
  'javaClassValue?': type('string').describe('Contains value if the data is of java class type.'),
  'key?': type('string').describe(
    'The key identifying the display data. This is intended to be used as a label for the display data when viewed in a dax monitoring system.',
  ),
  'label?': type('string').describe('An optional label to display in a dax UI for the element.'),
  'namespace?': type('string').describe(
    'The namespace for the key. This is usually a class name or programming language namespace (i.e. python module) which defines the display data. This allows a dax monitoring system to specially handle the data and perform custom rendering.',
  ),
  'shortStrValue?': type('string').describe(
    'A possible additional shorter value to display. For example a java_class_name_value of com.mypackage.MyDoFn will be stored with MyDoFn as the short_str_value and com.mypackage.MyDoFn as the java_class_name value. short_str_value can be displayed and java_class_name_value will be displayed as a tooltip.',
  ),
  'strValue?': type('string').describe('Contains value if the data is of string type.'),
  'timestampValue?': type('string').describe('Contains value if the data is of timestamp type.'),
  'url?': type('string').describe('An optional full URL.'),
}).describe('Data provided with a pipeline or transform to provide descriptive info.')

export type DisplayData = typeof DisplayDataSchema.infer

export const DynamicSourceSplitSchema = type({
  'primary?': DerivedSourceSchema.describe(
    'Primary part (continued to be processed by worker). Specified relative to the previously-current source. Becomes current.',
  ),
  'residual?': DerivedSourceSchema.describe(
    'Residual part (returned to the pool of work). Specified relative to the previously-current source.',
  ),
}).describe(
  "When a task splits using WorkItemStatus.dynamic_source_split, this message describes the two parts of the split relative to the description of the current task's input.",
)

export type DynamicSourceSplit = typeof DynamicSourceSplitSchema.infer

export const PackageSchema = type({
  'location?': type('string').describe(
    'The resource to read the package from. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket} bucket.storage.googleapis.com/',
  ),
  'name?': type('string').describe('The name of the package.'),
}).describe(
  "The packages that must be installed in order for a worker to run the steps of the Cloud Dataflow job that will be assigned to its worker pool. This is the mechanism by which the Cloud Dataflow SDK causes code to be loaded onto the workers. For example, the Cloud Dataflow Java SDK might use this to install jars containing the user's code and all of the various dependencies (libraries, data files, etc.) required in order for that code to run.",
)

export type Package = typeof PackageSchema.infer

export const SdkHarnessContainerImageSchema = type({
  'capabilities?': type('string[]').describe(
    'The set of capabilities enumerated in the above Environment proto. See also [beam_runner_api.proto](https://github.com/apache/beam/blob/master/model/pipeline/src/main/proto/org/apache/beam/model/pipeline/v1/beam_runner_api.proto)',
  ),
  'containerImage?': type('string').describe(
    'A docker container image that resides in Google Container Registry.',
  ),
  'environmentId?': type('string').describe(
    'Environment ID for the Beam runner API proto Environment that corresponds to the current SDK Harness.',
  ),
  'useSingleCorePerContainer?': type('boolean').describe(
    'If true, recommends the Dataflow service to use only one core per SDK container instance with this image. If false (or unset) recommends using more than one core per SDK container instance with this image for efficiency. Note that Dataflow service may choose to override this property if needed.',
  ),
}).describe('Defines an SDK harness container for executing Dataflow pipelines.')

export type SdkHarnessContainerImage = typeof SdkHarnessContainerImageSchema.infer

export const WorkerSettingsSchema = type({
  'baseUrl?': type('string').describe(
    'The base URL for accessing Google Cloud APIs. When workers access Google Cloud APIs, they logically do so via relative URLs. If this field is specified, it supplies the base URL to use for resolving these relative URLs. The normative algorithm used is defined by RFC 1808, "Relative Uniform Resource Locators". If not specified, the default value is "http://www.googleapis.com/"',
  ),
  'reportingEnabled?': type('boolean').describe(
    'Whether to send work progress updates to the service.',
  ),
  'servicePath?': type('string').describe(
    'The Cloud Dataflow service path relative to the root URL, for example, "dataflow/v1b3/projects".',
  ),
  'shuffleServicePath?': type('string').describe(
    'The Shuffle service path relative to the root URL, for example, "shuffle/v1beta1".',
  ),
  'tempStoragePrefix?': type('string').describe(
    'The prefix of the resources the system should use for temporary storage. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
  ),
  'workerId?': type('string').describe('The ID of the worker running this pipeline.'),
}).describe('Provides data to pass through to the worker harness.')

export type WorkerSettings = typeof WorkerSettingsSchema.infer

export const TaskRunnerSettingsSchema = type({
  'alsologtostderr?': type('boolean').describe(
    'Whether to also send taskrunner log info to stderr.',
  ),
  'baseTaskDir?': type('string').describe(
    'The location on the worker for task-specific subdirectories.',
  ),
  'baseUrl?': type('string').describe(
    'The base URL for the taskrunner to use when accessing Google Cloud APIs. When workers access Google Cloud APIs, they logically do so via relative URLs. If this field is specified, it supplies the base URL to use for resolving these relative URLs. The normative algorithm used is defined by RFC 1808, "Relative Uniform Resource Locators". If not specified, the default value is "http://www.googleapis.com/"',
  ),
  'commandlinesFileName?': type('string').describe('The file to store preprocessing commands in.'),
  'continueOnException?': type('boolean').describe(
    'Whether to continue taskrunner if an exception is hit.',
  ),
  'dataflowApiVersion?': type('string').describe('The API version of endpoint, e.g. "v1b3"'),
  'harnessCommand?': type('string').describe('The command to launch the worker harness.'),
  'languageHint?': type('string').describe('The suggested backend language.'),
  'logDir?': type('string').describe('The directory on the VM to store logs.'),
  'logToSerialconsole?': type('boolean').describe(
    'Whether to send taskrunner log info to Google Compute Engine VM serial console.',
  ),
  'logUploadLocation?': type('string').describe(
    'Indicates where to put logs. If this is not specified, the logs will not be uploaded. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
  ),
  'oauthScopes?': type('string[]').describe(
    'The OAuth2 scopes to be requested by the taskrunner in order to access the Cloud Dataflow API.',
  ),
  'parallelWorkerSettings?': WorkerSettingsSchema.describe(
    'The settings to pass to the parallel worker harness.',
  ),
  'streamingWorkerMainClass?': type('string').describe('The streaming worker main class name.'),
  'taskGroup?': type('string').describe(
    'The UNIX group ID on the worker VM to use for tasks launched by taskrunner; e.g. "wheel".',
  ),
  'taskUser?': type('string').describe(
    'The UNIX user ID on the worker VM to use for tasks launched by taskrunner; e.g. "root".',
  ),
  'tempStoragePrefix?': type('string').describe(
    'The prefix of the resources the taskrunner should use for temporary storage. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
  ),
  'vmId?': type('string').describe('The ID string of the VM.'),
  'workflowFileName?': type('string').describe('The file to store the workflow in.'),
}).describe('Taskrunner configuration settings.')

export type TaskRunnerSettings = typeof TaskRunnerSettingsSchema.infer

export const WorkerPoolSchema = type({
  'autoscalingSettings?': AutoscalingSettingsSchema.describe(
    'Settings for autoscaling of this WorkerPool.',
  ),
  'dataDisks?': type(DiskSchema)
    .array()
    .describe('Data disks that are used by a VM in this workflow.'),
  'defaultPackageSet?': type(
    "'DEFAULT_PACKAGE_SET_UNKNOWN' | 'DEFAULT_PACKAGE_SET_NONE' | 'DEFAULT_PACKAGE_SET_JAVA' | 'DEFAULT_PACKAGE_SET_PYTHON'",
  ).describe(
    'The default package set to install. This allows the service to select a default set of packages which are useful to worker harnesses written in a particular language.',
  ),
  'diskSizeGb?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Size of root disk for VMs, in GB. If zero or unspecified, the service will attempt to choose a reasonable default.',
  ),
  'diskSourceImage?': type('string').describe('Fully qualified source image for disks.'),
  'diskType?': type('string').describe(
    'Type of root disk for VMs. If empty or unspecified, the service will attempt to choose a reasonable default.',
  ),
  'ipConfiguration?': type(
    "'WORKER_IP_UNSPECIFIED' | 'WORKER_IP_PUBLIC' | 'WORKER_IP_PRIVATE'",
  ).describe('Configuration for VM IPs.'),
  'kind?': type('string').describe(
    'The kind of the worker pool; currently only `harness` and `shuffle` are supported.',
  ),
  'machineType?': type('string').describe(
    'Machine type (e.g. "n1-standard-1"). If empty or unspecified, the service will attempt to choose a reasonable default.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Metadata to set on the Google Compute Engine VMs.',
  ),
  'network?': type('string').describe(
    'Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
  ),
  'numThreadsPerWorker?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of threads per worker harness. If empty or unspecified, the service will choose a number of threads (according to the number of cores on the selected machine type for batch, or 1 by convention for streaming).',
  ),
  'numWorkers?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of Google Compute Engine workers in this pool needed to execute the job. If zero or unspecified, the service will attempt to choose a reasonable default.',
  ),
  'onHostMaintenance?': type('string').describe(
    'The action to take on host maintenance, as defined by the Google Compute Engine API.',
  ),
  'packages?': type(PackageSchema).array().describe('Packages to be installed on workers.'),
  'poolArgs?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe('Extra arguments for this worker pool.'),
  'sdkHarnessContainerImages?': type(SdkHarnessContainerImageSchema)
    .array()
    .describe(
      'Set of SDK harness containers needed to execute this pipeline. This will only be set in the Fn API path. For non-cross-language pipelines this should have only one entry. Cross-language pipelines will have two or more entries.',
    ),
  'subnetwork?': type('string').describe(
    'Subnetwork to which VMs will be assigned, if desired. Expected to be of the form "regions/REGION/subnetworks/SUBNETWORK".',
  ),
  'taskrunnerSettings?': TaskRunnerSettingsSchema.describe(
    'Settings passed through to Google Compute Engine workers when using the standard Dataflow task runner. Users should ignore this field.',
  ),
  'teardownPolicy?': type(
    "'TEARDOWN_POLICY_UNKNOWN' | 'TEARDOWN_ALWAYS' | 'TEARDOWN_ON_SUCCESS' | 'TEARDOWN_NEVER'",
  ).describe(
    "Sets the policy for determining when to turndown worker pool. Allowed values are: `TEARDOWN_ALWAYS`, `TEARDOWN_ON_SUCCESS`, and `TEARDOWN_NEVER`. `TEARDOWN_ALWAYS` means workers are always torn down regardless of whether the job succeeds. `TEARDOWN_ON_SUCCESS` means workers are torn down if the job succeeds. `TEARDOWN_NEVER` means the workers are never torn down. If the workers are not torn down by the service, they will continue to run and use Google Compute Engine VM resources in the user's project until they are explicitly terminated by the user. Because of this, Google recommends using the `TEARDOWN_ALWAYS` policy except for small, manually supervised test jobs. If unknown or unspecified, the service will attempt to choose a reasonable default.",
  ),
  'workerHarnessContainerImage?': type('string').describe(
    'Required. Docker container image that executes the Cloud Dataflow worker harness, residing in Google Container Registry. Deprecated for the Fn API path. Use sdk_harness_container_images instead.',
  ),
  'zone?': type('string').describe(
    'Zone to run the worker pools in. If empty or unspecified, the service will attempt to choose a reasonable default.',
  ),
}).describe(
  'Describes one particular pool of Cloud Dataflow workers to be instantiated by the Cloud Dataflow service in order to perform the computations required by a job. Note that a workflow job may use multiple pools, in order to match the various computational requirements of the various stages of the job.',
)

export type WorkerPool = typeof WorkerPoolSchema.infer

export const EnvironmentSchema = type({
  'clusterManagerApiService?': type('string').describe(
    'The type of cluster manager API to use. If unknown or unspecified, the service will attempt to choose a reasonable default. This should be in the form of the API service name, e.g. "compute.googleapis.com".',
  ),
  'dataset?': type('string').describe(
    'The dataset for the current project where various workflow related tables are stored. The supported resource type is: Google BigQuery: bigquery.googleapis.com/{dataset}',
  ),
  'debugOptions?': DebugOptionsSchema.describe('Any debugging options to be supplied to the job.'),
  'experiments?': type('string[]').describe(
    'The list of experiments to enable. This field should be used for SDK related experiments and not for service related experiments. The proper field for service related experiments is service_options.',
  ),
  'flexResourceSchedulingGoal?': type(
    "'FLEXRS_UNSPECIFIED' | 'FLEXRS_SPEED_OPTIMIZED' | 'FLEXRS_COST_OPTIMIZED'",
  ).describe('Which Flexible Resource Scheduling mode to run in.'),
  'internalExperiments?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe('Experimental settings.'),
  'sdkPipelineOptions?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    'The Cloud Dataflow SDK pipeline options specified by the user. These options are passed through the service and are used to recreate the SDK pipeline options on the worker in a language agnostic and platform independent way.',
  ),
  'serviceAccountEmail?': type('string').describe(
    'Identity to run virtual machines as. Defaults to the default account.',
  ),
  'serviceKmsKeyName?': type('string').describe(
    'If set, contains the Cloud KMS key identifier used to encrypt data at rest, AKA a Customer Managed Encryption Key (CMEK). Format: projects/PROJECT_ID/locations/LOCATION/keyRings/KEY_RING/cryptoKeys/KEY',
  ),
  'serviceOptions?': type('string[]').describe(
    'The list of service options to enable. This field should be used for service related experiments only. These experiments, when graduating to GA, should be replaced by dedicated fields or become default (i.e. always on).',
  ),
  'shuffleMode?': type("'SHUFFLE_MODE_UNSPECIFIED' | 'VM_BASED' | 'SERVICE_BASED'").describe(
    'Output only. The shuffle mode used for the job.',
  ),
  'tempStoragePrefix?': type('string').describe(
    'The prefix of the resources the system should use for temporary storage. The system will append the suffix "/temp-{JOBNAME} to this resource prefix, where {JOBNAME} is the value of the job_name field. The resulting bucket and object prefix is used as the prefix of the resources used to store temporary data needed during the job execution. NOTE: This will override the value in taskrunner_settings. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
  ),
  'userAgent?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe('A description of the process that generated the request.'),
  'version?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'A structure describing which components and their versions of the service are required in order to run the job.',
  ),
  'workerPools?': type(WorkerPoolSchema)
    .array()
    .describe(
      'The worker pools. At least one "harness" worker pool must be specified in order for the job to have workers.',
    ),
  'workerRegion?': type('string').describe(
    'The Compute Engine region (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1". Mutually exclusive with worker_zone. If neither worker_region nor worker_zone is specified, default to the control plane\'s region.',
  ),
  'workerZone?': type('string').describe(
    'The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane\'s region is chosen based on available capacity.',
  ),
}).describe('Describes the environment in which a Dataflow Job runs.')

export type Environment = typeof EnvironmentSchema.infer

export const ExecutionStageStateSchema = type({
  'currentStateTime?': type('string').describe(
    'The time at which the stage transitioned to this state.',
  ),
  'executionStageName?': type('string').describe('The name of the execution stage.'),
  'executionStageState?': type(
    "'JOB_STATE_UNKNOWN' | 'JOB_STATE_STOPPED' | 'JOB_STATE_RUNNING' | 'JOB_STATE_DONE' | 'JOB_STATE_FAILED' | 'JOB_STATE_CANCELLED' | 'JOB_STATE_UPDATED' | 'JOB_STATE_DRAINING' | 'JOB_STATE_DRAINED' | 'JOB_STATE_PENDING' | 'JOB_STATE_CANCELLING' | 'JOB_STATE_QUEUED' | 'JOB_STATE_RESOURCE_CLEANING_UP'",
  ).describe('Executions stage states allow the same set of values as JobState.'),
}).describe('A message describing the state of a particular execution stage.')

export type ExecutionStageState = typeof ExecutionStageStateSchema.infer

export const StageSourceSchema = type({
  'name?': type('string').describe('Dataflow service generated name for this source.'),
  'originalTransformOrCollection?': type('string').describe(
    'User name for the original user transform or collection with which this source is most closely associated.',
  ),
  'sizeBytes?': type('string').describe('Size of the source, if measurable.'),
  'userName?': type('string').describe(
    'Human-readable name for this source; may be user or system generated.',
  ),
}).describe('Description of an input or output of an execution stage.')

export type StageSource = typeof StageSourceSchema.infer

export const ExecutionStageSummarySchema = type({
  'componentSource?': type(ComponentSourceSchema)
    .array()
    .describe('Collections produced and consumed by component transforms of this stage.'),
  'componentTransform?': type(ComponentTransformSchema)
    .array()
    .describe('Transforms that comprise this execution stage.'),
  'id?': type('string').describe('Dataflow service generated id for this stage.'),
  'inputSource?': type(StageSourceSchema).array().describe('Input sources for this stage.'),
  'kind?': type(
    "'UNKNOWN_KIND' | 'PAR_DO_KIND' | 'GROUP_BY_KEY_KIND' | 'FLATTEN_KIND' | 'READ_KIND' | 'WRITE_KIND' | 'CONSTANT_KIND' | 'SINGLETON_KIND' | 'SHUFFLE_KIND'",
  ).describe('Type of transform this stage is executing.'),
  'name?': type('string').describe('Dataflow service generated name for this stage.'),
  'outputSource?': type(StageSourceSchema).array().describe('Output sources for this stage.'),
  'prerequisiteStage?': type('string[]').describe(
    'Other stages that must complete before this stage can run.',
  ),
}).describe(
  'Description of the composing transforms, names/ids, and input/outputs of a stage of execution. Some composing transforms and sources may have been generated by the Dataflow service during execution planning.',
)

export type ExecutionStageSummary = typeof ExecutionStageSummarySchema.infer

export const FailedLocationSchema = type({
  'name?': type('string').describe(
    'The name of the [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that failed to respond.',
  ),
}).describe(
  'Indicates which [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) failed to respond to a request for data.',
)

export type FailedLocation = typeof FailedLocationSchema.infer

export const FileIODetailsSchema = type({
  'filePattern?': type('string').describe('File Pattern used to access files by the connector.'),
}).describe('Metadata for a File connector used by the job.')

export type FileIODetails = typeof FileIODetailsSchema.infer

export const InstructionInputSchema = type({
  'outputNum?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The output index (origin zero) within the producer.',
  ),
  'producerInstructionIndex?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The index (origin zero) of the parallel instruction that produces the output to be consumed by this input. This index is relative to the list of instructions in this input's instruction's containing MapTask.",
  ),
}).describe('An input of an instruction, as a reference to an output of a producer instruction.')

export type InstructionInput = typeof InstructionInputSchema.infer

export const FlattenInstructionSchema = type({
  'inputs?': type(InstructionInputSchema)
    .array()
    .describe('Describes the inputs to the flatten instruction.'),
}).describe('An instruction that copies its inputs (zero or more) to its (single) output.')

export type FlattenInstruction = typeof FlattenInstructionSchema.infer

export const GetDebugConfigRequestSchema = type({
  'componentId?': type('string').describe(
    'The internal component id for which debug configuration is requested.',
  ),
  'location?': type('string').describe(
    'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job specified by job_id.',
  ),
  'workerId?': type('string').describe('The worker id, i.e., VM hostname.'),
}).describe('Request to get updated debug configuration for component.')

export type GetDebugConfigRequest = typeof GetDebugConfigRequestSchema.infer

export const GetDebugConfigResponseSchema = type({
  'config?': type('string').describe(
    'The encoded debug configuration for the requested component.',
  ),
}).describe('Response to a get debug configuration request.')

export type GetDebugConfigResponse = typeof GetDebugConfigResponseSchema.infer

export const RuntimeMetadataSchema = type({
  'parameters?': type(ParameterMetadataSchema).array().describe('The parameters for the template.'),
  'sdkInfo?': SDKInfoSchema.describe('SDK Info for the template.'),
}).describe('RuntimeMetadata describing a runtime environment.')

export type RuntimeMetadata = typeof RuntimeMetadataSchema.infer

export const StatusSchema = type({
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

export type Status = typeof StatusSchema.infer

export const GetTemplateResponseSchema = type({
  'metadata?': TemplateMetadataSchema.describe(
    'The template metadata describing the template name, available parameters, etc.',
  ),
  'runtimeMetadata?': RuntimeMetadataSchema.describe(
    'Describes the runtime metadata with SDKInfo and available parameters.',
  ),
  'status?': StatusSchema.describe(
    'The status of the get template request. Any problems with the request will be indicated in the error_details.',
  ),
  'templateType?': type("'UNKNOWN' | 'LEGACY' | 'FLEX'").describe('Template Type.'),
}).describe('The response to a GetTemplate request.')

export type GetTemplateResponse = typeof GetTemplateResponseSchema.infer

export const HotKeyInfoSchema = type({
  'hotKeyAge?': type('string').describe(
    'The age of the hot key measured from when it was first detected.',
  ),
  'key?': type('string').describe(
    'A detected hot key that is causing limited parallelism. This field will be populated only if the following flag is set to true: "--enable_hot_key_logging".',
  ),
  'keyTruncated?': type('boolean').describe(
    'If true, then the above key is truncated and cannot be deserialized. This occurs if the key above is populated and the key size is >5MB.',
  ),
}).describe('Information about a hot key.')

export type HotKeyInfo = typeof HotKeyInfoSchema.infer

export const HotKeyDebuggingInfoSchema = type({
  'detectedHotKeys?': type({ '[string]': HotKeyInfoSchema }).describe(
    'Debugging information for each detected hot key. Keyed by a hash of the key.',
  ),
}).describe('Information useful for debugging a hot key detection.')

export type HotKeyDebuggingInfo = typeof HotKeyDebuggingInfoSchema.infer

export const HotKeyDetectionSchema = type({
  'hotKeyAge?': type('string').describe(
    'The age of the hot key measured from when it was first detected.',
  ),
  'systemName?': type('string').describe(
    'System-defined name of the step containing this hot key. Unique across the workflow.',
  ),
  'userStepName?': type('string').describe(
    'User-provided name of the step that contains this hot key.',
  ),
}).describe('Proto describing a hot key detected on a given WorkItem.')

export type HotKeyDetection = typeof HotKeyDetectionSchema.infer

export const InstructionOutputSchema = type({
  'codec?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'The codec to use to encode data being written via this output.',
  ),
  'name?': type('string').describe('The user-provided name of this output.'),
  'onlyCountKeyBytes?': type('boolean').describe(
    'For system-generated byte and mean byte metrics, certain instructions should only report the key size.',
  ),
  'onlyCountValueBytes?': type('boolean').describe(
    'For system-generated byte and mean byte metrics, certain instructions should only report the value size.',
  ),
  'originalName?': type('string').describe(
    'System-defined name for this output in the original workflow graph. Outputs that do not contribute to an original instruction do not set this.',
  ),
  'systemName?': type('string').describe(
    'System-defined name of this output. Unique across the workflow.',
  ),
}).describe('An output of an instruction.')

export type InstructionOutput = typeof InstructionOutputSchema.infer

export const JobExecutionStageInfoSchema = type({
  'stepName?': type('string[]').describe(
    'The steps associated with the execution stage. Note that stages may have several steps, and that a given step might be run by more than one stage.',
  ),
}).describe(
  'Contains information about how a particular google.dataflow.v1beta3.Step will be executed.',
)

export type JobExecutionStageInfo = typeof JobExecutionStageInfoSchema.infer

export const JobExecutionInfoSchema = type({
  'stages?': type({ '[string]': JobExecutionStageInfoSchema }).describe(
    'A mapping from each stage to the information about that stage.',
  ),
}).describe(
  "Additional information about how a Cloud Dataflow job will be executed that isn't contained in the submitted job.",
)

export type JobExecutionInfo = typeof JobExecutionInfoSchema.infer

export const PubSubIODetailsSchema = type({
  'subscription?': type('string').describe('Subscription used in the connection.'),
  'topic?': type('string').describe('Topic accessed in the connection.'),
}).describe('Metadata for a Pub/Sub connector used by the job.')

export type PubSubIODetails = typeof PubSubIODetailsSchema.infer

export const SdkVersionSchema = type({
  'sdkSupportStatus?': type(
    "'UNKNOWN' | 'SUPPORTED' | 'STALE' | 'DEPRECATED' | 'UNSUPPORTED'",
  ).describe('The support status for this SDK version.'),
  'version?': type('string').describe('The version of the SDK used to run the job.'),
  'versionDisplayName?': type('string').describe(
    'A readable string describing the version of the SDK.',
  ),
}).describe('The version of the SDK used to run the job.')

export type SdkVersion = typeof SdkVersionSchema.infer

export const SpannerIODetailsSchema = type({
  'databaseId?': type('string').describe('DatabaseId accessed in the connection.'),
  'instanceId?': type('string').describe('InstanceId accessed in the connection.'),
  'projectId?': type('string').describe('ProjectId accessed in the connection.'),
}).describe('Metadata for a Spanner connector used by the job.')

export type SpannerIODetails = typeof SpannerIODetailsSchema.infer

export const JobMetadataSchema = type({
  'bigTableDetails?': type(BigTableIODetailsSchema)
    .array()
    .describe('Identification of a Cloud Bigtable source used in the Dataflow job.'),
  'bigqueryDetails?': type(BigQueryIODetailsSchema)
    .array()
    .describe('Identification of a BigQuery source used in the Dataflow job.'),
  'datastoreDetails?': type(DatastoreIODetailsSchema)
    .array()
    .describe('Identification of a Datastore source used in the Dataflow job.'),
  'fileDetails?': type(FileIODetailsSchema)
    .array()
    .describe('Identification of a File source used in the Dataflow job.'),
  'pubsubDetails?': type(PubSubIODetailsSchema)
    .array()
    .describe('Identification of a Pub/Sub source used in the Dataflow job.'),
  'sdkVersion?': SdkVersionSchema.describe('The SDK version used to run the job.'),
  'spannerDetails?': type(SpannerIODetailsSchema)
    .array()
    .describe('Identification of a Spanner source used in the Dataflow job.'),
  'userDisplayProperties?': type({ '[string]': 'string' }).describe(
    'List of display properties to help UI filter jobs.',
  ),
}).describe(
  'Metadata available primarily for filtering jobs. Will be included in the ListJob response and Job SUMMARY view.',
)

export type JobMetadata = typeof JobMetadataSchema.infer

export const TransformSummarySchema = type({
  'displayData?': type(DisplayDataSchema).array().describe('Transform-specific display data.'),
  'id?': type('string').describe('SDK generated id of this transform instance.'),
  'inputCollectionName?': type('string[]').describe(
    'User names for all collection inputs to this transform.',
  ),
  'kind?': type(
    "'UNKNOWN_KIND' | 'PAR_DO_KIND' | 'GROUP_BY_KEY_KIND' | 'FLATTEN_KIND' | 'READ_KIND' | 'WRITE_KIND' | 'CONSTANT_KIND' | 'SINGLETON_KIND' | 'SHUFFLE_KIND'",
  ).describe('Type of transform.'),
  'name?': type('string').describe('User provided name for this transform instance.'),
  'outputCollectionName?': type('string[]').describe(
    'User names for all collection outputs to this transform.',
  ),
}).describe('Description of the type, names/ids, and input/outputs for a transform.')

export type TransformSummary = typeof TransformSummarySchema.infer

export const PipelineDescriptionSchema = type({
  'displayData?': type(DisplayDataSchema).array().describe('Pipeline level display data.'),
  'executionPipelineStage?': type(ExecutionStageSummarySchema)
    .array()
    .describe('Description of each stage of execution of the pipeline.'),
  'originalPipelineTransform?': type(TransformSummarySchema)
    .array()
    .describe('Description of each transform in the pipeline and collections between them.'),
  'stepNamesHash?': type('string').describe(
    'A hash value of the submitted pipeline portable graph step names if exists.',
  ),
}).describe(
  'A descriptive representation of submitted pipeline as well as the executed form. This data is provided by the Dataflow service for ease of visualizing the pipeline and interpreting Dataflow provided metrics.',
)

export type PipelineDescription = typeof PipelineDescriptionSchema.infer

export const StepSchema = type({
  'kind?': type('string').describe('The kind of step in the Cloud Dataflow job.'),
  'name?': type('string').describe(
    'The name that identifies the step. This must be unique for each step with respect to all other steps in the Cloud Dataflow job.',
  ),
  'properties?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    'Named properties associated with the step. Each kind of predefined step has its own required set of properties. Must be provided on Create. Only retrieved with JOB_VIEW_ALL.',
  ),
}).describe(
  "Defines a particular step within a Cloud Dataflow job. A job consists of multiple steps, each of which performs some specific operation as part of the overall job. Data is typically passed from one step to another as part of the job. **Note:** The properties of this object are not stable and might change. Here's an example of a sequence of steps which together implement a Map-Reduce job: * Read a collection of data from some source, parsing the collection's elements. * Validate the elements. * Apply a user-defined function to map each element to some value and extract an element-specific key value. * Group elements with the same key into a single element with that key, transforming a multiply-keyed collection into a uniquely-keyed collection. * Write the elements out to some data sink. Note that the Cloud Dataflow service may be used to run many different types of jobs, not just Map-Reduce.",
)

export type Step = typeof StepSchema.infer

export const JobSchema = type({
  'clientRequestId?': type('string').describe(
    "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
  ),
  'createTime?': type('string').describe(
    'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
  ),
  'createdFromSnapshotId?': type('string').describe(
    "If this is specified, the job's initial state is populated from the given snapshot.",
  ),
  'currentState?': type(
    "'JOB_STATE_UNKNOWN' | 'JOB_STATE_STOPPED' | 'JOB_STATE_RUNNING' | 'JOB_STATE_DONE' | 'JOB_STATE_FAILED' | 'JOB_STATE_CANCELLED' | 'JOB_STATE_UPDATED' | 'JOB_STATE_DRAINING' | 'JOB_STATE_DRAINED' | 'JOB_STATE_PENDING' | 'JOB_STATE_CANCELLING' | 'JOB_STATE_QUEUED' | 'JOB_STATE_RESOURCE_CLEANING_UP'",
  ).describe(
    'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
  ),
  'currentStateTime?': type('string').describe('The timestamp associated with the current state.'),
  'environment?': EnvironmentSchema.describe('The environment for the job.'),
  'executionInfo?': JobExecutionInfoSchema.describe('Deprecated.'),
  'id?': type('string').describe(
    'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
  ),
  'jobMetadata?': JobMetadataSchema.describe(
    'This field is populated by the Dataflow service to support filtering jobs by the metadata values provided here. Populated for ListJobs and all GetJob views SUMMARY and higher.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
  ),
  'location?': type('string').describe(
    'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains this job.',
  ),
  'name?': type('string').describe(
    'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
  ),
  'pipelineDescription?': PipelineDescriptionSchema.describe(
    'Preliminary field: The format of this data may change at any time. A description of the user pipeline and stages through which it is executed. Created by Cloud Dataflow service. Only retrieved with JOB_VIEW_DESCRIPTION or JOB_VIEW_ALL.',
  ),
  'projectId?': type('string').describe(
    'The ID of the Cloud Platform project that the job belongs to.',
  ),
  'replaceJobId?': type('string').describe(
    'If this job is an update of an existing job, this field is the job ID of the job it replaced. When sending a `CreateJobRequest`, you can update a job by specifying it here. The job named here is stopped, and its intermediate state is transferred to this job.',
  ),
  'replacedByJobId?': type('string').describe(
    'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
  ),
  'requestedState?': type(
    "'JOB_STATE_UNKNOWN' | 'JOB_STATE_STOPPED' | 'JOB_STATE_RUNNING' | 'JOB_STATE_DONE' | 'JOB_STATE_FAILED' | 'JOB_STATE_CANCELLED' | 'JOB_STATE_UPDATED' | 'JOB_STATE_DRAINING' | 'JOB_STATE_DRAINED' | 'JOB_STATE_PENDING' | 'JOB_STATE_CANCELLING' | 'JOB_STATE_QUEUED' | 'JOB_STATE_RESOURCE_CLEANING_UP'",
  ).describe(
    "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
  ),
  'satisfiesPzs?': type('boolean').describe(
    'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
  ),
  'stageStates?': type(ExecutionStageStateSchema)
    .array()
    .describe('This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.'),
  'startTime?': type('string').describe(
    'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
  ),
  'steps?': type(StepSchema)
    .array()
    .describe(
      'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
    ),
  'stepsLocation?': type('string').describe(
    'The Cloud Storage location where the steps are stored.',
  ),
  'tempFiles?': type('string[]').describe(
    'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
  ),
  'transformNameMapping?': type({ '[string]': 'string' }).describe(
    'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
  ),
  'type?': type("'JOB_TYPE_UNKNOWN' | 'JOB_TYPE_BATCH' | 'JOB_TYPE_STREAMING'").describe(
    'The type of Cloud Dataflow job.',
  ),
}).describe(
  'Defines a job to be run by the Cloud Dataflow service. Do not enter confidential information when you supply string values using the API.',
)

export type Job = typeof JobSchema.infer

export const MetricStructuredNameSchema = type({
  'context?': type({ '[string]': 'string' }).describe(
    "Zero or more labeled fields which identify the part of the job this metric is associated with, such as the name of a step or collection. For example, built-in counters associated with steps will have context['step'] = . Counters associated with PCollections in the SDK will have context['pcollection'] = .",
  ),
  'name?': type('string').describe('Worker-defined metric name.'),
  'origin?': type('string').describe(
    'Origin (namespace) of metric name. May be blank for user-define metrics; will be "dataflow" for metrics defined by the Dataflow service or SDK.',
  ),
}).describe('Identifies a metric, by describing the source which generated the metric.')

export type MetricStructuredName = typeof MetricStructuredNameSchema.infer

export const MetricUpdateSchema = type({
  'cumulative?': type('boolean').describe(
    'True if this metric is reported as the total cumulative aggregate value accumulated since the worker started working on this WorkItem. By default this is false, indicating that this metric is reported as a delta that is not associated with any WorkItem.',
  ),
  'distribution?': type('unknown').describe(
    'A struct value describing properties of a distribution of numeric values.',
  ),
  'gauge?': type('unknown').describe(
    'A struct value describing properties of a Gauge. Metrics of gauge type show the value of a metric across time, and is aggregated based on the newest value.',
  ),
  'internal?': type('unknown').describe(
    'Worker-computed aggregate value for internal use by the Dataflow service.',
  ),
  'kind?': type('string').describe(
    'Metric aggregation kind. The possible metric aggregation kinds are "Sum", "Max", "Min", "Mean", "Set", "And", "Or", and "Distribution". The specified aggregation kind is case-insensitive. If omitted, this is not an aggregated value but instead a single metric sample value.',
  ),
  'meanCount?': type('unknown').describe(
    'Worker-computed aggregate value for the "Mean" aggregation kind. This holds the count of the aggregated values and is used in combination with mean_sum above to obtain the actual mean aggregate value. The only possible value type is Long.',
  ),
  'meanSum?': type('unknown').describe(
    'Worker-computed aggregate value for the "Mean" aggregation kind. This holds the sum of the aggregated values and is used in combination with mean_count below to obtain the actual mean aggregate value. The only possible value types are Long and Double.',
  ),
  'name?': MetricStructuredNameSchema.describe('Name of the metric.'),
  'scalar?': type('unknown').describe(
    'Worker-computed aggregate value for aggregation kinds "Sum", "Max", "Min", "And", and "Or". The possible value types are Long, Double, and Boolean.',
  ),
  'set?': type('unknown').describe(
    'Worker-computed aggregate value for the "Set" aggregation kind. The only possible value type is a list of Values whose type can be Long, Double, or String, according to the metric\'s type. All Values in the list must be of the same type.',
  ),
  'updateTime?': type('string').describe(
    'Timestamp associated with the metric value. Optional when workers are reporting work progress; it will be filled in responses from the metrics API.',
  ),
}).describe('Describes the state of a metric.')

export type MetricUpdate = typeof MetricUpdateSchema.infer

export const PointSchema = type({
  'time?': type('string').describe('The timestamp of the point.'),
  'value?': type('number').describe('The value of the point.'),
}).describe('A point in the timeseries.')

export type Point = typeof PointSchema.infer

export const ProgressTimeseriesSchema = type({
  'currentProgress?': type('number').describe(
    'The current progress of the component, in the range [0,1].',
  ),
  'dataPoints?': type(PointSchema)
    .array()
    .describe('History of progress for the component. Points are sorted by time.'),
}).describe('Information about the progress of some component of job execution.')

export type ProgressTimeseries = typeof ProgressTimeseriesSchema.infer

export const StragglerDebuggingInfoSchema = type({
  'hotKey?': HotKeyDebuggingInfoSchema.describe('Hot key debugging details.'),
}).describe(
  'Information useful for debugging a straggler. Each type will provide specialized debugging information relevant for a particular cause. The StragglerDebuggingInfo will be 1:1 mapping to the StragglerCause enum.',
)

export type StragglerDebuggingInfo = typeof StragglerDebuggingInfoSchema.infer

export const StragglerInfoSchema = type({
  'causes?': type({ '[string]': StragglerDebuggingInfoSchema }).describe(
    'The straggler causes, keyed by the string representation of the StragglerCause enum and contains specialized debugging information for each straggler cause.',
  ),
  'startTime?': type('string').describe('The time when the work item attempt became a straggler.'),
}).describe('Information useful for straggler identification and debugging.')

export type StragglerInfo = typeof StragglerInfoSchema.infer

export const StreamingStragglerInfoSchema = type({
  'dataWatermarkLag?': type('string').describe(
    'The event-time watermark lag at the time of the straggler detection.',
  ),
  'endTime?': type('string').describe('End time of this straggler.'),
  'startTime?': type('string').describe('Start time of this straggler.'),
  'systemWatermarkLag?': type('string').describe(
    'The system watermark lag at the time of the straggler detection.',
  ),
  'workerName?': type('string').describe('Name of the worker where the straggler was detected.'),
}).describe('Information useful for streaming straggler identification and debugging.')

export type StreamingStragglerInfo = typeof StreamingStragglerInfoSchema.infer

export const StragglerSchema = type({
  'batchStraggler?': StragglerInfoSchema.describe(
    'Batch straggler identification and debugging information.',
  ),
  'streamingStraggler?': StreamingStragglerInfoSchema.describe(
    'Streaming straggler identification and debugging information.',
  ),
}).describe('Information for a straggler.')

export type Straggler = typeof StragglerSchema.infer

export const StragglerSummarySchema = type({
  'recentStragglers?': type(StragglerSchema).array().describe('The most recent stragglers.'),
  'stragglerCauseCount?': type({ '[string]': 'string' }).describe(
    'Aggregated counts of straggler causes, keyed by the string representation of the StragglerCause enum.',
  ),
  'totalStragglerCount?': type('string').describe('The total count of stragglers.'),
}).describe('Summarized straggler identification details.')

export type StragglerSummary = typeof StragglerSummarySchema.infer

export const StageSummarySchema = type({
  'endTime?': type('string').describe(
    'End time of this stage. If the work item is completed, this is the actual end time of the stage. Otherwise, it is the predicted end time.',
  ),
  'metrics?': type(MetricUpdateSchema).array().describe('Metrics for this stage.'),
  'progress?': ProgressTimeseriesSchema.describe(
    'Progress for this stage. Only applicable to Batch jobs.',
  ),
  'stageId?': type('string').describe('ID of this stage'),
  'startTime?': type('string').describe('Start time of this stage.'),
  'state?': type(
    "'EXECUTION_STATE_UNKNOWN' | 'EXECUTION_STATE_NOT_STARTED' | 'EXECUTION_STATE_RUNNING' | 'EXECUTION_STATE_SUCCEEDED' | 'EXECUTION_STATE_FAILED' | 'EXECUTION_STATE_CANCELLED'",
  ).describe('State of this stage.'),
  'stragglerSummary?': StragglerSummarySchema.describe('Straggler summary for this stage.'),
}).describe('Information about a particular execution stage of a job.')

export type StageSummary = typeof StageSummarySchema.infer

export const JobExecutionDetailsSchema = type({
  'nextPageToken?': type('string').describe(
    'If present, this response does not contain all requested tasks. To obtain the next page of results, repeat the request with page_token set to this value.',
  ),
  'stages?': type(StageSummarySchema).array().describe('The stages of the job execution.'),
}).describe('Information about the execution of a job.')

export type JobExecutionDetails = typeof JobExecutionDetailsSchema.infer

export const JobMessageSchema = type({
  'id?': type('string').describe('Deprecated.'),
  'messageImportance?': type(
    "'JOB_MESSAGE_IMPORTANCE_UNKNOWN' | 'JOB_MESSAGE_DEBUG' | 'JOB_MESSAGE_DETAILED' | 'JOB_MESSAGE_BASIC' | 'JOB_MESSAGE_WARNING' | 'JOB_MESSAGE_ERROR'",
  ).describe('Importance level of the message.'),
  'messageText?': type('string').describe('The text of the message.'),
  'time?': type('string').describe('The timestamp of the message.'),
}).describe('A particular message pertaining to a Dataflow job.')

export type JobMessage = typeof JobMessageSchema.infer

export const JobMetricsSchema = type({
  'metricTime?': type('string').describe('Timestamp as of which metric values are current.'),
  'metrics?': type(MetricUpdateSchema).array().describe('All metrics for this job.'),
}).describe(
  'JobMetrics contains a collection of metrics describing the detailed progress of a Dataflow job. Metrics correspond to user-defined and system-defined metrics in the job. For more information, see [Dataflow job metrics] (https://cloud.google.com/dataflow/docs/guides/using-monitoring-intf). This resource captures only the most recent values of each metric; time-series data can be queried for them (under the same metric names) from Cloud Monitoring.',
)

export type JobMetrics = typeof JobMetricsSchema.infer

export const KeyRangeDataDiskAssignmentSchema = type({
  'dataDisk?': type('string').describe(
    'The name of the data disk where data for this range is stored. This name is local to the Google Cloud Platform project and uniquely identifies the disk within that project, for example "myproject-1014-104817-4c2-harness-0-disk-1".',
  ),
  'end?': type('string').describe('The end (exclusive) of the key range.'),
  'start?': type('string').describe('The start (inclusive) of the key range.'),
}).describe(
  'Data disk assignment information for a specific key-range of a sharded computation. Currently we only support UTF-8 character splits to simplify encoding into JSON.',
)

export type KeyRangeDataDiskAssignment = typeof KeyRangeDataDiskAssignmentSchema.infer

export const LaunchFlexTemplateParameterSchema = type({
  'containerSpec?': ContainerSpecSchema.describe('Spec about the container image to launch.'),
  'containerSpecGcsPath?': type('string').describe(
    'Cloud Storage path to a file with json serialized ContainerSpec as content.',
  ),
  'environment?': FlexTemplateRuntimeEnvironmentSchema.describe(
    'The runtime environment for the FlexTemplate job',
  ),
  'jobName?': type('string').describe(
    'Required. The job name to use for the created job. For update job request, job name should be same as the existing running job.',
  ),
  'launchOptions?': type({ '[string]': 'string' }).describe(
    'Launch options for this flex template job. This is a common set of options across languages and templates. This should not be used to pass job parameters.',
  ),
  'parameters?': type({ '[string]': 'string' }).describe(
    'The parameters for FlexTemplate. Ex. {"num_workers":"5"}',
  ),
  'transformNameMappings?': type({ '[string]': 'string' }).describe(
    'Use this to pass transform_name_mappings for streaming update jobs. Ex:{"oldTransformName":"newTransformName",...}\'',
  ),
  'update?': type('boolean').describe(
    'Set this to true if you are sending a request to update a running streaming job. When set, the job name should be the same as the running job.',
  ),
}).describe('Launch FlexTemplate Parameter.')

export type LaunchFlexTemplateParameter = typeof LaunchFlexTemplateParameterSchema.infer

export const LaunchFlexTemplateRequestSchema = type({
  'launchParameter?': LaunchFlexTemplateParameterSchema.describe(
    'Required. Parameter to launch a job form Flex Template.',
  ),
  'validateOnly?': type('boolean').describe(
    'If true, the request is validated but not actually executed. Defaults to false.',
  ),
}).describe('A request to launch a Cloud Dataflow job from a FlexTemplate.')

export type LaunchFlexTemplateRequest = typeof LaunchFlexTemplateRequestSchema.infer

export const LaunchFlexTemplateResponseSchema = type({
  'job?': JobSchema.describe(
    'The job that was launched, if the request was not a dry run and the job was successfully launched.',
  ),
}).describe('Response to the request to launch a job from Flex Template.')

export type LaunchFlexTemplateResponse = typeof LaunchFlexTemplateResponseSchema.infer

export const LaunchTemplateParametersSchema = type({
  'environment?': RuntimeEnvironmentSchema.describe('The runtime environment for the job.'),
  'jobName?': type('string').describe(
    'Required. The job name to use for the created job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
  ),
  'parameters?': type({ '[string]': 'string' }).describe(
    'The runtime parameters to pass to the job.',
  ),
  'transformNameMapping?': type({ '[string]': 'string' }).describe(
    'Only applicable when updating a pipeline. Map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
  ),
  'update?': type('boolean').describe(
    'If set, replace the existing pipeline with the name specified by jobName with this pipeline, preserving state.',
  ),
}).describe(
  'Parameters to provide to the template being launched. Note that the [metadata in the pipeline code] (https://cloud.google.com/dataflow/docs/guides/templates/creating-templates#metadata) determines which runtime parameters are valid.',
)

export type LaunchTemplateParameters = typeof LaunchTemplateParametersSchema.infer

export const LaunchTemplateResponseSchema = type({
  'job?': JobSchema.describe(
    'The job that was launched, if the request was not a dry run and the job was successfully launched.',
  ),
}).describe('Response to the request to launch a template.')

export type LaunchTemplateResponse = typeof LaunchTemplateResponseSchema.infer

export const LeaseWorkItemRequestSchema = type({
  'currentWorkerTime?': type('string').describe('The current timestamp at the worker.'),
  'location?': type('string').describe(
    "The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the WorkItem's job.",
  ),
  'requestedLeaseDuration?': type('string').describe('The initial lease period.'),
  'unifiedWorkerRequest?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe('Untranslated bag-of-bytes WorkRequest from UnifiedWorker.'),
  'workItemTypes?': type('string[]').describe('Filter for WorkItem type.'),
  'workerCapabilities?': type('string[]').describe(
    'Worker capabilities. WorkItems might be limited to workers with specific capabilities.',
  ),
  'workerId?': type('string').describe(
    'Identifies the worker leasing work -- typically the ID of the virtual machine running the worker.',
  ),
}).describe('Request to lease WorkItems.')

export type LeaseWorkItemRequest = typeof LeaseWorkItemRequestSchema.infer

export const MultiOutputInfoSchema = type({
  'tag?': type('string').describe(
    'The id of the tag the user code will emit to this output by; this should correspond to the tag of some SideInputInfo.',
  ),
}).describe('Information about an output of a multi-output DoFn.')

export type MultiOutputInfo = typeof MultiOutputInfoSchema.infer

export const SideInputInfoSchema = type({
  'kind?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'How to interpret the source element(s) as a side input value.',
  ),
  'sources?': type(SourceSchema)
    .array()
    .describe(
      'The source(s) to read element(s) from to get the value of this side input. If more than one source, then the elements are taken from the sources, in the specified order if order matters. At least one source is required.',
    ),
  'tag?': type('string').describe(
    'The id of the tag the user code will access this side input by; this should correspond to the tag of some MultiOutputInfo.',
  ),
}).describe('Information about a side input of a DoFn or an input of a SeqDoFn.')

export type SideInputInfo = typeof SideInputInfoSchema.infer

export const ParDoInstructionSchema = type({
  'input?': InstructionInputSchema.describe('The input.'),
  'multiOutputInfos?': type(MultiOutputInfoSchema)
    .array()
    .describe('Information about each of the outputs, if user_fn is a MultiDoFn.'),
  'numOutputs?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of outputs.',
  ),
  'sideInputs?': type(SideInputInfoSchema).array().describe('Zero or more side inputs.'),
  'userFn?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'The user function to invoke.',
  ),
}).describe(
  'An instruction that does a ParDo operation. Takes one main input and zero or more side inputs, and produces zero or more outputs. Runs user code.',
)

export type ParDoInstruction = typeof ParDoInstructionSchema.infer

export const PartialGroupByKeyInstructionSchema = type({
  'input?': InstructionInputSchema.describe(
    'Describes the input to the partial group-by-key instruction.',
  ),
  'inputElementCodec?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe('The codec to use for interpreting an element in the input PTable.'),
  'originalCombineValuesInputStoreName?': type('string').describe(
    'If this instruction includes a combining function this is the name of the intermediate store between the GBK and the CombineValues.',
  ),
  'originalCombineValuesStepName?': type('string').describe(
    'If this instruction includes a combining function, this is the name of the CombineValues instruction lifted into this instruction.',
  ),
  'sideInputs?': type(SideInputInfoSchema).array().describe('Zero or more side inputs.'),
  'valueCombiningFn?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe('The value combining function to invoke.'),
}).describe('An instruction that does a partial group-by-key. One input and one output.')

export type PartialGroupByKeyInstruction = typeof PartialGroupByKeyInstructionSchema.infer

export const ReadInstructionSchema = type({
  'source?': SourceSchema.describe('The source to read from.'),
}).describe('An instruction that reads records. Takes no inputs, produces one output.')

export type ReadInstruction = typeof ReadInstructionSchema.infer

export const SinkSchema = type({
  'codec?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'The codec to use to encode data written to the sink.',
  ),
  'spec?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'The sink to write to, plus its parameters.',
  ),
}).describe('A sink that records can be encoded and written to.')

export type Sink = typeof SinkSchema.infer

export const WriteInstructionSchema = type({
  'input?': InstructionInputSchema.describe('The input.'),
  'sink?': SinkSchema.describe('The sink to write to.'),
}).describe('An instruction that writes records. Takes one input, produces no outputs.')

export type WriteInstruction = typeof WriteInstructionSchema.infer

export const ParallelInstructionSchema = type({
  'flatten?': FlattenInstructionSchema.describe('Additional information for Flatten instructions.'),
  'name?': type('string').describe('User-provided name of this operation.'),
  'originalName?': type('string').describe(
    'System-defined name for the operation in the original workflow graph.',
  ),
  'outputs?': type(InstructionOutputSchema)
    .array()
    .describe('Describes the outputs of the instruction.'),
  'parDo?': ParDoInstructionSchema.describe('Additional information for ParDo instructions.'),
  'partialGroupByKey?': PartialGroupByKeyInstructionSchema.describe(
    'Additional information for PartialGroupByKey instructions.',
  ),
  'read?': ReadInstructionSchema.describe('Additional information for Read instructions.'),
  'systemName?': type('string').describe(
    'System-defined name of this operation. Unique across the workflow.',
  ),
  'write?': WriteInstructionSchema.describe('Additional information for Write instructions.'),
}).describe('Describes a particular operation comprising a MapTask.')

export type ParallelInstruction = typeof ParallelInstructionSchema.infer

export const MapTaskSchema = type({
  'counterPrefix?': type('string').describe(
    'Counter prefix that can be used to prefix counters. Not currently used in Dataflow.',
  ),
  'instructions?': type(ParallelInstructionSchema)
    .array()
    .describe('The instructions in the MapTask.'),
  'stageName?': type('string').describe(
    'System-defined name of the stage containing this MapTask. Unique across the workflow.',
  ),
  'systemName?': type('string').describe(
    'System-defined name of this MapTask. Unique across the workflow.',
  ),
}).describe(
  "MapTask consists of an ordered set of instructions, each of which describes one particular low-level operation for the worker to perform in order to accomplish the MapTask's WorkItem. Each instruction must appear in the list before any instructions which depends on its output.",
)

export type MapTask = typeof MapTaskSchema.infer

export const SeqMapTaskOutputInfoSchema = type({
  'sink?': SinkSchema.describe('The sink to write the output value to.'),
  'tag?': type('string').describe(
    'The id of the TupleTag the user code will tag the output value by.',
  ),
}).describe('Information about an output of a SeqMapTask.')

export type SeqMapTaskOutputInfo = typeof SeqMapTaskOutputInfoSchema.infer

export const SeqMapTaskSchema = type({
  'inputs?': type(SideInputInfoSchema).array().describe('Information about each of the inputs.'),
  'name?': type('string').describe('The user-provided name of the SeqDo operation.'),
  'outputInfos?': type(SeqMapTaskOutputInfoSchema)
    .array()
    .describe('Information about each of the outputs.'),
  'stageName?': type('string').describe(
    'System-defined name of the stage containing the SeqDo operation. Unique across the workflow.',
  ),
  'systemName?': type('string').describe(
    'System-defined name of the SeqDo operation. Unique across the workflow.',
  ),
  'userFn?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'The user function to invoke.',
  ),
}).describe('Describes a particular function to invoke.')

export type SeqMapTask = typeof SeqMapTaskSchema.infer

export const ShellTaskSchema = type({
  'command?': type('string').describe('The shell command to run.'),
  'exitCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Exit code for the task.',
  ),
}).describe('A task which consists of a shell command for the worker to execute.')

export type ShellTask = typeof ShellTaskSchema.infer

export const SourceGetMetadataRequestSchema = type({
  'source?': SourceSchema.describe(
    'Specification of the source whose metadata should be computed.',
  ),
}).describe('A request to compute the SourceMetadata of a Source.')

export type SourceGetMetadataRequest = typeof SourceGetMetadataRequestSchema.infer

export const SourceSplitOptionsSchema = type({
  'desiredBundleSizeBytes?': type('string').describe(
    'The source should be split into a set of bundles where the estimated size of each is approximately this many bytes.',
  ),
  'desiredShardSizeBytes?': type('string').describe(
    'DEPRECATED in favor of desired_bundle_size_bytes.',
  ),
}).describe(
  'Hints for splitting a Source into bundles (parts for parallel processing) using SourceSplitRequest.',
)

export type SourceSplitOptions = typeof SourceSplitOptionsSchema.infer

export const SourceSplitRequestSchema = type({
  'options?': SourceSplitOptionsSchema.describe('Hints for tuning the splitting process.'),
  'source?': SourceSchema.describe('Specification of the source to be split.'),
}).describe(
  'Represents the operation to split a high-level Source specification into bundles (parts for parallel processing). At a high level, splitting of a source into bundles happens as follows: SourceSplitRequest is applied to the source. If it returns SOURCE_SPLIT_OUTCOME_USE_CURRENT, no further splitting happens and the source is used "as is". Otherwise, splitting is applied recursively to each produced DerivedSource. As an optimization, for any Source, if its does_not_need_splitting is true, the framework assumes that splitting this source would return SOURCE_SPLIT_OUTCOME_USE_CURRENT, and doesn\'t initiate a SourceSplitRequest. This applies both to the initial source being split and to bundles produced from it.',
)

export type SourceSplitRequest = typeof SourceSplitRequestSchema.infer

export const SourceOperationRequestSchema = type({
  'getMetadata?': SourceGetMetadataRequestSchema.describe(
    'Information about a request to get metadata about a source.',
  ),
  'name?': type('string').describe('User-provided name of the Read instruction for this source.'),
  'originalName?': type('string').describe(
    'System-defined name for the Read instruction for this source in the original workflow graph.',
  ),
  'split?': SourceSplitRequestSchema.describe('Information about a request to split a source.'),
  'stageName?': type('string').describe(
    'System-defined name of the stage containing the source operation. Unique across the workflow.',
  ),
  'systemName?': type('string').describe(
    'System-defined name of the Read instruction for this source. Unique across the workflow.',
  ),
}).describe(
  'A work item that represents the different operations that can be performed on a user-defined Source specification.',
)

export type SourceOperationRequest = typeof SourceOperationRequestSchema.infer

export const StreamingComputationRangesSchema = type({
  'computationId?': type('string').describe('The ID of the computation.'),
  'rangeAssignments?': type(KeyRangeDataDiskAssignmentSchema)
    .array()
    .describe('Data disk assignments for ranges from this computation.'),
}).describe('Describes full or partial data disk assignment information of the computation ranges.')

export type StreamingComputationRanges = typeof StreamingComputationRangesSchema.infer

export const MountedDataDiskSchema = type({
  'dataDisk?': type('string').describe(
    'The name of the data disk. This name is local to the Google Cloud Platform project and uniquely identifies the disk within that project, for example "myproject-1014-104817-4c2-harness-0-disk-1".',
  ),
}).describe('Describes mounted data disk.')

export type MountedDataDisk = typeof MountedDataDiskSchema.infer

export const StreamingComputationTaskSchema = type({
  'computationRanges?': type(StreamingComputationRangesSchema)
    .array()
    .describe('Contains ranges of a streaming computation this task should apply to.'),
  'dataDisks?': type(MountedDataDiskSchema)
    .array()
    .describe('Describes the set of data disks this task should apply to.'),
  'taskType?': type(
    "'STREAMING_COMPUTATION_TASK_UNKNOWN' | 'STREAMING_COMPUTATION_TASK_STOP' | 'STREAMING_COMPUTATION_TASK_START'",
  ).describe('A type of streaming computation task.'),
}).describe(
  'A task which describes what action should be performed for the specified streaming computation ranges.',
)

export type StreamingComputationTask = typeof StreamingComputationTaskSchema.infer

export const StreamingComputationConfigSchema = type({
  'computationId?': type('string').describe('Unique identifier for this computation.'),
  'instructions?': type(ParallelInstructionSchema)
    .array()
    .describe('Instructions that comprise the computation.'),
  'stageName?': type('string').describe('Stage name of this computation.'),
  'systemName?': type('string').describe('System defined name for this computation.'),
  'transformUserNameToStateFamily?': type({ '[string]': 'string' }).describe(
    'Map from user name of stateful transforms in this stage to their state family.',
  ),
}).describe('Configuration information for a single streaming computation.')

export type StreamingComputationConfig = typeof StreamingComputationConfigSchema.infer

export const StreamingConfigTaskSchema = type({
  'commitStreamChunkSizeBytes?': type('string').describe(
    'Chunk size for commit streams from the harness to windmill.',
  ),
  'getDataStreamChunkSizeBytes?': type('string').describe(
    'Chunk size for get data streams from the harness to windmill.',
  ),
  'maxWorkItemCommitBytes?': type('string').describe(
    'Maximum size for work item commit supported windmill storage layer.',
  ),
  'streamingComputationConfigs?': type(StreamingComputationConfigSchema)
    .array()
    .describe('Set of computation configuration information.'),
  'userStepToStateFamilyNameMap?': type({ '[string]': 'string' }).describe(
    'Map from user step names to state families.',
  ),
  'windmillServiceEndpoint?': type('string').describe(
    'If present, the worker must use this endpoint to communicate with Windmill Service dispatchers, otherwise the worker must continue to use whatever endpoint it had been using.',
  ),
  'windmillServicePort?': type('string').describe(
    'If present, the worker must use this port to communicate with Windmill Service dispatchers. Only applicable when windmill_service_endpoint is specified.',
  ),
}).describe('A task that carries configuration information for streaming computations.')

export type StreamingConfigTask = typeof StreamingConfigTaskSchema.infer

export const StreamingApplianceSnapshotConfigSchema = type({
  'importStateEndpoint?': type('string').describe(
    'Indicates which endpoint is used to import appliance state.',
  ),
  'snapshotId?': type('string').describe(
    'If set, indicates the snapshot id for the snapshot being performed.',
  ),
}).describe('Streaming appliance snapshot configuration.')

export type StreamingApplianceSnapshotConfig = typeof StreamingApplianceSnapshotConfigSchema.infer

export const TopologyConfigSchema = type({
  'computations?': type(ComputationTopologySchema)
    .array()
    .describe('The computations associated with a streaming Dataflow job.'),
  'dataDiskAssignments?': type(DataDiskAssignmentSchema)
    .array()
    .describe('The disks assigned to a streaming Dataflow job.'),
  'forwardingKeyBits?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The size (in bits) of keys that will be assigned to source messages.'),
  'persistentStateVersion?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Version number for persistent state.'),
  'userStageToComputationNameMap?': type({ '[string]': 'string' }).describe(
    'Maps user stage names to stable computation names.',
  ),
}).describe(
  'Global topology of the streaming Dataflow job, including all computations and their sharded locations.',
)

export type TopologyConfig = typeof TopologyConfigSchema.infer

export const StreamingSetupTaskSchema = type({
  'drain?': type('boolean').describe('The user has requested drain.'),
  'receiveWorkPort?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The TCP port on which the worker should listen for messages from other streaming computation workers.',
  ),
  'snapshotConfig?': StreamingApplianceSnapshotConfigSchema.describe(
    'Configures streaming appliance snapshot.',
  ),
  'streamingComputationTopology?': TopologyConfigSchema.describe(
    'The global topology of the streaming Dataflow job.',
  ),
  'workerHarnessPort?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The TCP port used by the worker to communicate with the Dataflow worker harness.'),
}).describe('A task which initializes part of a streaming Dataflow job.')

export type StreamingSetupTask = typeof StreamingSetupTaskSchema.infer

export const WorkItemSchema = type({
  'configuration?': type('string').describe('Work item-specific configuration as an opaque blob.'),
  'id?': type('string').describe('Identifies this WorkItem.'),
  'initialReportIndex?': type('string').describe(
    'The initial index to use when reporting the status of the WorkItem.',
  ),
  'jobId?': type('string').describe('Identifies the workflow job this WorkItem belongs to.'),
  'leaseExpireTime?': type('string').describe('Time when the lease on this Work will expire.'),
  'mapTask?': MapTaskSchema.describe('Additional information for MapTask WorkItems.'),
  'packages?': type(PackageSchema)
    .array()
    .describe('Any required packages that need to be fetched in order to execute this WorkItem.'),
  'projectId?': type('string').describe('Identifies the cloud project this WorkItem belongs to.'),
  'reportStatusInterval?': type('string').describe('Recommended reporting interval.'),
  'seqMapTask?': SeqMapTaskSchema.describe('Additional information for SeqMapTask WorkItems.'),
  'shellTask?': ShellTaskSchema.describe('Additional information for ShellTask WorkItems.'),
  'sourceOperationTask?': SourceOperationRequestSchema.describe(
    'Additional information for source operation WorkItems.',
  ),
  'streamingComputationTask?': StreamingComputationTaskSchema.describe(
    'Additional information for StreamingComputationTask WorkItems.',
  ),
  'streamingConfigTask?': StreamingConfigTaskSchema.describe(
    'Additional information for StreamingConfigTask WorkItems.',
  ),
  'streamingSetupTask?': StreamingSetupTaskSchema.describe(
    'Additional information for StreamingSetupTask WorkItems.',
  ),
}).describe('WorkItem represents basic information about a WorkItem to be executed in the cloud.')

export type WorkItem = typeof WorkItemSchema.infer

export const LeaseWorkItemResponseSchema = type({
  'unifiedWorkerResponse?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe('Untranslated bag-of-bytes WorkResponse for UnifiedWorker.'),
  'workItems?': type(WorkItemSchema).array().describe('A list of the leased WorkItems.'),
}).describe('Response to a request to lease WorkItems.')

export type LeaseWorkItemResponse = typeof LeaseWorkItemResponseSchema.infer

export const ListJobMessagesResponseSchema = type({
  'autoscalingEvents?': type(AutoscalingEventSchema)
    .array()
    .describe('Autoscaling events in ascending timestamp order.'),
  'jobMessages?': type(JobMessageSchema).array().describe('Messages in ascending timestamp order.'),
  'nextPageToken?': type('string').describe(
    'The token to obtain the next page of results if there are more.',
  ),
}).describe('Response to a request to list job messages.')

export type ListJobMessagesResponse = typeof ListJobMessagesResponseSchema.infer

export const ListJobsResponseSchema = type({
  'failedLocation?': type(FailedLocationSchema)
    .array()
    .describe(
      'Zero or more messages describing the [regional endpoints] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that failed to respond.',
    ),
  'jobs?': type(JobSchema).array().describe('A subset of the requested job information.'),
  'nextPageToken?': type('string').describe(
    'Set if there may be more results than fit in this response.',
  ),
}).describe(
  "Response to a request to list Cloud Dataflow jobs in a project. This might be a partial response, depending on the page size in the ListJobsRequest. However, if the project does not have any jobs, an instance of ListJobsResponse is not returned and the requests's response body is empty {}.",
)

export type ListJobsResponse = typeof ListJobsResponseSchema.infer

export const PubsubSnapshotMetadataSchema = type({
  'expireTime?': type('string').describe('The expire time of the Pubsub snapshot.'),
  'snapshotName?': type('string').describe('The name of the Pubsub snapshot.'),
  'topicName?': type('string').describe('The name of the Pubsub topic.'),
}).describe('Represents a Pubsub snapshot.')

export type PubsubSnapshotMetadata = typeof PubsubSnapshotMetadataSchema.infer

export const SnapshotSchema = type({
  'creationTime?': type('string').describe('The time this snapshot was created.'),
  'description?': type('string').describe(
    'User specified description of the snapshot. Maybe empty.',
  ),
  'diskSizeBytes?': type('string').describe(
    'The disk byte size of the snapshot. Only available for snapshots in READY state.',
  ),
  'id?': type('string').describe('The unique ID of this snapshot.'),
  'projectId?': type('string').describe('The project this snapshot belongs to.'),
  'pubsubMetadata?': type(PubsubSnapshotMetadataSchema)
    .array()
    .describe('Pub/Sub snapshot metadata.'),
  'region?': type('string').describe(
    'Cloud region where this snapshot lives in, e.g., "us-central1".',
  ),
  'sourceJobId?': type('string').describe('The job this snapshot was created from.'),
  'state?': type(
    "'UNKNOWN_SNAPSHOT_STATE' | 'PENDING' | 'RUNNING' | 'READY' | 'FAILED' | 'DELETED'",
  ).describe('State of the snapshot.'),
  'ttl?': type('string').describe(
    'The time after which this snapshot will be automatically deleted.',
  ),
}).describe('Represents a snapshot of a job.')

export type Snapshot = typeof SnapshotSchema.infer

export const ListSnapshotsResponseSchema = type({
  'snapshots?': type(SnapshotSchema).array().describe('Returned snapshots.'),
}).describe('List of snapshots.')

export type ListSnapshotsResponse = typeof ListSnapshotsResponseSchema.infer

export const MemInfoSchema = type({
  'currentLimitBytes?': type('string').describe('Instantenous memory limit in bytes.'),
  'currentOoms?': type('string').describe(
    'Number of Out of Memory (OOM) events recorded since the previous measurement.',
  ),
  'currentRssBytes?': type('string').describe('Instantenous memory (RSS) size in bytes.'),
  'timestamp?': type('string').describe('Timestamp of the measurement.'),
  'totalGbMs?': type('string').describe('Total memory (RSS) usage since start up in GB * ms.'),
}).describe('Information about the memory usage of a worker or a container within a worker.')

export type MemInfo = typeof MemInfoSchema.infer

export const MetricShortIdSchema = type({
  'metricIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the corresponding metric in the ReportWorkItemStatusRequest. Required.',
  ),
  'shortId?': type('string').describe('The service-generated short identifier for the metric.'),
}).describe(
  'The metric short id is returned to the user alongside an offset into ReportWorkItemStatusRequest',
)

export type MetricShortId = typeof MetricShortIdSchema.infer

export const SourceSplitShardSchema = type({
  'derivationMode?': type(
    "'SOURCE_DERIVATION_MODE_UNKNOWN' | 'SOURCE_DERIVATION_MODE_INDEPENDENT' | 'SOURCE_DERIVATION_MODE_CHILD_OF_CURRENT' | 'SOURCE_DERIVATION_MODE_SIBLING_OF_CURRENT'",
  ).describe('DEPRECATED'),
  'source?': SourceSchema.describe('DEPRECATED'),
}).describe('DEPRECATED in favor of DerivedSource.')

export type SourceSplitShard = typeof SourceSplitShardSchema.infer

export const SourceForkSchema = type({
  'primary?': SourceSplitShardSchema.describe('DEPRECATED'),
  'primarySource?': DerivedSourceSchema.describe('DEPRECATED'),
  'residual?': SourceSplitShardSchema.describe('DEPRECATED'),
  'residualSource?': DerivedSourceSchema.describe('DEPRECATED'),
}).describe('DEPRECATED in favor of DynamicSourceSplit.')

export type SourceFork = typeof SourceForkSchema.infer

export const SourceGetMetadataResponseSchema = type({
  'metadata?': SourceMetadataSchema.describe('The computed metadata.'),
}).describe('The result of a SourceGetMetadataOperation.')

export type SourceGetMetadataResponse = typeof SourceGetMetadataResponseSchema.infer

export const SourceSplitResponseSchema = type({
  'bundles?': type(DerivedSourceSchema)
    .array()
    .describe(
      'If outcome is SPLITTING_HAPPENED, then this is a list of bundles into which the source was split. Otherwise this field is ignored. This list can be empty, which means the source represents an empty input.',
    ),
  'outcome?': type(
    "'SOURCE_SPLIT_OUTCOME_UNKNOWN' | 'SOURCE_SPLIT_OUTCOME_USE_CURRENT' | 'SOURCE_SPLIT_OUTCOME_SPLITTING_HAPPENED'",
  ).describe(
    'Indicates whether splitting happened and produced a list of bundles. If this is USE_CURRENT_SOURCE_AS_IS, the current source should be processed "as is" without splitting. "bundles" is ignored in this case. If this is SPLITTING_HAPPENED, then "bundles" contains a list of bundles into which the source was split.',
  ),
  'shards?': type(SourceSplitShardSchema).array().describe('DEPRECATED in favor of bundles.'),
}).describe('The response to a SourceSplitRequest.')

export type SourceSplitResponse = typeof SourceSplitResponseSchema.infer

export const SourceOperationResponseSchema = type({
  'getMetadata?': SourceGetMetadataResponseSchema.describe(
    'A response to a request to get metadata about a source.',
  ),
  'split?': SourceSplitResponseSchema.describe('A response to a request to split a source.'),
}).describe(
  'The result of a SourceOperationRequest, specified in ReportWorkItemStatusRequest.source_operation when the work item is completed.',
)

export type SourceOperationResponse = typeof SourceOperationResponseSchema.infer

export const WorkItemStatusSchema = type({
  'completed?': type('boolean').describe(
    'True if the WorkItem was completed (successfully or unsuccessfully).',
  ),
  'counterUpdates?': type(CounterUpdateSchema)
    .array()
    .describe('Worker output counters for this WorkItem.'),
  'dynamicSourceSplit?': DynamicSourceSplitSchema.describe('See documentation of stop_position.'),
  'errors?': type(StatusSchema)
    .array()
    .describe(
      'Specifies errors which occurred during processing. If errors are provided, and completed = true, then the WorkItem is considered to have failed.',
    ),
  'metricUpdates?': type(MetricUpdateSchema)
    .array()
    .describe('DEPRECATED in favor of counter_updates.'),
  'progress?': ApproximateProgressSchema.describe('DEPRECATED in favor of reported_progress.'),
  'reportIndex?': type('string').describe(
    "The report index. When a WorkItem is leased, the lease will contain an initial report index. When a WorkItem's status is reported to the system, the report should be sent with that report index, and the response will contain the index the worker should use for the next report. Reports received with unexpected index values will be rejected by the service. In order to preserve idempotency, the worker should not alter the contents of a report, even if the worker must submit the same report multiple times before getting back a response. The worker should not submit a subsequent report until the response for the previous report had been received from the service.",
  ),
  'reportedProgress?': ApproximateReportedProgressSchema.describe(
    "The worker's progress through this WorkItem.",
  ),
  'requestedLeaseDuration?': type('string').describe(
    'Amount of time the worker requests for its lease.',
  ),
  'sourceFork?': SourceForkSchema.describe('DEPRECATED in favor of dynamic_source_split.'),
  'sourceOperationResponse?': SourceOperationResponseSchema.describe(
    'If the work item represented a SourceOperationRequest, and the work is completed, contains the result of the operation.',
  ),
  'stopPosition?': PositionSchema.describe(
    'A worker may split an active map task in two parts, "primary" and "residual", continuing to process the primary part and returning the residual part into the pool of available work. This event is called a "dynamic split" and is critical to the dynamic work rebalancing feature. The two obtained sub-tasks are called "parts" of the split. The parts, if concatenated, must represent the same input as would be read by the current task if the split did not happen. The exact way in which the original task is decomposed into the two parts is specified either as a position demarcating them (stop_position), or explicitly as two DerivedSources, if this task consumes a user-defined source type (dynamic_source_split). The "current" task is adjusted as a result of the split: after a task with range [A, B) sends a stop_position update at C, its range is considered to be [A, C), e.g.: * Progress should be interpreted relative to the new range, e.g. "75% completed" means "75% of [A, C) completed" * The worker should interpret proposed_stop_position relative to the new range, e.g. "split at 68%" should be interpreted as "split at 68% of [A, C)". * If the worker chooses to split again using stop_position, only stop_positions in [A, C) will be accepted. * Etc. dynamic_source_split has similar semantics: e.g., if a task with source S splits using dynamic_source_split into {P, R} (where P and R must be together equivalent to S), then subsequent progress and proposed_stop_position should be interpreted relative to P, and in a potential subsequent dynamic_source_split into {P\', R\'}, P\' and R\' must be together equivalent to P, etc.',
  ),
  'totalThrottlerWaitTimeSeconds?': type('number').describe(
    'Total time the worker spent being throttled by external systems.',
  ),
  'workItemId?': type('string').describe('Identifies the WorkItem.'),
}).describe("Conveys a worker's progress through the work described by a WorkItem.")

export type WorkItemStatus = typeof WorkItemStatusSchema.infer

export const ReportWorkItemStatusRequestSchema = type({
  'currentWorkerTime?': type('string').describe('The current timestamp at the worker.'),
  'location?': type('string').describe(
    "The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the WorkItem's job.",
  ),
  'unifiedWorkerRequest?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe('Untranslated bag-of-bytes WorkProgressUpdateRequest from UnifiedWorker.'),
  'workItemStatuses?': type(WorkItemStatusSchema)
    .array()
    .describe(
      'The order is unimportant, except that the order of the WorkItemServiceState messages in the ReportWorkItemStatusResponse corresponds to the order of WorkItemStatus messages here.',
    ),
  'workerId?': type('string').describe(
    'The ID of the worker reporting the WorkItem status. If this does not match the ID of the worker which the Dataflow service believes currently has the lease on the WorkItem, the report will be dropped (with an error response).',
  ),
}).describe('Request to report the status of WorkItems.')

export type ReportWorkItemStatusRequest = typeof ReportWorkItemStatusRequestSchema.infer

export const WorkItemServiceStateSchema = type({
  'completeWorkStatus?': StatusSchema.describe(
    'If set, a request to complete the work item with the given status. This will not be set to OK, unless supported by the specific kind of WorkItem. It can be used for the backend to indicate a WorkItem must terminate, e.g., for aborting work.',
  ),
  'harnessData?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe('Other data returned by the service, specific to the particular worker harness.'),
  'hotKeyDetection?': HotKeyDetectionSchema.describe(
    'A hot key is a symptom of poor data distribution in which there are enough elements mapped to a single key to impact pipeline performance. When present, this field includes metadata associated with any hot key.',
  ),
  'leaseExpireTime?': type('string').describe('Time at which the current lease will expire.'),
  'metricShortId?': type(MetricShortIdSchema)
    .array()
    .describe(
      'The short ids that workers should use in subsequent metric updates. Workers should strive to use short ids whenever possible, but it is ok to request the short_id again if a worker lost track of it (e.g. if the worker is recovering from a crash). NOTE: it is possible that the response may have short ids for a subset of the metrics.',
    ),
  'nextReportIndex?': type('string').describe(
    'The index value to use for the next report sent by the worker. Note: If the report call fails for whatever reason, the worker should reuse this index for subsequent report attempts.',
  ),
  'reportStatusInterval?': type('string').describe('New recommended reporting interval.'),
  'splitRequest?': ApproximateSplitRequestSchema.describe(
    'The progress point in the WorkItem where the Dataflow service suggests that the worker truncate the task.',
  ),
  'suggestedStopPoint?': ApproximateProgressSchema.describe(
    'DEPRECATED in favor of split_request.',
  ),
  'suggestedStopPosition?': PositionSchema.describe('Obsolete, always empty.'),
}).describe(
  "The Dataflow service's idea of the current state of a WorkItem being processed by a worker.",
)

export type WorkItemServiceState = typeof WorkItemServiceStateSchema.infer

export const ReportWorkItemStatusResponseSchema = type({
  'unifiedWorkerResponse?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe('Untranslated bag-of-bytes WorkProgressUpdateResponse for UnifiedWorker.'),
  'workItemServiceStates?': type(WorkItemServiceStateSchema)
    .array()
    .describe(
      'A set of messages indicating the service-side state for each WorkItem whose status was reported, in the same order as the WorkItemStatus messages in the ReportWorkItemStatusRequest which resulting in this response.',
    ),
}).describe('Response from a request to report the status of WorkItems.')

export type ReportWorkItemStatusResponse = typeof ReportWorkItemStatusResponseSchema.infer

export const ResourceUtilizationReportSchema = scope({
  CPUTimeSchema: CPUTimeSchema,
  MemInfoSchema: MemInfoSchema,
  ResourceUtilizationReportSchema: [
    {
      'containers?': [
        { '[string]': 'ResourceUtilizationReportSchema' },
        '@',
        'Per container information. Key: container name.',
      ],
      'cpuTime?': ['CPUTimeSchema[]', '@', 'CPU utilization samples.'],
      'memoryInfo?': ['MemInfoSchema[]', '@', 'Memory utilization samples.'],
    },
    '@',
    'Worker metrics exported from workers. This contains resource utilization metrics accumulated from a variety of sources. For more information, see go/df-resource-signals.',
  ],
}).export().ResourceUtilizationReportSchema

export type ResourceUtilizationReport = typeof ResourceUtilizationReportSchema.infer

export const ResourceUtilizationReportResponseSchema = type({}).describe(
  'Service-side response to WorkerMessage reporting resource utilization.',
)

export type ResourceUtilizationReportResponse = typeof ResourceUtilizationReportResponseSchema.infer

export const SendDebugCaptureRequestSchema = type({
  'componentId?': type('string').describe(
    'The internal component id for which debug information is sent.',
  ),
  'data?': type('string').describe('The encoded debug information.'),
  'dataFormat?': type("'DATA_FORMAT_UNSPECIFIED' | 'RAW' | 'JSON' | 'ZLIB' | 'BROTLI'").describe(
    'Format for the data field above (id=5).',
  ),
  'location?': type('string').describe(
    'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job specified by job_id.',
  ),
  'workerId?': type('string').describe('The worker id, i.e., VM hostname.'),
}).describe('Request to send encoded debug information. Next ID: 8')

export type SendDebugCaptureRequest = typeof SendDebugCaptureRequestSchema.infer

export const SendDebugCaptureResponseSchema = type({}).describe(
  'Response to a send capture request. nothing',
)

export type SendDebugCaptureResponse = typeof SendDebugCaptureResponseSchema.infer

export const WorkerHealthReportSchema = type({
  'msg?': type('string').describe('Message describing any unusual health reports.'),
  'pods?': type(type({ '[string]': type('unknown').describe('Properties of the object.') }))
    .array()
    .describe(
      'The pods running on the worker. See: http://kubernetes.io/v1.1/docs/api-reference/v1/definitions.html#_v1_pod This field is used by the worker to send the status of the indvidual containers running on each worker.',
    ),
  'reportInterval?': type('string').describe(
    'The interval at which the worker is sending health reports. The default value of 0 should be interpreted as the field is not being explicitly set by the worker.',
  ),
  'vmBrokenCode?': type('string').describe(
    'Code to describe a specific reason, if known, that a VM has reported broken state.',
  ),
  'vmIsBroken?': type('boolean').describe(
    'Whether the VM is in a permanently broken state. Broken VMs should be abandoned or deleted ASAP to avoid assigning or completing any work.',
  ),
  'vmIsHealthy?': type('boolean').describe('Whether the VM is currently healthy.'),
  'vmStartupTime?': type('string').describe('The time the VM was booted.'),
}).describe(
  'WorkerHealthReport contains information about the health of a worker. The VM should be identified by the labels attached to the WorkerMessage that this health ping belongs to.',
)

export type WorkerHealthReport = typeof WorkerHealthReportSchema.infer

export const WorkerLifecycleEventSchema = type({
  'containerStartTime?': type('string').describe(
    'The start time of this container. All events will report this so that events can be grouped together across container/VM restarts.',
  ),
  'event?': type(
    "'UNKNOWN_EVENT' | 'OS_START' | 'CONTAINER_START' | 'NETWORK_UP' | 'STAGING_FILES_DOWNLOAD_START' | 'STAGING_FILES_DOWNLOAD_FINISH' | 'SDK_INSTALL_START' | 'SDK_INSTALL_FINISH'",
  ).describe('The event being reported.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Other stats that can accompany an event. E.g. { "downloaded_bytes" : "123456" }',
  ),
}).describe(
  "A report of an event in a worker's lifecycle. The proto contains one event, because the worker is expected to asynchronously send each message immediately after the event. Due to this asynchrony, messages may arrive out of order (or missing), and it is up to the consumer to interpret. The timestamp of the event is in the enclosing WorkerMessage proto.",
)

export type WorkerLifecycleEvent = typeof WorkerLifecycleEventSchema.infer

export const WorkerMessageCodeSchema = type({
  'code?': type('string').describe(
    'The code is a string intended for consumption by a machine that identifies the type of message being sent. Examples: 1. "HARNESS_STARTED" might be used to indicate the worker harness has started. 2. "GCS_DOWNLOAD_ERROR" might be used to indicate an error downloading a Cloud Storage file as part of the boot process of one of the worker containers. This is a string and not an enum to make it easy to add new codes without waiting for an API change.',
  ),
  'parameters?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    'Parameters contains specific information about the code. This is a struct to allow parameters of different types. Examples: 1. For a "HARNESS_STARTED" message parameters might provide the name of the worker and additional data like timing information. 2. For a "GCS_DOWNLOAD_ERROR" parameters might contain fields listing the Cloud Storage objects being downloaded and fields containing errors. In general complex data structures should be avoided. If a worker needs to send a specific and complicated data structure then please consider defining a new proto and adding it to the data oneof in WorkerMessageResponse. Conventions: Parameters should only be used for information that isn\'t typically passed as a label. hostname and other worker identifiers should almost always be passed as labels since they will be included on most messages.',
  ),
}).describe(
  'A message code is used to report status and error messages to the service. The message codes are intended to be machine readable. The service will take care of translating these into user understandable messages if necessary. Example use cases: 1. Worker processes reporting successful startup. 2. Worker processes reporting specific errors (e.g. package staging failure).',
)

export type WorkerMessageCode = typeof WorkerMessageCodeSchema.infer

export const WorkerShutdownNoticeSchema = type({
  'reason?': type('string').describe(
    'The reason for the worker shutdown. Current possible values are: "UNKNOWN": shutdown reason is unknown. "PREEMPTION": shutdown reason is preemption. Other possible reasons may be added in the future.',
  ),
}).describe(
  'Shutdown notification from workers. This is to be sent by the shutdown script of the worker VM so that the backend knows that the VM is being shut down.',
)

export type WorkerShutdownNotice = typeof WorkerShutdownNoticeSchema.infer

export const WorkerThreadScalingReportSchema = type({
  'currentThreadCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Current number of active threads in a worker.'),
}).describe('Contains information about the thread scaling information of a worker.')

export type WorkerThreadScalingReport = typeof WorkerThreadScalingReportSchema.infer

export const WorkerMessageSchema = type({
  'labels?': type({ '[string]': 'string' }).describe(
    'Labels are used to group WorkerMessages. For example, a worker_message about a particular container might have the labels: { "JOB_ID": "2015-04-22", "WORKER_ID": "wordcount-vm-2015…" "CONTAINER_TYPE": "worker", "CONTAINER_ID": "ac1234def"} Label tags typically correspond to Label enum values. However, for ease of development other strings can be used as tags. LABEL_UNSPECIFIED should not be used here.',
  ),
  'time?': type('string').describe('The timestamp of the worker_message.'),
  'workerHealthReport?': WorkerHealthReportSchema.describe('The health of a worker.'),
  'workerLifecycleEvent?': WorkerLifecycleEventSchema.describe(
    'Record of worker lifecycle events.',
  ),
  'workerMessageCode?': WorkerMessageCodeSchema.describe('A worker message code.'),
  'workerMetrics?': ResourceUtilizationReportSchema.describe(
    'Resource metrics reported by workers.',
  ),
  'workerShutdownNotice?': WorkerShutdownNoticeSchema.describe('Shutdown notice by workers.'),
  'workerThreadScalingReport?': WorkerThreadScalingReportSchema.describe(
    'Thread scaling information reported by workers.',
  ),
}).describe('WorkerMessage provides information to the backend about a worker.')

export type WorkerMessage = typeof WorkerMessageSchema.infer

export const SendWorkerMessagesRequestSchema = type({
  'location?': type('string').describe(
    'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job.',
  ),
  'workerMessages?': type(WorkerMessageSchema).array().describe('The WorkerMessages to send.'),
}).describe('A request for sending worker messages to the service.')

export type SendWorkerMessagesRequest = typeof SendWorkerMessagesRequestSchema.infer

export const WorkerHealthReportResponseSchema = type({
  'reportInterval?': type('string').describe(
    'A positive value indicates the worker should change its reporting interval to the specified value. The default value of zero means no change in report rate is requested by the server.',
  ),
}).describe(
  'WorkerHealthReportResponse contains information returned to the worker in response to a health ping.',
)

export type WorkerHealthReportResponse = typeof WorkerHealthReportResponseSchema.infer

export const WorkerShutdownNoticeResponseSchema = type({}).describe(
  'Service-side response to WorkerMessage issuing shutdown notice.',
)

export type WorkerShutdownNoticeResponse = typeof WorkerShutdownNoticeResponseSchema.infer

export const WorkerThreadScalingReportResponseSchema = type({
  'recommendedThreadCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Recommended number of threads for a worker.'),
}).describe('Contains the thread scaling recommendation for a worker from the backend.')

export type WorkerThreadScalingReportResponse = typeof WorkerThreadScalingReportResponseSchema.infer

export const WorkerMessageResponseSchema = type({
  'workerHealthReportResponse?': WorkerHealthReportResponseSchema.describe(
    "The service's response to a worker's health report.",
  ),
  'workerMetricsResponse?': ResourceUtilizationReportResponseSchema.describe(
    "Service's response to reporting worker metrics (currently empty).",
  ),
  'workerShutdownNoticeResponse?': WorkerShutdownNoticeResponseSchema.describe(
    "Service's response to shutdown notice (currently empty).",
  ),
  'workerThreadScalingReportResponse?': WorkerThreadScalingReportResponseSchema.describe(
    "Service's thread scaling recommendation for workers.",
  ),
}).describe('A worker_message response allows the server to pass information to the sender.')

export type WorkerMessageResponse = typeof WorkerMessageResponseSchema.infer

export const SendWorkerMessagesResponseSchema = type({
  'workerMessageResponses?': type(WorkerMessageResponseSchema)
    .array()
    .describe('The servers response to the worker messages.'),
}).describe('The response to the worker messages.')

export type SendWorkerMessagesResponse = typeof SendWorkerMessagesResponseSchema.infer

export const SnapshotJobRequestSchema = type({
  'description?': type('string').describe(
    'User specified description of the snapshot. Maybe empty.',
  ),
  'location?': type('string').describe('The location that contains this job.'),
  'snapshotSources?': type('boolean').describe(
    'If true, perform snapshots for sources which support this.',
  ),
  'ttl?': type('string').describe('TTL for the snapshot.'),
}).describe('Request to create a snapshot of a job.')

export type SnapshotJobRequest = typeof SnapshotJobRequestSchema.infer

export const WorkItemDetailsSchema = type({
  'attemptId?': type('string').describe('Attempt ID of this work item'),
  'endTime?': type('string').describe(
    'End time of this work item attempt. If the work item is completed, this is the actual end time of the work item. Otherwise, it is the predicted end time.',
  ),
  'metrics?': type(MetricUpdateSchema).array().describe('Metrics for this work item.'),
  'progress?': ProgressTimeseriesSchema.describe('Progress of this work item.'),
  'startTime?': type('string').describe('Start time of this work item attempt.'),
  'state?': type(
    "'EXECUTION_STATE_UNKNOWN' | 'EXECUTION_STATE_NOT_STARTED' | 'EXECUTION_STATE_RUNNING' | 'EXECUTION_STATE_SUCCEEDED' | 'EXECUTION_STATE_FAILED' | 'EXECUTION_STATE_CANCELLED'",
  ).describe('State of this work item.'),
  'stragglerInfo?': StragglerInfoSchema.describe(
    'Information about straggler detections for this work item.',
  ),
  'taskId?': type('string').describe('Name of this work item.'),
}).describe('Information about an individual work item execution.')

export type WorkItemDetails = typeof WorkItemDetailsSchema.infer

export const WorkerDetailsSchema = type({
  'workItems?': type(WorkItemDetailsSchema)
    .array()
    .describe('Work items processed by this worker, sorted by time.'),
  'workerName?': type('string').describe('Name of this worker'),
}).describe('Information about a worker')

export type WorkerDetails = typeof WorkerDetailsSchema.infer

export const StageExecutionDetailsSchema = type({
  'nextPageToken?': type('string').describe(
    'If present, this response does not contain all requested tasks. To obtain the next page of results, repeat the request with page_token set to this value.',
  ),
  'workers?': type(WorkerDetailsSchema)
    .array()
    .describe('Workers that have done work on the stage.'),
}).describe('Information about the workers and work items within a stage.')

export type StageExecutionDetails = typeof StageExecutionDetailsSchema.infer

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
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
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
  json: { '~standard': SendWorkerMessagesRequestSchema['~standard'] },
  response: { '~standard': SendWorkerMessagesResponseSchema['~standard'] },
})

export const getV1b3ProjectsProjectIdJobsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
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
      'filter?': "'UNKNOWN' | 'ALL' | 'TERMINATED' | 'ACTIVE'",
      'location?': 'string',
      'name?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'view?': "'JOB_VIEW_UNKNOWN' | 'JOB_VIEW_SUMMARY' | 'JOB_VIEW_ALL' | 'JOB_VIEW_DESCRIPTION'",
    })['~standard'],
  },
  response: { '~standard': ListJobsResponseSchema['~standard'] },
})

export const postV1b3ProjectsProjectIdJobsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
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
      'location?': 'string',
      'replaceJobId?': 'string',
      'view?': "'JOB_VIEW_UNKNOWN' | 'JOB_VIEW_SUMMARY' | 'JOB_VIEW_ALL' | 'JOB_VIEW_DESCRIPTION'",
    })['~standard'],
  },
  json: { '~standard': JobSchema['~standard'] },
  response: { '~standard': JobSchema['~standard'] },
})

export const getV1b3ProjectsProjectIdJobsJobIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', jobId: 'string' })['~standard'] },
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
      'location?': 'string',
      'view?': "'JOB_VIEW_UNKNOWN' | 'JOB_VIEW_SUMMARY' | 'JOB_VIEW_ALL' | 'JOB_VIEW_DESCRIPTION'",
    })['~standard'],
  },
  response: { '~standard': JobSchema['~standard'] },
})

export const putV1b3ProjectsProjectIdJobsJobIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', jobId: 'string' })['~standard'] },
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
      'location?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': JobSchema['~standard'] },
  response: { '~standard': JobSchema['~standard'] },
})

export const postV1b3ProjectsProjectIdJobsJobIdDebugGetConfigHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', jobId: 'string' })['~standard'] },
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
  json: { '~standard': GetDebugConfigRequestSchema['~standard'] },
  response: { '~standard': GetDebugConfigResponseSchema['~standard'] },
})

export const postV1b3ProjectsProjectIdJobsJobIdDebugSendCaptureHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', jobId: 'string' })['~standard'] },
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
  json: { '~standard': SendDebugCaptureRequestSchema['~standard'] },
  response: { '~standard': SendDebugCaptureResponseSchema['~standard'] },
})

export const getV1b3ProjectsProjectIdJobsJobIdMessagesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', jobId: 'string' })['~standard'] },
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
      'endTime?': 'string',
      'location?': 'string',
      'minimumImportance?':
        "'JOB_MESSAGE_IMPORTANCE_UNKNOWN' | 'JOB_MESSAGE_DEBUG' | 'JOB_MESSAGE_DETAILED' | 'JOB_MESSAGE_BASIC' | 'JOB_MESSAGE_WARNING' | 'JOB_MESSAGE_ERROR'",
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'startTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListJobMessagesResponseSchema['~standard'] },
})

export const getV1b3ProjectsProjectIdJobsJobIdMetricsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', jobId: 'string' })['~standard'] },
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
      'location?': 'string',
      'startTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': JobMetricsSchema['~standard'] },
})

export const postV1b3ProjectsProjectIdJobsJobIdWorkItemsLeaseHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', jobId: 'string' })['~standard'] },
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
  json: { '~standard': LeaseWorkItemRequestSchema['~standard'] },
  response: { '~standard': LeaseWorkItemResponseSchema['~standard'] },
})

export const postV1b3ProjectsProjectIdJobsJobIdWorkItemsReportStatusHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', jobId: 'string' })['~standard'] },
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
  json: { '~standard': ReportWorkItemStatusRequestSchema['~standard'] },
  response: { '~standard': ReportWorkItemStatusResponseSchema['~standard'] },
})

export const postV1b3ProjectsProjectIdJobsJobIdSnapshotHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', jobId: 'string' })['~standard'] },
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
  json: { '~standard': SnapshotJobRequestSchema['~standard'] },
  response: { '~standard': SnapshotSchema['~standard'] },
})

export const getV1b3ProjectsProjectIdJobsAggregatedHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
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
      'filter?': "'UNKNOWN' | 'ALL' | 'TERMINATED' | 'ACTIVE'",
      'location?': 'string',
      'name?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'view?': "'JOB_VIEW_UNKNOWN' | 'JOB_VIEW_SUMMARY' | 'JOB_VIEW_ALL' | 'JOB_VIEW_DESCRIPTION'",
    })['~standard'],
  },
  response: { '~standard': ListJobsResponseSchema['~standard'] },
})

export const postV1b3ProjectsProjectIdLocationsLocationWorkerMessagesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', location: 'string' })['~standard'] },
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
  json: { '~standard': SendWorkerMessagesRequestSchema['~standard'] },
  response: { '~standard': SendWorkerMessagesResponseSchema['~standard'] },
})

export const postV1b3ProjectsProjectIdLocationsLocationFlexTemplatesLaunchHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', location: 'string' })['~standard'] },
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
  json: { '~standard': LaunchFlexTemplateRequestSchema['~standard'] },
  response: { '~standard': LaunchFlexTemplateResponseSchema['~standard'] },
})

export const getV1b3ProjectsProjectIdLocationsLocationJobsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', location: 'string' })['~standard'] },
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
      'filter?': "'UNKNOWN' | 'ALL' | 'TERMINATED' | 'ACTIVE'",
      'name?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'view?': "'JOB_VIEW_UNKNOWN' | 'JOB_VIEW_SUMMARY' | 'JOB_VIEW_ALL' | 'JOB_VIEW_DESCRIPTION'",
    })['~standard'],
  },
  response: { '~standard': ListJobsResponseSchema['~standard'] },
})

export const postV1b3ProjectsProjectIdLocationsLocationJobsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', location: 'string' })['~standard'] },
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
      'replaceJobId?': 'string',
      'view?': "'JOB_VIEW_UNKNOWN' | 'JOB_VIEW_SUMMARY' | 'JOB_VIEW_ALL' | 'JOB_VIEW_DESCRIPTION'",
    })['~standard'],
  },
  json: { '~standard': JobSchema['~standard'] },
  response: { '~standard': JobSchema['~standard'] },
})

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', location: 'string', jobId: 'string' })['~standard'],
  },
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
      'view?': "'JOB_VIEW_UNKNOWN' | 'JOB_VIEW_SUMMARY' | 'JOB_VIEW_ALL' | 'JOB_VIEW_DESCRIPTION'",
    })['~standard'],
  },
  response: { '~standard': JobSchema['~standard'] },
})

export const putV1b3ProjectsProjectIdLocationsLocationJobsJobIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', location: 'string', jobId: 'string' })['~standard'],
  },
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
  json: { '~standard': JobSchema['~standard'] },
  response: { '~standard': JobSchema['~standard'] },
})

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugGetConfigHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', location: 'string', jobId: 'string' })['~standard'],
    },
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
    json: { '~standard': GetDebugConfigRequestSchema['~standard'] },
    response: { '~standard': GetDebugConfigResponseSchema['~standard'] },
  })

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugSendCaptureHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', location: 'string', jobId: 'string' })['~standard'],
    },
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
    json: { '~standard': SendDebugCaptureRequestSchema['~standard'] },
    response: { '~standard': SendDebugCaptureResponseSchema['~standard'] },
  })

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetailsHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', location: 'string', jobId: 'string' })['~standard'],
    },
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
    response: { '~standard': JobExecutionDetailsSchema['~standard'] },
  })

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessagesHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', location: 'string', jobId: 'string' })['~standard'],
  },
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
      'endTime?': 'string',
      'minimumImportance?':
        "'JOB_MESSAGE_IMPORTANCE_UNKNOWN' | 'JOB_MESSAGE_DEBUG' | 'JOB_MESSAGE_DETAILED' | 'JOB_MESSAGE_BASIC' | 'JOB_MESSAGE_WARNING' | 'JOB_MESSAGE_ERROR'",
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'startTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListJobMessagesResponseSchema['~standard'] },
})

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetricsHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', location: 'string', jobId: 'string' })['~standard'],
  },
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
      'startTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': JobMetricsSchema['~standard'] },
})

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshotsHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', location: 'string', jobId: 'string' })['~standard'],
  },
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
  response: { '~standard': ListSnapshotsResponseSchema['~standard'] },
})

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetailsHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        location: 'string',
        jobId: 'string',
        stageId: 'string',
      })['~standard'],
    },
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
        'endTime?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'startTime?': 'string',
      })['~standard'],
    },
    response: { '~standard': StageExecutionDetailsSchema['~standard'] },
  })

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsLeaseHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', location: 'string', jobId: 'string' })['~standard'],
    },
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
    json: { '~standard': LeaseWorkItemRequestSchema['~standard'] },
    response: { '~standard': LeaseWorkItemResponseSchema['~standard'] },
  })

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsReportStatusHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', location: 'string', jobId: 'string' })['~standard'],
    },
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
    json: { '~standard': ReportWorkItemStatusRequestSchema['~standard'] },
    response: { '~standard': ReportWorkItemStatusResponseSchema['~standard'] },
  })

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshotHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', location: 'string', jobId: 'string' })['~standard'],
  },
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
  json: { '~standard': SnapshotJobRequestSchema['~standard'] },
  response: { '~standard': SnapshotSchema['~standard'] },
})

export const getV1b3ProjectsProjectIdLocationsLocationSnapshotsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', location: 'string' })['~standard'] },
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
      'jobId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSnapshotsResponseSchema['~standard'] },
})

export const getV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', location: 'string', snapshotId: 'string' })[
      '~standard'
    ],
  },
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
  response: { '~standard': SnapshotSchema['~standard'] },
})

export const deleteV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotIdHandler = defineHandler(
  {
    param: {
      '~standard': type({ projectId: 'string', location: 'string', snapshotId: 'string' })[
        '~standard'
      ],
    },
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
    response: { '~standard': DeleteSnapshotResponseSchema['~standard'] },
  },
)

export const postV1b3ProjectsProjectIdLocationsLocationTemplatesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', location: 'string' })['~standard'] },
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
  json: { '~standard': CreateJobFromTemplateRequestSchema['~standard'] },
  response: { '~standard': JobSchema['~standard'] },
})

export const getV1b3ProjectsProjectIdLocationsLocationTemplatesGetHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', location: 'string' })['~standard'] },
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
      'gcsPath?': 'string',
      'view?': "'METADATA_ONLY'",
    })['~standard'],
  },
  response: { '~standard': GetTemplateResponseSchema['~standard'] },
})

export const postV1b3ProjectsProjectIdLocationsLocationTemplatesLaunchHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', location: 'string' })['~standard'] },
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
      'dynamicTemplate.gcsPath?': 'string',
      'dynamicTemplate.stagingLocation?': 'string',
      'gcsPath?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': LaunchTemplateParametersSchema['~standard'] },
  response: { '~standard': LaunchTemplateResponseSchema['~standard'] },
})

export const getV1b3ProjectsProjectIdSnapshotsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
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
      'jobId?': 'string',
      'location?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSnapshotsResponseSchema['~standard'] },
})

export const deleteV1b3ProjectsProjectIdSnapshotsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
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
      'location?': 'string',
      'snapshotId?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteSnapshotResponseSchema['~standard'] },
})

export const getV1b3ProjectsProjectIdSnapshotsSnapshotIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', snapshotId: 'string' })['~standard'] },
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
      'location?': 'string',
    })['~standard'],
  },
  response: { '~standard': SnapshotSchema['~standard'] },
})

export const postV1b3ProjectsProjectIdTemplatesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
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
  json: { '~standard': CreateJobFromTemplateRequestSchema['~standard'] },
  response: { '~standard': JobSchema['~standard'] },
})

export const getV1b3ProjectsProjectIdTemplatesGetHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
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
      'gcsPath?': 'string',
      'location?': 'string',
      'view?': "'METADATA_ONLY'",
    })['~standard'],
  },
  response: { '~standard': GetTemplateResponseSchema['~standard'] },
})

export const postV1b3ProjectsProjectIdTemplatesLaunchHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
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
      'dynamicTemplate.gcsPath?': 'string',
      'dynamicTemplate.stagingLocation?': 'string',
      'gcsPath?': 'string',
      'location?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': LaunchTemplateParametersSchema['~standard'] },
  response: { '~standard': LaunchTemplateResponseSchema['~standard'] },
})
