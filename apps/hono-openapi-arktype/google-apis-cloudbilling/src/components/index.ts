import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CacheFillRegionsSchema = type({
  'destinationRegion?': type(
    "'CACHE_FILL_DESTINATION_REGION_UNSPECIFIED' | 'CACHE_FILL_DESTINATION_REGION_ASIA_PACIFIC' | 'CACHE_FILL_DESTINATION_REGION_EUROPE' | 'CACHE_FILL_DESTINATION_REGION_NORTH_AMERICA' | 'CACHE_FILL_DESTINATION_REGION_OCEANIA' | 'CACHE_FILL_DESTINATION_REGION_SOUTH_AMERICA' | 'CACHE_FILL_DESTINATION_REGION_CHINA' | 'CACHE_FILL_DESTINATION_REGION_OTHERS'",
  ).describe('The destination region for cache fill.'),
  'sourceRegion?': type(
    "'CACHE_FILL_SOURCE_REGION_UNSPECIFIED' | 'CACHE_FILL_REGION_ASIA_PACIFIC' | 'CACHE_FILL_SOURCE_REGION_EUROPE' | 'CACHE_FILL_SOURCE_REGION_NORTH_AMERICA' | 'CACHE_FILL_SOURCE_REGION_OCEANIA' | 'CACHE_FILL_SOURCE_REGION_SOUTH_AMERICA'",
  ).describe('The source region for cache fill.'),
})
  .describe('Specifies the regions for Cache Fill.')
  .configure({ ref: 'CacheFillRegions' })

export type CacheFillRegions = typeof CacheFillRegionsSchema.infer

export const EstimationTimePointSchema = type({
  'estimationTimeFrameOffset?': type('string').describe(
    'The point in time, relative to the start of the time frame covered by the cost estimate.',
  ),
})
  .describe('Represents a point in time.')
  .configure({ ref: 'EstimationTimePoint' })

export type EstimationTimePoint = typeof EstimationTimePointSchema.infer

export const UsageRateTimelineEntrySchema = type({
  'effectiveTime?': EstimationTimePointSchema.describe(
    'The effective time for this entry. The usage rate is in effect starting at this time until the effective time of the subsequent entry in the timeline. The last entry defines the usage rate until the end of the `Usage` time frame. Must correspond to an integer number of hours.',
  ),
  'usageRate?': type('number').describe('The usage rate.'),
})
  .describe(
    'A usage rate timeline entry. Each entry specifies a constant usage rate during a time interval.',
  )
  .configure({ ref: 'UsageRateTimelineEntry' })

export type UsageRateTimelineEntry = typeof UsageRateTimelineEntrySchema.infer

export const UsageRateTimelineSchema = type({
  'unit?': type('string').describe(
    'The unit for the usage rate in each timeline entry. If you provide an incorrect unit for an instance, the correct unit is provided in the error message. The supported units are a subset of [The Unified Code for Units of Measure](https://ucum.org/ucum.html) standard: * **Time units (TIME-UNIT)** * `s` second * `min` minute * `h` hour * `d` day * `wk` week * `mo` month * `yr` year * `ms` millisecond * `us` microsecond * `ns` nanosecond * **Basic storage units (BASIC-STORAGE-UNIT)** * `bit` bit * `By` byte * **Count units (COUNT-UNIT)** * `count` count * **Prefixes (PREFIX)** * `k` kilo (10^3) * `M` mega (10^6) * `G` giga (10^9) * `T` tera (10^12) * `P` peta (10^15) * `Ki` kibi (2^10) * `Mi` mebi (2^20) * `Gi` gibi (2^30) * `Ti` tebi (2^40) * `Pi` pebi (2^50) **Grammar** The grammar also includes these connectors: * `/` division or ratio (as an infix operator). For example: `kBy/{email}` or `MiBy/10ms`. * `.` multiplication or composition (as an infix operator). For example: `GBy.d` or `k{watt}.h`. The grammar for a unit is as follows: ``` Expression = Component { "." Component } { "/" Component } ; Component = ( [ PREFIX ] UNIT | "%" ) [ Annotation ] | Annotation | "1" ; UNIT = TIME-UNIT | STORAGE-UNIT | DATA-UNIT | COUNT-UNIT Annotation = "{" NAME "}" ; ``` Examples: * Request per second: `1/s` or `{requests}/s` * GibiBytes: `GiBy` * GibiBytes * seconds: `GiBy.s`',
  ),
  'usageRateTimelineEntries?': type(UsageRateTimelineEntrySchema)
    .array()
    .describe(
      'The timeline entries. Each entry has a start time and usage rate. The start time specifies the effective time of the usage rate. The entries must be sorted by start time in an increasing order.',
    ),
})
  .describe(
    'A timeline of usage rates. Consists of a series of entries, each of which specifies a constant rate of usage during a time interval. Each entry contains an effective time. The usage rate is in effect from that time until the effective time of the subsequent entry, or, for the last entry, for the remaining portion of estimation time frame. Effective times are specified as an offset into the estimation time frame. Usage is considered to be zero until the `effective_time` of the first entry. All subsequent entries must have an effective time greater than the previous entry and less than the estimate time frame. The effective time on all entries must be an integer number of hours.',
  )
  .configure({ ref: 'UsageRateTimeline' })

