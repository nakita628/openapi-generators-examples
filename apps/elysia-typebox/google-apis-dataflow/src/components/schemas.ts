import { t } from 'elysia'

export const ConcatPositionSchema = t.Recursive((Self) =>
  t.Object(
    {
      index: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Index of the inner source.',
        }),
      ),
      position: t.Optional(
        t.Object(
          {
            byteOffset: t.Optional(t.String({ description: 'Position is a byte offset.' })),
            concatPosition: t.Optional(Self),
            end: t.Optional(
              t.Boolean({
                description:
                  'Position is past all other positions. Also useful for the end position of an unbounded range.',
              }),
            ),
            key: t.Optional(
              t.String({ description: 'Position is a string key, ordered lexicographically.' }),
            ),
            recordIndex: t.Optional(t.String({ description: 'Position is a record index.' })),
            shufflePosition: t.Optional(
              t.String({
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
      ),
    },
    {
      description:
        'A position that encapsulates an inner position and an index for the inner position. A ConcatPosition can be used by a reader of a source that encapsulates a set of other sources.',
    },
  ),
)

export const PositionSchema = t.Object(
  {
    byteOffset: t.Optional(t.String({ description: 'Position is a byte offset.' })),
    concatPosition: t.Optional(ConcatPositionSchema),
    end: t.Optional(
      t.Boolean({
        description:
          'Position is past all other positions. Also useful for the end position of an unbounded range.',
      }),
    ),
    key: t.Optional(
      t.String({ description: 'Position is a string key, ordered lexicographically.' }),
    ),
    recordIndex: t.Optional(t.String({ description: 'Position is a record index.' })),
    shufflePosition: t.Optional(
      t.String({
        description:
          'CloudPosition is a base64 encoded BatchShufflePosition (with FIXED sharding).',
      }),
    ),
  },
  {
    description:
      'Position defines a position within a collection of data. The value can be either the end position, a key (used with ordered collections), a byte offset, or a record index.',
  },
)

export const ApproximateProgressSchema = t.Object(
  {
    percentComplete: t.Optional(t.Number({ format: 'float', description: 'Obsolete.' })),
    position: t.Optional(PositionSchema),
    remainingTime: t.Optional(t.String({ description: 'Obsolete.' })),
  },
  { description: 'Obsolete in favor of ApproximateReportedProgress and ApproximateSplitRequest.' },
)

export const ReportedParallelismSchema = t.Object(
  {
    isInfinite: t.Optional(
      t.Boolean({
        description:
          'Specifies whether the parallelism is infinite. If true, "value" is ignored. Infinite parallelism means the service will assume that the work item can always be split into more non-empty work items by dynamic splitting. This is a work-around for lack of support for infinity by the current JSON-based Java RPC stack.',
      }),
    ),
    value: t.Optional(
      t.Number({
        format: 'double',
        description: 'Specifies the level of parallelism in case it is finite.',
      }),
    ),
  },
  {
    description:
      "Represents the level of parallelism in a WorkItem's input, reported by the worker.",
  },
)

export const ApproximateReportedProgressSchema = t.Object(
  {
    consumedParallelism: t.Optional(ReportedParallelismSchema),
    fractionConsumed: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Completion as fraction of the input consumed, from 0.0 (beginning, nothing consumed), to 1.0 (end of the input, entire input consumed).',
      }),
    ),
    position: t.Optional(PositionSchema),
    remainingParallelism: t.Optional(ReportedParallelismSchema),
  },
  { description: 'A progress measurement of a WorkItem by a worker.' },
)

export const ApproximateSplitRequestSchema = t.Object(
  {
    fractionConsumed: t.Optional(
      t.Number({
        format: 'double',
        description:
          'A fraction at which to split the work item, from 0.0 (beginning of the input) to 1.0 (end of the input).',
      }),
    ),
    fractionOfRemainder: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The fraction of the remainder of work to split the work item at, from 0.0 (split at the current position) to 1.0 (end of the input).',
      }),
    ),
    position: t.Optional(PositionSchema),
  },
  { description: 'A suggestion by the service to the worker to dynamically split the WorkItem.' },
)

export const ParameterSchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'Key or name for this parameter.' })),
    value: t.Optional(t.Unknown()),
  },
  { description: 'Structured data associated with this message.' },
)

export const StructuredMessageSchema = t.Object(
  {
    messageKey: t.Optional(
      t.String({
        description:
          'Identifier for this message type. Used by external systems to internationalize or personalize message.',
      }),
    ),
    messageText: t.Optional(t.String({ description: 'Human-readable version of message.' })),
    parameters: t.Optional(
      t.Array(ParameterSchema, {
        description: 'The structured data associated with this message.',
      }),
    ),
  },
  {
    description:
      'A rich message format, including a human readable string, a key for identifying the message, and structured data associated with the message for programmatic consumption.',
  },
)

export const AutoscalingEventSchema = t.Object(
  {
    currentNumWorkers: t.Optional(
      t.String({ description: 'The current number of workers the job has.' }),
    ),
    description: t.Optional(StructuredMessageSchema),
    eventType: t.Optional(
      t.UnionEnum(
        [
          'TYPE_UNKNOWN',
          'TARGET_NUM_WORKERS_CHANGED',
          'CURRENT_NUM_WORKERS_CHANGED',
          'ACTUATION_FAILURE',
          'NO_CHANGE',
        ],
        { description: 'The type of autoscaling event to report.', default: undefined },
      ),
    ),
    targetNumWorkers: t.Optional(
      t.String({
        description: 'The target number of workers the worker pool wants to resize to use.',
      }),
    ),
    time: t.Optional(
      t.String({
        description:
          'The time this event was emitted to indicate a new target or current num_workers value.',
      }),
    ),
    workerPool: t.Optional(
      t.String({
        description: 'A short and friendly name for the worker pool this event refers to.',
      }),
    ),
  },
  {
    description:
      'A structured message reporting an autoscaling decision made by the Dataflow service.',
  },
)

export const AutoscalingSettingsSchema = t.Object(
  {
    algorithm: t.Optional(
      t.UnionEnum(
        [
          'AUTOSCALING_ALGORITHM_UNKNOWN',
          'AUTOSCALING_ALGORITHM_NONE',
          'AUTOSCALING_ALGORITHM_BASIC',
        ],
        { description: 'The algorithm to use for autoscaling.', default: undefined },
      ),
    ),
    maxNumWorkers: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of workers to cap scaling at.',
      }),
    ),
  },
  { description: 'Settings for WorkerPool autoscaling.' },
)

export const BigQueryIODetailsSchema = t.Object(
  {
    dataset: t.Optional(t.String({ description: 'Dataset accessed in the connection.' })),
    projectId: t.Optional(t.String({ description: 'Project accessed in the connection.' })),
    query: t.Optional(t.String({ description: 'Query used to access data in the connection.' })),
    table: t.Optional(t.String({ description: 'Table accessed in the connection.' })),
  },
  { description: 'Metadata for a BigQuery connector used by the job.' },
)

export const BigTableIODetailsSchema = t.Object(
  {
    instanceId: t.Optional(t.String({ description: 'InstanceId accessed in the connection.' })),
    projectId: t.Optional(t.String({ description: 'ProjectId accessed in the connection.' })),
    tableId: t.Optional(t.String({ description: 'TableId accessed in the connection.' })),
  },
  { description: 'Metadata for a Cloud Bigtable connector used by the job.' },
)

export const CPUTimeSchema = t.Object(
  {
    rate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Average CPU utilization rate (% non-idle cpu / second) since previous sample.',
      }),
    ),
    timestamp: t.Optional(t.String({ description: 'Timestamp of the measurement.' })),
    totalMs: t.Optional(
      t.String({
        description:
          'Total active CPU time across all cores (ie., non-idle) in milliseconds since start-up.',
      }),
    ),
  },
  { description: 'Modeled after information exposed by /proc/stat.' },
)

export const ComponentSourceSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Dataflow service generated name for this source.' })),
    originalTransformOrCollection: t.Optional(
      t.String({
        description:
          'User name for the original user transform or collection with which this source is most closely associated.',
      }),
    ),
    userName: t.Optional(
      t.String({
        description: 'Human-readable name for this transform; may be user or system generated.',
      }),
    ),
  },
  { description: 'Description of an interstitial value between transforms in an execution stage.' },
)

export const ComponentTransformSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Dataflow service generated name for this source.' })),
    originalTransform: t.Optional(
      t.String({
        description:
          'User name for the original user transform with which this transform is most closely associated.',
      }),
    ),
    userName: t.Optional(
      t.String({
        description: 'Human-readable name for this transform; may be user or system generated.',
      }),
    ),
  },
  { description: 'Description of a transform executed as part of an execution stage.' },
)

export const CustomSourceLocationSchema = t.Object(
  { stateful: t.Optional(t.Boolean({ description: 'Whether this source is stateful.' })) },
  { description: 'Identifies the location of a custom souce.' },
)

export const PubsubLocationSchema = t.Object(
  {
    dropLateData: t.Optional(
      t.Boolean({ description: 'Indicates whether the pipeline allows late-arriving data.' }),
    ),
    idLabel: t.Optional(
      t.String({
        description:
          'If set, contains a pubsub label from which to extract record ids. If left empty, record deduplication will be strictly best effort.',
      }),
    ),
    subscription: t.Optional(
      t.String({
        description:
          'A pubsub subscription, in the form of "pubsub.googleapis.com/subscriptions//"',
      }),
    ),
    timestampLabel: t.Optional(
      t.String({
        description:
          'If set, contains a pubsub label from which to extract record timestamps. If left empty, record timestamps will be generated upon arrival.',
      }),
    ),
    topic: t.Optional(
      t.String({ description: 'A pubsub topic, in the form of "pubsub.googleapis.com/topics//"' }),
    ),
    trackingSubscription: t.Optional(
      t.String({
        description:
          'If set, specifies the pubsub subscription that will be used for tracking custom time timestamps for watermark estimation.',
      }),
    ),
    withAttributes: t.Optional(
      t.Boolean({
        description: 'If true, then the client has requested to get pubsub attributes.',
      }),
    ),
  },
  {
    description:
      'Identifies a pubsub location to use for transferring data into or out of a streaming Dataflow job.',
  },
)

export const StreamingSideInputLocationSchema = t.Object(
  {
    stateFamily: t.Optional(
      t.String({ description: 'Identifies the state family where this side input is stored.' }),
    ),
    tag: t.Optional(
      t.String({
        description: 'Identifies the particular side input within the streaming Dataflow job.',
      }),
    ),
  },
  { description: 'Identifies the location of a streaming side input.' },
)

export const StreamingStageLocationSchema = t.Object(
  {
    streamId: t.Optional(
      t.String({
        description: 'Identifies the particular stream within the streaming Dataflow job.',
      }),
    ),
  },
  {
    description:
      'Identifies the location of a streaming computation stage, for stage-to-stage communication.',
  },
)

export const StreamLocationSchema = t.Object(
  {
    customSourceLocation: t.Optional(CustomSourceLocationSchema),
    pubsubLocation: t.Optional(PubsubLocationSchema),
    sideInputLocation: t.Optional(StreamingSideInputLocationSchema),
    streamingStageLocation: t.Optional(StreamingStageLocationSchema),
  },
  {
    description:
      'Describes a stream of data, either as input to be processed or as output of a streaming Dataflow job.',
  },
)

export const KeyRangeLocationSchema = t.Object(
  {
    dataDisk: t.Optional(
      t.String({
        description:
          'The name of the data disk where data for this range is stored. This name is local to the Google Cloud Platform project and uniquely identifies the disk within that project, for example "myproject-1014-104817-4c2-harness-0-disk-1".',
      }),
    ),
    deliveryEndpoint: t.Optional(
      t.String({
        description:
          'The physical location of this range assignment to be used for streaming computation cross-worker message delivery.',
      }),
    ),
    deprecatedPersistentDirectory: t.Optional(
      t.String({
        description:
          'DEPRECATED. The location of the persistent state for this range, as a persistent directory in the worker local filesystem.',
      }),
    ),
    end: t.Optional(t.String({ description: 'The end (exclusive) of the key range.' })),
    start: t.Optional(t.String({ description: 'The start (inclusive) of the key range.' })),
  },
  {
    description:
      'Location information for a specific key-range of a sharded computation. Currently we only support UTF-8 character splits to simplify encoding into JSON.',
  },
)

export const StateFamilyConfigSchema = t.Object(
  {
    isRead: t.Optional(
      t.Boolean({ description: 'If true, this family corresponds to a read operation.' }),
    ),
    stateFamily: t.Optional(t.String({ description: 'The state family value.' })),
  },
  { description: 'State family configuration.' },
)

export const ComputationTopologySchema = t.Object(
  {
    computationId: t.Optional(t.String({ description: 'The ID of the computation.' })),
    inputs: t.Optional(
      t.Array(StreamLocationSchema, { description: 'The inputs to the computation.' }),
    ),
    keyRanges: t.Optional(
      t.Array(KeyRangeLocationSchema, {
        description: 'The key ranges processed by the computation.',
      }),
    ),
    outputs: t.Optional(
      t.Array(StreamLocationSchema, { description: 'The outputs from the computation.' }),
    ),
    stateFamilies: t.Optional(
      t.Array(StateFamilyConfigSchema, { description: 'The state family values.' }),
    ),
    systemStageName: t.Optional(t.String({ description: 'The system stage name.' })),
  },
  { description: 'All configuration data for a particular Computation.' },
)

