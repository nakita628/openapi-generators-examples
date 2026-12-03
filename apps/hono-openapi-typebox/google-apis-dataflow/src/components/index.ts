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

export const PositionSchema = Type.Cyclic(
  {
    ConcatPositionSchema: Type.Object(
      {
        index: Type.Optional(Type.Integer({ description: 'Index of the inner source.' })),
        position: Type.Optional(
          Type.Ref('PositionSchema', { description: 'Position within the inner source.' }),
        ),
      },
      {
        description:
          'A position that encapsulates an inner position and an index for the inner position. A ConcatPosition can be used by a reader of a source that encapsulates a set of other sources.',
      },
    ),
    PositionSchema: Type.Object(
      {
        byteOffset: Type.Optional(Type.String({ description: 'Position is a byte offset.' })),
        concatPosition: Type.Optional(
          Type.Ref('ConcatPositionSchema', { description: 'CloudPosition is a concat position.' }),
        ),
        end: Type.Optional(
          Type.Boolean({
            description:
              'Position is past all other positions. Also useful for the end position of an unbounded range.',
          }),
        ),
        key: Type.Optional(
          Type.String({ description: 'Position is a string key, ordered lexicographically.' }),
        ),
        recordIndex: Type.Optional(Type.String({ description: 'Position is a record index.' })),
        shufflePosition: Type.Optional(
          Type.String({
            description:
              'CloudPosition is a base64 encoded BatchShufflePosition (with FIXED sharding).',
          }),
        ),
      },
      {
        description:
          'Position defines a position within a collection of data. The value can be either the end position, a key (used with ordered collections), a byte offset, or a record index.',
      },
    ),
  },
  'PositionSchema',
  { ref: 'Position' },
)

export type Position = Static<typeof PositionSchema>

export const ConcatPositionSchema = Type.Cyclic(
  {
    PositionSchema: Type.Object(
      {
        byteOffset: Type.Optional(Type.String({ description: 'Position is a byte offset.' })),
        concatPosition: Type.Optional(
          Type.Ref('ConcatPositionSchema', { description: 'CloudPosition is a concat position.' }),
        ),
        end: Type.Optional(
          Type.Boolean({
            description:
              'Position is past all other positions. Also useful for the end position of an unbounded range.',
          }),
        ),
        key: Type.Optional(
          Type.String({ description: 'Position is a string key, ordered lexicographically.' }),
        ),
        recordIndex: Type.Optional(Type.String({ description: 'Position is a record index.' })),
        shufflePosition: Type.Optional(
          Type.String({
            description:
              'CloudPosition is a base64 encoded BatchShufflePosition (with FIXED sharding).',
          }),
        ),
      },
      {
        description:
          'Position defines a position within a collection of data. The value can be either the end position, a key (used with ordered collections), a byte offset, or a record index.',
      },
    ),
    ConcatPositionSchema: Type.Object(
      {
        index: Type.Optional(Type.Integer({ description: 'Index of the inner source.' })),
        position: Type.Optional(
          Type.Ref('PositionSchema', { description: 'Position within the inner source.' }),
        ),
      },
      {
        description:
          'A position that encapsulates an inner position and an index for the inner position. A ConcatPosition can be used by a reader of a source that encapsulates a set of other sources.',
      },
    ),
  },
  'ConcatPositionSchema',
  { ref: 'ConcatPosition' },
)

export type ConcatPosition = Static<typeof ConcatPositionSchema>

export const ApproximateProgressSchema = Type.Object(
  {
    percentComplete: Type.Optional(Type.Number({ description: 'Obsolete.' })),
    position: Type.Optional(PositionSchema),
    remainingTime: Type.Optional(Type.String({ description: 'Obsolete.' })),
  },
  {
    ref: 'ApproximateProgress',
    description: 'Obsolete in favor of ApproximateReportedProgress and ApproximateSplitRequest.',
  },
)

export type ApproximateProgress = Static<typeof ApproximateProgressSchema>

export const ReportedParallelismSchema = Type.Object(
  {
    isInfinite: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether the parallelism is infinite. If true, "value" is ignored. Infinite parallelism means the service will assume that the work item can always be split into more non-empty work items by dynamic splitting. This is a work-around for lack of support for infinity by the current JSON-based Java RPC stack.',
      }),
    ),
    value: Type.Optional(
      Type.Number({ description: 'Specifies the level of parallelism in case it is finite.' }),
    ),
  },
  {
    ref: 'ReportedParallelism',
    description:
      "Represents the level of parallelism in a WorkItem's input, reported by the worker.",
  },
)

export type ReportedParallelism = Static<typeof ReportedParallelismSchema>

export const ApproximateReportedProgressSchema = Type.Object(
  {
    consumedParallelism: Type.Optional(ReportedParallelismSchema),
    fractionConsumed: Type.Optional(
      Type.Number({
        description:
          'Completion as fraction of the input consumed, from 0.0 (beginning, nothing consumed), to 1.0 (end of the input, entire input consumed).',
      }),
    ),
    position: Type.Optional(PositionSchema),
    remainingParallelism: Type.Optional(ReportedParallelismSchema),
  },
  {
    ref: 'ApproximateReportedProgress',
    description: 'A progress measurement of a WorkItem by a worker.',
  },
)

export type ApproximateReportedProgress = Static<typeof ApproximateReportedProgressSchema>

export const ApproximateSplitRequestSchema = Type.Object(
  {
    fractionConsumed: Type.Optional(
      Type.Number({
        description:
          'A fraction at which to split the work item, from 0.0 (beginning of the input) to 1.0 (end of the input).',
      }),
    ),
    fractionOfRemainder: Type.Optional(
      Type.Number({
        description:
          'The fraction of the remainder of work to split the work item at, from 0.0 (split at the current position) to 1.0 (end of the input).',
      }),
    ),
    position: Type.Optional(PositionSchema),
  },
  {
    ref: 'ApproximateSplitRequest',
    description: 'A suggestion by the service to the worker to dynamically split the WorkItem.',
  },
)

export type ApproximateSplitRequest = Static<typeof ApproximateSplitRequestSchema>

export const ParameterSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'Key or name for this parameter.' })),
    value: Type.Optional(Type.Any({ description: 'Value for this parameter.' })),
  },
  { ref: 'Parameter', description: 'Structured data associated with this message.' },
)

export type Parameter = Static<typeof ParameterSchema>

export const StructuredMessageSchema = Type.Object(
  {
    messageKey: Type.Optional(
      Type.String({
        description:
          'Identifier for this message type. Used by external systems to internationalize or personalize message.',
      }),
    ),
    messageText: Type.Optional(Type.String({ description: 'Human-readable version of message.' })),
    parameters: Type.Optional(
      Type.Array(ParameterSchema, {
        description: 'The structured data associated with this message.',
      }),
    ),
  },
  {
    ref: 'StructuredMessage',
    description:
      'A rich message format, including a human readable string, a key for identifying the message, and structured data associated with the message for programmatic consumption.',
  },
)

export type StructuredMessage = Static<typeof StructuredMessageSchema>

export const AutoscalingEventSchema = Type.Object(
  {
    currentNumWorkers: Type.Optional(
      Type.String({ description: 'The current number of workers the job has.' }),
    ),
    description: Type.Optional(StructuredMessageSchema),
    eventType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNKNOWN'),
          Type.Literal('TARGET_NUM_WORKERS_CHANGED'),
          Type.Literal('CURRENT_NUM_WORKERS_CHANGED'),
          Type.Literal('ACTUATION_FAILURE'),
          Type.Literal('NO_CHANGE'),
        ],
        { description: 'The type of autoscaling event to report.' },
      ),
    ),
    targetNumWorkers: Type.Optional(
      Type.String({
        description: 'The target number of workers the worker pool wants to resize to use.',
      }),
    ),
    time: Type.Optional(
      Type.String({
        description:
          'The time this event was emitted to indicate a new target or current num_workers value.',
      }),
    ),
    workerPool: Type.Optional(
      Type.String({
        description: 'A short and friendly name for the worker pool this event refers to.',
      }),
    ),
  },
  {
    ref: 'AutoscalingEvent',
    description:
      'A structured message reporting an autoscaling decision made by the Dataflow service.',
  },
)

export type AutoscalingEvent = Static<typeof AutoscalingEventSchema>

export const AutoscalingSettingsSchema = Type.Object(
  {
    algorithm: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUTOSCALING_ALGORITHM_UNKNOWN'),
          Type.Literal('AUTOSCALING_ALGORITHM_NONE'),
          Type.Literal('AUTOSCALING_ALGORITHM_BASIC'),
        ],
        { description: 'The algorithm to use for autoscaling.' },
      ),
    ),
    maxNumWorkers: Type.Optional(
      Type.Integer({ description: 'The maximum number of workers to cap scaling at.' }),
    ),
  },
  { ref: 'AutoscalingSettings', description: 'Settings for WorkerPool autoscaling.' },
)

export type AutoscalingSettings = Static<typeof AutoscalingSettingsSchema>

export const BigQueryIODetailsSchema = Type.Object(
  {
    dataset: Type.Optional(Type.String({ description: 'Dataset accessed in the connection.' })),
    projectId: Type.Optional(Type.String({ description: 'Project accessed in the connection.' })),
    query: Type.Optional(
      Type.String({ description: 'Query used to access data in the connection.' }),
    ),
    table: Type.Optional(Type.String({ description: 'Table accessed in the connection.' })),
  },
  { ref: 'BigQueryIODetails', description: 'Metadata for a BigQuery connector used by the job.' },
)

export type BigQueryIODetails = Static<typeof BigQueryIODetailsSchema>

export const BigTableIODetailsSchema = Type.Object(
  {
    instanceId: Type.Optional(
      Type.String({ description: 'InstanceId accessed in the connection.' }),
    ),
    projectId: Type.Optional(Type.String({ description: 'ProjectId accessed in the connection.' })),
    tableId: Type.Optional(Type.String({ description: 'TableId accessed in the connection.' })),
  },
  {
    ref: 'BigTableIODetails',
    description: 'Metadata for a Cloud Bigtable connector used by the job.',
  },
)

export type BigTableIODetails = Static<typeof BigTableIODetailsSchema>

export const CPUTimeSchema = Type.Object(
  {
    rate: Type.Optional(
      Type.Number({
        description:
          'Average CPU utilization rate (% non-idle cpu / second) since previous sample.',
      }),
    ),
    timestamp: Type.Optional(Type.String({ description: 'Timestamp of the measurement.' })),
    totalMs: Type.Optional(
      Type.String({
        description:
          'Total active CPU time across all cores (ie., non-idle) in milliseconds since start-up.',
      }),
    ),
  },
  { ref: 'CPUTime', description: 'Modeled after information exposed by /proc/stat.' },
)

export type CPUTime = Static<typeof CPUTimeSchema>

export const ComponentSourceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Dataflow service generated name for this source.' }),
    ),
    originalTransformOrCollection: Type.Optional(
      Type.String({
        description:
          'User name for the original user transform or collection with which this source is most closely associated.',
      }),
    ),
    userName: Type.Optional(
      Type.String({
        description: 'Human-readable name for this transform; may be user or system generated.',
      }),
    ),
  },
  {
    ref: 'ComponentSource',
    description: 'Description of an interstitial value between transforms in an execution stage.',
  },
)

export type ComponentSource = Static<typeof ComponentSourceSchema>

export const ComponentTransformSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Dataflow service generated name for this source.' }),
    ),
    originalTransform: Type.Optional(
      Type.String({
        description:
          'User name for the original user transform with which this transform is most closely associated.',
      }),
    ),
    userName: Type.Optional(
      Type.String({
        description: 'Human-readable name for this transform; may be user or system generated.',
      }),
    ),
  },
  {
    ref: 'ComponentTransform',
    description: 'Description of a transform executed as part of an execution stage.',
  },
)

export type ComponentTransform = Static<typeof ComponentTransformSchema>

export const CustomSourceLocationSchema = Type.Object(
  { stateful: Type.Optional(Type.Boolean({ description: 'Whether this source is stateful.' })) },
  { ref: 'CustomSourceLocation', description: 'Identifies the location of a custom souce.' },
)

export type CustomSourceLocation = Static<typeof CustomSourceLocationSchema>

export const PubsubLocationSchema = Type.Object(
  {
    dropLateData: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the pipeline allows late-arriving data.' }),
    ),
    idLabel: Type.Optional(
      Type.String({
        description:
          'If set, contains a pubsub label from which to extract record ids. If left empty, record deduplication will be strictly best effort.',
      }),
    ),
    subscription: Type.Optional(
      Type.String({
        description:
          'A pubsub subscription, in the form of "pubsub.googleapis.com/subscriptions//"',
      }),
    ),
    timestampLabel: Type.Optional(
      Type.String({
        description:
          'If set, contains a pubsub label from which to extract record timestamps. If left empty, record timestamps will be generated upon arrival.',
      }),
    ),
    topic: Type.Optional(
      Type.String({
        description: 'A pubsub topic, in the form of "pubsub.googleapis.com/topics//"',
      }),
    ),
    trackingSubscription: Type.Optional(
      Type.String({
        description:
          'If set, specifies the pubsub subscription that will be used for tracking custom time timestamps for watermark estimation.',
      }),
    ),
    withAttributes: Type.Optional(
      Type.Boolean({
        description: 'If true, then the client has requested to get pubsub attributes.',
      }),
    ),
  },
  {
    ref: 'PubsubLocation',
    description:
      'Identifies a pubsub location to use for transferring data into or out of a streaming Dataflow job.',
  },
)

export type PubsubLocation = Static<typeof PubsubLocationSchema>

export const StreamingSideInputLocationSchema = Type.Object(
  {
    stateFamily: Type.Optional(
      Type.String({ description: 'Identifies the state family where this side input is stored.' }),
    ),
    tag: Type.Optional(
      Type.String({
        description: 'Identifies the particular side input within the streaming Dataflow job.',
      }),
    ),
  },
  {
    ref: 'StreamingSideInputLocation',
    description: 'Identifies the location of a streaming side input.',
  },
)

export type StreamingSideInputLocation = Static<typeof StreamingSideInputLocationSchema>

export const StreamingStageLocationSchema = Type.Object(
  {
    streamId: Type.Optional(
      Type.String({
        description: 'Identifies the particular stream within the streaming Dataflow job.',
      }),
    ),
  },
  {
    ref: 'StreamingStageLocation',
    description:
      'Identifies the location of a streaming computation stage, for stage-to-stage communication.',
  },
)

export type StreamingStageLocation = Static<typeof StreamingStageLocationSchema>

export const StreamLocationSchema = Type.Object(
  {
    customSourceLocation: Type.Optional(CustomSourceLocationSchema),
    pubsubLocation: Type.Optional(PubsubLocationSchema),
    sideInputLocation: Type.Optional(StreamingSideInputLocationSchema),
    streamingStageLocation: Type.Optional(StreamingStageLocationSchema),
  },
  {
    ref: 'StreamLocation',
    description:
      'Describes a stream of data, either as input to be processed or as output of a streaming Dataflow job.',
  },
)

export type StreamLocation = Static<typeof StreamLocationSchema>

export const KeyRangeLocationSchema = Type.Object(
  {
    dataDisk: Type.Optional(
      Type.String({
        description:
          'The name of the data disk where data for this range is stored. This name is local to the Google Cloud Platform project and uniquely identifies the disk within that project, for example "myproject-1014-104817-4c2-harness-0-disk-1".',
      }),
    ),
    deliveryEndpoint: Type.Optional(
      Type.String({
        description:
          'The physical location of this range assignment to be used for streaming computation cross-worker message delivery.',
      }),
    ),
    deprecatedPersistentDirectory: Type.Optional(
      Type.String({
        description:
          'DEPRECATED. The location of the persistent state for this range, as a persistent directory in the worker local filesystem.',
      }),
    ),
    end: Type.Optional(Type.String({ description: 'The end (exclusive) of the key range.' })),
    start: Type.Optional(Type.String({ description: 'The start (inclusive) of the key range.' })),
  },
  {
    ref: 'KeyRangeLocation',
    description:
      'Location information for a specific key-range of a sharded computation. Currently we only support UTF-8 character splits to simplify encoding into JSON.',
  },
)

export type KeyRangeLocation = Static<typeof KeyRangeLocationSchema>

export const StateFamilyConfigSchema = Type.Object(
  {
    isRead: Type.Optional(
      Type.Boolean({ description: 'If true, this family corresponds to a read operation.' }),
    ),
    stateFamily: Type.Optional(Type.String({ description: 'The state family value.' })),
  },
  { ref: 'StateFamilyConfig', description: 'State family configuration.' },
)

export type StateFamilyConfig = Static<typeof StateFamilyConfigSchema>

export const ComputationTopologySchema = Type.Object(
  {
    computationId: Type.Optional(Type.String({ description: 'The ID of the computation.' })),
    inputs: Type.Optional(
      Type.Array(StreamLocationSchema, { description: 'The inputs to the computation.' }),
    ),
    keyRanges: Type.Optional(
      Type.Array(KeyRangeLocationSchema, {
        description: 'The key ranges processed by the computation.',
      }),
    ),
    outputs: Type.Optional(
      Type.Array(StreamLocationSchema, { description: 'The outputs from the computation.' }),
    ),
    stateFamilies: Type.Optional(
      Type.Array(StateFamilyConfigSchema, { description: 'The state family values.' }),
    ),
    systemStageName: Type.Optional(Type.String({ description: 'The system stage name.' })),
  },
  {
    ref: 'ComputationTopology',
    description: 'All configuration data for a particular Computation.',
  },
)

export type ComputationTopology = Static<typeof ComputationTopologySchema>

