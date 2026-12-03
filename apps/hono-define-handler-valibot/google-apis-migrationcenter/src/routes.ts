import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AssetListSchema = v.pipe(
  v.partial(
    v.object({
      assetIds: v.pipe(v.array(v.string()), v.description('Required. A list of asset IDs')),
    }),
  ),
  v.description('Lists the asset IDs of all assets.'),
)

export type AssetList = v.InferOutput<typeof AssetListSchema>

export const AddAssetsToGroupRequestSchema = v.pipe(
  v.partial(
    v.object({
      allowExisting: v.pipe(
        v.boolean(),
        v.description(
          'Optional. When this value is set to `false` and one of the given assets is already an existing member of the group, the operation fails with an `Already Exists` error. When set to `true` this situation is silently ignored by the server. Default value is `false`.',
        ),
      ),
      assets: v.pipe(
        AssetListSchema,
        v.description(
          'Required. List of assets to be added. The maximum number of assets that can be added in a single request is 1000.',
        ),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
        ),
      ),
    }),
  ),
  v.description('A request to add assets to a group.'),
)

export type AddAssetsToGroupRequest = v.InferOutput<typeof AddAssetsToGroupRequestSchema>

export const AggregationCountSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Object count.'),
)

export type AggregationCount = v.InferOutput<typeof AggregationCountSchema>

export const AggregationFrequencySchema = v.pipe(
  v.partial(v.object({})),
  v.description('Frequency distribution of all field values.'),
)

export type AggregationFrequency = v.InferOutput<typeof AggregationFrequencySchema>

export const AggregationHistogramSchema = v.pipe(
  v.partial(
    v.object({
      lowerBounds: v.pipe(
        v.array(v.number()),
        v.description(
          'Lower bounds of buckets. The response will contain `n+1` buckets for `n` bounds. The first bucket will count all assets for which the field value is smaller than the first bound. Subsequent buckets will count assets for which the field value is greater or equal to a lower bound and smaller than the next one. The last bucket will count assets for which the field value is greater or equal to the final lower bound. You can define up to 20 lower bounds.',
        ),
      ),
    }),
  ),
  v.description('Histogram of bucketed assets counts by field value.'),
)

export type AggregationHistogram = v.InferOutput<typeof AggregationHistogramSchema>

export const AggregationSumSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Sum of field values.'),
)

export type AggregationSum = v.InferOutput<typeof AggregationSumSchema>

export const AggregationSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(AggregationCountSchema, v.description('Count the number of matching objects.')),
      field: v.pipe(v.string(), v.description('The name of the field on which to aggregate.')),
      frequency: v.pipe(
        AggregationFrequencySchema,
        v.description('Creates a frequency distribution of all field values.'),
      ),
      histogram: v.pipe(
        AggregationHistogramSchema,
        v.description('Creates a bucketed histogram of field values.'),
      ),
      sum: v.pipe(AggregationSumSchema, v.description('Sum over a numeric field.')),
    }),
  ),
  v.description(
    'Message describing an aggregation. The message includes the aggregation type, parameters, and the field on which to perform the aggregation.',
  ),
)

export type Aggregation = v.InferOutput<typeof AggregationSchema>

export const AggregateAssetsValuesRequestSchema = v.pipe(
  v.partial(
    v.object({
      aggregations: v.pipe(
        v.array(AggregationSchema),
        v.description('Array of aggregations to perform. Up to 25 aggregations can be defined.'),
      ),
      filter: v.pipe(
        v.string(),
        v.description(
          'The aggregation will be performed on assets that match the provided filter.',
        ),
      ),
    }),
  ),
  v.description('A request to aggregate one or more values.'),
)

export type AggregateAssetsValuesRequest = v.InferOutput<typeof AggregateAssetsValuesRequestSchema>

export const AggregationResultCountSchema = v.pipe(
  v.partial(v.object({ value: v.string() })),
  v.description('The result of a count aggregation.'),
)

export type AggregationResultCount = v.InferOutput<typeof AggregationResultCountSchema>

export const AggregationResultFrequencySchema = v.pipe(
  v.partial(v.object({ values: v.record(v.string(), v.string()) })),
  v.description('The result of a frequency distribution aggregation.'),
)

export type AggregationResultFrequency = v.InferOutput<typeof AggregationResultFrequencySchema>

export const AggregationResultHistogramBucketSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(v.string(), v.description('Count of items in the bucket.')),
      lowerBound: v.pipe(v.number(), v.description('Lower bound - inclusive.')),
      upperBound: v.pipe(v.number(), v.description('Upper bound - exclusive.')),
    }),
  ),
  v.description(
    'A histogram bucket with a lower and upper bound, and a count of items with a field value between those bounds. The lower bound is inclusive and the upper bound is exclusive. Lower bound may be -infinity and upper bound may be infinity.',
  ),
)

export type AggregationResultHistogramBucket = v.InferOutput<
  typeof AggregationResultHistogramBucketSchema
>

export const AggregationResultHistogramSchema = v.pipe(
  v.partial(
    v.object({
      buckets: v.pipe(
        v.array(AggregationResultHistogramBucketSchema),
        v.description(
          'Buckets in the histogram. There will be `n+1` buckets matching `n` lower bounds in the request. The first bucket will be from -infinity to the first bound. Subsequent buckets will be between one bound and the next. The final bucket will be from the final bound to infinity.',
        ),
      ),
    }),
  ),
  v.description('The result of a bucketed histogram aggregation.'),
)

export type AggregationResultHistogram = v.InferOutput<typeof AggregationResultHistogramSchema>

export const AggregationResultSumSchema = v.pipe(
  v.partial(v.object({ value: v.number() })),
  v.description('The result of a sum aggregation.'),
)

export type AggregationResultSum = v.InferOutput<typeof AggregationResultSumSchema>

export const AggregationResultSchema = v.pipe(
  v.partial(
    v.object({
      count: AggregationResultCountSchema,
      field: v.string(),
      frequency: AggregationResultFrequencySchema,
      histogram: AggregationResultHistogramSchema,
      sum: AggregationResultSumSchema,
    }),
  ),
  v.description('Message describing a result of an aggregation.'),
)

export type AggregationResult = v.InferOutput<typeof AggregationResultSchema>

export const AggregateAssetsValuesResponseSchema = v.pipe(
  v.partial(
    v.object({
      results: v.pipe(v.array(AggregationResultSchema), v.description('The aggregation results.')),
    }),
  ),
  v.description('A response to a request to aggregated assets values.'),
)

export type AggregateAssetsValuesResponse = v.InferOutput<
  typeof AggregateAssetsValuesResponseSchema
>

export const ComputeEngineShapeDescriptorSchema = v.pipe(
  v.partial(
    v.object({
      logicalCoreCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of logical cores.'),
      ),
      machineType: v.pipe(v.string(), v.description('Compute Engine machine type.')),
      memoryMb: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Memory in mebibytes.'),
      ),
      physicalCoreCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of physical cores.'),
      ),
      series: v.pipe(v.string(), v.description('Compute Engine machine series.')),
    }),
  ),
  v.description('Compute Engine target shape descriptor.'),
)

export type ComputeEngineShapeDescriptor = v.InferOutput<typeof ComputeEngineShapeDescriptorSchema>

export const ComputeEngineMigrationTargetSchema = v.pipe(
  v.partial(
    v.object({
      shape: v.pipe(
        ComputeEngineShapeDescriptorSchema,
        v.description('Description of the suggested shape for the migration target.'),
      ),
    }),
  ),
  v.description('Compute engine migration target.'),
)

export type ComputeEngineMigrationTarget = v.InferOutput<typeof ComputeEngineMigrationTargetSchema>

export const FitDescriptorSchema = v.pipe(
  v.partial(
    v.object({
      fitLevel: v.pipe(
        v.picklist(['FIT_LEVEL_UNSPECIFIED', 'FIT', 'NO_FIT', 'REQUIRES_EFFORT']),
        v.description('Fit level.'),
      ),
    }),
  ),
  v.description('Describes the fit level of an asset for migration to a specific target.'),
)

export type FitDescriptor = v.InferOutput<typeof FitDescriptorSchema>

export const GoogleKubernetesEngineMigrationTargetSchema = v.pipe(
  v.partial(v.object({})),
  v.description('GKE migration target.'),
)

export type GoogleKubernetesEngineMigrationTarget = v.InferOutput<
  typeof GoogleKubernetesEngineMigrationTargetSchema
>

export const VmwareEngineMigrationTargetSchema = v.pipe(
  v.partial(v.object({})),
  v.description('VMWare engine migration target.'),
)

export type VmwareEngineMigrationTarget = v.InferOutput<typeof VmwareEngineMigrationTargetSchema>