export const FlexTemplateRuntimeEnvironmentSchema = t.Object(
  {
    additionalExperiments: t.Optional(
      t.Array(t.String(), { description: 'Additional experiment flags for the job.' }),
    ),
    additionalUserLabels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Additional user labels to be specified for the job. Keys and values must follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) page. An object containing a list of "key": value pairs. Example: { "name": "wrench", "mass": "1kg", "count": "3" }.',
      }),
    ),
    autoscalingAlgorithm: t.Optional(
      t.UnionEnum(
        [
          'AUTOSCALING_ALGORITHM_UNKNOWN',
          'AUTOSCALING_ALGORITHM_NONE',
          'AUTOSCALING_ALGORITHM_BASIC',
        ],
        { description: 'The algorithm to use for autoscaling', default: undefined },
      ),
    ),
    diskSizeGb: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Worker disk size, in gigabytes.',
      }),
    ),
    dumpHeapOnOom: t.Optional(
      t.Boolean({
        description:
          'If true, when processing time is spent almost entirely on garbage collection (GC), saves a heap dump before ending the thread or process. If false, ends the thread or process without saving a heap dump. Does not save a heap dump when the Java Virtual Machine (JVM) has an out of memory error during processing. The location of the heap file is either echoed back to the user, or the user is given the opportunity to download the heap file.',
      }),
    ),
    enableLauncherVmSerialPortLogging: t.Optional(
      t.Boolean({
        description: 'If true serial port logging will be enabled for the launcher VM.',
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
    launcherMachineType: t.Optional(
      t.String({
        description: 'The machine type to use for launching the job. The default is n1-standard-1.',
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
          'The maximum number of Google Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000.',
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
        description: 'The initial number of Google Compute Engine instances for the job.',
      }),
    ),
    saveHeapDumpsToGcsPath: t.Optional(
      t.String({
        description:
          'Cloud Storage bucket (directory) to upload heap dumps to. Enabling this field implies that `dump_heap_on_oom` is set to true.',
      }),
    ),
    sdkContainerImage: t.Optional(
      t.String({
        description:
          "Docker registry location of container image to use for the 'worker harness. Default is the container for the version of the SDK. Note this field is only valid for portable pipelines.",
      }),
    ),
    serviceAccountEmail: t.Optional(
      t.String({ description: 'The email address of the service account to run the job as.' }),
    ),
    stagingLocation: t.Optional(
      t.String({
        description:
          'The Cloud Storage path for staging local files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
      }),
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
  { description: 'The environment values to be set at runtime for flex template.' },
)

export const ParameterMetadataSchema = t.Object(
  {
    customMetadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Optional. Additional metadata for describing this parameter.',
      }),
    ),
    groupName: t.Optional(
      t.String({
        description:
          'Optional. Specifies a group name for this parameter to be rendered under. Group header text will be rendered exactly as specified in this field. Only considered when parent_name is NOT provided.',
      }),
    ),
    helpText: t.Optional(
      t.String({ description: 'Required. The help text to display for the parameter.' }),
    ),
    isOptional: t.Optional(
      t.Boolean({ description: 'Optional. Whether the parameter is optional. Defaults to false.' }),
    ),
    label: t.Optional(
      t.String({ description: 'Required. The label to display for the parameter.' }),
    ),
    name: t.Optional(t.String({ description: 'Required. The name of the parameter.' })),
    paramType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Optional. The type of the parameter. Used for selecting input picker.',
          default: undefined,
        },
      ),
    ),
    parentName: t.Optional(
      t.String({
        description:
          "Optional. Specifies the name of the parent parameter. Used in conjunction with 'parent_trigger_values' to make this parameter conditional (will only be rendered conditionally). Should be mappable to a ParameterMetadata.name field.",
      }),
    ),
    parentTriggerValues: t.Optional(
      t.Array(t.String(), {
        description:
          "Optional. The value(s) of the 'parent_name' parameter which will trigger this parameter to be shown. If left empty, ANY non-empty value in parent_name will trigger this parameter to be shown. Only considered when this parameter is conditional (when 'parent_name' has been provided).",
      }),
    ),
    regexes: t.Optional(
      t.Array(t.String(), { description: 'Optional. Regexes that the parameter must match.' }),
    ),
  },
  { description: 'Metadata for a specific parameter.' },
)

export const TemplateMetadataSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Optional. A description of the template.' })),
    name: t.Optional(t.String({ description: 'Required. The name of the template.' })),
    parameters: t.Optional(
      t.Array(ParameterMetadataSchema, { description: 'The parameters for the template.' }),
    ),
  },
  { description: 'Metadata describing a template.' },
)

export const SDKInfoSchema = t.Object(
  {
    language: t.Optional(
      t.UnionEnum(['UNKNOWN', 'JAVA', 'PYTHON', 'GO'], {
        description: 'Required. The SDK Language.',
        default: undefined,
      }),
    ),
    version: t.Optional(t.String({ description: 'Optional. The SDK version.' })),
  },
  { description: 'SDK Information.' },
)

export const ContainerSpecSchema = t.Object(
  {
    defaultEnvironment: t.Optional(FlexTemplateRuntimeEnvironmentSchema),
    image: t.Optional(
      t.String({
        description: 'Name of the docker container image. E.g., gcr.io/project/some-image',
      }),
    ),
    imageRepositoryCertPath: t.Optional(
      t.String({
        description: 'Cloud Storage path to self-signed certificate of private registry.',
      }),
    ),
    imageRepositoryPasswordSecretId: t.Optional(
      t.String({
        description: 'Secret Manager secret id for password to authenticate to private registry.',
      }),
    ),
    imageRepositoryUsernameSecretId: t.Optional(
      t.String({
        description: 'Secret Manager secret id for username to authenticate to private registry.',
      }),
    ),
    metadata: t.Optional(TemplateMetadataSchema),
    sdkInfo: t.Optional(SDKInfoSchema),
  },
  { description: 'Container Spec.' },
)

export const CounterMetadataSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Human-readable description of the counter semantics.' }),
    ),
    kind: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Counter aggregation kind.', default: undefined },
      ),
    ),
    otherUnits: t.Optional(t.String({ description: 'A string referring to the unit type.' })),
    standardUnits: t.Optional(
      t.UnionEnum(
        [
          'BYTES',
          'BYTES_PER_SEC',
          'MILLISECONDS',
          'MICROSECONDS',
          'NANOSECONDS',
          'TIMESTAMP_MSEC',
          'TIMESTAMP_USEC',
          'TIMESTAMP_NSEC',
        ],
        { description: 'System defined Units, see above enum.', default: undefined },
      ),
    ),
  },
  { description: 'CounterMetadata includes all static non-name non-value counter attributes.' },
)

export const CounterStructuredNameSchema = t.Object(
  {
    componentStepName: t.Optional(
      t.String({ description: 'Name of the optimized step being executed by the workers.' }),
    ),
    executionStepName: t.Optional(
      t.String({
        description: 'Name of the stage. An execution step contains multiple component steps.',
      }),
    ),
    inputIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Index of an input collection that's being read from/written to as a side input. The index identifies a step's side inputs starting by 1 (e.g. the first side input has input_index 1, the third has input_index 3). Side inputs are identified by a pair of (original_step_name, input_index). This field helps uniquely identify them.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Counter name. Not necessarily globally-unique, but unique within the context of the other fields. Required.',
      }),
    ),
    origin: t.Optional(
      t.UnionEnum(['SYSTEM', 'USER'], {
        description: 'One of the standard Origins defined above.',
        default: undefined,
      }),
    ),
    originNamespace: t.Optional(
      t.String({
        description: "A string containing a more specific namespace of the counter's origin.",
      }),
    ),
    originalRequestingStepName: t.Optional(
      t.String({
        description:
          'The step name requesting an operation, such as GBK. I.e. the ParDo causing a read/write from shuffle to occur, or a read from side inputs.',
      }),
    ),
    originalStepName: t.Optional(
      t.String({
        description:
          "System generated name of the original step in the user's graph, before optimization.",
      }),
    ),
    portion: t.Optional(
      t.UnionEnum(['ALL', 'KEY', 'VALUE'], {
        description: 'Portion of this counter, either key or value.',
        default: undefined,
      }),
    ),
    workerId: t.Optional(t.String({ description: 'ID of a particular worker.' })),
  },
  {
    description:
      'Identifies a counter within a per-job namespace. Counters whose structured names are the same get merged into a single value for the job.',
  },
)

export const CounterStructuredNameAndMetadataSchema = t.Object(
  { metadata: t.Optional(CounterMetadataSchema), name: t.Optional(CounterStructuredNameSchema) },
  {
    description:
      'A single message which encapsulates structured name and metadata for a given counter.',
  },
)

export const SplitInt64Schema = t.Object(
  {
    highBits: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The high order bits, including the sign: n >> 32.',
      }),
    ),
    lowBits: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The low order bits: n & 0xffffffff.',
      }),
    ),
  },
  {
    description:
      'A representation of an int64, n, that is immune to precision loss when encoded in JSON.',
  },
)

export const HistogramSchema = t.Object(
  {
    bucketCounts: t.Optional(
      t.Array(t.String(), {
        description:
          'Counts of values in each bucket. For efficiency, prefix and trailing buckets with count = 0 are elided. Buckets can store the full range of values of an unsigned long, with ULLONG_MAX falling into the 59th bucket with range [1e19, 2e19).',
      }),
    ),
    firstBucketOffset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Starting index of first stored bucket. The non-inclusive upper-bound of the ith bucket is given by: pow(10,(i-first_bucket_offset)/3) * (1,2,5)[(i-first_bucket_offset)%3]',
      }),
    ),
  },
  {
    description:
      'Histogram of value counts for a distribution. Buckets have an inclusive lower bound and exclusive upper bound and use "1,2,5 bucketing": The first bucket range is from [0,1) and all subsequent bucket boundaries are powers of ten multiplied by 1, 2, or 5. Thus, bucket boundaries are 0, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, ... Negative values are not supported.',
  },
)

export const DistributionUpdateSchema = t.Object(
  {
    count: t.Optional(SplitInt64Schema),
    histogram: t.Optional(HistogramSchema),
    max: t.Optional(SplitInt64Schema),
    min: t.Optional(SplitInt64Schema),
    sum: t.Optional(SplitInt64Schema),
    sumOfSquares: t.Optional(
      t.Number({
        format: 'double',
        description: 'Use a double since the sum of squares is likely to overflow int64.',
      }),
    ),
  },
  { description: 'A metric value representing a distribution.' },
)

export const FloatingPointListSchema = t.Object(
  {
    elements: t.Optional(
      t.Array(t.Number({ format: 'double' }), { description: 'Elements of the list.' }),
    ),
  },
  { description: 'A metric value representing a list of floating point numbers.' },
)

export const FloatingPointMeanSchema = t.Object(
  {
    count: t.Optional(SplitInt64Schema),
    sum: t.Optional(
      t.Number({ format: 'double', description: 'The sum of all values being aggregated.' }),
    ),
  },
  { description: 'A representation of a floating point mean metric contribution.' },
)

export const IntegerGaugeSchema = t.Object(
  {
    timestamp: t.Optional(
      t.String({
        description: 'The time at which this value was measured. Measured as msecs from epoch.',
      }),
    ),
    value: t.Optional(SplitInt64Schema),
  },
  { description: 'A metric value representing temporal values of a variable.' },
)

export const IntegerListSchema = t.Object(
  { elements: t.Optional(t.Array(SplitInt64Schema, { description: 'Elements of the list.' })) },
  { description: 'A metric value representing a list of integers.' },
)

export const IntegerMeanSchema = t.Object(
  { count: t.Optional(SplitInt64Schema), sum: t.Optional(SplitInt64Schema) },
  { description: 'A representation of an integer mean metric contribution.' },
)

export const NameAndKindSchema = t.Object(
  {
    kind: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Counter aggregation kind.', default: undefined },
      ),
    ),
    name: t.Optional(t.String({ description: 'Name of the counter.' })),
  },
  { description: 'Basic metadata about a counter.' },
)

export const StringListSchema = t.Object(
  { elements: t.Optional(t.Array(t.String(), { description: 'Elements of the list.' })) },
  { description: 'A metric value representing a list of strings.' },
)

export const CounterUpdateSchema = t.Object(
  {
    boolean: t.Optional(t.Boolean({ description: 'Boolean value for And, Or.' })),
    cumulative: t.Optional(
      t.Boolean({
        description:
          'True if this counter is reported as the total cumulative aggregate value accumulated since the worker started working on this WorkItem. By default this is false, indicating that this counter is reported as a delta.',
      }),
    ),
    distribution: t.Optional(DistributionUpdateSchema),
    floatingPoint: t.Optional(
      t.Number({ format: 'double', description: 'Floating point value for Sum, Max, Min.' }),
    ),
    floatingPointList: t.Optional(FloatingPointListSchema),
    floatingPointMean: t.Optional(FloatingPointMeanSchema),
    integer: t.Optional(SplitInt64Schema),
    integerGauge: t.Optional(IntegerGaugeSchema),
    integerList: t.Optional(IntegerListSchema),
    integerMean: t.Optional(IntegerMeanSchema),
    internal: t.Optional(t.Unknown()),
    nameAndKind: t.Optional(NameAndKindSchema),
    shortId: t.Optional(
      t.String({
        description:
          'The service-generated short identifier for this counter. The short_id -> (name, metadata) mapping is constant for the lifetime of a job.',
      }),
    ),
    stringList: t.Optional(StringListSchema),
    structuredNameAndMetadata: t.Optional(CounterStructuredNameAndMetadataSchema),
  },
  { description: 'An update to a Counter sent from a worker.' },
)

export const RuntimeEnvironmentSchema = t.Object(
  {
    additionalExperiments: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. Additional experiment flags for the job, specified with the `--experiments` option.',
      }),
    ),
    additionalUserLabels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. Additional user labels to be specified for the job. Keys and values should follow the restrictions specified in the [labeling restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) page. An object containing a list of "key": value pairs. Example: { "name": "wrench", "mass": "1kg", "count": "3" }.',
      }),
    ),
    bypassTempDirValidation: t.Optional(
      t.Boolean({
        description:
          "Optional. Whether to bypass the safety checks for the job's temporary directory. Use with caution.",
      }),
    ),
    enableStreamingEngine: t.Optional(
      t.Boolean({ description: 'Optional. Whether to enable Streaming Engine for the job.' }),
    ),
    ipConfiguration: t.Optional(
      t.UnionEnum(['WORKER_IP_UNSPECIFIED', 'WORKER_IP_PUBLIC', 'WORKER_IP_PRIVATE'], {
        description: 'Optional. Configuration for VM IPs.',
        default: undefined,
      }),
    ),
    kmsKeyName: t.Optional(
      t.String({
        description:
          'Optional. Name for the Cloud KMS key for the job. Key format is: projects//locations//keyRings//cryptoKeys/',
      }),
    ),
    machineType: t.Optional(
      t.String({
        description:
          'Optional. The machine type to use for the job. Defaults to the value from the template if not specified.',
      }),
    ),
    maxWorkers: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The maximum number of Google Compute Engine instances to be made available to your pipeline during execution, from 1 to 1000. The default value is 1.',
      }),
    ),
    network: t.Optional(
      t.String({
        description:
          'Optional. Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
      }),
    ),
    numWorkers: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The initial number of Google Compute Engine instances for the job. The default value is 11.',
      }),
    ),
    serviceAccountEmail: t.Optional(
      t.String({
        description: 'Optional. The email address of the service account to run the job as.',
      }),
    ),
    subnetwork: t.Optional(
      t.String({
        description:
          'Optional. Subnetwork to which VMs will be assigned, if desired. You can specify a subnetwork using either a complete URL or an abbreviated path. Expected to be of the form "https://www.googleapis.com/compute/v1/projects/HOST_PROJECT_ID/regions/REGION/subnetworks/SUBNETWORK" or "regions/REGION/subnetworks/SUBNETWORK". If the subnetwork is located in a Shared VPC network, you must use the complete URL.',
      }),
    ),
    tempLocation: t.Optional(
      t.String({
        description:
          'Required. The Cloud Storage path to use for temporary files. Must be a valid Cloud Storage URL, beginning with `gs://`.',
      }),
    ),
    workerRegion: t.Optional(
      t.String({
        description:
          'Required. The Compute Engine region (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1". Mutually exclusive with worker_zone. If neither worker_region nor worker_zone is specified, default to the control plane\'s region.',
      }),
    ),
    workerZone: t.Optional(
      t.String({
        description:
          'Optional. The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane\'s region is chosen based on available capacity. If both `worker_zone` and `zone` are set, `worker_zone` takes precedence.',
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'Optional. The Compute Engine [availability zone](https://cloud.google.com/compute/docs/regions-zones/regions-zones) for launching worker instances to run your pipeline. In the future, worker_zone will take precedence.',
      }),
    ),
  },
  { description: 'The environment values to set at runtime.' },
)