export type UsageRateTimeline = typeof UsageRateTimelineSchema.infer

export const UsageSchema = type({
  'usageRateTimeline?': UsageRateTimelineSchema.describe(
    'A timeline of usage rates over the estimate interval.',
  ),
})
  .describe('An amount of usage over a time frame.')
  .configure({ ref: 'Usage' })

export type Usage = typeof UsageSchema.infer

export const CloudCdnEgressWorkloadSchema = type({
  'cacheEgressDestination?': type(
    "'CACHE_EGRESS_DESTINATION_UNSPECIFIED' | 'CACHE_EGRESS_DESTINATION_ASIA_PACIFIC' | 'CACHE_EGRESS_DESTINATION_CHINA' | 'CACHE_EGRESS_DESTINATION_EUROPE' | 'CACHE_EGRESS_DESTINATION_NORTH_AMERICA' | 'CACHE_EGRESS_DESTINATION_OCEANIA' | 'CACHE_EGRESS_DESTINATION_LATIN_AMERICA' | 'CACHE_EGRESS_DESTINATION_OTHER_DESTINATIONS'",
  ).describe('The destination for the cache egress charges.'),
  'cacheEgressRate?': UsageSchema.describe(
    'Cache egress usage. The rate of data cache egressed in the destination. For example : units such as "GiBy/s" or "TBy/mo".',
  ),
})
  .describe('Specifies usage for Cloud CDN egress.')
  .configure({ ref: 'CloudCdnEgressWorkload' })

export type CloudCdnEgressWorkload = typeof CloudCdnEgressWorkloadSchema.infer

export const CloudCdnWorkloadSchema = type({
  'cacheFillOriginService?': type(
    "'CACHE_FILL_ORIGIN_SERVICE_UNSPECIFIED' | 'CACHE_FILL_ORIGIN_SERVICE_GOOGLE_CLOUD_STORAGE_BUCKET' | 'CACHE_FILL_ORIGIN_SERVICE_BACKEND_SERVICE'",
  ).describe('The source service for the cache fill.'),
  'cacheFillRate?': UsageSchema.describe(
    'Cache fill usage. The rate of data transferred between cache fill regions. For example: units such as "GiBy/s" or "TBy/mo".',
  ),
  'cacheFillRegions?': CacheFillRegionsSchema.describe(
    'The regions where data is transferred from Google data locations into Google global cache servers. The SKU prices for cache fill across services are the same.',
  ),
  'cacheLookUpRate?': UsageSchema.describe(
    'Cache look up requests. This is specified to indicate the number of requests. For example: units such as "1/s".',
  ),
})
  .describe('Specifies usage for Cloud CDN resources.')
  .configure({ ref: 'CloudCdnWorkload' })

export type CloudCdnWorkload = typeof CloudCdnWorkloadSchema.infer

export const CloudInterconnectEgressWorkloadSchema = type({
  'egressRate?': UsageSchema.describe(
    'Data egress usage. This usage applies when you move or copy data from one Google Cloud service to another service. Expected units such as "GiBy/s, By/s, etc."',
  ),
  'interconnectConnectionLocation?': type(
    "'INTERCONNECT_CONNECTION_LOCATION_UNSPECIFIED' | 'INTERCONNECT_CONNECTION_LOCATION_ASIA' | 'INTERCONNECT_CONNECTION_LOCATION_EUROPE' | 'INTERCONNECT_CONNECTION_LOCATION_NORTH_AMERICA' | 'INTERCONNECT_CONNECTION_LOCATION_SOUTH_AMERICA' | 'INTERCONNECT_CONNECTION_LOCATION_AUSTRALIA'",
  ).describe(
    'Locations in the [Interconnect connection location table](https://cloud.google.com/vpc/network-pricing#interconnect-pricing). This is the interconnect egress charges.',
  ),
})
  .describe(
    'The interconnect egress only includes the Interconnect Egress. Please use the standard egress traffic interface to specify your standard egress usage.',
  )
  .configure({ ref: 'CloudInterconnectEgressWorkload' })

export type CloudInterconnectEgressWorkload = typeof CloudInterconnectEgressWorkloadSchema.infer

