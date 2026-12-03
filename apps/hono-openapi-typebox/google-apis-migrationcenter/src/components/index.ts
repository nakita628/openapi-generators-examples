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

export const AssetListSchema = Type.Object(
  {
    assetIds: Type.Optional(
      Type.Array(Type.String(), { description: 'Required. A list of asset IDs' }),
    ),
  },
  { ref: 'AssetList', description: 'Lists the asset IDs of all assets.' },
)

export type AssetList = Static<typeof AssetListSchema>

export const AddAssetsToGroupRequestSchema = Type.Object(
  {
    allowExisting: Type.Optional(
      Type.Boolean({
        description:
          'Optional. When this value is set to `false` and one of the given assets is already an existing member of the group, the operation fails with an `Already Exists` error. When set to `true` this situation is silently ignored by the server. Default value is `false`.',
      }),
    ),
    assets: Type.Optional(AssetListSchema),
    requestId: Type.Optional(
      Type.String({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      }),
    ),
  },
  { ref: 'AddAssetsToGroupRequest', description: 'A request to add assets to a group.' },
)

export type AddAssetsToGroupRequest = Static<typeof AddAssetsToGroupRequestSchema>

export const AggregationCountSchema = Type.Object(
  {},
  { ref: 'AggregationCount', description: 'Object count.' },
)

export type AggregationCount = Static<typeof AggregationCountSchema>

export const AggregationFrequencySchema = Type.Object(
  {},
  { ref: 'AggregationFrequency', description: 'Frequency distribution of all field values.' },
)

export type AggregationFrequency = Static<typeof AggregationFrequencySchema>

export const AggregationHistogramSchema = Type.Object(
  {
    lowerBounds: Type.Optional(
      Type.Array(Type.Number(), {
        description:
          'Lower bounds of buckets. The response will contain `n+1` buckets for `n` bounds. The first bucket will count all assets for which the field value is smaller than the first bound. Subsequent buckets will count assets for which the field value is greater or equal to a lower bound and smaller than the next one. The last bucket will count assets for which the field value is greater or equal to the final lower bound. You can define up to 20 lower bounds.',
      }),
    ),
  },
  {
    ref: 'AggregationHistogram',
    description: 'Histogram of bucketed assets counts by field value.',
  },
)

export type AggregationHistogram = Static<typeof AggregationHistogramSchema>

export const AggregationSumSchema = Type.Object(
  {},
  { ref: 'AggregationSum', description: 'Sum of field values.' },
)

export type AggregationSum = Static<typeof AggregationSumSchema>

export const AggregationSchema = Type.Object(
  {
    count: Type.Optional(AggregationCountSchema),
    field: Type.Optional(
      Type.String({ description: 'The name of the field on which to aggregate.' }),
    ),
    frequency: Type.Optional(AggregationFrequencySchema),
    histogram: Type.Optional(AggregationHistogramSchema),
    sum: Type.Optional(AggregationSumSchema),
  },
  {
    ref: 'Aggregation',
    description:
      'Message describing an aggregation. The message includes the aggregation type, parameters, and the field on which to perform the aggregation.',
  },
)

export type Aggregation = Static<typeof AggregationSchema>

export const AggregateAssetsValuesRequestSchema = Type.Object(
  {
    aggregations: Type.Optional(
      Type.Array(AggregationSchema, {
        description: 'Array of aggregations to perform. Up to 25 aggregations can be defined.',
      }),
    ),
    filter: Type.Optional(
      Type.String({
        description: 'The aggregation will be performed on assets that match the provided filter.',
      }),
    ),
  },
  {
    ref: 'AggregateAssetsValuesRequest',
    description: 'A request to aggregate one or more values.',
  },
)

export type AggregateAssetsValuesRequest = Static<typeof AggregateAssetsValuesRequestSchema>

export const AggregationResultCountSchema = Type.Object(
  { value: Type.Optional(Type.String()) },
  { ref: 'AggregationResultCount', description: 'The result of a count aggregation.' },
)

export type AggregationResultCount = Static<typeof AggregationResultCountSchema>

export const AggregationResultFrequencySchema = Type.Object(
  { values: Type.Optional(Type.Record(Type.String(), Type.String())) },
  {
    ref: 'AggregationResultFrequency',
    description: 'The result of a frequency distribution aggregation.',
  },
)

export type AggregationResultFrequency = Static<typeof AggregationResultFrequencySchema>

export const AggregationResultHistogramBucketSchema = Type.Object(
  {
    count: Type.Optional(Type.String({ description: 'Count of items in the bucket.' })),
    lowerBound: Type.Optional(Type.Number({ description: 'Lower bound - inclusive.' })),
    upperBound: Type.Optional(Type.Number({ description: 'Upper bound - exclusive.' })),
  },
  {
    ref: 'AggregationResultHistogramBucket',
    description:
      'A histogram bucket with a lower and upper bound, and a count of items with a field value between those bounds. The lower bound is inclusive and the upper bound is exclusive. Lower bound may be -infinity and upper bound may be infinity.',
  },
)

export type AggregationResultHistogramBucket = Static<typeof AggregationResultHistogramBucketSchema>

export const AggregationResultHistogramSchema = Type.Object(
  {
    buckets: Type.Optional(
      Type.Array(AggregationResultHistogramBucketSchema, {
        description:
          'Buckets in the histogram. There will be `n+1` buckets matching `n` lower bounds in the request. The first bucket will be from -infinity to the first bound. Subsequent buckets will be between one bound and the next. The final bucket will be from the final bound to infinity.',
      }),
    ),
  },
  {
    ref: 'AggregationResultHistogram',
    description: 'The result of a bucketed histogram aggregation.',
  },
)

export type AggregationResultHistogram = Static<typeof AggregationResultHistogramSchema>

export const AggregationResultSumSchema = Type.Object(
  { value: Type.Optional(Type.Number()) },
  { ref: 'AggregationResultSum', description: 'The result of a sum aggregation.' },
)

export type AggregationResultSum = Static<typeof AggregationResultSumSchema>

export const AggregationResultSchema = Type.Object(
  {
    count: Type.Optional(AggregationResultCountSchema),
    field: Type.Optional(Type.String()),
    frequency: Type.Optional(AggregationResultFrequencySchema),
    histogram: Type.Optional(AggregationResultHistogramSchema),
    sum: Type.Optional(AggregationResultSumSchema),
  },
  { ref: 'AggregationResult', description: 'Message describing a result of an aggregation.' },
)

export type AggregationResult = Static<typeof AggregationResultSchema>

export const AggregateAssetsValuesResponseSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(AggregationResultSchema, { description: 'The aggregation results.' }),
    ),
  },
  {
    ref: 'AggregateAssetsValuesResponse',
    description: 'A response to a request to aggregated assets values.',
  },
)

export type AggregateAssetsValuesResponse = Static<typeof AggregateAssetsValuesResponseSchema>

export const ComputeEngineShapeDescriptorSchema = Type.Object(
  {
    logicalCoreCount: Type.Optional(Type.Integer({ description: 'Number of logical cores.' })),
    machineType: Type.Optional(Type.String({ description: 'Compute Engine machine type.' })),
    memoryMb: Type.Optional(Type.Integer({ description: 'Memory in mebibytes.' })),
    physicalCoreCount: Type.Optional(Type.Integer({ description: 'Number of physical cores.' })),
    series: Type.Optional(Type.String({ description: 'Compute Engine machine series.' })),
  },
  { ref: 'ComputeEngineShapeDescriptor', description: 'Compute Engine target shape descriptor.' },
)

export type ComputeEngineShapeDescriptor = Static<typeof ComputeEngineShapeDescriptorSchema>

export const ComputeEngineMigrationTargetSchema = Type.Object(
  { shape: Type.Optional(ComputeEngineShapeDescriptorSchema) },
  { ref: 'ComputeEngineMigrationTarget', description: 'Compute engine migration target.' },
)

export type ComputeEngineMigrationTarget = Static<typeof ComputeEngineMigrationTargetSchema>

export const FitDescriptorSchema = Type.Object(
  {
    fitLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('FIT_LEVEL_UNSPECIFIED'),
          Type.Literal('FIT'),
          Type.Literal('NO_FIT'),
          Type.Literal('REQUIRES_EFFORT'),
        ],
        { description: 'Fit level.' },
      ),
    ),
  },
  {
    ref: 'FitDescriptor',
    description: 'Describes the fit level of an asset for migration to a specific target.',
  },
)

export type FitDescriptor = Static<typeof FitDescriptorSchema>

export const GoogleKubernetesEngineMigrationTargetSchema = Type.Object(
  {},
  { ref: 'GoogleKubernetesEngineMigrationTarget', description: 'GKE migration target.' },
)

export type GoogleKubernetesEngineMigrationTarget = Static<
  typeof GoogleKubernetesEngineMigrationTargetSchema
>

export const VmwareEngineMigrationTargetSchema = Type.Object(
  {},
  { ref: 'VmwareEngineMigrationTarget', description: 'VMWare engine migration target.' },
)

export type VmwareEngineMigrationTarget = Static<typeof VmwareEngineMigrationTargetSchema>

export const MigrationInsightSchema = Type.Object(
  {
    computeEngineTarget: Type.Optional(ComputeEngineMigrationTargetSchema),
    fit: Type.Optional(FitDescriptorSchema),
    gkeTarget: Type.Optional(GoogleKubernetesEngineMigrationTargetSchema),
    vmwareEngineTarget: Type.Optional(VmwareEngineMigrationTargetSchema),
  },
  { ref: 'MigrationInsight', description: 'An insight about potential migrations for an asset.' },
)

export type MigrationInsight = Static<typeof MigrationInsightSchema>

export const InsightSchema = Type.Object(
  { migrationInsight: Type.Optional(MigrationInsightSchema) },
  { ref: 'Insight', description: 'An insight about an asset.' },
)

export type Insight = Static<typeof InsightSchema>

export const InsightListSchema = Type.Object(
  {
    insights: Type.Optional(
      Type.Array(InsightSchema, {
        description: 'Output only. Insights of the list.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. Update timestamp.', readOnly: true }),
    ),
  },
  { ref: 'InsightList', description: 'Message containing insights list.' },
)