export const CreateJobFromTemplateRequestSchema = t.Object(
  {
    environment: t.Optional(RuntimeEnvironmentSchema),
    gcsPath: t.Optional(
      t.String({
        description:
          'Required. A Cloud Storage path to the template from which to create the job. Must be a valid Cloud Storage URL, beginning with `gs://`.',
      }),
    ),
    jobName: t.Optional(
      t.String({ description: 'Required. The job name to use for the created job.' }),
    ),
    location: t.Optional(
      t.String({
        description:
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) to which to direct the request.',
      }),
    ),
    parameters: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'The runtime parameters to pass to the job.',
      }),
    ),
  },
  { description: 'A request to create a Cloud Dataflow job from a template.' },
)

export const DataDiskAssignmentSchema = t.Object(
  {
    dataDisks: t.Optional(
      t.Array(t.String(), {
        description:
          'Mounted data disks. The order is important a data disk\'s 0-based index in this list defines which persistent directory the disk is mounted to, for example the list of { "myproject-1014-104817-4c2-harness-0-disk-0" }, { "myproject-1014-104817-4c2-harness-0-disk-1" }.',
      }),
    ),
    vmInstance: t.Optional(
      t.String({
        description:
          'VM instance name the data disks mounted to, for example "myproject-1014-104817-4c2-harness-0".',
      }),
    ),
  },
  { description: 'Data disk assignment for a given VM instance.' },
)

export const DatastoreIODetailsSchema = t.Object(
  {
    namespace: t.Optional(t.String({ description: 'Namespace used in the connection.' })),
    projectId: t.Optional(t.String({ description: 'ProjectId accessed in the connection.' })),
  },
  { description: 'Metadata for a Datastore connector used by the job.' },
)

export const DebugOptionsSchema = t.Object(
  {
    enableHotKeyLogging: t.Optional(
      t.Boolean({
        description:
          "When true, enables the logging of the literal hot key to the user's Cloud Logging.",
      }),
    ),
  },
  { description: 'Describes any options that have an effect on the debugging of pipelines.' },
)

export const DeleteSnapshotResponseSchema = t.Object(
  {},
  { description: 'Response from deleting a snapshot.' },
)

export const SourceMetadataSchema = t.Object(
  {
    estimatedSizeBytes: t.Optional(
      t.String({
        description:
          'An estimate of the total size (in bytes) of the data that would be read from this source. This estimate is in terms of external storage size, before any decompression or other processing done by the reader.',
      }),
    ),
    infinite: t.Optional(
      t.Boolean({
        description:
          'Specifies that the size of this source is known to be infinite (this is a streaming source).',
      }),
    ),
    producesSortedKeys: t.Optional(
      t.Boolean({
        description:
          'Whether this source is known to produce key/value pairs with the (encoded) keys in lexicographically sorted order.',
      }),
    ),
  },
  {
    description:
      'Metadata about a Source useful for automatically optimizing and tuning the pipeline, etc.',
  },
)

export const SourceSchema = t.Object(
  {
    baseSpecs: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'While splitting, sources may specify the produced bundles as differences against another source, in order to save backend-side memory and allow bigger jobs. For details, see SourceSplitRequest. To support this use case, the full set of parameters of the source is logically obtained by taking the latest explicitly specified value of each parameter in the order: base_specs (later items win), spec (overrides anything in base_specs).',
      }),
    ),
    codec: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'The codec to use to decode data read from the source.',
      }),
    ),
    doesNotNeedSplitting: t.Optional(
      t.Boolean({
        description:
          "Setting this value to true hints to the framework that the source doesn't need splitting, and using SourceSplitRequest on it would yield SOURCE_SPLIT_OUTCOME_USE_CURRENT. E.g. a file splitter may set this to true when splitting a single file into a set of byte ranges of appropriate size, and set this to false when splitting a filepattern into individual files. However, for efficiency, a file splitter may decide to produce file subranges directly from the filepattern to avoid a splitting round-trip. See SourceSplitRequest for an overview of the splitting process. This field is meaningful only in the Source objects populated by the user (e.g. when filling in a DerivedSource). Source objects supplied by the framework to the user don't have this field populated.",
      }),
    ),
    metadata: t.Optional(SourceMetadataSchema),
    spec: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'The source to read from, plus its parameters.',
      }),
    ),
  },
  { description: 'A source that records can be read and decoded from.' },
)

export const DerivedSourceSchema = t.Object(
  {
    derivationMode: t.Optional(
      t.UnionEnum(
        [
          'SOURCE_DERIVATION_MODE_UNKNOWN',
          'SOURCE_DERIVATION_MODE_INDEPENDENT',
          'SOURCE_DERIVATION_MODE_CHILD_OF_CURRENT',
          'SOURCE_DERIVATION_MODE_SIBLING_OF_CURRENT',
        ],
        { description: 'What source to base the produced source on (if any).', default: undefined },
      ),
    ),
    source: t.Optional(SourceSchema),
  },
  {
    description:
      'Specification of one of the bundles produced as a result of splitting a Source (e.g. when executing a SourceSplitRequest, or when splitting an active task using WorkItemStatus.dynamic_source_split), relative to the source being split.',
  },
)

export const DiskSchema = t.Object(
  {
    diskType: t.Optional(
      t.String({
        description:
          'Disk storage type, as defined by Google Compute Engine. This must be a disk type appropriate to the project and zone in which the workers will run. If unknown or unspecified, the service will attempt to choose a reasonable default. For example, the standard persistent disk type is a resource name typically ending in "pd-standard". If SSD persistent disks are available, the resource name typically ends with "pd-ssd". The actual valid values are defined the Google Compute Engine API, not by the Cloud Dataflow API; consult the Google Compute Engine documentation for more information about determining the set of available disk types for a particular project and zone. Google Compute Engine Disk types are local to a particular project in a particular zone, and so the resource name will typically look something like this: compute.googleapis.com/projects/project-id/zones/zone/diskTypes/pd-standard',
      }),
    ),
    mountPoint: t.Optional(t.String({ description: 'Directory in a VM where disk is mounted.' })),
    sizeGb: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Size of disk in GB. If zero or unspecified, the service will attempt to choose a reasonable default.',
      }),
    ),
  },
  { description: 'Describes the data disk used by a workflow job.' },
)

export const DisplayDataSchema = t.Object(
  {
    boolValue: t.Optional(
      t.Boolean({ description: 'Contains value if the data is of a boolean type.' }),
    ),
    durationValue: t.Optional(
      t.String({ description: 'Contains value if the data is of duration type.' }),
    ),
    floatValue: t.Optional(
      t.Number({ format: 'float', description: 'Contains value if the data is of float type.' }),
    ),
    int64Value: t.Optional(
      t.String({ description: 'Contains value if the data is of int64 type.' }),
    ),
    javaClassValue: t.Optional(
      t.String({ description: 'Contains value if the data is of java class type.' }),
    ),
    key: t.Optional(
      t.String({
        description:
          'The key identifying the display data. This is intended to be used as a label for the display data when viewed in a dax monitoring system.',
      }),
    ),
    label: t.Optional(
      t.String({ description: 'An optional label to display in a dax UI for the element.' }),
    ),
    namespace: t.Optional(
      t.String({
        description:
          'The namespace for the key. This is usually a class name or programming language namespace (i.e. python module) which defines the display data. This allows a dax monitoring system to specially handle the data and perform custom rendering.',
      }),
    ),
    shortStrValue: t.Optional(
      t.String({
        description:
          'A possible additional shorter value to display. For example a java_class_name_value of com.mypackage.MyDoFn will be stored with MyDoFn as the short_str_value and com.mypackage.MyDoFn as the java_class_name value. short_str_value can be displayed and java_class_name_value will be displayed as a tooltip.',
      }),
    ),
    strValue: t.Optional(
      t.String({ description: 'Contains value if the data is of string type.' }),
    ),
    timestampValue: t.Optional(
      t.String({ description: 'Contains value if the data is of timestamp type.' }),
    ),
    url: t.Optional(t.String({ description: 'An optional full URL.' })),
  },
  { description: 'Data provided with a pipeline or transform to provide descriptive info.' },
)

export const DynamicSourceSplitSchema = t.Object(
  { primary: t.Optional(DerivedSourceSchema), residual: t.Optional(DerivedSourceSchema) },
  {
    description:
      "When a task splits using WorkItemStatus.dynamic_source_split, this message describes the two parts of the split relative to the description of the current task's input.",
  },
)

export const PackageSchema = t.Object(
  {
    location: t.Optional(
      t.String({
        description:
          'The resource to read the package from. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket} bucket.storage.googleapis.com/',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the package.' })),
  },
  {
    description:
      "The packages that must be installed in order for a worker to run the steps of the Cloud Dataflow job that will be assigned to its worker pool. This is the mechanism by which the Cloud Dataflow SDK causes code to be loaded onto the workers. For example, the Cloud Dataflow Java SDK might use this to install jars containing the user's code and all of the various dependencies (libraries, data files, etc.) required in order for that code to run.",
  },
)

export const SdkHarnessContainerImageSchema = t.Object(
  {
    capabilities: t.Optional(
      t.Array(t.String(), {
        description:
          'The set of capabilities enumerated in the above Environment proto. See also [beam_runner_api.proto](https://github.com/apache/beam/blob/master/model/pipeline/src/main/proto/org/apache/beam/model/pipeline/v1/beam_runner_api.proto)',
      }),
    ),
    containerImage: t.Optional(
      t.String({
        description: 'A docker container image that resides in Google Container Registry.',
      }),
    ),
    environmentId: t.Optional(
      t.String({
        description:
          'Environment ID for the Beam runner API proto Environment that corresponds to the current SDK Harness.',
      }),
    ),
    useSingleCorePerContainer: t.Optional(
      t.Boolean({
        description:
          'If true, recommends the Dataflow service to use only one core per SDK container instance with this image. If false (or unset) recommends using more than one core per SDK container instance with this image for efficiency. Note that Dataflow service may choose to override this property if needed.',
      }),
    ),
  },
  { description: 'Defines an SDK harness container for executing Dataflow pipelines.' },
)

export const WorkerSettingsSchema = t.Object(
  {
    baseUrl: t.Optional(
      t.String({
        description:
          'The base URL for accessing Google Cloud APIs. When workers access Google Cloud APIs, they logically do so via relative URLs. If this field is specified, it supplies the base URL to use for resolving these relative URLs. The normative algorithm used is defined by RFC 1808, "Relative Uniform Resource Locators". If not specified, the default value is "http://www.googleapis.com/"',
      }),
    ),
    reportingEnabled: t.Optional(
      t.Boolean({ description: 'Whether to send work progress updates to the service.' }),
    ),
    servicePath: t.Optional(
      t.String({
        description:
          'The Cloud Dataflow service path relative to the root URL, for example, "dataflow/v1b3/projects".',
      }),
    ),
    shuffleServicePath: t.Optional(
      t.String({
        description:
          'The Shuffle service path relative to the root URL, for example, "shuffle/v1beta1".',
      }),
    ),
    tempStoragePrefix: t.Optional(
      t.String({
        description:
          'The prefix of the resources the system should use for temporary storage. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
      }),
    ),
    workerId: t.Optional(t.String({ description: 'The ID of the worker running this pipeline.' })),
  },
  { description: 'Provides data to pass through to the worker harness.' },
)

export const TaskRunnerSettingsSchema = t.Object(
  {
    alsologtostderr: t.Optional(
      t.Boolean({ description: 'Whether to also send taskrunner log info to stderr.' }),
    ),
    baseTaskDir: t.Optional(
      t.String({ description: 'The location on the worker for task-specific subdirectories.' }),
    ),
    baseUrl: t.Optional(
      t.String({
        description:
          'The base URL for the taskrunner to use when accessing Google Cloud APIs. When workers access Google Cloud APIs, they logically do so via relative URLs. If this field is specified, it supplies the base URL to use for resolving these relative URLs. The normative algorithm used is defined by RFC 1808, "Relative Uniform Resource Locators". If not specified, the default value is "http://www.googleapis.com/"',
      }),
    ),
    commandlinesFileName: t.Optional(
      t.String({ description: 'The file to store preprocessing commands in.' }),
    ),
    continueOnException: t.Optional(
      t.Boolean({ description: 'Whether to continue taskrunner if an exception is hit.' }),
    ),
    dataflowApiVersion: t.Optional(
      t.String({ description: 'The API version of endpoint, e.g. "v1b3"' }),
    ),
    harnessCommand: t.Optional(
      t.String({ description: 'The command to launch the worker harness.' }),
    ),
    languageHint: t.Optional(t.String({ description: 'The suggested backend language.' })),
    logDir: t.Optional(t.String({ description: 'The directory on the VM to store logs.' })),
    logToSerialconsole: t.Optional(
      t.Boolean({
        description:
          'Whether to send taskrunner log info to Google Compute Engine VM serial console.',
      }),
    ),
    logUploadLocation: t.Optional(
      t.String({
        description:
          'Indicates where to put logs. If this is not specified, the logs will not be uploaded. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
      }),
    ),
    oauthScopes: t.Optional(
      t.Array(t.String(), {
        description:
          'The OAuth2 scopes to be requested by the taskrunner in order to access the Cloud Dataflow API.',
      }),
    ),
    parallelWorkerSettings: t.Optional(WorkerSettingsSchema),
    streamingWorkerMainClass: t.Optional(
      t.String({ description: 'The streaming worker main class name.' }),
    ),
    taskGroup: t.Optional(
      t.String({
        description:
          'The UNIX group ID on the worker VM to use for tasks launched by taskrunner; e.g. "wheel".',
      }),
    ),
    taskUser: t.Optional(
      t.String({
        description:
          'The UNIX user ID on the worker VM to use for tasks launched by taskrunner; e.g. "root".',
      }),
    ),
    tempStoragePrefix: t.Optional(
      t.String({
        description:
          'The prefix of the resources the taskrunner should use for temporary storage. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
      }),
    ),
    vmId: t.Optional(t.String({ description: 'The ID string of the VM.' })),
    workflowFileName: t.Optional(t.String({ description: 'The file to store the workflow in.' })),
  },
  { description: 'Taskrunner configuration settings.' },
)

export const WorkerPoolSchema = t.Object(
  {
    autoscalingSettings: t.Optional(AutoscalingSettingsSchema),
    dataDisks: t.Optional(
      t.Array(DiskSchema, { description: 'Data disks that are used by a VM in this workflow.' }),
    ),
    defaultPackageSet: t.Optional(
      t.UnionEnum(
        [
          'DEFAULT_PACKAGE_SET_UNKNOWN',
          'DEFAULT_PACKAGE_SET_NONE',
          'DEFAULT_PACKAGE_SET_JAVA',
          'DEFAULT_PACKAGE_SET_PYTHON',
        ],
        {
          description:
            'The default package set to install. This allows the service to select a default set of packages which are useful to worker harnesses written in a particular language.',
          default: undefined,
        },
      ),
    ),
    diskSizeGb: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Size of root disk for VMs, in GB. If zero or unspecified, the service will attempt to choose a reasonable default.',
      }),
    ),
    diskSourceImage: t.Optional(
      t.String({ description: 'Fully qualified source image for disks.' }),
    ),
    diskType: t.Optional(
      t.String({
        description:
          'Type of root disk for VMs. If empty or unspecified, the service will attempt to choose a reasonable default.',
      }),
    ),
    ipConfiguration: t.Optional(
      t.UnionEnum(['WORKER_IP_UNSPECIFIED', 'WORKER_IP_PUBLIC', 'WORKER_IP_PRIVATE'], {
        description: 'Configuration for VM IPs.',
        default: undefined,
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'The kind of the worker pool; currently only `harness` and `shuffle` are supported.',
      }),
    ),
    machineType: t.Optional(
      t.String({
        description:
          'Machine type (e.g. "n1-standard-1"). If empty or unspecified, the service will attempt to choose a reasonable default.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Metadata to set on the Google Compute Engine VMs.',
      }),
    ),
    network: t.Optional(
      t.String({
        description:
          'Network to which VMs will be assigned. If empty or unspecified, the service will use the network "default".',
      }),
    ),
    numThreadsPerWorker: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of threads per worker harness. If empty or unspecified, the service will choose a number of threads (according to the number of cores on the selected machine type for batch, or 1 by convention for streaming).',
      }),
    ),
    numWorkers: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of Google Compute Engine workers in this pool needed to execute the job. If zero or unspecified, the service will attempt to choose a reasonable default.',
      }),
    ),
    onHostMaintenance: t.Optional(
      t.String({
        description:
          'The action to take on host maintenance, as defined by the Google Compute Engine API.',
      }),
    ),
    packages: t.Optional(
      t.Array(PackageSchema, { description: 'Packages to be installed on workers.' }),
    ),
    poolArgs: t.Optional(
      t.Record(t.String(), t.Unknown(), { description: 'Extra arguments for this worker pool.' }),
    ),
    sdkHarnessContainerImages: t.Optional(
      t.Array(SdkHarnessContainerImageSchema, {
        description:
          'Set of SDK harness containers needed to execute this pipeline. This will only be set in the Fn API path. For non-cross-language pipelines this should have only one entry. Cross-language pipelines will have two or more entries.',
      }),
    ),
    subnetwork: t.Optional(
      t.String({
        description:
          'Subnetwork to which VMs will be assigned, if desired. Expected to be of the form "regions/REGION/subnetworks/SUBNETWORK".',
      }),
    ),
    taskrunnerSettings: t.Optional(TaskRunnerSettingsSchema),
    teardownPolicy: t.Optional(
      t.UnionEnum(
        ['TEARDOWN_POLICY_UNKNOWN', 'TEARDOWN_ALWAYS', 'TEARDOWN_ON_SUCCESS', 'TEARDOWN_NEVER'],
        {
          description:
            "Sets the policy for determining when to turndown worker pool. Allowed values are: `TEARDOWN_ALWAYS`, `TEARDOWN_ON_SUCCESS`, and `TEARDOWN_NEVER`. `TEARDOWN_ALWAYS` means workers are always torn down regardless of whether the job succeeds. `TEARDOWN_ON_SUCCESS` means workers are torn down if the job succeeds. `TEARDOWN_NEVER` means the workers are never torn down. If the workers are not torn down by the service, they will continue to run and use Google Compute Engine VM resources in the user's project until they are explicitly terminated by the user. Because of this, Google recommends using the `TEARDOWN_ALWAYS` policy except for small, manually supervised test jobs. If unknown or unspecified, the service will attempt to choose a reasonable default.",
          default: undefined,
        },
      ),
    ),
    workerHarnessContainerImage: t.Optional(
      t.String({
        description:
          'Required. Docker container image that executes the Cloud Dataflow worker harness, residing in Google Container Registry. Deprecated for the Fn API path. Use sdk_harness_container_images instead.',
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'Zone to run the worker pools in. If empty or unspecified, the service will attempt to choose a reasonable default.',
      }),
    ),
  },
  {
    description:
      'Describes one particular pool of Cloud Dataflow workers to be instantiated by the Cloud Dataflow service in order to perform the computations required by a job. Note that a workflow job may use multiple pools, in order to match the various computational requirements of the various stages of the job.',
  },
)

