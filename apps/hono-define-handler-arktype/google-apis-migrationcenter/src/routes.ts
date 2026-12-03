import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AssetListSchema = type({
  'assetIds?': type('string[]').describe('Required. A list of asset IDs'),
}).describe('Lists the asset IDs of all assets.')

export type AssetList = typeof AssetListSchema.infer

export const AddAssetsToGroupRequestSchema = type({
  'allowExisting?': type('boolean').describe(
    'Optional. When this value is set to `false` and one of the given assets is already an existing member of the group, the operation fails with an `Already Exists` error. When set to `true` this situation is silently ignored by the server. Default value is `false`.',
  ),
  'assets?': AssetListSchema.describe(
    'Required. List of assets to be added. The maximum number of assets that can be added in a single request is 1000.',
  ),
  'requestId?': type('string').describe(
    'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
  ),
}).describe('A request to add assets to a group.')

export type AddAssetsToGroupRequest = typeof AddAssetsToGroupRequestSchema.infer

export const AggregationCountSchema = type({}).describe('Object count.')

export type AggregationCount = typeof AggregationCountSchema.infer

export const AggregationFrequencySchema = type({}).describe(
  'Frequency distribution of all field values.',
)

export type AggregationFrequency = typeof AggregationFrequencySchema.infer

export const AggregationHistogramSchema = type({
  'lowerBounds?': type('number[]').describe(
    'Lower bounds of buckets. The response will contain `n+1` buckets for `n` bounds. The first bucket will count all assets for which the field value is smaller than the first bound. Subsequent buckets will count assets for which the field value is greater or equal to a lower bound and smaller than the next one. The last bucket will count assets for which the field value is greater or equal to the final lower bound. You can define up to 20 lower bounds.',
  ),
}).describe('Histogram of bucketed assets counts by field value.')

export type AggregationHistogram = typeof AggregationHistogramSchema.infer

export const AggregationSumSchema = type({}).describe('Sum of field values.')

export type AggregationSum = typeof AggregationSumSchema.infer

export const AggregationSchema = type({
  'count?': AggregationCountSchema.describe('Count the number of matching objects.'),
  'field?': type('string').describe('The name of the field on which to aggregate.'),
  'frequency?': AggregationFrequencySchema.describe(
    'Creates a frequency distribution of all field values.',
  ),
  'histogram?': AggregationHistogramSchema.describe(
    'Creates a bucketed histogram of field values.',
  ),
  'sum?': AggregationSumSchema.describe('Sum over a numeric field.'),
}).describe(
  'Message describing an aggregation. The message includes the aggregation type, parameters, and the field on which to perform the aggregation.',
)

export type Aggregation = typeof AggregationSchema.infer

export const AggregateAssetsValuesRequestSchema = type({
  'aggregations?': type(AggregationSchema)
    .array()
    .describe('Array of aggregations to perform. Up to 25 aggregations can be defined.'),
  'filter?': type('string').describe(
    'The aggregation will be performed on assets that match the provided filter.',
  ),
}).describe('A request to aggregate one or more values.')

export type AggregateAssetsValuesRequest = typeof AggregateAssetsValuesRequestSchema.infer

export const AggregationResultCountSchema = type({ 'value?': 'string' }).describe(
  'The result of a count aggregation.',
)

export type AggregationResultCount = typeof AggregationResultCountSchema.infer

export const AggregationResultFrequencySchema = type({
  'values?': type({ '[string]': 'string' }),
}).describe('The result of a frequency distribution aggregation.')

export type AggregationResultFrequency = typeof AggregationResultFrequencySchema.infer

export const AggregationResultHistogramBucketSchema = type({
  'count?': type('string').describe('Count of items in the bucket.'),
  'lowerBound?': type('number').describe('Lower bound - inclusive.'),
  'upperBound?': type('number').describe('Upper bound - exclusive.'),
}).describe(
  'A histogram bucket with a lower and upper bound, and a count of items with a field value between those bounds. The lower bound is inclusive and the upper bound is exclusive. Lower bound may be -infinity and upper bound may be infinity.',
)

export type AggregationResultHistogramBucket = typeof AggregationResultHistogramBucketSchema.infer

export const AggregationResultHistogramSchema = type({
  'buckets?': type(AggregationResultHistogramBucketSchema)
    .array()
    .describe(
      'Buckets in the histogram. There will be `n+1` buckets matching `n` lower bounds in the request. The first bucket will be from -infinity to the first bound. Subsequent buckets will be between one bound and the next. The final bucket will be from the final bound to infinity.',
    ),
}).describe('The result of a bucketed histogram aggregation.')

export type AggregationResultHistogram = typeof AggregationResultHistogramSchema.infer

export const AggregationResultSumSchema = type({ 'value?': 'number' }).describe(
  'The result of a sum aggregation.',
)

export type AggregationResultSum = typeof AggregationResultSumSchema.infer

export const AggregationResultSchema = type({
  'count?': AggregationResultCountSchema,
  'field?': 'string',
  'frequency?': AggregationResultFrequencySchema,
  'histogram?': AggregationResultHistogramSchema,
  'sum?': AggregationResultSumSchema,
}).describe('Message describing a result of an aggregation.')

export type AggregationResult = typeof AggregationResultSchema.infer

export const AggregateAssetsValuesResponseSchema = type({
  'results?': type(AggregationResultSchema).array().describe('The aggregation results.'),
}).describe('A response to a request to aggregated assets values.')

export type AggregateAssetsValuesResponse = typeof AggregateAssetsValuesResponseSchema.infer

export const ComputeEngineShapeDescriptorSchema = type({
  'logicalCoreCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of logical cores.'),
  'machineType?': type('string').describe('Compute Engine machine type.'),
  'memoryMb?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Memory in mebibytes.',
  ),
  'physicalCoreCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of physical cores.'),
  'series?': type('string').describe('Compute Engine machine series.'),
}).describe('Compute Engine target shape descriptor.')

export type ComputeEngineShapeDescriptor = typeof ComputeEngineShapeDescriptorSchema.infer

export const ComputeEngineMigrationTargetSchema = type({
  'shape?': ComputeEngineShapeDescriptorSchema.describe(
    'Description of the suggested shape for the migration target.',
  ),
}).describe('Compute engine migration target.')

export type ComputeEngineMigrationTarget = typeof ComputeEngineMigrationTargetSchema.infer

export const FitDescriptorSchema = type({
  'fitLevel?': type("'FIT_LEVEL_UNSPECIFIED' | 'FIT' | 'NO_FIT' | 'REQUIRES_EFFORT'").describe(
    'Fit level.',
  ),
}).describe('Describes the fit level of an asset for migration to a specific target.')

export type FitDescriptor = typeof FitDescriptorSchema.infer

export const GoogleKubernetesEngineMigrationTargetSchema = type({}).describe(
  'GKE migration target.',
)

export type GoogleKubernetesEngineMigrationTarget =
  typeof GoogleKubernetesEngineMigrationTargetSchema.infer

export const VmwareEngineMigrationTargetSchema = type({}).describe(
  'VMWare engine migration target.',
)

export type VmwareEngineMigrationTarget = typeof VmwareEngineMigrationTargetSchema.infer

export const MigrationInsightSchema = type({
  'computeEngineTarget?': ComputeEngineMigrationTargetSchema.describe(
    'Output only. A Google Compute Engine target.',
  ),
  'fit?': FitDescriptorSchema.describe(
    'Output only. Description of how well the asset this insight is associated with fits the proposed migration.',
  ),
  'gkeTarget?': GoogleKubernetesEngineMigrationTargetSchema.describe(
    'Output only. A Google Kubernetes Engine target.',
  ),
  'vmwareEngineTarget?': VmwareEngineMigrationTargetSchema.describe(
    'Output only. A VMWare Engine target.',
  ),
}).describe('An insight about potential migrations for an asset.')

export type MigrationInsight = typeof MigrationInsightSchema.infer

export const InsightSchema = type({
  'migrationInsight?': MigrationInsightSchema.describe(
    'Output only. An insight about potential migrations for an asset.',
  ),
}).describe('An insight about an asset.')

export type Insight = typeof InsightSchema.infer

export const InsightListSchema = type({
  'insights?': type(InsightSchema).array().describe('Output only. Insights of the list.'),
  'updateTime?': type('string').describe('Output only. Update timestamp.'),
}).describe('Message containing insights list.')

export type InsightList = typeof InsightListSchema.infer

export const DailyResourceUsageAggregationStatsSchema = type({
  'average?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average usage value.'),
  'median?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Median usage value.'),
  'ninteyFifthPercentile?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('95th percentile usage value.'),
  'peak?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Peak usage value.'),
}).describe('Statistical aggregation of samples for a single resource usage.')

export type DailyResourceUsageAggregationStats =
  typeof DailyResourceUsageAggregationStatsSchema.infer

export const DailyResourceUsageAggregationCPUSchema = type({
  'utilizationPercentage?': DailyResourceUsageAggregationStatsSchema.describe(
    'CPU utilization percentage.',
  ),
}).describe('Statistical aggregation of CPU usage.')

export type DailyResourceUsageAggregationCPU = typeof DailyResourceUsageAggregationCPUSchema.infer

export const DateSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
  ),
}).describe(
  'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
)

export type Date = typeof DateSchema.infer