export type InsightList = Static<typeof InsightListSchema>

export const DailyResourceUsageAggregationStatsSchema = Type.Object(
  {
    average: Type.Optional(Type.Number({ description: 'Average usage value.' })),
    median: Type.Optional(Type.Number({ description: 'Median usage value.' })),
    ninteyFifthPercentile: Type.Optional(
      Type.Number({ description: '95th percentile usage value.' }),
    ),
    peak: Type.Optional(Type.Number({ description: 'Peak usage value.' })),
  },
  {
    ref: 'DailyResourceUsageAggregationStats',
    description: 'Statistical aggregation of samples for a single resource usage.',
  },
)

export type DailyResourceUsageAggregationStats = Static<
  typeof DailyResourceUsageAggregationStatsSchema
>

export const DailyResourceUsageAggregationCPUSchema = Type.Object(
  { utilizationPercentage: Type.Optional(DailyResourceUsageAggregationStatsSchema) },
  { ref: 'DailyResourceUsageAggregationCPU', description: 'Statistical aggregation of CPU usage.' },
)

export type DailyResourceUsageAggregationCPU = Static<typeof DailyResourceUsageAggregationCPUSchema>

export const DateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'Date',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type Date = Static<typeof DateSchema>

export const DailyResourceUsageAggregationDiskSchema = Type.Object(
  { iops: Type.Optional(DailyResourceUsageAggregationStatsSchema) },
  {
    ref: 'DailyResourceUsageAggregationDisk',
    description: 'Statistical aggregation of disk usage.',
  },
)

export type DailyResourceUsageAggregationDisk = Static<
  typeof DailyResourceUsageAggregationDiskSchema
>

export const DailyResourceUsageAggregationMemorySchema = Type.Object(
  { utilizationPercentage: Type.Optional(DailyResourceUsageAggregationStatsSchema) },
  {
    ref: 'DailyResourceUsageAggregationMemory',
    description: 'Statistical aggregation of memory usage.',
  },
)

export type DailyResourceUsageAggregationMemory = Static<
  typeof DailyResourceUsageAggregationMemorySchema
>

export const DailyResourceUsageAggregationNetworkSchema = Type.Object(
  {
    egressBps: Type.Optional(DailyResourceUsageAggregationStatsSchema),
    ingressBps: Type.Optional(DailyResourceUsageAggregationStatsSchema),
  },
  {
    ref: 'DailyResourceUsageAggregationNetwork',
    description: 'Statistical aggregation of network usage.',
  },
)

export type DailyResourceUsageAggregationNetwork = Static<
  typeof DailyResourceUsageAggregationNetworkSchema
>

export const DailyResourceUsageAggregationSchema = Type.Object(
  {
    cpu: Type.Optional(DailyResourceUsageAggregationCPUSchema),
    date: Type.Optional(DateSchema),
    disk: Type.Optional(DailyResourceUsageAggregationDiskSchema),
    memory: Type.Optional(DailyResourceUsageAggregationMemorySchema),
    network: Type.Optional(DailyResourceUsageAggregationNetworkSchema),
  },
  { ref: 'DailyResourceUsageAggregation', description: 'Usage data aggregation for a single day.' },
)

export type DailyResourceUsageAggregation = Static<typeof DailyResourceUsageAggregationSchema>

export const AssetPerformanceDataSchema = Type.Object(
  {
    dailyResourceUsageAggregations: Type.Optional(
      Type.Array(DailyResourceUsageAggregationSchema, {
        description:
          'Daily resource usage aggregations. Contains all of the data available for an asset, up to the last 420 days.',
      }),
    ),
  },
  { ref: 'AssetPerformanceData', description: 'Performance data for an asset.' },
)

export type AssetPerformanceData = Static<typeof AssetPerformanceDataSchema>

export const FstabEntrySchema = Type.Object(
  {
    file: Type.Optional(Type.String({ description: 'The mount point for the filesystem.' })),
    freq: Type.Optional(
      Type.Integer({
        description: 'Used by dump to determine which filesystems need to be dumped.',
      }),
    ),
    mntops: Type.Optional(
      Type.String({ description: 'Mount options associated with the filesystem.' }),
    ),
    passno: Type.Optional(
      Type.Integer({
        description:
          'Used by the fsck(8) program to determine the order in which filesystem checks are done at reboot time.',
      }),
    ),
    spec: Type.Optional(
      Type.String({ description: 'The block special device or remote filesystem to be mounted.' }),
    ),
    vfstype: Type.Optional(Type.String({ description: 'The type of the filesystem.' })),
  },
  { ref: 'FstabEntry', description: 'Single fstab entry.' },
)

export type FstabEntry = Static<typeof FstabEntrySchema>

export const FstabEntryListSchema = Type.Object(
  { entries: Type.Optional(Type.Array(FstabEntrySchema, { description: 'Fstab entries.' })) },
  { ref: 'FstabEntryList', description: 'Fstab content.' },
)

export type FstabEntryList = Static<typeof FstabEntryListSchema>

export const HostsEntrySchema = Type.Object(
  {
    hostNames: Type.Optional(
      Type.Array(Type.String(), { description: 'List of host names / aliases.' }),
    ),
    ip: Type.Optional(Type.String({ description: 'IP (raw, IPv4/6 agnostic).' })),
  },
  { ref: 'HostsEntry', description: 'Single /etc/hosts entry.' },
)

export type HostsEntry = Static<typeof HostsEntrySchema>

export const HostsEntryListSchema = Type.Object(
  { entries: Type.Optional(Type.Array(HostsEntrySchema, { description: 'Hosts entries.' })) },
  { ref: 'HostsEntryList', description: 'Hosts content.' },
)

export type HostsEntryList = Static<typeof HostsEntryListSchema>

export const NfsExportSchema = Type.Object(
  {
    exportDirectory: Type.Optional(Type.String({ description: 'The directory being exported.' })),
    hosts: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The hosts or networks to which the export is being shared.',
      }),
    ),
  },
  { ref: 'NfsExport', description: 'NFS export.' },
)

export type NfsExport = Static<typeof NfsExportSchema>

export const NfsExportListSchema = Type.Object(
  { entries: Type.Optional(Type.Array(NfsExportSchema, { description: 'NFS export entries.' })) },
  { ref: 'NfsExportList', description: 'NFS exports.' },
)

export type NfsExportList = Static<typeof NfsExportListSchema>

export const SelinuxSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ description: 'Is SELinux enabled.' })),
    mode: Type.Optional(Type.String({ description: 'SELinux mode enforcing / permissive.' })),
  },
  { ref: 'Selinux', description: 'SELinux details.' },
)

export type Selinux = Static<typeof SelinuxSchema>

export const GuestConfigDetailsSchema = Type.Object(
  {
    fstab: Type.Optional(FstabEntryListSchema),
    hosts: Type.Optional(HostsEntryListSchema),
    issue: Type.Optional(Type.String({ description: 'OS issue (typically /etc/issue in Linux).' })),
    nfsExports: Type.Optional(NfsExportListSchema),
    selinux: Type.Optional(SelinuxSchema),
  },
  { ref: 'GuestConfigDetails', description: 'Guest OS config information.' },
)

export type GuestConfigDetails = Static<typeof GuestConfigDetailsSchema>

export const GuestInstalledApplicationSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Installed application name.' })),
    path: Type.Optional(Type.String({ description: 'Source path.' })),
    time: Type.Optional(Type.String({ description: 'Date application was installed.' })),
    vendor: Type.Optional(Type.String({ description: 'Installed application vendor.' })),
    version: Type.Optional(Type.String({ description: 'Installed application version.' })),
  },
  { ref: 'GuestInstalledApplication', description: 'Guest installed application information.' },
)

export type GuestInstalledApplication = Static<typeof GuestInstalledApplicationSchema>

export const GuestInstalledApplicationListSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(GuestInstalledApplicationSchema, { description: 'Application entries.' }),
    ),
  },
  { ref: 'GuestInstalledApplicationList', description: 'Guest installed application list.' },
)

export type GuestInstalledApplicationList = Static<typeof GuestInstalledApplicationListSchema>

export const NetworkConnectionSchema = Type.Object(
  {
    localIpAddress: Type.Optional(Type.String({ description: 'Local IP address.' })),
    localPort: Type.Optional(Type.Integer({ description: 'Local port.' })),
    pid: Type.Optional(Type.String({ description: 'Process ID.' })),
    processName: Type.Optional(Type.String({ description: 'Process or service name.' })),
    protocol: Type.Optional(Type.String({ description: 'Connection protocol (e.g. TCP/UDP).' })),
    remoteIpAddress: Type.Optional(Type.String({ description: 'Remote IP address.' })),
    remotePort: Type.Optional(Type.Integer({ description: 'Remote port.' })),
    state: Type.Optional(Type.String({ description: 'Connection state (e.g. CONNECTED).' })),
  },
  { ref: 'NetworkConnection' },
)

export type NetworkConnection = Static<typeof NetworkConnectionSchema>

export const NetworkConnectionListSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(NetworkConnectionSchema, { description: 'Network connection entries.' }),
    ),
  },
  { ref: 'NetworkConnectionList', description: 'Network connection list.' },
)

export type NetworkConnectionList = Static<typeof NetworkConnectionListSchema>

export const TimeZoneSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'IANA Time Zone Database time zone, e.g. "America/New_York".' }),
    ),
    version: Type.Optional(
      Type.String({
        description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".',
      }),
    ),
  },
  {
    ref: 'TimeZone',
    description:
      'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  },
)

export type TimeZone = Static<typeof TimeZoneSchema>

