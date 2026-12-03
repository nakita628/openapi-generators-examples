import { t } from 'elysia'

export const AssetListSchema = t.Object(
  { assetIds: t.Optional(t.Array(t.String(), { description: 'Required. A list of asset IDs' })) },
  { description: 'Lists the asset IDs of all assets.' },
)

export const AddAssetsToGroupRequestSchema = t.Object(
  {
    allowExisting: t.Optional(
      t.Boolean({
        description:
          'Optional. When this value is set to `false` and one of the given assets is already an existing member of the group, the operation fails with an `Already Exists` error. When set to `true` this situation is silently ignored by the server. Default value is `false`.',
      }),
    ),
    assets: t.Optional(AssetListSchema),
    requestId: t.Optional(
      t.String({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      }),
    ),
  },
  { description: 'A request to add assets to a group.' },
)

export const AggregationCountSchema = t.Object({}, { description: 'Object count.' })

export const AggregationFrequencySchema = t.Object(
  {},
  { description: 'Frequency distribution of all field values.' },
)

export const AggregationHistogramSchema = t.Object(
  {
    lowerBounds: t.Optional(
      t.Array(t.Number({ format: 'double' }), {
        description:
          'Lower bounds of buckets. The response will contain `n+1` buckets for `n` bounds. The first bucket will count all assets for which the field value is smaller than the first bound. Subsequent buckets will count assets for which the field value is greater or equal to a lower bound and smaller than the next one. The last bucket will count assets for which the field value is greater or equal to the final lower bound. You can define up to 20 lower bounds.',
      }),
    ),
  },
  { description: 'Histogram of bucketed assets counts by field value.' },
)

export const AggregationSumSchema = t.Object({}, { description: 'Sum of field values.' })

export const AggregationSchema = t.Object(
  {
    count: t.Optional(AggregationCountSchema),
    field: t.Optional(t.String({ description: 'The name of the field on which to aggregate.' })),
    frequency: t.Optional(AggregationFrequencySchema),
    histogram: t.Optional(AggregationHistogramSchema),
    sum: t.Optional(AggregationSumSchema),
  },
  {
    description:
      'Message describing an aggregation. The message includes the aggregation type, parameters, and the field on which to perform the aggregation.',
  },
)

export const AggregateAssetsValuesRequestSchema = t.Object(
  {
    aggregations: t.Optional(
      t.Array(AggregationSchema, {
        description: 'Array of aggregations to perform. Up to 25 aggregations can be defined.',
      }),
    ),
    filter: t.Optional(
      t.String({
        description: 'The aggregation will be performed on assets that match the provided filter.',
      }),
    ),
  },
  { description: 'A request to aggregate one or more values.' },
)

export const AggregationResultCountSchema = t.Object(
  { value: t.Optional(t.String()) },
  { description: 'The result of a count aggregation.' },
)

export const AggregationResultFrequencySchema = t.Object(
  { values: t.Optional(t.Record(t.String(), t.String())) },
  { description: 'The result of a frequency distribution aggregation.' },
)

export const AggregationResultHistogramBucketSchema = t.Object(
  {
    count: t.Optional(t.String({ description: 'Count of items in the bucket.' })),
    lowerBound: t.Optional(t.Number({ format: 'double', description: 'Lower bound - inclusive.' })),
    upperBound: t.Optional(t.Number({ format: 'double', description: 'Upper bound - exclusive.' })),
  },
  {
    description:
      'A histogram bucket with a lower and upper bound, and a count of items with a field value between those bounds. The lower bound is inclusive and the upper bound is exclusive. Lower bound may be -infinity and upper bound may be infinity.',
  },
)

export const AggregationResultHistogramSchema = t.Object(
  {
    buckets: t.Optional(
      t.Array(AggregationResultHistogramBucketSchema, {
        description:
          'Buckets in the histogram. There will be `n+1` buckets matching `n` lower bounds in the request. The first bucket will be from -infinity to the first bound. Subsequent buckets will be between one bound and the next. The final bucket will be from the final bound to infinity.',
      }),
    ),
  },
  { description: 'The result of a bucketed histogram aggregation.' },
)

export const AggregationResultSumSchema = t.Object(
  { value: t.Optional(t.Number({ format: 'double' })) },
  { description: 'The result of a sum aggregation.' },
)

export const AggregationResultSchema = t.Object(
  {
    count: t.Optional(AggregationResultCountSchema),
    field: t.Optional(t.String()),
    frequency: t.Optional(AggregationResultFrequencySchema),
    histogram: t.Optional(AggregationResultHistogramSchema),
    sum: t.Optional(AggregationResultSumSchema),
  },
  { description: 'Message describing a result of an aggregation.' },
)

export const AggregateAssetsValuesResponseSchema = t.Object(
  {
    results: t.Optional(
      t.Array(AggregationResultSchema, { description: 'The aggregation results.' }),
    ),
  },
  { description: 'A response to a request to aggregated assets values.' },
)

export const ComputeEngineShapeDescriptorSchema = t.Object(
  {
    logicalCoreCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of logical cores.',
      }),
    ),
    machineType: t.Optional(t.String({ description: 'Compute Engine machine type.' })),
    memoryMb: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Memory in mebibytes.',
      }),
    ),
    physicalCoreCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of physical cores.',
      }),
    ),
    series: t.Optional(t.String({ description: 'Compute Engine machine series.' })),
  },
  { description: 'Compute Engine target shape descriptor.' },
)

export const ComputeEngineMigrationTargetSchema = t.Object(
  { shape: t.Optional(ComputeEngineShapeDescriptorSchema) },
  { description: 'Compute engine migration target.' },
)

export const FitDescriptorSchema = t.Object(
  {
    fitLevel: t.Optional(
      t.UnionEnum(['FIT_LEVEL_UNSPECIFIED', 'FIT', 'NO_FIT', 'REQUIRES_EFFORT'], {
        description: 'Fit level.',
        default: undefined,
      }),
    ),
  },
  { description: 'Describes the fit level of an asset for migration to a specific target.' },
)

export const GoogleKubernetesEngineMigrationTargetSchema = t.Object(
  {},
  { description: 'GKE migration target.' },
)

export const VmwareEngineMigrationTargetSchema = t.Object(
  {},
  { description: 'VMWare engine migration target.' },
)

export const MigrationInsightSchema = t.Object(
  {
    computeEngineTarget: t.ReadonlyOptional(ComputeEngineMigrationTargetSchema),
    fit: t.ReadonlyOptional(FitDescriptorSchema),
    gkeTarget: t.ReadonlyOptional(GoogleKubernetesEngineMigrationTargetSchema),
    vmwareEngineTarget: t.ReadonlyOptional(VmwareEngineMigrationTargetSchema),
  },
  { description: 'An insight about potential migrations for an asset.' },
)

export const InsightSchema = t.Object(
  { migrationInsight: t.ReadonlyOptional(MigrationInsightSchema) },
  { description: 'An insight about an asset.' },
)