export const MigrationInsightSchema = v.pipe(
  v.partial(
    v.object({
      computeEngineTarget: v.pipe(
        ComputeEngineMigrationTargetSchema,
        v.description('Output only. A Google Compute Engine target.'),
        v.metadata({ readOnly: true }),
      ),
      fit: v.pipe(
        FitDescriptorSchema,
        v.description(
          'Output only. Description of how well the asset this insight is associated with fits the proposed migration.',
        ),
        v.metadata({ readOnly: true }),
      ),
      gkeTarget: v.pipe(
        GoogleKubernetesEngineMigrationTargetSchema,
        v.description('Output only. A Google Kubernetes Engine target.'),
        v.metadata({ readOnly: true }),
      ),
      vmwareEngineTarget: v.pipe(
        VmwareEngineMigrationTargetSchema,
        v.description('Output only. A VMWare Engine target.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('An insight about potential migrations for an asset.'),
)

export type MigrationInsight = v.InferOutput<typeof MigrationInsightSchema>

export const InsightSchema = v.pipe(
  v.partial(
    v.object({
      migrationInsight: v.pipe(
        MigrationInsightSchema,
        v.description('Output only. An insight about potential migrations for an asset.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('An insight about an asset.'),
)

export type Insight = v.InferOutput<typeof InsightSchema>

export const InsightListSchema = v.pipe(
  v.partial(
    v.object({
      insights: v.pipe(
        v.array(InsightSchema),
        v.description('Output only. Insights of the list.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Update timestamp.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Message containing insights list.'),
)

export type InsightList = v.InferOutput<typeof InsightListSchema>

export const DailyResourceUsageAggregationStatsSchema = v.pipe(
  v.partial(
    v.object({
      average: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Average usage value.'),
      ),
      median: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Median usage value.'),
      ),
      ninteyFifthPercentile: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('95th percentile usage value.'),
      ),
      peak: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Peak usage value.'),
      ),
    }),
  ),
  v.description('Statistical aggregation of samples for a single resource usage.'),
)

export type DailyResourceUsageAggregationStats = v.InferOutput<
  typeof DailyResourceUsageAggregationStatsSchema
>

export const DailyResourceUsageAggregationCPUSchema = v.pipe(
  v.partial(
    v.object({
      utilizationPercentage: v.pipe(
        DailyResourceUsageAggregationStatsSchema,
        v.description('CPU utilization percentage.'),
      ),
    }),
  ),
  v.description('Statistical aggregation of CPU usage.'),
)

export type DailyResourceUsageAggregationCPU = v.InferOutput<
  typeof DailyResourceUsageAggregationCPUSchema
>

export const DateSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const DailyResourceUsageAggregationDiskSchema = v.pipe(
  v.partial(
    v.object({
      iops: v.pipe(
        DailyResourceUsageAggregationStatsSchema,
        v.description('Disk I/O operations per second.'),
      ),
    }),
  ),
  v.description('Statistical aggregation of disk usage.'),
)

export type DailyResourceUsageAggregationDisk = v.InferOutput<
  typeof DailyResourceUsageAggregationDiskSchema
>

export const DailyResourceUsageAggregationMemorySchema = v.pipe(
  v.partial(
    v.object({
      utilizationPercentage: v.pipe(
        DailyResourceUsageAggregationStatsSchema,
        v.description('Memory utilization percentage.'),
      ),
    }),
  ),
  v.description('Statistical aggregation of memory usage.'),
)

export type DailyResourceUsageAggregationMemory = v.InferOutput<
  typeof DailyResourceUsageAggregationMemorySchema
>

export const DailyResourceUsageAggregationNetworkSchema = v.pipe(
  v.partial(
    v.object({
      egressBps: v.pipe(
        DailyResourceUsageAggregationStatsSchema,
        v.description('Network egress in B/s.'),
      ),
      ingressBps: v.pipe(
        DailyResourceUsageAggregationStatsSchema,
        v.description('Network ingress in B/s.'),
      ),
    }),
  ),
  v.description('Statistical aggregation of network usage.'),
)

export type DailyResourceUsageAggregationNetwork = v.InferOutput<
  typeof DailyResourceUsageAggregationNetworkSchema
>

export const DailyResourceUsageAggregationSchema = v.pipe(
  v.partial(
    v.object({
      cpu: v.pipe(DailyResourceUsageAggregationCPUSchema, v.description('CPU usage.')),
      date: v.pipe(
        DateSchema,
        v.description('Aggregation date. Day boundaries are at midnight UTC.'),
      ),
      disk: v.pipe(DailyResourceUsageAggregationDiskSchema, v.description('Disk usage.')),
      memory: v.pipe(DailyResourceUsageAggregationMemorySchema, v.description('Memory usage.')),
      network: v.pipe(DailyResourceUsageAggregationNetworkSchema, v.description('Network usage.')),
    }),
  ),
  v.description('Usage data aggregation for a single day.'),
)

export type DailyResourceUsageAggregation = v.InferOutput<
  typeof DailyResourceUsageAggregationSchema
>

export const AssetPerformanceDataSchema = v.pipe(
  v.partial(
    v.object({
      dailyResourceUsageAggregations: v.pipe(
        v.array(DailyResourceUsageAggregationSchema),
        v.description(
          'Daily resource usage aggregations. Contains all of the data available for an asset, up to the last 420 days.',
        ),
      ),
    }),
  ),
  v.description('Performance data for an asset.'),
)

export type AssetPerformanceData = v.InferOutput<typeof AssetPerformanceDataSchema>

export const FstabEntrySchema = v.pipe(
  v.partial(
    v.object({
      file: v.pipe(v.string(), v.description('The mount point for the filesystem.')),
      freq: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Used by dump to determine which filesystems need to be dumped.'),
      ),
      mntops: v.pipe(v.string(), v.description('Mount options associated with the filesystem.')),
      passno: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Used by the fsck(8) program to determine the order in which filesystem checks are done at reboot time.',
        ),
      ),
      spec: v.pipe(
        v.string(),
        v.description('The block special device or remote filesystem to be mounted.'),
      ),
      vfstype: v.pipe(v.string(), v.description('The type of the filesystem.')),
    }),
  ),
  v.description('Single fstab entry.'),
)

export type FstabEntry = v.InferOutput<typeof FstabEntrySchema>

export const FstabEntryListSchema = v.pipe(
  v.partial(
    v.object({ entries: v.pipe(v.array(FstabEntrySchema), v.description('Fstab entries.')) }),
  ),
  v.description('Fstab content.'),
)

export type FstabEntryList = v.InferOutput<typeof FstabEntryListSchema>

export const HostsEntrySchema = v.pipe(
  v.partial(
    v.object({
      hostNames: v.pipe(v.array(v.string()), v.description('List of host names / aliases.')),
      ip: v.pipe(v.string(), v.description('IP (raw, IPv4/6 agnostic).')),
    }),
  ),
  v.description('Single /etc/hosts entry.'),
)

export type HostsEntry = v.InferOutput<typeof HostsEntrySchema>

export const HostsEntryListSchema = v.pipe(
  v.partial(
    v.object({ entries: v.pipe(v.array(HostsEntrySchema), v.description('Hosts entries.')) }),
  ),
  v.description('Hosts content.'),
)

export type HostsEntryList = v.InferOutput<typeof HostsEntryListSchema>

export const NfsExportSchema = v.pipe(
  v.partial(
    v.object({
      exportDirectory: v.pipe(v.string(), v.description('The directory being exported.')),
      hosts: v.pipe(
        v.array(v.string()),
        v.description('The hosts or networks to which the export is being shared.'),
      ),
    }),
  ),
  v.description('NFS export.'),
)

export type NfsExport = v.InferOutput<typeof NfsExportSchema>

export const NfsExportListSchema = v.pipe(
  v.partial(
    v.object({ entries: v.pipe(v.array(NfsExportSchema), v.description('NFS export entries.')) }),
  ),
  v.description('NFS exports.'),
)

export type NfsExportList = v.InferOutput<typeof NfsExportListSchema>

export const SelinuxSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(v.boolean(), v.description('Is SELinux enabled.')),
      mode: v.pipe(v.string(), v.description('SELinux mode enforcing / permissive.')),
    }),
  ),
  v.description('SELinux details.'),
)

export type Selinux = v.InferOutput<typeof SelinuxSchema>

export const GuestConfigDetailsSchema = v.pipe(
  v.partial(
    v.object({
      fstab: v.pipe(FstabEntryListSchema, v.description('Mount list (Linux fstab).')),
      hosts: v.pipe(HostsEntryListSchema, v.description('Hosts file (/etc/hosts).')),
      issue: v.pipe(v.string(), v.description('OS issue (typically /etc/issue in Linux).')),
      nfsExports: v.pipe(NfsExportListSchema, v.description('NFS exports.')),
      selinux: v.pipe(SelinuxSchema, v.description('SELinux details.')),
    }),
  ),
  v.description('Guest OS config information.'),
)

export type GuestConfigDetails = v.InferOutput<typeof GuestConfigDetailsSchema>

export const GuestInstalledApplicationSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Installed application name.')),
      path: v.pipe(v.string(), v.description('Source path.')),
      time: v.pipe(v.string(), v.description('Date application was installed.')),
      vendor: v.pipe(v.string(), v.description('Installed application vendor.')),
      version: v.pipe(v.string(), v.description('Installed application version.')),
    }),
  ),
  v.description('Guest installed application information.'),
)

export type GuestInstalledApplication = v.InferOutput<typeof GuestInstalledApplicationSchema>

export const GuestInstalledApplicationListSchema = v.pipe(
  v.partial(
    v.object({
      entries: v.pipe(
        v.array(GuestInstalledApplicationSchema),
        v.description('Application entries.'),
      ),
    }),
  ),
  v.description('Guest installed application list.'),
)

export type GuestInstalledApplicationList = v.InferOutput<
  typeof GuestInstalledApplicationListSchema
>

export const NetworkConnectionSchema = v.partial(
  v.object({
    localIpAddress: v.pipe(v.string(), v.description('Local IP address.')),
    localPort: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Local port.'),
    ),
    pid: v.pipe(v.string(), v.description('Process ID.')),
    processName: v.pipe(v.string(), v.description('Process or service name.')),
    protocol: v.pipe(v.string(), v.description('Connection protocol (e.g. TCP/UDP).')),
    remoteIpAddress: v.pipe(v.string(), v.description('Remote IP address.')),
    remotePort: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Remote port.'),
    ),
    state: v.pipe(v.string(), v.description('Connection state (e.g. CONNECTED).')),
  }),
)

export type NetworkConnection = v.InferOutput<typeof NetworkConnectionSchema>

export const NetworkConnectionListSchema = v.pipe(
  v.partial(
    v.object({
      entries: v.pipe(
        v.array(NetworkConnectionSchema),
        v.description('Network connection entries.'),
      ),
    }),
  ),
  v.description('Network connection list.'),
)

export type NetworkConnectionList = v.InferOutput<typeof NetworkConnectionListSchema>

export const TimeZoneSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('IANA Time Zone Database time zone, e.g. "America/New_York".'),
      ),
      version: v.pipe(
        v.string(),
        v.description('Optional. IANA Time Zone Database version number, e.g. "2019a".'),
      ),
    }),
  ),
  v.description(
    'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  ),
)

export type TimeZone = v.InferOutput<typeof TimeZoneSchema>

export const DateTimeSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
        ),
      ),
      hours: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
        ),
      ),
      minutes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.'),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
        ),
      ),
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
        ),
      ),
      seconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
        ),
      ),
      timeZone: v.pipe(TimeZoneSchema, v.description('Time zone.')),
      utcOffset: v.pipe(
        v.string(),
        v.description(
          'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
        ),
      ),
    }),
  ),
  v.description(
    "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
  ),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const RuntimeNetworkInfoSchema = v.pipe(
  v.partial(
    v.object({
      connections: v.pipe(NetworkConnectionListSchema, v.description('Network connections.')),
      netstat: v.pipe(v.string(), v.description('Netstat (raw, OS-agnostic).')),
      netstatTime: v.pipe(DateTimeSchema, v.description('Netstat time collected.')),
    }),
  ),
  v.description('Runtime networking information.'),
)

export type RuntimeNetworkInfo = v.InferOutput<typeof RuntimeNetworkInfoSchema>

export const OpenFileDetailsSchema = v.pipe(
  v.partial(
    v.object({
      command: v.pipe(v.string(), v.description('Opened file command.')),
      filePath: v.pipe(v.string(), v.description('Opened file file path.')),
      fileType: v.pipe(v.string(), v.description('Opened file file type.')),
      user: v.pipe(v.string(), v.description('Opened file user.')),
    }),
  ),
  v.description('Open file Information.'),
)

export type OpenFileDetails = v.InferOutput<typeof OpenFileDetailsSchema>

export const OpenFileListSchema = v.pipe(
  v.partial(
    v.object({
      entries: v.pipe(v.array(OpenFileDetailsSchema), v.description('Open file details entries.')),
    }),
  ),
  v.description('Open file list.'),
)

export type OpenFileList = v.InferOutput<typeof OpenFileListSchema>