export const DailyResourceUsageAggregationDiskSchema = type({
  'iops?': DailyResourceUsageAggregationStatsSchema.describe('Disk I/O operations per second.'),
}).describe('Statistical aggregation of disk usage.')

export type DailyResourceUsageAggregationDisk = typeof DailyResourceUsageAggregationDiskSchema.infer

export const DailyResourceUsageAggregationMemorySchema = type({
  'utilizationPercentage?': DailyResourceUsageAggregationStatsSchema.describe(
    'Memory utilization percentage.',
  ),
}).describe('Statistical aggregation of memory usage.')

export type DailyResourceUsageAggregationMemory =
  typeof DailyResourceUsageAggregationMemorySchema.infer

export const DailyResourceUsageAggregationNetworkSchema = type({
  'egressBps?': DailyResourceUsageAggregationStatsSchema.describe('Network egress in B/s.'),
  'ingressBps?': DailyResourceUsageAggregationStatsSchema.describe('Network ingress in B/s.'),
}).describe('Statistical aggregation of network usage.')

export type DailyResourceUsageAggregationNetwork =
  typeof DailyResourceUsageAggregationNetworkSchema.infer

export const DailyResourceUsageAggregationSchema = type({
  'cpu?': DailyResourceUsageAggregationCPUSchema.describe('CPU usage.'),
  'date?': DateSchema.describe('Aggregation date. Day boundaries are at midnight UTC.'),
  'disk?': DailyResourceUsageAggregationDiskSchema.describe('Disk usage.'),
  'memory?': DailyResourceUsageAggregationMemorySchema.describe('Memory usage.'),
  'network?': DailyResourceUsageAggregationNetworkSchema.describe('Network usage.'),
}).describe('Usage data aggregation for a single day.')

export type DailyResourceUsageAggregation = typeof DailyResourceUsageAggregationSchema.infer

export const AssetPerformanceDataSchema = type({
  'dailyResourceUsageAggregations?': type(DailyResourceUsageAggregationSchema)
    .array()
    .describe(
      'Daily resource usage aggregations. Contains all of the data available for an asset, up to the last 420 days.',
    ),
}).describe('Performance data for an asset.')

export type AssetPerformanceData = typeof AssetPerformanceDataSchema.infer

export const FstabEntrySchema = type({
  'file?': type('string').describe('The mount point for the filesystem.'),
  'freq?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Used by dump to determine which filesystems need to be dumped.',
  ),
  'mntops?': type('string').describe('Mount options associated with the filesystem.'),
  'passno?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Used by the fsck(8) program to determine the order in which filesystem checks are done at reboot time.',
  ),
  'spec?': type('string').describe('The block special device or remote filesystem to be mounted.'),
  'vfstype?': type('string').describe('The type of the filesystem.'),
}).describe('Single fstab entry.')

export type FstabEntry = typeof FstabEntrySchema.infer

export const FstabEntryListSchema = type({
  'entries?': type(FstabEntrySchema).array().describe('Fstab entries.'),
}).describe('Fstab content.')

export type FstabEntryList = typeof FstabEntryListSchema.infer

export const HostsEntrySchema = type({
  'hostNames?': type('string[]').describe('List of host names / aliases.'),
  'ip?': type('string').describe('IP (raw, IPv4/6 agnostic).'),
}).describe('Single /etc/hosts entry.')

export type HostsEntry = typeof HostsEntrySchema.infer

export const HostsEntryListSchema = type({
  'entries?': type(HostsEntrySchema).array().describe('Hosts entries.'),
}).describe('Hosts content.')

export type HostsEntryList = typeof HostsEntryListSchema.infer

export const NfsExportSchema = type({
  'exportDirectory?': type('string').describe('The directory being exported.'),
  'hosts?': type('string[]').describe('The hosts or networks to which the export is being shared.'),
}).describe('NFS export.')

export type NfsExport = typeof NfsExportSchema.infer

export const NfsExportListSchema = type({
  'entries?': type(NfsExportSchema).array().describe('NFS export entries.'),
}).describe('NFS exports.')

export type NfsExportList = typeof NfsExportListSchema.infer

export const SelinuxSchema = type({
  'enabled?': type('boolean').describe('Is SELinux enabled.'),
  'mode?': type('string').describe('SELinux mode enforcing / permissive.'),
}).describe('SELinux details.')

export type Selinux = typeof SelinuxSchema.infer

export const GuestConfigDetailsSchema = type({
  'fstab?': FstabEntryListSchema.describe('Mount list (Linux fstab).'),
  'hosts?': HostsEntryListSchema.describe('Hosts file (/etc/hosts).'),
  'issue?': type('string').describe('OS issue (typically /etc/issue in Linux).'),
  'nfsExports?': NfsExportListSchema.describe('NFS exports.'),
  'selinux?': SelinuxSchema.describe('SELinux details.'),
}).describe('Guest OS config information.')

export type GuestConfigDetails = typeof GuestConfigDetailsSchema.infer

export const GuestInstalledApplicationSchema = type({
  'name?': type('string').describe('Installed application name.'),
  'path?': type('string').describe('Source path.'),
  'time?': type('string').describe('Date application was installed.'),
  'vendor?': type('string').describe('Installed application vendor.'),
  'version?': type('string').describe('Installed application version.'),
}).describe('Guest installed application information.')

export type GuestInstalledApplication = typeof GuestInstalledApplicationSchema.infer

export const GuestInstalledApplicationListSchema = type({
  'entries?': type(GuestInstalledApplicationSchema).array().describe('Application entries.'),
}).describe('Guest installed application list.')

export type GuestInstalledApplicationList = typeof GuestInstalledApplicationListSchema.infer

export const NetworkConnectionSchema = type({
  'localIpAddress?': type('string').describe('Local IP address.'),
  'localPort?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Local port.',
  ),
  'pid?': type('string').describe('Process ID.'),
  'processName?': type('string').describe('Process or service name.'),
  'protocol?': type('string').describe('Connection protocol (e.g. TCP/UDP).'),
  'remoteIpAddress?': type('string').describe('Remote IP address.'),
  'remotePort?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Remote port.',
  ),
  'state?': type('string').describe('Connection state (e.g. CONNECTED).'),
})

export type NetworkConnection = typeof NetworkConnectionSchema.infer

export const NetworkConnectionListSchema = type({
  'entries?': type(NetworkConnectionSchema).array().describe('Network connection entries.'),
}).describe('Network connection list.')

export type NetworkConnectionList = typeof NetworkConnectionListSchema.infer

export const TimeZoneSchema = type({
  'id?': type('string').describe('IANA Time Zone Database time zone, e.g. "America/New_York".'),
  'version?': type('string').describe(
    'Optional. IANA Time Zone Database version number, e.g. "2019a".',
  ),
}).describe(
  'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
)

export type TimeZone = typeof TimeZoneSchema.infer

export const DateTimeSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
  ),
  'hours?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
  ),
  'minutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.',
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
  ),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
  ),
  'seconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
  ),
  'timeZone?': TimeZoneSchema.describe('Time zone.'),
  'utcOffset?': type('string').describe(
    'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
  ),
}).describe(
  "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
)

export type DateTime = typeof DateTimeSchema.infer

export const RuntimeNetworkInfoSchema = type({
  'connections?': NetworkConnectionListSchema.describe('Network connections.'),
  'netstat?': type('string').describe('Netstat (raw, OS-agnostic).'),
  'netstatTime?': DateTimeSchema.describe('Netstat time collected.'),
}).describe('Runtime networking information.')

export type RuntimeNetworkInfo = typeof RuntimeNetworkInfoSchema.infer

export const OpenFileDetailsSchema = type({
  'command?': type('string').describe('Opened file command.'),
  'filePath?': type('string').describe('Opened file file path.'),
  'fileType?': type('string').describe('Opened file file type.'),
  'user?': type('string').describe('Opened file user.'),
}).describe('Open file Information.')

export type OpenFileDetails = typeof OpenFileDetailsSchema.infer

export const OpenFileListSchema = type({
  'entries?': type(OpenFileDetailsSchema).array().describe('Open file details entries.'),
}).describe('Open file list.')

export type OpenFileList = typeof OpenFileListSchema.infer

export const RunningProcessSchema = type({
  'attributes?': type({ '[string]': 'string' }).describe('Process extended attributes.'),
  'cmdline?': type('string').describe('Process full command line.'),
  'exePath?': type('string').describe('Process binary path.'),
  'pid?': type('string').describe('Process ID.'),
  'user?': type('string').describe('User running the process.'),
}).describe('Guest OS running process details.')

export type RunningProcess = typeof RunningProcessSchema.infer

export const RunningProcessListSchema = type({
  'processes?': type(RunningProcessSchema).array().describe('Running process entries.'),
}).describe('List of running guest OS processes.')

export type RunningProcessList = typeof RunningProcessListSchema.infer

export const RunningServiceSchema = type({
  'cmdline?': type('string').describe('Service command line.'),
  'exePath?': type('string').describe('Service binary path.'),
  'name?': type('string').describe('Service name.'),
  'pid?': type('string').describe('Service pid.'),
  'startMode?': type('string').describe('Service start mode (raw, OS-agnostic).'),
  'state?': type('string').describe('Service state (raw, OS-agnostic).'),
  'status?': type('string').describe('Service status.'),
}).describe('Guest OS running service details.')