export const InsightListSchema = t.Object(
  {
    insights: t.ReadonlyOptional(
      t.Array(InsightSchema, { description: 'Output only. Insights of the list.', readOnly: true }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Update timestamp.', readOnly: true }),
    ),
  },
  { description: 'Message containing insights list.' },
)

export const DailyResourceUsageAggregationStatsSchema = t.Object(
  {
    average: t.Optional(t.Number({ format: 'float', description: 'Average usage value.' })),
    median: t.Optional(t.Number({ format: 'float', description: 'Median usage value.' })),
    ninteyFifthPercentile: t.Optional(
      t.Number({ format: 'float', description: '95th percentile usage value.' }),
    ),
    peak: t.Optional(t.Number({ format: 'float', description: 'Peak usage value.' })),
  },
  { description: 'Statistical aggregation of samples for a single resource usage.' },
)

export const DailyResourceUsageAggregationCPUSchema = t.Object(
  { utilizationPercentage: t.Optional(DailyResourceUsageAggregationStatsSchema) },
  { description: 'Statistical aggregation of CPU usage.' },
)

export const DateSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export const DailyResourceUsageAggregationDiskSchema = t.Object(
  { iops: t.Optional(DailyResourceUsageAggregationStatsSchema) },
  { description: 'Statistical aggregation of disk usage.' },
)

export const DailyResourceUsageAggregationMemorySchema = t.Object(
  { utilizationPercentage: t.Optional(DailyResourceUsageAggregationStatsSchema) },
  { description: 'Statistical aggregation of memory usage.' },
)

export const DailyResourceUsageAggregationNetworkSchema = t.Object(
  {
    egressBps: t.Optional(DailyResourceUsageAggregationStatsSchema),
    ingressBps: t.Optional(DailyResourceUsageAggregationStatsSchema),
  },
  { description: 'Statistical aggregation of network usage.' },
)

export const DailyResourceUsageAggregationSchema = t.Object(
  {
    cpu: t.Optional(DailyResourceUsageAggregationCPUSchema),
    date: t.Optional(DateSchema),
    disk: t.Optional(DailyResourceUsageAggregationDiskSchema),
    memory: t.Optional(DailyResourceUsageAggregationMemorySchema),
    network: t.Optional(DailyResourceUsageAggregationNetworkSchema),
  },
  { description: 'Usage data aggregation for a single day.' },
)

export const AssetPerformanceDataSchema = t.Object(
  {
    dailyResourceUsageAggregations: t.Optional(
      t.Array(DailyResourceUsageAggregationSchema, {
        description:
          'Daily resource usage aggregations. Contains all of the data available for an asset, up to the last 420 days.',
      }),
    ),
  },
  { description: 'Performance data for an asset.' },
)

export const FstabEntrySchema = t.Object(
  {
    file: t.Optional(t.String({ description: 'The mount point for the filesystem.' })),
    freq: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Used by dump to determine which filesystems need to be dumped.',
      }),
    ),
    mntops: t.Optional(t.String({ description: 'Mount options associated with the filesystem.' })),
    passno: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Used by the fsck(8) program to determine the order in which filesystem checks are done at reboot time.',
      }),
    ),
    spec: t.Optional(
      t.String({ description: 'The block special device or remote filesystem to be mounted.' }),
    ),
    vfstype: t.Optional(t.String({ description: 'The type of the filesystem.' })),
  },
  { description: 'Single fstab entry.' },
)

export const FstabEntryListSchema = t.Object(
  { entries: t.Optional(t.Array(FstabEntrySchema, { description: 'Fstab entries.' })) },
  { description: 'Fstab content.' },
)

export const HostsEntrySchema = t.Object(
  {
    hostNames: t.Optional(t.Array(t.String(), { description: 'List of host names / aliases.' })),
    ip: t.Optional(t.String({ description: 'IP (raw, IPv4/6 agnostic).' })),
  },
  { description: 'Single /etc/hosts entry.' },
)

export const HostsEntryListSchema = t.Object(
  { entries: t.Optional(t.Array(HostsEntrySchema, { description: 'Hosts entries.' })) },
  { description: 'Hosts content.' },
)

export const NfsExportSchema = t.Object(
  {
    exportDirectory: t.Optional(t.String({ description: 'The directory being exported.' })),
    hosts: t.Optional(
      t.Array(t.String(), {
        description: 'The hosts or networks to which the export is being shared.',
      }),
    ),
  },
  { description: 'NFS export.' },
)

export const NfsExportListSchema = t.Object(
  { entries: t.Optional(t.Array(NfsExportSchema, { description: 'NFS export entries.' })) },
  { description: 'NFS exports.' },
)

export const SelinuxSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean({ description: 'Is SELinux enabled.' })),
    mode: t.Optional(t.String({ description: 'SELinux mode enforcing / permissive.' })),
  },
  { description: 'SELinux details.' },
)

export const GuestConfigDetailsSchema = t.Object(
  {
    fstab: t.Optional(FstabEntryListSchema),
    hosts: t.Optional(HostsEntryListSchema),
    issue: t.Optional(t.String({ description: 'OS issue (typically /etc/issue in Linux).' })),
    nfsExports: t.Optional(NfsExportListSchema),
    selinux: t.Optional(SelinuxSchema),
  },
  { description: 'Guest OS config information.' },
)

export const GuestInstalledApplicationSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Installed application name.' })),
    path: t.Optional(t.String({ description: 'Source path.' })),
    time: t.Optional(t.String({ description: 'Date application was installed.' })),
    vendor: t.Optional(t.String({ description: 'Installed application vendor.' })),
    version: t.Optional(t.String({ description: 'Installed application version.' })),
  },
  { description: 'Guest installed application information.' },
)

export const GuestInstalledApplicationListSchema = t.Object(
  {
    entries: t.Optional(
      t.Array(GuestInstalledApplicationSchema, { description: 'Application entries.' }),
    ),
  },
  { description: 'Guest installed application list.' },
)

export const NetworkConnectionSchema = t.Object({
  localIpAddress: t.Optional(t.String({ description: 'Local IP address.' })),
  localPort: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Local port.',
    }),
  ),
  pid: t.Optional(t.String({ description: 'Process ID.' })),
  processName: t.Optional(t.String({ description: 'Process or service name.' })),
  protocol: t.Optional(t.String({ description: 'Connection protocol (e.g. TCP/UDP).' })),
  remoteIpAddress: t.Optional(t.String({ description: 'Remote IP address.' })),
  remotePort: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Remote port.',
    }),
  ),
  state: t.Optional(t.String({ description: 'Connection state (e.g. CONNECTED).' })),
})

export const NetworkConnectionListSchema = t.Object(
  {
    entries: t.Optional(
      t.Array(NetworkConnectionSchema, { description: 'Network connection entries.' }),
    ),
  },
  { description: 'Network connection list.' },
)

export const TimeZoneSchema = t.Object(
  {
    id: t.Optional(
      t.String({ description: 'IANA Time Zone Database time zone, e.g. "America/New_York".' }),
    ),
    version: t.Optional(
      t.String({ description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".' }),
    ),
  },
  {
    description:
      'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  },
)

export const DateTimeSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
      }),
    ),
    hours: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.',
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
      }),
    ),
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
      }),
    ),
    seconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
    timeZone: t.Optional(TimeZoneSchema),
    utcOffset: t.Optional(
      t.String({
        description:
          'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
      }),
    ),
  },
  {
    description:
      "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
  },
)

export const RuntimeNetworkInfoSchema = t.Object(
  {
    connections: t.Optional(NetworkConnectionListSchema),
    netstat: t.Optional(t.String({ description: 'Netstat (raw, OS-agnostic).' })),
    netstatTime: t.Optional(DateTimeSchema),
  },
  { description: 'Runtime networking information.' },
)

export const OpenFileDetailsSchema = t.Object(
  {
    command: t.Optional(t.String({ description: 'Opened file command.' })),
    filePath: t.Optional(t.String({ description: 'Opened file file path.' })),
    fileType: t.Optional(t.String({ description: 'Opened file file type.' })),
    user: t.Optional(t.String({ description: 'Opened file user.' })),
  },
  { description: 'Open file Information.' },
)

export const OpenFileListSchema = t.Object(
  {
    entries: t.Optional(
      t.Array(OpenFileDetailsSchema, { description: 'Open file details entries.' }),
    ),
  },
  { description: 'Open file list.' },
)

