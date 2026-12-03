import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AssetListSchema = Schema.Struct({
  assetIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Required. A list of asset IDs' }),
  ),
}).annotate({ description: 'Lists the asset IDs of all assets.' })

export type AssetList = Schema.Schema.Type<typeof AssetListSchema>

export const AddAssetsToGroupRequestSchema = Schema.Struct({
  allowExisting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. When this value is set to `false` and one of the given assets is already an existing member of the group, the operation fails with an `Already Exists` error. When set to `true` this situation is silently ignored by the server. Default value is `false`.',
    }),
  ),
  assets: Schema.optionalKey(
    AssetListSchema.annotate({
      description:
        'Required. List of assets to be added. The maximum number of assets that can be added in a single request is 1000.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
    }),
  ),
}).annotate({ description: 'A request to add assets to a group.' })

export type AddAssetsToGroupRequest = Schema.Schema.Type<typeof AddAssetsToGroupRequestSchema>

export const AggregationCountSchema = Schema.Struct({}).annotate({ description: 'Object count.' })

export type AggregationCount = Schema.Schema.Type<typeof AggregationCountSchema>

export const AggregationFrequencySchema = Schema.Struct({}).annotate({
  description: 'Frequency distribution of all field values.',
})

export type AggregationFrequency = Schema.Schema.Type<typeof AggregationFrequencySchema>

export const AggregationHistogramSchema = Schema.Struct({
  lowerBounds: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description:
        'Lower bounds of buckets. The response will contain `n+1` buckets for `n` bounds. The first bucket will count all assets for which the field value is smaller than the first bound. Subsequent buckets will count assets for which the field value is greater or equal to a lower bound and smaller than the next one. The last bucket will count assets for which the field value is greater or equal to the final lower bound. You can define up to 20 lower bounds.',
    }),
  ),
}).annotate({ description: 'Histogram of bucketed assets counts by field value.' })

export type AggregationHistogram = Schema.Schema.Type<typeof AggregationHistogramSchema>

export const AggregationSumSchema = Schema.Struct({}).annotate({
  description: 'Sum of field values.',
})

export type AggregationSum = Schema.Schema.Type<typeof AggregationSumSchema>

export const AggregationSchema = Schema.Struct({
  count: Schema.optionalKey(
    AggregationCountSchema.annotate({ description: 'Count the number of matching objects.' }),
  ),
  field: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the field on which to aggregate.' }),
  ),
  frequency: Schema.optionalKey(
    AggregationFrequencySchema.annotate({
      description: 'Creates a frequency distribution of all field values.',
    }),
  ),
  histogram: Schema.optionalKey(
    AggregationHistogramSchema.annotate({
      description: 'Creates a bucketed histogram of field values.',
    }),
  ),
  sum: Schema.optionalKey(
    AggregationSumSchema.annotate({ description: 'Sum over a numeric field.' }),
  ),
}).annotate({
  description:
    'Message describing an aggregation. The message includes the aggregation type, parameters, and the field on which to perform the aggregation.',
})

export type Aggregation = Schema.Schema.Type<typeof AggregationSchema>

export const AggregateAssetsValuesRequestSchema = Schema.Struct({
  aggregations: Schema.optionalKey(
    Schema.Array(AggregationSchema).annotate({
      description: 'Array of aggregations to perform. Up to 25 aggregations can be defined.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The aggregation will be performed on assets that match the provided filter.',
    }),
  ),
}).annotate({ description: 'A request to aggregate one or more values.' })

export type AggregateAssetsValuesRequest = Schema.Schema.Type<
  typeof AggregateAssetsValuesRequestSchema
>

export const AggregationResultCountSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String),
}).annotate({ description: 'The result of a count aggregation.' })

export type AggregationResultCount = Schema.Schema.Type<typeof AggregationResultCountSchema>

export const AggregationResultFrequencySchema = Schema.Struct({
  values: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
}).annotate({ description: 'The result of a frequency distribution aggregation.' })

export type AggregationResultFrequency = Schema.Schema.Type<typeof AggregationResultFrequencySchema>

export const AggregationResultHistogramBucketSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.String.annotate({ description: 'Count of items in the bucket.' }),
  ),
  lowerBound: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Lower bound - inclusive.' }),
  ),
  upperBound: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Upper bound - exclusive.' }),
  ),
}).annotate({
  description:
    'A histogram bucket with a lower and upper bound, and a count of items with a field value between those bounds. The lower bound is inclusive and the upper bound is exclusive. Lower bound may be -infinity and upper bound may be infinity.',
})

export type AggregationResultHistogramBucket = Schema.Schema.Type<
  typeof AggregationResultHistogramBucketSchema
>

export const AggregationResultHistogramSchema = Schema.Struct({
  buckets: Schema.optionalKey(
    Schema.Array(AggregationResultHistogramBucketSchema).annotate({
      description:
        'Buckets in the histogram. There will be `n+1` buckets matching `n` lower bounds in the request. The first bucket will be from -infinity to the first bound. Subsequent buckets will be between one bound and the next. The final bucket will be from the final bound to infinity.',
    }),
  ),
}).annotate({ description: 'The result of a bucketed histogram aggregation.' })

export type AggregationResultHistogram = Schema.Schema.Type<typeof AggregationResultHistogramSchema>

export const AggregationResultSumSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.Number),
}).annotate({ description: 'The result of a sum aggregation.' })

export type AggregationResultSum = Schema.Schema.Type<typeof AggregationResultSumSchema>

export const AggregationResultSchema = Schema.Struct({
  count: Schema.optionalKey(AggregationResultCountSchema),
  field: Schema.optionalKey(Schema.String),
  frequency: Schema.optionalKey(AggregationResultFrequencySchema),
  histogram: Schema.optionalKey(AggregationResultHistogramSchema),
  sum: Schema.optionalKey(AggregationResultSumSchema),
}).annotate({ description: 'Message describing a result of an aggregation.' })

export type AggregationResult = Schema.Schema.Type<typeof AggregationResultSchema>

export const AggregateAssetsValuesResponseSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(AggregationResultSchema).annotate({ description: 'The aggregation results.' }),
  ),
}).annotate({ description: 'A response to a request to aggregated assets values.' })

export type AggregateAssetsValuesResponse = Schema.Schema.Type<
  typeof AggregateAssetsValuesResponseSchema
>

export const ComputeEngineShapeDescriptorSchema = Schema.Struct({
  logicalCoreCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Number of logical cores.' }),
  ),
  machineType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Compute Engine machine type.' }),
  ),
  memoryMb: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Memory in mebibytes.' }),
  ),
  physicalCoreCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Number of physical cores.' }),
  ),
  series: Schema.optionalKey(
    Schema.String.annotate({ description: 'Compute Engine machine series.' }),
  ),
}).annotate({ description: 'Compute Engine target shape descriptor.' })

export type ComputeEngineShapeDescriptor = Schema.Schema.Type<
  typeof ComputeEngineShapeDescriptorSchema
>

export const ComputeEngineMigrationTargetSchema = Schema.Struct({
  shape: Schema.optionalKey(
    ComputeEngineShapeDescriptorSchema.annotate({
      description: 'Description of the suggested shape for the migration target.',
    }),
  ),
}).annotate({ description: 'Compute engine migration target.' })

export type ComputeEngineMigrationTarget = Schema.Schema.Type<
  typeof ComputeEngineMigrationTargetSchema
>

export const FitDescriptorSchema = Schema.Struct({
  fitLevel: Schema.optionalKey(
    Schema.Literals(['FIT_LEVEL_UNSPECIFIED', 'FIT', 'NO_FIT', 'REQUIRES_EFFORT']).annotate({
      description: 'Fit level.',
    }),
  ),
}).annotate({
  description: 'Describes the fit level of an asset for migration to a specific target.',
})

export type FitDescriptor = Schema.Schema.Type<typeof FitDescriptorSchema>

export const GoogleKubernetesEngineMigrationTargetSchema = Schema.Struct({}).annotate({
  description: 'GKE migration target.',
})

export type GoogleKubernetesEngineMigrationTarget = Schema.Schema.Type<
  typeof GoogleKubernetesEngineMigrationTargetSchema
>

export const VmwareEngineMigrationTargetSchema = Schema.Struct({}).annotate({
  description: 'VMWare engine migration target.',
})

export type VmwareEngineMigrationTarget = Schema.Schema.Type<
  typeof VmwareEngineMigrationTargetSchema
>

