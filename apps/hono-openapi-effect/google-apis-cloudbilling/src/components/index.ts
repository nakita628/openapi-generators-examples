import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const CacheFillRegionsSchema = Schema.Struct({
  destinationRegion: Schema.optionalKey(
    Schema.Literals([
      'CACHE_FILL_DESTINATION_REGION_UNSPECIFIED',
      'CACHE_FILL_DESTINATION_REGION_ASIA_PACIFIC',
      'CACHE_FILL_DESTINATION_REGION_EUROPE',
      'CACHE_FILL_DESTINATION_REGION_NORTH_AMERICA',
      'CACHE_FILL_DESTINATION_REGION_OCEANIA',
      'CACHE_FILL_DESTINATION_REGION_SOUTH_AMERICA',
      'CACHE_FILL_DESTINATION_REGION_CHINA',
      'CACHE_FILL_DESTINATION_REGION_OTHERS',
    ]).annotate({ description: 'The destination region for cache fill.' }),
  ),
  sourceRegion: Schema.optionalKey(
    Schema.Literals([
      'CACHE_FILL_SOURCE_REGION_UNSPECIFIED',
      'CACHE_FILL_REGION_ASIA_PACIFIC',
      'CACHE_FILL_SOURCE_REGION_EUROPE',
      'CACHE_FILL_SOURCE_REGION_NORTH_AMERICA',
      'CACHE_FILL_SOURCE_REGION_OCEANIA',
      'CACHE_FILL_SOURCE_REGION_SOUTH_AMERICA',
    ]).annotate({ description: 'The source region for cache fill.' }),
  ),
})
  .annotate({ description: 'Specifies the regions for Cache Fill.' })
  .annotate({ identifier: 'CacheFillRegions' })

export type CacheFillRegions = Schema.Schema.Type<typeof CacheFillRegionsSchema>

export const EstimationTimePointSchema = Schema.Struct({
  estimationTimeFrameOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The point in time, relative to the start of the time frame covered by the cost estimate.',
    }),
  ),
})
  .annotate({ description: 'Represents a point in time.' })
  .annotate({ identifier: 'EstimationTimePoint' })

export type EstimationTimePoint = Schema.Schema.Type<typeof EstimationTimePointSchema>

export const UsageRateTimelineEntrySchema = Schema.Struct({
  effectiveTime: Schema.optionalKey(
    EstimationTimePointSchema.annotate({
      description:
        'The effective time for this entry. The usage rate is in effect starting at this time until the effective time of the subsequent entry in the timeline. The last entry defines the usage rate until the end of the `Usage` time frame. Must correspond to an integer number of hours.',
    }),
  ),
  usageRate: Schema.optionalKey(Schema.Number.annotate({ description: 'The usage rate.' })),
})
  .annotate({
    description:
      'A usage rate timeline entry. Each entry specifies a constant usage rate during a time interval.',
  })
  .annotate({ identifier: 'UsageRateTimelineEntry' })

export type UsageRateTimelineEntry = Schema.Schema.Type<typeof UsageRateTimelineEntrySchema>

export const UsageRateTimelineSchema = Schema.Struct({
  unit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unit for the usage rate in each timeline entry. If you provide an incorrect unit for an instance, the correct unit is provided in the error message. The supported units are a subset of [The Unified Code for Units of Measure](https://ucum.org/ucum.html) standard: * **Time units (TIME-UNIT)** * `s` second * `min` minute * `h` hour * `d` day * `wk` week * `mo` month * `yr` year * `ms` millisecond * `us` microsecond * `ns` nanosecond * **Basic storage units (BASIC-STORAGE-UNIT)** * `bit` bit * `By` byte * **Count units (COUNT-UNIT)** * `count` count * **Prefixes (PREFIX)** * `k` kilo (10^3) * `M` mega (10^6) * `G` giga (10^9) * `T` tera (10^12) * `P` peta (10^15) * `Ki` kibi (2^10) * `Mi` mebi (2^20) * `Gi` gibi (2^30) * `Ti` tebi (2^40) * `Pi` pebi (2^50) **Grammar** The grammar also includes these connectors: * `/` division or ratio (as an infix operator). For example: `kBy/{email}` or `MiBy/10ms`. * `.` multiplication or composition (as an infix operator). For example: `GBy.d` or `k{watt}.h`. The grammar for a unit is as follows: ``` Expression = Component { "." Component } { "/" Component } ; Component = ( [ PREFIX ] UNIT | "%" ) [ Annotation ] | Annotation | "1" ; UNIT = TIME-UNIT | STORAGE-UNIT | DATA-UNIT | COUNT-UNIT Annotation = "{" NAME "}" ; ``` Examples: * Request per second: `1/s` or `{requests}/s` * GibiBytes: `GiBy` * GibiBytes * seconds: `GiBy.s`',
    }),
  ),
  usageRateTimelineEntries: Schema.optionalKey(
    Schema.Array(UsageRateTimelineEntrySchema).annotate({
      description:
        'The timeline entries. Each entry has a start time and usage rate. The start time specifies the effective time of the usage rate. The entries must be sorted by start time in an increasing order.',
    }),
  ),
})
  .annotate({
    description:
      'A timeline of usage rates. Consists of a series of entries, each of which specifies a constant rate of usage during a time interval. Each entry contains an effective time. The usage rate is in effect from that time until the effective time of the subsequent entry, or, for the last entry, for the remaining portion of estimation time frame. Effective times are specified as an offset into the estimation time frame. Usage is considered to be zero until the `effective_time` of the first entry. All subsequent entries must have an effective time greater than the previous entry and less than the estimate time frame. The effective time on all entries must be an integer number of hours.',
  })
  .annotate({ identifier: 'UsageRateTimeline' })