export const RunningProcessSchema = t.Object(
  {
    attributes: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Process extended attributes.' }),
    ),
    cmdline: t.Optional(t.String({ description: 'Process full command line.' })),
    exePath: t.Optional(t.String({ description: 'Process binary path.' })),
    pid: t.Optional(t.String({ description: 'Process ID.' })),
    user: t.Optional(t.String({ description: 'User running the process.' })),
  },
  { description: 'Guest OS running process details.' },
)

export const RunningProcessListSchema = t.Object(
  {
    processes: t.Optional(
      t.Array(RunningProcessSchema, { description: 'Running process entries.' }),
    ),
  },
  { description: 'List of running guest OS processes.' },
)

export const RunningServiceSchema = t.Object(
  {
    cmdline: t.Optional(t.String({ description: 'Service command line.' })),
    exePath: t.Optional(t.String({ description: 'Service binary path.' })),
    name: t.Optional(t.String({ description: 'Service name.' })),
    pid: t.Optional(t.String({ description: 'Service pid.' })),
    startMode: t.Optional(t.String({ description: 'Service start mode (raw, OS-agnostic).' })),
    state: t.Optional(t.String({ description: 'Service state (raw, OS-agnostic).' })),
    status: t.Optional(t.String({ description: 'Service status.' })),
  },
  { description: 'Guest OS running service details.' },
)

export const RunningServiceListSchema = t.Object(
  {
    services: t.Optional(
      t.Array(RunningServiceSchema, { description: 'Running service entries.' }),
    ),
  },
  { description: 'List of running guest OS services.' },
)

export const GuestRuntimeDetailsSchema = t.Object(
  {
    domain: t.Optional(
      t.String({ description: 'Domain, e.g. c.stratozone-development.internal.' }),
    ),
    installedApps: t.Optional(GuestInstalledApplicationListSchema),
    lastUptime: t.Optional(DateSchema),
    machineName: t.Optional(t.String({ description: 'Machine name.' })),
    networkInfo: t.Optional(RuntimeNetworkInfoSchema),
    openFileList: t.Optional(OpenFileListSchema),
    processes: t.Optional(RunningProcessListSchema),
    services: t.Optional(RunningServiceListSchema),
  },
  { description: 'Guest OS runtime information.' },
)

export const GuestOsDetailsSchema = t.Object(
  { config: t.Optional(GuestConfigDetailsSchema), runtime: t.Optional(GuestRuntimeDetailsSchema) },
  { description: 'Information from Guest-level collections.' },
)

export const AwsEc2PlatformDetailsSchema = t.Object(
  {
    location: t.Optional(
      t.String({ description: 'The location of the machine in the AWS format.' }),
    ),
    machineTypeLabel: t.Optional(t.String({ description: "AWS platform's machine type label." })),
  },
  { description: 'AWS EC2 specific details.' },
)

export const AzureVmPlatformDetailsSchema = t.Object(
  {
    location: t.Optional(
      t.String({ description: 'The location of the machine in the Azure format.' }),
    ),
    machineTypeLabel: t.Optional(t.String({ description: "Azure platform's machine type label." })),
    provisioningState: t.Optional(
      t.String({ description: "Azure platform's provisioning state." }),
    ),
  },
  { description: 'Azure VM specific details.' },
)

export const GenericPlatformDetailsSchema = t.Object(
  {
    location: t.Optional(
      t.String({
        description:
          'Free text representation of the machine location. The format of this field should not be relied on. Different VMs in the same location may have different string values for this field.',
      }),
    ),
  },
  { description: 'Generic platform details.' },
)

export const PhysicalPlatformDetailsSchema = t.Object(
  {
    location: t.Optional(
      t.String({
        description:
          'Free text representation of the machine location. The format of this field should not be relied on. Different machines in the same location may have different string values for this field.',
      }),
    ),
  },
  { description: 'Platform specific details for Physical Machines.' },
)

export const VmwarePlatformDetailsSchema = t.Object(
  {
    esxVersion: t.Optional(t.String({ description: 'ESX version.' })),
    osid: t.Optional(
      t.String({
        description:
          'VMware os enum - https://vdc-repo.vmware.com/vmwb-repository/dcr-public/da47f910-60ac-438b-8b9b-6122f4d14524/16b7274a-bf8b-4b4c-a05e-746f2aa93c8c/doc/vim.vm.GuestOsDescriptor.GuestOsIdentifier.html.',
      }),
    ),
    vcenterVersion: t.Optional(t.String({ description: 'vCenter version.' })),
  },
  { description: 'VMware specific details.' },
)

export const PlatformDetailsSchema = t.Object(
  {
    awsEc2Details: t.Optional(AwsEc2PlatformDetailsSchema),
    azureVmDetails: t.Optional(AzureVmPlatformDetailsSchema),
    genericDetails: t.Optional(GenericPlatformDetailsSchema),
    physicalDetails: t.Optional(PhysicalPlatformDetailsSchema),
    vmwareDetails: t.Optional(VmwarePlatformDetailsSchema),
  },
  { description: 'Information about the platform.' },
)

export const BiosDetailsSchema = t.Object(
  {
    biosManufacturer: t.Optional(t.String({ description: 'BIOS manufacturer.' })),
    biosName: t.Optional(t.String({ description: 'BIOS name.' })),
    biosReleaseDate: t.Optional(t.String({ description: 'BIOS release date.' })),
    biosVersion: t.Optional(t.String({ description: 'BIOS version.' })),
    smbiosUuid: t.Optional(t.String({ description: 'SMBIOS UUID.' })),
  },
  { description: 'Details about the BIOS.' },
)

export const VirtualMachineArchitectureDetailsSchema = t.Object(
  {
    bios: t.Optional(BiosDetailsSchema),
    cpuArchitecture: t.Optional(
      t.String({ description: 'CPU architecture, e.g., "x64-based PC", "x86_64", "i686" etc.' }),
    ),
    cpuManufacturer: t.Optional(
      t.String({ description: 'CPU manufacturer, e.g., "Intel", "AMD".' }),
    ),
    cpuName: t.Optional(
      t.String({ description: 'CPU name, e.g., "Intel Xeon E5-2690", "AMD EPYC 7571" etc.' }),
    ),
    cpuSocketCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of processor sockets allocated to the machine.',
      }),
    ),
    cpuThreadCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of CPU threads allocated to the machine.',
      }),
    ),
    firmware: t.Optional(t.String({ description: 'Firmware (BIOS/efi).' })),
    hyperthreading: t.Optional(
      t.UnionEnum(
        ['HYPER_THREADING_UNSPECIFIED', 'HYPER_THREADING_DISABLED', 'HYPER_THREADING_ENABLED'],
        { description: 'CPU hyperthreading support.', default: undefined },
      ),
    ),
    vendor: t.Optional(t.String({ description: 'Hardware vendor.' })),
  },
  { description: 'Details of the VM architecture.' },
)

export const DiskPartitionSchema = t.Recursive((Self) =>
  t.Object(
    {
      capacityBytes: t.Optional(t.String({ description: 'Partition capacity.' })),
      fileSystem: t.Optional(t.String({ description: 'Partition file system.' })),
      freeBytes: t.Optional(t.String({ description: 'Partition free space.' })),
      mountPoint: t.Optional(
        t.String({ description: 'Mount pount (Linux/Windows) or drive letter (Windows).' }),
      ),
      subPartitions: t.Optional(
        t.Object(
          { entries: t.Optional(t.Array(Self, { description: 'Partition entries.' })) },
          { description: 'Disk partition list.' },
        ),
      ),
      type: t.Optional(t.String({ description: 'Partition type (e.g. BIOS boot).' })),
      uuid: t.Optional(t.String({ description: 'Partition UUID.' })),
    },
    { description: 'Disk Partition details.' },
  ),
)