export const MigrationInsightSchema = Schema.Struct({
  computeEngineTarget: Schema.optionalKey(
    ComputeEngineMigrationTargetSchema.annotate({
      description: 'Output only. A Google Compute Engine target.',
      readOnly: true,
    }),
  ),
  fit: Schema.optionalKey(
    FitDescriptorSchema.annotate({
      description:
        'Output only. Description of how well the asset this insight is associated with fits the proposed migration.',
      readOnly: true,
    }),
  ),
  gkeTarget: Schema.optionalKey(
    GoogleKubernetesEngineMigrationTargetSchema.annotate({
      description: 'Output only. A Google Kubernetes Engine target.',
      readOnly: true,
    }),
  ),
  vmwareEngineTarget: Schema.optionalKey(
    VmwareEngineMigrationTargetSchema.annotate({
      description: 'Output only. A VMWare Engine target.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'An insight about potential migrations for an asset.' })

export type MigrationInsight = Schema.Schema.Type<typeof MigrationInsightSchema>

export const InsightSchema = Schema.Struct({
  migrationInsight: Schema.optionalKey(
    MigrationInsightSchema.annotate({
      description: 'Output only. An insight about potential migrations for an asset.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'An insight about an asset.' })

export type Insight = Schema.Schema.Type<typeof InsightSchema>

export const InsightListSchema = Schema.Struct({
  insights: Schema.optionalKey(
    Schema.Array(InsightSchema).annotate({
      description: 'Output only. Insights of the list.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Update timestamp.', readOnly: true }),
  ),
}).annotate({ description: 'Message containing insights list.' })

export type InsightList = Schema.Schema.Type<typeof InsightListSchema>

export const DailyResourceUsageAggregationStatsSchema = Schema.Struct({
  average: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Average usage value.' }),
  ),
  median: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Median usage value.' }),
  ),
  ninteyFifthPercentile: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: '95th percentile usage value.' }),
  ),
  peak: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Peak usage value.' }),
  ),
}).annotate({ description: 'Statistical aggregation of samples for a single resource usage.' })

export type DailyResourceUsageAggregationStats = Schema.Schema.Type<
  typeof DailyResourceUsageAggregationStatsSchema
>

export const DailyResourceUsageAggregationCPUSchema = Schema.Struct({
  utilizationPercentage: Schema.optionalKey(
    DailyResourceUsageAggregationStatsSchema.annotate({
      description: 'CPU utilization percentage.',
    }),
  ),
}).annotate({ description: 'Statistical aggregation of CPU usage.' })

export type DailyResourceUsageAggregationCPU = Schema.Schema.Type<
  typeof DailyResourceUsageAggregationCPUSchema
>

export const DateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type Date = Schema.Schema.Type<typeof DateSchema>

export const DailyResourceUsageAggregationDiskSchema = Schema.Struct({
  iops: Schema.optionalKey(
    DailyResourceUsageAggregationStatsSchema.annotate({
      description: 'Disk I/O operations per second.',
    }),
  ),
}).annotate({ description: 'Statistical aggregation of disk usage.' })

export type DailyResourceUsageAggregationDisk = Schema.Schema.Type<
  typeof DailyResourceUsageAggregationDiskSchema
>

export const DailyResourceUsageAggregationMemorySchema = Schema.Struct({
  utilizationPercentage: Schema.optionalKey(
    DailyResourceUsageAggregationStatsSchema.annotate({
      description: 'Memory utilization percentage.',
    }),
  ),
}).annotate({ description: 'Statistical aggregation of memory usage.' })

export type DailyResourceUsageAggregationMemory = Schema.Schema.Type<
  typeof DailyResourceUsageAggregationMemorySchema
>

export const DailyResourceUsageAggregationNetworkSchema = Schema.Struct({
  egressBps: Schema.optionalKey(
    DailyResourceUsageAggregationStatsSchema.annotate({ description: 'Network egress in B/s.' }),
  ),
  ingressBps: Schema.optionalKey(
    DailyResourceUsageAggregationStatsSchema.annotate({ description: 'Network ingress in B/s.' }),
  ),
}).annotate({ description: 'Statistical aggregation of network usage.' })

export type DailyResourceUsageAggregationNetwork = Schema.Schema.Type<
  typeof DailyResourceUsageAggregationNetworkSchema
>

export const DailyResourceUsageAggregationSchema = Schema.Struct({
  cpu: Schema.optionalKey(
    DailyResourceUsageAggregationCPUSchema.annotate({ description: 'CPU usage.' }),
  ),
  date: Schema.optionalKey(
    DateSchema.annotate({ description: 'Aggregation date. Day boundaries are at midnight UTC.' }),
  ),
  disk: Schema.optionalKey(
    DailyResourceUsageAggregationDiskSchema.annotate({ description: 'Disk usage.' }),
  ),
  memory: Schema.optionalKey(
    DailyResourceUsageAggregationMemorySchema.annotate({ description: 'Memory usage.' }),
  ),
  network: Schema.optionalKey(
    DailyResourceUsageAggregationNetworkSchema.annotate({ description: 'Network usage.' }),
  ),
}).annotate({ description: 'Usage data aggregation for a single day.' })

export type DailyResourceUsageAggregation = Schema.Schema.Type<
  typeof DailyResourceUsageAggregationSchema
>

export const AssetPerformanceDataSchema = Schema.Struct({
  dailyResourceUsageAggregations: Schema.optionalKey(
    Schema.Array(DailyResourceUsageAggregationSchema).annotate({
      description:
        'Daily resource usage aggregations. Contains all of the data available for an asset, up to the last 420 days.',
    }),
  ),
}).annotate({ description: 'Performance data for an asset.' })

export type AssetPerformanceData = Schema.Schema.Type<typeof AssetPerformanceDataSchema>

export const FstabEntrySchema = Schema.Struct({
  file: Schema.optionalKey(
    Schema.String.annotate({ description: 'The mount point for the filesystem.' }),
  ),
  freq: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Used by dump to determine which filesystems need to be dumped.',
    }),
  ),
  mntops: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mount options associated with the filesystem.' }),
  ),
  passno: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Used by the fsck(8) program to determine the order in which filesystem checks are done at reboot time.',
    }),
  ),
  spec: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The block special device or remote filesystem to be mounted.',
    }),
  ),
  vfstype: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the filesystem.' }),
  ),
}).annotate({ description: 'Single fstab entry.' })

export type FstabEntry = Schema.Schema.Type<typeof FstabEntrySchema>

export const FstabEntryListSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(FstabEntrySchema).annotate({ description: 'Fstab entries.' }),
  ),
}).annotate({ description: 'Fstab content.' })

export type FstabEntryList = Schema.Schema.Type<typeof FstabEntryListSchema>

export const HostsEntrySchema = Schema.Struct({
  hostNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of host names / aliases.' }),
  ),
  ip: Schema.optionalKey(Schema.String.annotate({ description: 'IP (raw, IPv4/6 agnostic).' })),
}).annotate({ description: 'Single /etc/hosts entry.' })

export type HostsEntry = Schema.Schema.Type<typeof HostsEntrySchema>

export const HostsEntryListSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(HostsEntrySchema).annotate({ description: 'Hosts entries.' }),
  ),
}).annotate({ description: 'Hosts content.' })

export type HostsEntryList = Schema.Schema.Type<typeof HostsEntryListSchema>

export const NfsExportSchema = Schema.Struct({
  exportDirectory: Schema.optionalKey(
    Schema.String.annotate({ description: 'The directory being exported.' }),
  ),
  hosts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The hosts or networks to which the export is being shared.',
    }),
  ),
}).annotate({ description: 'NFS export.' })

export type NfsExport = Schema.Schema.Type<typeof NfsExportSchema>

export const NfsExportListSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(NfsExportSchema).annotate({ description: 'NFS export entries.' }),
  ),
}).annotate({ description: 'NFS exports.' })

export type NfsExportList = Schema.Schema.Type<typeof NfsExportListSchema>

export const SelinuxSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is SELinux enabled.' })),
  mode: Schema.optionalKey(
    Schema.String.annotate({ description: 'SELinux mode enforcing / permissive.' }),
  ),
}).annotate({ description: 'SELinux details.' })

export type Selinux = Schema.Schema.Type<typeof SelinuxSchema>

export const GuestConfigDetailsSchema = Schema.Struct({
  fstab: Schema.optionalKey(
    FstabEntryListSchema.annotate({ description: 'Mount list (Linux fstab).' }),
  ),
  hosts: Schema.optionalKey(
    HostsEntryListSchema.annotate({ description: 'Hosts file (/etc/hosts).' }),
  ),
  issue: Schema.optionalKey(
    Schema.String.annotate({ description: 'OS issue (typically /etc/issue in Linux).' }),
  ),
  nfsExports: Schema.optionalKey(NfsExportListSchema.annotate({ description: 'NFS exports.' })),
  selinux: Schema.optionalKey(SelinuxSchema.annotate({ description: 'SELinux details.' })),
}).annotate({ description: 'Guest OS config information.' })

export type GuestConfigDetails = Schema.Schema.Type<typeof GuestConfigDetailsSchema>

export const GuestInstalledApplicationSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Installed application name.' })),
  path: Schema.optionalKey(Schema.String.annotate({ description: 'Source path.' })),
  time: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date application was installed.' }),
  ),
  vendor: Schema.optionalKey(
    Schema.String.annotate({ description: 'Installed application vendor.' }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Installed application version.' }),
  ),
}).annotate({ description: 'Guest installed application information.' })

export type GuestInstalledApplication = Schema.Schema.Type<typeof GuestInstalledApplicationSchema>

export const GuestInstalledApplicationListSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(GuestInstalledApplicationSchema).annotate({ description: 'Application entries.' }),
  ),
}).annotate({ description: 'Guest installed application list.' })

export type GuestInstalledApplicationList = Schema.Schema.Type<
  typeof GuestInstalledApplicationListSchema
>

export const NetworkConnectionSchema = Schema.Struct({
  localIpAddress: Schema.optionalKey(Schema.String.annotate({ description: 'Local IP address.' })),
  localPort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Local port.' }),
  ),
  pid: Schema.optionalKey(Schema.String.annotate({ description: 'Process ID.' })),
  processName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Process or service name.' }),
  ),
  protocol: Schema.optionalKey(
    Schema.String.annotate({ description: 'Connection protocol (e.g. TCP/UDP).' }),
  ),
  remoteIpAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'Remote IP address.' }),
  ),
  remotePort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Remote port.' }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'Connection state (e.g. CONNECTED).' }),
  ),
})

export type NetworkConnection = Schema.Schema.Type<typeof NetworkConnectionSchema>

export const NetworkConnectionListSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(NetworkConnectionSchema).annotate({ description: 'Network connection entries.' }),
  ),
}).annotate({ description: 'Network connection list.' })

export type NetworkConnectionList = Schema.Schema.Type<typeof NetworkConnectionListSchema>

export const TimeZoneSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IANA Time Zone Database time zone, e.g. "America/New_York".',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".',
    }),
  ),
}).annotate({
  description:
    'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
})

export type TimeZone = Schema.Schema.Type<typeof TimeZoneSchema>

export const DateTimeSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
    }),
  ),
  hours: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
    }),
  ),
  minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.',
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
    }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
    }),
  ),
  seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
    }),
  ),
  timeZone: Schema.optionalKey(TimeZoneSchema.annotate({ description: 'Time zone.' })),
  utcOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
    }),
  ),
}).annotate({
  description:
    "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
})

export type DateTime = Schema.Schema.Type<typeof DateTimeSchema>

export const RuntimeNetworkInfoSchema = Schema.Struct({
  connections: Schema.optionalKey(
    NetworkConnectionListSchema.annotate({ description: 'Network connections.' }),
  ),
  netstat: Schema.optionalKey(
    Schema.String.annotate({ description: 'Netstat (raw, OS-agnostic).' }),
  ),
  netstatTime: Schema.optionalKey(
    DateTimeSchema.annotate({ description: 'Netstat time collected.' }),
  ),
}).annotate({ description: 'Runtime networking information.' })

export type RuntimeNetworkInfo = Schema.Schema.Type<typeof RuntimeNetworkInfoSchema>

export const OpenFileDetailsSchema = Schema.Struct({
  command: Schema.optionalKey(Schema.String.annotate({ description: 'Opened file command.' })),
  filePath: Schema.optionalKey(Schema.String.annotate({ description: 'Opened file file path.' })),
  fileType: Schema.optionalKey(Schema.String.annotate({ description: 'Opened file file type.' })),
  user: Schema.optionalKey(Schema.String.annotate({ description: 'Opened file user.' })),
}).annotate({ description: 'Open file Information.' })