export const VlanAttachmentSchema = type({
  'bandwidth?': type(
    "'BANDWIDTH_UNSPECIFIED' | 'BANDWIDTH_BPS_50M' | 'BANDWIDTH_BPS_100M' | 'BANDWIDTH_BPS_200M' | 'BANDWIDTH_BPS_300M' | 'BANDWIDTH_BPS_400M' | 'BANDWIDTH_BPS_500M' | 'BANDWIDTH_BPS_1G' | 'BANDWIDTH_BPS_2G' | 'BANDWIDTH_BPS_5G' | 'BANDWIDTH_BPS_10G' | 'BANDWIDTH_BPS_20G' | 'BANDWIDTH_BPS_50G'",
  ).describe(
    'Capacities in the [pricing table](https://cloud.google.com/vpc/network-pricing#interconnect-pricing) Examples of capacity are: 50/100/200/300/400/500-Mbps, 1/2/5/10/20/50-Gbps.',
  ),
  'vlanCount?': UsageSchema.describe(
    'VLAN usage. This is specified as a unitless quantity which indicates the number of VLAN attachment used in interconnect.',
  ),
})
  .describe('VLAN attachment for cloud interconnect.')
  .configure({ ref: 'VlanAttachment' })

export type VlanAttachment = typeof VlanAttachmentSchema.infer

export const CloudInterconnectWorkloadSchema = type({
  'interconnectAttachments?': type(VlanAttachmentSchema)
    .array()
    .describe('VLAN attachment used for interconnect.'),
  'interconnectType?': type(
    "'INTERCONNECT_TYPE_UNSPECIFIED' | 'INTERCONNECT_TYPE_DEDICATED' | 'INTERCONNECT_TYPE_PARTNER'",
  ).describe('Vlan attachment type.'),
  'linkType?': type(
    "'LINK_TYPE_UNSPECIFIED' | 'LINK_TYPE_ETHERNET_10G_LR' | 'LINK_TYPE_ETHERNET_100G_LR'",
  ).describe('Interconnect circuit link type.'),
  'provisionedLinkCount?': UsageSchema.describe(
    'Interconnect usage. This is specified as a unitless quantity which indicates the number of circuit provisioned in interconnect.',
  ),
})
  .describe('Specifies usage for Cloud Interconnect resources.')
  .configure({ ref: 'CloudInterconnectWorkload' })

export type CloudInterconnectWorkload = typeof CloudInterconnectWorkloadSchema.infer

export const CloudStorageEgressWorkloadSchema = type({
  'destinationContinent?': type(
    "'DESTINATION_CONTINENT_UNSPECIFIED' | 'DESTINATION_CONTINENT_ASIA_PACIFIC' | 'DESTINATION_CONTINENT_AUTRALIA' | 'DESTINATION_CONTINENT_EUROPE' | 'DESTINATION_CONTINENT_NORTH_AMERICA' | 'DESTINATION_CONTINENT_SOUTH_AMERICA'",
  ).describe('Where the data is sent to.'),
  'egressRate?': UsageSchema.describe(
    'Egress usage rate. This usage applies when you move or copy data from one Cloud Storage bucket to another or when another Google Cloud service accesses data in your Cloud Storage bucket. Expected units such as "GiBy/s, By/s, ..."',
  ),
  'sourceContinent?': type(
    "'SOURCE_CONTINENT_UNSPECIFIED' | 'SOURCE_CONTINENT_ASIA_PACIFIC' | 'SOURCE_CONTINENT_AUSTRALIA' | 'SOURCE_CONTINENT_EUROPE' | 'SOURCE_CONTINENT_NORTH_AMERICA' | 'SOURCE_CONTINENT_SOUTH_AMERICA'",
  ).describe('Where the data comes from.'),
})
  .describe(
    'Specification of a network type. Network egress within Google Cloud applies when you move or copy data from one Cloud Storage bucket to another or when another Google Cloud service accesses data in your Cloud Storage bucket.This includes the network egress within Google Cloud and the general network usage.',
  )
  .configure({ ref: 'CloudStorageEgressWorkload' })

export type CloudStorageEgressWorkload = typeof CloudStorageEgressWorkloadSchema.infer

export const DualRegionalSchema = type({
  'name?': type('string').describe(
    'The [location name](https://cloud.google.com/storage/docs/locations#available-locations) where the data is stored. For example: "asia1" for dual region.',
  ),
})
  .describe('Area contains dual locations.')
  .configure({ ref: 'DualRegional' })

export type DualRegional = typeof DualRegionalSchema.infer

export const MultiRegionalSchema = type({
  'name?': type('string').describe(
    'The [location name](https://cloud.google.com/storage/docs/locations#available-locations) where the data is stored. For example: "us" for multi-region.',
  ),
})
  .describe('Area contains multiple locations.')
  .configure({ ref: 'MultiRegional' })

export type MultiRegional = typeof MultiRegionalSchema.infer

export const RegionalSchema = type({
  'name?': type('string').describe(
    'The [location name](https://cloud.google.com/storage/docs/locations#available-locations). For example: "us-central1" for region.',
  ),
})
  .describe('Area contains only one location.')
  .configure({ ref: 'Regional' })

export type Regional = typeof RegionalSchema.infer