export const DateTimeSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
      }),
    ),
    hours: Type.Optional(
      Type.Integer({
        description:
          'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: Type.Optional(
      Type.Integer({
        description: 'Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.',
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
      }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description:
          'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
      }),
    ),
    seconds: Type.Optional(
      Type.Integer({
        description:
          'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
    timeZone: Type.Optional(TimeZoneSchema),
    utcOffset: Type.Optional(
      Type.String({
        description:
          'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
      }),
    ),
  },
  {
    ref: 'DateTime',
    description:
      "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
  },
)

export type DateTime = Static<typeof DateTimeSchema>

export const RuntimeNetworkInfoSchema = Type.Object(
  {
    connections: Type.Optional(NetworkConnectionListSchema),
    netstat: Type.Optional(Type.String({ description: 'Netstat (raw, OS-agnostic).' })),
    netstatTime: Type.Optional(DateTimeSchema),
  },
  { ref: 'RuntimeNetworkInfo', description: 'Runtime networking information.' },
)

export type RuntimeNetworkInfo = Static<typeof RuntimeNetworkInfoSchema>

export const OpenFileDetailsSchema = Type.Object(
  {
    command: Type.Optional(Type.String({ description: 'Opened file command.' })),
    filePath: Type.Optional(Type.String({ description: 'Opened file file path.' })),
    fileType: Type.Optional(Type.String({ description: 'Opened file file type.' })),
    user: Type.Optional(Type.String({ description: 'Opened file user.' })),
  },
  { ref: 'OpenFileDetails', description: 'Open file Information.' },
)

export type OpenFileDetails = Static<typeof OpenFileDetailsSchema>

export const OpenFileListSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(OpenFileDetailsSchema, { description: 'Open file details entries.' }),
    ),
  },
  { ref: 'OpenFileList', description: 'Open file list.' },
)

export type OpenFileList = Static<typeof OpenFileListSchema>

export const RunningProcessSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Process extended attributes.' }),
    ),
    cmdline: Type.Optional(Type.String({ description: 'Process full command line.' })),
    exePath: Type.Optional(Type.String({ description: 'Process binary path.' })),
    pid: Type.Optional(Type.String({ description: 'Process ID.' })),
    user: Type.Optional(Type.String({ description: 'User running the process.' })),
  },
  { ref: 'RunningProcess', description: 'Guest OS running process details.' },
)

export type RunningProcess = Static<typeof RunningProcessSchema>

export const RunningProcessListSchema = Type.Object(
  {
    processes: Type.Optional(
      Type.Array(RunningProcessSchema, { description: 'Running process entries.' }),
    ),
  },
  { ref: 'RunningProcessList', description: 'List of running guest OS processes.' },
)

export type RunningProcessList = Static<typeof RunningProcessListSchema>

export const RunningServiceSchema = Type.Object(
  {
    cmdline: Type.Optional(Type.String({ description: 'Service command line.' })),
    exePath: Type.Optional(Type.String({ description: 'Service binary path.' })),
    name: Type.Optional(Type.String({ description: 'Service name.' })),
    pid: Type.Optional(Type.String({ description: 'Service pid.' })),
    startMode: Type.Optional(
      Type.String({ description: 'Service start mode (raw, OS-agnostic).' }),
    ),
    state: Type.Optional(Type.String({ description: 'Service state (raw, OS-agnostic).' })),
    status: Type.Optional(Type.String({ description: 'Service status.' })),
  },
  { ref: 'RunningService', description: 'Guest OS running service details.' },
)

export type RunningService = Static<typeof RunningServiceSchema>

export const RunningServiceListSchema = Type.Object(
  {
    services: Type.Optional(
      Type.Array(RunningServiceSchema, { description: 'Running service entries.' }),
    ),
  },
  { ref: 'RunningServiceList', description: 'List of running guest OS services.' },
)

export type RunningServiceList = Static<typeof RunningServiceListSchema>

export const GuestRuntimeDetailsSchema = Type.Object(
  {
    domain: Type.Optional(
      Type.String({ description: 'Domain, e.g. c.stratozone-development.internal.' }),
    ),
    installedApps: Type.Optional(GuestInstalledApplicationListSchema),
    lastUptime: Type.Optional(DateSchema),
    machineName: Type.Optional(Type.String({ description: 'Machine name.' })),
    networkInfo: Type.Optional(RuntimeNetworkInfoSchema),
    openFileList: Type.Optional(OpenFileListSchema),
    processes: Type.Optional(RunningProcessListSchema),
    services: Type.Optional(RunningServiceListSchema),
  },
  { ref: 'GuestRuntimeDetails', description: 'Guest OS runtime information.' },
)

export type GuestRuntimeDetails = Static<typeof GuestRuntimeDetailsSchema>

export const GuestOsDetailsSchema = Type.Object(
  {
    config: Type.Optional(GuestConfigDetailsSchema),
    runtime: Type.Optional(GuestRuntimeDetailsSchema),
  },
  { ref: 'GuestOsDetails', description: 'Information from Guest-level collections.' },
)

export type GuestOsDetails = Static<typeof GuestOsDetailsSchema>

export const AwsEc2PlatformDetailsSchema = Type.Object(
  {
    location: Type.Optional(
      Type.String({ description: 'The location of the machine in the AWS format.' }),
    ),
    machineTypeLabel: Type.Optional(
      Type.String({ description: "AWS platform's machine type label." }),
    ),
  },
  { ref: 'AwsEc2PlatformDetails', description: 'AWS EC2 specific details.' },
)

export type AwsEc2PlatformDetails = Static<typeof AwsEc2PlatformDetailsSchema>

export const AzureVmPlatformDetailsSchema = Type.Object(
  {
    location: Type.Optional(
      Type.String({ description: 'The location of the machine in the Azure format.' }),
    ),
    machineTypeLabel: Type.Optional(
      Type.String({ description: "Azure platform's machine type label." }),
    ),
    provisioningState: Type.Optional(
      Type.String({ description: "Azure platform's provisioning state." }),
    ),
  },
  { ref: 'AzureVmPlatformDetails', description: 'Azure VM specific details.' },
)

export type AzureVmPlatformDetails = Static<typeof AzureVmPlatformDetailsSchema>

export const GenericPlatformDetailsSchema = Type.Object(
  {
    location: Type.Optional(
      Type.String({
        description:
          'Free text representation of the machine location. The format of this field should not be relied on. Different VMs in the same location may have different string values for this field.',
      }),
    ),
  },
  { ref: 'GenericPlatformDetails', description: 'Generic platform details.' },
)

export type GenericPlatformDetails = Static<typeof GenericPlatformDetailsSchema>

export const PhysicalPlatformDetailsSchema = Type.Object(
  {
    location: Type.Optional(
      Type.String({
        description:
          'Free text representation of the machine location. The format of this field should not be relied on. Different machines in the same location may have different string values for this field.',
      }),
    ),
  },
  {
    ref: 'PhysicalPlatformDetails',
    description: 'Platform specific details for Physical Machines.',
  },
)

export type PhysicalPlatformDetails = Static<typeof PhysicalPlatformDetailsSchema>

export const VmwarePlatformDetailsSchema = Type.Object(
  {
    esxVersion: Type.Optional(Type.String({ description: 'ESX version.' })),
    osid: Type.Optional(
      Type.String({
        description:
          'VMware os enum - https://vdc-repo.vmware.com/vmwb-repository/dcr-public/da47f910-60ac-438b-8b9b-6122f4d14524/16b7274a-bf8b-4b4c-a05e-746f2aa93c8c/doc/vim.vm.GuestOsDescriptor.GuestOsIdentifier.html.',
      }),
    ),
    vcenterVersion: Type.Optional(Type.String({ description: 'vCenter version.' })),
  },
  { ref: 'VmwarePlatformDetails', description: 'VMware specific details.' },
)

export type VmwarePlatformDetails = Static<typeof VmwarePlatformDetailsSchema>

export const PlatformDetailsSchema = Type.Object(
  {
    awsEc2Details: Type.Optional(AwsEc2PlatformDetailsSchema),
    azureVmDetails: Type.Optional(AzureVmPlatformDetailsSchema),
    genericDetails: Type.Optional(GenericPlatformDetailsSchema),
    physicalDetails: Type.Optional(PhysicalPlatformDetailsSchema),
    vmwareDetails: Type.Optional(VmwarePlatformDetailsSchema),
  },
  { ref: 'PlatformDetails', description: 'Information about the platform.' },
)

export type PlatformDetails = Static<typeof PlatformDetailsSchema>

export const BiosDetailsSchema = Type.Object(
  {
    biosManufacturer: Type.Optional(Type.String({ description: 'BIOS manufacturer.' })),
    biosName: Type.Optional(Type.String({ description: 'BIOS name.' })),
    biosReleaseDate: Type.Optional(Type.String({ description: 'BIOS release date.' })),
    biosVersion: Type.Optional(Type.String({ description: 'BIOS version.' })),
    smbiosUuid: Type.Optional(Type.String({ description: 'SMBIOS UUID.' })),
  },
  { ref: 'BiosDetails', description: 'Details about the BIOS.' },
)

export type BiosDetails = Static<typeof BiosDetailsSchema>

export const VirtualMachineArchitectureDetailsSchema = Type.Object(
  {
    bios: Type.Optional(BiosDetailsSchema),
    cpuArchitecture: Type.Optional(
      Type.String({ description: 'CPU architecture, e.g., "x64-based PC", "x86_64", "i686" etc.' }),
    ),
    cpuManufacturer: Type.Optional(
      Type.String({ description: 'CPU manufacturer, e.g., "Intel", "AMD".' }),
    ),
    cpuName: Type.Optional(
      Type.String({ description: 'CPU name, e.g., "Intel Xeon E5-2690", "AMD EPYC 7571" etc.' }),
    ),
    cpuSocketCount: Type.Optional(
      Type.Integer({ description: 'Number of processor sockets allocated to the machine.' }),
    ),
    cpuThreadCount: Type.Optional(
      Type.Integer({ description: 'Number of CPU threads allocated to the machine.' }),
    ),
    firmware: Type.Optional(Type.String({ description: 'Firmware (BIOS/efi).' })),
    hyperthreading: Type.Optional(
      Type.Union(
        [
          Type.Literal('HYPER_THREADING_UNSPECIFIED'),
          Type.Literal('HYPER_THREADING_DISABLED'),
          Type.Literal('HYPER_THREADING_ENABLED'),
        ],
        { description: 'CPU hyperthreading support.' },
      ),
    ),
    vendor: Type.Optional(Type.String({ description: 'Hardware vendor.' })),
  },
  { ref: 'VirtualMachineArchitectureDetails', description: 'Details of the VM architecture.' },
)

export type VirtualMachineArchitectureDetails = Static<
  typeof VirtualMachineArchitectureDetailsSchema
>