export const DiskPartitionListSchema = t.Object(
  { entries: t.Optional(t.Array(DiskPartitionSchema, { description: 'Partition entries.' })) },
  { description: 'Disk partition list.' },
)

export const VmwareDiskConfigSchema = t.Object(
  {
    backingType: t.Optional(
      t.UnionEnum(
        [
          'BACKING_TYPE_UNSPECIFIED',
          'BACKING_TYPE_FLAT_V1',
          'BACKING_TYPE_FLAT_V2',
          'BACKING_TYPE_PMEM',
          'BACKING_TYPE_RDM_V1',
          'BACKING_TYPE_RDM_V2',
          'BACKING_TYPE_SESPARSE',
          'BACKING_TYPE_SESPARSE_V1',
          'BACKING_TYPE_SESPARSE_V2',
        ],
        { description: 'VMDK backing type.', default: undefined },
      ),
    ),
    rdmCompatibilityMode: t.Optional(t.String({ description: 'RDM compatibility mode.' })),
    shared: t.Optional(t.Boolean({ description: 'Is VMDK shared with other VMs.' })),
    vmdkDiskMode: t.Optional(t.String({ description: 'VMDK disk mode.' })),
  },
  { description: 'VMware disk config details.' },
)

export const DiskEntrySchema = t.Object(
  {
    diskLabel: t.Optional(t.String({ description: 'Disk label.' })),
    diskLabelType: t.Optional(t.String({ description: 'Disk label type (e.g. BIOS/GPT)' })),
    hwAddress: t.Optional(t.String({ description: 'Disk hardware address (e.g. 0:1 for SCSI).' })),
    interfaceType: t.Optional(t.String({ description: 'Disks interface type (e.g. SATA/SCSI)' })),
    partitions: t.Optional(DiskPartitionListSchema),
    status: t.Optional(t.String({ description: 'Disk status (e.g. online).' })),
    totalCapacityBytes: t.Optional(t.String({ description: 'Disk capacity.' })),
    totalFreeBytes: t.Optional(t.String({ description: 'Disk free space.' })),
    vmwareConfig: t.Optional(VmwareDiskConfigSchema),
  },
  { description: 'Single disk entry.' },
)

export const DiskEntryListSchema = t.Object(
  { entries: t.Optional(t.Array(DiskEntrySchema, { description: 'Disk entries.' })) },
  { description: 'VM disks.' },
)

export const VirtualMachineDiskDetailsSchema = t.Object(
  {
    disks: t.Optional(DiskEntryListSchema),
    hddTotalCapacityBytes: t.Optional(t.String({ description: 'Disk total Capacity.' })),
    hddTotalFreeBytes: t.Optional(t.String({ description: 'Total Disk Free Space.' })),
    lsblkJson: t.Optional(t.String({ description: 'Raw lsblk output in json.' })),
  },
  { description: 'Details of VM disks.' },
)

export const NetworkAddressSchema = t.Object(
  {
    assignment: t.Optional(
      t.UnionEnum(
        ['ADDRESS_ASSIGNMENT_UNSPECIFIED', 'ADDRESS_ASSIGNMENT_STATIC', 'ADDRESS_ASSIGNMENT_DHCP'],
        { description: 'Whether DHCP is used to assign addresses.', default: undefined },
      ),
    ),
    bcast: t.Optional(t.String({ description: 'Broadcast address.' })),
    fqdn: t.Optional(t.String({ description: 'Fully qualified domain name.' })),
    ipAddress: t.Optional(t.String({ description: 'Assigned or configured IP Address.' })),
    subnetMask: t.Optional(t.String({ description: 'Subnet mask.' })),
  },
  { description: 'Details of network address.' },
)

export const NetworkAddressListSchema = t.Object(
  {
    addresses: t.Optional(
      t.Array(NetworkAddressSchema, { description: 'Network address entries.' }),
    ),
  },
  { description: 'List of allocated/assigned network addresses.' },
)

export const NetworkAdapterDetailsSchema = t.Object(
  {
    adapterType: t.Optional(t.String({ description: 'Network adapter type (e.g. VMXNET3).' })),
    addresses: t.Optional(NetworkAddressListSchema),
    macAddress: t.Optional(t.String({ description: 'MAC address.' })),
  },
  { description: 'Details of network adapter.' },
)

export const NetworkAdapterListSchema = t.Object(
  {
    networkAdapters: t.Optional(
      t.Array(NetworkAdapterDetailsSchema, { description: 'Network adapter descriptions.' }),
    ),
  },
  { description: 'List of network adapters.' },
)

export const VirtualMachineNetworkDetailsSchema = t.Object(
  {
    defaultGw: t.Optional(t.String({ description: 'Default gateway address.' })),
    networkAdapters: t.Optional(NetworkAdapterListSchema),
    primaryIpAddress: t.Optional(t.String({ description: 'IP address of the machine.' })),
    primaryMacAddress: t.Optional(
      t.String({
        description:
          'MAC address of the machine. This property is used to uniqly identify the machine.',
      }),
    ),
    publicIpAddress: t.Optional(t.String({ description: 'Public IP address of the machine.' })),
  },
  { description: 'Details of network adapters and settings.' },
)

export const VirtualMachineDetailsSchema = t.Object(
  {
    coreCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of CPU cores in the VirtualMachine. Must be non-negative.',
      }),
    ),
    createTime: t.Optional(t.String({ description: 'VM creation timestamp.' })),
    guestOs: t.Optional(GuestOsDetailsSchema),
    memoryMb: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The amount of memory in the VirtualMachine. Must be non-negative.',
      }),
    ),
    osFamily: t.Optional(
      t.UnionEnum(['OS_FAMILY_UNKNOWN', 'OS_FAMILY_WINDOWS', 'OS_FAMILY_LINUX', 'OS_FAMILY_UNIX'], {
        description: 'What family the OS belong to, if known.',
        default: undefined,
      }),
    ),
    osName: t.Optional(
      t.String({ description: 'The name of the operating system running on the VirtualMachine.' }),
    ),
    osVersion: t.Optional(
      t.String({
        description: 'The version of the operating system running on the virtual machine.',
      }),
    ),
    platform: t.Optional(PlatformDetailsSchema),
    powerState: t.Optional(
      t.String({ description: 'Power state of VM (poweredOn or poweredOff).' }),
    ),
    vcenterFolder: t.Optional(
      t.String({ description: 'Folder name in vCenter where asset resides.' }),
    ),
    vcenterUrl: t.Optional(t.String({ description: 'vCenter URL used in collection.' })),
    vcenterVmId: t.Optional(t.String({ description: 'vCenter VM ID.' })),
    vmArchitecture: t.Optional(VirtualMachineArchitectureDetailsSchema),
    vmDisks: t.Optional(VirtualMachineDiskDetailsSchema),
    vmName: t.Optional(t.String({ description: 'Virtual Machine display name.' })),
    vmNetwork: t.Optional(VirtualMachineNetworkDetailsSchema),
    vmUuid: t.Optional(t.String({ description: 'Virtual Machine unique identifier.' })),
  },
  { description: 'Details of a VirtualMachine.' },
)

export const AssetSchema = t.Object(
  {
    assignedGroups: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. The list of groups that the asset is assigned to.',
        readOnly: true,
      }),
    ),
    attributes: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Generic asset attributes.' }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the asset was created.',
        readOnly: true,
      }),
    ),
    insightList: t.ReadonlyOptional(InsightListSchema),
    labels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Labels as key value pairs.' }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The full name of the asset.', readOnly: true }),
    ),
    performanceData: t.ReadonlyOptional(AssetPerformanceDataSchema),
    sources: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. The list of sources contributing to the asset.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the asset was last updated.',
        readOnly: true,
      }),
    ),
    virtualMachineDetails: t.ReadonlyOptional(VirtualMachineDetailsSchema),
  },
  {
    description:
      'An asset represents a resource in your environment. Asset types include virtual machines and databases.',
  },
)