export const CloudStorageWorkloadSchema = type({
  'dataRetrieval?': UsageSchema.describe(
    'Data retrieval usage. A retrieval cost applies when data or metadata is read, copied, or rewritten . For example: units such as "GiBy/s" or "By/s".',
  ),
  'dataStored?': UsageSchema.describe(
    'Data storage usage. The amount of data stored in buckets. For example: units such as "GiBy/s" or "TBy/mo".',
  ),
  'dualRegion?': DualRegionalSchema.describe('Specify dual regions.'),
  'multiRegion?': MultiRegionalSchema.describe('Specify multi regions.'),
  'operationA?': UsageSchema.describe(
    'Class A operation usage in Cloud Storage, such as listing the objects in buckets. See the [operations pricing](https://cloud.google.com/storage/pricing#operations-pricing) tables for a list of which operations fall into each class. For example: units such as "1/s".',
  ),
  'operationB?': UsageSchema.describe(
    'Class B operation usage in Cloud Storage, such as `getIamPolicy`. See the [operations pricing](https://cloud.google.com/storage/pricing#operations-pricing) tables for a list of which operations fall into each class. For example: units such as "1/s".',
  ),
  'region?': RegionalSchema.describe('Specify a single region.'),
  'storageClass?': type('string').describe(
    'The [storage class](https://cloud.google.com/storage/docs/storage-classes#classes) of the data and operation. For example: "standard" and "nearline".',
  ),
})
  .describe('Specifies usage of Cloud Storage resources.')
  .configure({ ref: 'CloudStorageWorkload' })

export type CloudStorageWorkload = typeof CloudStorageWorkloadSchema.infer

export const GuestAcceleratorSchema = type({
  'acceleratorCount?': type('string').describe(
    'The number of the guest accelerator cards exposed to each instance.',
  ),
  'acceleratorType?': type('string').describe(
    'The type of the guest accelerator cards. For example: "nvidia-tesla-t4".',
  ),
})
  .describe('Specification of a set of guest accelerators attached to a machine.')
  .configure({ ref: 'GuestAccelerator' })

export type GuestAccelerator = typeof GuestAcceleratorSchema.infer

export const VmResourceBasedCudSchema = type({
  'guestAccelerator?': GuestAcceleratorSchema.describe('Guest accelerator, known as GPU.'),
  'machineSeries?': type('string').describe(
    'The machine series for CUD. For example: "n1" for general purpose N1 machine type commitments. "n2" for general purpose N2 machine type commitments. "e2" for general purpose E2 machine type commitments. "n2d" for general purpose N2D machine type commitments. "t2d" for general purpose T2D machine type commitments. "c2"/"c2d" for compute-optimized commitments. "m1"/"m2" for the memory-optimized commitments. "a2\' for the accelerator-optimized commitments.',
  ),
  'memorySizeGb?': type('number').describe(
    'Memory size of the VM in GB (2^30 bytes). Must be an increment of 0.25 (256 MB).',
  ),
  'plan?': type("'COMMITMENT_PLAN_UNSPECIFIED' | 'TWELVE_MONTH' | 'THIRTY_SIX_MONTH'").describe(
    'Commitment usage plan.',
  ),
  'region?': type('string').describe('The region where the VM runs. For example: "us-central1"'),
  'virtualCpuCount?': type('string').describe(
    'The number of vCPUs. The number of vCPUs must be an integer of 0 or more and can be even or odd.',
  ),
})
  .describe('Specifies a resource-based committed use discount (CUD).')
  .configure({ ref: 'VmResourceBasedCud' })

export type VmResourceBasedCud = typeof VmResourceBasedCudSchema.infer

export const CommitmentSchema = type({
  'name?': type('string').describe(
    'Required. A name for this commitment. All commitments in a CostScenario must have unique names. Each name may be at most 128 characters long.',
  ),
  'vmResourceBasedCud?': VmResourceBasedCudSchema.describe(
    'A resource-based committed use discount (CUD).',
  ),
})
  .describe(
    'Commitments give you the ability to pay a recurring fee in exchange for a benefit, such as a discount for your use. For example, this object might contain details of a [spend-based committed use discount (CUD)](https://cloud.google.com/docs/cuds#spend_based_commitments). Within a CostScenario, adding a commitment includes the cost of the commitment and any discounts.',
  )
  .configure({ ref: 'Commitment' })

export type Commitment = typeof CommitmentSchema.infer

export const MoneySchema = type({
  'currencyCode?': type('string').describe('The three-letter currency code defined in ISO 4217.'),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
  ),
  'units?': type('string').describe(
    'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
  ),
})
  .describe('Represents an amount of money with its currency type.')
  .configure({ ref: 'Money' })

export type Money = typeof MoneySchema.infer

