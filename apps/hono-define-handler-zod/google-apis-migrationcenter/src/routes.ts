import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AssetListSchema = z
  .object({
    assetIds: z
      .array(z.string())
      .meta({ description: 'Required. A list of asset IDs' })
      .exactOptional(),
  })
  .meta({ description: 'Lists the asset IDs of all assets.' })

export type AssetList = z.infer<typeof AssetListSchema>

export const AddAssetsToGroupRequestSchema = z
  .object({
    allowExisting: z
      .boolean()
      .meta({
        description:
          'Optional. When this value is set to `false` and one of the given assets is already an existing member of the group, the operation fails with an `Already Exists` error. When set to `true` this situation is silently ignored by the server. Default value is `false`.',
      })
      .exactOptional(),
    assets: AssetListSchema.meta({
      description:
        'Required. List of assets to be added. The maximum number of assets that can be added in a single request is 1000.',
    }).exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to add assets to a group.' })

export type AddAssetsToGroupRequest = z.infer<typeof AddAssetsToGroupRequestSchema>

export const AggregationCountSchema = z.object({}).meta({ description: 'Object count.' })

export type AggregationCount = z.infer<typeof AggregationCountSchema>

export const AggregationFrequencySchema = z
  .object({})
  .meta({ description: 'Frequency distribution of all field values.' })

export type AggregationFrequency = z.infer<typeof AggregationFrequencySchema>

export const AggregationHistogramSchema = z
  .object({
    lowerBounds: z
      .array(z.number())
      .meta({
        description:
          'Lower bounds of buckets. The response will contain `n+1` buckets for `n` bounds. The first bucket will count all assets for which the field value is smaller than the first bound. Subsequent buckets will count assets for which the field value is greater or equal to a lower bound and smaller than the next one. The last bucket will count assets for which the field value is greater or equal to the final lower bound. You can define up to 20 lower bounds.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Histogram of bucketed assets counts by field value.' })

export type AggregationHistogram = z.infer<typeof AggregationHistogramSchema>

export const AggregationSumSchema = z.object({}).meta({ description: 'Sum of field values.' })

export type AggregationSum = z.infer<typeof AggregationSumSchema>

export const AggregationSchema = z
  .object({
    count: AggregationCountSchema.meta({
      description: 'Count the number of matching objects.',
    }).exactOptional(),
    field: z
      .string()
      .meta({ description: 'The name of the field on which to aggregate.' })
      .exactOptional(),
    frequency: AggregationFrequencySchema.meta({
      description: 'Creates a frequency distribution of all field values.',
    }).exactOptional(),
    histogram: AggregationHistogramSchema.meta({
      description: 'Creates a bucketed histogram of field values.',
    }).exactOptional(),
    sum: AggregationSumSchema.meta({ description: 'Sum over a numeric field.' }).exactOptional(),
  })
  .meta({
    description:
      'Message describing an aggregation. The message includes the aggregation type, parameters, and the field on which to perform the aggregation.',
  })

export type Aggregation = z.infer<typeof AggregationSchema>

export const AggregateAssetsValuesRequestSchema = z
  .object({
    aggregations: z
      .array(AggregationSchema)
      .meta({
        description: 'Array of aggregations to perform. Up to 25 aggregations can be defined.',
      })
      .exactOptional(),
    filter: z
      .string()
      .meta({
        description: 'The aggregation will be performed on assets that match the provided filter.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to aggregate one or more values.' })

export type AggregateAssetsValuesRequest = z.infer<typeof AggregateAssetsValuesRequestSchema>

export const AggregationResultCountSchema = z
  .object({ value: z.string().exactOptional() })
  .meta({ description: 'The result of a count aggregation.' })

export type AggregationResultCount = z.infer<typeof AggregationResultCountSchema>

export const AggregationResultFrequencySchema = z
  .object({ values: z.record(z.string(), z.string()).exactOptional() })
  .meta({ description: 'The result of a frequency distribution aggregation.' })

export type AggregationResultFrequency = z.infer<typeof AggregationResultFrequencySchema>

export const AggregationResultHistogramBucketSchema = z
  .object({
    count: z.string().meta({ description: 'Count of items in the bucket.' }).exactOptional(),
    lowerBound: z.number().meta({ description: 'Lower bound - inclusive.' }).exactOptional(),
    upperBound: z.number().meta({ description: 'Upper bound - exclusive.' }).exactOptional(),
  })
  .meta({
    description:
      'A histogram bucket with a lower and upper bound, and a count of items with a field value between those bounds. The lower bound is inclusive and the upper bound is exclusive. Lower bound may be -infinity and upper bound may be infinity.',
  })

export type AggregationResultHistogramBucket = z.infer<
  typeof AggregationResultHistogramBucketSchema
>

export const AggregationResultHistogramSchema = z
  .object({
    buckets: z
      .array(AggregationResultHistogramBucketSchema)
      .meta({
        description:
          'Buckets in the histogram. There will be `n+1` buckets matching `n` lower bounds in the request. The first bucket will be from -infinity to the first bound. Subsequent buckets will be between one bound and the next. The final bucket will be from the final bound to infinity.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The result of a bucketed histogram aggregation.' })

export type AggregationResultHistogram = z.infer<typeof AggregationResultHistogramSchema>

export const AggregationResultSumSchema = z
  .object({ value: z.number().exactOptional() })
  .meta({ description: 'The result of a sum aggregation.' })

export type AggregationResultSum = z.infer<typeof AggregationResultSumSchema>

export const AggregationResultSchema = z
  .object({
    count: AggregationResultCountSchema.exactOptional(),
    field: z.string().exactOptional(),
    frequency: AggregationResultFrequencySchema.exactOptional(),
    histogram: AggregationResultHistogramSchema.exactOptional(),
    sum: AggregationResultSumSchema.exactOptional(),
  })
  .meta({ description: 'Message describing a result of an aggregation.' })

export type AggregationResult = z.infer<typeof AggregationResultSchema>

export const AggregateAssetsValuesResponseSchema = z
  .object({
    results: z
      .array(AggregationResultSchema)
      .meta({ description: 'The aggregation results.' })
      .exactOptional(),
  })
  .meta({ description: 'A response to a request to aggregated assets values.' })

export type AggregateAssetsValuesResponse = z.infer<typeof AggregateAssetsValuesResponseSchema>

export const ComputeEngineShapeDescriptorSchema = z
  .object({
    logicalCoreCount: z.int32().meta({ description: 'Number of logical cores.' }).exactOptional(),
    machineType: z.string().meta({ description: 'Compute Engine machine type.' }).exactOptional(),
    memoryMb: z.int32().meta({ description: 'Memory in mebibytes.' }).exactOptional(),
    physicalCoreCount: z.int32().meta({ description: 'Number of physical cores.' }).exactOptional(),
    series: z.string().meta({ description: 'Compute Engine machine series.' }).exactOptional(),
  })
  .meta({ description: 'Compute Engine target shape descriptor.' })

export type ComputeEngineShapeDescriptor = z.infer<typeof ComputeEngineShapeDescriptorSchema>

export const ComputeEngineMigrationTargetSchema = z
  .object({
    shape: ComputeEngineShapeDescriptorSchema.meta({
      description: 'Description of the suggested shape for the migration target.',
    }).exactOptional(),
  })
  .meta({ description: 'Compute engine migration target.' })

export type ComputeEngineMigrationTarget = z.infer<typeof ComputeEngineMigrationTargetSchema>

export const FitDescriptorSchema = z
  .object({
    fitLevel: z
      .enum(['FIT_LEVEL_UNSPECIFIED', 'FIT', 'NO_FIT', 'REQUIRES_EFFORT'])
      .meta({ description: 'Fit level.' })
      .exactOptional(),
  })
  .meta({ description: 'Describes the fit level of an asset for migration to a specific target.' })

export type FitDescriptor = z.infer<typeof FitDescriptorSchema>

export const GoogleKubernetesEngineMigrationTargetSchema = z
  .object({})
  .meta({ description: 'GKE migration target.' })

export type GoogleKubernetesEngineMigrationTarget = z.infer<
  typeof GoogleKubernetesEngineMigrationTargetSchema
>

export const VmwareEngineMigrationTargetSchema = z
  .object({})
  .meta({ description: 'VMWare engine migration target.' })

export type VmwareEngineMigrationTarget = z.infer<typeof VmwareEngineMigrationTargetSchema>

export const MigrationInsightSchema = z
  .object({
    computeEngineTarget: ComputeEngineMigrationTargetSchema.meta({
      description: 'Output only. A Google Compute Engine target.',
      readOnly: true,
    }).exactOptional(),
    fit: FitDescriptorSchema.meta({
      description:
        'Output only. Description of how well the asset this insight is associated with fits the proposed migration.',
      readOnly: true,
    }).exactOptional(),
    gkeTarget: GoogleKubernetesEngineMigrationTargetSchema.meta({
      description: 'Output only. A Google Kubernetes Engine target.',
      readOnly: true,
    }).exactOptional(),
    vmwareEngineTarget: VmwareEngineMigrationTargetSchema.meta({
      description: 'Output only. A VMWare Engine target.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'An insight about potential migrations for an asset.' })

export type MigrationInsight = z.infer<typeof MigrationInsightSchema>

export const InsightSchema = z
  .object({
    migrationInsight: MigrationInsightSchema.meta({
      description: 'Output only. An insight about potential migrations for an asset.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'An insight about an asset.' })

export type Insight = z.infer<typeof InsightSchema>

export const InsightListSchema = z
  .object({
    insights: z
      .array(InsightSchema)
      .meta({ description: 'Output only. Insights of the list.', readOnly: true })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. Update timestamp.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Message containing insights list.' })

export type InsightList = z.infer<typeof InsightListSchema>

export const DailyResourceUsageAggregationStatsSchema = z
  .object({
    average: z.float32().meta({ description: 'Average usage value.' }).exactOptional(),
    median: z.float32().meta({ description: 'Median usage value.' }).exactOptional(),
    ninteyFifthPercentile: z
      .float32()
      .meta({ description: '95th percentile usage value.' })
      .exactOptional(),
    peak: z.float32().meta({ description: 'Peak usage value.' }).exactOptional(),
  })
  .meta({ description: 'Statistical aggregation of samples for a single resource usage.' })

export type DailyResourceUsageAggregationStats = z.infer<
  typeof DailyResourceUsageAggregationStatsSchema
>

export const DailyResourceUsageAggregationCPUSchema = z
  .object({
    utilizationPercentage: DailyResourceUsageAggregationStatsSchema.meta({
      description: 'CPU utilization percentage.',
    }).exactOptional(),
  })
  .meta({ description: 'Statistical aggregation of CPU usage.' })

export type DailyResourceUsageAggregationCPU = z.infer<
  typeof DailyResourceUsageAggregationCPUSchema
>

export const DateSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  })

export type Date = z.infer<typeof DateSchema>

export const DailyResourceUsageAggregationDiskSchema = z
  .object({
    iops: DailyResourceUsageAggregationStatsSchema.meta({
      description: 'Disk I/O operations per second.',
    }).exactOptional(),
  })
  .meta({ description: 'Statistical aggregation of disk usage.' })

export type DailyResourceUsageAggregationDisk = z.infer<
  typeof DailyResourceUsageAggregationDiskSchema
>

export const DailyResourceUsageAggregationMemorySchema = z
  .object({
    utilizationPercentage: DailyResourceUsageAggregationStatsSchema.meta({
      description: 'Memory utilization percentage.',
    }).exactOptional(),
  })
  .meta({ description: 'Statistical aggregation of memory usage.' })

export type DailyResourceUsageAggregationMemory = z.infer<
  typeof DailyResourceUsageAggregationMemorySchema
>

export const DailyResourceUsageAggregationNetworkSchema = z
  .object({
    egressBps: DailyResourceUsageAggregationStatsSchema.meta({
      description: 'Network egress in B/s.',
    }).exactOptional(),
    ingressBps: DailyResourceUsageAggregationStatsSchema.meta({
      description: 'Network ingress in B/s.',
    }).exactOptional(),
  })
  .meta({ description: 'Statistical aggregation of network usage.' })

export type DailyResourceUsageAggregationNetwork = z.infer<
  typeof DailyResourceUsageAggregationNetworkSchema
>

export const DailyResourceUsageAggregationSchema = z
  .object({
    cpu: DailyResourceUsageAggregationCPUSchema.meta({ description: 'CPU usage.' }).exactOptional(),
    date: DateSchema.meta({
      description: 'Aggregation date. Day boundaries are at midnight UTC.',
    }).exactOptional(),
    disk: DailyResourceUsageAggregationDiskSchema.meta({
      description: 'Disk usage.',
    }).exactOptional(),
    memory: DailyResourceUsageAggregationMemorySchema.meta({
      description: 'Memory usage.',
    }).exactOptional(),
    network: DailyResourceUsageAggregationNetworkSchema.meta({
      description: 'Network usage.',
    }).exactOptional(),
  })
  .meta({ description: 'Usage data aggregation for a single day.' })

export type DailyResourceUsageAggregation = z.infer<typeof DailyResourceUsageAggregationSchema>

export const AssetPerformanceDataSchema = z
  .object({
    dailyResourceUsageAggregations: z
      .array(DailyResourceUsageAggregationSchema)
      .meta({
        description:
          'Daily resource usage aggregations. Contains all of the data available for an asset, up to the last 420 days.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Performance data for an asset.' })

export type AssetPerformanceData = z.infer<typeof AssetPerformanceDataSchema>

export const FstabEntrySchema = z
  .object({
    file: z.string().meta({ description: 'The mount point for the filesystem.' }).exactOptional(),
    freq: z
      .int32()
      .meta({ description: 'Used by dump to determine which filesystems need to be dumped.' })
      .exactOptional(),
    mntops: z
      .string()
      .meta({ description: 'Mount options associated with the filesystem.' })
      .exactOptional(),
    passno: z
      .int32()
      .meta({
        description:
          'Used by the fsck(8) program to determine the order in which filesystem checks are done at reboot time.',
      })
      .exactOptional(),
    spec: z
      .string()
      .meta({ description: 'The block special device or remote filesystem to be mounted.' })
      .exactOptional(),
    vfstype: z.string().meta({ description: 'The type of the filesystem.' }).exactOptional(),
  })
  .meta({ description: 'Single fstab entry.' })

export type FstabEntry = z.infer<typeof FstabEntrySchema>

export const FstabEntryListSchema = z
  .object({
    entries: z.array(FstabEntrySchema).meta({ description: 'Fstab entries.' }).exactOptional(),
  })
  .meta({ description: 'Fstab content.' })

export type FstabEntryList = z.infer<typeof FstabEntryListSchema>

export const HostsEntrySchema = z
  .object({
    hostNames: z
      .array(z.string())
      .meta({ description: 'List of host names / aliases.' })
      .exactOptional(),
    ip: z.string().meta({ description: 'IP (raw, IPv4/6 agnostic).' }).exactOptional(),
  })
  .meta({ description: 'Single /etc/hosts entry.' })

export type HostsEntry = z.infer<typeof HostsEntrySchema>

export const HostsEntryListSchema = z
  .object({
    entries: z.array(HostsEntrySchema).meta({ description: 'Hosts entries.' }).exactOptional(),
  })
  .meta({ description: 'Hosts content.' })

export type HostsEntryList = z.infer<typeof HostsEntryListSchema>

export const NfsExportSchema = z
  .object({
    exportDirectory: z
      .string()
      .meta({ description: 'The directory being exported.' })
      .exactOptional(),
    hosts: z
      .array(z.string())
      .meta({ description: 'The hosts or networks to which the export is being shared.' })
      .exactOptional(),
  })
  .meta({ description: 'NFS export.' })

export type NfsExport = z.infer<typeof NfsExportSchema>

export const NfsExportListSchema = z
  .object({
    entries: z.array(NfsExportSchema).meta({ description: 'NFS export entries.' }).exactOptional(),
  })
  .meta({ description: 'NFS exports.' })

export type NfsExportList = z.infer<typeof NfsExportListSchema>

export const SelinuxSchema = z
  .object({
    enabled: z.boolean().meta({ description: 'Is SELinux enabled.' }).exactOptional(),
    mode: z.string().meta({ description: 'SELinux mode enforcing / permissive.' }).exactOptional(),
  })
  .meta({ description: 'SELinux details.' })

export type Selinux = z.infer<typeof SelinuxSchema>

export const GuestConfigDetailsSchema = z
  .object({
    fstab: FstabEntryListSchema.meta({ description: 'Mount list (Linux fstab).' }).exactOptional(),
    hosts: HostsEntryListSchema.meta({ description: 'Hosts file (/etc/hosts).' }).exactOptional(),
    issue: z
      .string()
      .meta({ description: 'OS issue (typically /etc/issue in Linux).' })
      .exactOptional(),
    nfsExports: NfsExportListSchema.meta({ description: 'NFS exports.' }).exactOptional(),
    selinux: SelinuxSchema.meta({ description: 'SELinux details.' }).exactOptional(),
  })
  .meta({ description: 'Guest OS config information.' })

export type GuestConfigDetails = z.infer<typeof GuestConfigDetailsSchema>

export const GuestInstalledApplicationSchema = z
  .object({
    name: z.string().meta({ description: 'Installed application name.' }).exactOptional(),
    path: z.string().meta({ description: 'Source path.' }).exactOptional(),
    time: z.string().meta({ description: 'Date application was installed.' }).exactOptional(),
    vendor: z.string().meta({ description: 'Installed application vendor.' }).exactOptional(),
    version: z.string().meta({ description: 'Installed application version.' }).exactOptional(),
  })
  .meta({ description: 'Guest installed application information.' })

export type GuestInstalledApplication = z.infer<typeof GuestInstalledApplicationSchema>

export const GuestInstalledApplicationListSchema = z
  .object({
    entries: z
      .array(GuestInstalledApplicationSchema)
      .meta({ description: 'Application entries.' })
      .exactOptional(),
  })
  .meta({ description: 'Guest installed application list.' })

export type GuestInstalledApplicationList = z.infer<typeof GuestInstalledApplicationListSchema>

export const NetworkConnectionSchema = z.object({
  localIpAddress: z.string().meta({ description: 'Local IP address.' }).exactOptional(),
  localPort: z.int32().meta({ description: 'Local port.' }).exactOptional(),
  pid: z.string().meta({ description: 'Process ID.' }).exactOptional(),
  processName: z.string().meta({ description: 'Process or service name.' }).exactOptional(),
  protocol: z.string().meta({ description: 'Connection protocol (e.g. TCP/UDP).' }).exactOptional(),
  remoteIpAddress: z.string().meta({ description: 'Remote IP address.' }).exactOptional(),
  remotePort: z.int32().meta({ description: 'Remote port.' }).exactOptional(),
  state: z.string().meta({ description: 'Connection state (e.g. CONNECTED).' }).exactOptional(),
})

export type NetworkConnection = z.infer<typeof NetworkConnectionSchema>

export const NetworkConnectionListSchema = z
  .object({
    entries: z
      .array(NetworkConnectionSchema)
      .meta({ description: 'Network connection entries.' })
      .exactOptional(),
  })
  .meta({ description: 'Network connection list.' })

export type NetworkConnectionList = z.infer<typeof NetworkConnectionListSchema>

export const TimeZoneSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'IANA Time Zone Database time zone, e.g. "America/New_York".' })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  })

export type TimeZone = z.infer<typeof TimeZoneSchema>

export const DateTimeSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
      })
      .exactOptional(),
    hours: z
      .int32()
      .meta({
        description:
          'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      })
      .exactOptional(),
    minutes: z
      .int32()
      .meta({
        description: 'Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.',
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
      })
      .exactOptional(),
    nanos: z
      .int32()
      .meta({
        description:
          'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
      })
      .exactOptional(),
    seconds: z
      .int32()
      .meta({
        description:
          'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
      })
      .exactOptional(),
    timeZone: TimeZoneSchema.meta({ description: 'Time zone.' }).exactOptional(),
    utcOffset: z
      .string()
      .meta({
        description:
          'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
  })

export type DateTime = z.infer<typeof DateTimeSchema>

export const RuntimeNetworkInfoSchema = z
  .object({
    connections: NetworkConnectionListSchema.meta({
      description: 'Network connections.',
    }).exactOptional(),
    netstat: z.string().meta({ description: 'Netstat (raw, OS-agnostic).' }).exactOptional(),
    netstatTime: DateTimeSchema.meta({ description: 'Netstat time collected.' }).exactOptional(),
  })
  .meta({ description: 'Runtime networking information.' })

export type RuntimeNetworkInfo = z.infer<typeof RuntimeNetworkInfoSchema>

export const OpenFileDetailsSchema = z
  .object({
    command: z.string().meta({ description: 'Opened file command.' }).exactOptional(),
    filePath: z.string().meta({ description: 'Opened file file path.' }).exactOptional(),
    fileType: z.string().meta({ description: 'Opened file file type.' }).exactOptional(),
    user: z.string().meta({ description: 'Opened file user.' }).exactOptional(),
  })
  .meta({ description: 'Open file Information.' })

export type OpenFileDetails = z.infer<typeof OpenFileDetailsSchema>

export const OpenFileListSchema = z
  .object({
    entries: z
      .array(OpenFileDetailsSchema)
      .meta({ description: 'Open file details entries.' })
      .exactOptional(),
  })
  .meta({ description: 'Open file list.' })

export type OpenFileList = z.infer<typeof OpenFileListSchema>

export const RunningProcessSchema = z
  .object({
    attributes: z
      .record(z.string(), z.string())
      .meta({ description: 'Process extended attributes.' })
      .exactOptional(),
    cmdline: z.string().meta({ description: 'Process full command line.' }).exactOptional(),
    exePath: z.string().meta({ description: 'Process binary path.' }).exactOptional(),
    pid: z.string().meta({ description: 'Process ID.' }).exactOptional(),
    user: z.string().meta({ description: 'User running the process.' }).exactOptional(),
  })
  .meta({ description: 'Guest OS running process details.' })

export type RunningProcess = z.infer<typeof RunningProcessSchema>

export const RunningProcessListSchema = z
  .object({
    processes: z
      .array(RunningProcessSchema)
      .meta({ description: 'Running process entries.' })
      .exactOptional(),
  })
  .meta({ description: 'List of running guest OS processes.' })

export type RunningProcessList = z.infer<typeof RunningProcessListSchema>

export const RunningServiceSchema = z
  .object({
    cmdline: z.string().meta({ description: 'Service command line.' }).exactOptional(),
    exePath: z.string().meta({ description: 'Service binary path.' }).exactOptional(),
    name: z.string().meta({ description: 'Service name.' }).exactOptional(),
    pid: z.string().meta({ description: 'Service pid.' }).exactOptional(),
    startMode: z
      .string()
      .meta({ description: 'Service start mode (raw, OS-agnostic).' })
      .exactOptional(),
    state: z.string().meta({ description: 'Service state (raw, OS-agnostic).' }).exactOptional(),
    status: z.string().meta({ description: 'Service status.' }).exactOptional(),
  })
  .meta({ description: 'Guest OS running service details.' })

export type RunningService = z.infer<typeof RunningServiceSchema>

export const RunningServiceListSchema = z
  .object({
    services: z
      .array(RunningServiceSchema)
      .meta({ description: 'Running service entries.' })
      .exactOptional(),
  })
  .meta({ description: 'List of running guest OS services.' })

export type RunningServiceList = z.infer<typeof RunningServiceListSchema>

export const GuestRuntimeDetailsSchema = z
  .object({
    domain: z
      .string()
      .meta({ description: 'Domain, e.g. c.stratozone-development.internal.' })
      .exactOptional(),
    installedApps: GuestInstalledApplicationListSchema.meta({
      description: 'Installed applications information.',
    }).exactOptional(),
    lastUptime: DateSchema.meta({
      description: 'Date since last booted (last uptime date).',
    }).exactOptional(),
    machineName: z.string().meta({ description: 'Machine name.' }).exactOptional(),
    networkInfo: RuntimeNetworkInfoSchema.meta({
      description: 'Runtime network information (connections, ports).',
    }).exactOptional(),
    openFileList: OpenFileListSchema.meta({
      description: 'Open files information.',
    }).exactOptional(),
    processes: RunningProcessListSchema.meta({ description: 'Running processes.' }).exactOptional(),
    services: RunningServiceListSchema.meta({
      description: 'Running background services.',
    }).exactOptional(),
  })
  .meta({ description: 'Guest OS runtime information.' })

export type GuestRuntimeDetails = z.infer<typeof GuestRuntimeDetailsSchema>

export const GuestOsDetailsSchema = z
  .object({
    config: GuestConfigDetailsSchema.meta({
      description: 'OS and app configuration.',
    }).exactOptional(),
    runtime: GuestRuntimeDetailsSchema.meta({
      description: 'Runtime information.',
    }).exactOptional(),
  })
  .meta({ description: 'Information from Guest-level collections.' })

export type GuestOsDetails = z.infer<typeof GuestOsDetailsSchema>

export const AwsEc2PlatformDetailsSchema = z
  .object({
    location: z
      .string()
      .meta({ description: 'The location of the machine in the AWS format.' })
      .exactOptional(),
    machineTypeLabel: z
      .string()
      .meta({ description: "AWS platform's machine type label." })
      .exactOptional(),
  })
  .meta({ description: 'AWS EC2 specific details.' })

export type AwsEc2PlatformDetails = z.infer<typeof AwsEc2PlatformDetailsSchema>

export const AzureVmPlatformDetailsSchema = z
  .object({
    location: z
      .string()
      .meta({ description: 'The location of the machine in the Azure format.' })
      .exactOptional(),
    machineTypeLabel: z
      .string()
      .meta({ description: "Azure platform's machine type label." })
      .exactOptional(),
    provisioningState: z
      .string()
      .meta({ description: "Azure platform's provisioning state." })
      .exactOptional(),
  })
  .meta({ description: 'Azure VM specific details.' })

export type AzureVmPlatformDetails = z.infer<typeof AzureVmPlatformDetailsSchema>

export const GenericPlatformDetailsSchema = z
  .object({
    location: z
      .string()
      .meta({
        description:
          'Free text representation of the machine location. The format of this field should not be relied on. Different VMs in the same location may have different string values for this field.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Generic platform details.' })

export type GenericPlatformDetails = z.infer<typeof GenericPlatformDetailsSchema>

export const PhysicalPlatformDetailsSchema = z
  .object({
    location: z
      .string()
      .meta({
        description:
          'Free text representation of the machine location. The format of this field should not be relied on. Different machines in the same location may have different string values for this field.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Platform specific details for Physical Machines.' })

export type PhysicalPlatformDetails = z.infer<typeof PhysicalPlatformDetailsSchema>

export const VmwarePlatformDetailsSchema = z
  .object({
    esxVersion: z.string().meta({ description: 'ESX version.' }).exactOptional(),
    osid: z
      .string()
      .meta({
        description:
          'VMware os enum - https://vdc-repo.vmware.com/vmwb-repository/dcr-public/da47f910-60ac-438b-8b9b-6122f4d14524/16b7274a-bf8b-4b4c-a05e-746f2aa93c8c/doc/vim.vm.GuestOsDescriptor.GuestOsIdentifier.html.',
      })
      .exactOptional(),
    vcenterVersion: z.string().meta({ description: 'vCenter version.' }).exactOptional(),
  })
  .meta({ description: 'VMware specific details.' })

export type VmwarePlatformDetails = z.infer<typeof VmwarePlatformDetailsSchema>

export const PlatformDetailsSchema = z
  .object({
    awsEc2Details: AwsEc2PlatformDetailsSchema.meta({
      description: 'AWS EC2 specific details.',
    }).exactOptional(),
    azureVmDetails: AzureVmPlatformDetailsSchema.meta({
      description: 'Azure VM specific details.',
    }).exactOptional(),
    genericDetails: GenericPlatformDetailsSchema.meta({
      description: 'Generic platform details.',
    }).exactOptional(),
    physicalDetails: PhysicalPlatformDetailsSchema.meta({
      description: 'Physical machines platform details.',
    }).exactOptional(),
    vmwareDetails: VmwarePlatformDetailsSchema.meta({
      description: 'VMware specific details.',
    }).exactOptional(),
  })
  .meta({ description: 'Information about the platform.' })

export type PlatformDetails = z.infer<typeof PlatformDetailsSchema>

export const BiosDetailsSchema = z
  .object({
    biosManufacturer: z.string().meta({ description: 'BIOS manufacturer.' }).exactOptional(),
    biosName: z.string().meta({ description: 'BIOS name.' }).exactOptional(),
    biosReleaseDate: z.string().meta({ description: 'BIOS release date.' }).exactOptional(),
    biosVersion: z.string().meta({ description: 'BIOS version.' }).exactOptional(),
    smbiosUuid: z.string().meta({ description: 'SMBIOS UUID.' }).exactOptional(),
  })
  .meta({ description: 'Details about the BIOS.' })

export type BiosDetails = z.infer<typeof BiosDetailsSchema>

export const VirtualMachineArchitectureDetailsSchema = z
  .object({
    bios: BiosDetailsSchema.meta({ description: 'BIOS Details.' }).exactOptional(),
    cpuArchitecture: z
      .string()
      .meta({ description: 'CPU architecture, e.g., "x64-based PC", "x86_64", "i686" etc.' })
      .exactOptional(),
    cpuManufacturer: z
      .string()
      .meta({ description: 'CPU manufacturer, e.g., "Intel", "AMD".' })
      .exactOptional(),
    cpuName: z
      .string()
      .meta({ description: 'CPU name, e.g., "Intel Xeon E5-2690", "AMD EPYC 7571" etc.' })
      .exactOptional(),
    cpuSocketCount: z
      .int32()
      .meta({ description: 'Number of processor sockets allocated to the machine.' })
      .exactOptional(),
    cpuThreadCount: z
      .int32()
      .meta({ description: 'Number of CPU threads allocated to the machine.' })
      .exactOptional(),
    firmware: z.string().meta({ description: 'Firmware (BIOS/efi).' }).exactOptional(),
    hyperthreading: z
      .enum(['HYPER_THREADING_UNSPECIFIED', 'HYPER_THREADING_DISABLED', 'HYPER_THREADING_ENABLED'])
      .meta({ description: 'CPU hyperthreading support.' })
      .exactOptional(),
    vendor: z.string().meta({ description: 'Hardware vendor.' }).exactOptional(),
  })
  .meta({ description: 'Details of the VM architecture.' })

export type VirtualMachineArchitectureDetails = z.infer<
  typeof VirtualMachineArchitectureDetailsSchema
>

type DiskPartitionListType = { entries?: z.infer<typeof DiskPartitionSchema>[] }

export const DiskPartitionListSchema: z.ZodType<DiskPartitionListType> = z
  .object({
    entries: z
      .array(z.lazy(() => DiskPartitionSchema))
      .meta({ description: 'Partition entries.' })
      .exactOptional(),
  })
  .meta({ description: 'Disk partition list.' })

export type DiskPartitionList = z.infer<typeof DiskPartitionListSchema>

type DiskPartitionType = {
  capacityBytes?: string
  fileSystem?: string
  freeBytes?: string
  mountPoint?: string
  subPartitions?: z.infer<typeof DiskPartitionListSchema>
  type?: string
  uuid?: string
}

export const DiskPartitionSchema: z.ZodType<DiskPartitionType> = z
  .object({
    capacityBytes: z.string().meta({ description: 'Partition capacity.' }).exactOptional(),
    fileSystem: z.string().meta({ description: 'Partition file system.' }).exactOptional(),
    freeBytes: z.string().meta({ description: 'Partition free space.' }).exactOptional(),
    mountPoint: z
      .string()
      .meta({ description: 'Mount pount (Linux/Windows) or drive letter (Windows).' })
      .exactOptional(),
    subPartitions: z
      .lazy(() => DiskPartitionListSchema)
      .meta({ description: 'Sub-partitions.' })
      .exactOptional(),
    type: z.string().meta({ description: 'Partition type (e.g. BIOS boot).' }).exactOptional(),
    uuid: z.string().meta({ description: 'Partition UUID.' }).exactOptional(),
  })
  .meta({ description: 'Disk Partition details.' })

export type DiskPartition = z.infer<typeof DiskPartitionSchema>

export const VmwareDiskConfigSchema = z
  .object({
    backingType: z
      .enum([
        'BACKING_TYPE_UNSPECIFIED',
        'BACKING_TYPE_FLAT_V1',
        'BACKING_TYPE_FLAT_V2',
        'BACKING_TYPE_PMEM',
        'BACKING_TYPE_RDM_V1',
        'BACKING_TYPE_RDM_V2',
        'BACKING_TYPE_SESPARSE',
        'BACKING_TYPE_SESPARSE_V1',
        'BACKING_TYPE_SESPARSE_V2',
      ])
      .meta({ description: 'VMDK backing type.' })
      .exactOptional(),
    rdmCompatibilityMode: z
      .string()
      .meta({ description: 'RDM compatibility mode.' })
      .exactOptional(),
    shared: z.boolean().meta({ description: 'Is VMDK shared with other VMs.' }).exactOptional(),
    vmdkDiskMode: z.string().meta({ description: 'VMDK disk mode.' }).exactOptional(),
  })
  .meta({ description: 'VMware disk config details.' })

export type VmwareDiskConfig = z.infer<typeof VmwareDiskConfigSchema>

export const DiskEntrySchema = z
  .object({
    diskLabel: z.string().meta({ description: 'Disk label.' }).exactOptional(),
    diskLabelType: z
      .string()
      .meta({ description: 'Disk label type (e.g. BIOS/GPT)' })
      .exactOptional(),
    hwAddress: z
      .string()
      .meta({ description: 'Disk hardware address (e.g. 0:1 for SCSI).' })
      .exactOptional(),
    interfaceType: z
      .string()
      .meta({ description: 'Disks interface type (e.g. SATA/SCSI)' })
      .exactOptional(),
    partitions: DiskPartitionListSchema.meta({ description: 'Partition layout.' }).exactOptional(),
    status: z.string().meta({ description: 'Disk status (e.g. online).' }).exactOptional(),
    totalCapacityBytes: z.string().meta({ description: 'Disk capacity.' }).exactOptional(),
    totalFreeBytes: z.string().meta({ description: 'Disk free space.' }).exactOptional(),
    vmwareConfig: VmwareDiskConfigSchema.meta({
      description: 'VMware disk details.',
    }).exactOptional(),
  })
  .meta({ description: 'Single disk entry.' })

export type DiskEntry = z.infer<typeof DiskEntrySchema>

export const DiskEntryListSchema = z
  .object({
    entries: z.array(DiskEntrySchema).meta({ description: 'Disk entries.' }).exactOptional(),
  })
  .meta({ description: 'VM disks.' })

export type DiskEntryList = z.infer<typeof DiskEntryListSchema>

export const VirtualMachineDiskDetailsSchema = z
  .object({
    disks: DiskEntryListSchema.meta({ description: 'List of disks.' }).exactOptional(),
    hddTotalCapacityBytes: z.string().meta({ description: 'Disk total Capacity.' }).exactOptional(),
    hddTotalFreeBytes: z.string().meta({ description: 'Total Disk Free Space.' }).exactOptional(),
    lsblkJson: z.string().meta({ description: 'Raw lsblk output in json.' }).exactOptional(),
  })
  .meta({ description: 'Details of VM disks.' })

export type VirtualMachineDiskDetails = z.infer<typeof VirtualMachineDiskDetailsSchema>

export const NetworkAddressSchema = z
  .object({
    assignment: z
      .enum([
        'ADDRESS_ASSIGNMENT_UNSPECIFIED',
        'ADDRESS_ASSIGNMENT_STATIC',
        'ADDRESS_ASSIGNMENT_DHCP',
      ])
      .meta({ description: 'Whether DHCP is used to assign addresses.' })
      .exactOptional(),
    bcast: z.string().meta({ description: 'Broadcast address.' }).exactOptional(),
    fqdn: z.string().meta({ description: 'Fully qualified domain name.' }).exactOptional(),
    ipAddress: z
      .string()
      .meta({ description: 'Assigned or configured IP Address.' })
      .exactOptional(),
    subnetMask: z.string().meta({ description: 'Subnet mask.' }).exactOptional(),
  })
  .meta({ description: 'Details of network address.' })

export type NetworkAddress = z.infer<typeof NetworkAddressSchema>

export const NetworkAddressListSchema = z
  .object({
    addresses: z
      .array(NetworkAddressSchema)
      .meta({ description: 'Network address entries.' })
      .exactOptional(),
  })
  .meta({ description: 'List of allocated/assigned network addresses.' })

export type NetworkAddressList = z.infer<typeof NetworkAddressListSchema>

export const NetworkAdapterDetailsSchema = z
  .object({
    adapterType: z
      .string()
      .meta({ description: 'Network adapter type (e.g. VMXNET3).' })
      .exactOptional(),
    addresses: NetworkAddressListSchema.meta({ description: 'NetworkAddressList' }).exactOptional(),
    macAddress: z.string().meta({ description: 'MAC address.' }).exactOptional(),
  })
  .meta({ description: 'Details of network adapter.' })

export type NetworkAdapterDetails = z.infer<typeof NetworkAdapterDetailsSchema>

export const NetworkAdapterListSchema = z
  .object({
    networkAdapters: z
      .array(NetworkAdapterDetailsSchema)
      .meta({ description: 'Network adapter descriptions.' })
      .exactOptional(),
  })
  .meta({ description: 'List of network adapters.' })

export type NetworkAdapterList = z.infer<typeof NetworkAdapterListSchema>

export const VirtualMachineNetworkDetailsSchema = z
  .object({
    defaultGw: z.string().meta({ description: 'Default gateway address.' }).exactOptional(),
    networkAdapters: NetworkAdapterListSchema.meta({
      description: 'List of network adapters.',
    }).exactOptional(),
    primaryIpAddress: z
      .string()
      .meta({ description: 'IP address of the machine.' })
      .exactOptional(),
    primaryMacAddress: z
      .string()
      .meta({
        description:
          'MAC address of the machine. This property is used to uniqly identify the machine.',
      })
      .exactOptional(),
    publicIpAddress: z
      .string()
      .meta({ description: 'Public IP address of the machine.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of network adapters and settings.' })

export type VirtualMachineNetworkDetails = z.infer<typeof VirtualMachineNetworkDetailsSchema>

export const VirtualMachineDetailsSchema = z
  .object({
    coreCount: z
      .int32()
      .meta({ description: 'Number of CPU cores in the VirtualMachine. Must be non-negative.' })
      .exactOptional(),
    createTime: z.string().meta({ description: 'VM creation timestamp.' }).exactOptional(),
    guestOs: GuestOsDetailsSchema.meta({ description: 'Guest OS information.' }).exactOptional(),
    memoryMb: z
      .int32()
      .meta({ description: 'The amount of memory in the VirtualMachine. Must be non-negative.' })
      .exactOptional(),
    osFamily: z
      .enum(['OS_FAMILY_UNKNOWN', 'OS_FAMILY_WINDOWS', 'OS_FAMILY_LINUX', 'OS_FAMILY_UNIX'])
      .meta({ description: 'What family the OS belong to, if known.' })
      .exactOptional(),
    osName: z
      .string()
      .meta({ description: 'The name of the operating system running on the VirtualMachine.' })
      .exactOptional(),
    osVersion: z
      .string()
      .meta({ description: 'The version of the operating system running on the virtual machine.' })
      .exactOptional(),
    platform: PlatformDetailsSchema.meta({ description: 'Platform information.' }).exactOptional(),
    powerState: z
      .string()
      .meta({ description: 'Power state of VM (poweredOn or poweredOff).' })
      .exactOptional(),
    vcenterFolder: z
      .string()
      .meta({ description: 'Folder name in vCenter where asset resides.' })
      .exactOptional(),
    vcenterUrl: z.string().meta({ description: 'vCenter URL used in collection.' }).exactOptional(),
    vcenterVmId: z.string().meta({ description: 'vCenter VM ID.' }).exactOptional(),
    vmArchitecture: VirtualMachineArchitectureDetailsSchema.meta({
      description: 'VM architecture details (vendor, cpu arch).',
    }).exactOptional(),
    vmDisks: VirtualMachineDiskDetailsSchema.meta({
      description: 'VM disk details.',
    }).exactOptional(),
    vmName: z.string().meta({ description: 'Virtual Machine display name.' }).exactOptional(),
    vmNetwork: VirtualMachineNetworkDetailsSchema.meta({
      description: 'VM network details.',
    }).exactOptional(),
    vmUuid: z.string().meta({ description: 'Virtual Machine unique identifier.' }).exactOptional(),
  })
  .meta({ description: 'Details of a VirtualMachine.' })

export type VirtualMachineDetails = z.infer<typeof VirtualMachineDetailsSchema>

export const AssetSchema = z
  .object({
    assignedGroups: z
      .array(z.string())
      .meta({
        description: 'Output only. The list of groups that the asset is assigned to.',
        readOnly: true,
      })
      .exactOptional(),
    attributes: z
      .record(z.string(), z.string())
      .meta({ description: 'Generic asset attributes.' })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when the asset was created.',
        readOnly: true,
      })
      .exactOptional(),
    insightList: InsightListSchema.meta({
      description: 'Output only. The list of insights associated with the asset.',
      readOnly: true,
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels as key value pairs.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The full name of the asset.', readOnly: true })
      .exactOptional(),
    performanceData: AssetPerformanceDataSchema.meta({
      description: 'Output only. Performance data for the asset.',
      readOnly: true,
    }).exactOptional(),
    sources: z
      .array(z.string())
      .meta({
        description: 'Output only. The list of sources contributing to the asset.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when the asset was last updated.',
        readOnly: true,
      })
      .exactOptional(),
    virtualMachineDetails: VirtualMachineDetailsSchema.meta({
      description: 'Output only. Asset information specific for virtual machines.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'An asset represents a resource in your environment. Asset types include virtual machines and databases.',
  })

export type Asset = z.infer<typeof AssetSchema>

export const CpuUsageSampleSchema = z
  .object({
    utilizedPercentage: z
      .float32()
      .meta({
        description:
          'Percentage of total CPU capacity utilized. Must be in the interval [0, 100]. On most systems can be calculated using 100 - idle percentage.',
      })
      .exactOptional(),
  })
  .meta({ description: 'CPU usage sample.' })

export type CpuUsageSample = z.infer<typeof CpuUsageSampleSchema>

export const DiskUsageSampleSchema = z
  .object({
    averageIops: z
      .float32()
      .meta({ description: 'Average IOPS sampled over a short window. Must be non-negative.' })
      .exactOptional(),
  })
  .meta({ description: 'Disk usage sample. Values are across all disks.' })

export type DiskUsageSample = z.infer<typeof DiskUsageSampleSchema>

export const MemoryUsageSampleSchema = z
  .object({
    utilizedPercentage: z
      .float32()
      .meta({
        description: 'Percentage of system memory utilized. Must be in the interval [0, 100].',
      })
      .exactOptional(),
  })
  .meta({ description: 'Memory usage sample.' })

export type MemoryUsageSample = z.infer<typeof MemoryUsageSampleSchema>

export const NetworkUsageSampleSchema = z
  .object({
    averageEgressBps: z
      .float32()
      .meta({
        description:
          'Average network egress in B/s sampled over a short window. Must be non-negative.',
      })
      .exactOptional(),
    averageIngressBps: z
      .float32()
      .meta({
        description:
          'Average network ingress in B/s sampled over a short window. Must be non-negative.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Network usage sample. Values are across all network interfaces.' })

export type NetworkUsageSample = z.infer<typeof NetworkUsageSampleSchema>

export const PerformanceSampleSchema = z
  .object({
    cpu: CpuUsageSampleSchema.meta({ description: 'CPU usage sample.' }).exactOptional(),
    disk: DiskUsageSampleSchema.meta({ description: 'Disk usage sample.' }).exactOptional(),
    memory: MemoryUsageSampleSchema.meta({ description: 'Memory usage sample.' }).exactOptional(),
    network: NetworkUsageSampleSchema.meta({
      description: 'Network usage sample.',
    }).exactOptional(),
    sampleTime: z.string().meta({ description: 'Time the sample was collected.' }).exactOptional(),
  })
  .meta({ description: 'Performance data sample.' })

export type PerformanceSample = z.infer<typeof PerformanceSampleSchema>

export const AssetFrameSchema = z
  .object({
    attributes: z
      .record(z.string(), z.string())
      .meta({ description: 'Generic asset attributes.' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels as key value pairs.' })
      .exactOptional(),
    performanceSamples: z
      .array(PerformanceSampleSchema)
      .meta({ description: 'Asset performance data samples.' })
      .exactOptional(),
    reportTime: z.string().meta({ description: 'The time the data was reported.' }).exactOptional(),
    traceToken: z
      .string()
      .meta({
        description:
          'Optional. Trace token is optionally provided to assist with debugging and traceability.',
      })
      .exactOptional(),
    virtualMachineDetails: VirtualMachineDetailsSchema.meta({
      description: 'Asset information specific for virtual machines.',
    }).exactOptional(),
  })
  .meta({ description: 'Contains data reported from an inventory source on an asset.' })

export type AssetFrame = z.infer<typeof AssetFrameSchema>

export const BatchDeleteAssetsRequestSchema = z
  .object({
    allowMissing: z
      .boolean()
      .meta({
        description:
          'Optional. When this value is set to `true` the request is a no-op for non-existing assets. See https://google.aip.dev/135#delete-if-existing for additional details. Default value is `false`.',
      })
      .exactOptional(),
    names: z
      .array(z.string())
      .meta({
        description:
          'Required. The IDs of the assets to delete. A maximum of 10 assets can be deleted in a batch. format: projects/{project}/locations/{location}/asset/{name}.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to delete a list of asset.' })

export type BatchDeleteAssetsRequest = z.infer<typeof BatchDeleteAssetsRequestSchema>

export const UpdateAssetRequestSchema = z
  .object({
    asset: AssetSchema.meta({
      description: 'Required. The resource being updated.',
    }).exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      })
      .exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'Required. Field mask is used to specify the fields to be overwritten in the `Asset` resource by the update. The values specified in the `update_mask` field are relative to the resource, not the full request. A field will be overwritten if it is in the mask. A single * value in the mask lets you to overwrite all fields.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to update an asset.' })

export type UpdateAssetRequest = z.infer<typeof UpdateAssetRequestSchema>

export const BatchUpdateAssetsRequestSchema = z
  .object({
    requests: z
      .array(UpdateAssetRequestSchema)
      .meta({
        description:
          'Required. The request message specifying the resources to update. A maximum of 1000 assets can be modified in a batch.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to update a list of assets.' })

export type BatchUpdateAssetsRequest = z.infer<typeof BatchUpdateAssetsRequestSchema>

export const BatchUpdateAssetsResponseSchema = z
  .object({
    assets: z
      .array(AssetSchema)
      .meta({
        description:
          'Update asset content. The content only includes values after field mask being applied.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for updating a list of assets.' })

export type BatchUpdateAssetsResponse = z.infer<typeof BatchUpdateAssetsResponseSchema>

export const CancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type CancelOperationRequest = z.infer<typeof CancelOperationRequestSchema>

export const MachineSeriesSchema = z
  .object({
    code: z
      .string()
      .meta({
        description:
          'Code to identify a Compute Engine machine series. Consult https://cloud.google.com/compute/docs/machine-resource#machine_type_comparison for more details on the available series.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Compute Engine machine series.' })

export type MachineSeries = z.infer<typeof MachineSeriesSchema>

export const MachinePreferencesSchema = z
  .object({
    allowedMachineSeries: z
      .array(MachineSeriesSchema)
      .meta({
        description:
          'Compute Engine machine series to consider for insights and recommendations. If empty, no restriction is applied on the machine series.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The type of machines to consider when calculating virtual machine migration insights and recommendations. Not all machine types are available in all zones and regions.',
  })

export type MachinePreferences = z.infer<typeof MachinePreferencesSchema>

export const ComputeEnginePreferencesSchema = z
  .object({
    licenseType: z
      .enum([
        'LICENSE_TYPE_UNSPECIFIED',
        'LICENSE_TYPE_DEFAULT',
        'LICENSE_TYPE_BRING_YOUR_OWN_LICENSE',
      ])
      .meta({
        description:
          'License type to consider when calculating costs for virtual machine insights and recommendations. If unspecified, costs are calculated based on the default licensing plan.',
      })
      .exactOptional(),
    machinePreferences: MachinePreferencesSchema.meta({
      description: 'Preferences concerning the machine types to consider on Compute Engine.',
    }).exactOptional(),
    persistentDiskType: z
      .enum([
        'PERSISTENT_DISK_TYPE_UNSPECIFIED',
        'PERSISTENT_DISK_TYPE_STANDARD',
        'PERSISTENT_DISK_TYPE_BALANCED',
        'PERSISTENT_DISK_TYPE_SSD',
      ])
      .meta({
        description:
          'Persistent disk type to use. If unspecified (default), all types are considered, based on available usage data.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The user preferences relating to Compute Engine target platform.' })

export type ComputeEnginePreferences = z.infer<typeof ComputeEnginePreferencesSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const ImportErrorSchema = z
  .object({
    errorDetails: z.string().meta({ description: 'The error information.' }).exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'ERROR', 'WARNING', 'INFO'])
      .meta({ description: 'The severity of the error.' })
      .exactOptional(),
  })
  .meta({
    description: 'A resource that reports the errors encountered while processing an import job.',
  })

export type ImportError = z.infer<typeof ImportErrorSchema>

export const ImportRowErrorSchema = z
  .object({
    errors: z
      .array(ImportErrorSchema)
      .meta({ description: 'The list of errors detected in the row.' })
      .exactOptional(),
    rowNumber: z
      .int32()
      .meta({ description: 'The row number where the error was detected.' })
      .exactOptional(),
    vmName: z.string().meta({ description: 'The name of the VM in the row.' }).exactOptional(),
    vmUuid: z.string().meta({ description: 'The VM UUID.' }).exactOptional(),
  })
  .meta({ description: 'A resource that reports the import job errors at row level.' })

export type ImportRowError = z.infer<typeof ImportRowErrorSchema>

export const FileValidationReportSchema = z
  .object({
    fileErrors: z
      .array(ImportErrorSchema)
      .meta({ description: 'List of file level errors.' })
      .exactOptional(),
    fileName: z.string().meta({ description: 'The name of the file.' }).exactOptional(),
    partialReport: z
      .boolean()
      .meta({
        description: 'Flag indicating that processing was aborted due to maximum number of errors.',
      })
      .exactOptional(),
    rowErrors: z
      .array(ImportRowErrorSchema)
      .meta({ description: 'Partial list of rows that encountered validation error.' })
      .exactOptional(),
  })
  .meta({
    description: 'A resource that aggregates the validation errors found in an import job file.',
  })

export type FileValidationReport = z.infer<typeof FileValidationReportSchema>

export const ValidationReportSchema = z
  .object({
    fileValidations: z
      .array(FileValidationReportSchema)
      .meta({ description: 'List of errors found in files.' })
      .exactOptional(),
    jobErrors: z
      .array(ImportErrorSchema)
      .meta({ description: 'List of job level errors.' })
      .exactOptional(),
  })
  .meta({ description: 'A resource that aggregates errors across import job files.' })

export type ValidationReport = z.infer<typeof ValidationReportSchema>

export const ExecutionReportSchema = z
  .object({
    executionErrors: ValidationReportSchema.meta({
      description: 'Validation errors encountered during the execution of the import job.',
    }).exactOptional(),
    framesReported: z
      .int32()
      .meta({ description: 'Total number of asset frames reported for the import job.' })
      .exactOptional(),
    jobErrors: z
      .array(ImportErrorSchema)
      .meta({
        description:
          'List of job-level errors. Deprecated, use the job errors under execution_errors instead.',
      })
      .exactOptional(),
    totalRowsCount: z
      .int32()
      .meta({ description: 'Total number of rows in the import job.' })
      .exactOptional(),
  })
  .meta({ description: 'A resource that reports result of the import job execution.' })

export type ExecutionReport = z.infer<typeof ExecutionReportSchema>

export const FramesSchema = z
  .object({
    framesData: z
      .array(AssetFrameSchema)
      .meta({ description: 'A repeated field of asset data.' })
      .exactOptional(),
  })
  .meta({ description: 'Collection of frame data.' })

export type Frames = z.infer<typeof FramesSchema>

export const GCSPayloadInfoSchema = z
  .object({
    format: z
      .enum([
        'IMPORT_JOB_FORMAT_UNSPECIFIED',
        'IMPORT_JOB_FORMAT_CMDB',
        'IMPORT_JOB_FORMAT_RVTOOLS_XLSX',
        'IMPORT_JOB_FORMAT_RVTOOLS_CSV',
        'IMPORT_JOB_FORMAT_EXPORTED_AWS_CSV',
        'IMPORT_JOB_FORMAT_EXPORTED_AZURE_CSV',
        'IMPORT_JOB_FORMAT_MANUAL_CSV',
      ])
      .meta({ description: 'The import job format.' })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'The payload path in Google Cloud Storage.' })
      .exactOptional(),
  })
  .meta({ description: 'A resource that represents a payload hosted on Google Cloud Storage.' })

export type GCSPayloadInfo = z.infer<typeof GCSPayloadInfoSchema>

export const GroupSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when the group was created.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the resource.' })
      .exactOptional(),
    displayName: z.string().meta({ description: 'User-friendly display name.' }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels as key value pairs.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The name of the group.', readOnly: true })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when the group was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A resource that represents an asset group. The purpose of an asset group is to bundle a set of assets that have something in common, while allowing users to add annotations to the group. An asset can belong to multiple groups.',
  })

export type Group = z.infer<typeof GroupSchema>

export const UploadFileInfoSchema = z
  .object({
    headers: z
      .record(z.string(), z.string())
      .meta({
        description: 'Output only. The headers that were used to sign the URL.',
        readOnly: true,
      })
      .exactOptional(),
    signedUri: z
      .string()
      .meta({ description: 'Output only. Upload URI for the file.', readOnly: true })
      .exactOptional(),
    uri: z
      .string()
      .meta({ description: 'Output only. Upload URI for the file.', readOnly: true })
      .exactOptional(),
    uriExpirationTime: z
      .string()
      .meta({ description: 'Output only. Expiration time of the upload URI.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A resource that contains a URI to which a data file can be uploaded.' })

export type UploadFileInfo = z.infer<typeof UploadFileInfoSchema>

export const ImportDataFileSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when the file was created.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'User-friendly display name. Maximum length is 63 characters.' })
      .exactOptional(),
    format: z
      .enum([
        'IMPORT_JOB_FORMAT_UNSPECIFIED',
        'IMPORT_JOB_FORMAT_CMDB',
        'IMPORT_JOB_FORMAT_RVTOOLS_XLSX',
        'IMPORT_JOB_FORMAT_RVTOOLS_CSV',
        'IMPORT_JOB_FORMAT_EXPORTED_AWS_CSV',
        'IMPORT_JOB_FORMAT_EXPORTED_AZURE_CSV',
        'IMPORT_JOB_FORMAT_MANUAL_CSV',
      ])
      .meta({ description: 'Required. The payload format.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The name of the file.', readOnly: true })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE'])
      .meta({ description: 'Output only. The state of the import data file.', readOnly: true })
      .exactOptional(),
    uploadFileInfo: UploadFileInfoSchema.meta({
      description: 'Information about a file that is uploaded to a storage service.',
    }).exactOptional(),
  })
  .meta({ description: 'A resource that represents a payload file in an import job.' })

export type ImportDataFile = z.infer<typeof ImportDataFileSchema>

export const PayloadFileSchema = z
  .object({
    data: z.string().meta({ description: 'The file data.' }).exactOptional(),
    name: z.string().meta({ description: 'The file name.' }).exactOptional(),
  })
  .meta({ description: 'Payload file for inline import job payload.' })

export type PayloadFile = z.infer<typeof PayloadFileSchema>

export const InlinePayloadInfoSchema = z
  .object({
    format: z
      .enum([
        'IMPORT_JOB_FORMAT_UNSPECIFIED',
        'IMPORT_JOB_FORMAT_CMDB',
        'IMPORT_JOB_FORMAT_RVTOOLS_XLSX',
        'IMPORT_JOB_FORMAT_RVTOOLS_CSV',
        'IMPORT_JOB_FORMAT_EXPORTED_AWS_CSV',
        'IMPORT_JOB_FORMAT_EXPORTED_AZURE_CSV',
        'IMPORT_JOB_FORMAT_MANUAL_CSV',
      ])
      .meta({ description: 'The import job format.' })
      .exactOptional(),
    payload: z
      .array(PayloadFileSchema)
      .meta({ description: 'List of payload files.' })
      .exactOptional(),
  })
  .meta({ description: 'A resource that represents the inline import job payload.' })

export type InlinePayloadInfo = z.infer<typeof InlinePayloadInfoSchema>

export const ImportJobSchema = z
  .object({
    assetSource: z
      .string()
      .meta({ description: 'Required. Reference to a source.' })
      .exactOptional(),
    completeTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when the import job was completed.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when the import job was created.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'User-friendly display name. Maximum length is 63 characters.' })
      .exactOptional(),
    executionReport: ExecutionReportSchema.meta({
      description: 'Output only. The report with the results of running the import job.',
      readOnly: true,
    }).exactOptional(),
    gcsPayload: GCSPayloadInfoSchema.meta({
      description: 'The payload is in Google Cloud Storage.',
    }).exactOptional(),
    inlinePayload: InlinePayloadInfoSchema.meta({
      description: 'The payload is included in the request, mainly used for small import jobs.',
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels as key value pairs.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The full name of the import job.', readOnly: true })
      .exactOptional(),
    state: z
      .enum([
        'IMPORT_JOB_STATE_UNSPECIFIED',
        'IMPORT_JOB_STATE_PENDING',
        'IMPORT_JOB_STATE_RUNNING',
        'IMPORT_JOB_STATE_COMPLETED',
        'IMPORT_JOB_STATE_FAILED',
        'IMPORT_JOB_STATE_VALIDATING',
        'IMPORT_JOB_STATE_FAILED_VALIDATION',
        'IMPORT_JOB_STATE_READY',
      ])
      .meta({ description: 'Output only. The state of the import job.', readOnly: true })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when the import job was last updated.',
        readOnly: true,
      })
      .exactOptional(),
    validationReport: ValidationReportSchema.meta({
      description: 'Output only. The report with the validation results of the import job.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'A resource that represents the background job that imports asset frames.' })

export type ImportJob = z.infer<typeof ImportJobSchema>

export const ListAssetsResponseSchema = z
  .object({
    assets: z.array(AssetSchema).meta({ description: 'A list of assets.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token identifying a page of results the server should return.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for listing assets.' })

export type ListAssetsResponse = z.infer<typeof ListAssetsResponseSchema>

export const ListGroupsResponseSchema = z
  .object({
    groups: z.array(GroupSchema).meta({ description: 'The list of Group' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token identifying a page of results the server should return.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'A response for listing groups.' })

export type ListGroupsResponse = z.infer<typeof ListGroupsResponseSchema>

export const ListImportDataFilesResponseSchema = z
  .object({
    importDataFiles: z
      .array(ImportDataFileSchema)
      .meta({ description: 'The list of import data files.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for listing payload files of an import job.' })

export type ListImportDataFilesResponse = z.infer<typeof ListImportDataFilesResponseSchema>

export const ListImportJobsResponseSchema = z
  .object({
    importJobs: z
      .array(ImportJobSchema)
      .meta({ description: 'The list of import jobs.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token identifying a page of results the server should return.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'A response for listing import jobs.' })

export type ListImportJobsResponse = z.infer<typeof ListImportJobsResponseSchema>

export const LocationSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'The canonical id for this location. For example: `"us-east1"`.' })
      .exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = z.infer<typeof LocationSchema>

export const ListLocationsResponseSchema = z
  .object({
    locations: z
      .array(LocationSchema)
      .meta({
        description: 'A list of locations that matches the specified filter in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = z.infer<typeof ListLocationsResponseSchema>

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

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const ListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const RegionPreferencesSchema = z
  .object({
    preferredRegions: z
      .array(z.string())
      .meta({
        description:
          'A list of preferred regions, ordered by the most preferred region first. Set only valid Google Cloud region names. See https://cloud.google.com/compute/docs/regions-zones for available regions.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The user preferences relating to target regions.' })

export type RegionPreferences = z.infer<typeof RegionPreferencesSchema>

export const VirtualMachinePreferencesSchema = z
  .object({
    commitmentPlan: z
      .enum([
        'COMMITMENT_PLAN_UNSPECIFIED',
        'COMMITMENT_PLAN_NONE',
        'COMMITMENT_PLAN_ONE_YEAR',
        'COMMITMENT_PLAN_THREE_YEARS',
      ])
      .meta({
        description:
          'Commitment plan to consider when calculating costs for virtual machine insights and recommendations. If you are unsure which value to set, a 3 year commitment plan is often a good value to start with.',
      })
      .exactOptional(),
    computeEnginePreferences: ComputeEnginePreferencesSchema.meta({
      description:
        'Compute Engine preferences concern insights and recommendations for Compute Engine target.',
    }).exactOptional(),
    regionPreferences: RegionPreferencesSchema.meta({
      description:
        'Region preferences for assets using this preference set. If you are unsure which value to set, the migration service API region is often a good value to start with.',
    }).exactOptional(),
    sizingOptimizationStrategy: z
      .enum([
        'SIZING_OPTIMIZATION_STRATEGY_UNSPECIFIED',
        'SIZING_OPTIMIZATION_STRATEGY_SAME_AS_SOURCE',
        'SIZING_OPTIMIZATION_STRATEGY_MODERATE',
        'SIZING_OPTIMIZATION_STRATEGY_AGGRESSIVE',
      ])
      .meta({
        description:
          'Sizing optimization strategy specifies the preferred strategy used when extrapolating usage data to calculate insights and recommendations for a virtual machine. If you are unsure which value to set, a moderate sizing optimization strategy is often a good value to start with.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'VirtualMachinePreferences enables you to create sets of assumptions, for example, a geographical location and pricing track, for your migrated virtual machines. The set of preferences influence recommendations for migrating virtual machine assets.',
  })

export type VirtualMachinePreferences = z.infer<typeof VirtualMachinePreferencesSchema>

export const PreferenceSetSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when the preference set was created.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A description of the preference set.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'User-friendly display name. Maximum length is 63 characters.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. Name of the preference set.', readOnly: true })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when the preference set was last updated.',
        readOnly: true,
      })
      .exactOptional(),
    virtualMachinePreferences: VirtualMachinePreferencesSchema.meta({
      description: 'A set of preferences that applies to all virtual machines in the context.',
    }).exactOptional(),
  })
  .meta({ description: 'The preferences that apply to all assets in a given context.' })

export type PreferenceSet = z.infer<typeof PreferenceSetSchema>

export const ListPreferenceSetsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'A token identifying a page of results the server should return.' })
      .exactOptional(),
    preferenceSets: z
      .array(PreferenceSetSchema)
      .meta({ description: 'The list of PreferenceSets' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for listing preference sets.' })

export type ListPreferenceSetsResponse = z.infer<typeof ListPreferenceSetsResponseSchema>

export const ReportConfigGroupPreferenceSetAssignmentSchema = z
  .object({
    group: z.string().meta({ description: 'Required. Name of the group.' }).exactOptional(),
    preferenceSet: z
      .string()
      .meta({ description: 'Required. Name of the Preference Set.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a combination of a group with a preference set.' })

export type ReportConfigGroupPreferenceSetAssignment = z.infer<
  typeof ReportConfigGroupPreferenceSetAssignmentSchema
>

export const ReportConfigSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when the resource was created.',
        readOnly: true,
      })
      .exactOptional(),
    description: z.string().meta({ description: 'Free-text description.' }).exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'User-friendly display name. Maximum length is 63 characters.' })
      .exactOptional(),
    groupPreferencesetAssignments: z
      .array(ReportConfigGroupPreferenceSetAssignmentSchema)
      .meta({ description: 'Required. Collection of combinations of groups and preference sets.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. Name of resource.', readOnly: true })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when the resource was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'The groups and associated preference sets on which we can generate reports.',
  })

export type ReportConfig = z.infer<typeof ReportConfigSchema>

export const ListReportConfigsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'A token identifying a page of results the server should return.' })
      .exactOptional(),
    reportConfigs: z
      .array(ReportConfigSchema)
      .meta({ description: 'A list of report configs.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for listing report configs.' })

export type ListReportConfigsResponse = z.infer<typeof ListReportConfigsResponseSchema>

export const ReportSummaryChartDataDataPointSchema = z
  .object({
    label: z
      .string()
      .meta({ description: 'The X-axis label for this data point.' })
      .exactOptional(),
    value: z
      .number()
      .meta({ description: 'The Y-axis value for this data point.' })
      .exactOptional(),
  })
  .meta({ description: 'Describes a single data point in the Chart.' })

export type ReportSummaryChartDataDataPoint = z.infer<typeof ReportSummaryChartDataDataPointSchema>

export const ReportSummaryChartDataSchema = z
  .object({
    dataPoints: z
      .array(ReportSummaryChartDataDataPointSchema)
      .meta({
        description:
          'Each data point in the chart is represented as a name-value pair with the name being the x-axis label, and the value being the y-axis value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes a collection of data points rendered as a Chart.' })

export type ReportSummaryChartData = z.infer<typeof ReportSummaryChartDataSchema>

export const ReportSummaryHistogramChartDataBucketSchema = z
  .object({
    count: z.string().meta({ description: 'Count of items in the bucket.' }).exactOptional(),
    lowerBound: z.string().meta({ description: 'Lower bound - inclusive.' }).exactOptional(),
    upperBound: z.string().meta({ description: 'Upper bound - exclusive.' }).exactOptional(),
  })
  .meta({
    description:
      'A histogram bucket with a lower and upper bound, and a count of items with a field value between those bounds. The lower bound is inclusive and the upper bound is exclusive. Lower bound may be -infinity and upper bound may be infinity.',
  })

export type ReportSummaryHistogramChartDataBucket = z.infer<
  typeof ReportSummaryHistogramChartDataBucketSchema
>

export const ReportSummaryHistogramChartDataSchema = z
  .object({
    buckets: z
      .array(ReportSummaryHistogramChartDataBucketSchema)
      .meta({
        description:
          'Buckets in the histogram. There will be `n+1` buckets matching `n` lower bounds in the request. The first bucket will be from -infinity to the first bound. Subsequent buckets will be between one bound and the next. The final bucket will be from the final bound to infinity.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Histogram Chart shows a distribution of values into buckets, showing a count of values which fall into a bucket.',
  })

export type ReportSummaryHistogramChartData = z.infer<typeof ReportSummaryHistogramChartDataSchema>

export const ReportSummaryUtilizationChartDataSchema = z
  .object({
    free: z
      .string()
      .meta({ description: 'Aggregate value which falls into the "Free" bucket.' })
      .exactOptional(),
    used: z
      .string()
      .meta({ description: 'Aggregate value which falls into the "Used" bucket.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Utilization Chart is a specific type of visualization which displays a metric classified into "Used" and "Free" buckets.',
  })

export type ReportSummaryUtilizationChartData = z.infer<
  typeof ReportSummaryUtilizationChartDataSchema
>

export const ReportSummaryAssetAggregateStatsSchema = z
  .object({
    assetAge: ReportSummaryChartDataSchema.meta({
      description: 'Count of assets grouped by age.',
    }).exactOptional(),
    coreCountHistogram: ReportSummaryHistogramChartDataSchema.meta({
      description: 'Histogram showing a distribution of CPU core counts.',
    }).exactOptional(),
    memoryBytesHistogram: ReportSummaryHistogramChartDataSchema.meta({
      description: 'Histogram showing a distribution of memory sizes.',
    }).exactOptional(),
    memoryUtilization: ReportSummaryChartDataSchema.meta({
      description: 'Total memory split into Used/Free buckets.',
    }).exactOptional(),
    memoryUtilizationChart: ReportSummaryUtilizationChartDataSchema.meta({
      description: 'Total memory split into Used/Free buckets.',
    }).exactOptional(),
    operatingSystem: ReportSummaryChartDataSchema.meta({
      description: 'Count of assets grouped by Operating System families.',
    }).exactOptional(),
    storageBytesHistogram: ReportSummaryHistogramChartDataSchema.meta({
      description: 'Histogram showing a distribution of memory sizes.',
    }).exactOptional(),
    storageUtilization: ReportSummaryChartDataSchema.meta({
      description: 'Total storage split into Used/Free buckets.',
    }).exactOptional(),
    storageUtilizationChart: ReportSummaryUtilizationChartDataSchema.meta({
      description: 'Total memory split into Used/Free buckets.',
    }).exactOptional(),
    totalAssets: z
      .string()
      .meta({ description: 'Count of the number of unique assets in this collection.' })
      .exactOptional(),
    totalCores: z
      .string()
      .meta({ description: 'Sum of the CPU core count of all the assets in this collection.' })
      .exactOptional(),
    totalMemoryBytes: z
      .string()
      .meta({ description: 'Sum of the memory in bytes of all the assets in this collection.' })
      .exactOptional(),
    totalStorageBytes: z
      .string()
      .meta({
        description: 'Sum of persistent storage in bytes of all the assets in this collection.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Aggregate statistics for a collection of assets.' })

export type ReportSummaryAssetAggregateStats = z.infer<
  typeof ReportSummaryAssetAggregateStatsSchema
>

export const ReportSummaryMachineSeriesAllocationSchema = z
  .object({
    allocatedAssetCount: z
      .string()
      .meta({ description: 'Count of assets allocated to this machine series.' })
      .exactOptional(),
    machineSeries: MachineSeriesSchema.meta({
      description: 'The Machine Series (e.g. "E2", "N2")',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents a data point tracking the count of assets allocated for a specific Machine Series.',
  })

export type ReportSummaryMachineSeriesAllocation = z.infer<
  typeof ReportSummaryMachineSeriesAllocationSchema
>

export const ReportSummaryMachineFindingSchema = z
  .object({
    allocatedAssetCount: z
      .string()
      .meta({ description: 'Count of assets which were allocated.' })
      .exactOptional(),
    allocatedDiskTypes: z
      .array(
        z.enum([
          'PERSISTENT_DISK_TYPE_UNSPECIFIED',
          'PERSISTENT_DISK_TYPE_STANDARD',
          'PERSISTENT_DISK_TYPE_BALANCED',
          'PERSISTENT_DISK_TYPE_SSD',
        ]),
      )
      .meta({ description: 'Set of disk types allocated to assets.' })
      .exactOptional(),
    allocatedRegions: z
      .array(z.string())
      .meta({ description: 'Set of regions in which the assets were allocated.' })
      .exactOptional(),
    machineSeriesAllocations: z
      .array(ReportSummaryMachineSeriesAllocationSchema)
      .meta({ description: 'Distribution of assets based on the Machine Series.' })
      .exactOptional(),
  })
  .meta({
    description: 'A set of findings that applies to assets of type Virtual/Physical Machine.',
  })

export type ReportSummaryMachineFinding = z.infer<typeof ReportSummaryMachineFindingSchema>

export const MoneySchema = z
  .object({
    currencyCode: z
      .string()
      .meta({ description: 'The three-letter currency code defined in ISO 4217.' })
      .exactOptional(),
    nanos: z
      .int32()
      .meta({
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      })
      .exactOptional(),
    units: z
      .string()
      .meta({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents an amount of money with its currency type.' })

export type Money = z.infer<typeof MoneySchema>

export const ReportSummaryGroupPreferenceSetFindingSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Description for the Preference Set.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Display Name of the Preference Set' })
      .exactOptional(),
    machineFinding: ReportSummaryMachineFindingSchema.meta({
      description: 'A set of findings that applies to all machines in the input.',
    }).exactOptional(),
    machinePreferences: VirtualMachinePreferencesSchema.meta({
      description: 'A set of preferences that applies to all machines in the context.',
    }).exactOptional(),
    monthlyCostCompute: MoneySchema.meta({
      description: 'Compute monthly cost for this preference set.',
    }).exactOptional(),
    monthlyCostNetworkEgress: MoneySchema.meta({
      description: 'Network Egress monthly cost for this preference set.',
    }).exactOptional(),
    monthlyCostOsLicense: MoneySchema.meta({
      description: 'Licensing monthly cost for this preference set.',
    }).exactOptional(),
    monthlyCostOther: MoneySchema.meta({
      description: 'Miscellaneous monthly cost for this preference set.',
    }).exactOptional(),
    monthlyCostStorage: MoneySchema.meta({
      description: 'Storage monthly cost for this preference set.',
    }).exactOptional(),
    monthlyCostTotal: MoneySchema.meta({
      description: 'Total monthly cost for this preference set.',
    }).exactOptional(),
    preferredRegion: z
      .string()
      .meta({ description: 'Target region for this Preference Set' })
      .exactOptional(),
    pricingTrack: z
      .string()
      .meta({ description: 'Text describing the pricing track specified for this Preference Set' })
      .exactOptional(),
    topPriority: z
      .string()
      .meta({
        description: 'Text describing the business priority specified for this Preference Set',
      })
      .exactOptional(),
  })
  .meta({ description: 'Summary Findings for a specific Group/PreferenceSet combination.' })

export type ReportSummaryGroupPreferenceSetFinding = z.infer<
  typeof ReportSummaryGroupPreferenceSetFindingSchema
>

export const ReportSummaryGroupFindingSchema = z
  .object({
    assetAggregateStats: ReportSummaryAssetAggregateStatsSchema.meta({
      description: 'Summary statistics for all the assets in this group.',
    }).exactOptional(),
    description: z.string().meta({ description: 'Description for the Group.' }).exactOptional(),
    displayName: z.string().meta({ description: 'Display Name for the Group.' }).exactOptional(),
    overlappingAssetCount: z
      .string()
      .meta({
        description:
          'Count of the number of assets in this group which are also included in another group within the same report.',
      })
      .exactOptional(),
    preferenceSetFindings: z
      .array(ReportSummaryGroupPreferenceSetFindingSchema)
      .meta({ description: 'Findings for each of the PreferenceSets for this group.' })
      .exactOptional(),
  })
  .meta({ description: 'Summary Findings for a specific Group.' })

export type ReportSummaryGroupFinding = z.infer<typeof ReportSummaryGroupFindingSchema>

export const ReportSummarySchema = z
  .object({
    allAssetsStats: ReportSummaryAssetAggregateStatsSchema.meta({
      description: 'Aggregate statistics for all the assets across all the groups.',
    }).exactOptional(),
    groupFindings: z
      .array(ReportSummaryGroupFindingSchema)
      .meta({ description: 'Findings for each Group included in this report.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the Summary view of a Report, which contains aggregated values for all the groups and preference sets included in this Report.',
  })

export type ReportSummary = z.infer<typeof ReportSummarySchema>

export const ReportSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. Creation timestamp.', readOnly: true })
      .exactOptional(),
    description: z.string().meta({ description: 'Free-text description.' }).exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'User-friendly display name. Maximum length is 63 characters.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. Name of resource.', readOnly: true })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'PENDING', 'SUCCEEDED', 'FAILED'])
      .meta({ description: 'Report creation state.' })
      .exactOptional(),
    summary: ReportSummarySchema.meta({
      description: 'Output only. Summary view of the Report.',
      readOnly: true,
    }).exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'TOTAL_COST_OF_OWNERSHIP'])
      .meta({ description: 'Report type.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. Last update timestamp.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Report represents a point-in-time rendering of the ReportConfig results.' })

export type Report = z.infer<typeof ReportSchema>

export const ListReportsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'A token identifying a page of results the server should return.' })
      .exactOptional(),
    reports: z.array(ReportSchema).meta({ description: 'The list of Reports.' }).exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for listing Reports.' })

export type ListReportsResponse = z.infer<typeof ListReportsResponseSchema>

export const SourceSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when the source was created.',
        readOnly: true,
      })
      .exactOptional(),
    description: z.string().meta({ description: 'Free-text description.' }).exactOptional(),
    displayName: z.string().meta({ description: 'User-friendly display name.' }).exactOptional(),
    isManaged: z
      .boolean()
      .meta({ description: 'If `true`, the source is managed by other service(s).' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The full name of the source.', readOnly: true })
      .exactOptional(),
    pendingFrameCount: z
      .int32()
      .meta({
        description: 'Output only. Number of frames that are still being processed.',
        readOnly: true,
      })
      .exactOptional(),
    priority: z
      .int32()
      .meta({
        description:
          'The information confidence of the source. The higher the value, the higher the confidence.',
      })
      .exactOptional(),
    type: z
      .enum([
        'SOURCE_TYPE_UNKNOWN',
        'SOURCE_TYPE_UPLOAD',
        'SOURCE_TYPE_GUEST_OS_SCAN',
        'SOURCE_TYPE_INVENTORY_SCAN',
        'SOURCE_TYPE_CUSTOM',
      ])
      .meta({ description: 'Data source type.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when the source was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Source represents an object from which asset information is streamed to Migration Center.',
  })

export type Source = z.infer<typeof SourceSchema>

export const ListSourcesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'A token identifying a page of results the server should return.' })
      .exactOptional(),
    sources: z.array(SourceSchema).meta({ description: 'The list of sources.' }).exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for listing sources.' })

export type ListSourcesResponse = z.infer<typeof ListSourcesResponseSchema>

export const OperationMetadataSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    requestedCancellation: z
      .boolean()
      .meta({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      })
      .exactOptional(),
    statusMessage: z
      .string()
      .meta({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      })
      .exactOptional(),
    verb: z
      .string()
      .meta({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the metadata of the long-running operation.' })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

export const RemoveAssetsFromGroupRequestSchema = z
  .object({
    allowMissing: z
      .boolean()
      .meta({
        description:
          'Optional. When this value is set to `false` and one of the given assets is not an existing member of the group, the operation fails with a `Not Found` error. When set to `true` this situation is silently ignored by the server. Default value is `false`.',
      })
      .exactOptional(),
    assets: AssetListSchema.meta({
      description:
        'Required. List of assets to be removed. The maximum number of assets that can be removed in a single request is 1000.',
    }).exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to remove assets from a group.' })

export type RemoveAssetsFromGroupRequest = z.infer<typeof RemoveAssetsFromGroupRequestSchema>

export const ReportAssetFramesResponseSchema = z
  .object({})
  .meta({ description: 'A response to a call to `ReportAssetFrame`.' })

export type ReportAssetFramesResponse = z.infer<typeof ReportAssetFramesResponseSchema>

export const RunImportJobRequestSchema = z
  .object({
    requestId: z
      .string()
      .meta({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to run an import job.' })

export type RunImportJobRequest = z.infer<typeof RunImportJobRequestSchema>

export const SettingsSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Output only. The name of the resource.', readOnly: true })
      .exactOptional(),
    preferenceSet: z
      .string()
      .meta({ description: 'The preference set used by default for a project.' })
      .exactOptional(),
  })
  .meta({ description: 'Describes the Migration Center settings related to the project.' })

export type Settings = z.infer<typeof SettingsSchema>

export const ValidateImportJobRequestSchema = z
  .object({
    requestId: z
      .string()
      .meta({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to validate an import job.' })

export type ValidateImportJobRequest = z.infer<typeof ValidateImportJobRequestSchema>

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
  param: z.object({ group: z.string() }),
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
  json: AddAssetsToGroupRequestSchema,
  response: OperationSchema,
})

export const postV1alpha1GroupRemoveAssetsHandler = defineHandler({
  param: z.object({ group: z.string() }),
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
  json: RemoveAssetsFromGroupRequestSchema,
  response: OperationSchema,
})

export const getV1alpha1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
      .enum([
        'REPORT_VIEW_UNSPECIFIED',
        'REPORT_VIEW_BASIC',
        'REPORT_VIEW_FULL',
        'REPORT_VIEW_STANDARD',
      ])
      .exactOptional(),
  }),
  response: SourceSchema,
})

export const deleteV1alpha1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
    requestId: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const patchV1alpha1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
    requestId: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: SourceSchema,
  response: OperationSchema,
})

export const getV1alpha1NameLocationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListLocationsResponseSchema,
})

export const getV1alpha1NameOperationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListOperationsResponseSchema,
})

export const postV1alpha1NameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const postV1alpha1NameRunHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  json: RunImportJobRequestSchema,
  response: OperationSchema,
})

export const postV1alpha1NameValidateHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  json: ValidateImportJobRequestSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentAssetsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z
      .enum([
        'ASSET_VIEW_UNSPECIFIED',
        'ASSET_VIEW_BASIC',
        'ASSET_VIEW_FULL',
        'ASSET_VIEW_STANDARD',
      ])
      .exactOptional(),
  }),
  response: ListAssetsResponseSchema,
})

export const postV1alpha1ParentAssetsAggregateValuesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  json: AggregateAssetsValuesRequestSchema,
  response: AggregateAssetsValuesResponseSchema,
})

export const postV1alpha1ParentAssetsBatchDeleteHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  json: BatchDeleteAssetsRequestSchema,
  response: EmptySchema,
})

export const postV1alpha1ParentAssetsBatchUpdateHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  json: BatchUpdateAssetsRequestSchema,
  response: BatchUpdateAssetsResponseSchema,
})

export const postV1alpha1ParentAssetsReportAssetFramesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    source: z.string().exactOptional(),
  }),
  json: FramesSchema,
  response: ReportAssetFramesResponseSchema,
})

export const getV1alpha1ParentGroupsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListGroupsResponseSchema,
})

export const postV1alpha1ParentGroupsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    groupId: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: GroupSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentImportDataFilesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListImportDataFilesResponseSchema,
})

export const postV1alpha1ParentImportDataFilesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    importDataFileId: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: ImportDataFileSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentImportJobsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z
      .enum(['IMPORT_JOB_VIEW_UNSPECIFIED', 'IMPORT_JOB_VIEW_BASIC', 'IMPORT_JOB_VIEW_FULL'])
      .exactOptional(),
  }),
  response: ListImportJobsResponseSchema,
})

export const postV1alpha1ParentImportJobsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    importJobId: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: ImportJobSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentPreferenceSetsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListPreferenceSetsResponseSchema,
})

export const postV1alpha1ParentPreferenceSetsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    preferenceSetId: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: PreferenceSetSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentReportConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListReportConfigsResponseSchema,
})

export const postV1alpha1ParentReportConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    reportConfigId: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: ReportConfigSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentReportsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z
      .enum([
        'REPORT_VIEW_UNSPECIFIED',
        'REPORT_VIEW_BASIC',
        'REPORT_VIEW_FULL',
        'REPORT_VIEW_STANDARD',
      ])
      .exactOptional(),
  }),
  response: ListReportsResponseSchema,
})

export const postV1alpha1ParentReportsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    reportId: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: ReportSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentSourcesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListSourcesResponseSchema,
})

export const postV1alpha1ParentSourcesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    requestId: z.string().exactOptional(),
    sourceId: z.string().exactOptional(),
  }),
  json: SourceSchema,
  response: OperationSchema,
})