export const CpuUsageSampleSchema = t.Object(
  {
    utilizedPercentage: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Percentage of total CPU capacity utilized. Must be in the interval [0, 100]. On most systems can be calculated using 100 - idle percentage.',
      }),
    ),
  },
  { description: 'CPU usage sample.' },
)

export const DiskUsageSampleSchema = t.Object(
  {
    averageIops: t.Optional(
      t.Number({
        format: 'float',
        description: 'Average IOPS sampled over a short window. Must be non-negative.',
      }),
    ),
  },
  { description: 'Disk usage sample. Values are across all disks.' },
)

export const MemoryUsageSampleSchema = t.Object(
  {
    utilizedPercentage: t.Optional(
      t.Number({
        format: 'float',
        description: 'Percentage of system memory utilized. Must be in the interval [0, 100].',
      }),
    ),
  },
  { description: 'Memory usage sample.' },
)

export const NetworkUsageSampleSchema = t.Object(
  {
    averageEgressBps: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Average network egress in B/s sampled over a short window. Must be non-negative.',
      }),
    ),
    averageIngressBps: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Average network ingress in B/s sampled over a short window. Must be non-negative.',
      }),
    ),
  },
  { description: 'Network usage sample. Values are across all network interfaces.' },
)

export const PerformanceSampleSchema = t.Object(
  {
    cpu: t.Optional(CpuUsageSampleSchema),
    disk: t.Optional(DiskUsageSampleSchema),
    memory: t.Optional(MemoryUsageSampleSchema),
    network: t.Optional(NetworkUsageSampleSchema),
    sampleTime: t.Optional(t.String({ description: 'Time the sample was collected.' })),
  },
  { description: 'Performance data sample.' },
)

export const AssetFrameSchema = t.Object(
  {
    attributes: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Generic asset attributes.' }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Labels as key value pairs.' }),
    ),
    performanceSamples: t.Optional(
      t.Array(PerformanceSampleSchema, { description: 'Asset performance data samples.' }),
    ),
    reportTime: t.Optional(t.String({ description: 'The time the data was reported.' })),
    traceToken: t.Optional(
      t.String({
        description:
          'Optional. Trace token is optionally provided to assist with debugging and traceability.',
      }),
    ),
    virtualMachineDetails: t.Optional(VirtualMachineDetailsSchema),
  },
  { description: 'Contains data reported from an inventory source on an asset.' },
)

export const BatchDeleteAssetsRequestSchema = t.Object(
  {
    allowMissing: t.Optional(
      t.Boolean({
        description:
          'Optional. When this value is set to `true` the request is a no-op for non-existing assets. See https://google.aip.dev/135#delete-if-existing for additional details. Default value is `false`.',
      }),
    ),
    names: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The IDs of the assets to delete. A maximum of 10 assets can be deleted in a batch. format: projects/{project}/locations/{location}/asset/{name}.',
      }),
    ),
  },
  { description: 'A request to delete a list of asset.' },
)

export const UpdateAssetRequestSchema = t.Object(
  {
    asset: t.Optional(AssetSchema),
    requestId: t.Optional(
      t.String({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      }),
    ),
    updateMask: t.Optional(
      t.String({
        description:
          'Required. Field mask is used to specify the fields to be overwritten in the `Asset` resource by the update. The values specified in the `update_mask` field are relative to the resource, not the full request. A field will be overwritten if it is in the mask. A single * value in the mask lets you to overwrite all fields.',
      }),
    ),
  },
  { description: 'A request to update an asset.' },
)

export const BatchUpdateAssetsRequestSchema = t.Object(
  {
    requests: t.Optional(
      t.Array(UpdateAssetRequestSchema, {
        description:
          'Required. The request message specifying the resources to update. A maximum of 1000 assets can be modified in a batch.',
      }),
    ),
  },
  { description: 'A request to update a list of assets.' },
)

export const BatchUpdateAssetsResponseSchema = t.Object(
  {
    assets: t.Optional(
      t.Array(AssetSchema, {
        description:
          'Update asset content. The content only includes values after field mask being applied.',
      }),
    ),
  },
  { description: 'Response for updating a list of assets.' },
)

export const CancelOperationRequestSchema = t.Object(
  {},
  { description: 'The request message for Operations.CancelOperation.' },
)

export const MachineSeriesSchema = t.Object(
  {
    code: t.Optional(
      t.String({
        description:
          'Code to identify a Compute Engine machine series. Consult https://cloud.google.com/compute/docs/machine-resource#machine_type_comparison for more details on the available series.',
      }),
    ),
  },
  { description: 'A Compute Engine machine series.' },
)

export const MachinePreferencesSchema = t.Object(
  {
    allowedMachineSeries: t.Optional(
      t.Array(MachineSeriesSchema, {
        description:
          'Compute Engine machine series to consider for insights and recommendations. If empty, no restriction is applied on the machine series.',
      }),
    ),
  },
  {
    description:
      'The type of machines to consider when calculating virtual machine migration insights and recommendations. Not all machine types are available in all zones and regions.',
  },
)

export const ComputeEnginePreferencesSchema = t.Object(
  {
    licenseType: t.Optional(
      t.UnionEnum(
        ['LICENSE_TYPE_UNSPECIFIED', 'LICENSE_TYPE_DEFAULT', 'LICENSE_TYPE_BRING_YOUR_OWN_LICENSE'],
        {
          description:
            'License type to consider when calculating costs for virtual machine insights and recommendations. If unspecified, costs are calculated based on the default licensing plan.',
          default: undefined,
        },
      ),
    ),
    machinePreferences: t.Optional(MachinePreferencesSchema),
    persistentDiskType: t.Optional(
      t.UnionEnum(
        [
          'PERSISTENT_DISK_TYPE_UNSPECIFIED',
          'PERSISTENT_DISK_TYPE_STANDARD',
          'PERSISTENT_DISK_TYPE_BALANCED',
          'PERSISTENT_DISK_TYPE_SSD',
        ],
        {
          description:
            'Persistent disk type to use. If unspecified (default), all types are considered, based on available usage data.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'The user preferences relating to Compute Engine target platform.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const ImportErrorSchema = t.Object(
  {
    errorDetails: t.Optional(t.String({ description: 'The error information.' })),
    severity: t.Optional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'ERROR', 'WARNING', 'INFO'], {
        description: 'The severity of the error.',
        default: undefined,
      }),
    ),
  },
  { description: 'A resource that reports the errors encountered while processing an import job.' },
)

export const ImportRowErrorSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(ImportErrorSchema, { description: 'The list of errors detected in the row.' }),
    ),
    rowNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The row number where the error was detected.',
      }),
    ),
    vmName: t.Optional(t.String({ description: 'The name of the VM in the row.' })),
    vmUuid: t.Optional(t.String({ description: 'The VM UUID.' })),
  },
  { description: 'A resource that reports the import job errors at row level.' },
)

export const FileValidationReportSchema = t.Object(
  {
    fileErrors: t.Optional(
      t.Array(ImportErrorSchema, { description: 'List of file level errors.' }),
    ),
    fileName: t.Optional(t.String({ description: 'The name of the file.' })),
    partialReport: t.Optional(
      t.Boolean({
        description: 'Flag indicating that processing was aborted due to maximum number of errors.',
      }),
    ),
    rowErrors: t.Optional(
      t.Array(ImportRowErrorSchema, {
        description: 'Partial list of rows that encountered validation error.',
      }),
    ),
  },
  { description: 'A resource that aggregates the validation errors found in an import job file.' },
)