export type UsageRateTimeline = Schema.Schema.Type<typeof UsageRateTimelineSchema>

export const UsageSchema = Schema.Struct({
  usageRateTimeline: Schema.optionalKey(
    UsageRateTimelineSchema.annotate({
      description: 'A timeline of usage rates over the estimate interval.',
    }),
  ),
})
  .annotate({ description: 'An amount of usage over a time frame.' })
  .annotate({ identifier: 'Usage' })

export type Usage = Schema.Schema.Type<typeof UsageSchema>

export const CloudCdnEgressWorkloadSchema = Schema.Struct({
  cacheEgressDestination: Schema.optionalKey(
    Schema.Literals([
      'CACHE_EGRESS_DESTINATION_UNSPECIFIED',
      'CACHE_EGRESS_DESTINATION_ASIA_PACIFIC',
      'CACHE_EGRESS_DESTINATION_CHINA',
      'CACHE_EGRESS_DESTINATION_EUROPE',
      'CACHE_EGRESS_DESTINATION_NORTH_AMERICA',
      'CACHE_EGRESS_DESTINATION_OCEANIA',
      'CACHE_EGRESS_DESTINATION_LATIN_AMERICA',
      'CACHE_EGRESS_DESTINATION_OTHER_DESTINATIONS',
    ]).annotate({ description: 'The destination for the cache egress charges.' }),
  ),
  cacheEgressRate: Schema.optionalKey(
    UsageSchema.annotate({
      description:
        'Cache egress usage. The rate of data cache egressed in the destination. For example : units such as "GiBy/s" or "TBy/mo".',
    }),
  ),
})
  .annotate({ description: 'Specifies usage for Cloud CDN egress.' })
  .annotate({ identifier: 'CloudCdnEgressWorkload' })

export type CloudCdnEgressWorkload = Schema.Schema.Type<typeof CloudCdnEgressWorkloadSchema>

export const CloudCdnWorkloadSchema = Schema.Struct({
  cacheFillOriginService: Schema.optionalKey(
    Schema.Literals([
      'CACHE_FILL_ORIGIN_SERVICE_UNSPECIFIED',
      'CACHE_FILL_ORIGIN_SERVICE_GOOGLE_CLOUD_STORAGE_BUCKET',
      'CACHE_FILL_ORIGIN_SERVICE_BACKEND_SERVICE',
    ]).annotate({ description: 'The source service for the cache fill.' }),
  ),
  cacheFillRate: Schema.optionalKey(
    UsageSchema.annotate({
      description:
        'Cache fill usage. The rate of data transferred between cache fill regions. For example: units such as "GiBy/s" or "TBy/mo".',
    }),
  ),
  cacheFillRegions: Schema.optionalKey(
    CacheFillRegionsSchema.annotate({
      description:
        'The regions where data is transferred from Google data locations into Google global cache servers. The SKU prices for cache fill across services are the same.',
    }),
  ),
  cacheLookUpRate: Schema.optionalKey(
    UsageSchema.annotate({
      description:
        'Cache look up requests. This is specified to indicate the number of requests. For example: units such as "1/s".',
    }),
  ),
})
  .annotate({ description: 'Specifies usage for Cloud CDN resources.' })
  .annotate({ identifier: 'CloudCdnWorkload' })

export type CloudCdnWorkload = Schema.Schema.Type<typeof CloudCdnWorkloadSchema>

export const CloudInterconnectEgressWorkloadSchema = Schema.Struct({
  egressRate: Schema.optionalKey(
    UsageSchema.annotate({
      description:
        'Data egress usage. This usage applies when you move or copy data from one Google Cloud service to another service. Expected units such as "GiBy/s, By/s, etc."',
    }),
  ),
  interconnectConnectionLocation: Schema.optionalKey(
    Schema.Literals([
      'INTERCONNECT_CONNECTION_LOCATION_UNSPECIFIED',
      'INTERCONNECT_CONNECTION_LOCATION_ASIA',
      'INTERCONNECT_CONNECTION_LOCATION_EUROPE',
      'INTERCONNECT_CONNECTION_LOCATION_NORTH_AMERICA',
      'INTERCONNECT_CONNECTION_LOCATION_SOUTH_AMERICA',
      'INTERCONNECT_CONNECTION_LOCATION_AUSTRALIA',
    ]).annotate({
      description:
        'Locations in the [Interconnect connection location table](https://cloud.google.com/vpc/network-pricing#interconnect-pricing). This is the interconnect egress charges.',
    }),
  ),
})
  .annotate({
    description:
      'The interconnect egress only includes the Interconnect Egress. Please use the standard egress traffic interface to specify your standard egress usage.',
  })
  .annotate({ identifier: 'CloudInterconnectEgressWorkload' })

export type CloudInterconnectEgressWorkload = Schema.Schema.Type<
  typeof CloudInterconnectEgressWorkloadSchema
>