export const EnvironmentSchema = t.Object(
  {
    clusterManagerApiService: t.Optional(
      t.String({
        description:
          'The type of cluster manager API to use. If unknown or unspecified, the service will attempt to choose a reasonable default. This should be in the form of the API service name, e.g. "compute.googleapis.com".',
      }),
    ),
    dataset: t.Optional(
      t.String({
        description:
          'The dataset for the current project where various workflow related tables are stored. The supported resource type is: Google BigQuery: bigquery.googleapis.com/{dataset}',
      }),
    ),
    debugOptions: t.Optional(DebugOptionsSchema),
    experiments: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of experiments to enable. This field should be used for SDK related experiments and not for service related experiments. The proper field for service related experiments is service_options.',
      }),
    ),
    flexResourceSchedulingGoal: t.Optional(
      t.UnionEnum(['FLEXRS_UNSPECIFIED', 'FLEXRS_SPEED_OPTIMIZED', 'FLEXRS_COST_OPTIMIZED'], {
        description: 'Which Flexible Resource Scheduling mode to run in.',
        default: undefined,
      }),
    ),
    internalExperiments: t.Optional(
      t.Record(t.String(), t.Unknown(), { description: 'Experimental settings.' }),
    ),
    sdkPipelineOptions: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The Cloud Dataflow SDK pipeline options specified by the user. These options are passed through the service and are used to recreate the SDK pipeline options on the worker in a language agnostic and platform independent way.',
      }),
    ),
    serviceAccountEmail: t.Optional(
      t.String({
        description: 'Identity to run virtual machines as. Defaults to the default account.',
      }),
    ),
    serviceKmsKeyName: t.Optional(
      t.String({
        description:
          'If set, contains the Cloud KMS key identifier used to encrypt data at rest, AKA a Customer Managed Encryption Key (CMEK). Format: projects/PROJECT_ID/locations/LOCATION/keyRings/KEY_RING/cryptoKeys/KEY',
      }),
    ),
    serviceOptions: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of service options to enable. This field should be used for service related experiments only. These experiments, when graduating to GA, should be replaced by dedicated fields or become default (i.e. always on).',
      }),
    ),
    shuffleMode: t.ReadonlyOptional(
      t.UnionEnum(['SHUFFLE_MODE_UNSPECIFIED', 'VM_BASED', 'SERVICE_BASED'], {
        description: 'Output only. The shuffle mode used for the job.',
        readOnly: true,
        default: undefined,
      }),
    ),
    tempStoragePrefix: t.Optional(
      t.String({
        description:
          'The prefix of the resources the system should use for temporary storage. The system will append the suffix "/temp-{JOBNAME} to this resource prefix, where {JOBNAME} is the value of the job_name field. The resulting bucket and object prefix is used as the prefix of the resources used to store temporary data needed during the job execution. NOTE: This will override the value in taskrunner_settings. The supported resource type is: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
      }),
    ),
    userAgent: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'A description of the process that generated the request.',
      }),
    ),
    version: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'A structure describing which components and their versions of the service are required in order to run the job.',
      }),
    ),
    workerPools: t.Optional(
      t.Array(WorkerPoolSchema, {
        description:
          'The worker pools. At least one "harness" worker pool must be specified in order for the job to have workers.',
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
          'The Compute Engine zone (https://cloud.google.com/compute/docs/regions-zones/regions-zones) in which worker processing should occur, e.g. "us-west1-a". Mutually exclusive with worker_region. If neither worker_region nor worker_zone is specified, a zone in the control plane\'s region is chosen based on available capacity.',
      }),
    ),
  },
  { description: 'Describes the environment in which a Dataflow Job runs.' },
)

export const ExecutionStageStateSchema = t.Object(
  {
    currentStateTime: t.Optional(
      t.String({ description: 'The time at which the stage transitioned to this state.' }),
    ),
    executionStageName: t.Optional(t.String({ description: 'The name of the execution stage.' })),
    executionStageState: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Executions stage states allow the same set of values as JobState.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'A message describing the state of a particular execution stage.' },
)

export const StageSourceSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Dataflow service generated name for this source.' })),
    originalTransformOrCollection: t.Optional(
      t.String({
        description:
          'User name for the original user transform or collection with which this source is most closely associated.',
      }),
    ),
    sizeBytes: t.Optional(t.String({ description: 'Size of the source, if measurable.' })),
    userName: t.Optional(
      t.String({
        description: 'Human-readable name for this source; may be user or system generated.',
      }),
    ),
  },
  { description: 'Description of an input or output of an execution stage.' },
)

export const ExecutionStageSummarySchema = t.Object(
  {
    componentSource: t.Optional(
      t.Array(ComponentSourceSchema, {
        description: 'Collections produced and consumed by component transforms of this stage.',
      }),
    ),
    componentTransform: t.Optional(
      t.Array(ComponentTransformSchema, {
        description: 'Transforms that comprise this execution stage.',
      }),
    ),
    id: t.Optional(t.String({ description: 'Dataflow service generated id for this stage.' })),
    inputSource: t.Optional(
      t.Array(StageSourceSchema, { description: 'Input sources for this stage.' }),
    ),
    kind: t.Optional(
      t.UnionEnum(
        [
          'UNKNOWN_KIND',
          'PAR_DO_KIND',
          'GROUP_BY_KEY_KIND',
          'FLATTEN_KIND',
          'READ_KIND',
          'WRITE_KIND',
          'CONSTANT_KIND',
          'SINGLETON_KIND',
          'SHUFFLE_KIND',
        ],
        { description: 'Type of transform this stage is executing.', default: undefined },
      ),
    ),
    name: t.Optional(t.String({ description: 'Dataflow service generated name for this stage.' })),
    outputSource: t.Optional(
      t.Array(StageSourceSchema, { description: 'Output sources for this stage.' }),
    ),
    prerequisiteStage: t.Optional(
      t.Array(t.String(), {
        description: 'Other stages that must complete before this stage can run.',
      }),
    ),
  },
  {
    description:
      'Description of the composing transforms, names/ids, and input/outputs of a stage of execution. Some composing transforms and sources may have been generated by the Dataflow service during execution planning.',
  },
)

export const FailedLocationSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The name of the [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that failed to respond.',
      }),
    ),
  },
  {
    description:
      'Indicates which [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) failed to respond to a request for data.',
  },
)

export const FileIODetailsSchema = t.Object(
  {
    filePattern: t.Optional(
      t.String({ description: 'File Pattern used to access files by the connector.' }),
    ),
  },
  { description: 'Metadata for a File connector used by the job.' },
)

export const InstructionInputSchema = t.Object(
  {
    outputNum: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The output index (origin zero) within the producer.',
      }),
    ),
    producerInstructionIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The index (origin zero) of the parallel instruction that produces the output to be consumed by this input. This index is relative to the list of instructions in this input's instruction's containing MapTask.",
      }),
    ),
  },
  {
    description:
      'An input of an instruction, as a reference to an output of a producer instruction.',
  },
)

export const FlattenInstructionSchema = t.Object(
  {
    inputs: t.Optional(
      t.Array(InstructionInputSchema, {
        description: 'Describes the inputs to the flatten instruction.',
      }),
    ),
  },
  { description: 'An instruction that copies its inputs (zero or more) to its (single) output.' },
)

export const GetDebugConfigRequestSchema = t.Object(
  {
    componentId: t.Optional(
      t.String({
        description: 'The internal component id for which debug configuration is requested.',
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job specified by job_id.',
      }),
    ),
    workerId: t.Optional(t.String({ description: 'The worker id, i.e., VM hostname.' })),
  },
  { description: 'Request to get updated debug configuration for component.' },
)

export const GetDebugConfigResponseSchema = t.Object(
  {
    config: t.Optional(
      t.String({ description: 'The encoded debug configuration for the requested component.' }),
    ),
  },
  { description: 'Response to a get debug configuration request.' },
)

export const RuntimeMetadataSchema = t.Object(
  {
    parameters: t.Optional(
      t.Array(ParameterMetadataSchema, { description: 'The parameters for the template.' }),
    ),
    sdkInfo: t.Optional(SDKInfoSchema),
  },
  { description: 'RuntimeMetadata describing a runtime environment.' },
)

export const StatusSchema = t.Object(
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

export const GetTemplateResponseSchema = t.Object(
  {
    metadata: t.Optional(TemplateMetadataSchema),
    runtimeMetadata: t.Optional(RuntimeMetadataSchema),
    status: t.Optional(StatusSchema),
    templateType: t.Optional(
      t.UnionEnum(['UNKNOWN', 'LEGACY', 'FLEX'], {
        description: 'Template Type.',
        default: undefined,
      }),
    ),
  },
  { description: 'The response to a GetTemplate request.' },
)

export const HotKeyInfoSchema = t.Object(
  {
    hotKeyAge: t.Optional(
      t.String({ description: 'The age of the hot key measured from when it was first detected.' }),
    ),
    key: t.Optional(
      t.String({
        description:
          'A detected hot key that is causing limited parallelism. This field will be populated only if the following flag is set to true: "--enable_hot_key_logging".',
      }),
    ),
    keyTruncated: t.Optional(
      t.Boolean({
        description:
          'If true, then the above key is truncated and cannot be deserialized. This occurs if the key above is populated and the key size is >5MB.',
      }),
    ),
  },
  { description: 'Information about a hot key.' },
)

export const HotKeyDebuggingInfoSchema = t.Object(
  {
    detectedHotKeys: t.Optional(
      t.Record(t.String(), HotKeyInfoSchema, {
        description: 'Debugging information for each detected hot key. Keyed by a hash of the key.',
      }),
    ),
  },
  { description: 'Information useful for debugging a hot key detection.' },
)

export const HotKeyDetectionSchema = t.Object(
  {
    hotKeyAge: t.Optional(
      t.String({ description: 'The age of the hot key measured from when it was first detected.' }),
    ),
    systemName: t.Optional(
      t.String({
        description:
          'System-defined name of the step containing this hot key. Unique across the workflow.',
      }),
    ),
    userStepName: t.Optional(
      t.String({ description: 'User-provided name of the step that contains this hot key.' }),
    ),
  },
  { description: 'Proto describing a hot key detected on a given WorkItem.' },
)

export const InstructionOutputSchema = t.Object(
  {
    codec: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'The codec to use to encode data being written via this output.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The user-provided name of this output.' })),
    onlyCountKeyBytes: t.Optional(
      t.Boolean({
        description:
          'For system-generated byte and mean byte metrics, certain instructions should only report the key size.',
      }),
    ),
    onlyCountValueBytes: t.Optional(
      t.Boolean({
        description:
          'For system-generated byte and mean byte metrics, certain instructions should only report the value size.',
      }),
    ),
    originalName: t.Optional(
      t.String({
        description:
          'System-defined name for this output in the original workflow graph. Outputs that do not contribute to an original instruction do not set this.',
      }),
    ),
    systemName: t.Optional(
      t.String({ description: 'System-defined name of this output. Unique across the workflow.' }),
    ),
  },
  { description: 'An output of an instruction.' },
)