export const FlexTemplateRuntimeEnvironmentSchema = Type.Object(
  {
    additionalExperiments: Type.Optional(
      Type.Array(Type.String(), { description: 'Additional experiment flags for the job.' }),
    ),
    additionalUserLabels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional user labels to be specified for the job. Keys and values must follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) page. An object containing a list of "key": value pairs. Example: { "name": "wrench", "mass": "1kg", "count": "3" }.',
      }),
    ),
    autoscalingAlgorithm: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUTOSCALING_ALGORITHM_UNKNOWN'),
          Type.Literal('AUTOSCALING_ALGORITHM_NONE'),
          Type.Literal('AUTOSCALING_ALGORITHM_BASIC'),
        ],
        { description: 'The algorithm to use for autoscaling' },
      ),
    ),
    diskSizeGb: Type.Optional(Type.Integer({ description: 'Worker disk size, in gigabytes.' })),
    dumpHeapOnOom: Type.Optional(
      Type.Boolean({
        description:
          'If true, when processing time is spent almost entirely on garbage collection (GC), saves a heap dump before ending the thread or process. If false, ends the thread or process without saving a heap dump. Does not save a heap dump when the Java Virtual Machine (JVM) has an out of memory error during processing. The location of the heap file is either echoed back to the user, or the user is given the opportunity to download the heap file.',
      }),
    ),
    enableLauncherVmSerialPortLogging: Type.Optional(
      Type.Boolean({
        description: 'If true serial port logging will be enabled for the launcher VM.',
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
    launcherMachineType: Type.Optional(
      Type.String({
        description: 'The machine type to use for launching the job. The default is n1-standard-1.',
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
          'The maximum number of Google Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000.',
      }),
    ),
    network: Type.Optional(
      Type.String({
        description:
          'Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
      }),
    ),
    numWorkers: Type.Optional(
      Type.Integer({
        description: 'The initial number of Google Compute Engine instances for the job.',
      }),
    ),
    saveHeapDumpsToGcsPath: Type.Optional(
      Type.String({
        description:
          'Cloud Storage bucket (directory) to upload heap dumps to. Enabling this field implies that `dump_heap_on_oom` is set to true.',
      }),
    ),
    sdkContainerImage: Type.Optional(
      Type.String({
        description:
          "Docker registry location of container image to use for the 'worker harness. Default is the container for the version of the SDK. Note this field is only valid for portable pipelines.",
      }),
    ),
    serviceAccountEmail: Type.Optional(
      Type.String({ description: 'The email address of the service account to run the job as.' }),
    ),
    stagingLocation: Type.Optional(
      Type.String({
        description:
          'The Cloud Storage path for staging local files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
      }),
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
    ref: 'FlexTemplateRuntimeEnvironment',
    description: 'The environment values to be set at runtime for flex template.',
  },
)

export type FlexTemplateRuntimeEnvironment = Static<typeof FlexTemplateRuntimeEnvironmentSchema>

export const ParameterMetadataSchema = Type.Object(
  {
    customMetadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Optional. Additional metadata for describing this parameter.',
      }),
    ),
    groupName: Type.Optional(
      Type.String({
        description:
          'Optional. Specifies a group name for this parameter to be rendered under. Group header text will be rendered exactly as specified in this field. Only considered when parent_name is NOT provided.',
      }),
    ),
    helpText: Type.Optional(
      Type.String({ description: 'Required. The help text to display for the parameter.' }),
    ),
    isOptional: Type.Optional(
      Type.Boolean({
        description: 'Optional. Whether the parameter is optional. Defaults to false.',
      }),
    ),
    label: Type.Optional(
      Type.String({ description: 'Required. The label to display for the parameter.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Required. The name of the parameter.' })),
    paramType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEFAULT'),
          Type.Literal('TEXT'),
          Type.Literal('GCS_READ_BUCKET'),
          Type.Literal('GCS_WRITE_BUCKET'),
          Type.Literal('GCS_READ_FILE'),
          Type.Literal('GCS_WRITE_FILE'),
          Type.Literal('GCS_READ_FOLDER'),
          Type.Literal('GCS_WRITE_FOLDER'),
          Type.Literal('PUBSUB_TOPIC'),
          Type.Literal('PUBSUB_SUBSCRIPTION'),
          Type.Literal('BIGQUERY_TABLE'),
          Type.Literal('JAVASCRIPT_UDF_FILE'),
        ],
        { description: 'Optional. The type of the parameter. Used for selecting input picker.' },
      ),
    ),
    parentName: Type.Optional(
      Type.String({
        description:
          "Optional. Specifies the name of the parent parameter. Used in conjunction with 'parent_trigger_values' to make this parameter conditional (will only be rendered conditionally). Should be mappable to a ParameterMetadata.name field.",
      }),
    ),
    parentTriggerValues: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Optional. The value(s) of the 'parent_name' parameter which will trigger this parameter to be shown. If left empty, ANY non-empty value in parent_name will trigger this parameter to be shown. Only considered when this parameter is conditional (when 'parent_name' has been provided).",
      }),
    ),
    regexes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Optional. Regexes that the parameter must match.',
      }),
    ),
  },
  { ref: 'ParameterMetadata', description: 'Metadata for a specific parameter.' },
)

export type ParameterMetadata = Static<typeof ParameterMetadataSchema>

export const TemplateMetadataSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Optional. A description of the template.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Required. The name of the template.' })),
    parameters: Type.Optional(
      Type.Array(ParameterMetadataSchema, { description: 'The parameters for the template.' }),
    ),
  },
  { ref: 'TemplateMetadata', description: 'Metadata describing a template.' },
)

export type TemplateMetadata = Static<typeof TemplateMetadataSchema>

export const SDKInfoSchema = Type.Object(
  {
    language: Type.Optional(
      Type.Union(
        [Type.Literal('UNKNOWN'), Type.Literal('JAVA'), Type.Literal('PYTHON'), Type.Literal('GO')],
        { description: 'Required. The SDK Language.' },
      ),
    ),
    version: Type.Optional(Type.String({ description: 'Optional. The SDK version.' })),
  },
  { ref: 'SDKInfo', description: 'SDK Information.' },
)

export type SDKInfo = Static<typeof SDKInfoSchema>

export const ContainerSpecSchema = Type.Object(
  {
    defaultEnvironment: Type.Optional(FlexTemplateRuntimeEnvironmentSchema),
    image: Type.Optional(
      Type.String({
        description: 'Name of the docker container image. E.g., gcr.io/project/some-image',
      }),
    ),
    imageRepositoryCertPath: Type.Optional(
      Type.String({
        description: 'Cloud Storage path to self-signed certificate of private registry.',
      }),
    ),
    imageRepositoryPasswordSecretId: Type.Optional(
      Type.String({
        description: 'Secret Manager secret id for password to authenticate to private registry.',
      }),
    ),
    imageRepositoryUsernameSecretId: Type.Optional(
      Type.String({
        description: 'Secret Manager secret id for username to authenticate to private registry.',
      }),
    ),
    metadata: Type.Optional(TemplateMetadataSchema),
    sdkInfo: Type.Optional(SDKInfoSchema),
  },
  { ref: 'ContainerSpec', description: 'Container Spec.' },
)

export type ContainerSpec = Static<typeof ContainerSpecSchema>

export const CounterMetadataSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Human-readable description of the counter semantics.' }),
    ),
    kind: Type.Optional(
      Type.Union(
        [
          Type.Literal('INVALID'),
          Type.Literal('SUM'),
          Type.Literal('MAX'),
          Type.Literal('MIN'),
          Type.Literal('MEAN'),
          Type.Literal('OR'),
          Type.Literal('AND'),
          Type.Literal('SET'),
          Type.Literal('DISTRIBUTION'),
          Type.Literal('LATEST_VALUE'),
        ],
        { description: 'Counter aggregation kind.' },
      ),
    ),
    otherUnits: Type.Optional(Type.String({ description: 'A string referring to the unit type.' })),
    standardUnits: Type.Optional(
      Type.Union(
        [
          Type.Literal('BYTES'),
          Type.Literal('BYTES_PER_SEC'),
          Type.Literal('MILLISECONDS'),
          Type.Literal('MICROSECONDS'),
          Type.Literal('NANOSECONDS'),
          Type.Literal('TIMESTAMP_MSEC'),
          Type.Literal('TIMESTAMP_USEC'),
          Type.Literal('TIMESTAMP_NSEC'),
        ],
        { description: 'System defined Units, see above enum.' },
      ),
    ),
  },
  {
    ref: 'CounterMetadata',
    description: 'CounterMetadata includes all static non-name non-value counter attributes.',
  },
)

export type CounterMetadata = Static<typeof CounterMetadataSchema>

export const CounterStructuredNameSchema = Type.Object(
  {
    componentStepName: Type.Optional(
      Type.String({ description: 'Name of the optimized step being executed by the workers.' }),
    ),
    executionStepName: Type.Optional(
      Type.String({
        description: 'Name of the stage. An execution step contains multiple component steps.',
      }),
    ),
    inputIndex: Type.Optional(
      Type.Integer({
        description:
          "Index of an input collection that's being read from/written to as a side input. The index identifies a step's side inputs starting by 1 (e.g. the first side input has input_index 1, the third has input_index 3). Side inputs are identified by a pair of (original_step_name, input_index). This field helps uniquely identify them.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Counter name. Not necessarily globally-unique, but unique within the context of the other fields. Required.',
      }),
    ),
    origin: Type.Optional(
      Type.Union([Type.Literal('SYSTEM'), Type.Literal('USER')], {
        description: 'One of the standard Origins defined above.',
      }),
    ),
    originNamespace: Type.Optional(
      Type.String({
        description: "A string containing a more specific namespace of the counter's origin.",
      }),
    ),
    originalRequestingStepName: Type.Optional(
      Type.String({
        description:
          'The step name requesting an operation, such as GBK. I.e. the ParDo causing a read/write from shuffle to occur, or a read from side inputs.',
      }),
    ),
    originalStepName: Type.Optional(
      Type.String({
        description:
          "System generated name of the original step in the user's graph, before optimization.",
      }),
    ),
    portion: Type.Optional(
      Type.Union([Type.Literal('ALL'), Type.Literal('KEY'), Type.Literal('VALUE')], {
        description: 'Portion of this counter, either key or value.',
      }),
    ),
    workerId: Type.Optional(Type.String({ description: 'ID of a particular worker.' })),
  },
  {
    ref: 'CounterStructuredName',
    description:
      'Identifies a counter within a per-job namespace. Counters whose structured names are the same get merged into a single value for the job.',
  },
)

export type CounterStructuredName = Static<typeof CounterStructuredNameSchema>

export const CounterStructuredNameAndMetadataSchema = Type.Object(
  {
    metadata: Type.Optional(CounterMetadataSchema),
    name: Type.Optional(CounterStructuredNameSchema),
  },
  {
    ref: 'CounterStructuredNameAndMetadata',
    description:
      'A single message which encapsulates structured name and metadata for a given counter.',
  },
)

export type CounterStructuredNameAndMetadata = Static<typeof CounterStructuredNameAndMetadataSchema>

export const SplitInt64Schema = Type.Object(
  {
    highBits: Type.Optional(
      Type.Integer({ description: 'The high order bits, including the sign: n >> 32.' }),
    ),
    lowBits: Type.Optional(Type.Integer({ description: 'The low order bits: n & 0xffffffff.' })),
  },
  {
    ref: 'SplitInt64',
    description:
      'A representation of an int64, n, that is immune to precision loss when encoded in JSON.',
  },
)

export type SplitInt64 = Static<typeof SplitInt64Schema>

export const HistogramSchema = Type.Object(
  {
    bucketCounts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Counts of values in each bucket. For efficiency, prefix and trailing buckets with count = 0 are elided. Buckets can store the full range of values of an unsigned long, with ULLONG_MAX falling into the 59th bucket with range [1e19, 2e19).',
      }),
    ),
    firstBucketOffset: Type.Optional(
      Type.Integer({
        description:
          'Starting index of first stored bucket. The non-inclusive upper-bound of the ith bucket is given by: pow(10,(i-first_bucket_offset)/3) * (1,2,5)[(i-first_bucket_offset)%3]',
      }),
    ),
  },
  {
    ref: 'Histogram',
    description:
      'Histogram of value counts for a distribution. Buckets have an inclusive lower bound and exclusive upper bound and use "1,2,5 bucketing": The first bucket range is from [0,1) and all subsequent bucket boundaries are powers of ten multiplied by 1, 2, or 5. Thus, bucket boundaries are 0, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, ... Negative values are not supported.',
  },
)

export type Histogram = Static<typeof HistogramSchema>

export const DistributionUpdateSchema = Type.Object(
  {
    count: Type.Optional(SplitInt64Schema),
    histogram: Type.Optional(HistogramSchema),
    max: Type.Optional(SplitInt64Schema),
    min: Type.Optional(SplitInt64Schema),
    sum: Type.Optional(SplitInt64Schema),
    sumOfSquares: Type.Optional(
      Type.Number({
        description: 'Use a double since the sum of squares is likely to overflow int64.',
      }),
    ),
  },
  { ref: 'DistributionUpdate', description: 'A metric value representing a distribution.' },
)

export type DistributionUpdate = Static<typeof DistributionUpdateSchema>

export const FloatingPointListSchema = Type.Object(
  { elements: Type.Optional(Type.Array(Type.Number(), { description: 'Elements of the list.' })) },
  {
    ref: 'FloatingPointList',
    description: 'A metric value representing a list of floating point numbers.',
  },
)

export type FloatingPointList = Static<typeof FloatingPointListSchema>

export const FloatingPointMeanSchema = Type.Object(
  {
    count: Type.Optional(SplitInt64Schema),
    sum: Type.Optional(Type.Number({ description: 'The sum of all values being aggregated.' })),
  },
  {
    ref: 'FloatingPointMean',
    description: 'A representation of a floating point mean metric contribution.',
  },
)

export type FloatingPointMean = Static<typeof FloatingPointMeanSchema>

export const IntegerGaugeSchema = Type.Object(
  {
    timestamp: Type.Optional(
      Type.String({
        description: 'The time at which this value was measured. Measured as msecs from epoch.',
      }),
    ),
    value: Type.Optional(SplitInt64Schema),
  },
  {
    ref: 'IntegerGauge',
    description: 'A metric value representing temporal values of a variable.',
  },
)

export type IntegerGauge = Static<typeof IntegerGaugeSchema>

export const IntegerListSchema = Type.Object(
  {
    elements: Type.Optional(Type.Array(SplitInt64Schema, { description: 'Elements of the list.' })),
  },
  { ref: 'IntegerList', description: 'A metric value representing a list of integers.' },
)

export type IntegerList = Static<typeof IntegerListSchema>

export const IntegerMeanSchema = Type.Object(
  { count: Type.Optional(SplitInt64Schema), sum: Type.Optional(SplitInt64Schema) },
  { ref: 'IntegerMean', description: 'A representation of an integer mean metric contribution.' },
)

export type IntegerMean = Static<typeof IntegerMeanSchema>

export const NameAndKindSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.Union(
        [
          Type.Literal('INVALID'),
          Type.Literal('SUM'),
          Type.Literal('MAX'),
          Type.Literal('MIN'),
          Type.Literal('MEAN'),
          Type.Literal('OR'),
          Type.Literal('AND'),
          Type.Literal('SET'),
          Type.Literal('DISTRIBUTION'),
          Type.Literal('LATEST_VALUE'),
        ],
        { description: 'Counter aggregation kind.' },
      ),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the counter.' })),
  },
  { ref: 'NameAndKind', description: 'Basic metadata about a counter.' },
)

export type NameAndKind = Static<typeof NameAndKindSchema>

export const StringListSchema = Type.Object(
  { elements: Type.Optional(Type.Array(Type.String(), { description: 'Elements of the list.' })) },
  { ref: 'StringList', description: 'A metric value representing a list of strings.' },
)

export type StringList = Static<typeof StringListSchema>

export const CounterUpdateSchema = Type.Object(
  {
    boolean: Type.Optional(Type.Boolean({ description: 'Boolean value for And, Or.' })),
    cumulative: Type.Optional(
      Type.Boolean({
        description:
          'True if this counter is reported as the total cumulative aggregate value accumulated since the worker started working on this WorkItem. By default this is false, indicating that this counter is reported as a delta.',
      }),
    ),
    distribution: Type.Optional(DistributionUpdateSchema),
    floatingPoint: Type.Optional(
      Type.Number({ description: 'Floating point value for Sum, Max, Min.' }),
    ),
    floatingPointList: Type.Optional(FloatingPointListSchema),
    floatingPointMean: Type.Optional(FloatingPointMeanSchema),
    integer: Type.Optional(SplitInt64Schema),
    integerGauge: Type.Optional(IntegerGaugeSchema),
    integerList: Type.Optional(IntegerListSchema),
    integerMean: Type.Optional(IntegerMeanSchema),
    internal: Type.Optional(
      Type.Any({
        description: 'Value for internally-defined counters used by the Dataflow service.',
      }),
    ),
    nameAndKind: Type.Optional(NameAndKindSchema),
    shortId: Type.Optional(
      Type.String({
        description:
          'The service-generated short identifier for this counter. The short_id -> (name, metadata) mapping is constant for the lifetime of a job.',
      }),
    ),
    stringList: Type.Optional(StringListSchema),
    structuredNameAndMetadata: Type.Optional(CounterStructuredNameAndMetadataSchema),
  },
  { ref: 'CounterUpdate', description: 'An update to a Counter sent from a worker.' },
)

export type CounterUpdate = Static<typeof CounterUpdateSchema>

export const RuntimeEnvironmentSchema = Type.Object(
  {
    additionalExperiments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. Additional experiment flags for the job, specified with the `--experiments` option.',
      }),
    ),
    additionalUserLabels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Additional user labels to be specified for the job. Keys and values should follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) page. An object containing a list of "key": value pairs. Example: { "name": "wrench", "mass": "1kg", "count": "3" }.',
      }),
    ),
    bypassTempDirValidation: Type.Optional(
      Type.Boolean({
        description:
          "Optional. Whether to bypass the safety checks for the job's temporary directory. Use with caution.",
      }),
    ),
    enableStreamingEngine: Type.Optional(
      Type.Boolean({ description: 'Optional. Whether to enable Streaming Engine for the job.' }),
    ),
    ipConfiguration: Type.Optional(
      Type.Union(
        [
          Type.Literal('WORKER_IP_UNSPECIFIED'),
          Type.Literal('WORKER_IP_PUBLIC'),
          Type.Literal('WORKER_IP_PRIVATE'),
        ],
        { description: 'Optional. Configuration for VM IPs.' },
      ),
    ),
    kmsKeyName: Type.Optional(
      Type.String({
        description:
          'Optional. Name for the Cloud KMS key for the job. Key format is: projects//locations//keyRings//cryptoKeys/',
      }),
    ),
    machineType: Type.Optional(
      Type.String({
        description:
          'Optional. The machine type to use for the job. Defaults to the value from the template if not specified.',
      }),
    ),
    maxWorkers: Type.Optional(
      Type.Integer({
        description:
          'Optional. The maximum number of Google Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000. The default value is 1.',
      }),
    ),
    network: Type.Optional(
      Type.String({
        description:
          'Optional. Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
      }),
    ),
    numWorkers: Type.Optional(
      Type.Integer({
        description:
          'Optional. The initial number of Google Compute Engine instances for the job. The default value is 11.',
      }),
    ),
    serviceAccountEmail: Type.Optional(
      Type.String({
        description: 'Optional. The email address of the service account to run the job as.',
      }),
    ),
    subnetwork: Type.Optional(
      Type.String({
        description:
          'Optional. Subnetwork to which VMs will be assigned, if desired. You can specify a subnetwork using either a complete URL or an abbreviated path. Expected to be of the form "https://www.googleapis.com/compute/v1/projects/HOST_PROJECT_ID/regions/REGION/subnetworks/SUBNETWORK" or "regions/REGION/subnetworks/SUBNETWORK". If the subnetwork is located in a Shared VPC network, you must use the complete URL.',
      }),
    ),
    tempLocation: Type.Optional(
      Type.String({
        description:
          'Required. The Cloud Storage path to use for temporary files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
      }),
    ),
    workerRegion: Type.Optional(
      Type.String({
        description:
          'Required. The Compute Engine region (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1". Mutually exclusive with worker_zone. If neither worker_region nor worker_zone is specified, default to the control plane\'s region.',
      }),
    ),
    workerZone: Type.Optional(
      Type.String({
        description:
          'Optional. The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane\'s region is chosen based on available capacity. If both `worker_zone` and `zone` are set, `worker_zone` takes precedence.',
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'Optional. The Compute Engine [availability zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones) for launching worker instances to run your pipeline. In the future, worker_zone will take precedence.',
      }),
    ),
  },
  { ref: 'RuntimeEnvironment', description: 'The environment values to set at runtime.' },
)