export const VlanAttachmentSchema = Schema.Struct({
  bandwidth: Schema.optionalKey(
    Schema.Literals([
      'BANDWIDTH_UNSPECIFIED',
      'BANDWIDTH_BPS_50M',
      'BANDWIDTH_BPS_100M',
      'BANDWIDTH_BPS_200M',
      'BANDWIDTH_BPS_300M',
      'BANDWIDTH_BPS_400M',
      'BANDWIDTH_BPS_500M',
      'BANDWIDTH_BPS_1G',
      'BANDWIDTH_BPS_2G',
      'BANDWIDTH_BPS_5G',
      'BANDWIDTH_BPS_10G',
      'BANDWIDTH_BPS_20G',
      'BANDWIDTH_BPS_50G',
    ]).annotate({
      description:
        'Capacities in the [pricing table](https://cloud.google.com/vpc/network-pricing#interconnect-pricing) Examples of capacity are: 50/100/200/300/400/500-Mbps, 1/2/5/10/20/50-Gbps.',
    }),
  ),
  vlanCount: Schema.optionalKey(
    UsageSchema.annotate({
      description:
        'VLAN usage. This is specified as a unitless quantity which indicates the number of VLAN attachment used in interconnect.',
    }),
  ),
})
  .annotate({ description: 'VLAN attachment for cloud interconnect.' })
  .annotate({ identifier: 'VlanAttachment' })

export type VlanAttachment = Schema.Schema.Type<typeof VlanAttachmentSchema>

export const CloudInterconnectWorkloadSchema = Schema.Struct({
  interconnectAttachments: Schema.optionalKey(
    Schema.Array(VlanAttachmentSchema).annotate({
      description: 'VLAN attachment used for interconnect.',
    }),
  ),
  interconnectType: Schema.optionalKey(
    Schema.Literals([
      'INTERCONNECT_TYPE_UNSPECIFIED',
      'INTERCONNECT_TYPE_DEDICATED',
      'INTERCONNECT_TYPE_PARTNER',
    ]).annotate({ description: 'Vlan attachment type.' }),
  ),
  linkType: Schema.optionalKey(
    Schema.Literals([
      'LINK_TYPE_UNSPECIFIED',
      'LINK_TYPE_ETHERNET_10G_LR',
      'LINK_TYPE_ETHERNET_100G_LR',
    ]).annotate({ description: 'Interconnect circuit link type.' }),
  ),
  provisionedLinkCount: Schema.optionalKey(
    UsageSchema.annotate({
      description:
        'Interconnect usage. This is specified as a unitless quantity which indicates the number of circuit provisioned in interconnect.',
    }),
  ),
})
  .annotate({ description: 'Specifies usage for Cloud Interconnect resources.' })
  .annotate({ identifier: 'CloudInterconnectWorkload' })

export type CloudInterconnectWorkload = Schema.Schema.Type<typeof CloudInterconnectWorkloadSchema>

export const CloudStorageEgressWorkloadSchema = Schema.Struct({
  destinationContinent: Schema.optionalKey(
    Schema.Literals([
      'DESTINATION_CONTINENT_UNSPECIFIED',
      'DESTINATION_CONTINENT_ASIA_PACIFIC',
      'DESTINATION_CONTINENT_AUTRALIA',
      'DESTINATION_CONTINENT_EUROPE',
      'DESTINATION_CONTINENT_NORTH_AMERICA',
      'DESTINATION_CONTINENT_SOUTH_AMERICA',
    ]).annotate({ description: 'Where the data is sent to.' }),
  ),
  egressRate: Schema.optionalKey(
    UsageSchema.annotate({
      description:
        'Egress usage rate. This usage applies when you move or copy data from one Cloud Storage bucket to another or when another Google Cloud service accesses data in your Cloud Storage bucket. Expected units such as "GiBy/s, By/s, ..."',
    }),
  ),
  sourceContinent: Schema.optionalKey(
    Schema.Literals([
      'SOURCE_CONTINENT_UNSPECIFIED',
      'SOURCE_CONTINENT_ASIA_PACIFIC',
      'SOURCE_CONTINENT_AUSTRALIA',
      'SOURCE_CONTINENT_EUROPE',
      'SOURCE_CONTINENT_NORTH_AMERICA',
      'SOURCE_CONTINENT_SOUTH_AMERICA',
    ]).annotate({ description: 'Where the data comes from.' }),
  ),
})
  .annotate({
    description:
      'Specification of a network type. Network egress within Google Cloud applies when you move or copy data from one Cloud Storage bucket to another or when another Google Cloud service accesses data in your Cloud Storage bucket.This includes the network egress within Google Cloud and the general network usage.',
  })
  .annotate({ identifier: 'CloudStorageEgressWorkload' })

export type CloudStorageEgressWorkload = Schema.Schema.Type<typeof CloudStorageEgressWorkloadSchema>

export const DualRegionalSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [location name](https://cloud.google.com/storage/docs/locations#available-locations) where the data is stored. For example: "asia1" for dual region.',
    }),
  ),
})
  .annotate({ description: 'Area contains dual locations.' })
  .annotate({ identifier: 'DualRegional' })

export type DualRegional = Schema.Schema.Type<typeof DualRegionalSchema>

export const MultiRegionalSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [location name](https://cloud.google.com/storage/docs/locations#available-locations) where the data is stored. For example: "us" for multi-region.',
    }),
  ),
})
  .annotate({ description: 'Area contains multiple locations.' })
  .annotate({ identifier: 'MultiRegional' })

export type MultiRegional = Schema.Schema.Type<typeof MultiRegionalSchema>

export const RegionalSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [location name](https://cloud.google.com/storage/docs/locations#available-locations). For example: "us-central1" for region.',
    }),
  ),
})
  .annotate({ description: 'Area contains only one location.' })
  .annotate({ identifier: 'Regional' })

export type Regional = Schema.Schema.Type<typeof RegionalSchema>