export const RunningProcessSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Process extended attributes.'),
      ),
      cmdline: v.pipe(v.string(), v.description('Process full command line.')),
      exePath: v.pipe(v.string(), v.description('Process binary path.')),
      pid: v.pipe(v.string(), v.description('Process ID.')),
      user: v.pipe(v.string(), v.description('User running the process.')),
    }),
  ),
  v.description('Guest OS running process details.'),
)

export type RunningProcess = v.InferOutput<typeof RunningProcessSchema>

export const RunningProcessListSchema = v.pipe(
  v.partial(
    v.object({
      processes: v.pipe(v.array(RunningProcessSchema), v.description('Running process entries.')),
    }),
  ),
  v.description('List of running guest OS processes.'),
)

export type RunningProcessList = v.InferOutput<typeof RunningProcessListSchema>

export const RunningServiceSchema = v.pipe(
  v.partial(
    v.object({
      cmdline: v.pipe(v.string(), v.description('Service command line.')),
      exePath: v.pipe(v.string(), v.description('Service binary path.')),
      name: v.pipe(v.string(), v.description('Service name.')),
      pid: v.pipe(v.string(), v.description('Service pid.')),
      startMode: v.pipe(v.string(), v.description('Service start mode (raw, OS-agnostic).')),
      state: v.pipe(v.string(), v.description('Service state (raw, OS-agnostic).')),
      status: v.pipe(v.string(), v.description('Service status.')),
    }),
  ),
  v.description('Guest OS running service details.'),
)

export type RunningService = v.InferOutput<typeof RunningServiceSchema>

export const RunningServiceListSchema = v.pipe(
  v.partial(
    v.object({
      services: v.pipe(v.array(RunningServiceSchema), v.description('Running service entries.')),
    }),
  ),
  v.description('List of running guest OS services.'),
)

export type RunningServiceList = v.InferOutput<typeof RunningServiceListSchema>

export const GuestRuntimeDetailsSchema = v.pipe(
  v.partial(
    v.object({
      domain: v.pipe(v.string(), v.description('Domain, e.g. c.stratozone-development.internal.')),
      installedApps: v.pipe(
        GuestInstalledApplicationListSchema,
        v.description('Installed applications information.'),
      ),
      lastUptime: v.pipe(DateSchema, v.description('Date since last booted (last uptime date).')),
      machineName: v.pipe(v.string(), v.description('Machine name.')),
      networkInfo: v.pipe(
        RuntimeNetworkInfoSchema,
        v.description('Runtime network information (connections, ports).'),
      ),
      openFileList: v.pipe(OpenFileListSchema, v.description('Open files information.')),
      processes: v.pipe(RunningProcessListSchema, v.description('Running processes.')),
      services: v.pipe(RunningServiceListSchema, v.description('Running background services.')),
    }),
  ),
  v.description('Guest OS runtime information.'),
)

export type GuestRuntimeDetails = v.InferOutput<typeof GuestRuntimeDetailsSchema>

export const GuestOsDetailsSchema = v.pipe(
  v.partial(
    v.object({
      config: v.pipe(GuestConfigDetailsSchema, v.description('OS and app configuration.')),
      runtime: v.pipe(GuestRuntimeDetailsSchema, v.description('Runtime information.')),
    }),
  ),
  v.description('Information from Guest-level collections.'),
)

export type GuestOsDetails = v.InferOutput<typeof GuestOsDetailsSchema>

export const AwsEc2PlatformDetailsSchema = v.pipe(
  v.partial(
    v.object({
      location: v.pipe(v.string(), v.description('The location of the machine in the AWS format.')),
      machineTypeLabel: v.pipe(v.string(), v.description("AWS platform's machine type label.")),
    }),
  ),
  v.description('AWS EC2 specific details.'),
)

export type AwsEc2PlatformDetails = v.InferOutput<typeof AwsEc2PlatformDetailsSchema>

export const AzureVmPlatformDetailsSchema = v.pipe(
  v.partial(
    v.object({
      location: v.pipe(
        v.string(),
        v.description('The location of the machine in the Azure format.'),
      ),
      machineTypeLabel: v.pipe(v.string(), v.description("Azure platform's machine type label.")),
      provisioningState: v.pipe(v.string(), v.description("Azure platform's provisioning state.")),
    }),
  ),
  v.description('Azure VM specific details.'),
)

export type AzureVmPlatformDetails = v.InferOutput<typeof AzureVmPlatformDetailsSchema>

export const GenericPlatformDetailsSchema = v.pipe(
  v.partial(
    v.object({
      location: v.pipe(
        v.string(),
        v.description(
          'Free text representation of the machine location. The format of this field should not be relied on. Different VMs in the same location may have different string values for this field.',
        ),
      ),
    }),
  ),
  v.description('Generic platform details.'),
)

export type GenericPlatformDetails = v.InferOutput<typeof GenericPlatformDetailsSchema>

export const PhysicalPlatformDetailsSchema = v.pipe(
  v.partial(
    v.object({
      location: v.pipe(
        v.string(),
        v.description(
          'Free text representation of the machine location. The format of this field should not be relied on. Different machines in the same location may have different string values for this field.',
        ),
      ),
    }),
  ),
  v.description('Platform specific details for Physical Machines.'),
)

export type PhysicalPlatformDetails = v.InferOutput<typeof PhysicalPlatformDetailsSchema>

export const VmwarePlatformDetailsSchema = v.pipe(
  v.partial(
    v.object({
      esxVersion: v.pipe(v.string(), v.description('ESX version.')),
      osid: v.pipe(
        v.string(),
        v.description(
          'VMware os enum - https://vdc-repo.vmware.com/vmwb-repository/dcr-public/da47f910-60ac-438b-8b9b-6122f4d14524/16b7274a-bf8b-4b4c-a05e-746f2aa93c8c/doc/vim.vm.GuestOsDescriptor.GuestOsIdentifier.html.',
        ),
      ),
      vcenterVersion: v.pipe(v.string(), v.description('vCenter version.')),
    }),
  ),
  v.description('VMware specific details.'),
)

export type VmwarePlatformDetails = v.InferOutput<typeof VmwarePlatformDetailsSchema>

export const PlatformDetailsSchema = v.pipe(
  v.partial(
    v.object({
      awsEc2Details: v.pipe(
        AwsEc2PlatformDetailsSchema,
        v.description('AWS EC2 specific details.'),
      ),
      azureVmDetails: v.pipe(
        AzureVmPlatformDetailsSchema,
        v.description('Azure VM specific details.'),
      ),
      genericDetails: v.pipe(
        GenericPlatformDetailsSchema,
        v.description('Generic platform details.'),
      ),
      physicalDetails: v.pipe(
        PhysicalPlatformDetailsSchema,
        v.description('Physical machines platform details.'),
      ),
      vmwareDetails: v.pipe(VmwarePlatformDetailsSchema, v.description('VMware specific details.')),
    }),
  ),
  v.description('Information about the platform.'),
)

export type PlatformDetails = v.InferOutput<typeof PlatformDetailsSchema>

export const BiosDetailsSchema = v.pipe(
  v.partial(
    v.object({
      biosManufacturer: v.pipe(v.string(), v.description('BIOS manufacturer.')),
      biosName: v.pipe(v.string(), v.description('BIOS name.')),
      biosReleaseDate: v.pipe(v.string(), v.description('BIOS release date.')),
      biosVersion: v.pipe(v.string(), v.description('BIOS version.')),
      smbiosUuid: v.pipe(v.string(), v.description('SMBIOS UUID.')),
    }),
  ),
  v.description('Details about the BIOS.'),
)

export type BiosDetails = v.InferOutput<typeof BiosDetailsSchema>

export const VirtualMachineArchitectureDetailsSchema = v.pipe(
  v.partial(
    v.object({
      bios: v.pipe(BiosDetailsSchema, v.description('BIOS Details.')),
      cpuArchitecture: v.pipe(
        v.string(),
        v.description('CPU architecture, e.g., "x64-based PC", "x86_64", "i686" etc.'),
      ),
      cpuManufacturer: v.pipe(v.string(), v.description('CPU manufacturer, e.g., "Intel", "AMD".')),
      cpuName: v.pipe(
        v.string(),
        v.description('CPU name, e.g., "Intel Xeon E5-2690", "AMD EPYC 7571" etc.'),
      ),
      cpuSocketCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of processor sockets allocated to the machine.'),
      ),
      cpuThreadCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of CPU threads allocated to the machine.'),
      ),
      firmware: v.pipe(v.string(), v.description('Firmware (BIOS/efi).')),
      hyperthreading: v.pipe(
        v.picklist([
          'HYPER_THREADING_UNSPECIFIED',
          'HYPER_THREADING_DISABLED',
          'HYPER_THREADING_ENABLED',
        ]),
        v.description('CPU hyperthreading support.'),
      ),
      vendor: v.pipe(v.string(), v.description('Hardware vendor.')),
    }),
  ),
  v.description('Details of the VM architecture.'),
)

export type VirtualMachineArchitectureDetails = v.InferOutput<
  typeof VirtualMachineArchitectureDetailsSchema
>

type DiskPartitionListType = { entries?: v.InferOutput<typeof DiskPartitionSchema>[] | undefined }

export const DiskPartitionListSchema: v.GenericSchema<DiskPartitionListType> = v.pipe(
  v.partial(
    v.object({
      entries: v.pipe(
        v.array(v.lazy(() => DiskPartitionSchema)),
        v.description('Partition entries.'),
      ),
    }),
  ),
  v.description('Disk partition list.'),
)

export type DiskPartitionList = v.InferOutput<typeof DiskPartitionListSchema>

type DiskPartitionType = {
  capacityBytes?: string | undefined
  fileSystem?: string | undefined
  freeBytes?: string | undefined
  mountPoint?: string | undefined
  subPartitions?: v.InferOutput<typeof DiskPartitionListSchema> | undefined
  type?: string | undefined
  uuid?: string | undefined
}

export const DiskPartitionSchema: v.GenericSchema<DiskPartitionType> = v.pipe(
  v.partial(
    v.object({
      capacityBytes: v.pipe(v.string(), v.description('Partition capacity.')),
      fileSystem: v.pipe(v.string(), v.description('Partition file system.')),
      freeBytes: v.pipe(v.string(), v.description('Partition free space.')),
      mountPoint: v.pipe(
        v.string(),
        v.description('Mount pount (Linux/Windows) or drive letter (Windows).'),
      ),
      subPartitions: v.pipe(
        v.lazy(() => DiskPartitionListSchema),
        v.description('Sub-partitions.'),
      ),
      type: v.pipe(v.string(), v.description('Partition type (e.g. BIOS boot).')),
      uuid: v.pipe(v.string(), v.description('Partition UUID.')),
    }),
  ),
  v.description('Disk Partition details.'),
)

export type DiskPartition = v.InferOutput<typeof DiskPartitionSchema>