export type RuntimeEnvironment = Static<typeof RuntimeEnvironmentSchema>

export const CreateJobFromTemplateRequestSchema = Type.Object(
  {
    environment: Type.Optional(RuntimeEnvironmentSchema),
    gcsPath: Type.Optional(
      Type.String({
        description:
          'Required. A Cloud Storage path to the template from which to create the job. Must be a valid Cloud Storage URL, beginning with `gs://`.',
      }),
    ),
    jobName: Type.Optional(
      Type.String({ description: 'Required. The job name to use for the created job.' }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) to which to direct the request.',
      }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The runtime parameters to pass to the job.',
      }),
    ),
  },
  {
    ref: 'CreateJobFromTemplateRequest',
    description: 'A request to create a Cloud Dataflow job from a template.',
  },
)

export type CreateJobFromTemplateRequest = Static<typeof CreateJobFromTemplateRequestSchema>

export const DataDiskAssignmentSchema = Type.Object(
  {
    dataDisks: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Mounted data disks. The order is important a data disk\'s 0-based index in this list defines which persistent directory the disk is mounted to, for example the list of { "myproject-1014-104817-4c2-harness-0-disk-0" }, { "myproject-1014-104817-4c2-harness-0-disk-1" }.',
      }),
    ),
    vmInstance: Type.Optional(
      Type.String({
        description:
          'VM instance name the data disks mounted to, for example "myproject-1014-104817-4c2-harness-0".',
      }),
    ),
  },
  { ref: 'DataDiskAssignment', description: 'Data disk assignment for a given VM instance.' },
)

export type DataDiskAssignment = Static<typeof DataDiskAssignmentSchema>

export const DatastoreIODetailsSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String({ description: 'Namespace used in the connection.' })),
    projectId: Type.Optional(Type.String({ description: 'ProjectId accessed in the connection.' })),
  },
  { ref: 'DatastoreIODetails', description: 'Metadata for a Datastore connector used by the job.' },
)

export type DatastoreIODetails = Static<typeof DatastoreIODetailsSchema>

export const DebugOptionsSchema = Type.Object(
  {
    enableHotKeyLogging: Type.Optional(
      Type.Boolean({
        description:
          "When true, enables the logging of the literal hot key to the user's Cloud Logging.",
      }),
    ),
  },
  {
    ref: 'DebugOptions',
    description: 'Describes any options that have an effect on the debugging of pipelines.',
  },
)

export type DebugOptions = Static<typeof DebugOptionsSchema>

export const DeleteSnapshotResponseSchema = Type.Object(
  {},
  { ref: 'DeleteSnapshotResponse', description: 'Response from deleting a snapshot.' },
)

export type DeleteSnapshotResponse = Static<typeof DeleteSnapshotResponseSchema>

export const SourceMetadataSchema = Type.Object(
  {
    estimatedSizeBytes: Type.Optional(
      Type.String({
        description:
          'An estimate of the total size (in bytes) of the data that would be read from this source. This estimate is in terms of external storage size, before any decompression or other processing done by the reader.',
      }),
    ),
    infinite: Type.Optional(
      Type.Boolean({
        description:
          'Specifies that the size of this source is known to be infinite (this is a streaming source).',
      }),
    ),
    producesSortedKeys: Type.Optional(
      Type.Boolean({
        description:
          'Whether this source is known to produce key/value pairs with the (encoded) keys in lexicographically sorted order.',
      }),
    ),
  },
  {
    ref: 'SourceMetadata',
    description:
      'Metadata about a Source useful for automatically optimizing and tuning the pipeline, etc.',
  },
)

export type SourceMetadata = Static<typeof SourceMetadataSchema>

export const SourceSchema = Type.Object(
  {
    baseSpecs: Type.Optional(
      Type.Array(
        Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' })),
        {
          description:
            'While splitting, sources may specify the produced bundles as differences against another source, in order to save backend-side memory and allow bigger jobs. For details, see SourceSplitRequest. To support this use case, the full set of parameters of the source is logically obtained by taking the latest explicitly specified value of each parameter in the order: base_specs (later items win), spec (overrides anything in base_specs).',
        },
      ),
    ),
    codec: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'The codec to use to decode data read from the source.',
      }),
    ),
    doesNotNeedSplitting: Type.Optional(
      Type.Boolean({
        description:
          "Setting this value to true hints to the framework that the source doesn't need splitting, and using SourceSplitRequest on it would yield SOURCE_SPLIT_OUTCOME_USE_CURRENT. E.g. a file splitter may set this to true when splitting a single file into a set of byte ranges of appropriate size, and set this to false when splitting a filepattern into individual files. However, for efficiency, a file splitter may decide to produce file subranges directly from the filepattern to avoid a splitting round-trip. See SourceSplitRequest for an overview of the splitting process. This field is meaningful only in the Source objects populated by the user (e.g. when filling in a DerivedSource). Source objects supplied by the framework to the user don't have this field populated.",
      }),
    ),
    metadata: Type.Optional(SourceMetadataSchema),
    spec: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'The source to read from, plus its parameters.',
      }),
    ),
  },
  { ref: 'Source', description: 'A source that records can be read and decoded from.' },
)

export type Source = Static<typeof SourceSchema>

export const DerivedSourceSchema = Type.Object(
  {
    derivationMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('SOURCE_DERIVATION_MODE_UNKNOWN'),
          Type.Literal('SOURCE_DERIVATION_MODE_INDEPENDENT'),
          Type.Literal('SOURCE_DERIVATION_MODE_CHILD_OF_CURRENT'),
          Type.Literal('SOURCE_DERIVATION_MODE_SIBLING_OF_CURRENT'),
        ],
        { description: 'What source to base the produced source on (if any).' },
      ),
    ),
    source: Type.Optional(SourceSchema),
  },
  {
    ref: 'DerivedSource',
    description:
      'Specification of one of the bundles produced as a result of splitting a Source (e.g. when executing a SourceSplitRequest, or when splitting an active task using WorkItemStatus.dynamic_source_split), relative to the source being split.',
  },
)

export type DerivedSource = Static<typeof DerivedSourceSchema>

export const DiskSchema = Type.Object(
  {
    diskType: Type.Optional(
      Type.String({
        description:
          'Disk storage type, as defined by Google Compute Engine. This must be a disk type appropriate to the project and zone in which the workers will run. If unknown or unspecified, the service will attempt to choose a reasonable default. For example, the standard persistent disk type is a resource name typically ending in "pd-standard". If SSD persistent disks are available, the resource name typically ends with "pd-ssd". The actual valid values are defined the Google Compute Engine API, not by the Cloud Dataflow API; consult the Google Compute Engine documentation for more information about determining the set of available disk types for a particular project and zone. Google Compute Engine Disk types are local to a particular project in a particular zone, and so the resource name will typically look something like this: compute.googleapis.com/projects/project-id/zones/zone/diskTypes/pd-standard',
      }),
    ),
    mountPoint: Type.Optional(
      Type.String({ description: 'Directory in a VM where disk is mounted.' }),
    ),
    sizeGb: Type.Optional(
      Type.Integer({
        description:
          'Size of disk in GB. If zero or unspecified, the service will attempt to choose a reasonable default.',
      }),
    ),
  },
  { ref: 'Disk', description: 'Describes the data disk used by a workflow job.' },
)

export type Disk = Static<typeof DiskSchema>

export const DisplayDataSchema = Type.Object(
  {
    boolValue: Type.Optional(
      Type.Boolean({ description: 'Contains value if the data is of a boolean type.' }),
    ),
    durationValue: Type.Optional(
      Type.String({ description: 'Contains value if the data is of duration type.' }),
    ),
    floatValue: Type.Optional(
      Type.Number({ description: 'Contains value if the data is of float type.' }),
    ),
    int64Value: Type.Optional(
      Type.String({ description: 'Contains value if the data is of int64 type.' }),
    ),
    javaClassValue: Type.Optional(
      Type.String({ description: 'Contains value if the data is of java class type.' }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'The key identifying the display data. This is intended to be used as a label for the display data when viewed in a dax monitoring system.',
      }),
    ),
    label: Type.Optional(
      Type.String({ description: 'An optional label to display in a dax UI for the element.' }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'The namespace for the key. This is usually a class name or programming language namespace (i.e. python module) which defines the display data. This allows a dax monitoring system to specially handle the data and perform custom rendering.',
      }),
    ),
    shortStrValue: Type.Optional(
      Type.String({
        description:
          'A possible additional shorter value to display. For example a java_class_name_value of com.mypackage.MyDoFn will be stored with MyDoFn as the short_str_value and com.mypackage.MyDoFn as the java_class_name value. short_str_value can be displayed and java_class_name_value will be displayed as a tooltip.',
      }),
    ),
    strValue: Type.Optional(
      Type.String({ description: 'Contains value if the data is of string type.' }),
    ),
    timestampValue: Type.Optional(
      Type.String({ description: 'Contains value if the data is of timestamp type.' }),
    ),
    url: Type.Optional(Type.String({ description: 'An optional full URL.' })),
  },
  {
    ref: 'DisplayData',
    description: 'Data provided with a pipeline or transform to provide descriptive info.',
  },
)

export type DisplayData = Static<typeof DisplayDataSchema>

export const DynamicSourceSplitSchema = Type.Object(
  { primary: Type.Optional(DerivedSourceSchema), residual: Type.Optional(DerivedSourceSchema) },
  {
    ref: 'DynamicSourceSplit',
    description:
      "When a task splits using WorkItemStatus.dynamic_source_split, this message describes the two parts of the split relative to the description of the current task's input.",
  },
)

export type DynamicSourceSplit = Static<typeof DynamicSourceSplitSchema>

export const PackageSchema = Type.Object(
  {
    location: Type.Optional(
      Type.String({
        description:
          'The resource to read the package from. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket} bucket.storage.googleapis.com/',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the package.' })),
  },
  {
    ref: 'Package',
    description:
      "The packages that must be installed in order for a worker to run the steps of the Cloud Dataflow job that will be assigned to its worker pool. This is the mechanism by which the Cloud Dataflow SDK causes code to be loaded onto the workers. For example, the Cloud Dataflow Java SDK might use this to install jars containing the user's code and all of the various dependencies (libraries, data files, etc.) required in order for that code to run.",
  },
)

export type Package = Static<typeof PackageSchema>

export const SdkHarnessContainerImageSchema = Type.Object(
  {
    capabilities: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of capabilities enumerated in the above Environment proto. See also [beam_runner_api.proto](https://github.com/apache/beam/blob/master/model/pipeline/src/main/proto/org/apache/beam/model/pipeline/v1/beam_runner_api.proto)',
      }),
    ),
    containerImage: Type.Optional(
      Type.String({
        description: 'A docker container image that resides in Google Container Registry.',
      }),
    ),
    environmentId: Type.Optional(
      Type.String({
        description:
          'Environment ID for the Beam runner API proto Environment that corresponds to the current SDK Harness.',
      }),
    ),
    useSingleCorePerContainer: Type.Optional(
      Type.Boolean({
        description:
          'If true, recommends the Dataflow service to use only one core per SDK container instance with this image. If false (or unset) recommends using more than one core per SDK container instance with this image for efficiency. Note that Dataflow service may choose to override this property if needed.',
      }),
    ),
  },
  {
    ref: 'SdkHarnessContainerImage',
    description: 'Defines an SDK harness container for executing Dataflow pipelines.',
  },
)

export type SdkHarnessContainerImage = Static<typeof SdkHarnessContainerImageSchema>

export const WorkerSettingsSchema = Type.Object(
  {
    baseUrl: Type.Optional(
      Type.String({
        description:
          'The base URL for accessing Google Cloud APIs. When workers access Google Cloud APIs, they logically do so via relative URLs. If this field is specified, it supplies the base URL to use for resolving these relative URLs. The normative algorithm used is defined by RFC 1808, "Relative Uniform Resource Locators". If not specified, the default value is "http://www.googleapis.com/"',
      }),
    ),
    reportingEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether to send work progress updates to the service.' }),
    ),
    servicePath: Type.Optional(
      Type.String({
        description:
          'The Cloud Dataflow service path relative to the root URL, for example, "dataflow/v1b3/projects".',
      }),
    ),
    shuffleServicePath: Type.Optional(
      Type.String({
        description:
          'The Shuffle service path relative to the root URL, for example, "shuffle/v1beta1".',
      }),
    ),
    tempStoragePrefix: Type.Optional(
      Type.String({
        description:
          'The prefix of the resources the system should use for temporary storage. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
      }),
    ),
    workerId: Type.Optional(
      Type.String({ description: 'The ID of the worker running this pipeline.' }),
    ),
  },
  { ref: 'WorkerSettings', description: 'Provides data to pass through to the worker harness.' },
)

export type WorkerSettings = Static<typeof WorkerSettingsSchema>

export const TaskRunnerSettingsSchema = Type.Object(
  {
    alsologtostderr: Type.Optional(
      Type.Boolean({ description: 'Whether to also send taskrunner log info to stderr.' }),
    ),
    baseTaskDir: Type.Optional(
      Type.String({ description: 'The location on the worker for task-specific subdirectories.' }),
    ),
    baseUrl: Type.Optional(
      Type.String({
        description:
          'The base URL for the taskrunner to use when accessing Google Cloud APIs. When workers access Google Cloud APIs, they logically do so via relative URLs. If this field is specified, it supplies the base URL to use for resolving these relative URLs. The normative algorithm used is defined by RFC 1808, "Relative Uniform Resource Locators". If not specified, the default value is "http://www.googleapis.com/"',
      }),
    ),
    commandlinesFileName: Type.Optional(
      Type.String({ description: 'The file to store preprocessing commands in.' }),
    ),
    continueOnException: Type.Optional(
      Type.Boolean({ description: 'Whether to continue taskrunner if an exception is hit.' }),
    ),
    dataflowApiVersion: Type.Optional(
      Type.String({ description: 'The API version of endpoint, e.g. "v1b3"' }),
    ),
    harnessCommand: Type.Optional(
      Type.String({ description: 'The command to launch the worker harness.' }),
    ),
    languageHint: Type.Optional(Type.String({ description: 'The suggested backend language.' })),
    logDir: Type.Optional(Type.String({ description: 'The directory on the VM to store logs.' })),
    logToSerialconsole: Type.Optional(
      Type.Boolean({
        description:
          'Whether to send taskrunner log info to Google Compute Engine VM serial console.',
      }),
    ),
    logUploadLocation: Type.Optional(
      Type.String({
        description:
          'Indicates where to put logs. If this is not specified, the logs will not be uploaded. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
      }),
    ),
    oauthScopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The OAuth2 scopes to be requested by the taskrunner in order to access the Cloud Dataflow API.',
      }),
    ),
    parallelWorkerSettings: Type.Optional(WorkerSettingsSchema),
    streamingWorkerMainClass: Type.Optional(
      Type.String({ description: 'The streaming worker main class name.' }),
    ),
    taskGroup: Type.Optional(
      Type.String({
        description:
          'The UNIX group ID on the worker VM to use for tasks launched by taskrunner; e.g. "wheel".',
      }),
    ),
    taskUser: Type.Optional(
      Type.String({
        description:
          'The UNIX user ID on the worker VM to use for tasks launched by taskrunner; e.g. "root".',
      }),
    ),
    tempStoragePrefix: Type.Optional(
      Type.String({
        description:
          'The prefix of the resources the taskrunner should use for temporary storage. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
      }),
    ),
    vmId: Type.Optional(Type.String({ description: 'The ID string of the VM.' })),
    workflowFileName: Type.Optional(
      Type.String({ description: 'The file to store the workflow in.' }),
    ),
  },
  { ref: 'TaskRunnerSettings', description: 'Taskrunner configuration settings.' },
)

export type TaskRunnerSettings = Static<typeof TaskRunnerSettingsSchema>