export type OpenFileDetails = Schema.Schema.Type<typeof OpenFileDetailsSchema>

export const OpenFileListSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(OpenFileDetailsSchema).annotate({ description: 'Open file details entries.' }),
  ),
}).annotate({ description: 'Open file list.' })

export type OpenFileList = Schema.Schema.Type<typeof OpenFileListSchema>

export const RunningProcessSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Process extended attributes.',
    }),
  ),
  cmdline: Schema.optionalKey(
    Schema.String.annotate({ description: 'Process full command line.' }),
  ),
  exePath: Schema.optionalKey(Schema.String.annotate({ description: 'Process binary path.' })),
  pid: Schema.optionalKey(Schema.String.annotate({ description: 'Process ID.' })),
  user: Schema.optionalKey(Schema.String.annotate({ description: 'User running the process.' })),
}).annotate({ description: 'Guest OS running process details.' })

export type RunningProcess = Schema.Schema.Type<typeof RunningProcessSchema>

export const RunningProcessListSchema = Schema.Struct({
  processes: Schema.optionalKey(
    Schema.Array(RunningProcessSchema).annotate({ description: 'Running process entries.' }),
  ),
}).annotate({ description: 'List of running guest OS processes.' })

export type RunningProcessList = Schema.Schema.Type<typeof RunningProcessListSchema>

export const RunningServiceSchema = Schema.Struct({
  cmdline: Schema.optionalKey(Schema.String.annotate({ description: 'Service command line.' })),
  exePath: Schema.optionalKey(Schema.String.annotate({ description: 'Service binary path.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Service name.' })),
  pid: Schema.optionalKey(Schema.String.annotate({ description: 'Service pid.' })),
  startMode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Service start mode (raw, OS-agnostic).' }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'Service state (raw, OS-agnostic).' }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ description: 'Service status.' })),
}).annotate({ description: 'Guest OS running service details.' })

export type RunningService = Schema.Schema.Type<typeof RunningServiceSchema>

export const RunningServiceListSchema = Schema.Struct({
  services: Schema.optionalKey(
    Schema.Array(RunningServiceSchema).annotate({ description: 'Running service entries.' }),
  ),
}).annotate({ description: 'List of running guest OS services.' })

export type RunningServiceList = Schema.Schema.Type<typeof RunningServiceListSchema>

export const GuestRuntimeDetailsSchema = Schema.Struct({
  domain: Schema.optionalKey(
    Schema.String.annotate({ description: 'Domain, e.g. c.stratozone-development.internal.' }),
  ),
  installedApps: Schema.optionalKey(
    GuestInstalledApplicationListSchema.annotate({
      description: 'Installed applications information.',
    }),
  ),
  lastUptime: Schema.optionalKey(
    DateSchema.annotate({ description: 'Date since last booted (last uptime date).' }),
  ),
  machineName: Schema.optionalKey(Schema.String.annotate({ description: 'Machine name.' })),
  networkInfo: Schema.optionalKey(
    RuntimeNetworkInfoSchema.annotate({
      description: 'Runtime network information (connections, ports).',
    }),
  ),
  openFileList: Schema.optionalKey(
    OpenFileListSchema.annotate({ description: 'Open files information.' }),
  ),
  processes: Schema.optionalKey(
    RunningProcessListSchema.annotate({ description: 'Running processes.' }),
  ),
  services: Schema.optionalKey(
    RunningServiceListSchema.annotate({ description: 'Running background services.' }),
  ),
}).annotate({ description: 'Guest OS runtime information.' })

export type GuestRuntimeDetails = Schema.Schema.Type<typeof GuestRuntimeDetailsSchema>

export const GuestOsDetailsSchema = Schema.Struct({
  config: Schema.optionalKey(
    GuestConfigDetailsSchema.annotate({ description: 'OS and app configuration.' }),
  ),
  runtime: Schema.optionalKey(
    GuestRuntimeDetailsSchema.annotate({ description: 'Runtime information.' }),
  ),
}).annotate({ description: 'Information from Guest-level collections.' })

export type GuestOsDetails = Schema.Schema.Type<typeof GuestOsDetailsSchema>

export const AwsEc2PlatformDetailsSchema = Schema.Struct({
  location: Schema.optionalKey(
    Schema.String.annotate({ description: 'The location of the machine in the AWS format.' }),
  ),
  machineTypeLabel: Schema.optionalKey(
    Schema.String.annotate({ description: "AWS platform's machine type label." }),
  ),
}).annotate({ description: 'AWS EC2 specific details.' })

export type AwsEc2PlatformDetails = Schema.Schema.Type<typeof AwsEc2PlatformDetailsSchema>

export const AzureVmPlatformDetailsSchema = Schema.Struct({
  location: Schema.optionalKey(
    Schema.String.annotate({ description: 'The location of the machine in the Azure format.' }),
  ),
  machineTypeLabel: Schema.optionalKey(
    Schema.String.annotate({ description: "Azure platform's machine type label." }),
  ),
  provisioningState: Schema.optionalKey(
    Schema.String.annotate({ description: "Azure platform's provisioning state." }),
  ),
}).annotate({ description: 'Azure VM specific details.' })

export type AzureVmPlatformDetails = Schema.Schema.Type<typeof AzureVmPlatformDetailsSchema>

export const GenericPlatformDetailsSchema = Schema.Struct({
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Free text representation of the machine location. The format of this field should not be relied on. Different VMs in the same location may have different string values for this field.',
    }),
  ),
}).annotate({ description: 'Generic platform details.' })

export type GenericPlatformDetails = Schema.Schema.Type<typeof GenericPlatformDetailsSchema>

export const PhysicalPlatformDetailsSchema = Schema.Struct({
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Free text representation of the machine location. The format of this field should not be relied on. Different machines in the same location may have different string values for this field.',
    }),
  ),
}).annotate({ description: 'Platform specific details for Physical Machines.' })

export type PhysicalPlatformDetails = Schema.Schema.Type<typeof PhysicalPlatformDetailsSchema>

export const VmwarePlatformDetailsSchema = Schema.Struct({
  esxVersion: Schema.optionalKey(Schema.String.annotate({ description: 'ESX version.' })),
  osid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'VMware os enum - https://vdc-repo.vmware.com/vmwb-repository/dcr-public/da47f910-60ac-438b-8b9b-6122f4d14524/16b7274a-bf8b-4b4c-a05e-746f2aa93c8c/doc/vim.vm.GuestOsDescriptor.GuestOsIdentifier.html.',
    }),
  ),
  vcenterVersion: Schema.optionalKey(Schema.String.annotate({ description: 'vCenter version.' })),
}).annotate({ description: 'VMware specific details.' })

export type VmwarePlatformDetails = Schema.Schema.Type<typeof VmwarePlatformDetailsSchema>

export const PlatformDetailsSchema = Schema.Struct({
  awsEc2Details: Schema.optionalKey(
    AwsEc2PlatformDetailsSchema.annotate({ description: 'AWS EC2 specific details.' }),
  ),
  azureVmDetails: Schema.optionalKey(
    AzureVmPlatformDetailsSchema.annotate({ description: 'Azure VM specific details.' }),
  ),
  genericDetails: Schema.optionalKey(
    GenericPlatformDetailsSchema.annotate({ description: 'Generic platform details.' }),
  ),
  physicalDetails: Schema.optionalKey(
    PhysicalPlatformDetailsSchema.annotate({ description: 'Physical machines platform details.' }),
  ),
  vmwareDetails: Schema.optionalKey(
    VmwarePlatformDetailsSchema.annotate({ description: 'VMware specific details.' }),
  ),
}).annotate({ description: 'Information about the platform.' })

export type PlatformDetails = Schema.Schema.Type<typeof PlatformDetailsSchema>

export const BiosDetailsSchema = Schema.Struct({
  biosManufacturer: Schema.optionalKey(
    Schema.String.annotate({ description: 'BIOS manufacturer.' }),
  ),
  biosName: Schema.optionalKey(Schema.String.annotate({ description: 'BIOS name.' })),
  biosReleaseDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'BIOS release date.' }),
  ),
  biosVersion: Schema.optionalKey(Schema.String.annotate({ description: 'BIOS version.' })),
  smbiosUuid: Schema.optionalKey(Schema.String.annotate({ description: 'SMBIOS UUID.' })),
}).annotate({ description: 'Details about the BIOS.' })

export type BiosDetails = Schema.Schema.Type<typeof BiosDetailsSchema>

export const VirtualMachineArchitectureDetailsSchema = Schema.Struct({
  bios: Schema.optionalKey(BiosDetailsSchema.annotate({ description: 'BIOS Details.' })),
  cpuArchitecture: Schema.optionalKey(
    Schema.String.annotate({
      description: 'CPU architecture, e.g., "x64-based PC", "x86_64", "i686" etc.',
    }),
  ),
  cpuManufacturer: Schema.optionalKey(
    Schema.String.annotate({ description: 'CPU manufacturer, e.g., "Intel", "AMD".' }),
  ),
  cpuName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'CPU name, e.g., "Intel Xeon E5-2690", "AMD EPYC 7571" etc.',
    }),
  ),
  cpuSocketCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of processor sockets allocated to the machine.',
    }),
  ),
  cpuThreadCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of CPU threads allocated to the machine.',
    }),
  ),
  firmware: Schema.optionalKey(Schema.String.annotate({ description: 'Firmware (BIOS/efi).' })),
  hyperthreading: Schema.optionalKey(
    Schema.Literals([
      'HYPER_THREADING_UNSPECIFIED',
      'HYPER_THREADING_DISABLED',
      'HYPER_THREADING_ENABLED',
    ]).annotate({ description: 'CPU hyperthreading support.' }),
  ),
  vendor: Schema.optionalKey(Schema.String.annotate({ description: 'Hardware vendor.' })),
}).annotate({ description: 'Details of the VM architecture.' })

export type VirtualMachineArchitectureDetails = Schema.Schema.Type<
  typeof VirtualMachineArchitectureDetailsSchema
>

type DiskPartitionListType = { entries?: readonly Schema.Schema.Type<typeof DiskPartitionSchema>[] }

export const DiskPartitionListSchema: Schema.Codec<DiskPartitionListType, unknown> = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => DiskPartitionSchema)).annotate({
      description: 'Partition entries.',
    }),
  ),
}).annotate({ description: 'Disk partition list.' })

export type DiskPartitionList = Schema.Schema.Type<typeof DiskPartitionListSchema>