export const VmwareDiskConfigSchema = v.pipe(
  v.partial(
    v.object({
      backingType: v.pipe(
        v.picklist([
          'BACKING_TYPE_UNSPECIFIED',
          'BACKING_TYPE_FLAT_V1',
          'BACKING_TYPE_FLAT_V2',
          'BACKING_TYPE_PMEM',
          'BACKING_TYPE_RDM_V1',
          'BACKING_TYPE_RDM_V2',
          'BACKING_TYPE_SESPARSE',
          'BACKING_TYPE_SESPARSE_V1',
          'BACKING_TYPE_SESPARSE_V2',
        ]),
        v.description('VMDK backing type.'),
      ),
      rdmCompatibilityMode: v.pipe(v.string(), v.description('RDM compatibility mode.')),
      shared: v.pipe(v.boolean(), v.description('Is VMDK shared with other VMs.')),
      vmdkDiskMode: v.pipe(v.string(), v.description('VMDK disk mode.')),
    }),
  ),
  v.description('VMware disk config details.'),
)

export type VmwareDiskConfig = v.InferOutput<typeof VmwareDiskConfigSchema>

export const DiskEntrySchema = v.pipe(
  v.partial(
    v.object({
      diskLabel: v.pipe(v.string(), v.description('Disk label.')),
      diskLabelType: v.pipe(v.string(), v.description('Disk label type (e.g. BIOS/GPT)')),
      hwAddress: v.pipe(v.string(), v.description('Disk hardware address (e.g. 0:1 for SCSI).')),
      interfaceType: v.pipe(v.string(), v.description('Disks interface type (e.g. SATA/SCSI)')),
      partitions: v.pipe(DiskPartitionListSchema, v.description('Partition layout.')),
      status: v.pipe(v.string(), v.description('Disk status (e.g. online).')),
      totalCapacityBytes: v.pipe(v.string(), v.description('Disk capacity.')),
      totalFreeBytes: v.pipe(v.string(), v.description('Disk free space.')),
      vmwareConfig: v.pipe(VmwareDiskConfigSchema, v.description('VMware disk details.')),
    }),
  ),
  v.description('Single disk entry.'),
)

export type DiskEntry = v.InferOutput<typeof DiskEntrySchema>

export const DiskEntryListSchema = v.pipe(
  v.partial(
    v.object({ entries: v.pipe(v.array(DiskEntrySchema), v.description('Disk entries.')) }),
  ),
  v.description('VM disks.'),
)

export type DiskEntryList = v.InferOutput<typeof DiskEntryListSchema>

export const VirtualMachineDiskDetailsSchema = v.pipe(
  v.partial(
    v.object({
      disks: v.pipe(DiskEntryListSchema, v.description('List of disks.')),
      hddTotalCapacityBytes: v.pipe(v.string(), v.description('Disk total Capacity.')),
      hddTotalFreeBytes: v.pipe(v.string(), v.description('Total Disk Free Space.')),
      lsblkJson: v.pipe(v.string(), v.description('Raw lsblk output in json.')),
    }),
  ),
  v.description('Details of VM disks.'),
)

export type VirtualMachineDiskDetails = v.InferOutput<typeof VirtualMachineDiskDetailsSchema>

export const NetworkAddressSchema = v.pipe(
  v.partial(
    v.object({
      assignment: v.pipe(
        v.picklist([
          'ADDRESS_ASSIGNMENT_UNSPECIFIED',
          'ADDRESS_ASSIGNMENT_STATIC',
          'ADDRESS_ASSIGNMENT_DHCP',
        ]),
        v.description('Whether DHCP is used to assign addresses.'),
      ),
      bcast: v.pipe(v.string(), v.description('Broadcast address.')),
      fqdn: v.pipe(v.string(), v.description('Fully qualified domain name.')),
      ipAddress: v.pipe(v.string(), v.description('Assigned or configured IP Address.')),
      subnetMask: v.pipe(v.string(), v.description('Subnet mask.')),
    }),
  ),
  v.description('Details of network address.'),
)

export type NetworkAddress = v.InferOutput<typeof NetworkAddressSchema>

export const NetworkAddressListSchema = v.pipe(
  v.partial(
    v.object({
      addresses: v.pipe(v.array(NetworkAddressSchema), v.description('Network address entries.')),
    }),
  ),
  v.description('List of allocated/assigned network addresses.'),
)

export type NetworkAddressList = v.InferOutput<typeof NetworkAddressListSchema>

export const NetworkAdapterDetailsSchema = v.pipe(
  v.partial(
    v.object({
      adapterType: v.pipe(v.string(), v.description('Network adapter type (e.g. VMXNET3).')),
      addresses: v.pipe(NetworkAddressListSchema, v.description('NetworkAddressList')),
      macAddress: v.pipe(v.string(), v.description('MAC address.')),
    }),
  ),
  v.description('Details of network adapter.'),
)

export type NetworkAdapterDetails = v.InferOutput<typeof NetworkAdapterDetailsSchema>

export const NetworkAdapterListSchema = v.pipe(
  v.partial(
    v.object({
      networkAdapters: v.pipe(
        v.array(NetworkAdapterDetailsSchema),
        v.description('Network adapter descriptions.'),
      ),
    }),
  ),
  v.description('List of network adapters.'),
)

export type NetworkAdapterList = v.InferOutput<typeof NetworkAdapterListSchema>

export const VirtualMachineNetworkDetailsSchema = v.pipe(
  v.partial(
    v.object({
      defaultGw: v.pipe(v.string(), v.description('Default gateway address.')),
      networkAdapters: v.pipe(NetworkAdapterListSchema, v.description('List of network adapters.')),
      primaryIpAddress: v.pipe(v.string(), v.description('IP address of the machine.')),
      primaryMacAddress: v.pipe(
        v.string(),
        v.description(
          'MAC address of the machine. This property is used to uniqly identify the machine.',
        ),
      ),
      publicIpAddress: v.pipe(v.string(), v.description('Public IP address of the machine.')),
    }),
  ),
  v.description('Details of network adapters and settings.'),
)

export type VirtualMachineNetworkDetails = v.InferOutput<typeof VirtualMachineNetworkDetailsSchema>

export const VirtualMachineDetailsSchema = v.pipe(
  v.partial(
    v.object({
      coreCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of CPU cores in the VirtualMachine. Must be non-negative.'),
      ),
      createTime: v.pipe(v.string(), v.description('VM creation timestamp.')),
      guestOs: v.pipe(GuestOsDetailsSchema, v.description('Guest OS information.')),
      memoryMb: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The amount of memory in the VirtualMachine. Must be non-negative.'),
      ),
      osFamily: v.pipe(
        v.picklist(['OS_FAMILY_UNKNOWN', 'OS_FAMILY_WINDOWS', 'OS_FAMILY_LINUX', 'OS_FAMILY_UNIX']),
        v.description('What family the OS belong to, if known.'),
      ),
      osName: v.pipe(
        v.string(),
        v.description('The name of the operating system running on the VirtualMachine.'),
      ),
      osVersion: v.pipe(
        v.string(),
        v.description('The version of the operating system running on the virtual machine.'),
      ),
      platform: v.pipe(PlatformDetailsSchema, v.description('Platform information.')),
      powerState: v.pipe(v.string(), v.description('Power state of VM (poweredOn or poweredOff).')),
      vcenterFolder: v.pipe(
        v.string(),
        v.description('Folder name in vCenter where asset resides.'),
      ),
      vcenterUrl: v.pipe(v.string(), v.description('vCenter URL used in collection.')),
      vcenterVmId: v.pipe(v.string(), v.description('vCenter VM ID.')),
      vmArchitecture: v.pipe(
        VirtualMachineArchitectureDetailsSchema,
        v.description('VM architecture details (vendor, cpu arch).'),
      ),
      vmDisks: v.pipe(VirtualMachineDiskDetailsSchema, v.description('VM disk details.')),
      vmName: v.pipe(v.string(), v.description('Virtual Machine display name.')),
      vmNetwork: v.pipe(VirtualMachineNetworkDetailsSchema, v.description('VM network details.')),
      vmUuid: v.pipe(v.string(), v.description('Virtual Machine unique identifier.')),
    }),
  ),
  v.description('Details of a VirtualMachine.'),
)

export type VirtualMachineDetails = v.InferOutput<typeof VirtualMachineDetailsSchema>

export const AssetSchema = v.pipe(
  v.partial(
    v.object({
      assignedGroups: v.pipe(
        v.array(v.string()),
        v.description('Output only. The list of groups that the asset is assigned to.'),
        v.metadata({ readOnly: true }),
      ),
      attributes: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Generic asset attributes.'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the asset was created.'),
        v.metadata({ readOnly: true }),
      ),
      insightList: v.pipe(
        InsightListSchema,
        v.description('Output only. The list of insights associated with the asset.'),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(v.record(v.string(), v.string()), v.description('Labels as key value pairs.')),
      name: v.pipe(
        v.string(),
        v.description('Output only. The full name of the asset.'),
        v.metadata({ readOnly: true }),
      ),
      performanceData: v.pipe(
        AssetPerformanceDataSchema,
        v.description('Output only. Performance data for the asset.'),
        v.metadata({ readOnly: true }),
      ),
      sources: v.pipe(
        v.array(v.string()),
        v.description('Output only. The list of sources contributing to the asset.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the asset was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      virtualMachineDetails: v.pipe(
        VirtualMachineDetailsSchema,
        v.description('Output only. Asset information specific for virtual machines.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'An asset represents a resource in your environment. Asset types include virtual machines and databases.',
  ),
)

export type Asset = v.InferOutput<typeof AssetSchema>

export const CpuUsageSampleSchema = v.pipe(
  v.partial(
    v.object({
      utilizedPercentage: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Percentage of total CPU capacity utilized. Must be in the interval [0, 100]. On most systems can be calculated using 100 - idle percentage.',
        ),
      ),
    }),
  ),
  v.description('CPU usage sample.'),
)

export type CpuUsageSample = v.InferOutput<typeof CpuUsageSampleSchema>

export const DiskUsageSampleSchema = v.pipe(
  v.partial(
    v.object({
      averageIops: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Average IOPS sampled over a short window. Must be non-negative.'),
      ),
    }),
  ),
  v.description('Disk usage sample. Values are across all disks.'),
)

export type DiskUsageSample = v.InferOutput<typeof DiskUsageSampleSchema>

export const MemoryUsageSampleSchema = v.pipe(
  v.partial(
    v.object({
      utilizedPercentage: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Percentage of system memory utilized. Must be in the interval [0, 100].'),
      ),
    }),
  ),
  v.description('Memory usage sample.'),
)

export type MemoryUsageSample = v.InferOutput<typeof MemoryUsageSampleSchema>

export const NetworkUsageSampleSchema = v.pipe(
  v.partial(
    v.object({
      averageEgressBps: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Average network egress in B/s sampled over a short window. Must be non-negative.',
        ),
      ),
      averageIngressBps: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Average network ingress in B/s sampled over a short window. Must be non-negative.',
        ),
      ),
    }),
  ),
  v.description('Network usage sample. Values are across all network interfaces.'),
)