export const WorkerPoolSchema = Type.Object(
  {
    autoscalingSettings: Type.Optional(AutoscalingSettingsSchema),
    dataDisks: Type.Optional(
      Type.Array(DiskSchema, { description: 'Data disks that are used by a VM in this workflow.' }),
    ),
    defaultPackageSet: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEFAULT_PACKAGE_SET_UNKNOWN'),
          Type.Literal('DEFAULT_PACKAGE_SET_NONE'),
          Type.Literal('DEFAULT_PACKAGE_SET_JAVA'),
          Type.Literal('DEFAULT_PACKAGE_SET_PYTHON'),
        ],
        {
          description:
            'The default package set to install. This allows the service to select a default set of packages which are useful to worker harnesses written in a particular language.',
        },
      ),
    ),
    diskSizeGb: Type.Optional(
      Type.Integer({
        description:
          'Size of root disk for VMs, in GB. If zero or unspecified, the service will attempt to choose a reasonable default.',
      }),
    ),
    diskSourceImage: Type.Optional(
      Type.String({ description: 'Fully qualified source image for disks.' }),
    ),
    diskType: Type.Optional(
      Type.String({
        description:
          'Type of root disk for VMs. If empty or unspecified, the service will attempt to choose a reasonable default.',
      }),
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
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of the worker pool; currently only `harness` and `shuffle` are supported.',
      }),
    ),
    machineType: Type.Optional(
      Type.String({
        description:
          'Machine type (e.g. "n1-standard-1"). If empty or unspecified, the service will attempt to choose a reasonable default.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Metadata to set on the Google Compute Engine VMs.',
      }),
    ),
    network: Type.Optional(
      Type.String({
        description:
          'Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
      }),
    ),
    numThreadsPerWorker: Type.Optional(
      Type.Integer({
        description:
          'The number of threads per worker harness. If empty or unspecified, the service will choose a number of threads (according to the number of cores on the selected machine type for batch, or 1 by convention for streaming).',
      }),
    ),
    numWorkers: Type.Optional(
      Type.Integer({
        description:
          'Number of Google Compute Engine workers in this pool needed to execute the job. If zero or unspecified, the service will attempt to choose a reasonable default.',
      }),
    ),
    onHostMaintenance: Type.Optional(
      Type.String({
        description:
          'The action to take on host maintenance, as defined by the Google Compute Engine API.',
      }),
    ),
    packages: Type.Optional(
      Type.Array(PackageSchema, { description: 'Packages to be installed on workers.' }),
    ),
    poolArgs: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        { description: 'Extra arguments for this worker pool.' },
      ),
    ),
    sdkHarnessContainerImages: Type.Optional(
      Type.Array(SdkHarnessContainerImageSchema, {
        description:
          'Set of SDK harness containers needed to execute this pipeline. This will only be set in the Fn API path. For non-cross-language pipelines this should have only one entry. Cross-language pipelines will have two or more entries.',
      }),
    ),
    subnetwork: Type.Optional(
      Type.String({
        description:
          'Subnetwork to which VMs will be assigned, if desired. Expected to be of the form "regions/REGION/subnetworks/SUBNETWORK".',
      }),
    ),
    taskrunnerSettings: Type.Optional(TaskRunnerSettingsSchema),
    teardownPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('TEARDOWN_POLICY_UNKNOWN'),
          Type.Literal('TEARDOWN_ALWAYS'),
          Type.Literal('TEARDOWN_ON_SUCCESS'),
          Type.Literal('TEARDOWN_NEVER'),
        ],
        {
          description:
            "Sets the policy for determining when to turndown worker pool. Allowed values are: `TEARDOWN_ALWAYS`, `TEARDOWN_ON_SUCCESS`, and `TEARDOWN_NEVER`. `TEARDOWN_ALWAYS` means workers are always torn down regardless of whether the job succeeds. `TEARDOWN_ON_SUCCESS` means workers are torn down if the job succeeds. `TEARDOWN_NEVER` means the workers are never torn down. If the workers are not torn down by the service, they will continue to run and use Google Compute Engine VM resources in the user's project until they are explicitly terminated by the user. Because of this, Google recommends using the `TEARDOWN_ALWAYS` policy except for small, manually supervised test jobs. If unknown or unspecified, the service will attempt to choose a reasonable default.",
        },
      ),
    ),
    workerHarnessContainerImage: Type.Optional(
      Type.String({
        description:
          'Required. Docker container image that executes the Cloud Dataflow worker harness, residing in Google Container Registry. Deprecated for the Fn API path. Use sdk_harness_container_images instead.',
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'Zone to run the worker pools in. If empty or unspecified, the service will attempt to choose a reasonable default.',
      }),
    ),
  },
  {
    ref: 'WorkerPool',
    description:
      'Describes one particular pool of Cloud Dataflow workers to be instantiated by the Cloud Dataflow service in order to perform the computations required by a job. Note that a workflow job may use multiple pools, in order to match the various computational requirements of the various stages of the job.',
  },
)

export type WorkerPool = Static<typeof WorkerPoolSchema>

export const EnvironmentSchema = Type.Object(
  {
    clusterManagerApiService: Type.Optional(
      Type.String({
        description:
          'The type of cluster manager API to use. If unknown or unspecified, the service will attempt to choose a reasonable default. This should be in the form of the API service name, e.g. "compute.googleapis.com".',
      }),
    ),
    dataset: Type.Optional(
      Type.String({
        description:
          'The dataset for the current project where various workflow related tables are stored. The supported resource type is: Google BigQuery: bigquery.googleapis.com/{dataset}',
      }),
    ),
    debugOptions: Type.Optional(DebugOptionsSchema),
    experiments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of experiments to enable. This field should be used for SDK related experiments and not for service related experiments. The proper field for service related experiments is service_options.',
      }),
    ),
    flexResourceSchedulingGoal: Type.Optional(
      Type.Union(
        [
          Type.Literal('FLEXRS_UNSPECIFIED'),
          Type.Literal('FLEXRS_SPEED_OPTIMIZED'),
          Type.Literal('FLEXRS_COST_OPTIMIZED'),
        ],
        { description: 'Which Flexible Resource Scheduling mode to run in.' },
      ),
    ),
    internalExperiments: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        { description: 'Experimental settings.' },
      ),
    ),
    sdkPipelineOptions: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'The Cloud Dataflow SDK pipeline options specified by the user. These options are passed through the service and are used to recreate the SDK pipeline options on the worker in a language agnostic and platform independent way.',
      }),
    ),
    serviceAccountEmail: Type.Optional(
      Type.String({
        description: 'Identity to run virtual machines as. Defaults to the default account.',
      }),
    ),
    serviceKmsKeyName: Type.Optional(
      Type.String({
        description:
          'If set, contains the Cloud KMS key identifier used to encrypt data at rest, AKA a Customer Managed Encryption Key (CMEK). Format: projects/PROJECT_ID/locations/LOCATION/keyRings/KEY_RING/cryptoKeys/KEY',
      }),
    ),
    serviceOptions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of service options to enable. This field should be used for service related experiments only. These experiments, when graduating to GA, should be replaced by dedicated fields or become default (i.e. always on).',
      }),
    ),
    shuffleMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('SHUFFLE_MODE_UNSPECIFIED'),
          Type.Literal('VM_BASED'),
          Type.Literal('SERVICE_BASED'),
        ],
        { description: 'Output only. The shuffle mode used for the job.', readOnly: true },
      ),
    ),
    tempStoragePrefix: Type.Optional(
      Type.String({
        description:
          'The prefix of the resources the system should use for temporary storage. The system will append the suffix "/temp-{JOBNAME} to this resource prefix, where {JOBNAME} is the value of the job_name field. The resulting bucket and object prefix is used as the prefix of the resources used to store temporary data needed during the job execution. NOTE: This will override the value in taskrunner_settings. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
      }),
    ),
    userAgent: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'A description of the process that generated the request.',
      }),
    ),
    version: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'A structure describing which components and their versions of the service are required in order to run the job.',
      }),
    ),
    workerPools: Type.Optional(
      Type.Array(WorkerPoolSchema, {
        description:
          'The worker pools. At least one "harness" worker pool must be specified in order for the job to have workers.',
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
          'The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane\'s region is chosen based on available capacity.',
      }),
    ),
  },
  { ref: 'Environment', description: 'Describes the environment in which a Dataflow Job runs.' },
)

export type Environment = Static<typeof EnvironmentSchema>

export const ExecutionStageStateSchema = Type.Object(
  {
    currentStateTime: Type.Optional(
      Type.String({ description: 'The time at which the stage transitioned to this state.' }),
    ),
    executionStageName: Type.Optional(
      Type.String({ description: 'The name of the execution stage.' }),
    ),
    executionStageState: Type.Optional(
      Type.Union(
        [
          Type.Literal('JOB_STATE_UNKNOWN'),
          Type.Literal('JOB_STATE_STOPPED'),
          Type.Literal('JOB_STATE_RUNNING'),
          Type.Literal('JOB_STATE_DONE'),
          Type.Literal('JOB_STATE_FAILED'),
          Type.Literal('JOB_STATE_CANCELLED'),
          Type.Literal('JOB_STATE_UPDATED'),
          Type.Literal('JOB_STATE_DRAINING'),
          Type.Literal('JOB_STATE_DRAINED'),
          Type.Literal('JOB_STATE_PENDING'),
          Type.Literal('JOB_STATE_CANCELLING'),
          Type.Literal('JOB_STATE_QUEUED'),
          Type.Literal('JOB_STATE_RESOURCE_CLEANING_UP'),
        ],
        { description: 'Executions stage states allow the same set of values as JobState.' },
      ),
    ),
  },
  {
    ref: 'ExecutionStageState',
    description: 'A message describing the state of a particular execution stage.',
  },
)

export type ExecutionStageState = Static<typeof ExecutionStageStateSchema>

export const StageSourceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Dataflow service generated name for this source.' }),
    ),
    originalTransformOrCollection: Type.Optional(
      Type.String({
        description:
          'User name for the original user transform or collection with which this source is most closely associated.',
      }),
    ),
    sizeBytes: Type.Optional(Type.String({ description: 'Size of the source, if measurable.' })),
    userName: Type.Optional(
      Type.String({
        description: 'Human-readable name for this source; may be user or system generated.',
      }),
    ),
  },
  { ref: 'StageSource', description: 'Description of an input or output of an execution stage.' },
)

export type StageSource = Static<typeof StageSourceSchema>

export const ExecutionStageSummarySchema = Type.Object(
  {
    componentSource: Type.Optional(
      Type.Array(ComponentSourceSchema, {
        description: 'Collections produced and consumed by component transforms of this stage.',
      }),
    ),
    componentTransform: Type.Optional(
      Type.Array(ComponentTransformSchema, {
        description: 'Transforms that comprise this execution stage.',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Dataflow service generated id for this stage.' }),
    ),
    inputSource: Type.Optional(
      Type.Array(StageSourceSchema, { description: 'Input sources for this stage.' }),
    ),
    kind: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_KIND'),
          Type.Literal('PAR_DO_KIND'),
          Type.Literal('GROUP_BY_KEY_KIND'),
          Type.Literal('FLATTEN_KIND'),
          Type.Literal('READ_KIND'),
          Type.Literal('WRITE_KIND'),
          Type.Literal('CONSTANT_KIND'),
          Type.Literal('SINGLETON_KIND'),
          Type.Literal('SHUFFLE_KIND'),
        ],
        { description: 'Type of transform this stage is executing.' },
      ),
    ),
    name: Type.Optional(
      Type.String({ description: 'Dataflow service generated name for this stage.' }),
    ),
    outputSource: Type.Optional(
      Type.Array(StageSourceSchema, { description: 'Output sources for this stage.' }),
    ),
    prerequisiteStage: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Other stages that must complete before this stage can run.',
      }),
    ),
  },
  {
    ref: 'ExecutionStageSummary',
    description:
      'Description of the composing transforms, names/ids, and input/outputs of a stage of execution. Some composing transforms and sources may have been generated by the Dataflow service during execution planning.',
  },
)

export type ExecutionStageSummary = Static<typeof ExecutionStageSummarySchema>

export const FailedLocationSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that failed to respond.',
      }),
    ),
  },
  {
    ref: 'FailedLocation',
    description:
      'Indicates which [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) failed to respond to a request for data.',
  },
)

export type FailedLocation = Static<typeof FailedLocationSchema>

export const FileIODetailsSchema = Type.Object(
  {
    filePattern: Type.Optional(
      Type.String({ description: 'File Pattern used to access files by the connector.' }),
    ),
  },
  { ref: 'FileIODetails', description: 'Metadata for a File connector used by the job.' },
)

export type FileIODetails = Static<typeof FileIODetailsSchema>

export const InstructionInputSchema = Type.Object(
  {
    outputNum: Type.Optional(
      Type.Integer({ description: 'The output index (origin zero) within the producer.' }),
    ),
    producerInstructionIndex: Type.Optional(
      Type.Integer({
        description:
          "The index (origin zero) of the parallel instruction that produces the output to be consumed by this input. This index is relative to the list of instructions in this input's instruction's containing MapTask.",
      }),
    ),
  },
  {
    ref: 'InstructionInput',
    description:
      'An input of an instruction, as a reference to an output of a producer instruction.',
  },
)

export type InstructionInput = Static<typeof InstructionInputSchema>

export const FlattenInstructionSchema = Type.Object(
  {
    inputs: Type.Optional(
      Type.Array(InstructionInputSchema, {
        description: 'Describes the inputs to the flatten instruction.',
      }),
    ),
  },
  {
    ref: 'FlattenInstruction',
    description: 'An instruction that copies its inputs (zero or more) to its (single) output.',
  },
)

export type FlattenInstruction = Static<typeof FlattenInstructionSchema>

export const GetDebugConfigRequestSchema = Type.Object(
  {
    componentId: Type.Optional(
      Type.String({
        description: 'The internal component id for which debug configuration is requested.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job specified by job_id.',
      }),
    ),
    workerId: Type.Optional(Type.String({ description: 'The worker id, i.e., VM hostname.' })),
  },
  {
    ref: 'GetDebugConfigRequest',
    description: 'Request to get updated debug configuration for component.',
  },
)

export type GetDebugConfigRequest = Static<typeof GetDebugConfigRequestSchema>

export const GetDebugConfigResponseSchema = Type.Object(
  {
    config: Type.Optional(
      Type.String({ description: 'The encoded debug configuration for the requested component.' }),
    ),
  },
  { ref: 'GetDebugConfigResponse', description: 'Response to a get debug configuration request.' },
)

export type GetDebugConfigResponse = Static<typeof GetDebugConfigResponseSchema>

export const RuntimeMetadataSchema = Type.Object(
  {
    parameters: Type.Optional(
      Type.Array(ParameterMetadataSchema, { description: 'The parameters for the template.' }),
    ),
    sdkInfo: Type.Optional(SDKInfoSchema),
  },
  { ref: 'RuntimeMetadata', description: 'RuntimeMetadata describing a runtime environment.' },
)

export type RuntimeMetadata = Static<typeof RuntimeMetadataSchema>

export const StatusSchema = Type.Object(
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
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const GetTemplateResponseSchema = Type.Object(
  {
    metadata: Type.Optional(TemplateMetadataSchema),
    runtimeMetadata: Type.Optional(RuntimeMetadataSchema),
    status: Type.Optional(StatusSchema),
    templateType: Type.Optional(
      Type.Union([Type.Literal('UNKNOWN'), Type.Literal('LEGACY'), Type.Literal('FLEX')], {
        description: 'Template Type.',
      }),
    ),
  },
  { ref: 'GetTemplateResponse', description: 'The response to a GetTemplate request.' },
)

export type GetTemplateResponse = Static<typeof GetTemplateResponseSchema>

export const HotKeyInfoSchema = Type.Object(
  {
    hotKeyAge: Type.Optional(
      Type.String({
        description: 'The age of the hot key measured from when it was first detected.',
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'A detected hot key that is causing limited parallelism. This field will be populated only if the following flag is set to true: "--enable_hot_key_logging".',
      }),
    ),
    keyTruncated: Type.Optional(
      Type.Boolean({
        description:
          'If true, then the above key is truncated and cannot be deserialized. This occurs if the key above is populated and the key size is >5MB.',
      }),
    ),
  },
  { ref: 'HotKeyInfo', description: 'Information about a hot key.' },
)

export type HotKeyInfo = Static<typeof HotKeyInfoSchema>

export const HotKeyDebuggingInfoSchema = Type.Object(
  {
    detectedHotKeys: Type.Optional(
      Type.Record(Type.String(), HotKeyInfoSchema, {
        description: 'Debugging information for each detected hot key. Keyed by a hash of the key.',
      }),
    ),
  },
  {
    ref: 'HotKeyDebuggingInfo',
    description: 'Information useful for debugging a hot key detection.',
  },
)

export type HotKeyDebuggingInfo = Static<typeof HotKeyDebuggingInfoSchema>

export const HotKeyDetectionSchema = Type.Object(
  {
    hotKeyAge: Type.Optional(
      Type.String({
        description: 'The age of the hot key measured from when it was first detected.',
      }),
    ),
    systemName: Type.Optional(
      Type.String({
        description:
          'System-defined name of the step containing this hot key. Unique across the workflow.',
      }),
    ),
    userStepName: Type.Optional(
      Type.String({ description: 'User-provided name of the step that contains this hot key.' }),
    ),
  },
  {
    ref: 'HotKeyDetection',
    description: 'Proto describing a hot key detected on a given WorkItem.',
  },
)

export type HotKeyDetection = Static<typeof HotKeyDetectionSchema>

export const InstructionOutputSchema = Type.Object(
  {
    codec: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'The codec to use to encode data being written via this output.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The user-provided name of this output.' })),
    onlyCountKeyBytes: Type.Optional(
      Type.Boolean({
        description:
          'For system-generated byte and mean byte metrics, certain instructions should only report the key size.',
      }),
    ),
    onlyCountValueBytes: Type.Optional(
      Type.Boolean({
        description:
          'For system-generated byte and mean byte metrics, certain instructions should only report the value size.',
      }),
    ),
    originalName: Type.Optional(
      Type.String({
        description:
          'System-defined name for this output in the original workflow graph. Outputs that do not contribute to an original instruction do not set this.',
      }),
    ),
    systemName: Type.Optional(
      Type.String({
        description: 'System-defined name of this output. Unique across the workflow.',
      }),
    ),
  },
  { ref: 'InstructionOutput', description: 'An output of an instruction.' },
)

export type InstructionOutput = Static<typeof InstructionOutputSchema>

export const JobExecutionStageInfoSchema = Type.Object(
  {
    stepName: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The steps associated with the execution stage. Note that stages may have several steps, and that a given step might be run by more than one stage.',
      }),
    ),
  },
  {
    ref: 'JobExecutionStageInfo',
    description:
      'Contains information about how a particular google.dataflow.v1beta3.Step will be executed.',
  },
)

export type JobExecutionStageInfo = Static<typeof JobExecutionStageInfoSchema>

export const JobExecutionInfoSchema = Type.Object(
  {
    stages: Type.Optional(
      Type.Record(Type.String(), JobExecutionStageInfoSchema, {
        description: 'A mapping from each stage to the information about that stage.',
      }),
    ),
  },
  {
    ref: 'JobExecutionInfo',
    description:
      "Additional information about how a Cloud Dataflow job will be executed that isn't contained in the submitted job.",
  },
)

export type JobExecutionInfo = Static<typeof JobExecutionInfoSchema>

export const PubSubIODetailsSchema = Type.Object(
  {
    subscription: Type.Optional(
      Type.String({ description: 'Subscription used in the connection.' }),
    ),
    topic: Type.Optional(Type.String({ description: 'Topic accessed in the connection.' })),
  },
  { ref: 'PubSubIODetails', description: 'Metadata for a Pub/Sub connector used by the job.' },
)

export type PubSubIODetails = Static<typeof PubSubIODetailsSchema>

export const SdkVersionSchema = Type.Object(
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
  { ref: 'SdkVersion', description: 'The version of the SDK used to run the job.' },
)