export const CloudStorageWorkloadSchema = Schema.Struct({
  dataRetrieval: Schema.optionalKey(
    UsageSchema.annotate({
      description:
        'Data retrieval usage. A retrieval cost applies when data or metadata is read, copied, or rewritten . For example: units such as "GiBy/s" or "By/s".',
    }),
  ),
  dataStored: Schema.optionalKey(
    UsageSchema.annotate({
      description:
        'Data storage usage. The amount of data stored in buckets. For example: units such as "GiBy/s" or "TBy/mo".',
    }),
  ),
  dualRegion: Schema.optionalKey(
    DualRegionalSchema.annotate({ description: 'Specify dual regions.' }),
  ),
  multiRegion: Schema.optionalKey(
    MultiRegionalSchema.annotate({ description: 'Specify multi regions.' }),
  ),
  operationA: Schema.optionalKey(
    UsageSchema.annotate({
      description:
        'Class A operation usage in Cloud Storage, such as listing the objects in buckets. See the [operations pricing](https://cloud.google.com/storage/pricing#operations-pricing) tables for a list of which operations fall into each class. For example: units such as "1/s".',
    }),
  ),
  operationB: Schema.optionalKey(
    UsageSchema.annotate({
      description:
        'Class B operation usage in Cloud Storage, such as `getIamPolicy`. See the [operations pricing](https://cloud.google.com/storage/pricing#operations-pricing) tables for a list of which operations fall into each class. For example: units such as "1/s".',
    }),
  ),
  region: Schema.optionalKey(RegionalSchema.annotate({ description: 'Specify a single region.' })),
  storageClass: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [storage class](https://cloud.google.com/storage/docs/storage-classes#classes) of the data and operation. For example: "standard" and "nearline".',
    }),
  ),
})
  .annotate({ description: 'Specifies usage of Cloud Storage resources.' })
  .annotate({ identifier: 'CloudStorageWorkload' })

export type CloudStorageWorkload = Schema.Schema.Type<typeof CloudStorageWorkloadSchema>

export const GuestAcceleratorSchema = Schema.Struct({
  acceleratorCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of the guest accelerator cards exposed to each instance.',
    }),
  ),
  acceleratorType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the guest accelerator cards. For example: "nvidia-tesla-t4".',
    }),
  ),
})
  .annotate({ description: 'Specification of a set of guest accelerators attached to a machine.' })
  .annotate({ identifier: 'GuestAccelerator' })

export type GuestAccelerator = Schema.Schema.Type<typeof GuestAcceleratorSchema>

export const VmResourceBasedCudSchema = Schema.Struct({
  guestAccelerator: Schema.optionalKey(
    GuestAcceleratorSchema.annotate({ description: 'Guest accelerator, known as GPU.' }),
  ),
  machineSeries: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The machine series for CUD. For example: "n1" for general purpose N1 machine type commitments. "n2" for general purpose N2 machine type commitments. "e2" for general purpose E2 machine type commitments. "n2d" for general purpose N2D machine type commitments. "t2d" for general purpose T2D machine type commitments. "c2"/"c2d" for compute-optimized commitments. "m1"/"m2" for the memory-optimized commitments. "a2\' for the accelerator-optimized commitments.',
    }),
  ),
  memorySizeGb: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Memory size of the VM in GB (2^30 bytes). Must be an increment of 0.25 (256 MB).',
    }),
  ),
  plan: Schema.optionalKey(
    Schema.Literals(['COMMITMENT_PLAN_UNSPECIFIED', 'TWELVE_MONTH', 'THIRTY_SIX_MONTH']).annotate({
      description: 'Commitment usage plan.',
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The region where the VM runs. For example: "us-central1"',
    }),
  ),
  virtualCpuCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of vCPUs. The number of vCPUs must be an integer of 0 or more and can be even or odd.',
    }),
  ),
})
  .annotate({ description: 'Specifies a resource-based committed use discount (CUD).' })
  .annotate({ identifier: 'VmResourceBasedCud' })

export type VmResourceBasedCud = Schema.Schema.Type<typeof VmResourceBasedCudSchema>

export const CommitmentSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A name for this commitment. All commitments in a CostScenario must have unique names. Each name may be at most 128 characters long.',
    }),
  ),
  vmResourceBasedCud: Schema.optionalKey(
    VmResourceBasedCudSchema.annotate({
      description: 'A resource-based committed use discount (CUD).',
    }),
  ),
})
  .annotate({
    description:
      'Commitments give you the ability to pay a recurring fee in exchange for a benefit, such as a discount for your use. For example, this object might contain details of a [spend-based committed use discount (CUD)](https://cloud.google.com/docs/cuds#spend_based_commitments). Within a CostScenario, adding a commitment includes the cost of the commitment and any discounts.',
  })
  .annotate({ identifier: 'Commitment' })

export type Commitment = Schema.Schema.Type<typeof CommitmentSchema>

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
})
  .annotate({ description: 'Represents an amount of money with its currency type.' })
  .annotate({ identifier: 'Money' })

export type Money = Schema.Schema.Type<typeof MoneySchema>

export const CreditEstimateSchema = Schema.Struct({
  creditAmount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The estimated credit amount.' }),
  ),
  creditDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'The credit description.' }),
  ),
  creditType: Schema.optionalKey(Schema.String.annotate({ description: 'The credit type.' })),
})
  .annotate({ description: 'An estimated credit applied to the costs on a SKU.' })
  .annotate({ identifier: 'CreditEstimate' })