export type RunningService = typeof RunningServiceSchema.infer

export const RunningServiceListSchema = type({
  'services?': type(RunningServiceSchema).array().describe('Running service entries.'),
}).describe('List of running guest OS services.')

export type RunningServiceList = typeof RunningServiceListSchema.infer

export const GuestRuntimeDetailsSchema = type({
  'domain?': type('string').describe('Domain, e.g. c.stratozone-development.internal.'),
  'installedApps?': GuestInstalledApplicationListSchema.describe(
    'Installed applications information.',
  ),
  'lastUptime?': DateSchema.describe('Date since last booted (last uptime date).'),
  'machineName?': type('string').describe('Machine name.'),
  'networkInfo?': RuntimeNetworkInfoSchema.describe(
    'Runtime network information (connections, ports).',
  ),
  'openFileList?': OpenFileListSchema.describe('Open files information.'),
  'processes?': RunningProcessListSchema.describe('Running processes.'),
  'services?': RunningServiceListSchema.describe('Running background services.'),
}).describe('Guest OS runtime information.')

export type GuestRuntimeDetails = typeof GuestRuntimeDetailsSchema.infer

export const GuestOsDetailsSchema = type({
  'config?': GuestConfigDetailsSchema.describe('OS and app configuration.'),
  'runtime?': GuestRuntimeDetailsSchema.describe('Runtime information.'),
}).describe('Information from Guest-level collections.')

export type GuestOsDetails = typeof GuestOsDetailsSchema.infer

export const AwsEc2PlatformDetailsSchema = type({
  'location?': type('string').describe('The location of the machine in the AWS format.'),
  'machineTypeLabel?': type('string').describe("AWS platform's machine type label."),
}).describe('AWS EC2 specific details.')

export type AwsEc2PlatformDetails = typeof AwsEc2PlatformDetailsSchema.infer

export const AzureVmPlatformDetailsSchema = type({
  'location?': type('string').describe('The location of the machine in the Azure format.'),
  'machineTypeLabel?': type('string').describe("Azure platform's machine type label."),
  'provisioningState?': type('string').describe("Azure platform's provisioning state."),
}).describe('Azure VM specific details.')

export type AzureVmPlatformDetails = typeof AzureVmPlatformDetailsSchema.infer

export const GenericPlatformDetailsSchema = type({
  'location?': type('string').describe(
    'Free text representation of the machine location. The format of this field should not be relied on. Different VMs in the same location may have different string values for this field.',
  ),
}).describe('Generic platform details.')

export type GenericPlatformDetails = typeof GenericPlatformDetailsSchema.infer

export const PhysicalPlatformDetailsSchema = type({
  'location?': type('string').describe(
    'Free text representation of the machine location. The format of this field should not be relied on. Different machines in the same location may have different string values for this field.',
  ),
}).describe('Platform specific details for Physical Machines.')

export type PhysicalPlatformDetails = typeof PhysicalPlatformDetailsSchema.infer

export const VmwarePlatformDetailsSchema = type({
  'esxVersion?': type('string').describe('ESX version.'),
  'osid?': type('string').describe(
    'VMware os enum - https://vdc-repo.vmware.com/vmwb-repository/dcr-public/da47f910-60ac-438b-8b9b-6122f4d14524/16b7274a-bf8b-4b4c-a05e-746f2aa93c8c/doc/vim.vm.GuestOsDescriptor.GuestOsIdentifier.html.',
  ),
  'vcenterVersion?': type('string').describe('vCenter version.'),
}).describe('VMware specific details.')

export type VmwarePlatformDetails = typeof VmwarePlatformDetailsSchema.infer

export const PlatformDetailsSchema = type({
  'awsEc2Details?': AwsEc2PlatformDetailsSchema.describe('AWS EC2 specific details.'),
  'azureVmDetails?': AzureVmPlatformDetailsSchema.describe('Azure VM specific details.'),
  'genericDetails?': GenericPlatformDetailsSchema.describe('Generic platform details.'),
  'physicalDetails?': PhysicalPlatformDetailsSchema.describe('Physical machines platform details.'),
  'vmwareDetails?': VmwarePlatformDetailsSchema.describe('VMware specific details.'),
}).describe('Information about the platform.')

export type PlatformDetails = typeof PlatformDetailsSchema.infer

export const BiosDetailsSchema = type({
  'biosManufacturer?': type('string').describe('BIOS manufacturer.'),
  'biosName?': type('string').describe('BIOS name.'),
  'biosReleaseDate?': type('string').describe('BIOS release date.'),
  'biosVersion?': type('string').describe('BIOS version.'),
  'smbiosUuid?': type('string').describe('SMBIOS UUID.'),
}).describe('Details about the BIOS.')

export type BiosDetails = typeof BiosDetailsSchema.infer

export const VirtualMachineArchitectureDetailsSchema = type({
  'bios?': BiosDetailsSchema.describe('BIOS Details.'),
  'cpuArchitecture?': type('string').describe(
    'CPU architecture, e.g., "x64-based PC", "x86_64", "i686" etc.',
  ),
  'cpuManufacturer?': type('string').describe('CPU manufacturer, e.g., "Intel", "AMD".'),
  'cpuName?': type('string').describe('CPU name, e.g., "Intel Xeon E5-2690", "AMD EPYC 7571" etc.'),
  'cpuSocketCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of processor sockets allocated to the machine.',
  ),
  'cpuThreadCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of CPU threads allocated to the machine.',
  ),
  'firmware?': type('string').describe('Firmware (BIOS/efi).'),
  'hyperthreading?': type(
    "'HYPER_THREADING_UNSPECIFIED' | 'HYPER_THREADING_DISABLED' | 'HYPER_THREADING_ENABLED'",
  ).describe('CPU hyperthreading support.'),
  'vendor?': type('string').describe('Hardware vendor.'),
}).describe('Details of the VM architecture.')

export type VirtualMachineArchitectureDetails = typeof VirtualMachineArchitectureDetailsSchema.infer

export const DiskPartitionListSchema = scope({
  DiskPartitionSchema: [
    {
      'capacityBytes?': ['string', '@', 'Partition capacity.'],
      'fileSystem?': ['string', '@', 'Partition file system.'],
      'freeBytes?': ['string', '@', 'Partition free space.'],
      'mountPoint?': ['string', '@', 'Mount pount (Linux/Windows) or drive letter (Windows).'],
      'subPartitions?': ['DiskPartitionListSchema', '@', 'Sub-partitions.'],
      'type?': ['string', '@', 'Partition type (e.g. BIOS boot).'],
      'uuid?': ['string', '@', 'Partition UUID.'],
    },
    '@',
    'Disk Partition details.',
  ],
  DiskPartitionListSchema: [
    { 'entries?': ['DiskPartitionSchema[]', '@', 'Partition entries.'] },
    '@',
    'Disk partition list.',
  ],
}).export().DiskPartitionListSchema

export type DiskPartitionList = typeof DiskPartitionListSchema.infer

export const DiskPartitionSchema = scope({
  DiskPartitionSchema: [
    {
      'capacityBytes?': ['string', '@', 'Partition capacity.'],
      'fileSystem?': ['string', '@', 'Partition file system.'],
      'freeBytes?': ['string', '@', 'Partition free space.'],
      'mountPoint?': ['string', '@', 'Mount pount (Linux/Windows) or drive letter (Windows).'],
      'subPartitions?': ['DiskPartitionListSchema', '@', 'Sub-partitions.'],
      'type?': ['string', '@', 'Partition type (e.g. BIOS boot).'],
      'uuid?': ['string', '@', 'Partition UUID.'],
    },
    '@',
    'Disk Partition details.',
  ],
  DiskPartitionListSchema: [
    { 'entries?': ['DiskPartitionSchema[]', '@', 'Partition entries.'] },
    '@',
    'Disk partition list.',
  ],
}).export().DiskPartitionSchema

export type DiskPartition = typeof DiskPartitionSchema.infer

export const VmwareDiskConfigSchema = type({
  'backingType?': type(
    "'BACKING_TYPE_UNSPECIFIED' | 'BACKING_TYPE_FLAT_V1' | 'BACKING_TYPE_FLAT_V2' | 'BACKING_TYPE_PMEM' | 'BACKING_TYPE_RDM_V1' | 'BACKING_TYPE_RDM_V2' | 'BACKING_TYPE_SESPARSE' | 'BACKING_TYPE_SESPARSE_V1' | 'BACKING_TYPE_SESPARSE_V2'",
  ).describe('VMDK backing type.'),
  'rdmCompatibilityMode?': type('string').describe('RDM compatibility mode.'),
  'shared?': type('boolean').describe('Is VMDK shared with other VMs.'),
  'vmdkDiskMode?': type('string').describe('VMDK disk mode.'),
}).describe('VMware disk config details.')

export type VmwareDiskConfig = typeof VmwareDiskConfigSchema.infer