export type SdkVersion = Static<typeof SdkVersionSchema>

export const SpannerIODetailsSchema = Type.Object(
  {
    databaseId: Type.Optional(
      Type.String({ description: 'DatabaseId accessed in the connection.' }),
    ),
    instanceId: Type.Optional(
      Type.String({ description: 'InstanceId accessed in the connection.' }),
    ),
    projectId: Type.Optional(Type.String({ description: 'ProjectId accessed in the connection.' })),
  },
  { ref: 'SpannerIODetails', description: 'Metadata for a Spanner connector used by the job.' },
)

export type SpannerIODetails = Static<typeof SpannerIODetailsSchema>

export const JobMetadataSchema = Type.Object(
  {
    bigTableDetails: Type.Optional(
      Type.Array(BigTableIODetailsSchema, {
        description: 'Identification of a Cloud Bigtable source used in the Dataflow job.',
      }),
    ),
    bigqueryDetails: Type.Optional(
      Type.Array(BigQueryIODetailsSchema, {
        description: 'Identification of a BigQuery source used in the Dataflow job.',
      }),
    ),
    datastoreDetails: Type.Optional(
      Type.Array(DatastoreIODetailsSchema, {
        description: 'Identification of a Datastore source used in the Dataflow job.',
      }),
    ),
    fileDetails: Type.Optional(
      Type.Array(FileIODetailsSchema, {
        description: 'Identification of a File source used in the Dataflow job.',
      }),
    ),
    pubsubDetails: Type.Optional(
      Type.Array(PubSubIODetailsSchema, {
        description: 'Identification of a Pub/Sub source used in the Dataflow job.',
      }),
    ),
    sdkVersion: Type.Optional(SdkVersionSchema),
    spannerDetails: Type.Optional(
      Type.Array(SpannerIODetailsSchema, {
        description: 'Identification of a Spanner source used in the Dataflow job.',
      }),
    ),
    userDisplayProperties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'List of display properties to help UI filter jobs.',
      }),
    ),
  },
  {
    ref: 'JobMetadata',
    description:
      'Metadata available primarily for filtering jobs. Will be included in the ListJob response and Job SUMMARY view.',
  },
)

export type JobMetadata = Static<typeof JobMetadataSchema>

export const TransformSummarySchema = Type.Object(
  {
    displayData: Type.Optional(
      Type.Array(DisplayDataSchema, { description: 'Transform-specific display data.' }),
    ),
    id: Type.Optional(Type.String({ description: 'SDK generated id of this transform instance.' })),
    inputCollectionName: Type.Optional(
      Type.Array(Type.String(), {
        description: 'User names for all collection inputs to this transform.',
      }),
    ),
    kind: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_KIND'),
          Type.Literal('PAR_DO_KIND'),
          Type.Literal('GROUP_BY_KEY_KIND'),
          Type.Literal('FLATTEN_KIND'),
          Type.Literal('READ_KIND'),
          Type.Literal('WRITE_KIND'),
          Type.Literal('CONSTANT_KIND'),
          Type.Literal('SINGLETON_KIND'),
          Type.Literal('SHUFFLE_KIND'),
        ],
        { description: 'Type of transform.' },
      ),
    ),
    name: Type.Optional(
      Type.String({ description: 'User provided name for this transform instance.' }),
    ),
    outputCollectionName: Type.Optional(
      Type.Array(Type.String(), {
        description: 'User names for all collection outputs to this transform.',
      }),
    ),
  },
  {
    ref: 'TransformSummary',
    description: 'Description of the type, names/ids, and input/outputs for a transform.',
  },
)

export type TransformSummary = Static<typeof TransformSummarySchema>

export const PipelineDescriptionSchema = Type.Object(
  {
    displayData: Type.Optional(
      Type.Array(DisplayDataSchema, { description: 'Pipeline level display data.' }),
    ),
    executionPipelineStage: Type.Optional(
      Type.Array(ExecutionStageSummarySchema, {
        description: 'Description of each stage of execution of the pipeline.',
      }),
    ),
    originalPipelineTransform: Type.Optional(
      Type.Array(TransformSummarySchema, {
        description: 'Description of each transform in the pipeline and collections between them.',
      }),
    ),
    stepNamesHash: Type.Optional(
      Type.String({
        description: 'A hash value of the submitted pipeline portable graph step names if exists.',
      }),
    ),
  },
  {
    ref: 'PipelineDescription',
    description:
      'A descriptive representation of submitted pipeline as well as the executed form. This data is provided by the Dataflow service for ease of visualizing the pipeline and interpreting Dataflow provided metrics.',
  },
)

export type PipelineDescription = Static<typeof PipelineDescriptionSchema>

export const StepSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({ description: 'The kind of step in the Cloud Dataflow job.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name that identifies the step. This must be unique for each step with respect to all other steps in the Cloud Dataflow job.',
      }),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Named properties associated with the step. Each kind of predefined step has its own required set of properties. Must be provided on Create. Only retrieved with JOB_VIEW_ALL.',
      }),
    ),
  },
  {
    ref: 'Step',
    description:
      "Defines a particular step within a Cloud Dataflow job. A job consists of multiple steps, each of which performs some specific operation as part of the overall job. Data is typically passed from one step to another as part of the job. **Note:** The properties of this object are not stable and might change. Here's an example of a sequence of steps which together implement a Map-Reduce job: * Read a collection of data from some source, parsing the collection's elements. * Validate the elements. * Apply a user-defined function to map each element to some value and extract an element-specific key value. * Group elements with the same key into a single element with that key, transforming a multiply-keyed collection into a uniquely-keyed collection. * Write the elements out to some data sink. Note that the Cloud Dataflow service may be used to run many different types of jobs, not just Map-Reduce.",
  },
)

export type Step = Static<typeof StepSchema>

export const JobSchema = Type.Object(
  {
    clientRequestId: Type.Optional(
      Type.String({
        description:
          "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
      }),
    ),
    createdFromSnapshotId: Type.Optional(
      Type.String({
        description:
          "If this is specified, the job's initial state is populated from the given snapshot.",
      }),
    ),
    currentState: Type.Optional(
      Type.Union(
        [
          Type.Literal('JOB_STATE_UNKNOWN'),
          Type.Literal('JOB_STATE_STOPPED'),
          Type.Literal('JOB_STATE_RUNNING'),
          Type.Literal('JOB_STATE_DONE'),
          Type.Literal('JOB_STATE_FAILED'),
          Type.Literal('JOB_STATE_CANCELLED'),
          Type.Literal('JOB_STATE_UPDATED'),
          Type.Literal('JOB_STATE_DRAINING'),
          Type.Literal('JOB_STATE_DRAINED'),
          Type.Literal('JOB_STATE_PENDING'),
          Type.Literal('JOB_STATE_CANCELLING'),
          Type.Literal('JOB_STATE_QUEUED'),
          Type.Literal('JOB_STATE_RESOURCE_CLEANING_UP'),
        ],
        {
          description:
            'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
        },
      ),
    ),
    currentStateTime: Type.Optional(
      Type.String({ description: 'The timestamp associated with the current state.' }),
    ),
    environment: Type.Optional(EnvironmentSchema),
    executionInfo: Type.Optional(JobExecutionInfoSchema),
    id: Type.Optional(
      Type.String({
        description:
          'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
      }),
    ),
    jobMetadata: Type.Optional(JobMetadataSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains this job.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
      }),
    ),
    pipelineDescription: Type.Optional(PipelineDescriptionSchema),
    projectId: Type.Optional(
      Type.String({ description: 'The ID of the Cloud Platform project that the job belongs to.' }),
    ),
    replaceJobId: Type.Optional(
      Type.String({
        description:
          'If this job is an update of an existing job, this field is the job ID of the job it replaced. When sending a `CreateJobRequest`, you can update a job by specifying it here. The job named here is stopped, and its intermediate state is transferred to this job.',
      }),
    ),
    replacedByJobId: Type.Optional(
      Type.String({
        description:
          'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
      }),
    ),
    requestedState: Type.Optional(
      Type.Union(
        [
          Type.Literal('JOB_STATE_UNKNOWN'),
          Type.Literal('JOB_STATE_STOPPED'),
          Type.Literal('JOB_STATE_RUNNING'),
          Type.Literal('JOB_STATE_DONE'),
          Type.Literal('JOB_STATE_FAILED'),
          Type.Literal('JOB_STATE_CANCELLED'),
          Type.Literal('JOB_STATE_UPDATED'),
          Type.Literal('JOB_STATE_DRAINING'),
          Type.Literal('JOB_STATE_DRAINED'),
          Type.Literal('JOB_STATE_PENDING'),
          Type.Literal('JOB_STATE_CANCELLING'),
          Type.Literal('JOB_STATE_QUEUED'),
          Type.Literal('JOB_STATE_RESOURCE_CLEANING_UP'),
        ],
        {
          description:
            "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
        },
      ),
    ),
    satisfiesPzs: Type.Optional(
      Type.Boolean({
        description:
          'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
      }),
    ),
    stageStates: Type.Optional(
      Type.Array(ExecutionStageStateSchema, {
        description:
          'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
      }),
    ),
    steps: Type.Optional(
      Type.Array(StepSchema, {
        description:
          'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
      }),
    ),
    stepsLocation: Type.Optional(
      Type.String({ description: 'The Cloud Storage location where the steps are stored.' }),
    ),
    tempFiles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
      }),
    ),
    transformNameMapping: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('JOB_TYPE_UNKNOWN'),
          Type.Literal('JOB_TYPE_BATCH'),
          Type.Literal('JOB_TYPE_STREAMING'),
        ],
        { description: 'The type of Cloud Dataflow job.' },
      ),
    ),
  },
  {
    ref: 'Job',
    description:
      'Defines a job to be run by the Cloud Dataflow service. Do not enter confidential information when you supply string values using the API.',
  },
)

export type Job = Static<typeof JobSchema>

export const MetricStructuredNameSchema = Type.Object(
  {
    context: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Zero or more labeled fields which identify the part of the job this metric is associated with, such as the name of a step or collection. For example, built-in counters associated with steps will have context['step'] = . Counters associated with PCollections in the SDK will have context['pcollection'] = .",
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Worker-defined metric name.' })),
    origin: Type.Optional(
      Type.String({
        description:
          'Origin (namespace) of metric name. May be blank for user-define metrics; will be "dataflow" for metrics defined by the Dataflow service or SDK.',
      }),
    ),
  },
  {
    ref: 'MetricStructuredName',
    description: 'Identifies a metric, by describing the source which generated the metric.',
  },
)

export type MetricStructuredName = Static<typeof MetricStructuredNameSchema>

export const MetricUpdateSchema = Type.Object(
  {
    cumulative: Type.Optional(
      Type.Boolean({
        description:
          'True if this metric is reported as the total cumulative aggregate value accumulated since the worker started working on this WorkItem. By default this is false, indicating that this metric is reported as a delta that is not associated with any WorkItem.',
      }),
    ),
    distribution: Type.Optional(
      Type.Any({
        description: 'A struct value describing properties of a distribution of numeric values.',
      }),
    ),
    gauge: Type.Optional(
      Type.Any({
        description:
          'A struct value describing properties of a Gauge. Metrics of gauge type show the value of a metric across time, and is aggregated based on the newest value.',
      }),
    ),
    internal: Type.Optional(
      Type.Any({
        description: 'Worker-computed aggregate value for internal use by the Dataflow service.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Metric aggregation kind. The possible metric aggregation kinds are "Sum", "Max", "Min", "Mean", "Set", "And", "Or", and "Distribution". The specified aggregation kind is case-insensitive. If omitted, this is not an aggregated value but instead a single metric sample value.',
      }),
    ),
    meanCount: Type.Optional(
      Type.Any({
        description:
          'Worker-computed aggregate value for the "Mean" aggregation kind. This holds the count of the aggregated values and is used in combination with mean_sum above to obtain the actual mean aggregate value. The only possible value type is Long.',
      }),
    ),
    meanSum: Type.Optional(
      Type.Any({
        description:
          'Worker-computed aggregate value for the "Mean" aggregation kind. This holds the sum of the aggregated values and is used in combination with mean_count below to obtain the actual mean aggregate value. The only possible value types are Long and Double.',
      }),
    ),
    name: Type.Optional(MetricStructuredNameSchema),
    scalar: Type.Optional(
      Type.Any({
        description:
          'Worker-computed aggregate value for aggregation kinds "Sum", "Max", "Min", "And", and "Or". The possible value types are Long, Double, and Boolean.',
      }),
    ),
    set: Type.Optional(
      Type.Any({
        description:
          'Worker-computed aggregate value for the "Set" aggregation kind. The only possible value type is a list of Values whose type can be Long, Double, or String, according to the metric\'s type. All Values in the list must be of the same type.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Timestamp associated with the metric value. Optional when workers are reporting work progress; it will be filled in responses from the metrics API.',
      }),
    ),
  },
  { ref: 'MetricUpdate', description: 'Describes the state of a metric.' },
)

export type MetricUpdate = Static<typeof MetricUpdateSchema>

export const PointSchema = Type.Object(
  {
    time: Type.Optional(Type.String({ description: 'The timestamp of the point.' })),
    value: Type.Optional(Type.Number({ description: 'The value of the point.' })),
  },
  { ref: 'Point', description: 'A point in the timeseries.' },
)

export type Point = Static<typeof PointSchema>

export const ProgressTimeseriesSchema = Type.Object(
  {
    currentProgress: Type.Optional(
      Type.Number({ description: 'The current progress of the component, in the range [0,1].' }),
    ),
    dataPoints: Type.Optional(
      Type.Array(PointSchema, {
        description: 'History of progress for the component. Points are sorted by time.',
      }),
    ),
  },
  {
    ref: 'ProgressTimeseries',
    description: 'Information about the progress of some component of job execution.',
  },
)

export type ProgressTimeseries = Static<typeof ProgressTimeseriesSchema>

export const StragglerDebuggingInfoSchema = Type.Object(
  { hotKey: Type.Optional(HotKeyDebuggingInfoSchema) },
  {
    ref: 'StragglerDebuggingInfo',
    description:
      'Information useful for debugging a straggler. Each type will provide specialized debugging information relevant for a particular cause. The StragglerDebuggingInfo will be 1:1 mapping to the StragglerCause enum.',
  },
)

export type StragglerDebuggingInfo = Static<typeof StragglerDebuggingInfoSchema>

export const StragglerInfoSchema = Type.Object(
  {
    causes: Type.Optional(
      Type.Record(Type.String(), StragglerDebuggingInfoSchema, {
        description:
          'The straggler causes, keyed by the string representation of the StragglerCause enum and contains specialized debugging information for each straggler cause.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'The time when the work item attempt became a straggler.' }),
    ),
  },
  {
    ref: 'StragglerInfo',
    description: 'Information useful for straggler identification and debugging.',
  },
)

export type StragglerInfo = Static<typeof StragglerInfoSchema>

export const StreamingStragglerInfoSchema = Type.Object(
  {
    dataWatermarkLag: Type.Optional(
      Type.String({
        description: 'The event-time watermark lag at the time of the straggler detection.',
      }),
    ),
    endTime: Type.Optional(Type.String({ description: 'End time of this straggler.' })),
    startTime: Type.Optional(Type.String({ description: 'Start time of this straggler.' })),
    systemWatermarkLag: Type.Optional(
      Type.String({
        description: 'The system watermark lag at the time of the straggler detection.',
      }),
    ),
    workerName: Type.Optional(
      Type.String({ description: 'Name of the worker where the straggler was detected.' }),
    ),
  },
  {
    ref: 'StreamingStragglerInfo',
    description: 'Information useful for streaming straggler identification and debugging.',
  },
)

export type StreamingStragglerInfo = Static<typeof StreamingStragglerInfoSchema>

export const StragglerSchema = Type.Object(
  {
    batchStraggler: Type.Optional(StragglerInfoSchema),
    streamingStraggler: Type.Optional(StreamingStragglerInfoSchema),
  },
  { ref: 'Straggler', description: 'Information for a straggler.' },
)

export type Straggler = Static<typeof StragglerSchema>

export const StragglerSummarySchema = Type.Object(
  {
    recentStragglers: Type.Optional(
      Type.Array(StragglerSchema, { description: 'The most recent stragglers.' }),
    ),
    stragglerCauseCount: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Aggregated counts of straggler causes, keyed by the string representation of the StragglerCause enum.',
      }),
    ),
    totalStragglerCount: Type.Optional(
      Type.String({ description: 'The total count of stragglers.' }),
    ),
  },
  { ref: 'StragglerSummary', description: 'Summarized straggler identification details.' },
)

export type StragglerSummary = Static<typeof StragglerSummarySchema>

export const StageSummarySchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'End time of this stage. If the work item is completed, this is the actual end time of the stage. Otherwise, it is the predicted end time.',
      }),
    ),
    metrics: Type.Optional(
      Type.Array(MetricUpdateSchema, { description: 'Metrics for this stage.' }),
    ),
    progress: Type.Optional(ProgressTimeseriesSchema),
    stageId: Type.Optional(Type.String({ description: 'ID of this stage' })),
    startTime: Type.Optional(Type.String({ description: 'Start time of this stage.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXECUTION_STATE_UNKNOWN'),
          Type.Literal('EXECUTION_STATE_NOT_STARTED'),
          Type.Literal('EXECUTION_STATE_RUNNING'),
          Type.Literal('EXECUTION_STATE_SUCCEEDED'),
          Type.Literal('EXECUTION_STATE_FAILED'),
          Type.Literal('EXECUTION_STATE_CANCELLED'),
        ],
        { description: 'State of this stage.' },
      ),
    ),
    stragglerSummary: Type.Optional(StragglerSummarySchema),
  },
  { ref: 'StageSummary', description: 'Information about a particular execution stage of a job.' },
)

export type StageSummary = Static<typeof StageSummarySchema>

export const JobExecutionDetailsSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If present, this response does not contain all requested tasks. To obtain the next page of results, repeat the request with page_token set to this value.',
      }),
    ),
    stages: Type.Optional(
      Type.Array(StageSummarySchema, { description: 'The stages of the job execution.' }),
    ),
  },
  { ref: 'JobExecutionDetails', description: 'Information about the execution of a job.' },
)

export type JobExecutionDetails = Static<typeof JobExecutionDetailsSchema>