export const DiskPartitionListSchema = Type.Cyclic(
  {
    DiskPartitionSchema: Type.Object(
      {
        capacityBytes: Type.Optional(Type.String({ description: 'Partition capacity.' })),
        fileSystem: Type.Optional(Type.String({ description: 'Partition file system.' })),
        freeBytes: Type.Optional(Type.String({ description: 'Partition free space.' })),
        mountPoint: Type.Optional(
          Type.String({ description: 'Mount pount (Linux/Windows) or drive letter (Windows).' }),
        ),
        subPartitions: Type.Optional(
          Type.Ref('DiskPartitionListSchema', { description: 'Sub-partitions.' }),
        ),
        type: Type.Optional(Type.String({ description: 'Partition type (e.g. BIOS boot).' })),
        uuid: Type.Optional(Type.String({ description: 'Partition UUID.' })),
      },
      { description: 'Disk Partition details.' },
    ),
    DiskPartitionListSchema: Type.Object(
      {
        entries: Type.Optional(
          Type.Array(Type.Ref('DiskPartitionSchema'), { description: 'Partition entries.' }),
        ),
      },
      { description: 'Disk partition list.' },
    ),
  },
  'DiskPartitionListSchema',
  { ref: 'DiskPartitionList' },
)

export type DiskPartitionList = Static<typeof DiskPartitionListSchema>

export const DiskPartitionSchema = Type.Cyclic(
  {
    DiskPartitionListSchema: Type.Object(
      {
        entries: Type.Optional(
          Type.Array(Type.Ref('DiskPartitionSchema'), { description: 'Partition entries.' }),
        ),
      },
      { description: 'Disk partition list.' },
    ),
    DiskPartitionSchema: Type.Object(
      {
        capacityBytes: Type.Optional(Type.String({ description: 'Partition capacity.' })),
        fileSystem: Type.Optional(Type.String({ description: 'Partition file system.' })),
        freeBytes: Type.Optional(Type.String({ description: 'Partition free space.' })),
        mountPoint: Type.Optional(
          Type.String({ description: 'Mount pount (Linux/Windows) or drive letter (Windows).' }),
        ),
        subPartitions: Type.Optional(
          Type.Ref('DiskPartitionListSchema', { description: 'Sub-partitions.' }),
        ),
        type: Type.Optional(Type.String({ description: 'Partition type (e.g. BIOS boot).' })),
        uuid: Type.Optional(Type.String({ description: 'Partition UUID.' })),
      },
      { description: 'Disk Partition details.' },
    ),
  },
  'DiskPartitionSchema',
  { ref: 'DiskPartition' },
)

export type DiskPartition = Static<typeof DiskPartitionSchema>

export const VmwareDiskConfigSchema = Type.Object(
  {
    backingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('BACKING_TYPE_UNSPECIFIED'),
          Type.Literal('BACKING_TYPE_FLAT_V1'),
          Type.Literal('BACKING_TYPE_FLAT_V2'),
          Type.Literal('BACKING_TYPE_PMEM'),
          Type.Literal('BACKING_TYPE_RDM_V1'),
          Type.Literal('BACKING_TYPE_RDM_V2'),
          Type.Literal('BACKING_TYPE_SESPARSE'),
          Type.Literal('BACKING_TYPE_SESPARSE_V1'),
          Type.Literal('BACKING_TYPE_SESPARSE_V2'),
        ],
        { description: 'VMDK backing type.' },
      ),
    ),
    rdmCompatibilityMode: Type.Optional(Type.String({ description: 'RDM compatibility mode.' })),
    shared: Type.Optional(Type.Boolean({ description: 'Is VMDK shared with other VMs.' })),
    vmdkDiskMode: Type.Optional(Type.String({ description: 'VMDK disk mode.' })),
  },
  { ref: 'VmwareDiskConfig', description: 'VMware disk config details.' },
)

export type VmwareDiskConfig = Static<typeof VmwareDiskConfigSchema>

export const DiskEntrySchema = Type.Object(
  {
    diskLabel: Type.Optional(Type.String({ description: 'Disk label.' })),
    diskLabelType: Type.Optional(Type.String({ description: 'Disk label type (e.g. BIOS/GPT)' })),
    hwAddress: Type.Optional(
      Type.String({ description: 'Disk hardware address (e.g. 0:1 for SCSI).' }),
    ),
    interfaceType: Type.Optional(
      Type.String({ description: 'Disks interface type (e.g. SATA/SCSI)' }),
    ),
    partitions: Type.Optional(DiskPartitionListSchema),
    status: Type.Optional(Type.String({ description: 'Disk status (e.g. online).' })),
    totalCapacityBytes: Type.Optional(Type.String({ description: 'Disk capacity.' })),
    totalFreeBytes: Type.Optional(Type.String({ description: 'Disk free space.' })),
    vmwareConfig: Type.Optional(VmwareDiskConfigSchema),
  },
  { ref: 'DiskEntry', description: 'Single disk entry.' },
)

export type DiskEntry = Static<typeof DiskEntrySchema>

export const DiskEntryListSchema = Type.Object(
  { entries: Type.Optional(Type.Array(DiskEntrySchema, { description: 'Disk entries.' })) },
  { ref: 'DiskEntryList', description: 'VM disks.' },
)

export type DiskEntryList = Static<typeof DiskEntryListSchema>

export const VirtualMachineDiskDetailsSchema = Type.Object(
  {
    disks: Type.Optional(DiskEntryListSchema),
    hddTotalCapacityBytes: Type.Optional(Type.String({ description: 'Disk total Capacity.' })),
    hddTotalFreeBytes: Type.Optional(Type.String({ description: 'Total Disk Free Space.' })),
    lsblkJson: Type.Optional(Type.String({ description: 'Raw lsblk output in json.' })),
  },
  { ref: 'VirtualMachineDiskDetails', description: 'Details of VM disks.' },
)

export type VirtualMachineDiskDetails = Static<typeof VirtualMachineDiskDetailsSchema>

export const NetworkAddressSchema = Type.Object(
  {
    assignment: Type.Optional(
      Type.Union(
        [
          Type.Literal('ADDRESS_ASSIGNMENT_UNSPECIFIED'),
          Type.Literal('ADDRESS_ASSIGNMENT_STATIC'),
          Type.Literal('ADDRESS_ASSIGNMENT_DHCP'),
        ],
        { description: 'Whether DHCP is used to assign addresses.' },
      ),
    ),
    bcast: Type.Optional(Type.String({ description: 'Broadcast address.' })),
    fqdn: Type.Optional(Type.String({ description: 'Fully qualified domain name.' })),
    ipAddress: Type.Optional(Type.String({ description: 'Assigned or configured IP Address.' })),
    subnetMask: Type.Optional(Type.String({ description: 'Subnet mask.' })),
  },
  { ref: 'NetworkAddress', description: 'Details of network address.' },
)

export type NetworkAddress = Static<typeof NetworkAddressSchema>

export const NetworkAddressListSchema = Type.Object(
  {
    addresses: Type.Optional(
      Type.Array(NetworkAddressSchema, { description: 'Network address entries.' }),
    ),
  },
  { ref: 'NetworkAddressList', description: 'List of allocated/assigned network addresses.' },
)

export type NetworkAddressList = Static<typeof NetworkAddressListSchema>

export const NetworkAdapterDetailsSchema = Type.Object(
  {
    adapterType: Type.Optional(
      Type.String({ description: 'Network adapter type (e.g. VMXNET3).' }),
    ),
    addresses: Type.Optional(NetworkAddressListSchema),
    macAddress: Type.Optional(Type.String({ description: 'MAC address.' })),
  },
  { ref: 'NetworkAdapterDetails', description: 'Details of network adapter.' },
)

export type NetworkAdapterDetails = Static<typeof NetworkAdapterDetailsSchema>

export const NetworkAdapterListSchema = Type.Object(
  {
    networkAdapters: Type.Optional(
      Type.Array(NetworkAdapterDetailsSchema, { description: 'Network adapter descriptions.' }),
    ),
  },
  { ref: 'NetworkAdapterList', description: 'List of network adapters.' },
)

export type NetworkAdapterList = Static<typeof NetworkAdapterListSchema>

export const VirtualMachineNetworkDetailsSchema = Type.Object(
  {
    defaultGw: Type.Optional(Type.String({ description: 'Default gateway address.' })),
    networkAdapters: Type.Optional(NetworkAdapterListSchema),
    primaryIpAddress: Type.Optional(Type.String({ description: 'IP address of the machine.' })),
    primaryMacAddress: Type.Optional(
      Type.String({
        description:
          'MAC address of the machine. This property is used to uniqly identify the machine.',
      }),
    ),
    publicIpAddress: Type.Optional(
      Type.String({ description: 'Public IP address of the machine.' }),
    ),
  },
  { ref: 'VirtualMachineNetworkDetails', description: 'Details of network adapters and settings.' },
)

export type VirtualMachineNetworkDetails = Static<typeof VirtualMachineNetworkDetailsSchema>

export const VirtualMachineDetailsSchema = Type.Object(
  {
    coreCount: Type.Optional(
      Type.Integer({
        description: 'Number of CPU cores in the VirtualMachine. Must be non-negative.',
      }),
    ),
    createTime: Type.Optional(Type.String({ description: 'VM creation timestamp.' })),
    guestOs: Type.Optional(GuestOsDetailsSchema),
    memoryMb: Type.Optional(
      Type.Integer({
        description: 'The amount of memory in the VirtualMachine. Must be non-negative.',
      }),
    ),
    osFamily: Type.Optional(
      Type.Union(
        [
          Type.Literal('OS_FAMILY_UNKNOWN'),
          Type.Literal('OS_FAMILY_WINDOWS'),
          Type.Literal('OS_FAMILY_LINUX'),
          Type.Literal('OS_FAMILY_UNIX'),
        ],
        { description: 'What family the OS belong to, if known.' },
      ),
    ),
    osName: Type.Optional(
      Type.String({
        description: 'The name of the operating system running on the VirtualMachine.',
      }),
    ),
    osVersion: Type.Optional(
      Type.String({
        description: 'The version of the operating system running on the virtual machine.',
      }),
    ),
    platform: Type.Optional(PlatformDetailsSchema),
    powerState: Type.Optional(
      Type.String({ description: 'Power state of VM (poweredOn or poweredOff).' }),
    ),
    vcenterFolder: Type.Optional(
      Type.String({ description: 'Folder name in vCenter where asset resides.' }),
    ),
    vcenterUrl: Type.Optional(Type.String({ description: 'vCenter URL used in collection.' })),
    vcenterVmId: Type.Optional(Type.String({ description: 'vCenter VM ID.' })),
    vmArchitecture: Type.Optional(VirtualMachineArchitectureDetailsSchema),
    vmDisks: Type.Optional(VirtualMachineDiskDetailsSchema),
    vmName: Type.Optional(Type.String({ description: 'Virtual Machine display name.' })),
    vmNetwork: Type.Optional(VirtualMachineNetworkDetailsSchema),
    vmUuid: Type.Optional(Type.String({ description: 'Virtual Machine unique identifier.' })),
  },
  { ref: 'VirtualMachineDetails', description: 'Details of a VirtualMachine.' },
)