type DiskPartitionType = {
  capacityBytes?: string
  fileSystem?: string
  freeBytes?: string
  mountPoint?: string
  subPartitions?: Schema.Schema.Type<typeof DiskPartitionListSchema>
  type?: string
  uuid?: string
}

export const DiskPartitionSchema: Schema.Codec<DiskPartitionType, unknown> = Schema.Struct({
  capacityBytes: Schema.optionalKey(Schema.String.annotate({ description: 'Partition capacity.' })),
  fileSystem: Schema.optionalKey(Schema.String.annotate({ description: 'Partition file system.' })),
  freeBytes: Schema.optionalKey(Schema.String.annotate({ description: 'Partition free space.' })),
  mountPoint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Mount pount (Linux/Windows) or drive letter (Windows).',
    }),
  ),
  subPartitions: Schema.optionalKey(
    Schema.suspend(() => DiskPartitionListSchema).annotate({ description: 'Sub-partitions.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Partition type (e.g. BIOS boot).' }),
  ),
  uuid: Schema.optionalKey(Schema.String.annotate({ description: 'Partition UUID.' })),
}).annotate({ description: 'Disk Partition details.' })

export type DiskPartition = Schema.Schema.Type<typeof DiskPartitionSchema>

export const VmwareDiskConfigSchema = Schema.Struct({
  backingType: Schema.optionalKey(
    Schema.Literals([
      'BACKING_TYPE_UNSPECIFIED',
      'BACKING_TYPE_FLAT_V1',
      'BACKING_TYPE_FLAT_V2',
      'BACKING_TYPE_PMEM',
      'BACKING_TYPE_RDM_V1',
      'BACKING_TYPE_RDM_V2',
      'BACKING_TYPE_SESPARSE',
      'BACKING_TYPE_SESPARSE_V1',
      'BACKING_TYPE_SESPARSE_V2',
    ]).annotate({ description: 'VMDK backing type.' }),
  ),
  rdmCompatibilityMode: Schema.optionalKey(
    Schema.String.annotate({ description: 'RDM compatibility mode.' }),
  ),
  shared: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is VMDK shared with other VMs.' }),
  ),
  vmdkDiskMode: Schema.optionalKey(Schema.String.annotate({ description: 'VMDK disk mode.' })),
}).annotate({ description: 'VMware disk config details.' })

export type VmwareDiskConfig = Schema.Schema.Type<typeof VmwareDiskConfigSchema>

export const DiskEntrySchema = Schema.Struct({
  diskLabel: Schema.optionalKey(Schema.String.annotate({ description: 'Disk label.' })),
  diskLabelType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Disk label type (e.g. BIOS/GPT)' }),
  ),
  hwAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'Disk hardware address (e.g. 0:1 for SCSI).' }),
  ),
  interfaceType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Disks interface type (e.g. SATA/SCSI)' }),
  ),
  partitions: Schema.optionalKey(
    DiskPartitionListSchema.annotate({ description: 'Partition layout.' }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ description: 'Disk status (e.g. online).' })),
  totalCapacityBytes: Schema.optionalKey(Schema.String.annotate({ description: 'Disk capacity.' })),
  totalFreeBytes: Schema.optionalKey(Schema.String.annotate({ description: 'Disk free space.' })),
  vmwareConfig: Schema.optionalKey(
    VmwareDiskConfigSchema.annotate({ description: 'VMware disk details.' }),
  ),
}).annotate({ description: 'Single disk entry.' })

export type DiskEntry = Schema.Schema.Type<typeof DiskEntrySchema>

export const DiskEntryListSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(DiskEntrySchema).annotate({ description: 'Disk entries.' }),
  ),
}).annotate({ description: 'VM disks.' })

export type DiskEntryList = Schema.Schema.Type<typeof DiskEntryListSchema>

export const VirtualMachineDiskDetailsSchema = Schema.Struct({
  disks: Schema.optionalKey(DiskEntryListSchema.annotate({ description: 'List of disks.' })),
  hddTotalCapacityBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Disk total Capacity.' }),
  ),
  hddTotalFreeBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total Disk Free Space.' }),
  ),
  lsblkJson: Schema.optionalKey(
    Schema.String.annotate({ description: 'Raw lsblk output in json.' }),
  ),
}).annotate({ description: 'Details of VM disks.' })

export type VirtualMachineDiskDetails = Schema.Schema.Type<typeof VirtualMachineDiskDetailsSchema>

export const NetworkAddressSchema = Schema.Struct({
  assignment: Schema.optionalKey(
    Schema.Literals([
      'ADDRESS_ASSIGNMENT_UNSPECIFIED',
      'ADDRESS_ASSIGNMENT_STATIC',
      'ADDRESS_ASSIGNMENT_DHCP',
    ]).annotate({ description: 'Whether DHCP is used to assign addresses.' }),
  ),
  bcast: Schema.optionalKey(Schema.String.annotate({ description: 'Broadcast address.' })),
  fqdn: Schema.optionalKey(Schema.String.annotate({ description: 'Fully qualified domain name.' })),
  ipAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'Assigned or configured IP Address.' }),
  ),
  subnetMask: Schema.optionalKey(Schema.String.annotate({ description: 'Subnet mask.' })),
}).annotate({ description: 'Details of network address.' })

export type NetworkAddress = Schema.Schema.Type<typeof NetworkAddressSchema>

export const NetworkAddressListSchema = Schema.Struct({
  addresses: Schema.optionalKey(
    Schema.Array(NetworkAddressSchema).annotate({ description: 'Network address entries.' }),
  ),
}).annotate({ description: 'List of allocated/assigned network addresses.' })

export type NetworkAddressList = Schema.Schema.Type<typeof NetworkAddressListSchema>

export const NetworkAdapterDetailsSchema = Schema.Struct({
  adapterType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Network adapter type (e.g. VMXNET3).' }),
  ),
  addresses: Schema.optionalKey(
    NetworkAddressListSchema.annotate({ description: 'NetworkAddressList' }),
  ),
  macAddress: Schema.optionalKey(Schema.String.annotate({ description: 'MAC address.' })),
}).annotate({ description: 'Details of network adapter.' })

export type NetworkAdapterDetails = Schema.Schema.Type<typeof NetworkAdapterDetailsSchema>

export const NetworkAdapterListSchema = Schema.Struct({
  networkAdapters: Schema.optionalKey(
    Schema.Array(NetworkAdapterDetailsSchema).annotate({
      description: 'Network adapter descriptions.',
    }),
  ),
}).annotate({ description: 'List of network adapters.' })

export type NetworkAdapterList = Schema.Schema.Type<typeof NetworkAdapterListSchema>

export const VirtualMachineNetworkDetailsSchema = Schema.Struct({
  defaultGw: Schema.optionalKey(
    Schema.String.annotate({ description: 'Default gateway address.' }),
  ),
  networkAdapters: Schema.optionalKey(
    NetworkAdapterListSchema.annotate({ description: 'List of network adapters.' }),
  ),
  primaryIpAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'IP address of the machine.' }),
  ),
  primaryMacAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'MAC address of the machine. This property is used to uniqly identify the machine.',
    }),
  ),
  publicIpAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'Public IP address of the machine.' }),
  ),
}).annotate({ description: 'Details of network adapters and settings.' })

export type VirtualMachineNetworkDetails = Schema.Schema.Type<
  typeof VirtualMachineNetworkDetailsSchema
>

export const VirtualMachineDetailsSchema = Schema.Struct({
  coreCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of CPU cores in the VirtualMachine. Must be non-negative.',
    }),
  ),
  createTime: Schema.optionalKey(Schema.String.annotate({ description: 'VM creation timestamp.' })),
  guestOs: Schema.optionalKey(
    GuestOsDetailsSchema.annotate({ description: 'Guest OS information.' }),
  ),
  memoryMb: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The amount of memory in the VirtualMachine. Must be non-negative.',
    }),
  ),
  osFamily: Schema.optionalKey(
    Schema.Literals([
      'OS_FAMILY_UNKNOWN',
      'OS_FAMILY_WINDOWS',
      'OS_FAMILY_LINUX',
      'OS_FAMILY_UNIX',
    ]).annotate({ description: 'What family the OS belong to, if known.' }),
  ),
  osName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the operating system running on the VirtualMachine.',
    }),
  ),
  osVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The version of the operating system running on the virtual machine.',
    }),
  ),
  platform: Schema.optionalKey(
    PlatformDetailsSchema.annotate({ description: 'Platform information.' }),
  ),
  powerState: Schema.optionalKey(
    Schema.String.annotate({ description: 'Power state of VM (poweredOn or poweredOff).' }),
  ),
  vcenterFolder: Schema.optionalKey(
    Schema.String.annotate({ description: 'Folder name in vCenter where asset resides.' }),
  ),
  vcenterUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'vCenter URL used in collection.' }),
  ),
  vcenterVmId: Schema.optionalKey(Schema.String.annotate({ description: 'vCenter VM ID.' })),
  vmArchitecture: Schema.optionalKey(
    VirtualMachineArchitectureDetailsSchema.annotate({
      description: 'VM architecture details (vendor, cpu arch).',
    }),
  ),
  vmDisks: Schema.optionalKey(
    VirtualMachineDiskDetailsSchema.annotate({ description: 'VM disk details.' }),
  ),
  vmName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Virtual Machine display name.' }),
  ),
  vmNetwork: Schema.optionalKey(
    VirtualMachineNetworkDetailsSchema.annotate({ description: 'VM network details.' }),
  ),
  vmUuid: Schema.optionalKey(
    Schema.String.annotate({ description: 'Virtual Machine unique identifier.' }),
  ),
}).annotate({ description: 'Details of a VirtualMachine.' })

export type VirtualMachineDetails = Schema.Schema.Type<typeof VirtualMachineDetailsSchema>

export const AssetSchema = Schema.Struct({
  assignedGroups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. The list of groups that the asset is assigned to.',
      readOnly: true,
    }),
  ),
  attributes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Generic asset attributes.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the asset was created.',
      readOnly: true,
    }),
  ),
  insightList: Schema.optionalKey(
    InsightListSchema.annotate({
      description: 'Output only. The list of insights associated with the asset.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Labels as key value pairs.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The full name of the asset.',
      readOnly: true,
    }),
  ),
  performanceData: Schema.optionalKey(
    AssetPerformanceDataSchema.annotate({
      description: 'Output only. Performance data for the asset.',
      readOnly: true,
    }),
  ),
  sources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. The list of sources contributing to the asset.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the asset was last updated.',
      readOnly: true,
    }),
  ),
  virtualMachineDetails: Schema.optionalKey(
    VirtualMachineDetailsSchema.annotate({
      description: 'Output only. Asset information specific for virtual machines.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'An asset represents a resource in your environment. Asset types include virtual machines and databases.',
})

export type Asset = Schema.Schema.Type<typeof AssetSchema>

export const CpuUsageSampleSchema = Schema.Struct({
  utilizedPercentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Percentage of total CPU capacity utilized. Must be in the interval [0, 100]. On most systems can be calculated using 100 - idle percentage.',
    }),
  ),
}).annotate({ description: 'CPU usage sample.' })