export type NetworkUsageSample = v.InferOutput<typeof NetworkUsageSampleSchema>

export const PerformanceSampleSchema = v.pipe(
  v.partial(
    v.object({
      cpu: v.pipe(CpuUsageSampleSchema, v.description('CPU usage sample.')),
      disk: v.pipe(DiskUsageSampleSchema, v.description('Disk usage sample.')),
      memory: v.pipe(MemoryUsageSampleSchema, v.description('Memory usage sample.')),
      network: v.pipe(NetworkUsageSampleSchema, v.description('Network usage sample.')),
      sampleTime: v.pipe(v.string(), v.description('Time the sample was collected.')),
    }),
  ),
  v.description('Performance data sample.'),
)

export type PerformanceSample = v.InferOutput<typeof PerformanceSampleSchema>

export const AssetFrameSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Generic asset attributes.'),
      ),
      labels: v.pipe(v.record(v.string(), v.string()), v.description('Labels as key value pairs.')),
      performanceSamples: v.pipe(
        v.array(PerformanceSampleSchema),
        v.description('Asset performance data samples.'),
      ),
      reportTime: v.pipe(v.string(), v.description('The time the data was reported.')),
      traceToken: v.pipe(
        v.string(),
        v.description(
          'Optional. Trace token is optionally provided to assist with debugging and traceability.',
        ),
      ),
      virtualMachineDetails: v.pipe(
        VirtualMachineDetailsSchema,
        v.description('Asset information specific for virtual machines.'),
      ),
    }),
  ),
  v.description('Contains data reported from an inventory source on an asset.'),
)

export type AssetFrame = v.InferOutput<typeof AssetFrameSchema>

export const BatchDeleteAssetsRequestSchema = v.pipe(
  v.partial(
    v.object({
      allowMissing: v.pipe(
        v.boolean(),
        v.description(
          'Optional. When this value is set to `true` the request is a no-op for non-existing assets. See https://google.aip.dev/135#delete-if-existing for additional details. Default value is `false`.',
        ),
      ),
      names: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. The IDs of the assets to delete. A maximum of 10 assets can be deleted in a batch. format: projects/{project}/locations/{location}/asset/{name}.',
        ),
      ),
    }),
  ),
  v.description('A request to delete a list of asset.'),
)

export type BatchDeleteAssetsRequest = v.InferOutput<typeof BatchDeleteAssetsRequestSchema>

export const UpdateAssetRequestSchema = v.pipe(
  v.partial(
    v.object({
      asset: v.pipe(AssetSchema, v.description('Required. The resource being updated.')),
      requestId: v.pipe(
        v.string(),
        v.description(
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'Required. Field mask is used to specify the fields to be overwritten in the `Asset` resource by the update. The values specified in the `update_mask` field are relative to the resource, not the full request. A field will be overwritten if it is in the mask. A single * value in the mask lets you to overwrite all fields.',
        ),
      ),
    }),
  ),
  v.description('A request to update an asset.'),
)

export type UpdateAssetRequest = v.InferOutput<typeof UpdateAssetRequestSchema>

export const BatchUpdateAssetsRequestSchema = v.pipe(
  v.partial(
    v.object({
      requests: v.pipe(
        v.array(UpdateAssetRequestSchema),
        v.description(
          'Required. The request message specifying the resources to update. A maximum of 1000 assets can be modified in a batch.',
        ),
      ),
    }),
  ),
  v.description('A request to update a list of assets.'),
)

export type BatchUpdateAssetsRequest = v.InferOutput<typeof BatchUpdateAssetsRequestSchema>

export const BatchUpdateAssetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      assets: v.pipe(
        v.array(AssetSchema),
        v.description(
          'Update asset content. The content only includes values after field mask being applied.',
        ),
      ),
    }),
  ),
  v.description('Response for updating a list of assets.'),
)

export type BatchUpdateAssetsResponse = v.InferOutput<typeof BatchUpdateAssetsResponseSchema>

export const CancelOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request message for Operations.CancelOperation.'),
)

export type CancelOperationRequest = v.InferOutput<typeof CancelOperationRequestSchema>

export const MachineSeriesSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.string(),
        v.description(
          'Code to identify a Compute Engine machine series. Consult https://cloud.google.com/compute/docs/machine-resource#machine_type_comparison for more details on the available series.',
        ),
      ),
    }),
  ),
  v.description('A Compute Engine machine series.'),
)

export type MachineSeries = v.InferOutput<typeof MachineSeriesSchema>

export const MachinePreferencesSchema = v.pipe(
  v.partial(
    v.object({
      allowedMachineSeries: v.pipe(
        v.array(MachineSeriesSchema),
        v.description(
          'Compute Engine machine series to consider for insights and recommendations. If empty, no restriction is applied on the machine series.',
        ),
      ),
    }),
  ),
  v.description(
    'The type of machines to consider when calculating virtual machine migration insights and recommendations. Not all machine types are available in all zones and regions.',
  ),
)

export type MachinePreferences = v.InferOutput<typeof MachinePreferencesSchema>

export const ComputeEnginePreferencesSchema = v.pipe(
  v.partial(
    v.object({
      licenseType: v.pipe(
        v.picklist([
          'LICENSE_TYPE_UNSPECIFIED',
          'LICENSE_TYPE_DEFAULT',
          'LICENSE_TYPE_BRING_YOUR_OWN_LICENSE',
        ]),
        v.description(
          'License type to consider when calculating costs for virtual machine insights and recommendations. If unspecified, costs are calculated based on the default licensing plan.',
        ),
      ),
      machinePreferences: v.pipe(
        MachinePreferencesSchema,
        v.description('Preferences concerning the machine types to consider on Compute Engine.'),
      ),
      persistentDiskType: v.pipe(
        v.picklist([
          'PERSISTENT_DISK_TYPE_UNSPECIFIED',
          'PERSISTENT_DISK_TYPE_STANDARD',
          'PERSISTENT_DISK_TYPE_BALANCED',
          'PERSISTENT_DISK_TYPE_SSD',
        ]),
        v.description(
          'Persistent disk type to use. If unspecified (default), all types are considered, based on available usage data.',
        ),
      ),
    }),
  ),
  v.description('The user preferences relating to Compute Engine target platform.'),
)

export type ComputeEnginePreferences = v.InferOutput<typeof ComputeEnginePreferencesSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const ImportErrorSchema = v.pipe(
  v.partial(
    v.object({
      errorDetails: v.pipe(v.string(), v.description('The error information.')),
      severity: v.pipe(
        v.picklist(['SEVERITY_UNSPECIFIED', 'ERROR', 'WARNING', 'INFO']),
        v.description('The severity of the error.'),
      ),
    }),
  ),
  v.description('A resource that reports the errors encountered while processing an import job.'),
)

export type ImportError = v.InferOutput<typeof ImportErrorSchema>

export const ImportRowErrorSchema = v.pipe(
  v.partial(
    v.object({
      errors: v.pipe(
        v.array(ImportErrorSchema),
        v.description('The list of errors detected in the row.'),
      ),
      rowNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The row number where the error was detected.'),
      ),
      vmName: v.pipe(v.string(), v.description('The name of the VM in the row.')),
      vmUuid: v.pipe(v.string(), v.description('The VM UUID.')),
    }),
  ),
  v.description('A resource that reports the import job errors at row level.'),
)

export type ImportRowError = v.InferOutput<typeof ImportRowErrorSchema>

export const FileValidationReportSchema = v.pipe(
  v.partial(
    v.object({
      fileErrors: v.pipe(v.array(ImportErrorSchema), v.description('List of file level errors.')),
      fileName: v.pipe(v.string(), v.description('The name of the file.')),
      partialReport: v.pipe(
        v.boolean(),
        v.description(
          'Flag indicating that processing was aborted due to maximum number of errors.',
        ),
      ),
      rowErrors: v.pipe(
        v.array(ImportRowErrorSchema),
        v.description('Partial list of rows that encountered validation error.'),
      ),
    }),
  ),
  v.description('A resource that aggregates the validation errors found in an import job file.'),
)

export type FileValidationReport = v.InferOutput<typeof FileValidationReportSchema>

export const ValidationReportSchema = v.pipe(
  v.partial(
    v.object({
      fileValidations: v.pipe(
        v.array(FileValidationReportSchema),
        v.description('List of errors found in files.'),
      ),
      jobErrors: v.pipe(v.array(ImportErrorSchema), v.description('List of job level errors.')),
    }),
  ),
  v.description('A resource that aggregates errors across import job files.'),
)

export type ValidationReport = v.InferOutput<typeof ValidationReportSchema>

export const ExecutionReportSchema = v.pipe(
  v.partial(
    v.object({
      executionErrors: v.pipe(
        ValidationReportSchema,
        v.description('Validation errors encountered during the execution of the import job.'),
      ),
      framesReported: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of asset frames reported for the import job.'),
      ),
      jobErrors: v.pipe(
        v.array(ImportErrorSchema),
        v.description(
          'List of job-level errors. Deprecated, use the job errors under execution_errors instead.',
        ),
      ),
      totalRowsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of rows in the import job.'),
      ),
    }),
  ),
  v.description('A resource that reports result of the import job execution.'),
)

export type ExecutionReport = v.InferOutput<typeof ExecutionReportSchema>

export const FramesSchema = v.pipe(
  v.partial(
    v.object({
      framesData: v.pipe(
        v.array(AssetFrameSchema),
        v.description('A repeated field of asset data.'),
      ),
    }),
  ),
  v.description('Collection of frame data.'),
)

export type Frames = v.InferOutput<typeof FramesSchema>

export const GCSPayloadInfoSchema = v.pipe(
  v.partial(
    v.object({
      format: v.pipe(
        v.picklist([
          'IMPORT_JOB_FORMAT_UNSPECIFIED',
          'IMPORT_JOB_FORMAT_CMDB',
          'IMPORT_JOB_FORMAT_RVTOOLS_XLSX',
          'IMPORT_JOB_FORMAT_RVTOOLS_CSV',
          'IMPORT_JOB_FORMAT_EXPORTED_AWS_CSV',
          'IMPORT_JOB_FORMAT_EXPORTED_AZURE_CSV',
          'IMPORT_JOB_FORMAT_MANUAL_CSV',
        ]),
        v.description('The import job format.'),
      ),
      path: v.pipe(v.string(), v.description('The payload path in Google Cloud Storage.')),
    }),
  ),
  v.description('A resource that represents a payload hosted on Google Cloud Storage.'),
)

export type GCSPayloadInfo = v.InferOutput<typeof GCSPayloadInfoSchema>