export const JobMessageSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Deprecated.' })),
    messageImportance: Type.Optional(
      Type.Union(
        [
          Type.Literal('JOB_MESSAGE_IMPORTANCE_UNKNOWN'),
          Type.Literal('JOB_MESSAGE_DEBUG'),
          Type.Literal('JOB_MESSAGE_DETAILED'),
          Type.Literal('JOB_MESSAGE_BASIC'),
          Type.Literal('JOB_MESSAGE_WARNING'),
          Type.Literal('JOB_MESSAGE_ERROR'),
        ],
        { description: 'Importance level of the message.' },
      ),
    ),
    messageText: Type.Optional(Type.String({ description: 'The text of the message.' })),
    time: Type.Optional(Type.String({ description: 'The timestamp of the message.' })),
  },
  { ref: 'JobMessage', description: 'A particular message pertaining to a Dataflow job.' },
)

export type JobMessage = Static<typeof JobMessageSchema>

export const JobMetricsSchema = Type.Object(
  {
    metricTime: Type.Optional(
      Type.String({ description: 'Timestamp as of which metric values are current.' }),
    ),
    metrics: Type.Optional(
      Type.Array(MetricUpdateSchema, { description: 'All metrics for this job.' }),
    ),
  },
  {
    ref: 'JobMetrics',
    description:
      'JobMetrics contains a collection of metrics describing the detailed progress of a Dataflow job. Metrics correspond to user-defined and system-defined metrics in the job. For more information, see [Dataflow job metrics] (https://cloud.google.com/dataflow/docs/guides/using-monitoring-intf). This resource captures only the most recent values of each metric; time-series data can be queried for them (under the same metric names) from Cloud Monitoring.',
  },
)

export type JobMetrics = Static<typeof JobMetricsSchema>

export const KeyRangeDataDiskAssignmentSchema = Type.Object(
  {
    dataDisk: Type.Optional(
      Type.String({
        description:
          'The name of the data disk where data for this range is stored. This name is local to the Google Cloud Platform project and uniquely identifies the disk within that project, for example "myproject-1014-104817-4c2-harness-0-disk-1".',
      }),
    ),
    end: Type.Optional(Type.String({ description: 'The end (exclusive) of the key range.' })),
    start: Type.Optional(Type.String({ description: 'The start (inclusive) of the key range.' })),
  },
  {
    ref: 'KeyRangeDataDiskAssignment',
    description:
      'Data disk assignment information for a specific key-range of a sharded computation. Currently we only support UTF-8 character splits to simplify encoding into JSON.',
  },
)

export type KeyRangeDataDiskAssignment = Static<typeof KeyRangeDataDiskAssignmentSchema>

export const LaunchFlexTemplateParameterSchema = Type.Object(
  {
    containerSpec: Type.Optional(ContainerSpecSchema),
    containerSpecGcsPath: Type.Optional(
      Type.String({
        description: 'Cloud Storage path to a file with json serialized ContainerSpec as content.',
      }),
    ),
    environment: Type.Optional(FlexTemplateRuntimeEnvironmentSchema),
    jobName: Type.Optional(
      Type.String({
        description:
          'Required. The job name to use for the created job. For update job request, job name should be same as the existing running job.',
      }),
    ),
    launchOptions: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Launch options for this flex template job. This is a common set of options across languages and templates. This should not be used to pass job parameters.',
      }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The parameters for FlexTemplate. Ex. {"num_workers":"5"}',
      }),
    ),
    transformNameMappings: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Use this to pass transform_name_mappings for streaming update jobs. Ex:{"oldTransformName":"newTransformName",...}\'',
      }),
    ),
    update: Type.Optional(
      Type.Boolean({
        description:
          'Set this to true if you are sending a request to update a running streaming job. When set, the job name should be the same as the running job.',
      }),
    ),
  },
  { ref: 'LaunchFlexTemplateParameter', description: 'Launch FlexTemplate Parameter.' },
)

export type LaunchFlexTemplateParameter = Static<typeof LaunchFlexTemplateParameterSchema>

export const LaunchFlexTemplateRequestSchema = Type.Object(
  {
    launchParameter: Type.Optional(LaunchFlexTemplateParameterSchema),
    validateOnly: Type.Optional(
      Type.Boolean({
        description:
          'If true, the request is validated but not actually executed. Defaults to false.',
      }),
    ),
  },
  {
    ref: 'LaunchFlexTemplateRequest',
    description: 'A request to launch a Cloud Dataflow job from a FlexTemplate.',
  },
)

export type LaunchFlexTemplateRequest = Static<typeof LaunchFlexTemplateRequestSchema>

export const LaunchFlexTemplateResponseSchema = Type.Object(
  { job: Type.Optional(JobSchema) },
  {
    ref: 'LaunchFlexTemplateResponse',
    description: 'Response to the request to launch a job from Flex Template.',
  },
)

export type LaunchFlexTemplateResponse = Static<typeof LaunchFlexTemplateResponseSchema>

export const LaunchTemplateParametersSchema = Type.Object(
  {
    environment: Type.Optional(RuntimeEnvironmentSchema),
    jobName: Type.Optional(
      Type.String({
        description:
          'Required. The job name to use for the created job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
      }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The runtime parameters to pass to the job.',
      }),
    ),
    transformNameMapping: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Only applicable when updating a pipeline. Map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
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
    ref: 'LaunchTemplateParameters',
    description:
      'Parameters to provide to the template being launched. Note that the [metadata in the pipeline code] (https://cloud.google.com/dataflow/docs/guides/templates/creating-templates#metadata) determines which runtime parameters are valid.',
  },
)

export type LaunchTemplateParameters = Static<typeof LaunchTemplateParametersSchema>

export const LaunchTemplateResponseSchema = Type.Object(
  { job: Type.Optional(JobSchema) },
  { ref: 'LaunchTemplateResponse', description: 'Response to the request to launch a template.' },
)

export type LaunchTemplateResponse = Static<typeof LaunchTemplateResponseSchema>

export const LeaseWorkItemRequestSchema = Type.Object(
  {
    currentWorkerTime: Type.Optional(
      Type.String({ description: 'The current timestamp at the worker.' }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          "The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the WorkItem's job.",
      }),
    ),
    requestedLeaseDuration: Type.Optional(
      Type.String({ description: 'The initial lease period.' }),
    ),
    unifiedWorkerRequest: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        { description: 'Untranslated bag-of-bytes WorkRequest from UnifiedWorker.' },
      ),
    ),
    workItemTypes: Type.Optional(
      Type.Array(Type.String(), { description: 'Filter for WorkItem type.' }),
    ),
    workerCapabilities: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Worker capabilities. WorkItems might be limited to workers with specific capabilities.',
      }),
    ),
    workerId: Type.Optional(
      Type.String({
        description:
          'Identifies the worker leasing work -- typically the ID of the virtual machine running the worker.',
      }),
    ),
  },
  { ref: 'LeaseWorkItemRequest', description: 'Request to lease WorkItems.' },
)

export type LeaseWorkItemRequest = Static<typeof LeaseWorkItemRequestSchema>

export const MultiOutputInfoSchema = Type.Object(
  {
    tag: Type.Optional(
      Type.String({
        description:
          'The id of the tag the user code will emit to this output by; this should correspond to the tag of some SideInputInfo.',
      }),
    ),
  },
  { ref: 'MultiOutputInfo', description: 'Information about an output of a multi-output DoFn.' },
)

export type MultiOutputInfo = Static<typeof MultiOutputInfoSchema>

export const SideInputInfoSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'How to interpret the source element(s) as a side input value.',
      }),
    ),
    sources: Type.Optional(
      Type.Array(SourceSchema, {
        description:
          'The source(s) to read element(s) from to get the value of this side input. If more than one source, then the elements are taken from the sources, in the specified order if order matters. At least one source is required.',
      }),
    ),
    tag: Type.Optional(
      Type.String({
        description:
          'The id of the tag the user code will access this side input by; this should correspond to the tag of some MultiOutputInfo.',
      }),
    ),
  },
  {
    ref: 'SideInputInfo',
    description: 'Information about a side input of a DoFn or an input of a SeqDoFn.',
  },
)

export type SideInputInfo = Static<typeof SideInputInfoSchema>

export const ParDoInstructionSchema = Type.Object(
  {
    input: Type.Optional(InstructionInputSchema),
    multiOutputInfos: Type.Optional(
      Type.Array(MultiOutputInfoSchema, {
        description: 'Information about each of the outputs, if user_fn is a MultiDoFn.',
      }),
    ),
    numOutputs: Type.Optional(Type.Integer({ description: 'The number of outputs.' })),
    sideInputs: Type.Optional(
      Type.Array(SideInputInfoSchema, { description: 'Zero or more side inputs.' }),
    ),
    userFn: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'The user function to invoke.',
      }),
    ),
  },
  {
    ref: 'ParDoInstruction',
    description:
      'An instruction that does a ParDo operation. Takes one main input and zero or more side inputs, and produces zero or more outputs. Runs user code.',
  },
)

export type ParDoInstruction = Static<typeof ParDoInstructionSchema>

export const PartialGroupByKeyInstructionSchema = Type.Object(
  {
    input: Type.Optional(InstructionInputSchema),
    inputElementCodec: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'The codec to use for interpreting an element in the input PTable.',
      }),
    ),
    originalCombineValuesInputStoreName: Type.Optional(
      Type.String({
        description:
          'If this instruction includes a combining function this is the name of the intermediate store between the GBK and the CombineValues.',
      }),
    ),
    originalCombineValuesStepName: Type.Optional(
      Type.String({
        description:
          'If this instruction includes a combining function, this is the name of the CombineValues instruction lifted into this instruction.',
      }),
    ),
    sideInputs: Type.Optional(
      Type.Array(SideInputInfoSchema, { description: 'Zero or more side inputs.' }),
    ),
    valueCombiningFn: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'The value combining function to invoke.',
      }),
    ),
  },
  {
    ref: 'PartialGroupByKeyInstruction',
    description: 'An instruction that does a partial group-by-key. One input and one output.',
  },
)

export type PartialGroupByKeyInstruction = Static<typeof PartialGroupByKeyInstructionSchema>

export const ReadInstructionSchema = Type.Object(
  { source: Type.Optional(SourceSchema) },
  {
    ref: 'ReadInstruction',
    description: 'An instruction that reads records. Takes no inputs, produces one output.',
  },
)

export type ReadInstruction = Static<typeof ReadInstructionSchema>

export const SinkSchema = Type.Object(
  {
    codec: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'The codec to use to encode data written to the sink.',
      }),
    ),
    spec: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'The sink to write to, plus its parameters.',
      }),
    ),
  },
  { ref: 'Sink', description: 'A sink that records can be encoded and written to.' },
)

export type Sink = Static<typeof SinkSchema>

export const WriteInstructionSchema = Type.Object(
  { input: Type.Optional(InstructionInputSchema), sink: Type.Optional(SinkSchema) },
  {
    ref: 'WriteInstruction',
    description: 'An instruction that writes records. Takes one input, produces no outputs.',
  },
)

export type WriteInstruction = Static<typeof WriteInstructionSchema>

export const ParallelInstructionSchema = Type.Object(
  {
    flatten: Type.Optional(FlattenInstructionSchema),
    name: Type.Optional(Type.String({ description: 'User-provided name of this operation.' })),
    originalName: Type.Optional(
      Type.String({
        description: 'System-defined name for the operation in the original workflow graph.',
      }),
    ),
    outputs: Type.Optional(
      Type.Array(InstructionOutputSchema, {
        description: 'Describes the outputs of the instruction.',
      }),
    ),
    parDo: Type.Optional(ParDoInstructionSchema),
    partialGroupByKey: Type.Optional(PartialGroupByKeyInstructionSchema),
    read: Type.Optional(ReadInstructionSchema),
    systemName: Type.Optional(
      Type.String({
        description: 'System-defined name of this operation. Unique across the workflow.',
      }),
    ),
    write: Type.Optional(WriteInstructionSchema),
  },
  {
    ref: 'ParallelInstruction',
    description: 'Describes a particular operation comprising a MapTask.',
  },
)

export type ParallelInstruction = Static<typeof ParallelInstructionSchema>

export const MapTaskSchema = Type.Object(
  {
    counterPrefix: Type.Optional(
      Type.String({
        description:
          'Counter prefix that can be used to prefix counters. Not currently used in Dataflow.',
      }),
    ),
    instructions: Type.Optional(
      Type.Array(ParallelInstructionSchema, { description: 'The instructions in the MapTask.' }),
    ),
    stageName: Type.Optional(
      Type.String({
        description:
          'System-defined name of the stage containing this MapTask. Unique across the workflow.',
      }),
    ),
    systemName: Type.Optional(
      Type.String({
        description: 'System-defined name of this MapTask. Unique across the workflow.',
      }),
    ),
  },
  {
    ref: 'MapTask',
    description:
      "MapTask consists of an ordered set of instructions, each of which describes one particular low-level operation for the worker to perform in order to accomplish the MapTask's WorkItem. Each instruction must appear in the list before any instructions which depends on its output.",
  },
)

export type MapTask = Static<typeof MapTaskSchema>

export const SeqMapTaskOutputInfoSchema = Type.Object(
  {
    sink: Type.Optional(SinkSchema),
    tag: Type.Optional(
      Type.String({
        description: 'The id of the TupleTag the user code will tag the output value by.',
      }),
    ),
  },
  { ref: 'SeqMapTaskOutputInfo', description: 'Information about an output of a SeqMapTask.' },
)

export type SeqMapTaskOutputInfo = Static<typeof SeqMapTaskOutputInfoSchema>

export const SeqMapTaskSchema = Type.Object(
  {
    inputs: Type.Optional(
      Type.Array(SideInputInfoSchema, { description: 'Information about each of the inputs.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The user-provided name of the SeqDo operation.' }),
    ),
    outputInfos: Type.Optional(
      Type.Array(SeqMapTaskOutputInfoSchema, {
        description: 'Information about each of the outputs.',
      }),
    ),
    stageName: Type.Optional(
      Type.String({
        description:
          'System-defined name of the stage containing the SeqDo operation. Unique across the workflow.',
      }),
    ),
    systemName: Type.Optional(
      Type.String({
        description: 'System-defined name of the SeqDo operation. Unique across the workflow.',
      }),
    ),
    userFn: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'The user function to invoke.',
      }),
    ),
  },
  { ref: 'SeqMapTask', description: 'Describes a particular function to invoke.' },
)

export type SeqMapTask = Static<typeof SeqMapTaskSchema>

export const ShellTaskSchema = Type.Object(
  {
    command: Type.Optional(Type.String({ description: 'The shell command to run.' })),
    exitCode: Type.Optional(Type.Integer({ description: 'Exit code for the task.' })),
  },
  {
    ref: 'ShellTask',
    description: 'A task which consists of a shell command for the worker to execute.',
  },
)

export type ShellTask = Static<typeof ShellTaskSchema>

export const SourceGetMetadataRequestSchema = Type.Object(
  { source: Type.Optional(SourceSchema) },
  {
    ref: 'SourceGetMetadataRequest',
    description: 'A request to compute the SourceMetadata of a Source.',
  },
)

export type SourceGetMetadataRequest = Static<typeof SourceGetMetadataRequestSchema>

export const SourceSplitOptionsSchema = Type.Object(
  {
    desiredBundleSizeBytes: Type.Optional(
      Type.String({
        description:
          'The source should be split into a set of bundles where the estimated size of each is approximately this many bytes.',
      }),
    ),
    desiredShardSizeBytes: Type.Optional(
      Type.String({ description: 'DEPRECATED in favor of desired_bundle_size_bytes.' }),
    ),
  },
  {
    ref: 'SourceSplitOptions',
    description:
      'Hints for splitting a Source into bundles (parts for parallel processing) using SourceSplitRequest.',
  },
)

export type SourceSplitOptions = Static<typeof SourceSplitOptionsSchema>

export const SourceSplitRequestSchema = Type.Object(
  { options: Type.Optional(SourceSplitOptionsSchema), source: Type.Optional(SourceSchema) },
  {
    ref: 'SourceSplitRequest',
    description:
      'Represents the operation to split a high-level Source specification into bundles (parts for parallel processing). At a high level, splitting of a source into bundles happens as follows: SourceSplitRequest is applied to the source. If it returns SOURCE_SPLIT_OUTCOME_USE_CURRENT, no further splitting happens and the source is used "as is". Otherwise, splitting is applied recursively to each produced DerivedSource. As an optimization, for any Source, if its does_not_need_splitting is true, the framework assumes that splitting this source would return SOURCE_SPLIT_OUTCOME_USE_CURRENT, and doesn\'t initiate a SourceSplitRequest. This applies both to the initial source being split and to bundles produced from it.',
  },
)

export type SourceSplitRequest = Static<typeof SourceSplitRequestSchema>

export const SourceOperationRequestSchema = Type.Object(
  {
    getMetadata: Type.Optional(SourceGetMetadataRequestSchema),
    name: Type.Optional(
      Type.String({ description: 'User-provided name of the Read instruction for this source.' }),
    ),
    originalName: Type.Optional(
      Type.String({
        description:
          'System-defined name for the Read instruction for this source in the original workflow graph.',
      }),
    ),
    split: Type.Optional(SourceSplitRequestSchema),
    stageName: Type.Optional(
      Type.String({
        description:
          'System-defined name of the stage containing the source operation. Unique across the workflow.',
      }),
    ),
    systemName: Type.Optional(
      Type.String({
        description:
          'System-defined name of the Read instruction for this source. Unique across the workflow.',
      }),
    ),
  },
  {
    ref: 'SourceOperationRequest',
    description:
      'A work item that represents the different operations that can be performed on a user-defined Source specification.',
  },
)

export type SourceOperationRequest = Static<typeof SourceOperationRequestSchema>

export const StreamingComputationRangesSchema = Type.Object(
  {
    computationId: Type.Optional(Type.String({ description: 'The ID of the computation.' })),
    rangeAssignments: Type.Optional(
      Type.Array(KeyRangeDataDiskAssignmentSchema, {
        description: 'Data disk assignments for ranges from this computation.',
      }),
    ),
  },
  {
    ref: 'StreamingComputationRanges',
    description:
      'Describes full or partial data disk assignment information of the computation ranges.',
  },
)

export type StreamingComputationRanges = Static<typeof StreamingComputationRangesSchema>

export const MountedDataDiskSchema = Type.Object(
  {
    dataDisk: Type.Optional(
      Type.String({
        description:
          'The name of the data disk. This name is local to the Google Cloud Platform project and uniquely identifies the disk within that project, for example "myproject-1014-104817-4c2-harness-0-disk-1".',
      }),
    ),
  },
  { ref: 'MountedDataDisk', description: 'Describes mounted data disk.' },
)

export type MountedDataDisk = Static<typeof MountedDataDiskSchema>