export const DiskEntrySchema = type({
  'diskLabel?': type('string').describe('Disk label.'),
  'diskLabelType?': type('string').describe('Disk label type (e.g. BIOS/GPT)'),
  'hwAddress?': type('string').describe('Disk hardware address (e.g. 0:1 for SCSI).'),
  'interfaceType?': type('string').describe('Disks interface type (e.g. SATA/SCSI)'),
  'partitions?': DiskPartitionListSchema.describe('Partition layout.'),
  'status?': type('string').describe('Disk status (e.g. online).'),
  'totalCapacityBytes?': type('string').describe('Disk capacity.'),
  'totalFreeBytes?': type('string').describe('Disk free space.'),
  'vmwareConfig?': VmwareDiskConfigSchema.describe('VMware disk details.'),
}).describe('Single disk entry.')

export type DiskEntry = typeof DiskEntrySchema.infer

export const DiskEntryListSchema = type({
  'entries?': type(DiskEntrySchema).array().describe('Disk entries.'),
}).describe('VM disks.')

export type DiskEntryList = typeof DiskEntryListSchema.infer

export const VirtualMachineDiskDetailsSchema = type({
  'disks?': DiskEntryListSchema.describe('List of disks.'),
  'hddTotalCapacityBytes?': type('string').describe('Disk total Capacity.'),
  'hddTotalFreeBytes?': type('string').describe('Total Disk Free Space.'),
  'lsblkJson?': type('string').describe('Raw lsblk output in json.'),
}).describe('Details of VM disks.')

export type VirtualMachineDiskDetails = typeof VirtualMachineDiskDetailsSchema.infer

export const NetworkAddressSchema = type({
  'assignment?': type(
    "'ADDRESS_ASSIGNMENT_UNSPECIFIED' | 'ADDRESS_ASSIGNMENT_STATIC' | 'ADDRESS_ASSIGNMENT_DHCP'",
  ).describe('Whether DHCP is used to assign addresses.'),
  'bcast?': type('string').describe('Broadcast address.'),
  'fqdn?': type('string').describe('Fully qualified domain name.'),
  'ipAddress?': type('string').describe('Assigned or configured IP Address.'),
  'subnetMask?': type('string').describe('Subnet mask.'),
}).describe('Details of network address.')

export type NetworkAddress = typeof NetworkAddressSchema.infer

export const NetworkAddressListSchema = type({
  'addresses?': type(NetworkAddressSchema).array().describe('Network address entries.'),
}).describe('List of allocated/assigned network addresses.')

export type NetworkAddressList = typeof NetworkAddressListSchema.infer

export const NetworkAdapterDetailsSchema = type({
  'adapterType?': type('string').describe('Network adapter type (e.g. VMXNET3).'),
  'addresses?': NetworkAddressListSchema.describe('NetworkAddressList'),
  'macAddress?': type('string').describe('MAC address.'),
}).describe('Details of network adapter.')

export type NetworkAdapterDetails = typeof NetworkAdapterDetailsSchema.infer

export const NetworkAdapterListSchema = type({
  'networkAdapters?': type(NetworkAdapterDetailsSchema)
    .array()
    .describe('Network adapter descriptions.'),
}).describe('List of network adapters.')

export type NetworkAdapterList = typeof NetworkAdapterListSchema.infer

export const VirtualMachineNetworkDetailsSchema = type({
  'defaultGw?': type('string').describe('Default gateway address.'),
  'networkAdapters?': NetworkAdapterListSchema.describe('List of network adapters.'),
  'primaryIpAddress?': type('string').describe('IP address of the machine.'),
  'primaryMacAddress?': type('string').describe(
    'MAC address of the machine. This property is used to uniqly identify the machine.',
  ),
  'publicIpAddress?': type('string').describe('Public IP address of the machine.'),
}).describe('Details of network adapters and settings.')

export type VirtualMachineNetworkDetails = typeof VirtualMachineNetworkDetailsSchema.infer

export const VirtualMachineDetailsSchema = type({
  'coreCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of CPU cores in the VirtualMachine. Must be non-negative.',
  ),
  'createTime?': type('string').describe('VM creation timestamp.'),
  'guestOs?': GuestOsDetailsSchema.describe('Guest OS information.'),
  'memoryMb?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The amount of memory in the VirtualMachine. Must be non-negative.',
  ),
  'osFamily?': type(
    "'OS_FAMILY_UNKNOWN' | 'OS_FAMILY_WINDOWS' | 'OS_FAMILY_LINUX' | 'OS_FAMILY_UNIX'",
  ).describe('What family the OS belong to, if known.'),
  'osName?': type('string').describe(
    'The name of the operating system running on the VirtualMachine.',
  ),
  'osVersion?': type('string').describe(
    'The version of the operating system running on the virtual machine.',
  ),
  'platform?': PlatformDetailsSchema.describe('Platform information.'),
  'powerState?': type('string').describe('Power state of VM (poweredOn or poweredOff).'),
  'vcenterFolder?': type('string').describe('Folder name in vCenter where asset resides.'),
  'vcenterUrl?': type('string').describe('vCenter URL used in collection.'),
  'vcenterVmId?': type('string').describe('vCenter VM ID.'),
  'vmArchitecture?': VirtualMachineArchitectureDetailsSchema.describe(
    'VM architecture details (vendor, cpu arch).',
  ),
  'vmDisks?': VirtualMachineDiskDetailsSchema.describe('VM disk details.'),
  'vmName?': type('string').describe('Virtual Machine display name.'),
  'vmNetwork?': VirtualMachineNetworkDetailsSchema.describe('VM network details.'),
  'vmUuid?': type('string').describe('Virtual Machine unique identifier.'),
}).describe('Details of a VirtualMachine.')

export type VirtualMachineDetails = typeof VirtualMachineDetailsSchema.infer

export const AssetSchema = type({
  'assignedGroups?': type('string[]').describe(
    'Output only. The list of groups that the asset is assigned to.',
  ),
  'attributes?': type({ '[string]': 'string' }).describe('Generic asset attributes.'),
  'createTime?': type('string').describe('Output only. The timestamp when the asset was created.'),
  'insightList?': InsightListSchema.describe(
    'Output only. The list of insights associated with the asset.',
  ),
  'labels?': type({ '[string]': 'string' }).describe('Labels as key value pairs.'),
  'name?': type('string').describe('Output only. The full name of the asset.'),
  'performanceData?': AssetPerformanceDataSchema.describe(
    'Output only. Performance data for the asset.',
  ),
  'sources?': type('string[]').describe(
    'Output only. The list of sources contributing to the asset.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The timestamp when the asset was last updated.',
  ),
  'virtualMachineDetails?': VirtualMachineDetailsSchema.describe(
    'Output only. Asset information specific for virtual machines.',
  ),
}).describe(
  'An asset represents a resource in your environment. Asset types include virtual machines and databases.',
)

export type Asset = typeof AssetSchema.infer

export const CpuUsageSampleSchema = type({
  'utilizedPercentage?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Percentage of total CPU capacity utilized. Must be in the interval [0, 100]. On most systems can be calculated using 100 - idle percentage.',
    ),
}).describe('CPU usage sample.')

export type CpuUsageSample = typeof CpuUsageSampleSchema.infer

export const DiskUsageSampleSchema = type({
  'averageIops?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average IOPS sampled over a short window. Must be non-negative.'),
}).describe('Disk usage sample. Values are across all disks.')

export type DiskUsageSample = typeof DiskUsageSampleSchema.infer

export const MemoryUsageSampleSchema = type({
  'utilizedPercentage?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Percentage of system memory utilized. Must be in the interval [0, 100].'),
}).describe('Memory usage sample.')

export type MemoryUsageSample = typeof MemoryUsageSampleSchema.infer

export const NetworkUsageSampleSchema = type({
  'averageEgressBps?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average network egress in B/s sampled over a short window. Must be non-negative.'),
  'averageIngressBps?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average network ingress in B/s sampled over a short window. Must be non-negative.'),
}).describe('Network usage sample. Values are across all network interfaces.')

export type NetworkUsageSample = typeof NetworkUsageSampleSchema.infer

export const PerformanceSampleSchema = type({
  'cpu?': CpuUsageSampleSchema.describe('CPU usage sample.'),
  'disk?': DiskUsageSampleSchema.describe('Disk usage sample.'),
  'memory?': MemoryUsageSampleSchema.describe('Memory usage sample.'),
  'network?': NetworkUsageSampleSchema.describe('Network usage sample.'),
  'sampleTime?': type('string').describe('Time the sample was collected.'),
}).describe('Performance data sample.')

export type PerformanceSample = typeof PerformanceSampleSchema.infer

export const AssetFrameSchema = type({
  'attributes?': type({ '[string]': 'string' }).describe('Generic asset attributes.'),
  'labels?': type({ '[string]': 'string' }).describe('Labels as key value pairs.'),
  'performanceSamples?': type(PerformanceSampleSchema)
    .array()
    .describe('Asset performance data samples.'),
  'reportTime?': type('string').describe('The time the data was reported.'),
  'traceToken?': type('string').describe(
    'Optional. Trace token is optionally provided to assist with debugging and traceability.',
  ),
  'virtualMachineDetails?': VirtualMachineDetailsSchema.describe(
    'Asset information specific for virtual machines.',
  ),
}).describe('Contains data reported from an inventory source on an asset.')

export type AssetFrame = typeof AssetFrameSchema.infer