export const JobExecutionStageInfoSchema = t.Object(
  {
    stepName: t.Optional(
      t.Array(t.String(), {
        description:
          'The steps associated with the execution stage. Note that stages may have several steps, and that a given step might be run by more than one stage.',
      }),
    ),
  },
  {
    description:
      'Contains information about how a particular google.dataflow.v1beta3.Step will be executed.',
  },
)

export const JobExecutionInfoSchema = t.Object(
  {
    stages: t.Optional(
      t.Record(t.String(), JobExecutionStageInfoSchema, {
        description: 'A mapping from each stage to the information about that stage.',
      }),
    ),
  },
  {
    description:
      "Additional information about how a Cloud Dataflow job will be executed that isn't contained in the submitted job.",
  },
)

export const PubSubIODetailsSchema = t.Object(
  {
    subscription: t.Optional(t.String({ description: 'Subscription used in the connection.' })),
    topic: t.Optional(t.String({ description: 'Topic accessed in the connection.' })),
  },
  { description: 'Metadata for a Pub/Sub connector used by the job.' },
)

export const SdkVersionSchema = t.Object(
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

export const SpannerIODetailsSchema = t.Object(
  {
    databaseId: t.Optional(t.String({ description: 'DatabaseId accessed in the connection.' })),
    instanceId: t.Optional(t.String({ description: 'InstanceId accessed in the connection.' })),
    projectId: t.Optional(t.String({ description: 'ProjectId accessed in the connection.' })),
  },
  { description: 'Metadata for a Spanner connector used by the job.' },
)

export const JobMetadataSchema = t.Object(
  {
    bigTableDetails: t.Optional(
      t.Array(BigTableIODetailsSchema, {
        description: 'Identification of a Cloud Bigtable source used in the Dataflow job.',
      }),
    ),
    bigqueryDetails: t.Optional(
      t.Array(BigQueryIODetailsSchema, {
        description: 'Identification of a BigQuery source used in the Dataflow job.',
      }),
    ),
    datastoreDetails: t.Optional(
      t.Array(DatastoreIODetailsSchema, {
        description: 'Identification of a Datastore source used in the Dataflow job.',
      }),
    ),
    fileDetails: t.Optional(
      t.Array(FileIODetailsSchema, {
        description: 'Identification of a File source used in the Dataflow job.',
      }),
    ),
    pubsubDetails: t.Optional(
      t.Array(PubSubIODetailsSchema, {
        description: 'Identification of a Pub/Sub source used in the Dataflow job.',
      }),
    ),
    sdkVersion: t.Optional(SdkVersionSchema),
    spannerDetails: t.Optional(
      t.Array(SpannerIODetailsSchema, {
        description: 'Identification of a Spanner source used in the Dataflow job.',
      }),
    ),
    userDisplayProperties: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'List of display properties to help UI filter jobs.',
      }),
    ),
  },
  {
    description:
      'Metadata available primarily for filtering jobs. Will be included in the ListJob response and Job SUMMARY view.',
  },
)

export const TransformSummarySchema = t.Object(
  {
    displayData: t.Optional(
      t.Array(DisplayDataSchema, { description: 'Transform-specific display data.' }),
    ),
    id: t.Optional(t.String({ description: 'SDK generated id of this transform instance.' })),
    inputCollectionName: t.Optional(
      t.Array(t.String(), {
        description: 'User names for all collection inputs to this transform.',
      }),
    ),
    kind: t.Optional(
      t.UnionEnum(
        [
          'UNKNOWN_KIND',
          'PAR_DO_KIND',
          'GROUP_BY_KEY_KIND',
          'FLATTEN_KIND',
          'READ_KIND',
          'WRITE_KIND',
          'CONSTANT_KIND',
          'SINGLETON_KIND',
          'SHUFFLE_KIND',
        ],
        { description: 'Type of transform.', default: undefined },
      ),
    ),
    name: t.Optional(t.String({ description: 'User provided name for this transform instance.' })),
    outputCollectionName: t.Optional(
      t.Array(t.String(), {
        description: 'User names for all collection outputs to this transform.',
      }),
    ),
  },
  { description: 'Description of the type, names/ids, and input/outputs for a transform.' },
)

export const PipelineDescriptionSchema = t.Object(
  {
    displayData: t.Optional(
      t.Array(DisplayDataSchema, { description: 'Pipeline level display data.' }),
    ),
    executionPipelineStage: t.Optional(
      t.Array(ExecutionStageSummarySchema, {
        description: 'Description of each stage of execution of the pipeline.',
      }),
    ),
    originalPipelineTransform: t.Optional(
      t.Array(TransformSummarySchema, {
        description: 'Description of each transform in the pipeline and collections between them.',
      }),
    ),
    stepNamesHash: t.Optional(
      t.String({
        description: 'A hash value of the submitted pipeline portable graph step names if exists.',
      }),
    ),
  },
  {
    description:
      'A descriptive representation of submitted pipeline as well as the executed form. This data is provided by the Dataflow service for ease of visualizing the pipeline and interpreting Dataflow provided metrics.',
  },
)

export const StepSchema = t.Object(
  {
    kind: t.Optional(t.String({ description: 'The kind of step in the Cloud Dataflow job.' })),
    name: t.Optional(
      t.String({
        description:
          'The name that identifies the step. This must be unique for each step with respect to all other steps in the Cloud Dataflow job.',
      }),
    ),
    properties: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Named properties associated with the step. Each kind of predefined step has its own required set of properties. Must be provided on Create. Only retrieved with JOB_VIEW_ALL.',
      }),
    ),
  },
  {
    description:
      "Defines a particular step within a Cloud Dataflow job. A job consists of multiple steps, each of which performs some specific operation as part of the overall job. Data is typically passed from one step to another as part of the job. **Note:** The properties of this object are not stable and might change. Here's an example of a sequence of steps which together implement a Map-Reduce job: * Read a collection of data from some source, parsing the collection's elements. * Validate the elements. * Apply a user-defined function to map each element to some value and extract an element-specific key value. * Group elements with the same key into a single element with that key, transforming a multiply-keyed collection into a uniquely-keyed collection. * Write the elements out to some data sink. Note that the Cloud Dataflow service may be used to run many different types of jobs, not just Map-Reduce.",
  },
)

export const JobSchema = t.Object(
  {
    clientRequestId: t.Optional(
      t.String({
        description:
          "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
      }),
    ),
    createTime: t.Optional(
      t.String({
        description:
          'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
      }),
    ),
    createdFromSnapshotId: t.Optional(
      t.String({
        description:
          "If this is specified, the job's initial state is populated from the given snapshot.",
      }),
    ),
    currentState: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
          default: undefined,
        },
      ),
    ),
    currentStateTime: t.Optional(
      t.String({ description: 'The timestamp associated with the current state.' }),
    ),
    environment: t.Optional(EnvironmentSchema),
    executionInfo: t.Optional(JobExecutionInfoSchema),
    id: t.Optional(
      t.String({
        description:
          'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
      }),
    ),
    jobMetadata: t.Optional(JobMetadataSchema),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains this job.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
      }),
    ),
    pipelineDescription: t.Optional(PipelineDescriptionSchema),
    projectId: t.Optional(
      t.String({ description: 'The ID of the Cloud Platform project that the job belongs to.' }),
    ),
    replaceJobId: t.Optional(
      t.String({
        description:
          'If this job is an update of an existing job, this field is the job ID of the job it replaced. When sending a `CreateJobRequest`, you can update a job by specifying it here. The job named here is stopped, and its intermediate state is transferred to this job.',
      }),
    ),
    replacedByJobId: t.Optional(
      t.String({
        description:
          'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
      }),
    ),
    requestedState: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
          default: undefined,
        },
      ),
    ),
    satisfiesPzs: t.Optional(
      t.Boolean({
        description:
          'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
      }),
    ),
    stageStates: t.Optional(
      t.Array(ExecutionStageStateSchema, {
        description:
          'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
      }),
    ),
    steps: t.Optional(
      t.Array(StepSchema, {
        description:
          'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
      }),
    ),
    stepsLocation: t.Optional(
      t.String({ description: 'The Cloud Storage location where the steps are stored.' }),
    ),
    tempFiles: t.Optional(
      t.Array(t.String(), {
        description:
          'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
      }),
    ),
    transformNameMapping: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['JOB_TYPE_UNKNOWN', 'JOB_TYPE_BATCH', 'JOB_TYPE_STREAMING'], {
        description: 'The type of Cloud Dataflow job.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Defines a job to be run by the Cloud Dataflow service. Do not enter confidential information when you supply string values using the API.',
  },
)

export const MetricStructuredNameSchema = t.Object(
  {
    context: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "Zero or more labeled fields which identify the part of the job this metric is associated with, such as the name of a step or collection. For example, built-in counters associated with steps will have context['step'] = . Counters associated with PCollections in the SDK will have context['pcollection'] = .",
      }),
    ),
    name: t.Optional(t.String({ description: 'Worker-defined metric name.' })),
    origin: t.Optional(
      t.String({
        description:
          'Origin (namespace) of metric name. May be blank for user-define metrics; will be "dataflow" for metrics defined by the Dataflow service or SDK.',
      }),
    ),
  },
  { description: 'Identifies a metric, by describing the source which generated the metric.' },
)

export const MetricUpdateSchema = t.Object(
  {
    cumulative: t.Optional(
      t.Boolean({
        description:
          'True if this metric is reported as the total cumulative aggregate value accumulated since the worker started working on this WorkItem. By default this is false, indicating that this metric is reported as a delta that is not associated with any WorkItem.',
      }),
    ),
    distribution: t.Optional(t.Unknown()),
    gauge: t.Optional(t.Unknown()),
    internal: t.Optional(t.Unknown()),
    kind: t.Optional(
      t.String({
        description:
          'Metric aggregation kind. The possible metric aggregation kinds are "Sum", "Max", "Min", "Mean", "Set", "And", "Or", and "Distribution". The specified aggregation kind is case-insensitive. If omitted, this is not an aggregated value but instead a single metric sample value.',
      }),
    ),
    meanCount: t.Optional(t.Unknown()),
    meanSum: t.Optional(t.Unknown()),
    name: t.Optional(MetricStructuredNameSchema),
    scalar: t.Optional(t.Unknown()),
    set: t.Optional(t.Unknown()),
    updateTime: t.Optional(
      t.String({
        description:
          'Timestamp associated with the metric value. Optional when workers are reporting work progress; it will be filled in responses from the metrics API.',
      }),
    ),
  },
  { description: 'Describes the state of a metric.' },
)

export const PointSchema = t.Object(
  {
    time: t.Optional(t.String({ description: 'The timestamp of the point.' })),
    value: t.Optional(t.Number({ format: 'double', description: 'The value of the point.' })),
  },
  { description: 'A point in the timeseries.' },
)

export const ProgressTimeseriesSchema = t.Object(
  {
    currentProgress: t.Optional(
      t.Number({
        format: 'double',
        description: 'The current progress of the component, in the range [0,1].',
      }),
    ),
    dataPoints: t.Optional(
      t.Array(PointSchema, {
        description: 'History of progress for the component. Points are sorted by time.',
      }),
    ),
  },
  { description: 'Information about the progress of some component of job execution.' },
)

export const StragglerDebuggingInfoSchema = t.Object(
  { hotKey: t.Optional(HotKeyDebuggingInfoSchema) },
  {
    description:
      'Information useful for debugging a straggler. Each type will provide specialized debugging information relevant for a particular cause. The StragglerDebuggingInfo will be 1:1 mapping to the StragglerCause enum.',
  },
)

export const StragglerInfoSchema = t.Object(
  {
    causes: t.Optional(
      t.Record(t.String(), StragglerDebuggingInfoSchema, {
        description:
          'The straggler causes, keyed by the string representation of the StragglerCause enum and contains specialized debugging information for each straggler cause.',
      }),
    ),
    startTime: t.Optional(
      t.String({ description: 'The time when the work item attempt became a straggler.' }),
    ),
  },
  { description: 'Information useful for straggler identification and debugging.' },
)

export const StreamingStragglerInfoSchema = t.Object(
  {
    dataWatermarkLag: t.Optional(
      t.String({
        description: 'The event-time watermark lag at the time of the straggler detection.',
      }),
    ),
    endTime: t.Optional(t.String({ description: 'End time of this straggler.' })),
    startTime: t.Optional(t.String({ description: 'Start time of this straggler.' })),
    systemWatermarkLag: t.Optional(
      t.String({ description: 'The system watermark lag at the time of the straggler detection.' }),
    ),
    workerName: t.Optional(
      t.String({ description: 'Name of the worker where the straggler was detected.' }),
    ),
  },
  { description: 'Information useful for streaming straggler identification and debugging.' },
)

export const StragglerSchema = t.Object(
  {
    batchStraggler: t.Optional(StragglerInfoSchema),
    streamingStraggler: t.Optional(StreamingStragglerInfoSchema),
  },
  { description: 'Information for a straggler.' },
)

export const StragglerSummarySchema = t.Object(
  {
    recentStragglers: t.Optional(
      t.Array(StragglerSchema, { description: 'The most recent stragglers.' }),
    ),
    stragglerCauseCount: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Aggregated counts of straggler causes, keyed by the string representation of the StragglerCause enum.',
      }),
    ),
    totalStragglerCount: t.Optional(t.String({ description: 'The total count of stragglers.' })),
  },
  { description: 'Summarized straggler identification details.' },
)

export const StageSummarySchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description:
          'End time of this stage. If the work item is completed, this is the actual end time of the stage. Otherwise, it is the predicted end time.',
      }),
    ),
    metrics: t.Optional(t.Array(MetricUpdateSchema, { description: 'Metrics for this stage.' })),
    progress: t.Optional(ProgressTimeseriesSchema),
    stageId: t.Optional(t.String({ description: 'ID of this stage' })),
    startTime: t.Optional(t.String({ description: 'Start time of this stage.' })),
    state: t.Optional(
      t.UnionEnum(
        [
          'EXECUTION_STATE_UNKNOWN',
          'EXECUTION_STATE_NOT_STARTED',
          'EXECUTION_STATE_RUNNING',
          'EXECUTION_STATE_SUCCEEDED',
          'EXECUTION_STATE_FAILED',
          'EXECUTION_STATE_CANCELLED',
        ],
        { description: 'State of this stage.', default: undefined },
      ),
    ),
    stragglerSummary: t.Optional(StragglerSummarySchema),
  },
  { description: 'Information about a particular execution stage of a job.' },
)

export const JobExecutionDetailsSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'If present, this response does not contain all requested tasks. To obtain the next page of results, repeat the request with page_token set to this value.',
      }),
    ),
    stages: t.Optional(
      t.Array(StageSummarySchema, { description: 'The stages of the job execution.' }),
    ),
  },
  { description: 'Information about the execution of a job.' },
)

export const JobMessageSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Deprecated.' })),
    messageImportance: t.Optional(
      t.UnionEnum(
        [
          'JOB_MESSAGE_IMPORTANCE_UNKNOWN',
          'JOB_MESSAGE_DEBUG',
          'JOB_MESSAGE_DETAILED',
          'JOB_MESSAGE_BASIC',
          'JOB_MESSAGE_WARNING',
          'JOB_MESSAGE_ERROR',
        ],
        { description: 'Importance level of the message.', default: undefined },
      ),
    ),
    messageText: t.Optional(t.String({ description: 'The text of the message.' })),
    time: t.Optional(t.String({ description: 'The timestamp of the message.' })),
  },
  { description: 'A particular message pertaining to a Dataflow job.' },
)