export const StreamingComputationTaskSchema = Type.Object(
  {
    computationRanges: Type.Optional(
      Type.Array(StreamingComputationRangesSchema, {
        description: 'Contains ranges of a streaming computation this task should apply to.',
      }),
    ),
    dataDisks: Type.Optional(
      Type.Array(MountedDataDiskSchema, {
        description: 'Describes the set of data disks this task should apply to.',
      }),
    ),
    taskType: Type.Optional(
      Type.Union(
        [
          Type.Literal('STREAMING_COMPUTATION_TASK_UNKNOWN'),
          Type.Literal('STREAMING_COMPUTATION_TASK_STOP'),
          Type.Literal('STREAMING_COMPUTATION_TASK_START'),
        ],
        { description: 'A type of streaming computation task.' },
      ),
    ),
  },
  {
    ref: 'StreamingComputationTask',
    description:
      'A task which describes what action should be performed for the specified streaming computation ranges.',
  },
)

export type StreamingComputationTask = Static<typeof StreamingComputationTaskSchema>

export const StreamingComputationConfigSchema = Type.Object(
  {
    computationId: Type.Optional(
      Type.String({ description: 'Unique identifier for this computation.' }),
    ),
    instructions: Type.Optional(
      Type.Array(ParallelInstructionSchema, {
        description: 'Instructions that comprise the computation.',
      }),
    ),
    stageName: Type.Optional(Type.String({ description: 'Stage name of this computation.' })),
    systemName: Type.Optional(
      Type.String({ description: 'System defined name for this computation.' }),
    ),
    transformUserNameToStateFamily: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Map from user name of stateful transforms in this stage to their state family.',
      }),
    ),
  },
  {
    ref: 'StreamingComputationConfig',
    description: 'Configuration information for a single streaming computation.',
  },
)

export type StreamingComputationConfig = Static<typeof StreamingComputationConfigSchema>

export const StreamingConfigTaskSchema = Type.Object(
  {
    commitStreamChunkSizeBytes: Type.Optional(
      Type.String({ description: 'Chunk size for commit streams from the harness to windmill.' }),
    ),
    getDataStreamChunkSizeBytes: Type.Optional(
      Type.String({ description: 'Chunk size for get data streams from the harness to windmill.' }),
    ),
    maxWorkItemCommitBytes: Type.Optional(
      Type.String({
        description: 'Maximum size for work item commit supported windmill storage layer.',
      }),
    ),
    streamingComputationConfigs: Type.Optional(
      Type.Array(StreamingComputationConfigSchema, {
        description: 'Set of computation configuration information.',
      }),
    ),
    userStepToStateFamilyNameMap: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Map from user step names to state families.',
      }),
    ),
    windmillServiceEndpoint: Type.Optional(
      Type.String({
        description:
          'If present, the worker must use this endpoint to communicate with Windmill Service dispatchers, otherwise the worker must continue to use whatever endpoint it had been using.',
      }),
    ),
    windmillServicePort: Type.Optional(
      Type.String({
        description:
          'If present, the worker must use this port to communicate with Windmill Service dispatchers. Only applicable when windmill_service_endpoint is specified.',
      }),
    ),
  },
  {
    ref: 'StreamingConfigTask',
    description: 'A task that carries configuration information for streaming computations.',
  },
)

export type StreamingConfigTask = Static<typeof StreamingConfigTaskSchema>

export const StreamingApplianceSnapshotConfigSchema = Type.Object(
  {
    importStateEndpoint: Type.Optional(
      Type.String({ description: 'Indicates which endpoint is used to import appliance state.' }),
    ),
    snapshotId: Type.Optional(
      Type.String({
        description: 'If set, indicates the snapshot id for the snapshot being performed.',
      }),
    ),
  },
  {
    ref: 'StreamingApplianceSnapshotConfig',
    description: 'Streaming appliance snapshot configuration.',
  },
)

export type StreamingApplianceSnapshotConfig = Static<typeof StreamingApplianceSnapshotConfigSchema>

export const TopologyConfigSchema = Type.Object(
  {
    computations: Type.Optional(
      Type.Array(ComputationTopologySchema, {
        description: 'The computations associated with a streaming Dataflow job.',
      }),
    ),
    dataDiskAssignments: Type.Optional(
      Type.Array(DataDiskAssignmentSchema, {
        description: 'The disks assigned to a streaming Dataflow job.',
      }),
    ),
    forwardingKeyBits: Type.Optional(
      Type.Integer({
        description: 'The size (in bits) of keys that will be assigned to source messages.',
      }),
    ),
    persistentStateVersion: Type.Optional(
      Type.Integer({ description: 'Version number for persistent state.' }),
    ),
    userStageToComputationNameMap: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Maps user stage names to stable computation names.',
      }),
    ),
  },
  {
    ref: 'TopologyConfig',
    description:
      'Global topology of the streaming Dataflow job, including all computations and their sharded locations.',
  },
)

export type TopologyConfig = Static<typeof TopologyConfigSchema>

export const StreamingSetupTaskSchema = Type.Object(
  {
    drain: Type.Optional(Type.Boolean({ description: 'The user has requested drain.' })),
    receiveWorkPort: Type.Optional(
      Type.Integer({
        description:
          'The TCP port on which the worker should listen for messages from other streaming computation workers.',
      }),
    ),
    snapshotConfig: Type.Optional(StreamingApplianceSnapshotConfigSchema),
    streamingComputationTopology: Type.Optional(TopologyConfigSchema),
    workerHarnessPort: Type.Optional(
      Type.Integer({
        description:
          'The TCP port used by the worker to communicate with the Dataflow worker harness.',
      }),
    ),
  },
  {
    ref: 'StreamingSetupTask',
    description: 'A task which initializes part of a streaming Dataflow job.',
  },
)

export type StreamingSetupTask = Static<typeof StreamingSetupTaskSchema>

export const WorkItemSchema = Type.Object(
  {
    configuration: Type.Optional(
      Type.String({ description: 'Work item-specific configuration as an opaque blob.' }),
    ),
    id: Type.Optional(Type.String({ description: 'Identifies this WorkItem.' })),
    initialReportIndex: Type.Optional(
      Type.String({
        description: 'The initial index to use when reporting the status of the WorkItem.',
      }),
    ),
    jobId: Type.Optional(
      Type.String({ description: 'Identifies the workflow job this WorkItem belongs to.' }),
    ),
    leaseExpireTime: Type.Optional(
      Type.String({ description: 'Time when the lease on this Work will expire.' }),
    ),
    mapTask: Type.Optional(MapTaskSchema),
    packages: Type.Optional(
      Type.Array(PackageSchema, {
        description:
          'Any required packages that need to be fetched in order to execute this WorkItem.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({ description: 'Identifies the cloud project this WorkItem belongs to.' }),
    ),
    reportStatusInterval: Type.Optional(
      Type.String({ description: 'Recommended reporting interval.' }),
    ),
    seqMapTask: Type.Optional(SeqMapTaskSchema),
    shellTask: Type.Optional(ShellTaskSchema),
    sourceOperationTask: Type.Optional(SourceOperationRequestSchema),
    streamingComputationTask: Type.Optional(StreamingComputationTaskSchema),
    streamingConfigTask: Type.Optional(StreamingConfigTaskSchema),
    streamingSetupTask: Type.Optional(StreamingSetupTaskSchema),
  },
  {
    ref: 'WorkItem',
    description:
      'WorkItem represents basic information about a WorkItem to be executed in the cloud.',
  },
)

export type WorkItem = Static<typeof WorkItemSchema>

export const LeaseWorkItemResponseSchema = Type.Object(
  {
    unifiedWorkerResponse: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        { description: 'Untranslated bag-of-bytes WorkResponse for UnifiedWorker.' },
      ),
    ),
    workItems: Type.Optional(
      Type.Array(WorkItemSchema, { description: 'A list of the leased WorkItems.' }),
    ),
  },
  { ref: 'LeaseWorkItemResponse', description: 'Response to a request to lease WorkItems.' },
)

export type LeaseWorkItemResponse = Static<typeof LeaseWorkItemResponseSchema>

export const ListJobMessagesResponseSchema = Type.Object(
  {
    autoscalingEvents: Type.Optional(
      Type.Array(AutoscalingEventSchema, {
        description: 'Autoscaling events in ascending timestamp order.',
      }),
    ),
    jobMessages: Type.Optional(
      Type.Array(JobMessageSchema, { description: 'Messages in ascending timestamp order.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'The token to obtain the next page of results if there are more.',
      }),
    ),
  },
  { ref: 'ListJobMessagesResponse', description: 'Response to a request to list job messages.' },
)

export type ListJobMessagesResponse = Static<typeof ListJobMessagesResponseSchema>

export const ListJobsResponseSchema = Type.Object(
  {
    failedLocation: Type.Optional(
      Type.Array(FailedLocationSchema, {
        description:
          'Zero or more messages describing the [regional endpoints] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that failed to respond.',
      }),
    ),
    jobs: Type.Optional(
      Type.Array(JobSchema, { description: 'A subset of the requested job information.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Set if there may be more results than fit in this response.' }),
    ),
  },
  {
    ref: 'ListJobsResponse',
    description:
      "Response to a request to list Cloud Dataflow jobs in a project. This might be a partial response, depending on the page size in the ListJobsRequest. However, if the project does not have any jobs, an instance of ListJobsResponse is not returned and the requests's response body is empty {}.",
  },
)

export type ListJobsResponse = Static<typeof ListJobsResponseSchema>

export const PubsubSnapshotMetadataSchema = Type.Object(
  {
    expireTime: Type.Optional(
      Type.String({ description: 'The expire time of the Pubsub snapshot.' }),
    ),
    snapshotName: Type.Optional(Type.String({ description: 'The name of the Pubsub snapshot.' })),
    topicName: Type.Optional(Type.String({ description: 'The name of the Pubsub topic.' })),
  },
  { ref: 'PubsubSnapshotMetadata', description: 'Represents a Pubsub snapshot.' },
)

export type PubsubSnapshotMetadata = Static<typeof PubsubSnapshotMetadataSchema>

export const SnapshotSchema = Type.Object(
  {
    creationTime: Type.Optional(
      Type.String({ description: 'The time this snapshot was created.' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'User specified description of the snapshot. Maybe empty.' }),
    ),
    diskSizeBytes: Type.Optional(
      Type.String({
        description:
          'The disk byte size of the snapshot. Only available for snapshots in READY state.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The unique ID of this snapshot.' })),
    projectId: Type.Optional(Type.String({ description: 'The project this snapshot belongs to.' })),
    pubsubMetadata: Type.Optional(
      Type.Array(PubsubSnapshotMetadataSchema, { description: 'Pub/Sub snapshot metadata.' }),
    ),
    region: Type.Optional(
      Type.String({
        description: 'Cloud region where this snapshot lives in, e.g., "us-central1".',
      }),
    ),
    sourceJobId: Type.Optional(
      Type.String({ description: 'The job this snapshot was created from.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_SNAPSHOT_STATE'),
          Type.Literal('PENDING'),
          Type.Literal('RUNNING'),
          Type.Literal('READY'),
          Type.Literal('FAILED'),
          Type.Literal('DELETED'),
        ],
        { description: 'State of the snapshot.' },
      ),
    ),
    ttl: Type.Optional(
      Type.String({
        description: 'The time after which this snapshot will be automatically deleted.',
      }),
    ),
  },
  { ref: 'Snapshot', description: 'Represents a snapshot of a job.' },
)

export type Snapshot = Static<typeof SnapshotSchema>

export const ListSnapshotsResponseSchema = Type.Object(
  { snapshots: Type.Optional(Type.Array(SnapshotSchema, { description: 'Returned snapshots.' })) },
  { ref: 'ListSnapshotsResponse', description: 'List of snapshots.' },
)

export type ListSnapshotsResponse = Static<typeof ListSnapshotsResponseSchema>

export const MemInfoSchema = Type.Object(
  {
    currentLimitBytes: Type.Optional(
      Type.String({ description: 'Instantenous memory limit in bytes.' }),
    ),
    currentOoms: Type.Optional(
      Type.String({
        description:
          'Number of Out of Memory (OOM) events recorded since the previous measurement.',
      }),
    ),
    currentRssBytes: Type.Optional(
      Type.String({ description: 'Instantenous memory (RSS) size in bytes.' }),
    ),
    timestamp: Type.Optional(Type.String({ description: 'Timestamp of the measurement.' })),
    totalGbMs: Type.Optional(
      Type.String({ description: 'Total memory (RSS) usage since start up in GB * ms.' }),
    ),
  },
  {
    ref: 'MemInfo',
    description: 'Information about the memory usage of a worker or a container within a worker.',
  },
)

export type MemInfo = Static<typeof MemInfoSchema>

export const MetricShortIdSchema = Type.Object(
  {
    metricIndex: Type.Optional(
      Type.Integer({
        description:
          'The index of the corresponding metric in the ReportWorkItemStatusRequest. Required.',
      }),
    ),
    shortId: Type.Optional(
      Type.String({ description: 'The service-generated short identifier for the metric.' }),
    ),
  },
  {
    ref: 'MetricShortId',
    description:
      'The metric short id is returned to the user alongside an offset into ReportWorkItemStatusRequest',
  },
)

export type MetricShortId = Static<typeof MetricShortIdSchema>

export const SourceSplitShardSchema = Type.Object(
  {
    derivationMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('SOURCE_DERIVATION_MODE_UNKNOWN'),
          Type.Literal('SOURCE_DERIVATION_MODE_INDEPENDENT'),
          Type.Literal('SOURCE_DERIVATION_MODE_CHILD_OF_CURRENT'),
          Type.Literal('SOURCE_DERIVATION_MODE_SIBLING_OF_CURRENT'),
        ],
        { description: 'DEPRECATED' },
      ),
    ),
    source: Type.Optional(SourceSchema),
  },
  { ref: 'SourceSplitShard', description: 'DEPRECATED in favor of DerivedSource.' },
)

export type SourceSplitShard = Static<typeof SourceSplitShardSchema>

export const SourceForkSchema = Type.Object(
  {
    primary: Type.Optional(SourceSplitShardSchema),
    primarySource: Type.Optional(DerivedSourceSchema),
    residual: Type.Optional(SourceSplitShardSchema),
    residualSource: Type.Optional(DerivedSourceSchema),
  },
  { ref: 'SourceFork', description: 'DEPRECATED in favor of DynamicSourceSplit.' },
)

export type SourceFork = Static<typeof SourceForkSchema>

export const SourceGetMetadataResponseSchema = Type.Object(
  { metadata: Type.Optional(SourceMetadataSchema) },
  { ref: 'SourceGetMetadataResponse', description: 'The result of a SourceGetMetadataOperation.' },
)

export type SourceGetMetadataResponse = Static<typeof SourceGetMetadataResponseSchema>

export const SourceSplitResponseSchema = Type.Object(
  {
    bundles: Type.Optional(
      Type.Array(DerivedSourceSchema, {
        description:
          'If outcome is SPLITTING_HAPPENED, then this is a list of bundles into which the source was split. Otherwise this field is ignored. This list can be empty, which means the source represents an empty input.',
      }),
    ),
    outcome: Type.Optional(
      Type.Union(
        [
          Type.Literal('SOURCE_SPLIT_OUTCOME_UNKNOWN'),
          Type.Literal('SOURCE_SPLIT_OUTCOME_USE_CURRENT'),
          Type.Literal('SOURCE_SPLIT_OUTCOME_SPLITTING_HAPPENED'),
        ],
        {
          description:
            'Indicates whether splitting happened and produced a list of bundles. If this is USE_CURRENT_SOURCE_AS_IS, the current source should be processed "as is" without splitting. "bundles" is ignored in this case. If this is SPLITTING_HAPPENED, then "bundles" contains a list of bundles into which the source was split.',
        },
      ),
    ),
    shards: Type.Optional(
      Type.Array(SourceSplitShardSchema, { description: 'DEPRECATED in favor of bundles.' }),
    ),
  },
  { ref: 'SourceSplitResponse', description: 'The response to a SourceSplitRequest.' },
)

export type SourceSplitResponse = Static<typeof SourceSplitResponseSchema>

export const SourceOperationResponseSchema = Type.Object(
  {
    getMetadata: Type.Optional(SourceGetMetadataResponseSchema),
    split: Type.Optional(SourceSplitResponseSchema),
  },
  {
    ref: 'SourceOperationResponse',
    description:
      'The result of a SourceOperationRequest, specified in ReportWorkItemStatusRequest.source_operation when the work item is completed.',
  },
)

export type SourceOperationResponse = Static<typeof SourceOperationResponseSchema>

export const WorkItemStatusSchema = Type.Object(
  {
    completed: Type.Optional(
      Type.Boolean({
        description: 'True if the WorkItem was completed (successfully or unsuccessfully).',
      }),
    ),
    counterUpdates: Type.Optional(
      Type.Array(CounterUpdateSchema, { description: 'Worker output counters for this WorkItem.' }),
    ),
    dynamicSourceSplit: Type.Optional(DynamicSourceSplitSchema),
    errors: Type.Optional(
      Type.Array(StatusSchema, {
        description:
          'Specifies errors which occurred during processing. If errors are provided, and completed = true, then the WorkItem is considered to have failed.',
      }),
    ),
    metricUpdates: Type.Optional(
      Type.Array(MetricUpdateSchema, { description: 'DEPRECATED in favor of counter_updates.' }),
    ),
    progress: Type.Optional(ApproximateProgressSchema),
    reportIndex: Type.Optional(
      Type.String({
        description:
          "The report index. When a WorkItem is leased, the lease will contain an initial report index. When a WorkItem's status is reported to the system, the report should be sent with that report index, and the response will contain the index the worker should use for the next report. Reports received with unexpected index values will be rejected by the service. In order to preserve idempotency, the worker should not alter the contents of a report, even if the worker must submit the same report multiple times before getting back a response. The worker should not submit a subsequent report until the response for the previous report had been received from the service.",
      }),
    ),
    reportedProgress: Type.Optional(ApproximateReportedProgressSchema),
    requestedLeaseDuration: Type.Optional(
      Type.String({ description: 'Amount of time the worker requests for its lease.' }),
    ),
    sourceFork: Type.Optional(SourceForkSchema),
    sourceOperationResponse: Type.Optional(SourceOperationResponseSchema),
    stopPosition: Type.Optional(PositionSchema),
    totalThrottlerWaitTimeSeconds: Type.Optional(
      Type.Number({
        description: 'Total time the worker spent being throttled by external systems.',
      }),
    ),
    workItemId: Type.Optional(Type.String({ description: 'Identifies the WorkItem.' })),
  },
  {
    ref: 'WorkItemStatus',
    description: "Conveys a worker's progress through the work described by a WorkItem.",
  },
)