export type VirtualMachineDetails = Static<typeof VirtualMachineDetailsSchema>

export const AssetSchema = Type.Object(
  {
    assignedGroups: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. The list of groups that the asset is assigned to.',
        readOnly: true,
      }),
    ),
    attributes: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Generic asset attributes.' }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when the asset was created.',
        readOnly: true,
      }),
    ),
    insightList: Type.Optional(InsightListSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Labels as key value pairs.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. The full name of the asset.', readOnly: true }),
    ),
    performanceData: Type.Optional(AssetPerformanceDataSchema),
    sources: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. The list of sources contributing to the asset.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when the asset was last updated.',
        readOnly: true,
      }),
    ),
    virtualMachineDetails: Type.Optional(VirtualMachineDetailsSchema),
  },
  {
    ref: 'Asset',
    description:
      'An asset represents a resource in your environment. Asset types include virtual machines and databases.',
  },
)

export type Asset = Static<typeof AssetSchema>

export const CpuUsageSampleSchema = Type.Object(
  {
    utilizedPercentage: Type.Optional(
      Type.Number({
        description:
          'Percentage of total CPU capacity utilized. Must be in the interval [0, 100]. On most systems can be calculated using 100 - idle percentage.',
      }),
    ),
  },
  { ref: 'CpuUsageSample', description: 'CPU usage sample.' },
)

export type CpuUsageSample = Static<typeof CpuUsageSampleSchema>

export const DiskUsageSampleSchema = Type.Object(
  {
    averageIops: Type.Optional(
      Type.Number({
        description: 'Average IOPS sampled over a short window. Must be non-negative.',
      }),
    ),
  },
  { ref: 'DiskUsageSample', description: 'Disk usage sample. Values are across all disks.' },
)

export type DiskUsageSample = Static<typeof DiskUsageSampleSchema>

export const MemoryUsageSampleSchema = Type.Object(
  {
    utilizedPercentage: Type.Optional(
      Type.Number({
        description: 'Percentage of system memory utilized. Must be in the interval [0, 100].',
      }),
    ),
  },
  { ref: 'MemoryUsageSample', description: 'Memory usage sample.' },
)

export type MemoryUsageSample = Static<typeof MemoryUsageSampleSchema>

export const NetworkUsageSampleSchema = Type.Object(
  {
    averageEgressBps: Type.Optional(
      Type.Number({
        description:
          'Average network egress in B/s sampled over a short window. Must be non-negative.',
      }),
    ),
    averageIngressBps: Type.Optional(
      Type.Number({
        description:
          'Average network ingress in B/s sampled over a short window. Must be non-negative.',
      }),
    ),
  },
  {
    ref: 'NetworkUsageSample',
    description: 'Network usage sample. Values are across all network interfaces.',
  },
)

export type NetworkUsageSample = Static<typeof NetworkUsageSampleSchema>

export const PerformanceSampleSchema = Type.Object(
  {
    cpu: Type.Optional(CpuUsageSampleSchema),
    disk: Type.Optional(DiskUsageSampleSchema),
    memory: Type.Optional(MemoryUsageSampleSchema),
    network: Type.Optional(NetworkUsageSampleSchema),
    sampleTime: Type.Optional(Type.String({ description: 'Time the sample was collected.' })),
  },
  { ref: 'PerformanceSample', description: 'Performance data sample.' },
)

export type PerformanceSample = Static<typeof PerformanceSampleSchema>

export const AssetFrameSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Generic asset attributes.' }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Labels as key value pairs.' }),
    ),
    performanceSamples: Type.Optional(
      Type.Array(PerformanceSampleSchema, { description: 'Asset performance data samples.' }),
    ),
    reportTime: Type.Optional(Type.String({ description: 'The time the data was reported.' })),
    traceToken: Type.Optional(
      Type.String({
        description:
          'Optional. Trace token is optionally provided to assist with debugging and traceability.',
      }),
    ),
    virtualMachineDetails: Type.Optional(VirtualMachineDetailsSchema),
  },
  {
    ref: 'AssetFrame',
    description: 'Contains data reported from an inventory source on an asset.',
  },
)

export type AssetFrame = Static<typeof AssetFrameSchema>

export const BatchDeleteAssetsRequestSchema = Type.Object(
  {
    allowMissing: Type.Optional(
      Type.Boolean({
        description:
          'Optional. When this value is set to `true` the request is a no-op for non-existing assets. See https://google.aip.dev/135#delete-if-existing for additional details. Default value is `false`.',
      }),
    ),
    names: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The IDs of the assets to delete. A maximum of 10 assets can be deleted in a batch. format: projects/{project}/locations/{location}/asset/{name}.',
      }),
    ),
  },
  { ref: 'BatchDeleteAssetsRequest', description: 'A request to delete a list of asset.' },
)

export type BatchDeleteAssetsRequest = Static<typeof BatchDeleteAssetsRequestSchema>

export const UpdateAssetRequestSchema = Type.Object(
  {
    asset: Type.Optional(AssetSchema),
    requestId: Type.Optional(
      Type.String({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      }),
    ),
    updateMask: Type.Optional(
      Type.String({
        description:
          'Required. Field mask is used to specify the fields to be overwritten in the `Asset` resource by the update. The values specified in the `update_mask` field are relative to the resource, not the full request. A field will be overwritten if it is in the mask. A single * value in the mask lets you to overwrite all fields.',
      }),
    ),
  },
  { ref: 'UpdateAssetRequest', description: 'A request to update an asset.' },
)

export type UpdateAssetRequest = Static<typeof UpdateAssetRequestSchema>

export const BatchUpdateAssetsRequestSchema = Type.Object(
  {
    requests: Type.Optional(
      Type.Array(UpdateAssetRequestSchema, {
        description:
          'Required. The request message specifying the resources to update. A maximum of 1000 assets can be modified in a batch.',
      }),
    ),
  },
  { ref: 'BatchUpdateAssetsRequest', description: 'A request to update a list of assets.' },
)

export type BatchUpdateAssetsRequest = Static<typeof BatchUpdateAssetsRequestSchema>

export const BatchUpdateAssetsResponseSchema = Type.Object(
  {
    assets: Type.Optional(
      Type.Array(AssetSchema, {
        description:
          'Update asset content. The content only includes values after field mask being applied.',
      }),
    ),
  },
  { ref: 'BatchUpdateAssetsResponse', description: 'Response for updating a list of assets.' },
)

export type BatchUpdateAssetsResponse = Static<typeof BatchUpdateAssetsResponseSchema>

export const CancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type CancelOperationRequest = Static<typeof CancelOperationRequestSchema>

export const MachineSeriesSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description:
          'Code to identify a Compute Engine machine series. Consult https://cloud.google.com/compute/docs/machine-resource#machine_type_comparison for more details on the available series.',
      }),
    ),
  },
  { ref: 'MachineSeries', description: 'A Compute Engine machine series.' },
)

export type MachineSeries = Static<typeof MachineSeriesSchema>

export const MachinePreferencesSchema = Type.Object(
  {
    allowedMachineSeries: Type.Optional(
      Type.Array(MachineSeriesSchema, {
        description:
          'Compute Engine machine series to consider for insights and recommendations. If empty, no restriction is applied on the machine series.',
      }),
    ),
  },
  {
    ref: 'MachinePreferences',
    description:
      'The type of machines to consider when calculating virtual machine migration insights and recommendations. Not all machine types are available in all zones and regions.',
  },
)

export type MachinePreferences = Static<typeof MachinePreferencesSchema>

export const ComputeEnginePreferencesSchema = Type.Object(
  {
    licenseType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LICENSE_TYPE_UNSPECIFIED'),
          Type.Literal('LICENSE_TYPE_DEFAULT'),
          Type.Literal('LICENSE_TYPE_BRING_YOUR_OWN_LICENSE'),
        ],
        {
          description:
            'License type to consider when calculating costs for virtual machine insights and recommendations. If unspecified, costs are calculated based on the default licensing plan.',
        },
      ),
    ),
    machinePreferences: Type.Optional(MachinePreferencesSchema),
    persistentDiskType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PERSISTENT_DISK_TYPE_UNSPECIFIED'),
          Type.Literal('PERSISTENT_DISK_TYPE_STANDARD'),
          Type.Literal('PERSISTENT_DISK_TYPE_BALANCED'),
          Type.Literal('PERSISTENT_DISK_TYPE_SSD'),
        ],
        {
          description:
            'Persistent disk type to use. If unspecified (default), all types are considered, based on available usage data.',
        },
      ),
    ),
  },
  {
    ref: 'ComputeEnginePreferences',
    description: 'The user preferences relating to Compute Engine target platform.',
  },
)

export type ComputeEnginePreferences = Static<typeof ComputeEnginePreferencesSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const ImportErrorSchema = Type.Object(
  {
    errorDetails: Type.Optional(Type.String({ description: 'The error information.' })),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEVERITY_UNSPECIFIED'),
          Type.Literal('ERROR'),
          Type.Literal('WARNING'),
          Type.Literal('INFO'),
        ],
        { description: 'The severity of the error.' },
      ),
    ),
  },
  {
    ref: 'ImportError',
    description: 'A resource that reports the errors encountered while processing an import job.',
  },
)

export type ImportError = Static<typeof ImportErrorSchema>