export type CpuUsageSample = Schema.Schema.Type<typeof CpuUsageSampleSchema>

export const DiskUsageSampleSchema = Schema.Struct({
  averageIops: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Average IOPS sampled over a short window. Must be non-negative.' }),
  ),
}).annotate({ description: 'Disk usage sample. Values are across all disks.' })

export type DiskUsageSample = Schema.Schema.Type<typeof DiskUsageSampleSchema>

export const MemoryUsageSampleSchema = Schema.Struct({
  utilizedPercentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Percentage of system memory utilized. Must be in the interval [0, 100].',
    }),
  ),
}).annotate({ description: 'Memory usage sample.' })

export type MemoryUsageSample = Schema.Schema.Type<typeof MemoryUsageSampleSchema>

export const NetworkUsageSampleSchema = Schema.Struct({
  averageEgressBps: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Average network egress in B/s sampled over a short window. Must be non-negative.',
    }),
  ),
  averageIngressBps: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Average network ingress in B/s sampled over a short window. Must be non-negative.',
    }),
  ),
}).annotate({ description: 'Network usage sample. Values are across all network interfaces.' })

export type NetworkUsageSample = Schema.Schema.Type<typeof NetworkUsageSampleSchema>

export const PerformanceSampleSchema = Schema.Struct({
  cpu: Schema.optionalKey(CpuUsageSampleSchema.annotate({ description: 'CPU usage sample.' })),
  disk: Schema.optionalKey(DiskUsageSampleSchema.annotate({ description: 'Disk usage sample.' })),
  memory: Schema.optionalKey(
    MemoryUsageSampleSchema.annotate({ description: 'Memory usage sample.' }),
  ),
  network: Schema.optionalKey(
    NetworkUsageSampleSchema.annotate({ description: 'Network usage sample.' }),
  ),
  sampleTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the sample was collected.' }),
  ),
}).annotate({ description: 'Performance data sample.' })

export type PerformanceSample = Schema.Schema.Type<typeof PerformanceSampleSchema>

export const AssetFrameSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Generic asset attributes.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Labels as key value pairs.',
    }),
  ),
  performanceSamples: Schema.optionalKey(
    Schema.Array(PerformanceSampleSchema).annotate({
      description: 'Asset performance data samples.',
    }),
  ),
  reportTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the data was reported.' }),
  ),
  traceToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Trace token is optionally provided to assist with debugging and traceability.',
    }),
  ),
  virtualMachineDetails: Schema.optionalKey(
    VirtualMachineDetailsSchema.annotate({
      description: 'Asset information specific for virtual machines.',
    }),
  ),
}).annotate({ description: 'Contains data reported from an inventory source on an asset.' })

export type AssetFrame = Schema.Schema.Type<typeof AssetFrameSchema>

export const BatchDeleteAssetsRequestSchema = Schema.Struct({
  allowMissing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. When this value is set to `true` the request is a no-op for non-existing assets. See https://google.aip.dev/135#delete-if-existing for additional details. Default value is `false`.',
    }),
  ),
  names: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. The IDs of the assets to delete. A maximum of 10 assets can be deleted in a batch. format: projects/{project}/locations/{location}/asset/{name}.',
    }),
  ),
}).annotate({ description: 'A request to delete a list of asset.' })

export type BatchDeleteAssetsRequest = Schema.Schema.Type<typeof BatchDeleteAssetsRequestSchema>

export const UpdateAssetRequestSchema = Schema.Struct({
  asset: Schema.optionalKey(
    AssetSchema.annotate({ description: 'Required. The resource being updated.' }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Field mask is used to specify the fields to be overwritten in the `Asset` resource by the update. The values specified in the `update_mask` field are relative to the resource, not the full request. A field will be overwritten if it is in the mask. A single * value in the mask lets you to overwrite all fields.',
    }),
  ),
}).annotate({ description: 'A request to update an asset.' })

export type UpdateAssetRequest = Schema.Schema.Type<typeof UpdateAssetRequestSchema>

export const BatchUpdateAssetsRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(UpdateAssetRequestSchema).annotate({
      description:
        'Required. The request message specifying the resources to update. A maximum of 1000 assets can be modified in a batch.',
    }),
  ),
}).annotate({ description: 'A request to update a list of assets.' })

export type BatchUpdateAssetsRequest = Schema.Schema.Type<typeof BatchUpdateAssetsRequestSchema>

export const BatchUpdateAssetsResponseSchema = Schema.Struct({
  assets: Schema.optionalKey(
    Schema.Array(AssetSchema).annotate({
      description:
        'Update asset content. The content only includes values after field mask being applied.',
    }),
  ),
}).annotate({ description: 'Response for updating a list of assets.' })

export type BatchUpdateAssetsResponse = Schema.Schema.Type<typeof BatchUpdateAssetsResponseSchema>

export const CancelOperationRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for Operations.CancelOperation.',
})

export type CancelOperationRequest = Schema.Schema.Type<typeof CancelOperationRequestSchema>

export const MachineSeriesSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Code to identify a Compute Engine machine series. Consult https://cloud.google.com/compute/docs/machine-resource#machine_type_comparison for more details on the available series.',
    }),
  ),
}).annotate({ description: 'A Compute Engine machine series.' })

export type MachineSeries = Schema.Schema.Type<typeof MachineSeriesSchema>

export const MachinePreferencesSchema = Schema.Struct({
  allowedMachineSeries: Schema.optionalKey(
    Schema.Array(MachineSeriesSchema).annotate({
      description:
        'Compute Engine machine series to consider for insights and recommendations. If empty, no restriction is applied on the machine series.',
    }),
  ),
}).annotate({
  description:
    'The type of machines to consider when calculating virtual machine migration insights and recommendations. Not all machine types are available in all zones and regions.',
})

export type MachinePreferences = Schema.Schema.Type<typeof MachinePreferencesSchema>

export const ComputeEnginePreferencesSchema = Schema.Struct({
  licenseType: Schema.optionalKey(
    Schema.Literals([
      'LICENSE_TYPE_UNSPECIFIED',
      'LICENSE_TYPE_DEFAULT',
      'LICENSE_TYPE_BRING_YOUR_OWN_LICENSE',
    ]).annotate({
      description:
        'License type to consider when calculating costs for virtual machine insights and recommendations. If unspecified, costs are calculated based on the default licensing plan.',
    }),
  ),
  machinePreferences: Schema.optionalKey(
    MachinePreferencesSchema.annotate({
      description: 'Preferences concerning the machine types to consider on Compute Engine.',
    }),
  ),
  persistentDiskType: Schema.optionalKey(
    Schema.Literals([
      'PERSISTENT_DISK_TYPE_UNSPECIFIED',
      'PERSISTENT_DISK_TYPE_STANDARD',
      'PERSISTENT_DISK_TYPE_BALANCED',
      'PERSISTENT_DISK_TYPE_SSD',
    ]).annotate({
      description:
        'Persistent disk type to use. If unspecified (default), all types are considered, based on available usage data.',
    }),
  ),
}).annotate({ description: 'The user preferences relating to Compute Engine target platform.' })

export type ComputeEnginePreferences = Schema.Schema.Type<typeof ComputeEnginePreferencesSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const ImportErrorSchema = Schema.Struct({
  errorDetails: Schema.optionalKey(
    Schema.String.annotate({ description: 'The error information.' }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals(['SEVERITY_UNSPECIFIED', 'ERROR', 'WARNING', 'INFO']).annotate({
      description: 'The severity of the error.',
    }),
  ),
}).annotate({
  description: 'A resource that reports the errors encountered while processing an import job.',
})

export type ImportError = Schema.Schema.Type<typeof ImportErrorSchema>

export const ImportRowErrorSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(ImportErrorSchema).annotate({
      description: 'The list of errors detected in the row.',
    }),
  ),
  rowNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The row number where the error was detected.',
    }),
  ),
  vmName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the VM in the row.' }),
  ),
  vmUuid: Schema.optionalKey(Schema.String.annotate({ description: 'The VM UUID.' })),
}).annotate({ description: 'A resource that reports the import job errors at row level.' })

export type ImportRowError = Schema.Schema.Type<typeof ImportRowErrorSchema>

export const FileValidationReportSchema = Schema.Struct({
  fileErrors: Schema.optionalKey(
    Schema.Array(ImportErrorSchema).annotate({ description: 'List of file level errors.' }),
  ),
  fileName: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the file.' })),
  partialReport: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag indicating that processing was aborted due to maximum number of errors.',
    }),
  ),
  rowErrors: Schema.optionalKey(
    Schema.Array(ImportRowErrorSchema).annotate({
      description: 'Partial list of rows that encountered validation error.',
    }),
  ),
}).annotate({
  description: 'A resource that aggregates the validation errors found in an import job file.',
})

export type FileValidationReport = Schema.Schema.Type<typeof FileValidationReportSchema>

export const ValidationReportSchema = Schema.Struct({
  fileValidations: Schema.optionalKey(
    Schema.Array(FileValidationReportSchema).annotate({
      description: 'List of errors found in files.',
    }),
  ),
  jobErrors: Schema.optionalKey(
    Schema.Array(ImportErrorSchema).annotate({ description: 'List of job level errors.' }),
  ),
}).annotate({ description: 'A resource that aggregates errors across import job files.' })

export type ValidationReport = Schema.Schema.Type<typeof ValidationReportSchema>

export const ExecutionReportSchema = Schema.Struct({
  executionErrors: Schema.optionalKey(
    ValidationReportSchema.annotate({
      description: 'Validation errors encountered during the execution of the import job.',
    }),
  ),
  framesReported: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of asset frames reported for the import job.',
    }),
  ),
  jobErrors: Schema.optionalKey(
    Schema.Array(ImportErrorSchema).annotate({
      description:
        'List of job-level errors. Deprecated, use the job errors under execution_errors instead.',
    }),
  ),
  totalRowsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of rows in the import job.',
    }),
  ),
}).annotate({ description: 'A resource that reports result of the import job execution.' })