export const JobMetricsSchema = t.Object(
  {
    metricTime: t.Optional(
      t.String({ description: 'Timestamp as of which metric values are current.' }),
    ),
    metrics: t.Optional(t.Array(MetricUpdateSchema, { description: 'All metrics for this job.' })),
  },
  {
    description:
      'JobMetrics contains a collection of metrics describing the detailed progress of a Dataflow job. Metrics correspond to user-defined and system-defined metrics in the job. For more information, see [Dataflow job metrics] (https://cloud.google.com/dataflow/docs/guides/using-monitoring-intf). This resource captures only the most recent values of each metric; time-series data can be queried for them (under the same metric names) from Cloud Monitoring.',
  },
)

export const KeyRangeDataDiskAssignmentSchema = t.Object(
  {
    dataDisk: t.Optional(
      t.String({
        description:
          'The name of the data disk where data for this range is stored. This name is local to the Google Cloud Platform project and uniquely identifies the disk within that project, for example "myproject-1014-104817-4c2-harness-0-disk-1".',
      }),
    ),
    end: t.Optional(t.String({ description: 'The end (exclusive) of the key range.' })),
    start: t.Optional(t.String({ description: 'The start (inclusive) of the key range.' })),
  },
  {
    description:
      'Data disk assignment information for a specific key-range of a sharded computation. Currently we only support UTF-8 character splits to simplify encoding into JSON.',
  },
)

export const LaunchFlexTemplateParameterSchema = t.Object(
  {
    containerSpec: t.Optional(ContainerSpecSchema),
    containerSpecGcsPath: t.Optional(
      t.String({
        description: 'Cloud Storage path to a file with json serialized ContainerSpec as content.',
      }),
    ),
    environment: t.Optional(FlexTemplateRuntimeEnvironmentSchema),
    jobName: t.Optional(
      t.String({
        description:
          'Required. The job name to use for the created job. For update job request, job name should be same as the existing running job.',
      }),
    ),
    launchOptions: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Launch options for this flex template job. This is a common set of options across languages and templates. This should not be used to pass job parameters.',
      }),
    ),
    parameters: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'The parameters for FlexTemplate. Ex. {"num_workers":"5"}',
      }),
    ),
    transformNameMappings: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Use this to pass transform_name_mappings for streaming update jobs. Ex:{"oldTransformName":"newTransformName",...}\'',
      }),
    ),
    update: t.Optional(
      t.Boolean({
        description:
          'Set this to true if you are sending a request to update a running streaming job. When set, the job name should be the same as the running job.',
      }),
    ),
  },
  { description: 'Launch FlexTemplate Parameter.' },
)

export const LaunchFlexTemplateRequestSchema = t.Object(
  {
    launchParameter: t.Optional(LaunchFlexTemplateParameterSchema),
    validateOnly: t.Optional(
      t.Boolean({
        description:
          'If true, the request is validated but not actually executed. Defaults to false.',
      }),
    ),
  },
  { description: 'A request to launch a Cloud Dataflow job from a FlexTemplate.' },
)

export const LaunchFlexTemplateResponseSchema = t.Object(
  { job: t.Optional(JobSchema) },
  { description: 'Response to the request to launch a job from Flex Template.' },
)

export const LaunchTemplateParametersSchema = t.Object(
  {
    environment: t.Optional(RuntimeEnvironmentSchema),
    jobName: t.Optional(
      t.String({
        description:
          'Required. The job name to use for the created job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
      }),
    ),
    parameters: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'The runtime parameters to pass to the job.',
      }),
    ),
    transformNameMapping: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Only applicable when updating a pipeline. Map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
      }),
    ),
    update: t.Optional(
      t.Boolean({
        description:
          'If set, replace the existing pipeline with the name specified by jobName with this pipeline, preserving state.',
      }),
    ),
  },
  {
    description:
      'Parameters to provide to the template being launched. Note that the [metadata in the pipeline code] (https://cloud.google.com/dataflow/docs/guides/templates/creating-templates#metadata) determines which runtime parameters are valid.',
  },
)

export const LaunchTemplateResponseSchema = t.Object(
  { job: t.Optional(JobSchema) },
  { description: 'Response to the request to launch a template.' },
)

export const LeaseWorkItemRequestSchema = t.Object(
  {
    currentWorkerTime: t.Optional(
      t.String({ description: 'The current timestamp at the worker.' }),
    ),
    location: t.Optional(
      t.String({
        description:
          "The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the WorkItem's job.",
      }),
    ),
    requestedLeaseDuration: t.Optional(t.String({ description: 'The initial lease period.' })),
    unifiedWorkerRequest: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Untranslated bag-of-bytes WorkRequest from UnifiedWorker.',
      }),
    ),
    workItemTypes: t.Optional(t.Array(t.String(), { description: 'Filter for WorkItem type.' })),
    workerCapabilities: t.Optional(
      t.Array(t.String(), {
        description:
          'Worker capabilities. WorkItems might be limited to workers with specific capabilities.',
      }),
    ),
    workerId: t.Optional(
      t.String({
        description:
          'Identifies the worker leasing work -- typically the ID of the virtual machine running the worker.',
      }),
    ),
  },
  { description: 'Request to lease WorkItems.' },
)

export const MultiOutputInfoSchema = t.Object(
  {
    tag: t.Optional(
      t.String({
        description:
          'The id of the tag the user code will emit to this output by; this should correspond to the tag of some SideInputInfo.',
      }),
    ),
  },
  { description: 'Information about an output of a multi-output DoFn.' },
)

export const SideInputInfoSchema = t.Object(
  {
    kind: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'How to interpret the source element(s) as a side input value.',
      }),
    ),
    sources: t.Optional(
      t.Array(SourceSchema, {
        description:
          'The source(s) to read element(s) from to get the value of this side input. If more than one source, then the elements are taken from the sources, in the specified order if order matters. At least one source is required.',
      }),
    ),
    tag: t.Optional(
      t.String({
        description:
          'The id of the tag the user code will access this side input by; this should correspond to the tag of some MultiOutputInfo.',
      }),
    ),
  },
  { description: 'Information about a side input of a DoFn or an input of a SeqDoFn.' },
)

export const ParDoInstructionSchema = t.Object(
  {
    input: t.Optional(InstructionInputSchema),
    multiOutputInfos: t.Optional(
      t.Array(MultiOutputInfoSchema, {
        description: 'Information about each of the outputs, if user_fn is a MultiDoFn.',
      }),
    ),
    numOutputs: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of outputs.',
      }),
    ),
    sideInputs: t.Optional(
      t.Array(SideInputInfoSchema, { description: 'Zero or more side inputs.' }),
    ),
    userFn: t.Optional(
      t.Record(t.String(), t.Unknown(), { description: 'The user function to invoke.' }),
    ),
  },
  {
    description:
      'An instruction that does a ParDo operation. Takes one main input and zero or more side inputs, and produces zero or more outputs. Runs user code.',
  },
)

export const PartialGroupByKeyInstructionSchema = t.Object(
  {
    input: t.Optional(InstructionInputSchema),
    inputElementCodec: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'The codec to use for interpreting an element in the input PTable.',
      }),
    ),
    originalCombineValuesInputStoreName: t.Optional(
      t.String({
        description:
          'If this instruction includes a combining function this is the name of the intermediate store between the GBK and the CombineValues.',
      }),
    ),
    originalCombineValuesStepName: t.Optional(
      t.String({
        description:
          'If this instruction includes a combining function, this is the name of the CombineValues instruction lifted into this instruction.',
      }),
    ),
    sideInputs: t.Optional(
      t.Array(SideInputInfoSchema, { description: 'Zero or more side inputs.' }),
    ),
    valueCombiningFn: t.Optional(
      t.Record(t.String(), t.Unknown(), { description: 'The value combining function to invoke.' }),
    ),
  },
  { description: 'An instruction that does a partial group-by-key. One input and one output.' },
)

export const ReadInstructionSchema = t.Object(
  { source: t.Optional(SourceSchema) },
  { description: 'An instruction that reads records. Takes no inputs, produces one output.' },
)

export const SinkSchema = t.Object(
  {
    codec: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'The codec to use to encode data written to the sink.',
      }),
    ),
    spec: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'The sink to write to, plus its parameters.',
      }),
    ),
  },
  { description: 'A sink that records can be encoded and written to.' },
)

export const WriteInstructionSchema = t.Object(
  { input: t.Optional(InstructionInputSchema), sink: t.Optional(SinkSchema) },
  { description: 'An instruction that writes records. Takes one input, produces no outputs.' },
)

export const ParallelInstructionSchema = t.Object(
  {
    flatten: t.Optional(FlattenInstructionSchema),
    name: t.Optional(t.String({ description: 'User-provided name of this operation.' })),
    originalName: t.Optional(
      t.String({
        description: 'System-defined name for the operation in the original workflow graph.',
      }),
    ),
    outputs: t.Optional(
      t.Array(InstructionOutputSchema, {
        description: 'Describes the outputs of the instruction.',
      }),
    ),
    parDo: t.Optional(ParDoInstructionSchema),
    partialGroupByKey: t.Optional(PartialGroupByKeyInstructionSchema),
    read: t.Optional(ReadInstructionSchema),
    systemName: t.Optional(
      t.String({
        description: 'System-defined name of this operation. Unique across the workflow.',
      }),
    ),
    write: t.Optional(WriteInstructionSchema),
  },
  { description: 'Describes a particular operation comprising a MapTask.' },
)

export const MapTaskSchema = t.Object(
  {
    counterPrefix: t.Optional(
      t.String({
        description:
          'Counter prefix that can be used to prefix counters. Not currently used in Dataflow.',
      }),
    ),
    instructions: t.Optional(
      t.Array(ParallelInstructionSchema, { description: 'The instructions in the MapTask.' }),
    ),
    stageName: t.Optional(
      t.String({
        description:
          'System-defined name of the stage containing this MapTask. Unique across the workflow.',
      }),
    ),
    systemName: t.Optional(
      t.String({ description: 'System-defined name of this MapTask. Unique across the workflow.' }),
    ),
  },
  {
    description:
      "MapTask consists of an ordered set of instructions, each of which describes one particular low-level operation for the worker to perform in order to accomplish the MapTask's WorkItem. Each instruction must appear in the list before any instructions which depends on its output.",
  },
)

export const SeqMapTaskOutputInfoSchema = t.Object(
  {
    sink: t.Optional(SinkSchema),
    tag: t.Optional(
      t.String({
        description: 'The id of the TupleTag the user code will tag the output value by.',
      }),
    ),
  },
  { description: 'Information about an output of a SeqMapTask.' },
)

export const SeqMapTaskSchema = t.Object(
  {
    inputs: t.Optional(
      t.Array(SideInputInfoSchema, { description: 'Information about each of the inputs.' }),
    ),
    name: t.Optional(t.String({ description: 'The user-provided name of the SeqDo operation.' })),
    outputInfos: t.Optional(
      t.Array(SeqMapTaskOutputInfoSchema, {
        description: 'Information about each of the outputs.',
      }),
    ),
    stageName: t.Optional(
      t.String({
        description:
          'System-defined name of the stage containing the SeqDo operation. Unique across the workflow.',
      }),
    ),
    systemName: t.Optional(
      t.String({
        description: 'System-defined name of the SeqDo operation. Unique across the workflow.',
      }),
    ),
    userFn: t.Optional(
      t.Record(t.String(), t.Unknown(), { description: 'The user function to invoke.' }),
    ),
  },
  { description: 'Describes a particular function to invoke.' },
)

export const ShellTaskSchema = t.Object(
  {
    command: t.Optional(t.String({ description: 'The shell command to run.' })),
    exitCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Exit code for the task.',
      }),
    ),
  },
  { description: 'A task which consists of a shell command for the worker to execute.' },
)

export const SourceGetMetadataRequestSchema = t.Object(
  { source: t.Optional(SourceSchema) },
  { description: 'A request to compute the SourceMetadata of a Source.' },
)

export const SourceSplitOptionsSchema = t.Object(
  {
    desiredBundleSizeBytes: t.Optional(
      t.String({
        description:
          'The source should be split into a set of bundles where the estimated size of each is approximately this many bytes.',
      }),
    ),
    desiredShardSizeBytes: t.Optional(
      t.String({ description: 'DEPRECATED in favor of desired_bundle_size_bytes.' }),
    ),
  },
  {
    description:
      'Hints for splitting a Source into bundles (parts for parallel processing) using SourceSplitRequest.',
  },
)

export const SourceSplitRequestSchema = t.Object(
  { options: t.Optional(SourceSplitOptionsSchema), source: t.Optional(SourceSchema) },
  {
    description:
      'Represents the operation to split a high-level Source specification into bundles (parts for parallel processing). At a high level, splitting of a source into bundles happens as follows: SourceSplitRequest is applied to the source. If it returns SOURCE_SPLIT_OUTCOME_USE_CURRENT, no further splitting happens and the source is used "as is". Otherwise, splitting is applied recursively to each produced DerivedSource. As an optimization, for any Source, if its does_not_need_splitting is true, the framework assumes that splitting this source would return SOURCE_SPLIT_OUTCOME_USE_CURRENT, and doesn\'t initiate a SourceSplitRequest. This applies both to the initial source being split and to bundles produced from it.',
  },
)

export const SourceOperationRequestSchema = t.Object(
  {
    getMetadata: t.Optional(SourceGetMetadataRequestSchema),
    name: t.Optional(
      t.String({ description: 'User-provided name of the Read instruction for this source.' }),
    ),
    originalName: t.Optional(
      t.String({
        description:
          'System-defined name for the Read instruction for this source in the original workflow graph.',
      }),
    ),
    split: t.Optional(SourceSplitRequestSchema),
    stageName: t.Optional(
      t.String({
        description:
          'System-defined name of the stage containing the source operation. Unique across the workflow.',
      }),
    ),
    systemName: t.Optional(
      t.String({
        description:
          'System-defined name of the Read instruction for this source. Unique across the workflow.',
      }),
    ),
  },
  {
    description:
      'A work item that represents the different operations that can be performed on a user-defined Source specification.',
  },
)

export const StreamingComputationRangesSchema = t.Object(
  {
    computationId: t.Optional(t.String({ description: 'The ID of the computation.' })),
    rangeAssignments: t.Optional(
      t.Array(KeyRangeDataDiskAssignmentSchema, {
        description: 'Data disk assignments for ranges from this computation.',
      }),
    ),
  },
  {
    description:
      'Describes full or partial data disk assignment information of the computation ranges.',
  },
)

export const MountedDataDiskSchema = t.Object(
  {
    dataDisk: t.Optional(
      t.String({
        description:
          'The name of the data disk. This name is local to the Google Cloud Platform project and uniquely identifies the disk within that project, for example "myproject-1014-104817-4c2-harness-0-disk-1".',
      }),
    ),
  },
  { description: 'Describes mounted data disk.' },
)