export const CreditEstimateSchema = type({
  'creditAmount?': MoneySchema.describe('The estimated credit amount.'),
  'creditDescription?': type('string').describe('The credit description.'),
  'creditType?': type('string').describe('The credit type.'),
})
  .describe('An estimated credit applied to the costs on a SKU.')
  .configure({ ref: 'CreditEstimate' })

export type CreditEstimate = typeof CreditEstimateSchema.infer

export const CostEstimateSchema = type({
  'creditEstimates?': type(CreditEstimateSchema).array().describe('The estimated credits applied.'),
  'netCostEstimate?': MoneySchema.describe('The estimated net cost after applying credits.'),
  'preCreditCostEstimate?': MoneySchema.describe('The estimated cost prior to applying credits.'),
})
  .describe('An estimated cost.')
  .configure({ ref: 'CostEstimate' })

export type CostEstimate = typeof CostEstimateSchema.infer

export const SkuCostEstimateSchema = type({
  'costEstimate?': CostEstimateSchema.describe('The estimated cost for the usage on this SKU.'),
  'sku?': type('string').describe(
    'The resource name for the SKU. Example: "services/DA34-426B-A397/skus/AA95-CD31-42FE" More information about the SKU can be found in the `skus` field of the `CostEstimationResult`.',
  ),
  'usageAmount?': type('number').describe('The amount of usage on this SKU.'),
  'usageUnit?': type('string').describe('The unit for the usage on this SKU.'),
})
  .describe('Estimated cost for usage on a SKU.')
  .configure({ ref: 'SkuCostEstimate' })

export type SkuCostEstimate = typeof SkuCostEstimateSchema.infer

export const CommitmentCostEstimateSchema = type({
  'commitmentTotalCostEstimate?': CostEstimateSchema.describe(
    'Total estimated costs for the commitment.',
  ),
  'name?': type('string').describe(
    'The name of the commitment, as specified in the `CostScenario`.',
  ),
  'skuCostEstimates?': type(SkuCostEstimateSchema)
    .array()
    .describe('Estimated costs for each SKU in the commitment.'),
})
  .describe('Estimated cost for a commitment.')
  .configure({ ref: 'CommitmentCostEstimate' })

export type CommitmentCostEstimate = typeof CommitmentCostEstimateSchema.infer

export const CustomMachineTypeSchema = type({
  'machineSeries?': type('string').describe(
    'Required. The machine series. Only certain [machine series](https://cloud.google.com/compute/docs/general-purpose-machines#custom_machine_types) support custom configurations. For example: "n1".',
  ),
  'memorySizeGb?': type('number').describe(
    'Required. Memory size of the VM in GB (2^30 bytes). Must be an increment of 0.25 (256 MB). Each [machine series](https://cloud.google.com/compute/docs/machine-types#machine_type_comparison) has limitations on allowed values for the ratio of memory-to-vCPU count.',
  ),
  'virtualCpuCount?': type('string').describe(
    'Required. The number of vCPUs. The allowed values depend on the [machine series](https://cloud.google.com/compute/docs/machine-types#machine_type_comparison).',
  ),
})
  .describe('Specification of a custom machine type.')
  .configure({ ref: 'CustomMachineType' })

export type CustomMachineType = typeof CustomMachineTypeSchema.infer

export const PredefinedMachineTypeSchema = type({
  'machineType?': type('string').describe(
    'The [machine type](https://cloud.google.com/compute/docs/machine-types). For example: "n1-standard1".',
  ),
})
  .describe('Specification of a predefined machine type.')
  .configure({ ref: 'PredefinedMachineType' })

export type PredefinedMachineType = typeof PredefinedMachineTypeSchema.infer

export const MachineTypeSchema = type({
  'customMachineType?': CustomMachineTypeSchema,
  'predefinedMachineType?': PredefinedMachineTypeSchema,
})
  .describe('Specification of machine series, memory, and number of vCPUs.')
  .configure({ ref: 'MachineType' })

export type MachineType = typeof MachineTypeSchema.infer

export const PersistentDiskSchema = type({
  'diskSize?': UsageSchema.describe('Specifies the size of disk. Must be at least 10 GB.'),
  'diskType?': type('string').describe(
    'The [disk type](https://cloud.google.com/compute/docs/disks#disk-types). For example: "pd-standard".',
  ),
  'provisionedIops?': UsageSchema.describe(
    'Indicates how many IOPS to provision for the disk for extreme persistent disks. This sets the number of I/O operations per second that the disk can handle. Values must be between 10,000 and 120,000.',
  ),
  'scope?': type("'SCOPE_UNSPECIFIED' | 'SCOPE_ZONAL' | 'SCOPE_REGIONAL'").describe(
    'The geographic scope of the disk. Defaults to `SCOPE_ZONAL` if not specified.',
  ),
})
  .describe('Specification of a persistent disk attached to a VM.')
  .configure({ ref: 'PersistentDisk' })

export type PersistentDisk = typeof PersistentDiskSchema.infer