export type CreditEstimate = Schema.Schema.Type<typeof CreditEstimateSchema>

export const CostEstimateSchema = Schema.Struct({
  creditEstimates: Schema.optionalKey(
    Schema.Array(CreditEstimateSchema).annotate({ description: 'The estimated credits applied.' }),
  ),
  netCostEstimate: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The estimated net cost after applying credits.' }),
  ),
  preCreditCostEstimate: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The estimated cost prior to applying credits.' }),
  ),
})
  .annotate({ description: 'An estimated cost.' })
  .annotate({ identifier: 'CostEstimate' })

export type CostEstimate = Schema.Schema.Type<typeof CostEstimateSchema>

export const SkuCostEstimateSchema = Schema.Struct({
  costEstimate: Schema.optionalKey(
    CostEstimateSchema.annotate({ description: 'The estimated cost for the usage on this SKU.' }),
  ),
  sku: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name for the SKU. Example: "services/DA34-426B-A397/skus/AA95-CD31-42FE" More information about the SKU can be found in the `skus` field of the `CostEstimationResult`.',
    }),
  ),
  usageAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount of usage on this SKU.' }),
  ),
  usageUnit: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unit for the usage on this SKU.' }),
  ),
})
  .annotate({ description: 'Estimated cost for usage on a SKU.' })
  .annotate({ identifier: 'SkuCostEstimate' })

export type SkuCostEstimate = Schema.Schema.Type<typeof SkuCostEstimateSchema>

export const CommitmentCostEstimateSchema = Schema.Struct({
  commitmentTotalCostEstimate: Schema.optionalKey(
    CostEstimateSchema.annotate({ description: 'Total estimated costs for the commitment.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the commitment, as specified in the `CostScenario`.',
    }),
  ),
  skuCostEstimates: Schema.optionalKey(
    Schema.Array(SkuCostEstimateSchema).annotate({
      description: 'Estimated costs for each SKU in the commitment.',
    }),
  ),
})
  .annotate({ description: 'Estimated cost for a commitment.' })
  .annotate({ identifier: 'CommitmentCostEstimate' })

export type CommitmentCostEstimate = Schema.Schema.Type<typeof CommitmentCostEstimateSchema>

export const CustomMachineTypeSchema = Schema.Struct({
  machineSeries: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The machine series. Only certain [machine series](https://cloud.google.com/compute/docs/general-purpose-machines#custom_machine_types) support custom configurations. For example: "n1".',
    }),
  ),
  memorySizeGb: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Required. Memory size of the VM in GB (2^30 bytes). Must be an increment of 0.25 (256 MB). Each [machine series](https://cloud.google.com/compute/docs/machine-types#machine_type_comparison) has limitations on allowed values for the ratio of memory-to-vCPU count.',
    }),
  ),
  virtualCpuCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The number of vCPUs. The allowed values depend on the [machine series](https://cloud.google.com/compute/docs/machine-types#machine_type_comparison).',
    }),
  ),
})
  .annotate({ description: 'Specification of a custom machine type.' })
  .annotate({ identifier: 'CustomMachineType' })

export type CustomMachineType = Schema.Schema.Type<typeof CustomMachineTypeSchema>

export const PredefinedMachineTypeSchema = Schema.Struct({
  machineType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [machine type](https://cloud.google.com/compute/docs/machine-types). For example: "n1-standard1".',
    }),
  ),
})
  .annotate({ description: 'Specification of a predefined machine type.' })
  .annotate({ identifier: 'PredefinedMachineType' })

export type PredefinedMachineType = Schema.Schema.Type<typeof PredefinedMachineTypeSchema>

export const MachineTypeSchema = Schema.Struct({
  customMachineType: Schema.optionalKey(CustomMachineTypeSchema),
  predefinedMachineType: Schema.optionalKey(PredefinedMachineTypeSchema),
})
  .annotate({ description: 'Specification of machine series, memory, and number of vCPUs.' })
  .annotate({ identifier: 'MachineType' })

export type MachineType = Schema.Schema.Type<typeof MachineTypeSchema>

export const PersistentDiskSchema = Schema.Struct({
  diskSize: Schema.optionalKey(
    UsageSchema.annotate({ description: 'Specifies the size of disk. Must be at least 10 GB.' }),
  ),
  diskType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [disk type](https://cloud.google.com/compute/docs/disks#disk-types). For example: "pd-standard".',
    }),
  ),
  provisionedIops: Schema.optionalKey(
    UsageSchema.annotate({
      description:
        'Indicates how many IOPS to provision for the disk for extreme persistent disks. This sets the number of I/O operations per second that the disk can handle. Values must be between 10,000 and 120,000.',
    }),
  ),
  scope: Schema.optionalKey(
    Schema.Literals(['SCOPE_UNSPECIFIED', 'SCOPE_ZONAL', 'SCOPE_REGIONAL']).annotate({
      description: 'The geographic scope of the disk. Defaults to `SCOPE_ZONAL` if not specified.',
    }),
  ),
})
  .annotate({ description: 'Specification of a persistent disk attached to a VM.' })
  .annotate({ identifier: 'PersistentDisk' })

export type PersistentDisk = Schema.Schema.Type<typeof PersistentDiskSchema>