export const ValidationReportSchema = t.Object(
  {
    fileValidations: t.Optional(
      t.Array(FileValidationReportSchema, { description: 'List of errors found in files.' }),
    ),
    jobErrors: t.Optional(t.Array(ImportErrorSchema, { description: 'List of job level errors.' })),
  },
  { description: 'A resource that aggregates errors across import job files.' },
)

export const ExecutionReportSchema = t.Object(
  {
    executionErrors: t.Optional(ValidationReportSchema),
    framesReported: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total number of asset frames reported for the import job.',
      }),
    ),
    jobErrors: t.Optional(
      t.Array(ImportErrorSchema, {
        description:
          'List of job-level errors. Deprecated, use the job errors under execution_errors instead.',
      }),
    ),
    totalRowsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total number of rows in the import job.',
      }),
    ),
  },
  { description: 'A resource that reports result of the import job execution.' },
)

export const FramesSchema = t.Object(
  {
    framesData: t.Optional(
      t.Array(AssetFrameSchema, { description: 'A repeated field of asset data.' }),
    ),
  },
  { description: 'Collection of frame data.' },
)

export const GCSPayloadInfoSchema = t.Object(
  {
    format: t.Optional(
      t.UnionEnum(
        [
          'IMPORT_JOB_FORMAT_UNSPECIFIED',
          'IMPORT_JOB_FORMAT_CMDB',
          'IMPORT_JOB_FORMAT_RVTOOLS_XLSX',
          'IMPORT_JOB_FORMAT_RVTOOLS_CSV',
          'IMPORT_JOB_FORMAT_EXPORTED_AWS_CSV',
          'IMPORT_JOB_FORMAT_EXPORTED_AZURE_CSV',
          'IMPORT_JOB_FORMAT_MANUAL_CSV',
        ],
        { description: 'The import job format.', default: undefined },
      ),
    ),
    path: t.Optional(t.String({ description: 'The payload path in Google Cloud Storage.' })),
  },
  { description: 'A resource that represents a payload hosted on Google Cloud Storage.' },
)

export const GroupSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the group was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(t.String({ description: 'The description of the resource.' })),
    displayName: t.Optional(t.String({ description: 'User-friendly display name.' })),
    labels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Labels as key value pairs.' }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The name of the group.', readOnly: true }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the group was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A resource that represents an asset group. The purpose of an asset group is to bundle a set of assets that have something in common, while allowing users to add annotations to the group. An asset can belong to multiple groups.',
  },
)

export const UploadFileInfoSchema = t.Object(
  {
    headers: t.ReadonlyOptional(
      t.Record(t.String(), t.String(), {
        description: 'Output only. The headers that were used to sign the URL.',
        readOnly: true,
      }),
    ),
    signedUri: t.ReadonlyOptional(
      t.String({ description: 'Output only. Upload URI for the file.', readOnly: true }),
    ),
    uri: t.ReadonlyOptional(
      t.String({ description: 'Output only. Upload URI for the file.', readOnly: true }),
    ),
    uriExpirationTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Expiration time of the upload URI.', readOnly: true }),
    ),
  },
  { description: 'A resource that contains a URI to which a data file can be uploaded.' },
)

export const ImportDataFileSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the file was created.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'User-friendly display name. Maximum length is 63 characters.' }),
    ),
    format: t.Optional(
      t.UnionEnum(
        [
          'IMPORT_JOB_FORMAT_UNSPECIFIED',
          'IMPORT_JOB_FORMAT_CMDB',
          'IMPORT_JOB_FORMAT_RVTOOLS_XLSX',
          'IMPORT_JOB_FORMAT_RVTOOLS_CSV',
          'IMPORT_JOB_FORMAT_EXPORTED_AWS_CSV',
          'IMPORT_JOB_FORMAT_EXPORTED_AZURE_CSV',
          'IMPORT_JOB_FORMAT_MANUAL_CSV',
        ],
        { description: 'Required. The payload format.', default: undefined },
      ),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The name of the file.', readOnly: true }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE'], {
        description: 'Output only. The state of the import data file.',
        readOnly: true,
        default: undefined,
      }),
    ),
    uploadFileInfo: t.Optional(UploadFileInfoSchema),
  },
  { description: 'A resource that represents a payload file in an import job.' },
)

export const PayloadFileSchema = t.Object(
  {
    data: t.Optional(t.String({ format: 'byte', description: 'The file data.' })),
    name: t.Optional(t.String({ description: 'The file name.' })),
  },
  { description: 'Payload file for inline import job payload.' },
)

export const InlinePayloadInfoSchema = t.Object(
  {
    format: t.Optional(
      t.UnionEnum(
        [
          'IMPORT_JOB_FORMAT_UNSPECIFIED',
          'IMPORT_JOB_FORMAT_CMDB',
          'IMPORT_JOB_FORMAT_RVTOOLS_XLSX',
          'IMPORT_JOB_FORMAT_RVTOOLS_CSV',
          'IMPORT_JOB_FORMAT_EXPORTED_AWS_CSV',
          'IMPORT_JOB_FORMAT_EXPORTED_AZURE_CSV',
          'IMPORT_JOB_FORMAT_MANUAL_CSV',
        ],
        { description: 'The import job format.', default: undefined },
      ),
    ),
    payload: t.Optional(t.Array(PayloadFileSchema, { description: 'List of payload files.' })),
  },
  { description: 'A resource that represents the inline import job payload.' },
)

export const ImportJobSchema = t.Object(
  {
    assetSource: t.Optional(t.String({ description: 'Required. Reference to a source.' })),
    completeTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the import job was completed.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the import job was created.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'User-friendly display name. Maximum length is 63 characters.' }),
    ),
    executionReport: t.ReadonlyOptional(ExecutionReportSchema),
    gcsPayload: t.Optional(GCSPayloadInfoSchema),
    inlinePayload: t.Optional(InlinePayloadInfoSchema),
    labels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Labels as key value pairs.' }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The full name of the import job.', readOnly: true }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'IMPORT_JOB_STATE_UNSPECIFIED',
          'IMPORT_JOB_STATE_PENDING',
          'IMPORT_JOB_STATE_RUNNING',
          'IMPORT_JOB_STATE_COMPLETED',
          'IMPORT_JOB_STATE_FAILED',
          'IMPORT_JOB_STATE_VALIDATING',
          'IMPORT_JOB_STATE_FAILED_VALIDATION',
          'IMPORT_JOB_STATE_READY',
        ],
        {
          description: 'Output only. The state of the import job.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the import job was last updated.',
        readOnly: true,
      }),
    ),
    validationReport: t.ReadonlyOptional(ValidationReportSchema),
  },
  { description: 'A resource that represents the background job that imports asset frames.' },
)