export const ComputeVmWorkloadSchema = type({
  'enableConfidentialCompute?': type('boolean').describe(
    'Defines whether each instance has confidential compute enabled.',
  ),
  'guestAccelerator?': GuestAcceleratorSchema.describe(
    'Guest accelerators attached to each machine.',
  ),
  'instancesRunning?': UsageSchema.describe(
    'VM usage. This is specified as a unitless quantity which indicates the number of instances running.',
  ),
  'licenses?': type('string[]').describe('Premium image licenses used by each instance.'),
  'machineType?': MachineTypeSchema.describe('The machine type.'),
  'persistentDisks?': type(PersistentDiskSchema)
    .array()
    .describe('Persistent disks attached to each instance. Must include a boot disk.'),
  'preemptible?': type('boolean').describe('Defines whether each instance is preemptible.'),
  'region?': type('string').describe(
    'The [region](https://cloud.google.com/compute/docs/regions-zones) where the VMs run. For example: "us-central1".',
  ),
})
  .describe('Specificies usage of a set of identical compute VM instances.')
  .configure({ ref: 'ComputeVmWorkload' })

export type ComputeVmWorkload = typeof ComputeVmWorkloadSchema.infer

export const WorkloadCostEstimateSchema = type({
  'name?': type('string').describe('The name of the workload, as specified in the `CostScenario`.'),
  'skuCostEstimates?': type(SkuCostEstimateSchema)
    .array()
    .describe('Estimated costs for each SKU in the workload.'),
  'workloadTotalCostEstimate?': CostEstimateSchema.describe(
    'Total estimated costs for the workload.',
  ),
})
  .describe('Estimated cost for a workload.')
  .configure({ ref: 'WorkloadCostEstimate' })

export type WorkloadCostEstimate = typeof WorkloadCostEstimateSchema.infer

export const SegmentCostEstimateSchema = type({
  'commitmentCostEstimates?': type(CommitmentCostEstimateSchema)
    .array()
    .describe('Estimated costs for each commitment.'),
  'segmentStartTime?': EstimationTimePointSchema.describe(
    'Timestamp for the start of the segment.',
  ),
  'segmentTotalCostEstimate?': CostEstimateSchema.describe(
    'Total estimated costs for the time segment.',
  ),
  'workloadCostEstimates?': type(WorkloadCostEstimateSchema)
    .array()
    .describe('Estimated costs for each workload.'),
})
  .describe('Workload cost estimates for a single time segment.')
  .configure({ ref: 'SegmentCostEstimate' })

export type SegmentCostEstimate = typeof SegmentCostEstimateSchema.infer

export const RateTierSchema = type({
  'price?': MoneySchema.describe('The price for this tier.'),
  'startAmount?': type('number').describe(
    'The magnitude of usage in which the tier interval begins. Example: "From 100 GiBi the price is $1 per byte" implies `start_amount` = 100',
  ),
})
  .describe('Pricing details for a service tier.')
  .configure({ ref: 'RateTier' })

export type RateTier = typeof RateTierSchema.infer

export const RateSchema = type({
  'tiers?': type(RateTierSchema).array().describe('The service tiers.'),
  'unit?': type('string').describe(
    "The SKU's pricing unit. For example, if the tier price is $1 per 1000000 Bytes, then this field will show 'By'. The `start_amount` field in each tier will be in this unit.",
  ),
  'unitCount?': type('number').describe(
    "The SKU's count for the pricing unit. For example, if the tier price is $1 per 1000000 Bytes, then this column will show 1000000.",
  ),
})
  .describe('A SKU price consisting of tiered rates.')
  .configure({ ref: 'Rate' })

export type Rate = typeof RateSchema.infer

export const PriceSchema = type({
  'effectiveTime?': EstimationTimePointSchema.describe(
    'The timestamp within the estimation time frame when the price was set.',
  ),
  'priceType?': type('string').describe('The type of price. Possible values: "RATE"'),
  'rate?': RateSchema.describe('A set of tiered rates.'),
})
  .describe('The price of a SKU at a point int time.')
  .configure({ ref: 'Price' })

export type Price = typeof PriceSchema.infer

export const SkuSchema = type({
  'displayName?': type('string').describe(
    'The display name for the SKU. Example: A2 Instance Core running in Americas',
  ),
  'prices?': type(PriceSchema)
    .array()
    .describe(
      'A timeline of prices for a SKU in chronological order. Note: The API currently only supports using a constant price for the entire estimation time frame so this list will contain a single value.',
    ),
  'sku?': type('string').describe(
    'The resource name for the SKU. Example: "services/DA34-426B-A397/skus/AA95-CD31-42FE"',
  ),
})
  .describe('Information about SKUs appearing in the cost estimate.')
  .configure({ ref: 'Sku' })

export type Sku = typeof SkuSchema.infer