export const ComputeVmWorkloadSchema = Schema.Struct({
  enableConfidentialCompute: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines whether each instance has confidential compute enabled.',
    }),
  ),
  guestAccelerator: Schema.optionalKey(
    GuestAcceleratorSchema.annotate({
      description: 'Guest accelerators attached to each machine.',
    }),
  ),
  instancesRunning: Schema.optionalKey(
    UsageSchema.annotate({
      description:
        'VM usage. This is specified as a unitless quantity which indicates the number of instances running.',
    }),
  ),
  licenses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Premium image licenses used by each instance.',
    }),
  ),
  machineType: Schema.optionalKey(MachineTypeSchema.annotate({ description: 'The machine type.' })),
  persistentDisks: Schema.optionalKey(
    Schema.Array(PersistentDiskSchema).annotate({
      description: 'Persistent disks attached to each instance. Must include a boot disk.',
    }),
  ),
  preemptible: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Defines whether each instance is preemptible.' }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [region](https://cloud.google.com/compute/docs/regions-zones) where the VMs run. For example: "us-central1".',
    }),
  ),
})
  .annotate({ description: 'Specificies usage of a set of identical compute VM instances.' })
  .annotate({ identifier: 'ComputeVmWorkload' })

export type ComputeVmWorkload = Schema.Schema.Type<typeof ComputeVmWorkloadSchema>

export const WorkloadCostEstimateSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the workload, as specified in the `CostScenario`.',
    }),
  ),
  skuCostEstimates: Schema.optionalKey(
    Schema.Array(SkuCostEstimateSchema).annotate({
      description: 'Estimated costs for each SKU in the workload.',
    }),
  ),
  workloadTotalCostEstimate: Schema.optionalKey(
    CostEstimateSchema.annotate({ description: 'Total estimated costs for the workload.' }),
  ),
})
  .annotate({ description: 'Estimated cost for a workload.' })
  .annotate({ identifier: 'WorkloadCostEstimate' })

export type WorkloadCostEstimate = Schema.Schema.Type<typeof WorkloadCostEstimateSchema>

export const SegmentCostEstimateSchema = Schema.Struct({
  commitmentCostEstimates: Schema.optionalKey(
    Schema.Array(CommitmentCostEstimateSchema).annotate({
      description: 'Estimated costs for each commitment.',
    }),
  ),
  segmentStartTime: Schema.optionalKey(
    EstimationTimePointSchema.annotate({ description: 'Timestamp for the start of the segment.' }),
  ),
  segmentTotalCostEstimate: Schema.optionalKey(
    CostEstimateSchema.annotate({ description: 'Total estimated costs for the time segment.' }),
  ),
  workloadCostEstimates: Schema.optionalKey(
    Schema.Array(WorkloadCostEstimateSchema).annotate({
      description: 'Estimated costs for each workload.',
    }),
  ),
})
  .annotate({ description: 'Workload cost estimates for a single time segment.' })
  .annotate({ identifier: 'SegmentCostEstimate' })

export type SegmentCostEstimate = Schema.Schema.Type<typeof SegmentCostEstimateSchema>

export const RateTierSchema = Schema.Struct({
  price: Schema.optionalKey(MoneySchema.annotate({ description: 'The price for this tier.' })),
  startAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The magnitude of usage in which the tier interval begins. Example: "From 100 GiBi the price is $1 per byte" implies `start_amount` = 100',
    }),
  ),
})
  .annotate({ description: 'Pricing details for a service tier.' })
  .annotate({ identifier: 'RateTier' })

export type RateTier = Schema.Schema.Type<typeof RateTierSchema>

export const RateSchema = Schema.Struct({
  tiers: Schema.optionalKey(
    Schema.Array(RateTierSchema).annotate({ description: 'The service tiers.' }),
  ),
  unit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The SKU's pricing unit. For example, if the tier price is $1 per 1000000 Bytes, then this field will show 'By'. The `start_amount` field in each tier will be in this unit.",
    }),
  ),
  unitCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The SKU's count for the pricing unit. For example, if the tier price is $1 per 1000000 Bytes, then this column will show 1000000.",
    }),
  ),
})
  .annotate({ description: 'A SKU price consisting of tiered rates.' })
  .annotate({ identifier: 'Rate' })

export type Rate = Schema.Schema.Type<typeof RateSchema>

export const PriceSchema = Schema.Struct({
  effectiveTime: Schema.optionalKey(
    EstimationTimePointSchema.annotate({
      description: 'The timestamp within the estimation time frame when the price was set.',
    }),
  ),
  priceType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of price. Possible values: "RATE"' }),
  ),
  rate: Schema.optionalKey(RateSchema.annotate({ description: 'A set of tiered rates.' })),
})
  .annotate({ description: 'The price of a SKU at a point int time.' })
  .annotate({ identifier: 'Price' })

export type Price = Schema.Schema.Type<typeof PriceSchema>

export const SkuSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name for the SKU. Example: A2 Instance Core running in Americas',
    }),
  ),
  prices: Schema.optionalKey(
    Schema.Array(PriceSchema).annotate({
      description:
        'A timeline of prices for a SKU in chronological order. Note: The API currently only supports using a constant price for the entire estimation time frame so this list will contain a single value.',
    }),
  ),
  sku: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name for the SKU. Example: "services/DA34-426B-A397/skus/AA95-CD31-42FE"',
    }),
  ),
})
  .annotate({ description: 'Information about SKUs appearing in the cost estimate.' })
  .annotate({ identifier: 'Sku' })

export type Sku = Schema.Schema.Type<typeof SkuSchema>