export const BatchDeleteAssetsRequestSchema = type({
  'allowMissing?': type('boolean').describe(
    'Optional. When this value is set to `true` the request is a no-op for non-existing assets. See https://google.aip.dev/135#delete-if-existing for additional details. Default value is `false`.',
  ),
  'names?': type('string[]').describe(
    'Required. The IDs of the assets to delete. A maximum of 10 assets can be deleted in a batch. format: projects/{project}/locations/{location}/asset/{name}.',
  ),
}).describe('A request to delete a list of asset.')

export type BatchDeleteAssetsRequest = typeof BatchDeleteAssetsRequestSchema.infer

export const UpdateAssetRequestSchema = type({
  'asset?': AssetSchema.describe('Required. The resource being updated.'),
  'requestId?': type('string').describe(
    'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
  ),
  'updateMask?': type('string').describe(
    'Required. Field mask is used to specify the fields to be overwritten in the `Asset` resource by the update. The values specified in the `update_mask` field are relative to the resource, not the full request. A field will be overwritten if it is in the mask. A single * value in the mask lets you to overwrite all fields.',
  ),
}).describe('A request to update an asset.')

export type UpdateAssetRequest = typeof UpdateAssetRequestSchema.infer

export const BatchUpdateAssetsRequestSchema = type({
  'requests?': type(UpdateAssetRequestSchema)
    .array()
    .describe(
      'Required. The request message specifying the resources to update. A maximum of 1000 assets can be modified in a batch.',
    ),
}).describe('A request to update a list of assets.')

export type BatchUpdateAssetsRequest = typeof BatchUpdateAssetsRequestSchema.infer

export const BatchUpdateAssetsResponseSchema = type({
  'assets?': type(AssetSchema)
    .array()
    .describe(
      'Update asset content. The content only includes values after field mask being applied.',
    ),
}).describe('Response for updating a list of assets.')

export type BatchUpdateAssetsResponse = typeof BatchUpdateAssetsResponseSchema.infer

export const CancelOperationRequestSchema = type({}).describe(
  'The request message for Operations.CancelOperation.',
)

export type CancelOperationRequest = typeof CancelOperationRequestSchema.infer

export const MachineSeriesSchema = type({
  'code?': type('string').describe(
    'Code to identify a Compute Engine machine series. Consult https://cloud.google.com/compute/docs/machine-resource#machine_type_comparison for more details on the available series.',
  ),
}).describe('A Compute Engine machine series.')

export type MachineSeries = typeof MachineSeriesSchema.infer

export const MachinePreferencesSchema = type({
  'allowedMachineSeries?': type(MachineSeriesSchema)
    .array()
    .describe(
      'Compute Engine machine series to consider for insights and recommendations. If empty, no restriction is applied on the machine series.',
    ),
}).describe(
  'The type of machines to consider when calculating virtual machine migration insights and recommendations. Not all machine types are available in all zones and regions.',
)

export type MachinePreferences = typeof MachinePreferencesSchema.infer

export const ComputeEnginePreferencesSchema = type({
  'licenseType?': type(
    "'LICENSE_TYPE_UNSPECIFIED' | 'LICENSE_TYPE_DEFAULT' | 'LICENSE_TYPE_BRING_YOUR_OWN_LICENSE'",
  ).describe(
    'License type to consider when calculating costs for virtual machine insights and recommendations. If unspecified, costs are calculated based on the default licensing plan.',
  ),
  'machinePreferences?': MachinePreferencesSchema.describe(
    'Preferences concerning the machine types to consider on Compute Engine.',
  ),
  'persistentDiskType?': type(
    "'PERSISTENT_DISK_TYPE_UNSPECIFIED' | 'PERSISTENT_DISK_TYPE_STANDARD' | 'PERSISTENT_DISK_TYPE_BALANCED' | 'PERSISTENT_DISK_TYPE_SSD'",
  ).describe(
    'Persistent disk type to use. If unspecified (default), all types are considered, based on available usage data.',
  ),
}).describe('The user preferences relating to Compute Engine target platform.')

export type ComputeEnginePreferences = typeof ComputeEnginePreferencesSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const ImportErrorSchema = type({
  'errorDetails?': type('string').describe('The error information.'),
  'severity?': type("'SEVERITY_UNSPECIFIED' | 'ERROR' | 'WARNING' | 'INFO'").describe(
    'The severity of the error.',
  ),
}).describe('A resource that reports the errors encountered while processing an import job.')

export type ImportError = typeof ImportErrorSchema.infer

export const ImportRowErrorSchema = type({
  'errors?': type(ImportErrorSchema).array().describe('The list of errors detected in the row.'),
  'rowNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The row number where the error was detected.',
  ),
  'vmName?': type('string').describe('The name of the VM in the row.'),
  'vmUuid?': type('string').describe('The VM UUID.'),
}).describe('A resource that reports the import job errors at row level.')

export type ImportRowError = typeof ImportRowErrorSchema.infer

export const FileValidationReportSchema = type({
  'fileErrors?': type(ImportErrorSchema).array().describe('List of file level errors.'),
  'fileName?': type('string').describe('The name of the file.'),
  'partialReport?': type('boolean').describe(
    'Flag indicating that processing was aborted due to maximum number of errors.',
  ),
  'rowErrors?': type(ImportRowErrorSchema)
    .array()
    .describe('Partial list of rows that encountered validation error.'),
}).describe('A resource that aggregates the validation errors found in an import job file.')

export type FileValidationReport = typeof FileValidationReportSchema.infer

export const ValidationReportSchema = type({
  'fileValidations?': type(FileValidationReportSchema)
    .array()
    .describe('List of errors found in files.'),
  'jobErrors?': type(ImportErrorSchema).array().describe('List of job level errors.'),
}).describe('A resource that aggregates errors across import job files.')

export type ValidationReport = typeof ValidationReportSchema.infer

export const ExecutionReportSchema = type({
  'executionErrors?': ValidationReportSchema.describe(
    'Validation errors encountered during the execution of the import job.',
  ),
  'framesReported?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of asset frames reported for the import job.',
  ),
  'jobErrors?': type(ImportErrorSchema)
    .array()
    .describe(
      'List of job-level errors. Deprecated, use the job errors under execution_errors instead.',
    ),
  'totalRowsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of rows in the import job.',
  ),
}).describe('A resource that reports result of the import job execution.')

export type ExecutionReport = typeof ExecutionReportSchema.infer

export const FramesSchema = type({
  'framesData?': type(AssetFrameSchema).array().describe('A repeated field of asset data.'),
}).describe('Collection of frame data.')

export type Frames = typeof FramesSchema.infer

export const GCSPayloadInfoSchema = type({
  'format?': type(
    "'IMPORT_JOB_FORMAT_UNSPECIFIED' | 'IMPORT_JOB_FORMAT_CMDB' | 'IMPORT_JOB_FORMAT_RVTOOLS_XLSX' | 'IMPORT_JOB_FORMAT_RVTOOLS_CSV' | 'IMPORT_JOB_FORMAT_EXPORTED_AWS_CSV' | 'IMPORT_JOB_FORMAT_EXPORTED_AZURE_CSV' | 'IMPORT_JOB_FORMAT_MANUAL_CSV'",
  ).describe('The import job format.'),
  'path?': type('string').describe('The payload path in Google Cloud Storage.'),
}).describe('A resource that represents a payload hosted on Google Cloud Storage.')

export type GCSPayloadInfo = typeof GCSPayloadInfoSchema.infer

export const GroupSchema = type({
  'createTime?': type('string').describe('Output only. The timestamp when the group was created.'),
  'description?': type('string').describe('The description of the resource.'),
  'displayName?': type('string').describe('User-friendly display name.'),
  'labels?': type({ '[string]': 'string' }).describe('Labels as key value pairs.'),
  'name?': type('string').describe('Output only. The name of the group.'),
  'updateTime?': type('string').describe(
    'Output only. The timestamp when the group was last updated.',
  ),
}).describe(
  'A resource that represents an asset group. The purpose of an asset group is to bundle a set of assets that have something in common, while allowing users to add annotations to the group. An asset can belong to multiple groups.',
)

export type Group = typeof GroupSchema.infer

export const UploadFileInfoSchema = type({
  'headers?': type({ '[string]': 'string' }).describe(
    'Output only. The headers that were used to sign the URL.',
  ),
  'signedUri?': type('string').describe('Output only. Upload URI for the file.'),
  'uri?': type('string').describe('Output only. Upload URI for the file.'),
  'uriExpirationTime?': type('string').describe('Output only. Expiration time of the upload URI.'),
}).describe('A resource that contains a URI to which a data file can be uploaded.')

export type UploadFileInfo = typeof UploadFileInfoSchema.infer

export const ImportDataFileSchema = type({
  'createTime?': type('string').describe('Output only. The timestamp when the file was created.'),
  'displayName?': type('string').describe(
    'User-friendly display name. Maximum length is 63 characters.',
  ),
  'format?': type(
    "'IMPORT_JOB_FORMAT_UNSPECIFIED' | 'IMPORT_JOB_FORMAT_CMDB' | 'IMPORT_JOB_FORMAT_RVTOOLS_XLSX' | 'IMPORT_JOB_FORMAT_RVTOOLS_CSV' | 'IMPORT_JOB_FORMAT_EXPORTED_AWS_CSV' | 'IMPORT_JOB_FORMAT_EXPORTED_AZURE_CSV' | 'IMPORT_JOB_FORMAT_MANUAL_CSV'",
  ).describe('Required. The payload format.'),
  'name?': type('string').describe('Output only. The name of the file.'),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'ACTIVE'").describe(
    'Output only. The state of the import data file.',
  ),
  'uploadFileInfo?': UploadFileInfoSchema.describe(
    'Information about a file that is uploaded to a storage service.',
  ),
}).describe('A resource that represents a payload file in an import job.')