export const ListAssetsResponseSchema = t.Object(
  {
    assets: t.Optional(t.Array(AssetSchema, { description: 'A list of assets.' })),
    nextPageToken: t.Optional(
      t.String({ description: 'A token identifying a page of results the server should return.' }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response message for listing assets.' },
)

export const ListGroupsResponseSchema = t.Object(
  {
    groups: t.Optional(t.Array(GroupSchema, { description: 'The list of Group' })),
    nextPageToken: t.Optional(
      t.String({ description: 'A token identifying a page of results the server should return.' }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'A response for listing groups.' },
)

export const ListImportDataFilesResponseSchema = t.Object(
  {
    importDataFiles: t.Optional(
      t.Array(ImportDataFileSchema, { description: 'The list of import data files.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response for listing payload files of an import job.' },
)

export const ListImportJobsResponseSchema = t.Object(
  {
    importJobs: t.Optional(t.Array(ImportJobSchema, { description: 'The list of import jobs.' })),
    nextPageToken: t.Optional(
      t.String({ description: 'A token identifying a page of results the server should return.' }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'A response for listing import jobs.' },
)

export const LocationSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: t.Optional(
      t.String({ description: 'The canonical id for this location. For example: `"us-east1"`.' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { description: 'A resource that represents Google Cloud Platform location.' },
)

export const ListLocationsResponseSchema = t.Object(
  {
    locations: t.Optional(
      t.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
  },
  { description: 'The response message for Locations.ListLocations.' },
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

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const ListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const RegionPreferencesSchema = t.Object(
  {
    preferredRegions: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of preferred regions, ordered by the most preferred region first. Set only valid Google Cloud region names. See https://cloud.google.com/compute/docs/regions-zones for available regions.',
      }),
    ),
  },
  { description: 'The user preferences relating to target regions.' },
)

export const VirtualMachinePreferencesSchema = t.Object(
  {
    commitmentPlan: t.Optional(
      t.UnionEnum(
        [
          'COMMITMENT_PLAN_UNSPECIFIED',
          'COMMITMENT_PLAN_NONE',
          'COMMITMENT_PLAN_ONE_YEAR',
          'COMMITMENT_PLAN_THREE_YEARS',
        ],
        {
          description:
            'Commitment plan to consider when calculating costs for virtual machine insights and recommendations. If you are unsure which value to set, a 3 year commitment plan is often a good value to start with.',
          default: undefined,
        },
      ),
    ),
    computeEnginePreferences: t.Optional(ComputeEnginePreferencesSchema),
    regionPreferences: t.Optional(RegionPreferencesSchema),
    sizingOptimizationStrategy: t.Optional(
      t.UnionEnum(
        [
          'SIZING_OPTIMIZATION_STRATEGY_UNSPECIFIED',
          'SIZING_OPTIMIZATION_STRATEGY_SAME_AS_SOURCE',
          'SIZING_OPTIMIZATION_STRATEGY_MODERATE',
          'SIZING_OPTIMIZATION_STRATEGY_AGGRESSIVE',
        ],
        {
          description:
            'Sizing optimization strategy specifies the preferred strategy used when extrapolating usage data to calculate insights and recommendations for a virtual machine. If you are unsure which value to set, a moderate sizing optimization strategy is often a good value to start with.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'VirtualMachinePreferences enables you to create sets of assumptions, for example, a geographical location and pricing track, for your migrated virtual machines. The set of preferences influence recommendations for migrating virtual machine assets.',
  },
)

export const PreferenceSetSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the preference set was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(t.String({ description: 'A description of the preference set.' })),
    displayName: t.Optional(
      t.String({ description: 'User-friendly display name. Maximum length is 63 characters.' }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. Name of the preference set.', readOnly: true }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the preference set was last updated.',
        readOnly: true,
      }),
    ),
    virtualMachinePreferences: t.Optional(VirtualMachinePreferencesSchema),
  },
  { description: 'The preferences that apply to all assets in a given context.' },
)

export const ListPreferenceSetsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'A token identifying a page of results the server should return.' }),
    ),
    preferenceSets: t.Optional(
      t.Array(PreferenceSetSchema, { description: 'The list of PreferenceSets' }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response message for listing preference sets.' },
)

export const ReportConfigGroupPreferenceSetAssignmentSchema = t.Object(
  {
    group: t.Optional(t.String({ description: 'Required. Name of the group.' })),
    preferenceSet: t.Optional(t.String({ description: 'Required. Name of the Preference Set.' })),
  },
  { description: 'Represents a combination of a group with a preference set.' },
)

export const ReportConfigSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(t.String({ description: 'Free-text description.' })),
    displayName: t.Optional(
      t.String({ description: 'User-friendly display name. Maximum length is 63 characters.' }),
    ),
    groupPreferencesetAssignments: t.Optional(
      t.Array(ReportConfigGroupPreferenceSetAssignmentSchema, {
        description: 'Required. Collection of combinations of groups and preference sets.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. Name of resource.', readOnly: true }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was last updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The groups and associated preference sets on which we can generate reports.' },
)

export const ListReportConfigsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'A token identifying a page of results the server should return.' }),
    ),
    reportConfigs: t.Optional(
      t.Array(ReportConfigSchema, { description: 'A list of report configs.' }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response message for listing report configs.' },
)

export const ReportSummaryChartDataDataPointSchema = t.Object(
  {
    label: t.Optional(t.String({ description: 'The X-axis label for this data point.' })),
    value: t.Optional(
      t.Number({ format: 'double', description: 'The Y-axis value for this data point.' }),
    ),
  },
  { description: 'Describes a single data point in the Chart.' },
)

export const ReportSummaryChartDataSchema = t.Object(
  {
    dataPoints: t.Optional(
      t.Array(ReportSummaryChartDataDataPointSchema, {
        description:
          'Each data point in the chart is represented as a name-value pair with the name being the x-axis label, and the value being the y-axis value.',
      }),
    ),
  },
  { description: 'Describes a collection of data points rendered as a Chart.' },
)

export const ReportSummaryHistogramChartDataBucketSchema = t.Object(
  {
    count: t.Optional(t.String({ description: 'Count of items in the bucket.' })),
    lowerBound: t.Optional(t.String({ description: 'Lower bound - inclusive.' })),
    upperBound: t.Optional(t.String({ description: 'Upper bound - exclusive.' })),
  },
  {
    description:
      'A histogram bucket with a lower and upper bound, and a count of items with a field value between those bounds. The lower bound is inclusive and the upper bound is exclusive. Lower bound may be -infinity and upper bound may be infinity.',
  },
)

export const ReportSummaryHistogramChartDataSchema = t.Object(
  {
    buckets: t.Optional(
      t.Array(ReportSummaryHistogramChartDataBucketSchema, {
        description:
          'Buckets in the histogram. There will be `n+1` buckets matching `n` lower bounds in the request. The first bucket will be from -infinity to the first bound. Subsequent buckets will be between one bound and the next. The final bucket will be from the final bound to infinity.',
      }),
    ),
  },
  {
    description:
      'A Histogram Chart shows a distribution of values into buckets, showing a count of values which fall into a bucket.',
  },
)

export const ReportSummaryUtilizationChartDataSchema = t.Object(
  {
    free: t.Optional(
      t.String({ description: 'Aggregate value which falls into the "Free" bucket.' }),
    ),
    used: t.Optional(
      t.String({ description: 'Aggregate value which falls into the "Used" bucket.' }),
    ),
  },
  {
    description:
      'Utilization Chart is a specific type of visualization which displays a metric classified into "Used" and "Free" buckets.',
  },
)

export const ReportSummaryAssetAggregateStatsSchema = t.Object(
  {
    assetAge: t.Optional(ReportSummaryChartDataSchema),
    coreCountHistogram: t.Optional(ReportSummaryHistogramChartDataSchema),
    memoryBytesHistogram: t.Optional(ReportSummaryHistogramChartDataSchema),
    memoryUtilization: t.Optional(ReportSummaryChartDataSchema),
    memoryUtilizationChart: t.Optional(ReportSummaryUtilizationChartDataSchema),
    operatingSystem: t.Optional(ReportSummaryChartDataSchema),
    storageBytesHistogram: t.Optional(ReportSummaryHistogramChartDataSchema),
    storageUtilization: t.Optional(ReportSummaryChartDataSchema),
    storageUtilizationChart: t.Optional(ReportSummaryUtilizationChartDataSchema),
    totalAssets: t.Optional(
      t.String({ description: 'Count of the number of unique assets in this collection.' }),
    ),
    totalCores: t.Optional(
      t.String({ description: 'Sum of the CPU core count of all the assets in this collection.' }),
    ),
    totalMemoryBytes: t.Optional(
      t.String({ description: 'Sum of the memory in bytes of all the assets in this collection.' }),
    ),
    totalStorageBytes: t.Optional(
      t.String({
        description: 'Sum of persistent storage in bytes of all the assets in this collection.',
      }),
    ),
  },
  { description: 'Aggregate statistics for a collection of assets.' },
)

export const ReportSummaryMachineSeriesAllocationSchema = t.Object(
  {
    allocatedAssetCount: t.Optional(
      t.String({ description: 'Count of assets allocated to this machine series.' }),
    ),
    machineSeries: t.Optional(MachineSeriesSchema),
  },
  {
    description:
      'Represents a data point tracking the count of assets allocated for a specific Machine Series.',
  },
)

export const ReportSummaryMachineFindingSchema = t.Object(
  {
    allocatedAssetCount: t.Optional(
      t.String({ description: 'Count of assets which were allocated.' }),
    ),
    allocatedDiskTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'PERSISTENT_DISK_TYPE_UNSPECIFIED',
            'PERSISTENT_DISK_TYPE_STANDARD',
            'PERSISTENT_DISK_TYPE_BALANCED',
            'PERSISTENT_DISK_TYPE_SSD',
          ],
          { default: undefined },
        ),
        { description: 'Set of disk types allocated to assets.' },
      ),
    ),
    allocatedRegions: t.Optional(
      t.Array(t.String(), { description: 'Set of regions in which the assets were allocated.' }),
    ),
    machineSeriesAllocations: t.Optional(
      t.Array(ReportSummaryMachineSeriesAllocationSchema, {
        description: 'Distribution of assets based on the Machine Series.',
      }),
    ),
  },
  { description: 'A set of findings that applies to assets of type Virtual/Physical Machine.' },
)

export const MoneySchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({ description: 'The three-letter currency code defined in ISO 4217.' }),
    ),
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      }),
    ),
    units: t.Optional(
      t.String({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      }),
    ),
  },
  { description: 'Represents an amount of money with its currency type.' },
)