export const ImportRowErrorSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(ImportErrorSchema, { description: 'The list of errors detected in the row.' }),
    ),
    rowNumber: Type.Optional(
      Type.Integer({ description: 'The row number where the error was detected.' }),
    ),
    vmName: Type.Optional(Type.String({ description: 'The name of the VM in the row.' })),
    vmUuid: Type.Optional(Type.String({ description: 'The VM UUID.' })),
  },
  {
    ref: 'ImportRowError',
    description: 'A resource that reports the import job errors at row level.',
  },
)

export type ImportRowError = Static<typeof ImportRowErrorSchema>

export const FileValidationReportSchema = Type.Object(
  {
    fileErrors: Type.Optional(
      Type.Array(ImportErrorSchema, { description: 'List of file level errors.' }),
    ),
    fileName: Type.Optional(Type.String({ description: 'The name of the file.' })),
    partialReport: Type.Optional(
      Type.Boolean({
        description: 'Flag indicating that processing was aborted due to maximum number of errors.',
      }),
    ),
    rowErrors: Type.Optional(
      Type.Array(ImportRowErrorSchema, {
        description: 'Partial list of rows that encountered validation error.',
      }),
    ),
  },
  {
    ref: 'FileValidationReport',
    description: 'A resource that aggregates the validation errors found in an import job file.',
  },
)

export type FileValidationReport = Static<typeof FileValidationReportSchema>

export const ValidationReportSchema = Type.Object(
  {
    fileValidations: Type.Optional(
      Type.Array(FileValidationReportSchema, { description: 'List of errors found in files.' }),
    ),
    jobErrors: Type.Optional(
      Type.Array(ImportErrorSchema, { description: 'List of job level errors.' }),
    ),
  },
  {
    ref: 'ValidationReport',
    description: 'A resource that aggregates errors across import job files.',
  },
)

export type ValidationReport = Static<typeof ValidationReportSchema>

export const ExecutionReportSchema = Type.Object(
  {
    executionErrors: Type.Optional(ValidationReportSchema),
    framesReported: Type.Optional(
      Type.Integer({ description: 'Total number of asset frames reported for the import job.' }),
    ),
    jobErrors: Type.Optional(
      Type.Array(ImportErrorSchema, {
        description:
          'List of job-level errors. Deprecated, use the job errors under execution_errors instead.',
      }),
    ),
    totalRowsCount: Type.Optional(
      Type.Integer({ description: 'Total number of rows in the import job.' }),
    ),
  },
  {
    ref: 'ExecutionReport',
    description: 'A resource that reports result of the import job execution.',
  },
)

export type ExecutionReport = Static<typeof ExecutionReportSchema>

export const FramesSchema = Type.Object(
  {
    framesData: Type.Optional(
      Type.Array(AssetFrameSchema, { description: 'A repeated field of asset data.' }),
    ),
  },
  { ref: 'Frames', description: 'Collection of frame data.' },
)

export type Frames = Static<typeof FramesSchema>

export const GCSPayloadInfoSchema = Type.Object(
  {
    format: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMPORT_JOB_FORMAT_UNSPECIFIED'),
          Type.Literal('IMPORT_JOB_FORMAT_CMDB'),
          Type.Literal('IMPORT_JOB_FORMAT_RVTOOLS_XLSX'),
          Type.Literal('IMPORT_JOB_FORMAT_RVTOOLS_CSV'),
          Type.Literal('IMPORT_JOB_FORMAT_EXPORTED_AWS_CSV'),
          Type.Literal('IMPORT_JOB_FORMAT_EXPORTED_AZURE_CSV'),
          Type.Literal('IMPORT_JOB_FORMAT_MANUAL_CSV'),
        ],
        { description: 'The import job format.' },
      ),
    ),
    path: Type.Optional(Type.String({ description: 'The payload path in Google Cloud Storage.' })),
  },
  {
    ref: 'GCSPayloadInfo',
    description: 'A resource that represents a payload hosted on Google Cloud Storage.',
  },
)

export type GCSPayloadInfo = Static<typeof GCSPayloadInfoSchema>

export const GroupSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when the group was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the resource.' })),
    displayName: Type.Optional(Type.String({ description: 'User-friendly display name.' })),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Labels as key value pairs.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. The name of the group.', readOnly: true }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when the group was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Group',
    description:
      'A resource that represents an asset group. The purpose of an asset group is to bundle a set of assets that have something in common, while allowing users to add annotations to the group. An asset can belong to multiple groups.',
  },
)

export type Group = Static<typeof GroupSchema>

export const UploadFileInfoSchema = Type.Object(
  {
    headers: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Output only. The headers that were used to sign the URL.',
        readOnly: true,
      }),
    ),
    signedUri: Type.Optional(
      Type.String({ description: 'Output only. Upload URI for the file.', readOnly: true }),
    ),
    uri: Type.Optional(
      Type.String({ description: 'Output only. Upload URI for the file.', readOnly: true }),
    ),
    uriExpirationTime: Type.Optional(
      Type.String({
        description: 'Output only. Expiration time of the upload URI.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'UploadFileInfo',
    description: 'A resource that contains a URI to which a data file can be uploaded.',
  },
)

export type UploadFileInfo = Static<typeof UploadFileInfoSchema>

export const ImportDataFileSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when the file was created.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'User-friendly display name. Maximum length is 63 characters.' }),
    ),
    format: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMPORT_JOB_FORMAT_UNSPECIFIED'),
          Type.Literal('IMPORT_JOB_FORMAT_CMDB'),
          Type.Literal('IMPORT_JOB_FORMAT_RVTOOLS_XLSX'),
          Type.Literal('IMPORT_JOB_FORMAT_RVTOOLS_CSV'),
          Type.Literal('IMPORT_JOB_FORMAT_EXPORTED_AWS_CSV'),
          Type.Literal('IMPORT_JOB_FORMAT_EXPORTED_AZURE_CSV'),
          Type.Literal('IMPORT_JOB_FORMAT_MANUAL_CSV'),
        ],
        { description: 'Required. The payload format.' },
      ),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. The name of the file.', readOnly: true }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('CREATING'), Type.Literal('ACTIVE')],
        { description: 'Output only. The state of the import data file.', readOnly: true },
      ),
    ),
    uploadFileInfo: Type.Optional(UploadFileInfoSchema),
  },
  {
    ref: 'ImportDataFile',
    description: 'A resource that represents a payload file in an import job.',
  },
)

export type ImportDataFile = Static<typeof ImportDataFileSchema>

export const PayloadFileSchema = Type.Object(
  {
    data: Type.Optional(Type.String({ description: 'The file data.' })),
    name: Type.Optional(Type.String({ description: 'The file name.' })),
  },
  { ref: 'PayloadFile', description: 'Payload file for inline import job payload.' },
)

export type PayloadFile = Static<typeof PayloadFileSchema>

export const InlinePayloadInfoSchema = Type.Object(
  {
    format: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMPORT_JOB_FORMAT_UNSPECIFIED'),
          Type.Literal('IMPORT_JOB_FORMAT_CMDB'),
          Type.Literal('IMPORT_JOB_FORMAT_RVTOOLS_XLSX'),
          Type.Literal('IMPORT_JOB_FORMAT_RVTOOLS_CSV'),
          Type.Literal('IMPORT_JOB_FORMAT_EXPORTED_AWS_CSV'),
          Type.Literal('IMPORT_JOB_FORMAT_EXPORTED_AZURE_CSV'),
          Type.Literal('IMPORT_JOB_FORMAT_MANUAL_CSV'),
        ],
        { description: 'The import job format.' },
      ),
    ),
    payload: Type.Optional(
      Type.Array(PayloadFileSchema, { description: 'List of payload files.' }),
    ),
  },
  {
    ref: 'InlinePayloadInfo',
    description: 'A resource that represents the inline import job payload.',
  },
)

export type InlinePayloadInfo = Static<typeof InlinePayloadInfoSchema>

export const ImportJobSchema = Type.Object(
  {
    assetSource: Type.Optional(Type.String({ description: 'Required. Reference to a source.' })),
    completeTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when the import job was completed.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when the import job was created.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'User-friendly display name. Maximum length is 63 characters.' }),
    ),
    executionReport: Type.Optional(ExecutionReportSchema),
    gcsPayload: Type.Optional(GCSPayloadInfoSchema),
    inlinePayload: Type.Optional(InlinePayloadInfoSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Labels as key value pairs.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. The full name of the import job.', readOnly: true }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMPORT_JOB_STATE_UNSPECIFIED'),
          Type.Literal('IMPORT_JOB_STATE_PENDING'),
          Type.Literal('IMPORT_JOB_STATE_RUNNING'),
          Type.Literal('IMPORT_JOB_STATE_COMPLETED'),
          Type.Literal('IMPORT_JOB_STATE_FAILED'),
          Type.Literal('IMPORT_JOB_STATE_VALIDATING'),
          Type.Literal('IMPORT_JOB_STATE_FAILED_VALIDATION'),
          Type.Literal('IMPORT_JOB_STATE_READY'),
        ],
        { description: 'Output only. The state of the import job.', readOnly: true },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when the import job was last updated.',
        readOnly: true,
      }),
    ),
    validationReport: Type.Optional(ValidationReportSchema),
  },
  {
    ref: 'ImportJob',
    description: 'A resource that represents the background job that imports asset frames.',
  },
)

export type ImportJob = Static<typeof ImportJobSchema>