export type ImportDataFile = typeof ImportDataFileSchema.infer

export const PayloadFileSchema = type({
  'data?': type('string').describe('The file data.'),
  'name?': type('string').describe('The file name.'),
}).describe('Payload file for inline import job payload.')

export type PayloadFile = typeof PayloadFileSchema.infer

export const InlinePayloadInfoSchema = type({
  'format?': type(
    "'IMPORT_JOB_FORMAT_UNSPECIFIED' | 'IMPORT_JOB_FORMAT_CMDB' | 'IMPORT_JOB_FORMAT_RVTOOLS_XLSX' | 'IMPORT_JOB_FORMAT_RVTOOLS_CSV' | 'IMPORT_JOB_FORMAT_EXPORTED_AWS_CSV' | 'IMPORT_JOB_FORMAT_EXPORTED_AZURE_CSV' | 'IMPORT_JOB_FORMAT_MANUAL_CSV'",
  ).describe('The import job format.'),
  'payload?': type(PayloadFileSchema).array().describe('List of payload files.'),
}).describe('A resource that represents the inline import job payload.')

export type InlinePayloadInfo = typeof InlinePayloadInfoSchema.infer

export const ImportJobSchema = type({
  'assetSource?': type('string').describe('Required. Reference to a source.'),
  'completeTime?': type('string').describe(
    'Output only. The timestamp when the import job was completed.',
  ),
  'createTime?': type('string').describe(
    'Output only. The timestamp when the import job was created.',
  ),
  'displayName?': type('string').describe(
    'User-friendly display name. Maximum length is 63 characters.',
  ),
  'executionReport?': ExecutionReportSchema.describe(
    'Output only. The report with the results of running the import job.',
  ),
  'gcsPayload?': GCSPayloadInfoSchema.describe('The payload is in Google Cloud Storage.'),
  'inlinePayload?': InlinePayloadInfoSchema.describe(
    'The payload is included in the request, mainly used for small import jobs.',
  ),
  'labels?': type({ '[string]': 'string' }).describe('Labels as key value pairs.'),
  'name?': type('string').describe('Output only. The full name of the import job.'),
  'state?': type(
    "'IMPORT_JOB_STATE_UNSPECIFIED' | 'IMPORT_JOB_STATE_PENDING' | 'IMPORT_JOB_STATE_RUNNING' | 'IMPORT_JOB_STATE_COMPLETED' | 'IMPORT_JOB_STATE_FAILED' | 'IMPORT_JOB_STATE_VALIDATING' | 'IMPORT_JOB_STATE_FAILED_VALIDATION' | 'IMPORT_JOB_STATE_READY'",
  ).describe('Output only. The state of the import job.'),
  'updateTime?': type('string').describe(
    'Output only. The timestamp when the import job was last updated.',
  ),
  'validationReport?': ValidationReportSchema.describe(
    'Output only. The report with the validation results of the import job.',
  ),
}).describe('A resource that represents the background job that imports asset frames.')

export type ImportJob = typeof ImportJobSchema.infer