export const GroupSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the group was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description('The description of the resource.')),
      displayName: v.pipe(v.string(), v.description('User-friendly display name.')),
      labels: v.pipe(v.record(v.string(), v.string()), v.description('Labels as key value pairs.')),
      name: v.pipe(
        v.string(),
        v.description('Output only. The name of the group.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the group was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A resource that represents an asset group. The purpose of an asset group is to bundle a set of assets that have something in common, while allowing users to add annotations to the group. An asset can belong to multiple groups.',
  ),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const UploadFileInfoSchema = v.pipe(
  v.partial(
    v.object({
      headers: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Output only. The headers that were used to sign the URL.'),
        v.metadata({ readOnly: true }),
      ),
      signedUri: v.pipe(
        v.string(),
        v.description('Output only. Upload URI for the file.'),
        v.metadata({ readOnly: true }),
      ),
      uri: v.pipe(
        v.string(),
        v.description('Output only. Upload URI for the file.'),
        v.metadata({ readOnly: true }),
      ),
      uriExpirationTime: v.pipe(
        v.string(),
        v.description('Output only. Expiration time of the upload URI.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A resource that contains a URI to which a data file can be uploaded.'),
)

export type UploadFileInfo = v.InferOutput<typeof UploadFileInfoSchema>

export const ImportDataFileSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the file was created.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('User-friendly display name. Maximum length is 63 characters.'),
      ),
      format: v.pipe(
        v.picklist([
          'IMPORT_JOB_FORMAT_UNSPECIFIED',
          'IMPORT_JOB_FORMAT_CMDB',
          'IMPORT_JOB_FORMAT_RVTOOLS_XLSX',
          'IMPORT_JOB_FORMAT_RVTOOLS_CSV',
          'IMPORT_JOB_FORMAT_EXPORTED_AWS_CSV',
          'IMPORT_JOB_FORMAT_EXPORTED_AZURE_CSV',
          'IMPORT_JOB_FORMAT_MANUAL_CSV',
        ]),
        v.description('Required. The payload format.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The name of the file.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE']),
        v.description('Output only. The state of the import data file.'),
        v.metadata({ readOnly: true }),
      ),
      uploadFileInfo: v.pipe(
        UploadFileInfoSchema,
        v.description('Information about a file that is uploaded to a storage service.'),
      ),
    }),
  ),
  v.description('A resource that represents a payload file in an import job.'),
)

export type ImportDataFile = v.InferOutput<typeof ImportDataFileSchema>

export const PayloadFileSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.string(), v.description('The file data.')),
      name: v.pipe(v.string(), v.description('The file name.')),
    }),
  ),
  v.description('Payload file for inline import job payload.'),
)

export type PayloadFile = v.InferOutput<typeof PayloadFileSchema>

export const InlinePayloadInfoSchema = v.pipe(
  v.partial(
    v.object({
      format: v.pipe(
        v.picklist([
          'IMPORT_JOB_FORMAT_UNSPECIFIED',
          'IMPORT_JOB_FORMAT_CMDB',
          'IMPORT_JOB_FORMAT_RVTOOLS_XLSX',
          'IMPORT_JOB_FORMAT_RVTOOLS_CSV',
          'IMPORT_JOB_FORMAT_EXPORTED_AWS_CSV',
          'IMPORT_JOB_FORMAT_EXPORTED_AZURE_CSV',
          'IMPORT_JOB_FORMAT_MANUAL_CSV',
        ]),
        v.description('The import job format.'),
      ),
      payload: v.pipe(v.array(PayloadFileSchema), v.description('List of payload files.')),
    }),
  ),
  v.description('A resource that represents the inline import job payload.'),
)

export type InlinePayloadInfo = v.InferOutput<typeof InlinePayloadInfoSchema>

export const ImportJobSchema = v.pipe(
  v.partial(
    v.object({
      assetSource: v.pipe(v.string(), v.description('Required. Reference to a source.')),
      completeTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the import job was completed.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the import job was created.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('User-friendly display name. Maximum length is 63 characters.'),
      ),
      executionReport: v.pipe(
        ExecutionReportSchema,
        v.description('Output only. The report with the results of running the import job.'),
        v.metadata({ readOnly: true }),
      ),
      gcsPayload: v.pipe(
        GCSPayloadInfoSchema,
        v.description('The payload is in Google Cloud Storage.'),
      ),
      inlinePayload: v.pipe(
        InlinePayloadInfoSchema,
        v.description('The payload is included in the request, mainly used for small import jobs.'),
      ),
      labels: v.pipe(v.record(v.string(), v.string()), v.description('Labels as key value pairs.')),
      name: v.pipe(
        v.string(),
        v.description('Output only. The full name of the import job.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
          'IMPORT_JOB_STATE_UNSPECIFIED',
          'IMPORT_JOB_STATE_PENDING',
          'IMPORT_JOB_STATE_RUNNING',
          'IMPORT_JOB_STATE_COMPLETED',
          'IMPORT_JOB_STATE_FAILED',
          'IMPORT_JOB_STATE_VALIDATING',
          'IMPORT_JOB_STATE_FAILED_VALIDATION',
          'IMPORT_JOB_STATE_READY',
        ]),
        v.description('Output only. The state of the import job.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the import job was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      validationReport: v.pipe(
        ValidationReportSchema,
        v.description('Output only. The report with the validation results of the import job.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A resource that represents the background job that imports asset frames.'),
)

export type ImportJob = v.InferOutput<typeof ImportJobSchema>

export const ListAssetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      assets: v.pipe(v.array(AssetSchema), v.description('A list of assets.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token identifying a page of results the server should return.'),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response message for listing assets.'),
)

export type ListAssetsResponse = v.InferOutput<typeof ListAssetsResponseSchema>

export const ListGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      groups: v.pipe(v.array(GroupSchema), v.description('The list of Group')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token identifying a page of results the server should return.'),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('A response for listing groups.'),
)

export type ListGroupsResponse = v.InferOutput<typeof ListGroupsResponseSchema>

export const ListImportDataFilesResponseSchema = v.pipe(
  v.partial(
    v.object({
      importDataFiles: v.pipe(
        v.array(ImportDataFileSchema),
        v.description('The list of import data files.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response for listing payload files of an import job.'),
)

export type ListImportDataFilesResponse = v.InferOutput<typeof ListImportDataFilesResponseSchema>

export const ListImportJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      importJobs: v.pipe(v.array(ImportJobSchema), v.description('The list of import jobs.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token identifying a page of results the server should return.'),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('A response for listing import jobs.'),
)

export type ListImportJobsResponse = v.InferOutput<typeof ListImportJobsResponseSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
        ),
      ),
      locationId: v.pipe(
        v.string(),
        v.description('The canonical id for this location. For example: `"us-east1"`.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata. For example the available capacity at the given location.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
        ),
      ),
    }),
  ),
  v.description('A resource that represents Google Cloud Platform location.'),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ListLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(
        v.array(LocationSchema),
        v.description('A list of locations that matches the specified filter in the request.'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
    }),
  ),
  v.description('The response message for Locations.ListLocations.'),
)

export type ListLocationsResponse = v.InferOutput<typeof ListLocationsResponseSchema>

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

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const RegionPreferencesSchema = v.pipe(
  v.partial(
    v.object({
      preferredRegions: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of preferred regions, ordered by the most preferred region first. Set only valid Google Cloud region names. See https://cloud.google.com/compute/docs/regions-zones for available regions.',
        ),
      ),
    }),
  ),
  v.description('The user preferences relating to target regions.'),
)

export type RegionPreferences = v.InferOutput<typeof RegionPreferencesSchema>

export const VirtualMachinePreferencesSchema = v.pipe(
  v.partial(
    v.object({
      commitmentPlan: v.pipe(
        v.picklist([
          'COMMITMENT_PLAN_UNSPECIFIED',
          'COMMITMENT_PLAN_NONE',
          'COMMITMENT_PLAN_ONE_YEAR',
          'COMMITMENT_PLAN_THREE_YEARS',
        ]),
        v.description(
          'Commitment plan to consider when calculating costs for virtual machine insights and recommendations. If you are unsure which value to set, a 3 year commitment plan is often a good value to start with.',
        ),
      ),
      computeEnginePreferences: v.pipe(
        ComputeEnginePreferencesSchema,
        v.description(
          'Compute Engine preferences concern insights and recommendations for Compute Engine target.',
        ),
      ),
      regionPreferences: v.pipe(
        RegionPreferencesSchema,
        v.description(
          'Region preferences for assets using this preference set. If you are unsure which value to set, the migration service API region is often a good value to start with.',
        ),
      ),
      sizingOptimizationStrategy: v.pipe(
        v.picklist([
          'SIZING_OPTIMIZATION_STRATEGY_UNSPECIFIED',
          'SIZING_OPTIMIZATION_STRATEGY_SAME_AS_SOURCE',
          'SIZING_OPTIMIZATION_STRATEGY_MODERATE',
          'SIZING_OPTIMIZATION_STRATEGY_AGGRESSIVE',
        ]),
        v.description(
          'Sizing optimization strategy specifies the preferred strategy used when extrapolating usage data to calculate insights and recommendations for a virtual machine. If you are unsure which value to set, a moderate sizing optimization strategy is often a good value to start with.',
        ),
      ),
    }),
  ),
  v.description(
    'VirtualMachinePreferences enables you to create sets of assumptions, for example, a geographical location and pricing track, for your migrated virtual machines. The set of preferences influence recommendations for migrating virtual machine assets.',
  ),
)

export type VirtualMachinePreferences = v.InferOutput<typeof VirtualMachinePreferencesSchema>

export const PreferenceSetSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the preference set was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description('A description of the preference set.')),
      displayName: v.pipe(
        v.string(),
        v.description('User-friendly display name. Maximum length is 63 characters.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. Name of the preference set.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the preference set was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      virtualMachinePreferences: v.pipe(
        VirtualMachinePreferencesSchema,
        v.description('A set of preferences that applies to all virtual machines in the context.'),
      ),
    }),
  ),
  v.description('The preferences that apply to all assets in a given context.'),
)

export type PreferenceSet = v.InferOutput<typeof PreferenceSetSchema>

export const ListPreferenceSetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token identifying a page of results the server should return.'),
      ),
      preferenceSets: v.pipe(
        v.array(PreferenceSetSchema),
        v.description('The list of PreferenceSets'),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response message for listing preference sets.'),
)

export type ListPreferenceSetsResponse = v.InferOutput<typeof ListPreferenceSetsResponseSchema>

export const ReportConfigGroupPreferenceSetAssignmentSchema = v.pipe(
  v.partial(
    v.object({
      group: v.pipe(v.string(), v.description('Required. Name of the group.')),
      preferenceSet: v.pipe(v.string(), v.description('Required. Name of the Preference Set.')),
    }),
  ),
  v.description('Represents a combination of a group with a preference set.'),
)

export type ReportConfigGroupPreferenceSetAssignment = v.InferOutput<
  typeof ReportConfigGroupPreferenceSetAssignmentSchema
>

export const ReportConfigSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the resource was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description('Free-text description.')),
      displayName: v.pipe(
        v.string(),
        v.description('User-friendly display name. Maximum length is 63 characters.'),
      ),
      groupPreferencesetAssignments: v.pipe(
        v.array(ReportConfigGroupPreferenceSetAssignmentSchema),
        v.description('Required. Collection of combinations of groups and preference sets.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. Name of resource.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the resource was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The groups and associated preference sets on which we can generate reports.'),
)