export const StreamingComputationTaskSchema = t.Object(
  {
    computationRanges: t.Optional(
      t.Array(StreamingComputationRangesSchema, {
        description: 'Contains ranges of a streaming computation this task should apply to.',
      }),
    ),
    dataDisks: t.Optional(
      t.Array(MountedDataDiskSchema, {
        description: 'Describes the set of data disks this task should apply to.',
      }),
    ),
    taskType: t.Optional(
      t.UnionEnum(
        [
          'STREAMING_COMPUTATION_TASK_UNKNOWN',
          'STREAMING_COMPUTATION_TASK_STOP',
          'STREAMING_COMPUTATION_TASK_START',
        ],
        { description: 'A type of streaming computation task.', default: undefined },
      ),
    ),
  },
  {
    description:
      'A task which describes what action should be performed for the specified streaming computation ranges.',
  },
)

export const StreamingComputationConfigSchema = t.Object(
  {
    computationId: t.Optional(t.String({ description: 'Unique identifier for this computation.' })),
    instructions: t.Optional(
      t.Array(ParallelInstructionSchema, {
        description: 'Instructions that comprise the computation.',
      }),
    ),
    stageName: t.Optional(t.String({ description: 'Stage name of this computation.' })),
    systemName: t.Optional(t.String({ description: 'System defined name for this computation.' })),
    transformUserNameToStateFamily: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Map from user name of stateful transforms in this stage to their state family.',
      }),
    ),
  },
  { description: 'Configuration information for a single streaming computation.' },
)

export const StreamingConfigTaskSchema = t.Object(
  {
    commitStreamChunkSizeBytes: t.Optional(
      t.String({ description: 'Chunk size for commit streams from the harness to windmill.' }),
    ),
    getDataStreamChunkSizeBytes: t.Optional(
      t.String({ description: 'Chunk size for get data streams from the harness to windmill.' }),
    ),
    maxWorkItemCommitBytes: t.Optional(
      t.String({
        description: 'Maximum size for work item commit supported windmill storage layer.',
      }),
    ),
    streamingComputationConfigs: t.Optional(
      t.Array(StreamingComputationConfigSchema, {
        description: 'Set of computation configuration information.',
      }),
    ),
    userStepToStateFamilyNameMap: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Map from user step names to state families.',
      }),
    ),
    windmillServiceEndpoint: t.Optional(
      t.String({
        description:
          'If present, the worker must use this endpoint to communicate with Windmill Service dispatchers, otherwise the worker must continue to use whatever endpoint it had been using.',
      }),
    ),
    windmillServicePort: t.Optional(
      t.String({
        description:
          'If present, the worker must use this port to communicate with Windmill Service dispatchers. Only applicable when windmill_service_endpoint is specified.',
      }),
    ),
  },
  { description: 'A task that carries configuration information for streaming computations.' },
)

export const StreamingApplianceSnapshotConfigSchema = t.Object(
  {
    importStateEndpoint: t.Optional(
      t.String({ description: 'Indicates which endpoint is used to import appliance state.' }),
    ),
    snapshotId: t.Optional(
      t.String({
        description: 'If set, indicates the snapshot id for the snapshot being performed.',
      }),
    ),
  },
  { description: 'Streaming appliance snapshot configuration.' },
)

export const TopologyConfigSchema = t.Object(
  {
    computations: t.Optional(
      t.Array(ComputationTopologySchema, {
        description: 'The computations associated with a streaming Dataflow job.',
      }),
    ),
    dataDiskAssignments: t.Optional(
      t.Array(DataDiskAssignmentSchema, {
        description: 'The disks assigned to a streaming Dataflow job.',
      }),
    ),
    forwardingKeyBits: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The size (in bits) of keys that will be assigned to source messages.',
      }),
    ),
    persistentStateVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Version number for persistent state.',
      }),
    ),
    userStageToComputationNameMap: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Maps user stage names to stable computation names.',
      }),
    ),
  },
  {
    description:
      'Global topology of the streaming Dataflow job, including all computations and their sharded locations.',
  },
)

export const StreamingSetupTaskSchema = t.Object(
  {
    drain: t.Optional(t.Boolean({ description: 'The user has requested drain.' })),
    receiveWorkPort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The TCP port on which the worker should listen for messages from other streaming computation workers.',
      }),
    ),
    snapshotConfig: t.Optional(StreamingApplianceSnapshotConfigSchema),
    streamingComputationTopology: t.Optional(TopologyConfigSchema),
    workerHarnessPort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The TCP port used by the worker to communicate with the Dataflow worker harness.',
      }),
    ),
  },
  { description: 'A task which initializes part of a streaming Dataflow job.' },
)

export const WorkItemSchema = t.Object(
  {
    configuration: t.Optional(
      t.String({ description: 'Work item-specific configuration as an opaque blob.' }),
    ),
    id: t.Optional(t.String({ description: 'Identifies this WorkItem.' })),
    initialReportIndex: t.Optional(
      t.String({
        description: 'The initial index to use when reporting the status of the WorkItem.',
      }),
    ),
    jobId: t.Optional(
      t.String({ description: 'Identifies the workflow job this WorkItem belongs to.' }),
    ),
    leaseExpireTime: t.Optional(
      t.String({ description: 'Time when the lease on this Work will expire.' }),
    ),
    mapTask: t.Optional(MapTaskSchema),
    packages: t.Optional(
      t.Array(PackageSchema, {
        description:
          'Any required packages that need to be fetched in order to execute this WorkItem.',
      }),
    ),
    projectId: t.Optional(
      t.String({ description: 'Identifies the cloud project this WorkItem belongs to.' }),
    ),
    reportStatusInterval: t.Optional(t.String({ description: 'Recommended reporting interval.' })),
    seqMapTask: t.Optional(SeqMapTaskSchema),
    shellTask: t.Optional(ShellTaskSchema),
    sourceOperationTask: t.Optional(SourceOperationRequestSchema),
    streamingComputationTask: t.Optional(StreamingComputationTaskSchema),
    streamingConfigTask: t.Optional(StreamingConfigTaskSchema),
    streamingSetupTask: t.Optional(StreamingSetupTaskSchema),
  },
  {
    description:
      'WorkItem represents basic information about a WorkItem to be executed in the cloud.',
  },
)

export const LeaseWorkItemResponseSchema = t.Object(
  {
    unifiedWorkerResponse: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Untranslated bag-of-bytes WorkResponse for UnifiedWorker.',
      }),
    ),
    workItems: t.Optional(
      t.Array(WorkItemSchema, { description: 'A list of the leased WorkItems.' }),
    ),
  },
  { description: 'Response to a request to lease WorkItems.' },
)

export const ListJobMessagesResponseSchema = t.Object(
  {
    autoscalingEvents: t.Optional(
      t.Array(AutoscalingEventSchema, {
        description: 'Autoscaling events in ascending timestamp order.',
      }),
    ),
    jobMessages: t.Optional(
      t.Array(JobMessageSchema, { description: 'Messages in ascending timestamp order.' }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'The token to obtain the next page of results if there are more.' }),
    ),
  },
  { description: 'Response to a request to list job messages.' },
)

export const ListJobsResponseSchema = t.Object(
  {
    failedLocation: t.Optional(
      t.Array(FailedLocationSchema, {
        description:
          'Zero or more messages describing the [regional endpoints] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that failed to respond.',
      }),
    ),
    jobs: t.Optional(
      t.Array(JobSchema, { description: 'A subset of the requested job information.' }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Set if there may be more results than fit in this response.' }),
    ),
  },
  {
    description:
      "Response to a request to list Cloud Dataflow jobs in a project. This might be a partial response, depending on the page size in the ListJobsRequest. However, if the project does not have any jobs, an instance of ListJobsResponse is not returned and the requests's response body is empty {}.",
  },
)

export const PubsubSnapshotMetadataSchema = t.Object(
  {
    expireTime: t.Optional(t.String({ description: 'The expire time of the Pubsub snapshot.' })),
    snapshotName: t.Optional(t.String({ description: 'The name of the Pubsub snapshot.' })),
    topicName: t.Optional(t.String({ description: 'The name of the Pubsub topic.' })),
  },
  { description: 'Represents a Pubsub snapshot.' },
)

export const SnapshotSchema = t.Object(
  {
    creationTime: t.Optional(t.String({ description: 'The time this snapshot was created.' })),
    description: t.Optional(
      t.String({ description: 'User specified description of the snapshot. Maybe empty.' }),
    ),
    diskSizeBytes: t.Optional(
      t.String({
        description:
          'The disk byte size of the snapshot. Only available for snapshots in READY state.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The unique ID of this snapshot.' })),
    projectId: t.Optional(t.String({ description: 'The project this snapshot belongs to.' })),
    pubsubMetadata: t.Optional(
      t.Array(PubsubSnapshotMetadataSchema, { description: 'Pub/Sub snapshot metadata.' }),
    ),
    region: t.Optional(
      t.String({ description: 'Cloud region where this snapshot lives in, e.g., "us-central1".' }),
    ),
    sourceJobId: t.Optional(t.String({ description: 'The job this snapshot was created from.' })),
    state: t.Optional(
      t.UnionEnum(['UNKNOWN_SNAPSHOT_STATE', 'PENDING', 'RUNNING', 'READY', 'FAILED', 'DELETED'], {
        description: 'State of the snapshot.',
        default: undefined,
      }),
    ),
    ttl: t.Optional(
      t.String({
        description: 'The time after which this snapshot will be automatically deleted.',
      }),
    ),
  },
  { description: 'Represents a snapshot of a job.' },
)

export const ListSnapshotsResponseSchema = t.Object(
  { snapshots: t.Optional(t.Array(SnapshotSchema, { description: 'Returned snapshots.' })) },
  { description: 'List of snapshots.' },
)

export const MemInfoSchema = t.Object(
  {
    currentLimitBytes: t.Optional(t.String({ description: 'Instantenous memory limit in bytes.' })),
    currentOoms: t.Optional(
      t.String({
        description:
          'Number of Out of Memory (OOM) events recorded since the previous measurement.',
      }),
    ),
    currentRssBytes: t.Optional(
      t.String({ description: 'Instantenous memory (RSS) size in bytes.' }),
    ),
    timestamp: t.Optional(t.String({ description: 'Timestamp of the measurement.' })),
    totalGbMs: t.Optional(
      t.String({ description: 'Total memory (RSS) usage since start up in GB * ms.' }),
    ),
  },
  { description: 'Information about the memory usage of a worker or a container within a worker.' },
)

export const MetricShortIdSchema = t.Object(
  {
    metricIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The index of the corresponding metric in the ReportWorkItemStatusRequest. Required.',
      }),
    ),
    shortId: t.Optional(
      t.String({ description: 'The service-generated short identifier for the metric.' }),
    ),
  },
  {
    description:
      'The metric short id is returned to the user alongside an offset into ReportWorkItemStatusRequest',
  },
)

export const SourceSplitShardSchema = t.Object(
  {
    derivationMode: t.Optional(
      t.UnionEnum(
        [
          'SOURCE_DERIVATION_MODE_UNKNOWN',
          'SOURCE_DERIVATION_MODE_INDEPENDENT',
          'SOURCE_DERIVATION_MODE_CHILD_OF_CURRENT',
          'SOURCE_DERIVATION_MODE_SIBLING_OF_CURRENT',
        ],
        { description: 'DEPRECATED', default: undefined },
      ),
    ),
    source: t.Optional(SourceSchema),
  },
  { description: 'DEPRECATED in favor of DerivedSource.' },
)

export const SourceForkSchema = t.Object(
  {
    primary: t.Optional(SourceSplitShardSchema),
    primarySource: t.Optional(DerivedSourceSchema),
    residual: t.Optional(SourceSplitShardSchema),
    residualSource: t.Optional(DerivedSourceSchema),
  },
  { description: 'DEPRECATED in favor of DynamicSourceSplit.' },
)

export const SourceGetMetadataResponseSchema = t.Object(
  { metadata: t.Optional(SourceMetadataSchema) },
  { description: 'The result of a SourceGetMetadataOperation.' },
)

export const SourceSplitResponseSchema = t.Object(
  {
    bundles: t.Optional(
      t.Array(DerivedSourceSchema, {
        description:
          'If outcome is SPLITTING_HAPPENED, then this is a list of bundles into which the source was split. Otherwise this field is ignored. This list can be empty, which means the source represents an empty input.',
      }),
    ),
    outcome: t.Optional(
      t.UnionEnum(
        [
          'SOURCE_SPLIT_OUTCOME_UNKNOWN',
          'SOURCE_SPLIT_OUTCOME_USE_CURRENT',
          'SOURCE_SPLIT_OUTCOME_SPLITTING_HAPPENED',
        ],
        {
          description:
            'Indicates whether splitting happened and produced a list of bundles. If this is USE_CURRENT_SOURCE_AS_IS, the current source should be processed "as is" without splitting. "bundles" is ignored in this case. If this is SPLITTING_HAPPENED, then "bundles" contains a list of bundles into which the source was split.',
          default: undefined,
        },
      ),
    ),
    shards: t.Optional(
      t.Array(SourceSplitShardSchema, { description: 'DEPRECATED in favor of bundles.' }),
    ),
  },
  { description: 'The response to a SourceSplitRequest.' },
)

export const SourceOperationResponseSchema = t.Object(
  {
    getMetadata: t.Optional(SourceGetMetadataResponseSchema),
    split: t.Optional(SourceSplitResponseSchema),
  },
  {
    description:
      'The result of a SourceOperationRequest, specified in ReportWorkItemStatusRequest.source_operation when the work item is completed.',
  },
)

export const WorkItemStatusSchema = t.Object(
  {
    completed: t.Optional(
      t.Boolean({
        description: 'True if the WorkItem was completed (successfully or unsuccessfully).',
      }),
    ),
    counterUpdates: t.Optional(
      t.Array(CounterUpdateSchema, { description: 'Worker output counters for this WorkItem.' }),
    ),
    dynamicSourceSplit: t.Optional(DynamicSourceSplitSchema),
    errors: t.Optional(
      t.Array(StatusSchema, {
        description:
          'Specifies errors which occurred during processing. If errors are provided, and completed = true, then the WorkItem is considered to have failed.',
      }),
    ),
    metricUpdates: t.Optional(
      t.Array(MetricUpdateSchema, { description: 'DEPRECATED in favor of counter_updates.' }),
    ),
    progress: t.Optional(ApproximateProgressSchema),
    reportIndex: t.Optional(
      t.String({
        description:
          "The report index. When a WorkItem is leased, the lease will contain an initial report index. When a WorkItem's status is reported to the system, the report should be sent with that report index, and the response will contain the index the worker should use for the next report. Reports received with unexpected index values will be rejected by the service. In order to preserve idempotency, the worker should not alter the contents of a report, even if the worker must submit the same report multiple times before getting back a response. The worker should not submit a subsequent report until the response for the previous report had been received from the service.",
      }),
    ),
    reportedProgress: t.Optional(ApproximateReportedProgressSchema),
    requestedLeaseDuration: t.Optional(
      t.String({ description: 'Amount of time the worker requests for its lease.' }),
    ),
    sourceFork: t.Optional(SourceForkSchema),
    sourceOperationResponse: t.Optional(SourceOperationResponseSchema),
    stopPosition: t.Optional(PositionSchema),
    totalThrottlerWaitTimeSeconds: t.Optional(
      t.Number({
        format: 'double',
        description: 'Total time the worker spent being throttled by external systems.',
      }),
    ),
    workItemId: t.Optional(t.String({ description: 'Identifies the WorkItem.' })),
  },
  { description: "Conveys a worker's progress through the work described by a WorkItem." },
)