export const ListAssetsResponseSchema = type({
  'assets?': type(AssetSchema).array().describe('A list of assets.'),
  'nextPageToken?': type('string').describe(
    'A token identifying a page of results the server should return.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response message for listing assets.')

export type ListAssetsResponse = typeof ListAssetsResponseSchema.infer

export const ListGroupsResponseSchema = type({
  'groups?': type(GroupSchema).array().describe('The list of Group'),
  'nextPageToken?': type('string').describe(
    'A token identifying a page of results the server should return.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('A response for listing groups.')

export type ListGroupsResponse = typeof ListGroupsResponseSchema.infer

export const ListImportDataFilesResponseSchema = type({
  'importDataFiles?': type(ImportDataFileSchema).array().describe('The list of import data files.'),
  'nextPageToken?': type('string').describe(
    'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response for listing payload files of an import job.')

export type ListImportDataFilesResponse = typeof ListImportDataFilesResponseSchema.infer

export const ListImportJobsResponseSchema = type({
  'importJobs?': type(ImportJobSchema).array().describe('The list of import jobs.'),
  'nextPageToken?': type('string').describe(
    'A token identifying a page of results the server should return.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('A response for listing import jobs.')

export type ListImportJobsResponse = typeof ListImportJobsResponseSchema.infer

export const LocationSchema = type({
  'displayName?': type('string').describe(
    'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
  ),
  'locationId?': type('string').describe(
    'The canonical id for this location. For example: `"us-east1"`.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata. For example the available capacity at the given location.',
  ),
  'name?': type('string').describe(
    'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
  ),
}).describe('A resource that represents Google Cloud Platform location.')

export type Location = typeof LocationSchema.infer

export const ListLocationsResponseSchema = type({
  'locations?': type(LocationSchema)
    .array()
    .describe('A list of locations that matches the specified filter in the request.'),
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
}).describe('The response message for Locations.ListLocations.')

export type ListLocationsResponse = typeof ListLocationsResponseSchema.infer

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

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const ListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(OperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const RegionPreferencesSchema = type({
  'preferredRegions?': type('string[]').describe(
    'A list of preferred regions, ordered by the most preferred region first. Set only valid Google Cloud region names. See https://cloud.google.com/compute/docs/regions-zones for available regions.',
  ),
}).describe('The user preferences relating to target regions.')

export type RegionPreferences = typeof RegionPreferencesSchema.infer

export const VirtualMachinePreferencesSchema = type({
  'commitmentPlan?': type(
    "'COMMITMENT_PLAN_UNSPECIFIED' | 'COMMITMENT_PLAN_NONE' | 'COMMITMENT_PLAN_ONE_YEAR' | 'COMMITMENT_PLAN_THREE_YEARS'",
  ).describe(
    'Commitment plan to consider when calculating costs for virtual machine insights and recommendations. If you are unsure which value to set, a 3 year commitment plan is often a good value to start with.',
  ),
  'computeEnginePreferences?': ComputeEnginePreferencesSchema.describe(
    'Compute Engine preferences concern insights and recommendations for Compute Engine target.',
  ),
  'regionPreferences?': RegionPreferencesSchema.describe(
    'Region preferences for assets using this preference set. If you are unsure which value to set, the migration service API region is often a good value to start with.',
  ),
  'sizingOptimizationStrategy?': type(
    "'SIZING_OPTIMIZATION_STRATEGY_UNSPECIFIED' | 'SIZING_OPTIMIZATION_STRATEGY_SAME_AS_SOURCE' | 'SIZING_OPTIMIZATION_STRATEGY_MODERATE' | 'SIZING_OPTIMIZATION_STRATEGY_AGGRESSIVE'",
  ).describe(
    'Sizing optimization strategy specifies the preferred strategy used when extrapolating usage data to calculate insights and recommendations for a virtual machine. If you are unsure which value to set, a moderate sizing optimization strategy is often a good value to start with.',
  ),
}).describe(
  'VirtualMachinePreferences enables you to create sets of assumptions, for example, a geographical location and pricing track, for your migrated virtual machines. The set of preferences influence recommendations for migrating virtual machine assets.',
)

export type VirtualMachinePreferences = typeof VirtualMachinePreferencesSchema.infer

export const PreferenceSetSchema = type({
  'createTime?': type('string').describe(
    'Output only. The timestamp when the preference set was created.',
  ),
  'description?': type('string').describe('A description of the preference set.'),
  'displayName?': type('string').describe(
    'User-friendly display name. Maximum length is 63 characters.',
  ),
  'name?': type('string').describe('Output only. Name of the preference set.'),
  'updateTime?': type('string').describe(
    'Output only. The timestamp when the preference set was last updated.',
  ),
  'virtualMachinePreferences?': VirtualMachinePreferencesSchema.describe(
    'A set of preferences that applies to all virtual machines in the context.',
  ),
}).describe('The preferences that apply to all assets in a given context.')

export type PreferenceSet = typeof PreferenceSetSchema.infer

export const ListPreferenceSetsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token identifying a page of results the server should return.',
  ),
  'preferenceSets?': type(PreferenceSetSchema).array().describe('The list of PreferenceSets'),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response message for listing preference sets.')

export type ListPreferenceSetsResponse = typeof ListPreferenceSetsResponseSchema.infer

export const ReportConfigGroupPreferenceSetAssignmentSchema = type({
  'group?': type('string').describe('Required. Name of the group.'),
  'preferenceSet?': type('string').describe('Required. Name of the Preference Set.'),
}).describe('Represents a combination of a group with a preference set.')

export type ReportConfigGroupPreferenceSetAssignment =
  typeof ReportConfigGroupPreferenceSetAssignmentSchema.infer

export const ReportConfigSchema = type({
  'createTime?': type('string').describe(
    'Output only. The timestamp when the resource was created.',
  ),
  'description?': type('string').describe('Free-text description.'),
  'displayName?': type('string').describe(
    'User-friendly display name. Maximum length is 63 characters.',
  ),
  'groupPreferencesetAssignments?': type(ReportConfigGroupPreferenceSetAssignmentSchema)
    .array()
    .describe('Required. Collection of combinations of groups and preference sets.'),
  'name?': type('string').describe('Output only. Name of resource.'),
  'updateTime?': type('string').describe(
    'Output only. The timestamp when the resource was last updated.',
  ),
}).describe('The groups and associated preference sets on which we can generate reports.')

export type ReportConfig = typeof ReportConfigSchema.infer

export const ListReportConfigsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token identifying a page of results the server should return.',
  ),
  'reportConfigs?': type(ReportConfigSchema).array().describe('A list of report configs.'),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response message for listing report configs.')

export type ListReportConfigsResponse = typeof ListReportConfigsResponseSchema.infer

export const ReportSummaryChartDataDataPointSchema = type({
  'label?': type('string').describe('The X-axis label for this data point.'),
  'value?': type('number').describe('The Y-axis value for this data point.'),
}).describe('Describes a single data point in the Chart.')

export type ReportSummaryChartDataDataPoint = typeof ReportSummaryChartDataDataPointSchema.infer

export const ReportSummaryChartDataSchema = type({
  'dataPoints?': type(ReportSummaryChartDataDataPointSchema)
    .array()
    .describe(
      'Each data point in the chart is represented as a name-value pair with the name being the x-axis label, and the value being the y-axis value.',
    ),
}).describe('Describes a collection of data points rendered as a Chart.')

export type ReportSummaryChartData = typeof ReportSummaryChartDataSchema.infer

export const ReportSummaryHistogramChartDataBucketSchema = type({
  'count?': type('string').describe('Count of items in the bucket.'),
  'lowerBound?': type('string').describe('Lower bound - inclusive.'),
  'upperBound?': type('string').describe('Upper bound - exclusive.'),
}).describe(
  'A histogram bucket with a lower and upper bound, and a count of items with a field value between those bounds. The lower bound is inclusive and the upper bound is exclusive. Lower bound may be -infinity and upper bound may be infinity.',
)

export type ReportSummaryHistogramChartDataBucket =
  typeof ReportSummaryHistogramChartDataBucketSchema.infer

export const ReportSummaryHistogramChartDataSchema = type({
  'buckets?': type(ReportSummaryHistogramChartDataBucketSchema)
    .array()
    .describe(
      'Buckets in the histogram. There will be `n+1` buckets matching `n` lower bounds in the request. The first bucket will be from -infinity to the first bound. Subsequent buckets will be between one bound and the next. The final bucket will be from the final bound to infinity.',
    ),
}).describe(
  'A Histogram Chart shows a distribution of values into buckets, showing a count of values which fall into a bucket.',
)

export type ReportSummaryHistogramChartData = typeof ReportSummaryHistogramChartDataSchema.infer

export const ReportSummaryUtilizationChartDataSchema = type({
  'free?': type('string').describe('Aggregate value which falls into the "Free" bucket.'),
  'used?': type('string').describe('Aggregate value which falls into the "Used" bucket.'),
}).describe(
  'Utilization Chart is a specific type of visualization which displays a metric classified into "Used" and "Free" buckets.',
)

export type ReportSummaryUtilizationChartData = typeof ReportSummaryUtilizationChartDataSchema.infer

export const ReportSummaryAssetAggregateStatsSchema = type({
  'assetAge?': ReportSummaryChartDataSchema.describe('Count of assets grouped by age.'),
  'coreCountHistogram?': ReportSummaryHistogramChartDataSchema.describe(
    'Histogram showing a distribution of CPU core counts.',
  ),
  'memoryBytesHistogram?': ReportSummaryHistogramChartDataSchema.describe(
    'Histogram showing a distribution of memory sizes.',
  ),
  'memoryUtilization?': ReportSummaryChartDataSchema.describe(
    'Total memory split into Used/Free buckets.',
  ),
  'memoryUtilizationChart?': ReportSummaryUtilizationChartDataSchema.describe(
    'Total memory split into Used/Free buckets.',
  ),
  'operatingSystem?': ReportSummaryChartDataSchema.describe(
    'Count of assets grouped by Operating System families.',
  ),
  'storageBytesHistogram?': ReportSummaryHistogramChartDataSchema.describe(
    'Histogram showing a distribution of memory sizes.',
  ),
  'storageUtilization?': ReportSummaryChartDataSchema.describe(
    'Total storage split into Used/Free buckets.',
  ),
  'storageUtilizationChart?': ReportSummaryUtilizationChartDataSchema.describe(
    'Total memory split into Used/Free buckets.',
  ),
  'totalAssets?': type('string').describe(
    'Count of the number of unique assets in this collection.',
  ),
  'totalCores?': type('string').describe(
    'Sum of the CPU core count of all the assets in this collection.',
  ),
  'totalMemoryBytes?': type('string').describe(
    'Sum of the memory in bytes of all the assets in this collection.',
  ),
  'totalStorageBytes?': type('string').describe(
    'Sum of persistent storage in bytes of all the assets in this collection.',
  ),
}).describe('Aggregate statistics for a collection of assets.')

export type ReportSummaryAssetAggregateStats = typeof ReportSummaryAssetAggregateStatsSchema.infer

export const ReportSummaryMachineSeriesAllocationSchema = type({
  'allocatedAssetCount?': type('string').describe(
    'Count of assets allocated to this machine series.',
  ),
  'machineSeries?': MachineSeriesSchema.describe('The Machine Series (e.g. "E2", "N2")'),
}).describe(
  'Represents a data point tracking the count of assets allocated for a specific Machine Series.',
)

export type ReportSummaryMachineSeriesAllocation =
  typeof ReportSummaryMachineSeriesAllocationSchema.infer

export const ReportSummaryMachineFindingSchema = type({
  'allocatedAssetCount?': type('string').describe('Count of assets which were allocated.'),
  'allocatedDiskTypes?': type(
    "'PERSISTENT_DISK_TYPE_UNSPECIFIED' | 'PERSISTENT_DISK_TYPE_STANDARD' | 'PERSISTENT_DISK_TYPE_BALANCED' | 'PERSISTENT_DISK_TYPE_SSD'",
  )
    .array()
    .describe('Set of disk types allocated to assets.'),
  'allocatedRegions?': type('string[]').describe(
    'Set of regions in which the assets were allocated.',
  ),
  'machineSeriesAllocations?': type(ReportSummaryMachineSeriesAllocationSchema)
    .array()
    .describe('Distribution of assets based on the Machine Series.'),
}).describe('A set of findings that applies to assets of type Virtual/Physical Machine.')

export type ReportSummaryMachineFinding = typeof ReportSummaryMachineFindingSchema.infer

export const MoneySchema = type({
  'currencyCode?': type('string').describe('The three-letter currency code defined in ISO 4217.'),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
  ),
  'units?': type('string').describe(
    'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
  ),
}).describe('Represents an amount of money with its currency type.')

export type Money = typeof MoneySchema.infer

export const ReportSummaryGroupPreferenceSetFindingSchema = type({
  'description?': type('string').describe('Description for the Preference Set.'),
  'displayName?': type('string').describe('Display Name of the Preference Set'),
  'machineFinding?': ReportSummaryMachineFindingSchema.describe(
    'A set of findings that applies to all machines in the input.',
  ),
  'machinePreferences?': VirtualMachinePreferencesSchema.describe(
    'A set of preferences that applies to all machines in the context.',
  ),
  'monthlyCostCompute?': MoneySchema.describe('Compute monthly cost for this preference set.'),
  'monthlyCostNetworkEgress?': MoneySchema.describe(
    'Network Egress monthly cost for this preference set.',
  ),
  'monthlyCostOsLicense?': MoneySchema.describe('Licensing monthly cost for this preference set.'),
  'monthlyCostOther?': MoneySchema.describe('Miscellaneous monthly cost for this preference set.'),
  'monthlyCostStorage?': MoneySchema.describe('Storage monthly cost for this preference set.'),
  'monthlyCostTotal?': MoneySchema.describe('Total monthly cost for this preference set.'),
  'preferredRegion?': type('string').describe('Target region for this Preference Set'),
  'pricingTrack?': type('string').describe(
    'Text describing the pricing track specified for this Preference Set',
  ),
  'topPriority?': type('string').describe(
    'Text describing the business priority specified for this Preference Set',
  ),
}).describe('Summary Findings for a specific Group/PreferenceSet combination.')

export type ReportSummaryGroupPreferenceSetFinding =
  typeof ReportSummaryGroupPreferenceSetFindingSchema.infer

export const ReportSummaryGroupFindingSchema = type({
  'assetAggregateStats?': ReportSummaryAssetAggregateStatsSchema.describe(
    'Summary statistics for all the assets in this group.',
  ),
  'description?': type('string').describe('Description for the Group.'),
  'displayName?': type('string').describe('Display Name for the Group.'),
  'overlappingAssetCount?': type('string').describe(
    'Count of the number of assets in this group which are also included in another group within the same report.',
  ),
  'preferenceSetFindings?': type(ReportSummaryGroupPreferenceSetFindingSchema)
    .array()
    .describe('Findings for each of the PreferenceSets for this group.'),
}).describe('Summary Findings for a specific Group.')

export type ReportSummaryGroupFinding = typeof ReportSummaryGroupFindingSchema.infer

export const ReportSummarySchema = type({
  'allAssetsStats?': ReportSummaryAssetAggregateStatsSchema.describe(
    'Aggregate statistics for all the assets across all the groups.',
  ),
  'groupFindings?': type(ReportSummaryGroupFindingSchema)
    .array()
    .describe('Findings for each Group included in this report.'),
}).describe(
  'Describes the Summary view of a Report, which contains aggregated values for all the groups and preference sets included in this Report.',
)

export type ReportSummary = typeof ReportSummarySchema.infer

export const ReportSchema = type({
  'createTime?': type('string').describe('Output only. Creation timestamp.'),
  'description?': type('string').describe('Free-text description.'),
  'displayName?': type('string').describe(
    'User-friendly display name. Maximum length is 63 characters.',
  ),
  'name?': type('string').describe('Output only. Name of resource.'),
  'state?': type("'STATE_UNSPECIFIED' | 'PENDING' | 'SUCCEEDED' | 'FAILED'").describe(
    'Report creation state.',
  ),
  'summary?': ReportSummarySchema.describe('Output only. Summary view of the Report.'),
  'type?': type("'TYPE_UNSPECIFIED' | 'TOTAL_COST_OF_OWNERSHIP'").describe('Report type.'),
  'updateTime?': type('string').describe('Output only. Last update timestamp.'),
}).describe('Report represents a point-in-time rendering of the ReportConfig results.')

export type Report = typeof ReportSchema.infer

export const ListReportsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token identifying a page of results the server should return.',
  ),
  'reports?': type(ReportSchema).array().describe('The list of Reports.'),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response message for listing Reports.')

export type ListReportsResponse = typeof ListReportsResponseSchema.infer

export const SourceSchema = type({
  'createTime?': type('string').describe('Output only. The timestamp when the source was created.'),
  'description?': type('string').describe('Free-text description.'),
  'displayName?': type('string').describe('User-friendly display name.'),
  'isManaged?': type('boolean').describe('If `true`, the source is managed by other service(s).'),
  'name?': type('string').describe('Output only. The full name of the source.'),
  'pendingFrameCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Output only. Number of frames that are still being processed.'),
  'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The information confidence of the source. The higher the value, the higher the confidence.',
  ),
  'type?': type(
    "'SOURCE_TYPE_UNKNOWN' | 'SOURCE_TYPE_UPLOAD' | 'SOURCE_TYPE_GUEST_OS_SCAN' | 'SOURCE_TYPE_INVENTORY_SCAN' | 'SOURCE_TYPE_CUSTOM'",
  ).describe('Data source type.'),
  'updateTime?': type('string').describe(
    'Output only. The timestamp when the source was last updated.',
  ),
}).describe(
  'Source represents an object from which asset information is streamed to Migration Center.',
)

export type Source = typeof SourceSchema.infer

export const ListSourcesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token identifying a page of results the server should return.',
  ),
  'sources?': type(SourceSchema).array().describe('The list of sources.'),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response message for listing sources.')

export type ListSourcesResponse = typeof ListSourcesResponseSchema.infer

export const OperationMetadataSchema = type({
  'apiVersion?': type('string').describe('Output only. API version used to start the operation.'),
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'requestedCancellation?': type('boolean').describe(
    'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
  ),
  'statusMessage?': type('string').describe(
    'Output only. Human-readable status of the operation, if any.',
  ),
  'target?': type('string').describe(
    'Output only. Server-defined resource path for the target of the operation.',
  ),
  'verb?': type('string').describe('Output only. Name of the verb executed by the operation.'),
}).describe('Represents the metadata of the long-running operation.')

export type OperationMetadata = typeof OperationMetadataSchema.infer

export const RemoveAssetsFromGroupRequestSchema = type({
  'allowMissing?': type('boolean').describe(
    'Optional. When this value is set to `false` and one of the given assets is not an existing member of the group, the operation fails with a `Not Found` error. When set to `true` this situation is silently ignored by the server. Default value is `false`.',
  ),
  'assets?': AssetListSchema.describe(
    'Required. List of assets to be removed. The maximum number of assets that can be removed in a single request is 1000.',
  ),
  'requestId?': type('string').describe(
    'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
  ),
}).describe('A request to remove assets from a group.')

export type RemoveAssetsFromGroupRequest = typeof RemoveAssetsFromGroupRequestSchema.infer

export const ReportAssetFramesResponseSchema = type({}).describe(
  'A response to a call to `ReportAssetFrame`.',
)

export type ReportAssetFramesResponse = typeof ReportAssetFramesResponseSchema.infer

export const RunImportJobRequestSchema = type({
  'requestId?': type('string').describe(
    'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
  ),
}).describe('A request to run an import job.')

export type RunImportJobRequest = typeof RunImportJobRequestSchema.infer

export const SettingsSchema = type({
  'name?': type('string').describe('Output only. The name of the resource.'),
  'preferenceSet?': type('string').describe('The preference set used by default for a project.'),
}).describe('Describes the Migration Center settings related to the project.')

export type Settings = typeof SettingsSchema.infer

export const ValidateImportJobRequestSchema = type({
  'requestId?': type('string').describe(
    'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
  ),
}).describe('A request to validate an import job.')

export type ValidateImportJobRequest = typeof ValidateImportJobRequestSchema.infer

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
  param: { '~standard': type({ group: 'string' })['~standard'] },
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
  json: { '~standard': AddAssetsToGroupRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1alpha1GroupRemoveAssetsHandler = defineHandler({
  param: { '~standard': type({ group: 'string' })['~standard'] },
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
  json: { '~standard': RemoveAssetsFromGroupRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
      'view?':
        "'REPORT_VIEW_UNSPECIFIED' | 'REPORT_VIEW_BASIC' | 'REPORT_VIEW_FULL' | 'REPORT_VIEW_STANDARD'",
    })['~standard'],
  },
  response: { '~standard': SourceSchema['~standard'] },
})

export const deleteV1alpha1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
      'requestId?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const patchV1alpha1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
      'requestId?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': SourceSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1NameLocationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLocationsResponseSchema['~standard'] },
})