export const ListAssetsResponseSchema = Type.Object(
  {
    assets: Type.Optional(Type.Array(AssetSchema, { description: 'A list of assets.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token identifying a page of results the server should return.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListAssetsResponse', description: 'Response message for listing assets.' },
)

export type ListAssetsResponse = Static<typeof ListAssetsResponseSchema>

export const ListGroupsResponseSchema = Type.Object(
  {
    groups: Type.Optional(Type.Array(GroupSchema, { description: 'The list of Group' })),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token identifying a page of results the server should return.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListGroupsResponse', description: 'A response for listing groups.' },
)

export type ListGroupsResponse = Static<typeof ListGroupsResponseSchema>

export const ListImportDataFilesResponseSchema = Type.Object(
  {
    importDataFiles: Type.Optional(
      Type.Array(ImportDataFileSchema, { description: 'The list of import data files.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  {
    ref: 'ListImportDataFilesResponse',
    description: 'Response for listing payload files of an import job.',
  },
)

export type ListImportDataFilesResponse = Static<typeof ListImportDataFilesResponseSchema>

export const ListImportJobsResponseSchema = Type.Object(
  {
    importJobs: Type.Optional(
      Type.Array(ImportJobSchema, { description: 'The list of import jobs.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token identifying a page of results the server should return.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListImportJobsResponse', description: 'A response for listing import jobs.' },
)

export type ListImportJobsResponse = Static<typeof ListImportJobsResponseSchema>

export const LocationSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description: 'The canonical id for this location. For example: `"us-east1"`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata. For example the available capacity at the given location.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { ref: 'Location', description: 'A resource that represents Google Cloud Platform location.' },
)

export type Location = Static<typeof LocationSchema>

export const ListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
  },
  {
    ref: 'ListLocationsResponse',
    description: 'The response message for Locations.ListLocations.',
  },
)

export type ListLocationsResponse = Static<typeof ListLocationsResponseSchema>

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

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const RegionPreferencesSchema = Type.Object(
  {
    preferredRegions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of preferred regions, ordered by the most preferred region first. Set only valid Google Cloud region names. See https://cloud.google.com/compute/docs/regions-zones for available regions.',
      }),
    ),
  },
  { ref: 'RegionPreferences', description: 'The user preferences relating to target regions.' },
)

export type RegionPreferences = Static<typeof RegionPreferencesSchema>

export const VirtualMachinePreferencesSchema = Type.Object(
  {
    commitmentPlan: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMMITMENT_PLAN_UNSPECIFIED'),
          Type.Literal('COMMITMENT_PLAN_NONE'),
          Type.Literal('COMMITMENT_PLAN_ONE_YEAR'),
          Type.Literal('COMMITMENT_PLAN_THREE_YEARS'),
        ],
        {
          description:
            'Commitment plan to consider when calculating costs for virtual machine insights and recommendations. If you are unsure which value to set, a 3 year commitment plan is often a good value to start with.',
        },
      ),
    ),
    computeEnginePreferences: Type.Optional(ComputeEnginePreferencesSchema),
    regionPreferences: Type.Optional(RegionPreferencesSchema),
    sizingOptimizationStrategy: Type.Optional(
      Type.Union(
        [
          Type.Literal('SIZING_OPTIMIZATION_STRATEGY_UNSPECIFIED'),
          Type.Literal('SIZING_OPTIMIZATION_STRATEGY_SAME_AS_SOURCE'),
          Type.Literal('SIZING_OPTIMIZATION_STRATEGY_MODERATE'),
          Type.Literal('SIZING_OPTIMIZATION_STRATEGY_AGGRESSIVE'),
        ],
        {
          description:
            'Sizing optimization strategy specifies the preferred strategy used when extrapolating usage data to calculate insights and recommendations for a virtual machine. If you are unsure which value to set, a moderate sizing optimization strategy is often a good value to start with.',
        },
      ),
    ),
  },
  {
    ref: 'VirtualMachinePreferences',
    description:
      'VirtualMachinePreferences enables you to create sets of assumptions, for example, a geographical location and pricing track, for your migrated virtual machines. The set of preferences influence recommendations for migrating virtual machine assets.',
  },
)

export type VirtualMachinePreferences = Static<typeof VirtualMachinePreferencesSchema>

export const PreferenceSetSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when the preference set was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'A description of the preference set.' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'User-friendly display name. Maximum length is 63 characters.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. Name of the preference set.', readOnly: true }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when the preference set was last updated.',
        readOnly: true,
      }),
    ),
    virtualMachinePreferences: Type.Optional(VirtualMachinePreferencesSchema),
  },
  {
    ref: 'PreferenceSet',
    description: 'The preferences that apply to all assets in a given context.',
  },
)

export type PreferenceSet = Static<typeof PreferenceSetSchema>

export const ListPreferenceSetsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token identifying a page of results the server should return.',
      }),
    ),
    preferenceSets: Type.Optional(
      Type.Array(PreferenceSetSchema, { description: 'The list of PreferenceSets' }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  {
    ref: 'ListPreferenceSetsResponse',
    description: 'Response message for listing preference sets.',
  },
)

export type ListPreferenceSetsResponse = Static<typeof ListPreferenceSetsResponseSchema>

export const ReportConfigGroupPreferenceSetAssignmentSchema = Type.Object(
  {
    group: Type.Optional(Type.String({ description: 'Required. Name of the group.' })),
    preferenceSet: Type.Optional(
      Type.String({ description: 'Required. Name of the Preference Set.' }),
    ),
  },
  {
    ref: 'ReportConfigGroupPreferenceSetAssignment',
    description: 'Represents a combination of a group with a preference set.',
  },
)

export type ReportConfigGroupPreferenceSetAssignment = Static<
  typeof ReportConfigGroupPreferenceSetAssignmentSchema
>

export const ReportConfigSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when the resource was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Free-text description.' })),
    displayName: Type.Optional(
      Type.String({ description: 'User-friendly display name. Maximum length is 63 characters.' }),
    ),
    groupPreferencesetAssignments: Type.Optional(
      Type.Array(ReportConfigGroupPreferenceSetAssignmentSchema, {
        description: 'Required. Collection of combinations of groups and preference sets.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. Name of resource.', readOnly: true }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when the resource was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ReportConfig',
    description: 'The groups and associated preference sets on which we can generate reports.',
  },
)

export type ReportConfig = Static<typeof ReportConfigSchema>

export const ListReportConfigsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token identifying a page of results the server should return.',
      }),
    ),
    reportConfigs: Type.Optional(
      Type.Array(ReportConfigSchema, { description: 'A list of report configs.' }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListReportConfigsResponse', description: 'Response message for listing report configs.' },
)

export type ListReportConfigsResponse = Static<typeof ListReportConfigsResponseSchema>

export const ReportSummaryChartDataDataPointSchema = Type.Object(
  {
    label: Type.Optional(Type.String({ description: 'The X-axis label for this data point.' })),
    value: Type.Optional(Type.Number({ description: 'The Y-axis value for this data point.' })),
  },
  {
    ref: 'ReportSummaryChartDataDataPoint',
    description: 'Describes a single data point in the Chart.',
  },
)

export type ReportSummaryChartDataDataPoint = Static<typeof ReportSummaryChartDataDataPointSchema>

export const ReportSummaryChartDataSchema = Type.Object(
  {
    dataPoints: Type.Optional(
      Type.Array(ReportSummaryChartDataDataPointSchema, {
        description:
          'Each data point in the chart is represented as a name-value pair with the name being the x-axis label, and the value being the y-axis value.',
      }),
    ),
  },
  {
    ref: 'ReportSummaryChartData',
    description: 'Describes a collection of data points rendered as a Chart.',
  },
)

export type ReportSummaryChartData = Static<typeof ReportSummaryChartDataSchema>

export const ReportSummaryHistogramChartDataBucketSchema = Type.Object(
  {
    count: Type.Optional(Type.String({ description: 'Count of items in the bucket.' })),
    lowerBound: Type.Optional(Type.String({ description: 'Lower bound - inclusive.' })),
    upperBound: Type.Optional(Type.String({ description: 'Upper bound - exclusive.' })),
  },
  {
    ref: 'ReportSummaryHistogramChartDataBucket',
    description:
      'A histogram bucket with a lower and upper bound, and a count of items with a field value between those bounds. The lower bound is inclusive and the upper bound is exclusive. Lower bound may be -infinity and upper bound may be infinity.',
  },
)

export type ReportSummaryHistogramChartDataBucket = Static<
  typeof ReportSummaryHistogramChartDataBucketSchema
>

export const ReportSummaryHistogramChartDataSchema = Type.Object(
  {
    buckets: Type.Optional(
      Type.Array(ReportSummaryHistogramChartDataBucketSchema, {
        description:
          'Buckets in the histogram. There will be `n+1` buckets matching `n` lower bounds in the request. The first bucket will be from -infinity to the first bound. Subsequent buckets will be between one bound and the next. The final bucket will be from the final bound to infinity.',
      }),
    ),
  },
  {
    ref: 'ReportSummaryHistogramChartData',
    description:
      'A Histogram Chart shows a distribution of values into buckets, showing a count of values which fall into a bucket.',
  },
)

export type ReportSummaryHistogramChartData = Static<typeof ReportSummaryHistogramChartDataSchema>

export const ReportSummaryUtilizationChartDataSchema = Type.Object(
  {
    free: Type.Optional(
      Type.String({ description: 'Aggregate value which falls into the "Free" bucket.' }),
    ),
    used: Type.Optional(
      Type.String({ description: 'Aggregate value which falls into the "Used" bucket.' }),
    ),
  },
  {
    ref: 'ReportSummaryUtilizationChartData',
    description:
      'Utilization Chart is a specific type of visualization which displays a metric classified into "Used" and "Free" buckets.',
  },
)

export type ReportSummaryUtilizationChartData = Static<
  typeof ReportSummaryUtilizationChartDataSchema
>

export const ReportSummaryAssetAggregateStatsSchema = Type.Object(
  {
    assetAge: Type.Optional(ReportSummaryChartDataSchema),
    coreCountHistogram: Type.Optional(ReportSummaryHistogramChartDataSchema),
    memoryBytesHistogram: Type.Optional(ReportSummaryHistogramChartDataSchema),
    memoryUtilization: Type.Optional(ReportSummaryChartDataSchema),
    memoryUtilizationChart: Type.Optional(ReportSummaryUtilizationChartDataSchema),
    operatingSystem: Type.Optional(ReportSummaryChartDataSchema),
    storageBytesHistogram: Type.Optional(ReportSummaryHistogramChartDataSchema),
    storageUtilization: Type.Optional(ReportSummaryChartDataSchema),
    storageUtilizationChart: Type.Optional(ReportSummaryUtilizationChartDataSchema),
    totalAssets: Type.Optional(
      Type.String({ description: 'Count of the number of unique assets in this collection.' }),
    ),
    totalCores: Type.Optional(
      Type.String({
        description: 'Sum of the CPU core count of all the assets in this collection.',
      }),
    ),
    totalMemoryBytes: Type.Optional(
      Type.String({
        description: 'Sum of the memory in bytes of all the assets in this collection.',
      }),
    ),
    totalStorageBytes: Type.Optional(
      Type.String({
        description: 'Sum of persistent storage in bytes of all the assets in this collection.',
      }),
    ),
  },
  {
    ref: 'ReportSummaryAssetAggregateStats',
    description: 'Aggregate statistics for a collection of assets.',
  },
)

export type ReportSummaryAssetAggregateStats = Static<typeof ReportSummaryAssetAggregateStatsSchema>

export const ReportSummaryMachineSeriesAllocationSchema = Type.Object(
  {
    allocatedAssetCount: Type.Optional(
      Type.String({ description: 'Count of assets allocated to this machine series.' }),
    ),
    machineSeries: Type.Optional(MachineSeriesSchema),
  },
  {
    ref: 'ReportSummaryMachineSeriesAllocation',
    description:
      'Represents a data point tracking the count of assets allocated for a specific Machine Series.',
  },
)

export type ReportSummaryMachineSeriesAllocation = Static<
  typeof ReportSummaryMachineSeriesAllocationSchema
>

export const ReportSummaryMachineFindingSchema = Type.Object(
  {
    allocatedAssetCount: Type.Optional(
      Type.String({ description: 'Count of assets which were allocated.' }),
    ),
    allocatedDiskTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('PERSISTENT_DISK_TYPE_UNSPECIFIED'),
          Type.Literal('PERSISTENT_DISK_TYPE_STANDARD'),
          Type.Literal('PERSISTENT_DISK_TYPE_BALANCED'),
          Type.Literal('PERSISTENT_DISK_TYPE_SSD'),
        ]),
        { description: 'Set of disk types allocated to assets.' },
      ),
    ),
    allocatedRegions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Set of regions in which the assets were allocated.',
      }),
    ),
    machineSeriesAllocations: Type.Optional(
      Type.Array(ReportSummaryMachineSeriesAllocationSchema, {
        description: 'Distribution of assets based on the Machine Series.',
      }),
    ),
  },
  {
    ref: 'ReportSummaryMachineFinding',
    description: 'A set of findings that applies to assets of type Virtual/Physical Machine.',
  },
)