export const CostEstimationResultSchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The ISO 4217 currency code for the cost estimate.',
    }),
  ),
  segmentCostEstimates: Schema.optionalKey(
    Schema.Array(SegmentCostEstimateSchema).annotate({
      description: 'Required. Estimated costs for each idealized month of a `CostScenario`.',
    }),
  ),
  skus: Schema.optionalKey(
    Schema.Array(SkuSchema).annotate({
      description: 'Required. Information about SKUs used in the estimate.',
    }),
  ),
})
  .annotate({ description: 'The result of a estimating the costs of a `CostScenario`.' })
  .annotate({ identifier: 'CostEstimationResult' })

export type CostEstimationResult = Schema.Schema.Type<typeof CostEstimationResultSchema>

export const ScenarioConfigSchema = Schema.Struct({
  estimateDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time frame for the estimate. Workloads must specify usage for this duration. Duration must be at least 1 hour (3,600 seconds) and at most 10 years (315,360,000 seconds). The calculations for years and months are based on a 730-hour (2,628,000-second) month. For durations longer than one month (2,628,000 seconds), the duration is rounded up to the next month, so the estimate shows you the costs for full months. For example, a duration of 3,232,800 seconds (roughly 5 weeks) is rounded up to 2 months.',
    }),
  ),
})
  .annotate({
    description: 'Configuration for a CostScenario. Specifies how costs are calculated.',
  })
  .annotate({ identifier: 'ScenarioConfig' })

export type ScenarioConfig = Schema.Schema.Type<typeof ScenarioConfigSchema>

export const PremiumTierEgressWorkloadSchema = Schema.Struct({
  destinationContinent: Schema.optionalKey(
    Schema.Literals([
      'DESTINATION_CONTINENT_UNSPECIFIED',
      'DESTINATION_CONTINENT_ASIA_PACIFIC',
      'DESTINATION_CONTINENT_AFRICA',
      'DESTINATION_CONTINENT_NORTH_AMERICA',
      'DESTINATION_CONTINENT_AUTRALIA',
      'DESTINATION_CONTINENT_CENTRAL_AMERICA',
      'DESTINATION_CONTINENT_CHINA',
      'DESTINATION_CONTINENT_EASTERN_EUROPE',
      'DESTINATION_CONTINENT_WESTERN_EUROPE',
      'DESTINATION_CONTINENT_EMEA',
      'DESTINATION_CONTINENT_INDIA',
      'DESTINATION_CONTINENT_MIDDLE_EAST',
      'DESTINATION_CONTINENT_SOUTH_AMERICA',
    ]).annotate({ description: 'Where the data is sent to.' }),
  ),
  egressRate: Schema.optionalKey(
    UsageSchema.annotate({
      description: 'Premium Tier egress usage. Expected units such as "GiBy/s, By/s, etc."',
    }),
  ),
  sourceRegion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data comes from.',
    }),
  ),
})
  .annotate({ description: 'Specify Premium Tier Internet egress networking.' })
  .annotate({ identifier: 'PremiumTierEgressWorkload' })

export type PremiumTierEgressWorkload = Schema.Schema.Type<typeof PremiumTierEgressWorkloadSchema>

export const StandardTierEgressWorkloadSchema = Schema.Struct({
  egressRate: Schema.optionalKey(
    UsageSchema.annotate({
      description: 'Standard tier egress usage. Expected units such as "GiBy/s, By/s, etc."',
    }),
  ),
  sourceRegion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data comes from.',
    }),
  ),
})
  .annotate({ description: 'Specify Standard Tier Internet egress networking.' })
  .annotate({ identifier: 'StandardTierEgressWorkload' })

export type StandardTierEgressWorkload = Schema.Schema.Type<typeof StandardTierEgressWorkloadSchema>

export const InterRegionEgressSchema = Schema.Struct({
  destinationRegion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data goes to.',
    }),
  ),
  egressRate: Schema.optionalKey(
    UsageSchema.annotate({
      description: 'VM to VM egress usage. Expected units such as "GiBy/s, By/s, etc."',
    }),
  ),
  sourceRegion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data comes from.',
    }),
  ),
})
  .annotate({ description: 'Egress traffic between two regions.' })
  .annotate({ identifier: 'InterRegionEgress' })

export type InterRegionEgress = Schema.Schema.Type<typeof InterRegionEgressSchema>

export const IntraRegionEgressSchema = Schema.Struct({
  egressRate: Schema.optionalKey(
    UsageSchema.annotate({
      description: 'VM to VM egress usage. Expected units such as "GiBy/s, By/s, etc."',
    }),
  ),
})
  .annotate({
    description:
      "Egress traffic within the same region. When source region and destination region are in the same zone, using the internal IP addresses, there isn't any egress charge.",
  })
  .annotate({ identifier: 'IntraRegionEgress' })

export type IntraRegionEgress = Schema.Schema.Type<typeof IntraRegionEgressSchema>

export const VmToVmEgressWorkloadSchema = Schema.Struct({
  interRegionEgress: Schema.optionalKey(InterRegionEgressSchema),
  intraRegionEgress: Schema.optionalKey(IntraRegionEgressSchema),
})
  .annotate({ description: 'Specify VM to VM egress.' })
  .annotate({ identifier: 'VmToVmEgressWorkload' })

export type VmToVmEgressWorkload = Schema.Schema.Type<typeof VmToVmEgressWorkloadSchema>