export const getV1alpha1NameOperationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOperationsResponseSchema['~standard'] },
})

export const postV1alpha1NameCancelHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  json: { '~standard': CancelOperationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1alpha1NameRunHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  json: { '~standard': RunImportJobRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1alpha1NameValidateHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  json: { '~standard': ValidateImportJobRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1ParentAssetsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'view?':
        "'ASSET_VIEW_UNSPECIFIED' | 'ASSET_VIEW_BASIC' | 'ASSET_VIEW_FULL' | 'ASSET_VIEW_STANDARD'",
    })['~standard'],
  },
  response: { '~standard': ListAssetsResponseSchema['~standard'] },
})

export const postV1alpha1ParentAssetsAggregateValuesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
  json: { '~standard': AggregateAssetsValuesRequestSchema['~standard'] },
  response: { '~standard': AggregateAssetsValuesResponseSchema['~standard'] },
})

export const postV1alpha1ParentAssetsBatchDeleteHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
  json: { '~standard': BatchDeleteAssetsRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1alpha1ParentAssetsBatchUpdateHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
  json: { '~standard': BatchUpdateAssetsRequestSchema['~standard'] },
  response: { '~standard': BatchUpdateAssetsResponseSchema['~standard'] },
})

export const postV1alpha1ParentAssetsReportAssetFramesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'source?': 'string',
    })['~standard'],
  },
  json: { '~standard': FramesSchema['~standard'] },
  response: { '~standard': ReportAssetFramesResponseSchema['~standard'] },
})

export const getV1alpha1ParentGroupsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListGroupsResponseSchema['~standard'] },
})

export const postV1alpha1ParentGroupsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'groupId?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': GroupSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1ParentImportDataFilesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListImportDataFilesResponseSchema['~standard'] },
})

export const postV1alpha1ParentImportDataFilesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'importDataFileId?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': ImportDataFileSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1ParentImportJobsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'view?': "'IMPORT_JOB_VIEW_UNSPECIFIED' | 'IMPORT_JOB_VIEW_BASIC' | 'IMPORT_JOB_VIEW_FULL'",
    })['~standard'],
  },
  response: { '~standard': ListImportJobsResponseSchema['~standard'] },
})

export const postV1alpha1ParentImportJobsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'importJobId?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': ImportJobSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1ParentPreferenceSetsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPreferenceSetsResponseSchema['~standard'] },
})

export const postV1alpha1ParentPreferenceSetsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'preferenceSetId?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': PreferenceSetSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1ParentReportConfigsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListReportConfigsResponseSchema['~standard'] },
})

export const postV1alpha1ParentReportConfigsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'reportConfigId?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReportConfigSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1ParentReportsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'view?':
        "'REPORT_VIEW_UNSPECIFIED' | 'REPORT_VIEW_BASIC' | 'REPORT_VIEW_FULL' | 'REPORT_VIEW_STANDARD'",
    })['~standard'],
  },
  response: { '~standard': ListReportsResponseSchema['~standard'] },
})

export const postV1alpha1ParentReportsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'reportId?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReportSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1ParentSourcesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSourcesResponseSchema['~standard'] },
})

export const postV1alpha1ParentSourcesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'requestId?': 'string',
      'sourceId?': 'string',
    })['~standard'],
  },
  json: { '~standard': SourceSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})