export type ExecutionReport = Schema.Schema.Type<typeof ExecutionReportSchema>

export const FramesSchema = Schema.Struct({
  framesData: Schema.optionalKey(
    Schema.Array(AssetFrameSchema).annotate({ description: 'A repeated field of asset data.' }),
  ),
}).annotate({ description: 'Collection of frame data.' })

export type Frames = Schema.Schema.Type<typeof FramesSchema>

export const GCSPayloadInfoSchema = Schema.Struct({
  format: Schema.optionalKey(
    Schema.Literals([
      'IMPORT_JOB_FORMAT_UNSPECIFIED',
      'IMPORT_JOB_FORMAT_CMDB',
      'IMPORT_JOB_FORMAT_RVTOOLS_XLSX',
      'IMPORT_JOB_FORMAT_RVTOOLS_CSV',
      'IMPORT_JOB_FORMAT_EXPORTED_AWS_CSV',
      'IMPORT_JOB_FORMAT_EXPORTED_AZURE_CSV',
      'IMPORT_JOB_FORMAT_MANUAL_CSV',
    ]).annotate({ description: 'The import job format.' }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'The payload path in Google Cloud Storage.' }),
  ),
}).annotate({ description: 'A resource that represents a payload hosted on Google Cloud Storage.' })

export type GCSPayloadInfo = Schema.Schema.Type<typeof GCSPayloadInfoSchema>

export const GroupSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the group was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the resource.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-friendly display name.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Labels as key value pairs.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The name of the group.', readOnly: true }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the group was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A resource that represents an asset group. The purpose of an asset group is to bundle a set of assets that have something in common, while allowing users to add annotations to the group. An asset can belong to multiple groups.',
})

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const UploadFileInfoSchema = Schema.Struct({
  headers: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Output only. The headers that were used to sign the URL.',
      readOnly: true,
    }),
  ),
  signedUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Upload URI for the file.',
      readOnly: true,
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Upload URI for the file.',
      readOnly: true,
    }),
  ),
  uriExpirationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Expiration time of the upload URI.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A resource that contains a URI to which a data file can be uploaded.' })

export type UploadFileInfo = Schema.Schema.Type<typeof UploadFileInfoSchema>

export const ImportDataFileSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the file was created.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User-friendly display name. Maximum length is 63 characters.',
    }),
  ),
  format: Schema.optionalKey(
    Schema.Literals([
      'IMPORT_JOB_FORMAT_UNSPECIFIED',
      'IMPORT_JOB_FORMAT_CMDB',
      'IMPORT_JOB_FORMAT_RVTOOLS_XLSX',
      'IMPORT_JOB_FORMAT_RVTOOLS_CSV',
      'IMPORT_JOB_FORMAT_EXPORTED_AWS_CSV',
      'IMPORT_JOB_FORMAT_EXPORTED_AZURE_CSV',
      'IMPORT_JOB_FORMAT_MANUAL_CSV',
    ]).annotate({ description: 'Required. The payload format.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The name of the file.', readOnly: true }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE']).annotate({
      description: 'Output only. The state of the import data file.',
      readOnly: true,
    }),
  ),
  uploadFileInfo: Schema.optionalKey(
    UploadFileInfoSchema.annotate({
      description: 'Information about a file that is uploaded to a storage service.',
    }),
  ),
}).annotate({ description: 'A resource that represents a payload file in an import job.' })

export type ImportDataFile = Schema.Schema.Type<typeof ImportDataFileSchema>

export const PayloadFileSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.String.annotate({ description: 'The file data.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The file name.' })),
}).annotate({ description: 'Payload file for inline import job payload.' })

export type PayloadFile = Schema.Schema.Type<typeof PayloadFileSchema>

export const InlinePayloadInfoSchema = Schema.Struct({
  format: Schema.optionalKey(
    Schema.Literals([
      'IMPORT_JOB_FORMAT_UNSPECIFIED',
      'IMPORT_JOB_FORMAT_CMDB',
      'IMPORT_JOB_FORMAT_RVTOOLS_XLSX',
      'IMPORT_JOB_FORMAT_RVTOOLS_CSV',
      'IMPORT_JOB_FORMAT_EXPORTED_AWS_CSV',
      'IMPORT_JOB_FORMAT_EXPORTED_AZURE_CSV',
      'IMPORT_JOB_FORMAT_MANUAL_CSV',
    ]).annotate({ description: 'The import job format.' }),
  ),
  payload: Schema.optionalKey(
    Schema.Array(PayloadFileSchema).annotate({ description: 'List of payload files.' }),
  ),
}).annotate({ description: 'A resource that represents the inline import job payload.' })

export type InlinePayloadInfo = Schema.Schema.Type<typeof InlinePayloadInfoSchema>

export const ImportJobSchema = Schema.Struct({
  assetSource: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Reference to a source.' }),
  ),
  completeTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the import job was completed.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the import job was created.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User-friendly display name. Maximum length is 63 characters.',
    }),
  ),
  executionReport: Schema.optionalKey(
    ExecutionReportSchema.annotate({
      description: 'Output only. The report with the results of running the import job.',
      readOnly: true,
    }),
  ),
  gcsPayload: Schema.optionalKey(
    GCSPayloadInfoSchema.annotate({ description: 'The payload is in Google Cloud Storage.' }),
  ),
  inlinePayload: Schema.optionalKey(
    InlinePayloadInfoSchema.annotate({
      description: 'The payload is included in the request, mainly used for small import jobs.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Labels as key value pairs.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The full name of the import job.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'IMPORT_JOB_STATE_UNSPECIFIED',
      'IMPORT_JOB_STATE_PENDING',
      'IMPORT_JOB_STATE_RUNNING',
      'IMPORT_JOB_STATE_COMPLETED',
      'IMPORT_JOB_STATE_FAILED',
      'IMPORT_JOB_STATE_VALIDATING',
      'IMPORT_JOB_STATE_FAILED_VALIDATION',
      'IMPORT_JOB_STATE_READY',
    ]).annotate({ description: 'Output only. The state of the import job.', readOnly: true }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the import job was last updated.',
      readOnly: true,
    }),
  ),
  validationReport: Schema.optionalKey(
    ValidationReportSchema.annotate({
      description: 'Output only. The report with the validation results of the import job.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'A resource that represents the background job that imports asset frames.',
})

export type ImportJob = Schema.Schema.Type<typeof ImportJobSchema>

export const ListAssetsResponseSchema = Schema.Struct({
  assets: Schema.optionalKey(
    Schema.Array(AssetSchema).annotate({ description: 'A list of assets.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token identifying a page of results the server should return.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'Response message for listing assets.' })

export type ListAssetsResponse = Schema.Schema.Type<typeof ListAssetsResponseSchema>

export const ListGroupsResponseSchema = Schema.Struct({
  groups: Schema.optionalKey(
    Schema.Array(GroupSchema).annotate({ description: 'The list of Group' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token identifying a page of results the server should return.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'A response for listing groups.' })

export type ListGroupsResponse = Schema.Schema.Type<typeof ListGroupsResponseSchema>

export const ListImportDataFilesResponseSchema = Schema.Struct({
  importDataFiles: Schema.optionalKey(
    Schema.Array(ImportDataFileSchema).annotate({ description: 'The list of import data files.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'Response for listing payload files of an import job.' })

export type ListImportDataFilesResponse = Schema.Schema.Type<
  typeof ListImportDataFilesResponseSchema
>

export const ListImportJobsResponseSchema = Schema.Struct({
  importJobs: Schema.optionalKey(
    Schema.Array(ImportJobSchema).annotate({ description: 'The list of import jobs.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token identifying a page of results the server should return.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'A response for listing import jobs.' })

export type ListImportJobsResponse = Schema.Schema.Type<typeof ListImportJobsResponseSchema>

export const LocationSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The canonical id for this location. For example: `"us-east1"`.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata. For example the available capacity at the given location.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
    }),
  ),
}).annotate({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const ListLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(LocationSchema).annotate({
      description: 'A list of locations that matches the specified filter in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
}).annotate({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = Schema.Schema.Type<typeof ListLocationsResponseSchema>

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

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const RegionPreferencesSchema = Schema.Struct({
  preferredRegions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of preferred regions, ordered by the most preferred region first. Set only valid Google Cloud region names. See https://cloud.google.com/compute/docs/regions-zones for available regions.',
    }),
  ),
}).annotate({ description: 'The user preferences relating to target regions.' })

export type RegionPreferences = Schema.Schema.Type<typeof RegionPreferencesSchema>

export const VirtualMachinePreferencesSchema = Schema.Struct({
  commitmentPlan: Schema.optionalKey(
    Schema.Literals([
      'COMMITMENT_PLAN_UNSPECIFIED',
      'COMMITMENT_PLAN_NONE',
      'COMMITMENT_PLAN_ONE_YEAR',
      'COMMITMENT_PLAN_THREE_YEARS',
    ]).annotate({
      description:
        'Commitment plan to consider when calculating costs for virtual machine insights and recommendations. If you are unsure which value to set, a 3 year commitment plan is often a good value to start with.',
    }),
  ),
  computeEnginePreferences: Schema.optionalKey(
    ComputeEnginePreferencesSchema.annotate({
      description:
        'Compute Engine preferences concern insights and recommendations for Compute Engine target.',
    }),
  ),
  regionPreferences: Schema.optionalKey(
    RegionPreferencesSchema.annotate({
      description:
        'Region preferences for assets using this preference set. If you are unsure which value to set, the migration service API region is often a good value to start with.',
    }),
  ),
  sizingOptimizationStrategy: Schema.optionalKey(
    Schema.Literals([
      'SIZING_OPTIMIZATION_STRATEGY_UNSPECIFIED',
      'SIZING_OPTIMIZATION_STRATEGY_SAME_AS_SOURCE',
      'SIZING_OPTIMIZATION_STRATEGY_MODERATE',
      'SIZING_OPTIMIZATION_STRATEGY_AGGRESSIVE',
    ]).annotate({
      description:
        'Sizing optimization strategy specifies the preferred strategy used when extrapolating usage data to calculate insights and recommendations for a virtual machine. If you are unsure which value to set, a moderate sizing optimization strategy is often a good value to start with.',
    }),
  ),
}).annotate({
  description:
    'VirtualMachinePreferences enables you to create sets of assumptions, for example, a geographical location and pricing track, for your migrated virtual machines. The set of preferences influence recommendations for migrating virtual machine assets.',
})

export type VirtualMachinePreferences = Schema.Schema.Type<typeof VirtualMachinePreferencesSchema>

export const PreferenceSetSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the preference set was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the preference set.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User-friendly display name. Maximum length is 63 characters.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the preference set.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the preference set was last updated.',
      readOnly: true,
    }),
  ),
  virtualMachinePreferences: Schema.optionalKey(
    VirtualMachinePreferencesSchema.annotate({
      description: 'A set of preferences that applies to all virtual machines in the context.',
    }),
  ),
}).annotate({ description: 'The preferences that apply to all assets in a given context.' })

export type PreferenceSet = Schema.Schema.Type<typeof PreferenceSetSchema>

export const ListPreferenceSetsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token identifying a page of results the server should return.',
    }),
  ),
  preferenceSets: Schema.optionalKey(
    Schema.Array(PreferenceSetSchema).annotate({ description: 'The list of PreferenceSets' }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'Response message for listing preference sets.' })

export type ListPreferenceSetsResponse = Schema.Schema.Type<typeof ListPreferenceSetsResponseSchema>

export const ReportConfigGroupPreferenceSetAssignmentSchema = Schema.Struct({
  group: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Name of the group.' }),
  ),
  preferenceSet: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Name of the Preference Set.' }),
  ),
}).annotate({ description: 'Represents a combination of a group with a preference set.' })

export type ReportConfigGroupPreferenceSetAssignment = Schema.Schema.Type<
  typeof ReportConfigGroupPreferenceSetAssignmentSchema
>

export const ReportConfigSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the resource was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Free-text description.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User-friendly display name. Maximum length is 63 characters.',
    }),
  ),
  groupPreferencesetAssignments: Schema.optionalKey(
    Schema.Array(ReportConfigGroupPreferenceSetAssignmentSchema).annotate({
      description: 'Required. Collection of combinations of groups and preference sets.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Name of resource.', readOnly: true }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the resource was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'The groups and associated preference sets on which we can generate reports.',
})

export type ReportConfig = Schema.Schema.Type<typeof ReportConfigSchema>

export const ListReportConfigsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token identifying a page of results the server should return.',
    }),
  ),
  reportConfigs: Schema.optionalKey(
    Schema.Array(ReportConfigSchema).annotate({ description: 'A list of report configs.' }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'Response message for listing report configs.' })