export const WorkloadSchema = Schema.Struct({
  cloudCdnEgressWorkload: Schema.optionalKey(
    CloudCdnEgressWorkloadSchema.annotate({ description: 'Usage on Google Cloud CDN Egress.' }),
  ),
  cloudCdnWorkload: Schema.optionalKey(
    CloudCdnWorkloadSchema.annotate({ description: 'Usage on Google Cloud CDN.' }),
  ),
  cloudInterconnectEgressWorkload: Schema.optionalKey(
    CloudInterconnectEgressWorkloadSchema.annotate({
      description: 'Usage on Google Cloud Interconnect Egress.',
    }),
  ),
  cloudInterconnectWorkload: Schema.optionalKey(
    CloudInterconnectWorkloadSchema.annotate({
      description: 'Usage on Google Cloud Interconnect.',
    }),
  ),
  cloudStorageEgressWorkload: Schema.optionalKey(
    CloudStorageEgressWorkloadSchema.annotate({ description: 'Usage on a cloud storage egress.' }),
  ),
  cloudStorageWorkload: Schema.optionalKey(
    CloudStorageWorkloadSchema.annotate({ description: 'Usage on Google Cloud Storage.' }),
  ),
  computeVmWorkload: Schema.optionalKey(
    ComputeVmWorkloadSchema.annotate({
      description: 'Usage of a Google Compute Engine Virtual Machine.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A name for this workload. All workloads in a `CostScenario` must have a unique `name`. Each `name` may be at most 128 characters long.',
    }),
  ),
  premiumTierEgressWorkload: Schema.optionalKey(
    PremiumTierEgressWorkloadSchema.annotate({
      description: 'Usage on Premium Tier Internet Egress.',
    }),
  ),
  standardTierEgressWorkload: Schema.optionalKey(
    StandardTierEgressWorkloadSchema.annotate({
      description: 'Usage on Standard Tier Internet Egress.',
    }),
  ),
  vmToVmEgressWorkload: Schema.optionalKey(
    VmToVmEgressWorkloadSchema.annotate({ description: 'Usage on Vm to Vm Egress.' }),
  ),
})
  .annotate({
    description:
      'Specifies usage on a single Google Cloud product over a time frame. Each Google Cloud product has its own message, containing specific product configuration parameters of the product usage amounts along each dimension in which the product is billed.',
  })
  .annotate({ identifier: 'Workload' })

export type Workload = Schema.Schema.Type<typeof WorkloadSchema>

export const CostScenarioSchema = Schema.Struct({
  commitments: Schema.optionalKey(
    Schema.Array(CommitmentSchema).annotate({
      description:
        'New commitments to estimate the costs for. The cost of the commitments will be included in the estimate result and discounts the commitment entitles will be included in the workload cost estimates. A maximum of 100 workloads can be provided.',
    }),
  ),
  scenarioConfig: Schema.optionalKey(
    ScenarioConfigSchema.annotate({ description: 'Configuration for the scenario.' }),
  ),
  workloads: Schema.optionalKey(
    Schema.Array(WorkloadSchema).annotate({
      description:
        'The Google Cloud usage whose costs are estimated. A maximum of 100 workloads can be provided.',
    }),
  ),
})
  .annotate({
    description:
      'Encapsulates all the information needed to perform a cost estimate. It includes a specification of the Google Cloud usage whose costs are estimated, and configuration options.',
  })
  .annotate({ identifier: 'CostScenario' })

export type CostScenario = Schema.Schema.Type<typeof CostScenarioSchema>

export const EstimateCostScenarioForBillingAccountRequestSchema = Schema.Struct({
  costScenario: Schema.optionalKey(
    CostScenarioSchema.annotate({ description: 'The scenario to estimate costs for.' }),
  ),
})
  .annotate({ description: 'Request for EstimateCostScenarioForBillingAccount.' })
  .annotate({ identifier: 'EstimateCostScenarioForBillingAccountRequest' })

export type EstimateCostScenarioForBillingAccountRequest = Schema.Schema.Type<
  typeof EstimateCostScenarioForBillingAccountRequestSchema
>

export const EstimateCostScenarioForBillingAccountResponseSchema = Schema.Struct({
  costEstimationResult: Schema.optionalKey(
    CostEstimationResultSchema.annotate({ description: 'The result of the cost estimation.' }),
  ),
})
  .annotate({ description: 'Response for EstimateCostScenarioForBillingAccount' })
  .annotate({ identifier: 'EstimateCostScenarioForBillingAccountResponse' })

export type EstimateCostScenarioForBillingAccountResponse = Schema.Schema.Type<
  typeof EstimateCostScenarioForBillingAccountResponseSchema
>

export const EstimateCostScenarioWithListPriceRequestSchema = Schema.Struct({
  costScenario: Schema.optionalKey(
    CostScenarioSchema.annotate({ description: 'The scenario to estimate costs for.' }),
  ),
})
  .annotate({ description: 'Request for EstimateCostScenarioWithListPrice.' })
  .annotate({ identifier: 'EstimateCostScenarioWithListPriceRequest' })

export type EstimateCostScenarioWithListPriceRequest = Schema.Schema.Type<
  typeof EstimateCostScenarioWithListPriceRequestSchema
>

export const EstimateCostScenarioWithListPriceResponseSchema = Schema.Struct({
  costEstimationResult: Schema.optionalKey(
    CostEstimationResultSchema.annotate({ description: 'The result of the cost estimation.' }),
  ),
})
  .annotate({ description: 'Response for EstimateCostScenarioWithListPrice' })
  .annotate({ identifier: 'EstimateCostScenarioWithListPriceResponse' })

export type EstimateCostScenarioWithListPriceResponse = Schema.Schema.Type<
  typeof EstimateCostScenarioWithListPriceResponseSchema
>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