export type ReportConfig = v.InferOutput<typeof ReportConfigSchema>

export const ListReportConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token identifying a page of results the server should return.'),
      ),
      reportConfigs: v.pipe(
        v.array(ReportConfigSchema),
        v.description('A list of report configs.'),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response message for listing report configs.'),
)

export type ListReportConfigsResponse = v.InferOutput<typeof ListReportConfigsResponseSchema>

export const ReportSummaryChartDataDataPointSchema = v.pipe(
  v.partial(
    v.object({
      label: v.pipe(v.string(), v.description('The X-axis label for this data point.')),
      value: v.pipe(v.number(), v.description('The Y-axis value for this data point.')),
    }),
  ),
  v.description('Describes a single data point in the Chart.'),
)

export type ReportSummaryChartDataDataPoint = v.InferOutput<
  typeof ReportSummaryChartDataDataPointSchema
>

export const ReportSummaryChartDataSchema = v.pipe(
  v.partial(
    v.object({
      dataPoints: v.pipe(
        v.array(ReportSummaryChartDataDataPointSchema),
        v.description(
          'Each data point in the chart is represented as a name-value pair with the name being the x-axis label, and the value being the y-axis value.',
        ),
      ),
    }),
  ),
  v.description('Describes a collection of data points rendered as a Chart.'),
)

export type ReportSummaryChartData = v.InferOutput<typeof ReportSummaryChartDataSchema>

export const ReportSummaryHistogramChartDataBucketSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(v.string(), v.description('Count of items in the bucket.')),
      lowerBound: v.pipe(v.string(), v.description('Lower bound - inclusive.')),
      upperBound: v.pipe(v.string(), v.description('Upper bound - exclusive.')),
    }),
  ),
  v.description(
    'A histogram bucket with a lower and upper bound, and a count of items with a field value between those bounds. The lower bound is inclusive and the upper bound is exclusive. Lower bound may be -infinity and upper bound may be infinity.',
  ),
)

export type ReportSummaryHistogramChartDataBucket = v.InferOutput<
  typeof ReportSummaryHistogramChartDataBucketSchema
>

export const ReportSummaryHistogramChartDataSchema = v.pipe(
  v.partial(
    v.object({
      buckets: v.pipe(
        v.array(ReportSummaryHistogramChartDataBucketSchema),
        v.description(
          'Buckets in the histogram. There will be `n+1` buckets matching `n` lower bounds in the request. The first bucket will be from -infinity to the first bound. Subsequent buckets will be between one bound and the next. The final bucket will be from the final bound to infinity.',
        ),
      ),
    }),
  ),
  v.description(
    'A Histogram Chart shows a distribution of values into buckets, showing a count of values which fall into a bucket.',
  ),
)

export type ReportSummaryHistogramChartData = v.InferOutput<
  typeof ReportSummaryHistogramChartDataSchema
>

export const ReportSummaryUtilizationChartDataSchema = v.pipe(
  v.partial(
    v.object({
      free: v.pipe(
        v.string(),
        v.description('Aggregate value which falls into the "Free" bucket.'),
      ),
      used: v.pipe(
        v.string(),
        v.description('Aggregate value which falls into the "Used" bucket.'),
      ),
    }),
  ),
  v.description(
    'Utilization Chart is a specific type of visualization which displays a metric classified into "Used" and "Free" buckets.',
  ),
)

export type ReportSummaryUtilizationChartData = v.InferOutput<
  typeof ReportSummaryUtilizationChartDataSchema
>

export const ReportSummaryAssetAggregateStatsSchema = v.pipe(
  v.partial(
    v.object({
      assetAge: v.pipe(
        ReportSummaryChartDataSchema,
        v.description('Count of assets grouped by age.'),
      ),
      coreCountHistogram: v.pipe(
        ReportSummaryHistogramChartDataSchema,
        v.description('Histogram showing a distribution of CPU core counts.'),
      ),
      memoryBytesHistogram: v.pipe(
        ReportSummaryHistogramChartDataSchema,
        v.description('Histogram showing a distribution of memory sizes.'),
      ),
      memoryUtilization: v.pipe(
        ReportSummaryChartDataSchema,
        v.description('Total memory split into Used/Free buckets.'),
      ),
      memoryUtilizationChart: v.pipe(
        ReportSummaryUtilizationChartDataSchema,
        v.description('Total memory split into Used/Free buckets.'),
      ),
      operatingSystem: v.pipe(
        ReportSummaryChartDataSchema,
        v.description('Count of assets grouped by Operating System families.'),
      ),
      storageBytesHistogram: v.pipe(
        ReportSummaryHistogramChartDataSchema,
        v.description('Histogram showing a distribution of memory sizes.'),
      ),
      storageUtilization: v.pipe(
        ReportSummaryChartDataSchema,
        v.description('Total storage split into Used/Free buckets.'),
      ),
      storageUtilizationChart: v.pipe(
        ReportSummaryUtilizationChartDataSchema,
        v.description('Total memory split into Used/Free buckets.'),
      ),
      totalAssets: v.pipe(
        v.string(),
        v.description('Count of the number of unique assets in this collection.'),
      ),
      totalCores: v.pipe(
        v.string(),
        v.description('Sum of the CPU core count of all the assets in this collection.'),
      ),
      totalMemoryBytes: v.pipe(
        v.string(),
        v.description('Sum of the memory in bytes of all the assets in this collection.'),
      ),
      totalStorageBytes: v.pipe(
        v.string(),
        v.description('Sum of persistent storage in bytes of all the assets in this collection.'),
      ),
    }),
  ),
  v.description('Aggregate statistics for a collection of assets.'),
)

export type ReportSummaryAssetAggregateStats = v.InferOutput<
  typeof ReportSummaryAssetAggregateStatsSchema
>

export const ReportSummaryMachineSeriesAllocationSchema = v.pipe(
  v.partial(
    v.object({
      allocatedAssetCount: v.pipe(
        v.string(),
        v.description('Count of assets allocated to this machine series.'),
      ),
      machineSeries: v.pipe(
        MachineSeriesSchema,
        v.description('The Machine Series (e.g. "E2", "N2")'),
      ),
    }),
  ),
  v.description(
    'Represents a data point tracking the count of assets allocated for a specific Machine Series.',
  ),
)

export type ReportSummaryMachineSeriesAllocation = v.InferOutput<
  typeof ReportSummaryMachineSeriesAllocationSchema
>

export const ReportSummaryMachineFindingSchema = v.pipe(
  v.partial(
    v.object({
      allocatedAssetCount: v.pipe(
        v.string(),
        v.description('Count of assets which were allocated.'),
      ),
      allocatedDiskTypes: v.pipe(
        v.array(
          v.picklist([
            'PERSISTENT_DISK_TYPE_UNSPECIFIED',
            'PERSISTENT_DISK_TYPE_STANDARD',
            'PERSISTENT_DISK_TYPE_BALANCED',
            'PERSISTENT_DISK_TYPE_SSD',
          ]),
        ),
        v.description('Set of disk types allocated to assets.'),
      ),
      allocatedRegions: v.pipe(
        v.array(v.string()),
        v.description('Set of regions in which the assets were allocated.'),
      ),
      machineSeriesAllocations: v.pipe(
        v.array(ReportSummaryMachineSeriesAllocationSchema),
        v.description('Distribution of assets based on the Machine Series.'),
      ),
    }),
  ),
  v.description('A set of findings that applies to assets of type Virtual/Physical Machine.'),
)

export type ReportSummaryMachineFinding = v.InferOutput<typeof ReportSummaryMachineFindingSchema>

export const MoneySchema = v.pipe(
  v.partial(
    v.object({
      currencyCode: v.pipe(
        v.string(),
        v.description('The three-letter currency code defined in ISO 4217.'),
      ),
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
        ),
      ),
      units: v.pipe(
        v.string(),
        v.description(
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
        ),
      ),
    }),
  ),
  v.description('Represents an amount of money with its currency type.'),
)

export type Money = v.InferOutput<typeof MoneySchema>

export const ReportSummaryGroupPreferenceSetFindingSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Description for the Preference Set.')),
      displayName: v.pipe(v.string(), v.description('Display Name of the Preference Set')),
      machineFinding: v.pipe(
        ReportSummaryMachineFindingSchema,
        v.description('A set of findings that applies to all machines in the input.'),
      ),
      machinePreferences: v.pipe(
        VirtualMachinePreferencesSchema,
        v.description('A set of preferences that applies to all machines in the context.'),
      ),
      monthlyCostCompute: v.pipe(
        MoneySchema,
        v.description('Compute monthly cost for this preference set.'),
      ),
      monthlyCostNetworkEgress: v.pipe(
        MoneySchema,
        v.description('Network Egress monthly cost for this preference set.'),
      ),
      monthlyCostOsLicense: v.pipe(
        MoneySchema,
        v.description('Licensing monthly cost for this preference set.'),
      ),
      monthlyCostOther: v.pipe(
        MoneySchema,
        v.description('Miscellaneous monthly cost for this preference set.'),
      ),
      monthlyCostStorage: v.pipe(
        MoneySchema,
        v.description('Storage monthly cost for this preference set.'),
      ),
      monthlyCostTotal: v.pipe(
        MoneySchema,
        v.description('Total monthly cost for this preference set.'),
      ),
      preferredRegion: v.pipe(v.string(), v.description('Target region for this Preference Set')),
      pricingTrack: v.pipe(
        v.string(),
        v.description('Text describing the pricing track specified for this Preference Set'),
      ),
      topPriority: v.pipe(
        v.string(),
        v.description('Text describing the business priority specified for this Preference Set'),
      ),
    }),
  ),
  v.description('Summary Findings for a specific Group/PreferenceSet combination.'),
)

export type ReportSummaryGroupPreferenceSetFinding = v.InferOutput<
  typeof ReportSummaryGroupPreferenceSetFindingSchema
>

export const ReportSummaryGroupFindingSchema = v.pipe(
  v.partial(
    v.object({
      assetAggregateStats: v.pipe(
        ReportSummaryAssetAggregateStatsSchema,
        v.description('Summary statistics for all the assets in this group.'),
      ),
      description: v.pipe(v.string(), v.description('Description for the Group.')),
      displayName: v.pipe(v.string(), v.description('Display Name for the Group.')),
      overlappingAssetCount: v.pipe(
        v.string(),
        v.description(
          'Count of the number of assets in this group which are also included in another group within the same report.',
        ),
      ),
      preferenceSetFindings: v.pipe(
        v.array(ReportSummaryGroupPreferenceSetFindingSchema),
        v.description('Findings for each of the PreferenceSets for this group.'),
      ),
    }),
  ),
  v.description('Summary Findings for a specific Group.'),
)

export type ReportSummaryGroupFinding = v.InferOutput<typeof ReportSummaryGroupFindingSchema>