export type ListReportConfigsResponse = Schema.Schema.Type<typeof ListReportConfigsResponseSchema>

export const ReportSummaryChartDataDataPointSchema = Schema.Struct({
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'The X-axis label for this data point.' }),
  ),
  value: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Y-axis value for this data point.' }),
  ),
}).annotate({ description: 'Describes a single data point in the Chart.' })

export type ReportSummaryChartDataDataPoint = Schema.Schema.Type<
  typeof ReportSummaryChartDataDataPointSchema
>

export const ReportSummaryChartDataSchema = Schema.Struct({
  dataPoints: Schema.optionalKey(
    Schema.Array(ReportSummaryChartDataDataPointSchema).annotate({
      description:
        'Each data point in the chart is represented as a name-value pair with the name being the x-axis label, and the value being the y-axis value.',
    }),
  ),
}).annotate({ description: 'Describes a collection of data points rendered as a Chart.' })

export type ReportSummaryChartData = Schema.Schema.Type<typeof ReportSummaryChartDataSchema>

export const ReportSummaryHistogramChartDataBucketSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.String.annotate({ description: 'Count of items in the bucket.' }),
  ),
  lowerBound: Schema.optionalKey(
    Schema.String.annotate({ description: 'Lower bound - inclusive.' }),
  ),
  upperBound: Schema.optionalKey(
    Schema.String.annotate({ description: 'Upper bound - exclusive.' }),
  ),
}).annotate({
  description:
    'A histogram bucket with a lower and upper bound, and a count of items with a field value between those bounds. The lower bound is inclusive and the upper bound is exclusive. Lower bound may be -infinity and upper bound may be infinity.',
})

export type ReportSummaryHistogramChartDataBucket = Schema.Schema.Type<
  typeof ReportSummaryHistogramChartDataBucketSchema
>

export const ReportSummaryHistogramChartDataSchema = Schema.Struct({
  buckets: Schema.optionalKey(
    Schema.Array(ReportSummaryHistogramChartDataBucketSchema).annotate({
      description:
        'Buckets in the histogram. There will be `n+1` buckets matching `n` lower bounds in the request. The first bucket will be from -infinity to the first bound. Subsequent buckets will be between one bound and the next. The final bucket will be from the final bound to infinity.',
    }),
  ),
}).annotate({
  description:
    'A Histogram Chart shows a distribution of values into buckets, showing a count of values which fall into a bucket.',
})

export type ReportSummaryHistogramChartData = Schema.Schema.Type<
  typeof ReportSummaryHistogramChartDataSchema
>

export const ReportSummaryUtilizationChartDataSchema = Schema.Struct({
  free: Schema.optionalKey(
    Schema.String.annotate({ description: 'Aggregate value which falls into the "Free" bucket.' }),
  ),
  used: Schema.optionalKey(
    Schema.String.annotate({ description: 'Aggregate value which falls into the "Used" bucket.' }),
  ),
}).annotate({
  description:
    'Utilization Chart is a specific type of visualization which displays a metric classified into "Used" and "Free" buckets.',
})

export type ReportSummaryUtilizationChartData = Schema.Schema.Type<
  typeof ReportSummaryUtilizationChartDataSchema
>

export const ReportSummaryAssetAggregateStatsSchema = Schema.Struct({
  assetAge: Schema.optionalKey(
    ReportSummaryChartDataSchema.annotate({ description: 'Count of assets grouped by age.' }),
  ),
  coreCountHistogram: Schema.optionalKey(
    ReportSummaryHistogramChartDataSchema.annotate({
      description: 'Histogram showing a distribution of CPU core counts.',
    }),
  ),
  memoryBytesHistogram: Schema.optionalKey(
    ReportSummaryHistogramChartDataSchema.annotate({
      description: 'Histogram showing a distribution of memory sizes.',
    }),
  ),
  memoryUtilization: Schema.optionalKey(
    ReportSummaryChartDataSchema.annotate({
      description: 'Total memory split into Used/Free buckets.',
    }),
  ),
  memoryUtilizationChart: Schema.optionalKey(
    ReportSummaryUtilizationChartDataSchema.annotate({
      description: 'Total memory split into Used/Free buckets.',
    }),
  ),
  operatingSystem: Schema.optionalKey(
    ReportSummaryChartDataSchema.annotate({
      description: 'Count of assets grouped by Operating System families.',
    }),
  ),
  storageBytesHistogram: Schema.optionalKey(
    ReportSummaryHistogramChartDataSchema.annotate({
      description: 'Histogram showing a distribution of memory sizes.',
    }),
  ),
  storageUtilization: Schema.optionalKey(
    ReportSummaryChartDataSchema.annotate({
      description: 'Total storage split into Used/Free buckets.',
    }),
  ),
  storageUtilizationChart: Schema.optionalKey(
    ReportSummaryUtilizationChartDataSchema.annotate({
      description: 'Total memory split into Used/Free buckets.',
    }),
  ),
  totalAssets: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Count of the number of unique assets in this collection.',
    }),
  ),
  totalCores: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Sum of the CPU core count of all the assets in this collection.',
    }),
  ),
  totalMemoryBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Sum of the memory in bytes of all the assets in this collection.',
    }),
  ),
  totalStorageBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Sum of persistent storage in bytes of all the assets in this collection.',
    }),
  ),
}).annotate({ description: 'Aggregate statistics for a collection of assets.' })

export type ReportSummaryAssetAggregateStats = Schema.Schema.Type<
  typeof ReportSummaryAssetAggregateStatsSchema
>

export const ReportSummaryMachineSeriesAllocationSchema = Schema.Struct({
  allocatedAssetCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Count of assets allocated to this machine series.' }),
  ),
  machineSeries: Schema.optionalKey(
    MachineSeriesSchema.annotate({ description: 'The Machine Series (e.g. "E2", "N2")' }),
  ),
}).annotate({
  description:
    'Represents a data point tracking the count of assets allocated for a specific Machine Series.',
})

export type ReportSummaryMachineSeriesAllocation = Schema.Schema.Type<
  typeof ReportSummaryMachineSeriesAllocationSchema
>

export const ReportSummaryMachineFindingSchema = Schema.Struct({
  allocatedAssetCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Count of assets which were allocated.' }),
  ),
  allocatedDiskTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'PERSISTENT_DISK_TYPE_UNSPECIFIED',
        'PERSISTENT_DISK_TYPE_STANDARD',
        'PERSISTENT_DISK_TYPE_BALANCED',
        'PERSISTENT_DISK_TYPE_SSD',
      ]),
    ).annotate({ description: 'Set of disk types allocated to assets.' }),
  ),
  allocatedRegions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Set of regions in which the assets were allocated.',
    }),
  ),
  machineSeriesAllocations: Schema.optionalKey(
    Schema.Array(ReportSummaryMachineSeriesAllocationSchema).annotate({
      description: 'Distribution of assets based on the Machine Series.',
    }),
  ),
}).annotate({
  description: 'A set of findings that applies to assets of type Virtual/Physical Machine.',
})

export type ReportSummaryMachineFinding = Schema.Schema.Type<
  typeof ReportSummaryMachineFindingSchema
>

export const MoneySchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The three-letter currency code defined in ISO 4217.' }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
    }),
  ),
  units: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
    }),
  ),
}).annotate({ description: 'Represents an amount of money with its currency type.' })

export type Money = Schema.Schema.Type<typeof MoneySchema>

export const ReportSummaryGroupPreferenceSetFindingSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description for the Preference Set.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display Name of the Preference Set' }),
  ),
  machineFinding: Schema.optionalKey(
    ReportSummaryMachineFindingSchema.annotate({
      description: 'A set of findings that applies to all machines in the input.',
    }),
  ),
  machinePreferences: Schema.optionalKey(
    VirtualMachinePreferencesSchema.annotate({
      description: 'A set of preferences that applies to all machines in the context.',
    }),
  ),
  monthlyCostCompute: Schema.optionalKey(
    MoneySchema.annotate({ description: 'Compute monthly cost for this preference set.' }),
  ),
  monthlyCostNetworkEgress: Schema.optionalKey(
    MoneySchema.annotate({ description: 'Network Egress monthly cost for this preference set.' }),
  ),
  monthlyCostOsLicense: Schema.optionalKey(
    MoneySchema.annotate({ description: 'Licensing monthly cost for this preference set.' }),
  ),
  monthlyCostOther: Schema.optionalKey(
    MoneySchema.annotate({ description: 'Miscellaneous monthly cost for this preference set.' }),
  ),
  monthlyCostStorage: Schema.optionalKey(
    MoneySchema.annotate({ description: 'Storage monthly cost for this preference set.' }),
  ),
  monthlyCostTotal: Schema.optionalKey(
    MoneySchema.annotate({ description: 'Total monthly cost for this preference set.' }),
  ),
  preferredRegion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Target region for this Preference Set' }),
  ),
  pricingTrack: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Text describing the pricing track specified for this Preference Set',
    }),
  ),
  topPriority: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Text describing the business priority specified for this Preference Set',
    }),
  ),
}).annotate({ description: 'Summary Findings for a specific Group/PreferenceSet combination.' })