export const CostEstimationResultSchema = type({
  'currencyCode?': type('string').describe(
    'Required. The ISO 4217 currency code for the cost estimate.',
  ),
  'segmentCostEstimates?': type(SegmentCostEstimateSchema)
    .array()
    .describe('Required. Estimated costs for each idealized month of a `CostScenario`.'),
  'skus?': type(SkuSchema)
    .array()
    .describe('Required. Information about SKUs used in the estimate.'),
})
  .describe('The result of a estimating the costs of a `CostScenario`.')
  .configure({ ref: 'CostEstimationResult' })

export type CostEstimationResult = typeof CostEstimationResultSchema.infer

export const ScenarioConfigSchema = type({
  'estimateDuration?': type('string').describe(
    'Time frame for the estimate. Workloads must specify usage for this duration. Duration must be at least 1 hour (3,600 seconds) and at most 10 years (315,360,000 seconds). The calculations for years and months are based on a 730-hour (2,628,000-second) month. For durations longer than one month (2,628,000 seconds), the duration is rounded up to the next month, so the estimate shows you the costs for full months. For example, a duration of 3,232,800 seconds (roughly 5 weeks) is rounded up to 2 months.',
  ),
})
  .describe('Configuration for a CostScenario. Specifies how costs are calculated.')
  .configure({ ref: 'ScenarioConfig' })

export type ScenarioConfig = typeof ScenarioConfigSchema.infer

export const PremiumTierEgressWorkloadSchema = type({
  'destinationContinent?': type(
    "'DESTINATION_CONTINENT_UNSPECIFIED' | 'DESTINATION_CONTINENT_ASIA_PACIFIC' | 'DESTINATION_CONTINENT_AFRICA' | 'DESTINATION_CONTINENT_NORTH_AMERICA' | 'DESTINATION_CONTINENT_AUTRALIA' | 'DESTINATION_CONTINENT_CENTRAL_AMERICA' | 'DESTINATION_CONTINENT_CHINA' | 'DESTINATION_CONTINENT_EASTERN_EUROPE' | 'DESTINATION_CONTINENT_WESTERN_EUROPE' | 'DESTINATION_CONTINENT_EMEA' | 'DESTINATION_CONTINENT_INDIA' | 'DESTINATION_CONTINENT_MIDDLE_EAST' | 'DESTINATION_CONTINENT_SOUTH_AMERICA'",
  ).describe('Where the data is sent to.'),
  'egressRate?': UsageSchema.describe(
    'Premium Tier egress usage. Expected units such as "GiBy/s, By/s, etc."',
  ),
  'sourceRegion?': type('string').describe(
    'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data comes from.',
  ),
})
  .describe('Specify Premium Tier Internet egress networking.')
  .configure({ ref: 'PremiumTierEgressWorkload' })

export type PremiumTierEgressWorkload = typeof PremiumTierEgressWorkloadSchema.infer

export const StandardTierEgressWorkloadSchema = type({
  'egressRate?': UsageSchema.describe(
    'Standard tier egress usage. Expected units such as "GiBy/s, By/s, etc."',
  ),
  'sourceRegion?': type('string').describe(
    'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data comes from.',
  ),
})
  .describe('Specify Standard Tier Internet egress networking.')
  .configure({ ref: 'StandardTierEgressWorkload' })

export type StandardTierEgressWorkload = typeof StandardTierEgressWorkloadSchema.infer

export const InterRegionEgressSchema = type({
  'destinationRegion?': type('string').describe(
    'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data goes to.',
  ),
  'egressRate?': UsageSchema.describe(
    'VM to VM egress usage. Expected units such as "GiBy/s, By/s, etc."',
  ),
  'sourceRegion?': type('string').describe(
    'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data comes from.',
  ),
})
  .describe('Egress traffic between two regions.')
  .configure({ ref: 'InterRegionEgress' })

export type InterRegionEgress = typeof InterRegionEgressSchema.infer

export const IntraRegionEgressSchema = type({
  'egressRate?': UsageSchema.describe(
    'VM to VM egress usage. Expected units such as "GiBy/s, By/s, etc."',
  ),
})
  .describe(
    "Egress traffic within the same region. When source region and destination region are in the same zone, using the internal IP addresses, there isn't any egress charge.",
  )
  .configure({ ref: 'IntraRegionEgress' })

export type IntraRegionEgress = typeof IntraRegionEgressSchema.infer

export const VmToVmEgressWorkloadSchema = type({
  'interRegionEgress?': InterRegionEgressSchema,
  'intraRegionEgress?': IntraRegionEgressSchema,
})
  .describe('Specify VM to VM egress.')
  .configure({ ref: 'VmToVmEgressWorkload' })

export type VmToVmEgressWorkload = typeof VmToVmEgressWorkloadSchema.infer