export type ReportSummaryMachineFinding = Static<typeof ReportSummaryMachineFindingSchema>

export const MoneySchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({ description: 'The three-letter currency code defined in ISO 4217.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      }),
    ),
    units: Type.Optional(
      Type.String({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      }),
    ),
  },
  { ref: 'Money', description: 'Represents an amount of money with its currency type.' },
)

export type Money = Static<typeof MoneySchema>

export const ReportSummaryGroupPreferenceSetFindingSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Description for the Preference Set.' })),
    displayName: Type.Optional(Type.String({ description: 'Display Name of the Preference Set' })),
    machineFinding: Type.Optional(ReportSummaryMachineFindingSchema),
    machinePreferences: Type.Optional(VirtualMachinePreferencesSchema),
    monthlyCostCompute: Type.Optional(MoneySchema),
    monthlyCostNetworkEgress: Type.Optional(MoneySchema),
    monthlyCostOsLicense: Type.Optional(MoneySchema),
    monthlyCostOther: Type.Optional(MoneySchema),
    monthlyCostStorage: Type.Optional(MoneySchema),
    monthlyCostTotal: Type.Optional(MoneySchema),
    preferredRegion: Type.Optional(
      Type.String({ description: 'Target region for this Preference Set' }),
    ),
    pricingTrack: Type.Optional(
      Type.String({
        description: 'Text describing the pricing track specified for this Preference Set',
      }),
    ),
    topPriority: Type.Optional(
      Type.String({
        description: 'Text describing the business priority specified for this Preference Set',
      }),
    ),
  },
  {
    ref: 'ReportSummaryGroupPreferenceSetFinding',
    description: 'Summary Findings for a specific Group/PreferenceSet combination.',
  },
)

export type ReportSummaryGroupPreferenceSetFinding = Static<
  typeof ReportSummaryGroupPreferenceSetFindingSchema
>

export const ReportSummaryGroupFindingSchema = Type.Object(
  {
    assetAggregateStats: Type.Optional(ReportSummaryAssetAggregateStatsSchema),
    description: Type.Optional(Type.String({ description: 'Description for the Group.' })),
    displayName: Type.Optional(Type.String({ description: 'Display Name for the Group.' })),
    overlappingAssetCount: Type.Optional(
      Type.String({
        description:
          'Count of the number of assets in this group which are also included in another group within the same report.',
      }),
    ),
    preferenceSetFindings: Type.Optional(
      Type.Array(ReportSummaryGroupPreferenceSetFindingSchema, {
        description: 'Findings for each of the PreferenceSets for this group.',
      }),
    ),
  },
  { ref: 'ReportSummaryGroupFinding', description: 'Summary Findings for a specific Group.' },
)

export type ReportSummaryGroupFinding = Static<typeof ReportSummaryGroupFindingSchema>

export const ReportSummarySchema = Type.Object(
  {
    allAssetsStats: Type.Optional(ReportSummaryAssetAggregateStatsSchema),
    groupFindings: Type.Optional(
      Type.Array(ReportSummaryGroupFindingSchema, {
        description: 'Findings for each Group included in this report.',
      }),
    ),
  },
  {
    ref: 'ReportSummary',
    description:
      'Describes the Summary view of a Report, which contains aggregated values for all the groups and preference sets included in this Report.',
  },
)

export type ReportSummary = Static<typeof ReportSummarySchema>

export const ReportSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Creation timestamp.', readOnly: true }),
    ),
    description: Type.Optional(Type.String({ description: 'Free-text description.' })),
    displayName: Type.Optional(
      Type.String({ description: 'User-friendly display name. Maximum length is 63 characters.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. Name of resource.', readOnly: true }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
        ],
        { description: 'Report creation state.' },
      ),
    ),
    summary: Type.Optional(ReportSummarySchema),
    type: Type.Optional(
      Type.Union([Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('TOTAL_COST_OF_OWNERSHIP')], {
        description: 'Report type.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. Last update timestamp.', readOnly: true }),
    ),
  },
  {
    ref: 'Report',
    description: 'Report represents a point-in-time rendering of the ReportConfig results.',
  },
)

export type Report = Static<typeof ReportSchema>

export const ListReportsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token identifying a page of results the server should return.',
      }),
    ),
    reports: Type.Optional(Type.Array(ReportSchema, { description: 'The list of Reports.' })),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListReportsResponse', description: 'Response message for listing Reports.' },
)

export type ListReportsResponse = Static<typeof ListReportsResponseSchema>

export const SourceSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when the source was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Free-text description.' })),
    displayName: Type.Optional(Type.String({ description: 'User-friendly display name.' })),
    isManaged: Type.Optional(
      Type.Boolean({ description: 'If `true`, the source is managed by other service(s).' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. The full name of the source.', readOnly: true }),
    ),
    pendingFrameCount: Type.Optional(
      Type.Integer({
        description: 'Output only. Number of frames that are still being processed.',
        readOnly: true,
      }),
    ),
    priority: Type.Optional(
      Type.Integer({
        description:
          'The information confidence of the source. The higher the value, the higher the confidence.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('SOURCE_TYPE_UNKNOWN'),
          Type.Literal('SOURCE_TYPE_UPLOAD'),
          Type.Literal('SOURCE_TYPE_GUEST_OS_SCAN'),
          Type.Literal('SOURCE_TYPE_INVENTORY_SCAN'),
          Type.Literal('SOURCE_TYPE_CUSTOM'),
        ],
        { description: 'Data source type.' },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when the source was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Source',
    description:
      'Source represents an object from which asset information is streamed to Migration Center.',
  },
)

export type Source = Static<typeof SourceSchema>

export const ListSourcesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token identifying a page of results the server should return.',
      }),
    ),
    sources: Type.Optional(Type.Array(SourceSchema, { description: 'The list of sources.' })),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListSourcesResponse', description: 'Response message for listing sources.' },
)

export type ListSourcesResponse = Static<typeof ListSourcesResponseSchema>

export const OperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    requestedCancellation: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    statusMessage: Type.Optional(
      Type.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: Type.Optional(
      Type.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: Type.Optional(
      Type.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'OperationMetadata',
    description: 'Represents the metadata of the long-running operation.',
  },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

export const RemoveAssetsFromGroupRequestSchema = Type.Object(
  {
    allowMissing: Type.Optional(
      Type.Boolean({
        description:
          'Optional. When this value is set to `false` and one of the given assets is not an existing member of the group, the operation fails with a `Not Found` error. When set to `true` this situation is silently ignored by the server. Default value is `false`.',
      }),
    ),
    assets: Type.Optional(AssetListSchema),
    requestId: Type.Optional(
      Type.String({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      }),
    ),
  },
  { ref: 'RemoveAssetsFromGroupRequest', description: 'A request to remove assets from a group.' },
)

export type RemoveAssetsFromGroupRequest = Static<typeof RemoveAssetsFromGroupRequestSchema>

export const ReportAssetFramesResponseSchema = Type.Object(
  {},
  { ref: 'ReportAssetFramesResponse', description: 'A response to a call to `ReportAssetFrame`.' },
)

export type ReportAssetFramesResponse = Static<typeof ReportAssetFramesResponseSchema>

export const RunImportJobRequestSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.String({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      }),
    ),
  },
  { ref: 'RunImportJobRequest', description: 'A request to run an import job.' },
)

export type RunImportJobRequest = Static<typeof RunImportJobRequestSchema>

export const SettingsSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Output only. The name of the resource.', readOnly: true }),
    ),
    preferenceSet: Type.Optional(
      Type.String({ description: 'The preference set used by default for a project.' }),
    ),
  },
  {
    ref: 'Settings',
    description: 'Describes the Migration Center settings related to the project.',
  },
)

export type Settings = Static<typeof SettingsSchema>

export const ValidateImportJobRequestSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.String({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      }),
    ),
  },
  { ref: 'ValidateImportJobRequest', description: 'A request to validate an import job.' },
)

export type ValidateImportJobRequest = Static<typeof ValidateImportJobRequestSchema>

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