export const ReportSummaryGroupPreferenceSetFindingSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Description for the Preference Set.' })),
    displayName: t.Optional(t.String({ description: 'Display Name of the Preference Set' })),
    machineFinding: t.Optional(ReportSummaryMachineFindingSchema),
    machinePreferences: t.Optional(VirtualMachinePreferencesSchema),
    monthlyCostCompute: t.Optional(MoneySchema),
    monthlyCostNetworkEgress: t.Optional(MoneySchema),
    monthlyCostOsLicense: t.Optional(MoneySchema),
    monthlyCostOther: t.Optional(MoneySchema),
    monthlyCostStorage: t.Optional(MoneySchema),
    monthlyCostTotal: t.Optional(MoneySchema),
    preferredRegion: t.Optional(t.String({ description: 'Target region for this Preference Set' })),
    pricingTrack: t.Optional(
      t.String({
        description: 'Text describing the pricing track specified for this Preference Set',
      }),
    ),
    topPriority: t.Optional(
      t.String({
        description: 'Text describing the business priority specified for this Preference Set',
      }),
    ),
  },
  { description: 'Summary Findings for a specific Group/PreferenceSet combination.' },
)

export const ReportSummaryGroupFindingSchema = t.Object(
  {
    assetAggregateStats: t.Optional(ReportSummaryAssetAggregateStatsSchema),
    description: t.Optional(t.String({ description: 'Description for the Group.' })),
    displayName: t.Optional(t.String({ description: 'Display Name for the Group.' })),
    overlappingAssetCount: t.Optional(
      t.String({
        description:
          'Count of the number of assets in this group which are also included in another group within the same report.',
      }),
    ),
    preferenceSetFindings: t.Optional(
      t.Array(ReportSummaryGroupPreferenceSetFindingSchema, {
        description: 'Findings for each of the PreferenceSets for this group.',
      }),
    ),
  },
  { description: 'Summary Findings for a specific Group.' },
)

export const ReportSummarySchema = t.Object(
  {
    allAssetsStats: t.Optional(ReportSummaryAssetAggregateStatsSchema),
    groupFindings: t.Optional(
      t.Array(ReportSummaryGroupFindingSchema, {
        description: 'Findings for each Group included in this report.',
      }),
    ),
  },
  {
    description:
      'Describes the Summary view of a Report, which contains aggregated values for all the groups and preference sets included in this Report.',
  },
)

export const ReportSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Creation timestamp.', readOnly: true }),
    ),
    description: t.Optional(t.String({ description: 'Free-text description.' })),
    displayName: t.Optional(
      t.String({ description: 'User-friendly display name. Maximum length is 63 characters.' }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. Name of resource.', readOnly: true }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PENDING', 'SUCCEEDED', 'FAILED'], {
        description: 'Report creation state.',
        default: undefined,
      }),
    ),
    summary: t.ReadonlyOptional(ReportSummarySchema),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'TOTAL_COST_OF_OWNERSHIP'], {
        description: 'Report type.',
        default: undefined,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Last update timestamp.', readOnly: true }),
    ),
  },
  { description: 'Report represents a point-in-time rendering of the ReportConfig results.' },
)

export const ListReportsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'A token identifying a page of results the server should return.' }),
    ),
    reports: t.Optional(t.Array(ReportSchema, { description: 'The list of Reports.' })),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response message for listing Reports.' },
)

export const SourceSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the source was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(t.String({ description: 'Free-text description.' })),
    displayName: t.Optional(t.String({ description: 'User-friendly display name.' })),
    isManaged: t.Optional(
      t.Boolean({ description: 'If `true`, the source is managed by other service(s).' }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The full name of the source.', readOnly: true }),
    ),
    pendingFrameCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Number of frames that are still being processed.',
        readOnly: true,
      }),
    ),
    priority: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The information confidence of the source. The higher the value, the higher the confidence.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'SOURCE_TYPE_UNKNOWN',
          'SOURCE_TYPE_UPLOAD',
          'SOURCE_TYPE_GUEST_OS_SCAN',
          'SOURCE_TYPE_INVENTORY_SCAN',
          'SOURCE_TYPE_CUSTOM',
        ],
        { description: 'Data source type.', default: undefined },
      ),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the source was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Source represents an object from which asset information is streamed to Migration Center.',
  },
)

export const ListSourcesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'A token identifying a page of results the server should return.' }),
    ),
    sources: t.Optional(t.Array(SourceSchema, { description: 'The list of sources.' })),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response message for listing sources.' },
)

export const OperationMetadataSchema = t.Object(
  {
    apiVersion: t.ReadonlyOptional(
      t.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    requestedCancellation: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    statusMessage: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents the metadata of the long-running operation.' },
)

export const RemoveAssetsFromGroupRequestSchema = t.Object(
  {
    allowMissing: t.Optional(
      t.Boolean({
        description:
          'Optional. When this value is set to `false` and one of the given assets is not an existing member of the group, the operation fails with a `Not Found` error. When set to `true` this situation is silently ignored by the server. Default value is `false`.',
      }),
    ),
    assets: t.Optional(AssetListSchema),
    requestId: t.Optional(
      t.String({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      }),
    ),
  },
  { description: 'A request to remove assets from a group.' },
)

export const ReportAssetFramesResponseSchema = t.Object(
  {},
  { description: 'A response to a call to `ReportAssetFrame`.' },
)

export const RunImportJobRequestSchema = t.Object(
  {
    requestId: t.Optional(
      t.String({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      }),
    ),
  },
  { description: 'A request to run an import job.' },
)

export const SettingsSchema = t.Object(
  {
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The name of the resource.', readOnly: true }),
    ),
    preferenceSet: t.Optional(
      t.String({ description: 'The preference set used by default for a project.' }),
    ),
  },
  { description: 'Describes the Migration Center settings related to the project.' },
)

export const ValidateImportJobRequestSchema = t.Object(
  {
    requestId: t.Optional(
      t.String({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      }),
    ),
  },
  { description: 'A request to validate an import job.' },
)