export const WorkloadSchema = type({
  'cloudCdnEgressWorkload?': CloudCdnEgressWorkloadSchema.describe(
    'Usage on Google Cloud CDN Egress.',
  ),
  'cloudCdnWorkload?': CloudCdnWorkloadSchema.describe('Usage on Google Cloud CDN.'),
  'cloudInterconnectEgressWorkload?': CloudInterconnectEgressWorkloadSchema.describe(
    'Usage on Google Cloud Interconnect Egress.',
  ),
  'cloudInterconnectWorkload?': CloudInterconnectWorkloadSchema.describe(
    'Usage on Google Cloud Interconnect.',
  ),
  'cloudStorageEgressWorkload?': CloudStorageEgressWorkloadSchema.describe(
    'Usage on a cloud storage egress.',
  ),
  'cloudStorageWorkload?': CloudStorageWorkloadSchema.describe('Usage on Google Cloud Storage.'),
  'computeVmWorkload?': ComputeVmWorkloadSchema.describe(
    'Usage of a Google Compute Engine Virtual Machine.',
  ),
  'name?': type('string').describe(
    'Required. A name for this workload. All workloads in a `CostScenario` must have a unique `name`. Each `name` may be at most 128 characters long.',
  ),
  'premiumTierEgressWorkload?': PremiumTierEgressWorkloadSchema.describe(
    'Usage on Premium Tier Internet Egress.',
  ),
  'standardTierEgressWorkload?': StandardTierEgressWorkloadSchema.describe(
    'Usage on Standard Tier Internet Egress.',
  ),
  'vmToVmEgressWorkload?': VmToVmEgressWorkloadSchema.describe('Usage on Vm to Vm Egress.'),
})
  .describe(
    'Specifies usage on a single Google Cloud product over a time frame. Each Google Cloud product has its own message, containing specific product configuration parameters of the product usage amounts along each dimension in which the product is billed.',
  )
  .configure({ ref: 'Workload' })

export type Workload = typeof WorkloadSchema.infer

export const CostScenarioSchema = type({
  'commitments?': type(CommitmentSchema)
    .array()
    .describe(
      'New commitments to estimate the costs for. The cost of the commitments will be included in the estimate result and discounts the commitment entitles will be included in the workload cost estimates. A maximum of 100 workloads can be provided.',
    ),
  'scenarioConfig?': ScenarioConfigSchema.describe('Configuration for the scenario.'),
  'workloads?': type(WorkloadSchema)
    .array()
    .describe(
      'The Google Cloud usage whose costs are estimated. A maximum of 100 workloads can be provided.',
    ),
})
  .describe(
    'Encapsulates all the information needed to perform a cost estimate. It includes a specification of the Google Cloud usage whose costs are estimated, and configuration options.',
  )
  .configure({ ref: 'CostScenario' })

export type CostScenario = typeof CostScenarioSchema.infer

export const EstimateCostScenarioForBillingAccountRequestSchema = type({
  'costScenario?': CostScenarioSchema.describe('The scenario to estimate costs for.'),
})
  .describe('Request for EstimateCostScenarioForBillingAccount.')
  .configure({ ref: 'EstimateCostScenarioForBillingAccountRequest' })

export type EstimateCostScenarioForBillingAccountRequest =
  typeof EstimateCostScenarioForBillingAccountRequestSchema.infer

export const EstimateCostScenarioForBillingAccountResponseSchema = type({
  'costEstimationResult?': CostEstimationResultSchema.describe(
    'The result of the cost estimation.',
  ),
})
  .describe('Response for EstimateCostScenarioForBillingAccount')
  .configure({ ref: 'EstimateCostScenarioForBillingAccountResponse' })

export type EstimateCostScenarioForBillingAccountResponse =
  typeof EstimateCostScenarioForBillingAccountResponseSchema.infer

export const EstimateCostScenarioWithListPriceRequestSchema = type({
  'costScenario?': CostScenarioSchema.describe('The scenario to estimate costs for.'),
})
  .describe('Request for EstimateCostScenarioWithListPrice.')
  .configure({ ref: 'EstimateCostScenarioWithListPriceRequest' })

export type EstimateCostScenarioWithListPriceRequest =
  typeof EstimateCostScenarioWithListPriceRequestSchema.infer

export const EstimateCostScenarioWithListPriceResponseSchema = type({
  'costEstimationResult?': CostEstimationResultSchema.describe(
    'The result of the cost estimation.',
  ),
})
  .describe('Response for EstimateCostScenarioWithListPrice')
  .configure({ ref: 'EstimateCostScenarioWithListPriceResponse' })

export type EstimateCostScenarioWithListPriceResponse =
  typeof EstimateCostScenarioWithListPriceResponseSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-billing':
          'View and manage your Google Cloud Platform billing accounts',
        'https://www.googleapis.com/auth/cloud-billing.readonly':
          'View your Google Cloud Platform billing accounts',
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
        'https://www.googleapis.com/auth/cloud-billing':
          'View and manage your Google Cloud Platform billing accounts',
        'https://www.googleapis.com/auth/cloud-billing.readonly':
          'View your Google Cloud Platform billing accounts',
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