export type WorkItemStatus = Static<typeof WorkItemStatusSchema>

export const ReportWorkItemStatusRequestSchema = Type.Object(
  {
    currentWorkerTime: Type.Optional(
      Type.String({ description: 'The current timestamp at the worker.' }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          "The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the WorkItem's job.",
      }),
    ),
    unifiedWorkerRequest: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        { description: 'Untranslated bag-of-bytes WorkProgressUpdateRequest from UnifiedWorker.' },
      ),
    ),
    workItemStatuses: Type.Optional(
      Type.Array(WorkItemStatusSchema, {
        description:
          'The order is unimportant, except that the order of the WorkItemServiceState messages in the ReportWorkItemStatusResponse corresponds to the order of WorkItemStatus messages here.',
      }),
    ),
    workerId: Type.Optional(
      Type.String({
        description:
          'The ID of the worker reporting the WorkItem status. If this does not match the ID of the worker which the Dataflow service believes currently has the lease on the WorkItem, the report will be dropped (with an error response).',
      }),
    ),
  },
  { ref: 'ReportWorkItemStatusRequest', description: 'Request to report the status of WorkItems.' },
)

export type ReportWorkItemStatusRequest = Static<typeof ReportWorkItemStatusRequestSchema>

export const WorkItemServiceStateSchema = Type.Object(
  {
    completeWorkStatus: Type.Optional(StatusSchema),
    harnessData: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Other data returned by the service, specific to the particular worker harness.',
      }),
    ),
    hotKeyDetection: Type.Optional(HotKeyDetectionSchema),
    leaseExpireTime: Type.Optional(
      Type.String({ description: 'Time at which the current lease will expire.' }),
    ),
    metricShortId: Type.Optional(
      Type.Array(MetricShortIdSchema, {
        description:
          'The short ids that workers should use in subsequent metric updates. Workers should strive to use short ids whenever possible, but it is ok to request the short_id again if a worker lost track of it (e.g. if the worker is recovering from a crash). NOTE: it is possible that the response may have short ids for a subset of the metrics.',
      }),
    ),
    nextReportIndex: Type.Optional(
      Type.String({
        description:
          'The index value to use for the next report sent by the worker. Note: If the report call fails for whatever reason, the worker should reuse this index for subsequent report attempts.',
      }),
    ),
    reportStatusInterval: Type.Optional(
      Type.String({ description: 'New recommended reporting interval.' }),
    ),
    splitRequest: Type.Optional(ApproximateSplitRequestSchema),
    suggestedStopPoint: Type.Optional(ApproximateProgressSchema),
    suggestedStopPosition: Type.Optional(PositionSchema),
  },
  {
    ref: 'WorkItemServiceState',
    description:
      "The Dataflow service's idea of the current state of a WorkItem being processed by a worker.",
  },
)

export type WorkItemServiceState = Static<typeof WorkItemServiceStateSchema>

export const ReportWorkItemStatusResponseSchema = Type.Object(
  {
    unifiedWorkerResponse: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        { description: 'Untranslated bag-of-bytes WorkProgressUpdateResponse for UnifiedWorker.' },
      ),
    ),
    workItemServiceStates: Type.Optional(
      Type.Array(WorkItemServiceStateSchema, {
        description:
          'A set of messages indicating the service-side state for each WorkItem whose status was reported, in the same order as the WorkItemStatus messages in the ReportWorkItemStatusRequest which resulting in this response.',
      }),
    ),
  },
  {
    ref: 'ReportWorkItemStatusResponse',
    description: 'Response from a request to report the status of WorkItems.',
  },
)

export type ReportWorkItemStatusResponse = Static<typeof ReportWorkItemStatusResponseSchema>

export const ResourceUtilizationReportSchema = Type.Cyclic(
  {
    ResourceUtilizationReportSchema: Type.Object(
      {
        containers: Type.Optional(
          Type.Record(Type.String(), Type.Ref('ResourceUtilizationReportSchema'), {
            description: 'Per container information. Key: container name.',
          }),
        ),
        cpuTime: Type.Optional(
          Type.Array(CPUTimeSchema, { description: 'CPU utilization samples.' }),
        ),
        memoryInfo: Type.Optional(
          Type.Array(MemInfoSchema, { description: 'Memory utilization samples.' }),
        ),
      },
      {
        description:
          'Worker metrics exported from workers. This contains resource utilization metrics accumulated from a variety of sources. For more information, see go/df-resource-signals.',
      },
    ),
  },
  'ResourceUtilizationReportSchema',
  { ref: 'ResourceUtilizationReport' },
)

export type ResourceUtilizationReport = Static<typeof ResourceUtilizationReportSchema>

export const ResourceUtilizationReportResponseSchema = Type.Object(
  {},
  {
    ref: 'ResourceUtilizationReportResponse',
    description: 'Service-side response to WorkerMessage reporting resource utilization.',
  },
)

export type ResourceUtilizationReportResponse = Static<
  typeof ResourceUtilizationReportResponseSchema
>

export const SendDebugCaptureRequestSchema = Type.Object(
  {
    componentId: Type.Optional(
      Type.String({
        description: 'The internal component id for which debug information is sent.',
      }),
    ),
    data: Type.Optional(Type.String({ description: 'The encoded debug information.' })),
    dataFormat: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_FORMAT_UNSPECIFIED'),
          Type.Literal('RAW'),
          Type.Literal('JSON'),
          Type.Literal('ZLIB'),
          Type.Literal('BROTLI'),
        ],
        { description: 'Format for the data field above (id=5).' },
      ),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job specified by job_id.',
      }),
    ),
    workerId: Type.Optional(Type.String({ description: 'The worker id, i.e., VM hostname.' })),
  },
  {
    ref: 'SendDebugCaptureRequest',
    description: 'Request to send encoded debug information. Next ID: 8',
  },
)

export type SendDebugCaptureRequest = Static<typeof SendDebugCaptureRequestSchema>

export const SendDebugCaptureResponseSchema = Type.Object(
  {},
  { ref: 'SendDebugCaptureResponse', description: 'Response to a send capture request. nothing' },
)

export type SendDebugCaptureResponse = Static<typeof SendDebugCaptureResponseSchema>

export const WorkerHealthReportSchema = Type.Object(
  {
    msg: Type.Optional(
      Type.String({ description: 'Message describing any unusual health reports.' }),
    ),
    pods: Type.Optional(
      Type.Array(
        Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' })),
        {
          description:
            'The pods running on the worker. See: http://kubernetes.io/v1.1/docs/api-reference/v1/definitions.html#_v1_pod This field is used by the worker to send the status of the indvidual containers running on each worker.',
        },
      ),
    ),
    reportInterval: Type.Optional(
      Type.String({
        description:
          'The interval at which the worker is sending health reports. The default value of 0 should be interpreted as the field is not being explicitly set by the worker.',
      }),
    ),
    vmBrokenCode: Type.Optional(
      Type.String({
        description:
          'Code to describe a specific reason, if known, that a VM has reported broken state.',
      }),
    ),
    vmIsBroken: Type.Optional(
      Type.Boolean({
        description:
          'Whether the VM is in a permanently broken state. Broken VMs should be abandoned or deleted ASAP to avoid assigning or completing any work.',
      }),
    ),
    vmIsHealthy: Type.Optional(
      Type.Boolean({ description: 'Whether the VM is currently healthy.' }),
    ),
    vmStartupTime: Type.Optional(Type.String({ description: 'The time the VM was booted.' })),
  },
  {
    ref: 'WorkerHealthReport',
    description:
      'WorkerHealthReport contains information about the health of a worker. The VM should be identified by the labels attached to the WorkerMessage that this health ping belongs to.',
  },
)

export type WorkerHealthReport = Static<typeof WorkerHealthReportSchema>

export const WorkerLifecycleEventSchema = Type.Object(
  {
    containerStartTime: Type.Optional(
      Type.String({
        description:
          'The start time of this container. All events will report this so that events can be grouped together across container/VM restarts.',
      }),
    ),
    event: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_EVENT'),
          Type.Literal('OS_START'),
          Type.Literal('CONTAINER_START'),
          Type.Literal('NETWORK_UP'),
          Type.Literal('STAGING_FILES_DOWNLOAD_START'),
          Type.Literal('STAGING_FILES_DOWNLOAD_FINISH'),
          Type.Literal('SDK_INSTALL_START'),
          Type.Literal('SDK_INSTALL_FINISH'),
        ],
        { description: 'The event being reported.' },
      ),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Other stats that can accompany an event. E.g. { "downloaded_bytes" : "123456" }',
      }),
    ),
  },
  {
    ref: 'WorkerLifecycleEvent',
    description:
      "A report of an event in a worker's lifecycle. The proto contains one event, because the worker is expected to asynchronously send each message immediately after the event. Due to this asynchrony, messages may arrive out of order (or missing), and it is up to the consumer to interpret. The timestamp of the event is in the enclosing WorkerMessage proto.",
  },
)

export type WorkerLifecycleEvent = Static<typeof WorkerLifecycleEventSchema>

export const WorkerMessageCodeSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description:
          'The code is a string intended for consumption by a machine that identifies the type of message being sent. Examples: 1. "HARNESS_STARTED" might be used to indicate the worker harness has started. 2. "GCS_DOWNLOAD_ERROR" might be used to indicate an error downloading a Cloud Storage file as part of the boot process of one of the worker containers. This is a string and not an enum to make it easy to add new codes without waiting for an API change.',
      }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Parameters contains specific information about the code. This is a struct to allow parameters of different types. Examples: 1. For a "HARNESS_STARTED" message parameters might provide the name of the worker and additional data like timing information. 2. For a "GCS_DOWNLOAD_ERROR" parameters might contain fields listing the Cloud Storage objects being downloaded and fields containing errors. In general complex data structures should be avoided. If a worker needs to send a specific and complicated data structure then please consider defining a new proto and adding it to the data oneof in WorkerMessageResponse. Conventions: Parameters should only be used for information that isn\'t typically passed as a label. hostname and other worker identifiers should almost always be passed as labels since they will be included on most messages.',
      }),
    ),
  },
  {
    ref: 'WorkerMessageCode',
    description:
      'A message code is used to report status and error messages to the service. The message codes are intended to be machine readable. The service will take care of translating these into user understandable messages if necessary. Example use cases: 1. Worker processes reporting successful startup. 2. Worker processes reporting specific errors (e.g. package staging failure).',
  },
)

export type WorkerMessageCode = Static<typeof WorkerMessageCodeSchema>

export const WorkerShutdownNoticeSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for the worker shutdown. Current possible values are: "UNKNOWN": shutdown reason is unknown. "PREEMPTION": shutdown reason is preemption. Other possible reasons may be added in the future.',
      }),
    ),
  },
  {
    ref: 'WorkerShutdownNotice',
    description:
      'Shutdown notification from workers. This is to be sent by the shutdown script of the worker VM so that the backend knows that the VM is being shut down.',
  },
)

export type WorkerShutdownNotice = Static<typeof WorkerShutdownNoticeSchema>

export const WorkerThreadScalingReportSchema = Type.Object(
  {
    currentThreadCount: Type.Optional(
      Type.Integer({ description: 'Current number of active threads in a worker.' }),
    ),
  },
  {
    ref: 'WorkerThreadScalingReport',
    description: 'Contains information about the thread scaling information of a worker.',
  },
)

export type WorkerThreadScalingReport = Static<typeof WorkerThreadScalingReportSchema>

export const WorkerMessageSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Labels are used to group WorkerMessages. For example, a worker_message about a particular container might have the labels: { "JOB_ID": "2015-04-22", "WORKER_ID": "wordcount-vm-2015…" "CONTAINER_TYPE": "worker", "CONTAINER_ID": "ac1234def"} Label tags typically correspond to Label enum values. However, for ease of development other strings can be used as tags. LABEL_UNSPECIFIED should not be used here.',
      }),
    ),
    time: Type.Optional(Type.String({ description: 'The timestamp of the worker_message.' })),
    workerHealthReport: Type.Optional(WorkerHealthReportSchema),
    workerLifecycleEvent: Type.Optional(WorkerLifecycleEventSchema),
    workerMessageCode: Type.Optional(WorkerMessageCodeSchema),
    workerMetrics: Type.Optional(ResourceUtilizationReportSchema),
    workerShutdownNotice: Type.Optional(WorkerShutdownNoticeSchema),
    workerThreadScalingReport: Type.Optional(WorkerThreadScalingReportSchema),
  },
  {
    ref: 'WorkerMessage',
    description: 'WorkerMessage provides information to the backend about a worker.',
  },
)

export type WorkerMessage = Static<typeof WorkerMessageSchema>

export const SendWorkerMessagesRequestSchema = Type.Object(
  {
    location: Type.Optional(
      Type.String({
        description:
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job.',
      }),
    ),
    workerMessages: Type.Optional(
      Type.Array(WorkerMessageSchema, { description: 'The WorkerMessages to send.' }),
    ),
  },
  {
    ref: 'SendWorkerMessagesRequest',
    description: 'A request for sending worker messages to the service.',
  },
)

export type SendWorkerMessagesRequest = Static<typeof SendWorkerMessagesRequestSchema>

export const WorkerHealthReportResponseSchema = Type.Object(
  {
    reportInterval: Type.Optional(
      Type.String({
        description:
          'A positive value indicates the worker should change its reporting interval to the specified value. The default value of zero means no change in report rate is requested by the server.',
      }),
    ),
  },
  {
    ref: 'WorkerHealthReportResponse',
    description:
      'WorkerHealthReportResponse contains information returned to the worker in response to a health ping.',
  },
)

export type WorkerHealthReportResponse = Static<typeof WorkerHealthReportResponseSchema>

export const WorkerShutdownNoticeResponseSchema = Type.Object(
  {},
  {
    ref: 'WorkerShutdownNoticeResponse',
    description: 'Service-side response to WorkerMessage issuing shutdown notice.',
  },
)

export type WorkerShutdownNoticeResponse = Static<typeof WorkerShutdownNoticeResponseSchema>

export const WorkerThreadScalingReportResponseSchema = Type.Object(
  {
    recommendedThreadCount: Type.Optional(
      Type.Integer({ description: 'Recommended number of threads for a worker.' }),
    ),
  },
  {
    ref: 'WorkerThreadScalingReportResponse',
    description: 'Contains the thread scaling recommendation for a worker from the backend.',
  },
)

export type WorkerThreadScalingReportResponse = Static<
  typeof WorkerThreadScalingReportResponseSchema
>

export const WorkerMessageResponseSchema = Type.Object(
  {
    workerHealthReportResponse: Type.Optional(WorkerHealthReportResponseSchema),
    workerMetricsResponse: Type.Optional(ResourceUtilizationReportResponseSchema),
    workerShutdownNoticeResponse: Type.Optional(WorkerShutdownNoticeResponseSchema),
    workerThreadScalingReportResponse: Type.Optional(WorkerThreadScalingReportResponseSchema),
  },
  {
    ref: 'WorkerMessageResponse',
    description: 'A worker_message response allows the server to pass information to the sender.',
  },
)

export type WorkerMessageResponse = Static<typeof WorkerMessageResponseSchema>

export const SendWorkerMessagesResponseSchema = Type.Object(
  {
    workerMessageResponses: Type.Optional(
      Type.Array(WorkerMessageResponseSchema, {
        description: 'The servers response to the worker messages.',
      }),
    ),
  },
  { ref: 'SendWorkerMessagesResponse', description: 'The response to the worker messages.' },
)

export type SendWorkerMessagesResponse = Static<typeof SendWorkerMessagesResponseSchema>

export const SnapshotJobRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'User specified description of the snapshot. Maybe empty.' }),
    ),
    location: Type.Optional(Type.String({ description: 'The location that contains this job.' })),
    snapshotSources: Type.Optional(
      Type.Boolean({ description: 'If true, perform snapshots for sources which support this.' }),
    ),
    ttl: Type.Optional(Type.String({ description: 'TTL for the snapshot.' })),
  },
  { ref: 'SnapshotJobRequest', description: 'Request to create a snapshot of a job.' },
)

export type SnapshotJobRequest = Static<typeof SnapshotJobRequestSchema>

export const WorkItemDetailsSchema = Type.Object(
  {
    attemptId: Type.Optional(Type.String({ description: 'Attempt ID of this work item' })),
    endTime: Type.Optional(
      Type.String({
        description:
          'End time of this work item attempt. If the work item is completed, this is the actual end time of the work item. Otherwise, it is the predicted end time.',
      }),
    ),
    metrics: Type.Optional(
      Type.Array(MetricUpdateSchema, { description: 'Metrics for this work item.' }),
    ),
    progress: Type.Optional(ProgressTimeseriesSchema),
    startTime: Type.Optional(Type.String({ description: 'Start time of this work item attempt.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXECUTION_STATE_UNKNOWN'),
          Type.Literal('EXECUTION_STATE_NOT_STARTED'),
          Type.Literal('EXECUTION_STATE_RUNNING'),
          Type.Literal('EXECUTION_STATE_SUCCEEDED'),
          Type.Literal('EXECUTION_STATE_FAILED'),
          Type.Literal('EXECUTION_STATE_CANCELLED'),
        ],
        { description: 'State of this work item.' },
      ),
    ),
    stragglerInfo: Type.Optional(StragglerInfoSchema),
    taskId: Type.Optional(Type.String({ description: 'Name of this work item.' })),
  },
  { ref: 'WorkItemDetails', description: 'Information about an individual work item execution.' },
)

export type WorkItemDetails = Static<typeof WorkItemDetailsSchema>

export const WorkerDetailsSchema = Type.Object(
  {
    workItems: Type.Optional(
      Type.Array(WorkItemDetailsSchema, {
        description: 'Work items processed by this worker, sorted by time.',
      }),
    ),
    workerName: Type.Optional(Type.String({ description: 'Name of this worker' })),
  },
  { ref: 'WorkerDetails', description: 'Information about a worker' },
)

export type WorkerDetails = Static<typeof WorkerDetailsSchema>

export const StageExecutionDetailsSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If present, this response does not contain all requested tasks. To obtain the next page of results, repeat the request with page_token set to this value.',
      }),
    ),
    workers: Type.Optional(
      Type.Array(WorkerDetailsSchema, { description: 'Workers that have done work on the stage.' }),
    ),
  },
  {
    ref: 'StageExecutionDetails',
    description: 'Information about the workers and work items within a stage.',
  },
)

export type StageExecutionDetails = Static<typeof StageExecutionDetailsSchema>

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