export const ReportWorkItemStatusRequestSchema = t.Object(
  {
    currentWorkerTime: t.Optional(
      t.String({ description: 'The current timestamp at the worker.' }),
    ),
    location: t.Optional(
      t.String({
        description:
          "The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the WorkItem's job.",
      }),
    ),
    unifiedWorkerRequest: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Untranslated bag-of-bytes WorkProgressUpdateRequest from UnifiedWorker.',
      }),
    ),
    workItemStatuses: t.Optional(
      t.Array(WorkItemStatusSchema, {
        description:
          'The order is unimportant, except that the order of the WorkItemServiceState messages in the ReportWorkItemStatusResponse corresponds to the order of WorkItemStatus messages here.',
      }),
    ),
    workerId: t.Optional(
      t.String({
        description:
          'The ID of the worker reporting the WorkItem status. If this does not match the ID of the worker which the Dataflow service believes currently has the lease on the WorkItem, the report will be dropped (with an error response).',
      }),
    ),
  },
  { description: 'Request to report the status of WorkItems.' },
)

export const WorkItemServiceStateSchema = t.Object(
  {
    completeWorkStatus: t.Optional(StatusSchema),
    harnessData: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Other data returned by the service, specific to the particular worker harness.',
      }),
    ),
    hotKeyDetection: t.Optional(HotKeyDetectionSchema),
    leaseExpireTime: t.Optional(
      t.String({ description: 'Time at which the current lease will expire.' }),
    ),
    metricShortId: t.Optional(
      t.Array(MetricShortIdSchema, {
        description:
          'The short ids that workers should use in subsequent metric updates. Workers should strive to use short ids whenever possible, but it is ok to request the short_id again if a worker lost track of it (e.g. if the worker is recovering from a crash). NOTE: it is possible that the response may have short ids for a subset of the metrics.',
      }),
    ),
    nextReportIndex: t.Optional(
      t.String({
        description:
          'The index value to use for the next report sent by the worker. Note: If the report call fails for whatever reason, the worker should reuse this index for subsequent report attempts.',
      }),
    ),
    reportStatusInterval: t.Optional(
      t.String({ description: 'New recommended reporting interval.' }),
    ),
    splitRequest: t.Optional(ApproximateSplitRequestSchema),
    suggestedStopPoint: t.Optional(ApproximateProgressSchema),
    suggestedStopPosition: t.Optional(PositionSchema),
  },
  {
    description:
      "The Dataflow service's idea of the current state of a WorkItem being processed by a worker.",
  },
)

export const ReportWorkItemStatusResponseSchema = t.Object(
  {
    unifiedWorkerResponse: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Untranslated bag-of-bytes WorkProgressUpdateResponse for UnifiedWorker.',
      }),
    ),
    workItemServiceStates: t.Optional(
      t.Array(WorkItemServiceStateSchema, {
        description:
          'A set of messages indicating the service-side state for each WorkItem whose status was reported, in the same order as the WorkItemStatus messages in the ReportWorkItemStatusRequest which resulting in this response.',
      }),
    ),
  },
  { description: 'Response from a request to report the status of WorkItems.' },
)

export const ResourceUtilizationReportSchema = t.Recursive((Self) =>
  t.Object(
    {
      containers: t.Optional(
        t.Record(t.String(), Self, {
          description: 'Per container information. Key: container name.',
        }),
      ),
      cpuTime: t.Optional(t.Array(CPUTimeSchema, { description: 'CPU utilization samples.' })),
      memoryInfo: t.Optional(
        t.Array(MemInfoSchema, { description: 'Memory utilization samples.' }),
      ),
    },
    {
      description:
        'Worker metrics exported from workers. This contains resource utilization metrics accumulated from a variety of sources. For more information, see go/df-resource-signals.',
    },
  ),
)

export const ResourceUtilizationReportResponseSchema = t.Object(
  {},
  { description: 'Service-side response to WorkerMessage reporting resource utilization.' },
)

export const SendDebugCaptureRequestSchema = t.Object(
  {
    componentId: t.Optional(
      t.String({ description: 'The internal component id for which debug information is sent.' }),
    ),
    data: t.Optional(t.String({ description: 'The encoded debug information.' })),
    dataFormat: t.Optional(
      t.UnionEnum(['DATA_FORMAT_UNSPECIFIED', 'RAW', 'JSON', 'ZLIB', 'BROTLI'], {
        description: 'Format for the data field above (id=5).',
        default: undefined,
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job specified by job_id.',
      }),
    ),
    workerId: t.Optional(t.String({ description: 'The worker id, i.e., VM hostname.' })),
  },
  { description: 'Request to send encoded debug information. Next ID: 8' },
)

export const SendDebugCaptureResponseSchema = t.Object(
  {},
  { description: 'Response to a send capture request. nothing' },
)

export const WorkerHealthReportSchema = t.Object(
  {
    msg: t.Optional(t.String({ description: 'Message describing any unusual health reports.' })),
    pods: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'The pods running on the worker. See: http://kubernetes.io/v1.1/docs/api-reference/v1/definitions.html#_v1_pod This field is used by the worker to send the status of the indvidual containers running on each worker.',
      }),
    ),
    reportInterval: t.Optional(
      t.String({
        description:
          'The interval at which the worker is sending health reports. The default value of 0 should be interpreted as the field is not being explicitly set by the worker.',
      }),
    ),
    vmBrokenCode: t.Optional(
      t.String({
        description:
          'Code to describe a specific reason, if known, that a VM has reported broken state.',
      }),
    ),
    vmIsBroken: t.Optional(
      t.Boolean({
        description:
          'Whether the VM is in a permanently broken state. Broken VMs should be abandoned or deleted ASAP to avoid assigning or completing any work.',
      }),
    ),
    vmIsHealthy: t.Optional(t.Boolean({ description: 'Whether the VM is currently healthy.' })),
    vmStartupTime: t.Optional(t.String({ description: 'The time the VM was booted.' })),
  },
  {
    description:
      'WorkerHealthReport contains information about the health of a worker. The VM should be identified by the labels attached to the WorkerMessage that this health ping belongs to.',
  },
)

export const WorkerLifecycleEventSchema = t.Object(
  {
    containerStartTime: t.Optional(
      t.String({
        description:
          'The start time of this container. All events will report this so that events can be grouped together across container/VM restarts.',
      }),
    ),
    event: t.Optional(
      t.UnionEnum(
        [
          'UNKNOWN_EVENT',
          'OS_START',
          'CONTAINER_START',
          'NETWORK_UP',
          'STAGING_FILES_DOWNLOAD_START',
          'STAGING_FILES_DOWNLOAD_FINISH',
          'SDK_INSTALL_START',
          'SDK_INSTALL_FINISH',
        ],
        { description: 'The event being reported.', default: undefined },
      ),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Other stats that can accompany an event. E.g. { "downloaded_bytes" : "123456" }',
      }),
    ),
  },
  {
    description:
      "A report of an event in a worker's lifecycle. The proto contains one event, because the worker is expected to asynchronously send each message immediately after the event. Due to this asynchrony, messages may arrive out of order (or missing), and it is up to the consumer to interpret. The timestamp of the event is in the enclosing WorkerMessage proto.",
  },
)

export const WorkerMessageCodeSchema = t.Object(
  {
    code: t.Optional(
      t.String({
        description:
          'The code is a string intended for consumption by a machine that identifies the type of message being sent. Examples: 1. "HARNESS_STARTED" might be used to indicate the worker harness has started. 2. "GCS_DOWNLOAD_ERROR" might be used to indicate an error downloading a Cloud Storage file as part of the boot process of one of the worker containers. This is a string and not an enum to make it easy to add new codes without waiting for an API change.',
      }),
    ),
    parameters: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Parameters contains specific information about the code. This is a struct to allow parameters of different types. Examples: 1. For a "HARNESS_STARTED" message parameters might provide the name of the worker and additional data like timing information. 2. For a "GCS_DOWNLOAD_ERROR" parameters might contain fields listing the Cloud Storage objects being downloaded and fields containing errors. In general complex data structures should be avoided. If a worker needs to send a specific and complicated data structure then please consider defining a new proto and adding it to the data oneof in WorkerMessageResponse. Conventions: Parameters should only be used for information that isn\'t typically passed as a label. hostname and other worker identifiers should almost always be passed as labels since they will be included on most messages.',
      }),
    ),
  },
  {
    description:
      'A message code is used to report status and error messages to the service. The message codes are intended to be machine readable. The service will take care of translating these into user understandable messages if necessary. Example use cases: 1. Worker processes reporting successful startup. 2. Worker processes reporting specific errors (e.g. package staging failure).',
  },
)

export const WorkerShutdownNoticeSchema = t.Object(
  {
    reason: t.Optional(
      t.String({
        description:
          'The reason for the worker shutdown. Current possible values are: "UNKNOWN": shutdown reason is unknown. "PREEMPTION": shutdown reason is preemption. Other possible reasons may be added in the future.',
      }),
    ),
  },
  {
    description:
      'Shutdown notification from workers. This is to be sent by the shutdown script of the worker VM so that the backend knows that the VM is being shut down.',
  },
)

export const WorkerThreadScalingReportSchema = t.Object(
  {
    currentThreadCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Current number of active threads in a worker.',
      }),
    ),
  },
  { description: 'Contains information about the thread scaling information of a worker.' },
)

export const WorkerMessageSchema = t.Object(
  {
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Labels are used to group WorkerMessages. For example, a worker_message about a particular container might have the labels: { "JOB_ID": "2015-04-22", "WORKER_ID": "wordcount-vm-2015…" "CONTAINER_TYPE": "worker", "CONTAINER_ID": "ac1234def"} Label tags typically correspond to Label enum values. However, for ease of development other strings can be used as tags. LABEL_UNSPECIFIED should not be used here.',
      }),
    ),
    time: t.Optional(t.String({ description: 'The timestamp of the worker_message.' })),
    workerHealthReport: t.Optional(WorkerHealthReportSchema),
    workerLifecycleEvent: t.Optional(WorkerLifecycleEventSchema),
    workerMessageCode: t.Optional(WorkerMessageCodeSchema),
    workerMetrics: t.Optional(ResourceUtilizationReportSchema),
    workerShutdownNotice: t.Optional(WorkerShutdownNoticeSchema),
    workerThreadScalingReport: t.Optional(WorkerThreadScalingReportSchema),
  },
  { description: 'WorkerMessage provides information to the backend about a worker.' },
)

export const SendWorkerMessagesRequestSchema = t.Object(
  {
    location: t.Optional(
      t.String({
        description:
          'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job.',
      }),
    ),
    workerMessages: t.Optional(
      t.Array(WorkerMessageSchema, { description: 'The WorkerMessages to send.' }),
    ),
  },
  { description: 'A request for sending worker messages to the service.' },
)

export const WorkerHealthReportResponseSchema = t.Object(
  {
    reportInterval: t.Optional(
      t.String({
        description:
          'A positive value indicates the worker should change its reporting interval to the specified value. The default value of zero means no change in report rate is requested by the server.',
      }),
    ),
  },
  {
    description:
      'WorkerHealthReportResponse contains information returned to the worker in response to a health ping.',
  },
)

export const WorkerShutdownNoticeResponseSchema = t.Object(
  {},
  { description: 'Service-side response to WorkerMessage issuing shutdown notice.' },
)

export const WorkerThreadScalingReportResponseSchema = t.Object(
  {
    recommendedThreadCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Recommended number of threads for a worker.',
      }),
    ),
  },
  { description: 'Contains the thread scaling recommendation for a worker from the backend.' },
)

export const WorkerMessageResponseSchema = t.Object(
  {
    workerHealthReportResponse: t.Optional(WorkerHealthReportResponseSchema),
    workerMetricsResponse: t.Optional(ResourceUtilizationReportResponseSchema),
    workerShutdownNoticeResponse: t.Optional(WorkerShutdownNoticeResponseSchema),
    workerThreadScalingReportResponse: t.Optional(WorkerThreadScalingReportResponseSchema),
  },
  { description: 'A worker_message response allows the server to pass information to the sender.' },
)

export const SendWorkerMessagesResponseSchema = t.Object(
  {
    workerMessageResponses: t.Optional(
      t.Array(WorkerMessageResponseSchema, {
        description: 'The servers response to the worker messages.',
      }),
    ),
  },
  { description: 'The response to the worker messages.' },
)

export const SnapshotJobRequestSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'User specified description of the snapshot. Maybe empty.' }),
    ),
    location: t.Optional(t.String({ description: 'The location that contains this job.' })),
    snapshotSources: t.Optional(
      t.Boolean({ description: 'If true, perform snapshots for sources which support this.' }),
    ),
    ttl: t.Optional(t.String({ description: 'TTL for the snapshot.' })),
  },
  { description: 'Request to create a snapshot of a job.' },
)

export const WorkItemDetailsSchema = t.Object(
  {
    attemptId: t.Optional(t.String({ description: 'Attempt ID of this work item' })),
    endTime: t.Optional(
      t.String({
        description:
          'End time of this work item attempt. If the work item is completed, this is the actual end time of the work item. Otherwise, it is the predicted end time.',
      }),
    ),
    metrics: t.Optional(
      t.Array(MetricUpdateSchema, { description: 'Metrics for this work item.' }),
    ),
    progress: t.Optional(ProgressTimeseriesSchema),
    startTime: t.Optional(t.String({ description: 'Start time of this work item attempt.' })),
    state: t.Optional(
      t.UnionEnum(
        [
          'EXECUTION_STATE_UNKNOWN',
          'EXECUTION_STATE_NOT_STARTED',
          'EXECUTION_STATE_RUNNING',
          'EXECUTION_STATE_SUCCEEDED',
          'EXECUTION_STATE_FAILED',
          'EXECUTION_STATE_CANCELLED',
        ],
        { description: 'State of this work item.', default: undefined },
      ),
    ),
    stragglerInfo: t.Optional(StragglerInfoSchema),
    taskId: t.Optional(t.String({ description: 'Name of this work item.' })),
  },
  { description: 'Information about an individual work item execution.' },
)

export const WorkerDetailsSchema = t.Object(
  {
    workItems: t.Optional(
      t.Array(WorkItemDetailsSchema, {
        description: 'Work items processed by this worker, sorted by time.',
      }),
    ),
    workerName: t.Optional(t.String({ description: 'Name of this worker' })),
  },
  { description: 'Information about a worker' },
)

export const StageExecutionDetailsSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'If present, this response does not contain all requested tasks. To obtain the next page of results, repeat the request with page_token set to this value.',
      }),
    ),
    workers: t.Optional(
      t.Array(WorkerDetailsSchema, { description: 'Workers that have done work on the stage.' }),
    ),
  },
  { description: 'Information about the workers and work items within a stage.' },
)