export const ReportSummarySchema = v.pipe(
  v.partial(
    v.object({
      allAssetsStats: v.pipe(
        ReportSummaryAssetAggregateStatsSchema,
        v.description('Aggregate statistics for all the assets across all the groups.'),
      ),
      groupFindings: v.pipe(
        v.array(ReportSummaryGroupFindingSchema),
        v.description('Findings for each Group included in this report.'),
      ),
    }),
  ),
  v.description(
    'Describes the Summary view of a Report, which contains aggregated values for all the groups and preference sets included in this Report.',
  ),
)

export type ReportSummary = v.InferOutput<typeof ReportSummarySchema>

export const ReportSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Creation timestamp.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description('Free-text description.')),
      displayName: v.pipe(
        v.string(),
        v.description('User-friendly display name. Maximum length is 63 characters.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. Name of resource.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'PENDING', 'SUCCEEDED', 'FAILED']),
        v.description('Report creation state.'),
      ),
      summary: v.pipe(
        ReportSummarySchema,
        v.description('Output only. Summary view of the Report.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'TOTAL_COST_OF_OWNERSHIP']),
        v.description('Report type.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Last update timestamp.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Report represents a point-in-time rendering of the ReportConfig results.'),
)

export type Report = v.InferOutput<typeof ReportSchema>

export const ListReportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token identifying a page of results the server should return.'),
      ),
      reports: v.pipe(v.array(ReportSchema), v.description('The list of Reports.')),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response message for listing Reports.'),
)

export type ListReportsResponse = v.InferOutput<typeof ListReportsResponseSchema>

export const SourceSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the source was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description('Free-text description.')),
      displayName: v.pipe(v.string(), v.description('User-friendly display name.')),
      isManaged: v.pipe(
        v.boolean(),
        v.description('If `true`, the source is managed by other service(s).'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The full name of the source.'),
        v.metadata({ readOnly: true }),
      ),
      pendingFrameCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Number of frames that are still being processed.'),
        v.metadata({ readOnly: true }),
      ),
      priority: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The information confidence of the source. The higher the value, the higher the confidence.',
        ),
      ),
      type: v.pipe(
        v.picklist([
          'SOURCE_TYPE_UNKNOWN',
          'SOURCE_TYPE_UPLOAD',
          'SOURCE_TYPE_GUEST_OS_SCAN',
          'SOURCE_TYPE_INVENTORY_SCAN',
          'SOURCE_TYPE_CUSTOM',
        ]),
        v.description('Data source type.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the source was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Source represents an object from which asset information is streamed to Migration Center.',
  ),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const ListSourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token identifying a page of results the server should return.'),
      ),
      sources: v.pipe(v.array(SourceSchema), v.description('The list of sources.')),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response message for listing sources.'),
)

export type ListSourcesResponse = v.InferOutput<typeof ListSourcesResponseSchema>

export const OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(
        v.string(),
        v.description('Output only. API version used to start the operation.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time the operation was created.'),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. The time the operation finished running.'),
        v.metadata({ readOnly: true }),
      ),
      requestedCancellation: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      statusMessage: v.pipe(
        v.string(),
        v.description('Output only. Human-readable status of the operation, if any.'),
        v.metadata({ readOnly: true }),
      ),
      target: v.pipe(
        v.string(),
        v.description('Output only. Server-defined resource path for the target of the operation.'),
        v.metadata({ readOnly: true }),
      ),
      verb: v.pipe(
        v.string(),
        v.description('Output only. Name of the verb executed by the operation.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents the metadata of the long-running operation.'),
)

export type OperationMetadata = v.InferOutput<typeof OperationMetadataSchema>

export const RemoveAssetsFromGroupRequestSchema = v.pipe(
  v.partial(
    v.object({
      allowMissing: v.pipe(
        v.boolean(),
        v.description(
          'Optional. When this value is set to `false` and one of the given assets is not an existing member of the group, the operation fails with a `Not Found` error. When set to `true` this situation is silently ignored by the server. Default value is `false`.',
        ),
      ),
      assets: v.pipe(
        AssetListSchema,
        v.description(
          'Required. List of assets to be removed. The maximum number of assets that can be removed in a single request is 1000.',
        ),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
        ),
      ),
    }),
  ),
  v.description('A request to remove assets from a group.'),
)

export type RemoveAssetsFromGroupRequest = v.InferOutput<typeof RemoveAssetsFromGroupRequestSchema>

export const ReportAssetFramesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A response to a call to `ReportAssetFrame`.'),
)

export type ReportAssetFramesResponse = v.InferOutput<typeof ReportAssetFramesResponseSchema>

export const RunImportJobRequestSchema = v.pipe(
  v.partial(
    v.object({
      requestId: v.pipe(
        v.string(),
        v.description(
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
        ),
      ),
    }),
  ),
  v.description('A request to run an import job.'),
)

export type RunImportJobRequest = v.InferOutput<typeof RunImportJobRequestSchema>

export const SettingsSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Output only. The name of the resource.'),
        v.metadata({ readOnly: true }),
      ),
      preferenceSet: v.pipe(
        v.string(),
        v.description('The preference set used by default for a project.'),
      ),
    }),
  ),
  v.description('Describes the Migration Center settings related to the project.'),
)

export type Settings = v.InferOutput<typeof SettingsSchema>

export const ValidateImportJobRequestSchema = v.pipe(
  v.partial(
    v.object({
      requestId: v.pipe(
        v.string(),
        v.description(
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
        ),
      ),
    }),
  ),
  v.description('A request to validate an import job.'),
)

export type ValidateImportJobRequest = v.InferOutput<typeof ValidateImportJobRequestSchema>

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

export const postV1alpha1GroupAddAssetsHandler = defineHandler({
  param: v.object({ group: v.string() }),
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
  json: AddAssetsToGroupRequestSchema,
  response: OperationSchema,
})

export const postV1alpha1GroupRemoveAssetsHandler = defineHandler({
  param: v.object({ group: v.string() }),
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
  json: RemoveAssetsFromGroupRequestSchema,
  response: OperationSchema,
})

export const getV1alpha1NameHandler = defineHandler({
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
      view: v.picklist([
        'REPORT_VIEW_UNSPECIFIED',
        'REPORT_VIEW_BASIC',
        'REPORT_VIEW_FULL',
        'REPORT_VIEW_STANDARD',
      ]),
    }),
  ),
  response: SourceSchema,
})

export const deleteV1alpha1NameHandler = defineHandler({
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
      requestId: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const patchV1alpha1NameHandler = defineHandler({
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
      requestId: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: SourceSchema,
  response: OperationSchema,
})

export const getV1alpha1NameLocationsHandler = defineHandler({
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
  response: ListLocationsResponseSchema,
})

export const getV1alpha1NameOperationsHandler = defineHandler({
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
  response: ListOperationsResponseSchema,
})

export const postV1alpha1NameCancelHandler = defineHandler({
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
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const postV1alpha1NameRunHandler = defineHandler({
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
  json: RunImportJobRequestSchema,
  response: OperationSchema,
})

export const postV1alpha1NameValidateHandler = defineHandler({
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
  json: ValidateImportJobRequestSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentAssetsHandler = defineHandler({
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
      orderBy: v.string(),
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
        'ASSET_VIEW_UNSPECIFIED',
        'ASSET_VIEW_BASIC',
        'ASSET_VIEW_FULL',
        'ASSET_VIEW_STANDARD',
      ]),
    }),
  ),
  response: ListAssetsResponseSchema,
})

export const postV1alpha1ParentAssetsAggregateValuesHandler = defineHandler({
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
  json: AggregateAssetsValuesRequestSchema,
  response: AggregateAssetsValuesResponseSchema,
})

export const postV1alpha1ParentAssetsBatchDeleteHandler = defineHandler({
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
  json: BatchDeleteAssetsRequestSchema,
  response: EmptySchema,
})

export const postV1alpha1ParentAssetsBatchUpdateHandler = defineHandler({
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
  json: BatchUpdateAssetsRequestSchema,
  response: BatchUpdateAssetsResponseSchema,
})

export const postV1alpha1ParentAssetsReportAssetFramesHandler = defineHandler({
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
      source: v.string(),
    }),
  ),
  json: FramesSchema,
  response: ReportAssetFramesResponseSchema,
})

export const getV1alpha1ParentGroupsHandler = defineHandler({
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
      orderBy: v.string(),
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
  response: ListGroupsResponseSchema,
})

export const postV1alpha1ParentGroupsHandler = defineHandler({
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
      groupId: v.string(),
      requestId: v.string(),
    }),
  ),
  json: GroupSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentImportDataFilesHandler = defineHandler({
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
      orderBy: v.string(),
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
  response: ListImportDataFilesResponseSchema,
})

export const postV1alpha1ParentImportDataFilesHandler = defineHandler({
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
      importDataFileId: v.string(),
      requestId: v.string(),
    }),
  ),
  json: ImportDataFileSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentImportJobsHandler = defineHandler({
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
      orderBy: v.string(),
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
        'IMPORT_JOB_VIEW_UNSPECIFIED',
        'IMPORT_JOB_VIEW_BASIC',
        'IMPORT_JOB_VIEW_FULL',
      ]),
    }),
  ),
  response: ListImportJobsResponseSchema,
})

export const postV1alpha1ParentImportJobsHandler = defineHandler({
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
      importJobId: v.string(),
      requestId: v.string(),
    }),
  ),
  json: ImportJobSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentPreferenceSetsHandler = defineHandler({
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
      orderBy: v.string(),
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
  response: ListPreferenceSetsResponseSchema,
})

export const postV1alpha1ParentPreferenceSetsHandler = defineHandler({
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
      preferenceSetId: v.string(),
      requestId: v.string(),
    }),
  ),
  json: PreferenceSetSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentReportConfigsHandler = defineHandler({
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
      orderBy: v.string(),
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
  response: ListReportConfigsResponseSchema,
})

export const postV1alpha1ParentReportConfigsHandler = defineHandler({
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
      reportConfigId: v.string(),
      requestId: v.string(),
    }),
  ),
  json: ReportConfigSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentReportsHandler = defineHandler({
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
      orderBy: v.string(),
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
        'REPORT_VIEW_UNSPECIFIED',
        'REPORT_VIEW_BASIC',
        'REPORT_VIEW_FULL',
        'REPORT_VIEW_STANDARD',
      ]),
    }),
  ),
  response: ListReportsResponseSchema,
})

export const postV1alpha1ParentReportsHandler = defineHandler({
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
      reportId: v.string(),
      requestId: v.string(),
    }),
  ),
  json: ReportSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentSourcesHandler = defineHandler({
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
      orderBy: v.string(),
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
  response: ListSourcesResponseSchema,
})

export const postV1alpha1ParentSourcesHandler = defineHandler({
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
      requestId: v.string(),
      sourceId: v.string(),
    }),
  ),
  json: SourceSchema,
  response: OperationSchema,
})