export type ReportSummaryGroupPreferenceSetFinding = Schema.Schema.Type<
  typeof ReportSummaryGroupPreferenceSetFindingSchema
>

export const ReportSummaryGroupFindingSchema = Schema.Struct({
  assetAggregateStats: Schema.optionalKey(
    ReportSummaryAssetAggregateStatsSchema.annotate({
      description: 'Summary statistics for all the assets in this group.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description for the Group.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display Name for the Group.' }),
  ),
  overlappingAssetCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Count of the number of assets in this group which are also included in another group within the same report.',
    }),
  ),
  preferenceSetFindings: Schema.optionalKey(
    Schema.Array(ReportSummaryGroupPreferenceSetFindingSchema).annotate({
      description: 'Findings for each of the PreferenceSets for this group.',
    }),
  ),
}).annotate({ description: 'Summary Findings for a specific Group.' })

export type ReportSummaryGroupFinding = Schema.Schema.Type<typeof ReportSummaryGroupFindingSchema>

export const ReportSummarySchema = Schema.Struct({
  allAssetsStats: Schema.optionalKey(
    ReportSummaryAssetAggregateStatsSchema.annotate({
      description: 'Aggregate statistics for all the assets across all the groups.',
    }),
  ),
  groupFindings: Schema.optionalKey(
    Schema.Array(ReportSummaryGroupFindingSchema).annotate({
      description: 'Findings for each Group included in this report.',
    }),
  ),
}).annotate({
  description:
    'Describes the Summary view of a Report, which contains aggregated values for all the groups and preference sets included in this Report.',
})

export type ReportSummary = Schema.Schema.Type<typeof ReportSummarySchema>

export const ReportSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Creation timestamp.', readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Free-text description.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User-friendly display name. Maximum length is 63 characters.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Name of resource.', readOnly: true }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'PENDING', 'SUCCEEDED', 'FAILED']).annotate({
      description: 'Report creation state.',
    }),
  ),
  summary: Schema.optionalKey(
    ReportSummarySchema.annotate({
      description: 'Output only. Summary view of the Report.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'TOTAL_COST_OF_OWNERSHIP']).annotate({
      description: 'Report type.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Last update timestamp.', readOnly: true }),
  ),
}).annotate({
  description: 'Report represents a point-in-time rendering of the ReportConfig results.',
})

export type Report = Schema.Schema.Type<typeof ReportSchema>

export const ListReportsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token identifying a page of results the server should return.',
    }),
  ),
  reports: Schema.optionalKey(
    Schema.Array(ReportSchema).annotate({ description: 'The list of Reports.' }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'Response message for listing Reports.' })

export type ListReportsResponse = Schema.Schema.Type<typeof ListReportsResponseSchema>

export const SourceSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the source was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Free-text description.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-friendly display name.' }),
  ),
  isManaged: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If `true`, the source is managed by other service(s).',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The full name of the source.',
      readOnly: true,
    }),
  ),
  pendingFrameCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Number of frames that are still being processed.',
      readOnly: true,
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The information confidence of the source. The higher the value, the higher the confidence.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'SOURCE_TYPE_UNKNOWN',
      'SOURCE_TYPE_UPLOAD',
      'SOURCE_TYPE_GUEST_OS_SCAN',
      'SOURCE_TYPE_INVENTORY_SCAN',
      'SOURCE_TYPE_CUSTOM',
    ]).annotate({ description: 'Data source type.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp when the source was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Source represents an object from which asset information is streamed to Migration Center.',
})

export type Source = Schema.Schema.Type<typeof SourceSchema>

export const ListSourcesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token identifying a page of results the server should return.',
    }),
  ),
  sources: Schema.optionalKey(
    Schema.Array(SourceSchema).annotate({ description: 'The list of sources.' }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'Response message for listing sources.' })

export type ListSourcesResponse = Schema.Schema.Type<typeof ListSourcesResponseSchema>

export const OperationMetadataSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. API version used to start the operation.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation was created.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation finished running.',
      readOnly: true,
    }),
  ),
  requestedCancellation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      readOnly: true,
    }),
  ),
  statusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Human-readable status of the operation, if any.',
      readOnly: true,
    }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Server-defined resource path for the target of the operation.',
      readOnly: true,
    }),
  ),
  verb: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the verb executed by the operation.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents the metadata of the long-running operation.' })

export type OperationMetadata = Schema.Schema.Type<typeof OperationMetadataSchema>

export const RemoveAssetsFromGroupRequestSchema = Schema.Struct({
  allowMissing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. When this value is set to `false` and one of the given assets is not an existing member of the group, the operation fails with a `Not Found` error. When set to `true` this situation is silently ignored by the server. Default value is `false`.',
    }),
  ),
  assets: Schema.optionalKey(
    AssetListSchema.annotate({
      description:
        'Required. List of assets to be removed. The maximum number of assets that can be removed in a single request is 1000.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
    }),
  ),
}).annotate({ description: 'A request to remove assets from a group.' })

export type RemoveAssetsFromGroupRequest = Schema.Schema.Type<
  typeof RemoveAssetsFromGroupRequestSchema
>

export const ReportAssetFramesResponseSchema = Schema.Struct({}).annotate({
  description: 'A response to a call to `ReportAssetFrame`.',
})

export type ReportAssetFramesResponse = Schema.Schema.Type<typeof ReportAssetFramesResponseSchema>

export const RunImportJobRequestSchema = Schema.Struct({
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
    }),
  ),
}).annotate({ description: 'A request to run an import job.' })

export type RunImportJobRequest = Schema.Schema.Type<typeof RunImportJobRequestSchema>

export const SettingsSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the resource.',
      readOnly: true,
    }),
  ),
  preferenceSet: Schema.optionalKey(
    Schema.String.annotate({ description: 'The preference set used by default for a project.' }),
  ),
}).annotate({ description: 'Describes the Migration Center settings related to the project.' })

export type Settings = Schema.Schema.Type<typeof SettingsSchema>

export const ValidateImportJobRequestSchema = Schema.Struct({
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
    }),
  ),
}).annotate({ description: 'A request to validate an import job.' })

export type ValidateImportJobRequest = Schema.Schema.Type<typeof ValidateImportJobRequestSchema>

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ group: Schema.String })),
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
  json: Schema.toStandardSchemaV1(AddAssetsToGroupRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1alpha1GroupRemoveAssetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ group: Schema.String })),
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
  json: Schema.toStandardSchemaV1(RemoveAssetsFromGroupRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1alpha1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
          'REPORT_VIEW_UNSPECIFIED',
          'REPORT_VIEW_BASIC',
          'REPORT_VIEW_FULL',
          'REPORT_VIEW_STANDARD',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SourceSchema),
})

export const deleteV1alpha1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const patchV1alpha1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
      requestId: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SourceSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1alpha1NameLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(ListLocationsResponseSchema),
})

export const getV1alpha1NameOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(ListOperationsResponseSchema),
})

export const postV1alpha1NameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  json: Schema.toStandardSchemaV1(CancelOperationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1alpha1NameRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  json: Schema.toStandardSchemaV1(RunImportJobRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1alpha1NameValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  json: Schema.toStandardSchemaV1(ValidateImportJobRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1alpha1ParentAssetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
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
          'ASSET_VIEW_UNSPECIFIED',
          'ASSET_VIEW_BASIC',
          'ASSET_VIEW_FULL',
          'ASSET_VIEW_STANDARD',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAssetsResponseSchema),
})

export const postV1alpha1ParentAssetsAggregateValuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  json: Schema.toStandardSchemaV1(AggregateAssetsValuesRequestSchema),
  response: Schema.toStandardSchemaV1(AggregateAssetsValuesResponseSchema),
})

export const postV1alpha1ParentAssetsBatchDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  json: Schema.toStandardSchemaV1(BatchDeleteAssetsRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1alpha1ParentAssetsBatchUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  json: Schema.toStandardSchemaV1(BatchUpdateAssetsRequestSchema),
  response: Schema.toStandardSchemaV1(BatchUpdateAssetsResponseSchema),
})

export const postV1alpha1ParentAssetsReportAssetFramesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FramesSchema),
  response: Schema.toStandardSchemaV1(ReportAssetFramesResponseSchema),
})

export const getV1alpha1ParentGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(ListGroupsResponseSchema),
})

export const postV1alpha1ParentGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      groupId: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GroupSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1alpha1ParentImportDataFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(ListImportDataFilesResponseSchema),
})

export const postV1alpha1ParentImportDataFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      importDataFileId: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ImportDataFileSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1alpha1ParentImportJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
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
          'IMPORT_JOB_VIEW_UNSPECIFIED',
          'IMPORT_JOB_VIEW_BASIC',
          'IMPORT_JOB_VIEW_FULL',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListImportJobsResponseSchema),
})

export const postV1alpha1ParentImportJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      importJobId: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ImportJobSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1alpha1ParentPreferenceSetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      orderBy: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(ListPreferenceSetsResponseSchema),
})

export const postV1alpha1ParentPreferenceSetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      preferenceSetId: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PreferenceSetSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1alpha1ParentReportConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(ListReportConfigsResponseSchema),
})

export const postV1alpha1ParentReportConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      reportConfigId: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportConfigSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1alpha1ParentReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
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
          'REPORT_VIEW_UNSPECIFIED',
          'REPORT_VIEW_BASIC',
          'REPORT_VIEW_FULL',
          'REPORT_VIEW_STANDARD',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListReportsResponseSchema),
})

export const postV1alpha1ParentReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      reportId: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1alpha1ParentSourcesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(ListSourcesResponseSchema),
})

export const postV1alpha1ParentSourcesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      requestId: Schema.optionalKey(Schema.String),
      sourceId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SourceSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})
