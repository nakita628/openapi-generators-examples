import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const CacheFillRegionsSchema = z
  .object({
    destinationRegion: z
      .enum([
        'CACHE_FILL_DESTINATION_REGION_UNSPECIFIED',
        'CACHE_FILL_DESTINATION_REGION_ASIA_PACIFIC',
        'CACHE_FILL_DESTINATION_REGION_EUROPE',
        'CACHE_FILL_DESTINATION_REGION_NORTH_AMERICA',
        'CACHE_FILL_DESTINATION_REGION_OCEANIA',
        'CACHE_FILL_DESTINATION_REGION_SOUTH_AMERICA',
        'CACHE_FILL_DESTINATION_REGION_CHINA',
        'CACHE_FILL_DESTINATION_REGION_OTHERS',
      ])
      .meta({ description: 'The destination region for cache fill.' })
      .exactOptional(),
    sourceRegion: z
      .enum([
        'CACHE_FILL_SOURCE_REGION_UNSPECIFIED',
        'CACHE_FILL_REGION_ASIA_PACIFIC',
        'CACHE_FILL_SOURCE_REGION_EUROPE',
        'CACHE_FILL_SOURCE_REGION_NORTH_AMERICA',
        'CACHE_FILL_SOURCE_REGION_OCEANIA',
        'CACHE_FILL_SOURCE_REGION_SOUTH_AMERICA',
      ])
      .meta({ description: 'The source region for cache fill.' })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the regions for Cache Fill.' })
  .meta({ ref: 'CacheFillRegions' })

export type CacheFillRegions = z.infer<typeof CacheFillRegionsSchema>

export const EstimationTimePointSchema = z
  .object({
    estimationTimeFrameOffset: z
      .string()
      .meta({
        description:
          'The point in time, relative to the start of the time frame covered by the cost estimate.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a point in time.' })
  .meta({ ref: 'EstimationTimePoint' })

export type EstimationTimePoint = z.infer<typeof EstimationTimePointSchema>

export const UsageRateTimelineEntrySchema = z
  .object({
    effectiveTime: EstimationTimePointSchema.meta({
      description:
        'The effective time for this entry. The usage rate is in effect starting at this time until the effective time of the subsequent entry in the timeline. The last entry defines the usage rate until the end of the `Usage` time frame. Must correspond to an integer number of hours.',
    }).exactOptional(),
    usageRate: z.number().meta({ description: 'The usage rate.' }).exactOptional(),
  })
  .meta({
    description:
      'A usage rate timeline entry. Each entry specifies a constant usage rate during a time interval.',
  })
  .meta({ ref: 'UsageRateTimelineEntry' })

export type UsageRateTimelineEntry = z.infer<typeof UsageRateTimelineEntrySchema>

export const UsageRateTimelineSchema = z
  .object({
    unit: z
      .string()
      .meta({
        description:
          'The unit for the usage rate in each timeline entry. If you provide an incorrect unit for an instance, the correct unit is provided in the error message. The supported units are a subset of [The Unified Code for Units of Measure](https://ucum.org/ucum.html) standard: * **Time units (TIME-UNIT)** * `s` second * `min` minute * `h` hour * `d` day * `wk` week * `mo` month * `yr` year * `ms` millisecond * `us` microsecond * `ns` nanosecond * **Basic storage units (BASIC-STORAGE-UNIT)** * `bit` bit * `By` byte * **Count units (COUNT-UNIT)** * `count` count * **Prefixes (PREFIX)** * `k` kilo (10^3) * `M` mega (10^6) * `G` giga (10^9) * `T` tera (10^12) * `P` peta (10^15) * `Ki` kibi (2^10) * `Mi` mebi (2^20) * `Gi` gibi (2^30) * `Ti` tebi (2^40) * `Pi` pebi (2^50) **Grammar** The grammar also includes these connectors: * `/` division or ratio (as an infix operator). For example: `kBy/{email}` or `MiBy/10ms`. * `.` multiplication or composition (as an infix operator). For example: `GBy.d` or `k{watt}.h`. The grammar for a unit is as follows: ``` Expression = Component { "." Component } { "/" Component } ; Component = ( [ PREFIX ] UNIT | "%" ) [ Annotation ] | Annotation | "1" ; UNIT = TIME-UNIT | STORAGE-UNIT | DATA-UNIT | COUNT-UNIT Annotation = "{" NAME "}" ; ``` Examples: * Request per second: `1/s` or `{requests}/s` * GibiBytes: `GiBy` * GibiBytes * seconds: `GiBy.s`',
      })
      .exactOptional(),
    usageRateTimelineEntries: z
      .array(UsageRateTimelineEntrySchema)
      .meta({
        description:
          'The timeline entries. Each entry has a start time and usage rate. The start time specifies the effective time of the usage rate. The entries must be sorted by start time in an increasing order.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A timeline of usage rates. Consists of a series of entries, each of which specifies a constant rate of usage during a time interval. Each entry contains an effective time. The usage rate is in effect from that time until the effective time of the subsequent entry, or, for the last entry, for the remaining portion of estimation time frame. Effective times are specified as an offset into the estimation time frame. Usage is considered to be zero until the `effective_time` of the first entry. All subsequent entries must have an effective time greater than the previous entry and less than the estimate time frame. The effective time on all entries must be an integer number of hours.',
  })
  .meta({ ref: 'UsageRateTimeline' })

export type UsageRateTimeline = z.infer<typeof UsageRateTimelineSchema>

export const UsageSchema = z
  .object({
    usageRateTimeline: UsageRateTimelineSchema.meta({
      description: 'A timeline of usage rates over the estimate interval.',
    }).exactOptional(),
  })
  .meta({ description: 'An amount of usage over a time frame.' })
  .meta({ ref: 'Usage' })

export type Usage = z.infer<typeof UsageSchema>

export const CloudCdnEgressWorkloadSchema = z
  .object({
    cacheEgressDestination: z
      .enum([
        'CACHE_EGRESS_DESTINATION_UNSPECIFIED',
        'CACHE_EGRESS_DESTINATION_ASIA_PACIFIC',
        'CACHE_EGRESS_DESTINATION_CHINA',
        'CACHE_EGRESS_DESTINATION_EUROPE',
        'CACHE_EGRESS_DESTINATION_NORTH_AMERICA',
        'CACHE_EGRESS_DESTINATION_OCEANIA',
        'CACHE_EGRESS_DESTINATION_LATIN_AMERICA',
        'CACHE_EGRESS_DESTINATION_OTHER_DESTINATIONS',
      ])
      .meta({ description: 'The destination for the cache egress charges.' })
      .exactOptional(),
    cacheEgressRate: UsageSchema.meta({
      description:
        'Cache egress usage. The rate of data cache egressed in the destination. For example : units such as "GiBy/s" or "TBy/mo".',
    }).exactOptional(),
  })
  .meta({ description: 'Specifies usage for Cloud CDN egress.' })
  .meta({ ref: 'CloudCdnEgressWorkload' })

export type CloudCdnEgressWorkload = z.infer<typeof CloudCdnEgressWorkloadSchema>

export const CloudCdnWorkloadSchema = z
  .object({
    cacheFillOriginService: z
      .enum([
        'CACHE_FILL_ORIGIN_SERVICE_UNSPECIFIED',
        'CACHE_FILL_ORIGIN_SERVICE_GOOGLE_CLOUD_STORAGE_BUCKET',
        'CACHE_FILL_ORIGIN_SERVICE_BACKEND_SERVICE',
      ])
      .meta({ description: 'The source service for the cache fill.' })
      .exactOptional(),
    cacheFillRate: UsageSchema.meta({
      description:
        'Cache fill usage. The rate of data transferred between cache fill regions. For example: units such as "GiBy/s" or "TBy/mo".',
    }).exactOptional(),
    cacheFillRegions: CacheFillRegionsSchema.meta({
      description:
        'The regions where data is transferred from Google data locations into Google global cache servers. The SKU prices for cache fill across services are the same.',
    }).exactOptional(),
    cacheLookUpRate: UsageSchema.meta({
      description:
        'Cache look up requests. This is specified to indicate the number of requests. For example: units such as "1/s".',
    }).exactOptional(),
  })
  .meta({ description: 'Specifies usage for Cloud CDN resources.' })
  .meta({ ref: 'CloudCdnWorkload' })

export type CloudCdnWorkload = z.infer<typeof CloudCdnWorkloadSchema>

export const CloudInterconnectEgressWorkloadSchema = z
  .object({
    egressRate: UsageSchema.meta({
      description:
        'Data egress usage. This usage applies when you move or copy data from one Google Cloud service to another service. Expected units such as "GiBy/s, By/s, etc."',
    }).exactOptional(),
    interconnectConnectionLocation: z
      .enum([
        'INTERCONNECT_CONNECTION_LOCATION_UNSPECIFIED',
        'INTERCONNECT_CONNECTION_LOCATION_ASIA',
        'INTERCONNECT_CONNECTION_LOCATION_EUROPE',
        'INTERCONNECT_CONNECTION_LOCATION_NORTH_AMERICA',
        'INTERCONNECT_CONNECTION_LOCATION_SOUTH_AMERICA',
        'INTERCONNECT_CONNECTION_LOCATION_AUSTRALIA',
      ])
      .meta({
        description:
          'Locations in the [Interconnect connection location table](https://cloud.google.com/vpc/network-pricing#interconnect-pricing). This is the interconnect egress charges.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The interconnect egress only includes the Interconnect Egress. Please use the standard egress traffic interface to specify your standard egress usage.',
  })
  .meta({ ref: 'CloudInterconnectEgressWorkload' })

export type CloudInterconnectEgressWorkload = z.infer<typeof CloudInterconnectEgressWorkloadSchema>

export const VlanAttachmentSchema = z
  .object({
    bandwidth: z
      .enum([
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
      ])
      .meta({
        description:
          'Capacities in the [pricing table](https://cloud.google.com/vpc/network-pricing#interconnect-pricing) Examples of capacity are: 50/100/200/300/400/500-Mbps, 1/2/5/10/20/50-Gbps.',
      })
      .exactOptional(),
    vlanCount: UsageSchema.meta({
      description:
        'VLAN usage. This is specified as a unitless quantity which indicates the number of VLAN attachment used in interconnect.',
    }).exactOptional(),
  })
  .meta({ description: 'VLAN attachment for cloud interconnect.' })
  .meta({ ref: 'VlanAttachment' })

export type VlanAttachment = z.infer<typeof VlanAttachmentSchema>

export const CloudInterconnectWorkloadSchema = z
  .object({
    interconnectAttachments: z
      .array(VlanAttachmentSchema)
      .meta({ description: 'VLAN attachment used for interconnect.' })
      .exactOptional(),
    interconnectType: z
      .enum([
        'INTERCONNECT_TYPE_UNSPECIFIED',
        'INTERCONNECT_TYPE_DEDICATED',
        'INTERCONNECT_TYPE_PARTNER',
      ])
      .meta({ description: 'Vlan attachment type.' })
      .exactOptional(),
    linkType: z
      .enum(['LINK_TYPE_UNSPECIFIED', 'LINK_TYPE_ETHERNET_10G_LR', 'LINK_TYPE_ETHERNET_100G_LR'])
      .meta({ description: 'Interconnect circuit link type.' })
      .exactOptional(),
    provisionedLinkCount: UsageSchema.meta({
      description:
        'Interconnect usage. This is specified as a unitless quantity which indicates the number of circuit provisioned in interconnect.',
    }).exactOptional(),
  })
  .meta({ description: 'Specifies usage for Cloud Interconnect resources.' })
  .meta({ ref: 'CloudInterconnectWorkload' })

export type CloudInterconnectWorkload = z.infer<typeof CloudInterconnectWorkloadSchema>

export const CloudStorageEgressWorkloadSchema = z
  .object({
    destinationContinent: z
      .enum([
        'DESTINATION_CONTINENT_UNSPECIFIED',
        'DESTINATION_CONTINENT_ASIA_PACIFIC',
        'DESTINATION_CONTINENT_AUTRALIA',
        'DESTINATION_CONTINENT_EUROPE',
        'DESTINATION_CONTINENT_NORTH_AMERICA',
        'DESTINATION_CONTINENT_SOUTH_AMERICA',
      ])
      .meta({ description: 'Where the data is sent to.' })
      .exactOptional(),
    egressRate: UsageSchema.meta({
      description:
        'Egress usage rate. This usage applies when you move or copy data from one Cloud Storage bucket to another or when another Google Cloud service accesses data in your Cloud Storage bucket. Expected units such as "GiBy/s, By/s, ..."',
    }).exactOptional(),
    sourceContinent: z
      .enum([
        'SOURCE_CONTINENT_UNSPECIFIED',
        'SOURCE_CONTINENT_ASIA_PACIFIC',
        'SOURCE_CONTINENT_AUSTRALIA',
        'SOURCE_CONTINENT_EUROPE',
        'SOURCE_CONTINENT_NORTH_AMERICA',
        'SOURCE_CONTINENT_SOUTH_AMERICA',
      ])
      .meta({ description: 'Where the data comes from.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Specification of a network type. Network egress within Google Cloud applies when you move or copy data from one Cloud Storage bucket to another or when another Google Cloud service accesses data in your Cloud Storage bucket.This includes the network egress within Google Cloud and the general network usage.',
  })
  .meta({ ref: 'CloudStorageEgressWorkload' })

export type CloudStorageEgressWorkload = z.infer<typeof CloudStorageEgressWorkloadSchema>

export const DualRegionalSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The [location name](https://cloud.google.com/storage/docs/locations#available-locations) where the data is stored. For example: "asia1" for dual region.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Area contains dual locations.' })
  .meta({ ref: 'DualRegional' })

export type DualRegional = z.infer<typeof DualRegionalSchema>

export const MultiRegionalSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The [location name](https://cloud.google.com/storage/docs/locations#available-locations) where the data is stored. For example: "us" for multi-region.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Area contains multiple locations.' })
  .meta({ ref: 'MultiRegional' })

export type MultiRegional = z.infer<typeof MultiRegionalSchema>

export const RegionalSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The [location name](https://cloud.google.com/storage/docs/locations#available-locations). For example: "us-central1" for region.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Area contains only one location.' })
  .meta({ ref: 'Regional' })

export type Regional = z.infer<typeof RegionalSchema>

export const CloudStorageWorkloadSchema = z
  .object({
    dataRetrieval: UsageSchema.meta({
      description:
        'Data retrieval usage. A retrieval cost applies when data or metadata is read, copied, or rewritten . For example: units such as "GiBy/s" or "By/s".',
    }).exactOptional(),
    dataStored: UsageSchema.meta({
      description:
        'Data storage usage. The amount of data stored in buckets. For example: units such as "GiBy/s" or "TBy/mo".',
    }).exactOptional(),
    dualRegion: DualRegionalSchema.meta({ description: 'Specify dual regions.' }).exactOptional(),
    multiRegion: MultiRegionalSchema.meta({
      description: 'Specify multi regions.',
    }).exactOptional(),
    operationA: UsageSchema.meta({
      description:
        'Class A operation usage in Cloud Storage, such as listing the objects in buckets. See the [operations pricing](https://cloud.google.com/storage/pricing#operations-pricing) tables for a list of which operations fall into each class. For example: units such as "1/s".',
    }).exactOptional(),
    operationB: UsageSchema.meta({
      description:
        'Class B operation usage in Cloud Storage, such as `getIamPolicy`. See the [operations pricing](https://cloud.google.com/storage/pricing#operations-pricing) tables for a list of which operations fall into each class. For example: units such as "1/s".',
    }).exactOptional(),
    region: RegionalSchema.meta({ description: 'Specify a single region.' }).exactOptional(),
    storageClass: z
      .string()
      .meta({
        description:
          'The [storage class](https://cloud.google.com/storage/docs/storage-classes#classes) of the data and operation. For example: "standard" and "nearline".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies usage of Cloud Storage resources.' })
  .meta({ ref: 'CloudStorageWorkload' })

export type CloudStorageWorkload = z.infer<typeof CloudStorageWorkloadSchema>

export const GuestAcceleratorSchema = z
  .object({
    acceleratorCount: z
      .string()
      .meta({ description: 'The number of the guest accelerator cards exposed to each instance.' })
      .exactOptional(),
    acceleratorType: z
      .string()
      .meta({
        description: 'The type of the guest accelerator cards. For example: "nvidia-tesla-t4".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specification of a set of guest accelerators attached to a machine.' })
  .meta({ ref: 'GuestAccelerator' })

export type GuestAccelerator = z.infer<typeof GuestAcceleratorSchema>

export const VmResourceBasedCudSchema = z
  .object({
    guestAccelerator: GuestAcceleratorSchema.meta({
      description: 'Guest accelerator, known as GPU.',
    }).exactOptional(),
    machineSeries: z
      .string()
      .meta({
        description:
          'The machine series for CUD. For example: "n1" for general purpose N1 machine type commitments. "n2" for general purpose N2 machine type commitments. "e2" for general purpose E2 machine type commitments. "n2d" for general purpose N2D machine type commitments. "t2d" for general purpose T2D machine type commitments. "c2"/"c2d" for compute-optimized commitments. "m1"/"m2" for the memory-optimized commitments. "a2\' for the accelerator-optimized commitments.',
      })
      .exactOptional(),
    memorySizeGb: z
      .number()
      .meta({
        description:
          'Memory size of the VM in GB (2^30 bytes). Must be an increment of 0.25 (256 MB).',
      })
      .exactOptional(),
    plan: z
      .enum(['COMMITMENT_PLAN_UNSPECIFIED', 'TWELVE_MONTH', 'THIRTY_SIX_MONTH'])
      .meta({ description: 'Commitment usage plan.' })
      .exactOptional(),
    region: z
      .string()
      .meta({ description: 'The region where the VM runs. For example: "us-central1"' })
      .exactOptional(),
    virtualCpuCount: z
      .string()
      .meta({
        description:
          'The number of vCPUs. The number of vCPUs must be an integer of 0 or more and can be even or odd.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies a resource-based committed use discount (CUD).' })
  .meta({ ref: 'VmResourceBasedCud' })

export type VmResourceBasedCud = z.infer<typeof VmResourceBasedCudSchema>

export const CommitmentSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Required. A name for this commitment. All commitments in a CostScenario must have unique names. Each name may be at most 128 characters long.',
      })
      .exactOptional(),
    vmResourceBasedCud: VmResourceBasedCudSchema.meta({
      description: 'A resource-based committed use discount (CUD).',
    }).exactOptional(),
  })
  .meta({
    description:
      'Commitments give you the ability to pay a recurring fee in exchange for a benefit, such as a discount for your use. For example, this object might contain details of a [spend-based committed use discount (CUD)](https://cloud.google.com/docs/cuds#spend_based_commitments). Within a CostScenario, adding a commitment includes the cost of the commitment and any discounts.',
  })
  .meta({ ref: 'Commitment' })

export type Commitment = z.infer<typeof CommitmentSchema>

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
  .meta({ ref: 'Money' })

export type Money = z.infer<typeof MoneySchema>

export const CreditEstimateSchema = z
  .object({
    creditAmount: MoneySchema.meta({ description: 'The estimated credit amount.' }).exactOptional(),
    creditDescription: z.string().meta({ description: 'The credit description.' }).exactOptional(),
    creditType: z.string().meta({ description: 'The credit type.' }).exactOptional(),
  })
  .meta({ description: 'An estimated credit applied to the costs on a SKU.' })
  .meta({ ref: 'CreditEstimate' })

export type CreditEstimate = z.infer<typeof CreditEstimateSchema>

export const CostEstimateSchema = z
  .object({
    creditEstimates: z
      .array(CreditEstimateSchema)
      .meta({ description: 'The estimated credits applied.' })
      .exactOptional(),
    netCostEstimate: MoneySchema.meta({
      description: 'The estimated net cost after applying credits.',
    }).exactOptional(),
    preCreditCostEstimate: MoneySchema.meta({
      description: 'The estimated cost prior to applying credits.',
    }).exactOptional(),
  })
  .meta({ description: 'An estimated cost.' })
  .meta({ ref: 'CostEstimate' })

export type CostEstimate = z.infer<typeof CostEstimateSchema>

export const SkuCostEstimateSchema = z
  .object({
    costEstimate: CostEstimateSchema.meta({
      description: 'The estimated cost for the usage on this SKU.',
    }).exactOptional(),
    sku: z
      .string()
      .meta({
        description:
          'The resource name for the SKU. Example: "services/DA34-426B-A397/skus/AA95-CD31-42FE" More information about the SKU can be found in the `skus` field of the `CostEstimationResult`.',
      })
      .exactOptional(),
    usageAmount: z
      .number()
      .meta({ description: 'The amount of usage on this SKU.' })
      .exactOptional(),
    usageUnit: z
      .string()
      .meta({ description: 'The unit for the usage on this SKU.' })
      .exactOptional(),
  })
  .meta({ description: 'Estimated cost for usage on a SKU.' })
  .meta({ ref: 'SkuCostEstimate' })

export type SkuCostEstimate = z.infer<typeof SkuCostEstimateSchema>

export const CommitmentCostEstimateSchema = z
  .object({
    commitmentTotalCostEstimate: CostEstimateSchema.meta({
      description: 'Total estimated costs for the commitment.',
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the commitment, as specified in the `CostScenario`.' })
      .exactOptional(),
    skuCostEstimates: z
      .array(SkuCostEstimateSchema)
      .meta({ description: 'Estimated costs for each SKU in the commitment.' })
      .exactOptional(),
  })
  .meta({ description: 'Estimated cost for a commitment.' })
  .meta({ ref: 'CommitmentCostEstimate' })

export type CommitmentCostEstimate = z.infer<typeof CommitmentCostEstimateSchema>

export const CustomMachineTypeSchema = z
  .object({
    machineSeries: z
      .string()
      .meta({
        description:
          'Required. The machine series. Only certain [machine series](https://cloud.google.com/compute/docs/general-purpose-machines#custom_machine_types) support custom configurations. For example: "n1".',
      })
      .exactOptional(),
    memorySizeGb: z
      .number()
      .meta({
        description:
          'Required. Memory size of the VM in GB (2^30 bytes). Must be an increment of 0.25 (256 MB). Each [machine series](https://cloud.google.com/compute/docs/machine-types#machine_type_comparison) has limitations on allowed values for the ratio of memory-to-vCPU count.',
      })
      .exactOptional(),
    virtualCpuCount: z
      .string()
      .meta({
        description:
          'Required. The number of vCPUs. The allowed values depend on the [machine series](https://cloud.google.com/compute/docs/machine-types#machine_type_comparison).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specification of a custom machine type.' })
  .meta({ ref: 'CustomMachineType' })

export type CustomMachineType = z.infer<typeof CustomMachineTypeSchema>

export const PredefinedMachineTypeSchema = z
  .object({
    machineType: z
      .string()
      .meta({
        description:
          'The [machine type](https://cloud.google.com/compute/docs/machine-types). For example: "n1-standard1".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specification of a predefined machine type.' })
  .meta({ ref: 'PredefinedMachineType' })

export type PredefinedMachineType = z.infer<typeof PredefinedMachineTypeSchema>

export const MachineTypeSchema = z
  .object({
    customMachineType: CustomMachineTypeSchema.exactOptional(),
    predefinedMachineType: PredefinedMachineTypeSchema.exactOptional(),
  })
  .meta({ description: 'Specification of machine series, memory, and number of vCPUs.' })
  .meta({ ref: 'MachineType' })

export type MachineType = z.infer<typeof MachineTypeSchema>

export const PersistentDiskSchema = z
  .object({
    diskSize: UsageSchema.meta({
      description: 'Specifies the size of disk. Must be at least 10 GB.',
    }).exactOptional(),
    diskType: z
      .string()
      .meta({
        description:
          'The [disk type](https://cloud.google.com/compute/docs/disks#disk-types). For example: "pd-standard".',
      })
      .exactOptional(),
    provisionedIops: UsageSchema.meta({
      description:
        'Indicates how many IOPS to provision for the disk for extreme persistent disks. This sets the number of I/O operations per second that the disk can handle. Values must be between 10,000 and 120,000.',
    }).exactOptional(),
    scope: z
      .enum(['SCOPE_UNSPECIFIED', 'SCOPE_ZONAL', 'SCOPE_REGIONAL'])
      .meta({
        description:
          'The geographic scope of the disk. Defaults to `SCOPE_ZONAL` if not specified.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specification of a persistent disk attached to a VM.' })
  .meta({ ref: 'PersistentDisk' })

export type PersistentDisk = z.infer<typeof PersistentDiskSchema>

export const ComputeVmWorkloadSchema = z
  .object({
    enableConfidentialCompute: z
      .boolean()
      .meta({ description: 'Defines whether each instance has confidential compute enabled.' })
      .exactOptional(),
    guestAccelerator: GuestAcceleratorSchema.meta({
      description: 'Guest accelerators attached to each machine.',
    }).exactOptional(),
    instancesRunning: UsageSchema.meta({
      description:
        'VM usage. This is specified as a unitless quantity which indicates the number of instances running.',
    }).exactOptional(),
    licenses: z
      .array(z.string())
      .meta({ description: 'Premium image licenses used by each instance.' })
      .exactOptional(),
    machineType: MachineTypeSchema.meta({ description: 'The machine type.' }).exactOptional(),
    persistentDisks: z
      .array(PersistentDiskSchema)
      .meta({
        description: 'Persistent disks attached to each instance. Must include a boot disk.',
      })
      .exactOptional(),
    preemptible: z
      .boolean()
      .meta({ description: 'Defines whether each instance is preemptible.' })
      .exactOptional(),
    region: z
      .string()
      .meta({
        description:
          'The [region](https://cloud.google.com/compute/docs/regions-zones) where the VMs run. For example: "us-central1".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specificies usage of a set of identical compute VM instances.' })
  .meta({ ref: 'ComputeVmWorkload' })

export type ComputeVmWorkload = z.infer<typeof ComputeVmWorkloadSchema>

export const WorkloadCostEstimateSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the workload, as specified in the `CostScenario`.' })
      .exactOptional(),
    skuCostEstimates: z
      .array(SkuCostEstimateSchema)
      .meta({ description: 'Estimated costs for each SKU in the workload.' })
      .exactOptional(),
    workloadTotalCostEstimate: CostEstimateSchema.meta({
      description: 'Total estimated costs for the workload.',
    }).exactOptional(),
  })
  .meta({ description: 'Estimated cost for a workload.' })
  .meta({ ref: 'WorkloadCostEstimate' })

export type WorkloadCostEstimate = z.infer<typeof WorkloadCostEstimateSchema>

export const SegmentCostEstimateSchema = z
  .object({
    commitmentCostEstimates: z
      .array(CommitmentCostEstimateSchema)
      .meta({ description: 'Estimated costs for each commitment.' })
      .exactOptional(),
    segmentStartTime: EstimationTimePointSchema.meta({
      description: 'Timestamp for the start of the segment.',
    }).exactOptional(),
    segmentTotalCostEstimate: CostEstimateSchema.meta({
      description: 'Total estimated costs for the time segment.',
    }).exactOptional(),
    workloadCostEstimates: z
      .array(WorkloadCostEstimateSchema)
      .meta({ description: 'Estimated costs for each workload.' })
      .exactOptional(),
  })
  .meta({ description: 'Workload cost estimates for a single time segment.' })
  .meta({ ref: 'SegmentCostEstimate' })

export type SegmentCostEstimate = z.infer<typeof SegmentCostEstimateSchema>

export const RateTierSchema = z
  .object({
    price: MoneySchema.meta({ description: 'The price for this tier.' }).exactOptional(),
    startAmount: z
      .number()
      .meta({
        description:
          'The magnitude of usage in which the tier interval begins. Example: "From 100 GiBi the price is $1 per byte" implies `start_amount` = 100',
      })
      .exactOptional(),
  })
  .meta({ description: 'Pricing details for a service tier.' })
  .meta({ ref: 'RateTier' })

export type RateTier = z.infer<typeof RateTierSchema>

export const RateSchema = z
  .object({
    tiers: z.array(RateTierSchema).meta({ description: 'The service tiers.' }).exactOptional(),
    unit: z
      .string()
      .meta({
        description:
          "The SKU's pricing unit. For example, if the tier price is $1 per 1000000 Bytes, then this field will show 'By'. The `start_amount` field in each tier will be in this unit.",
      })
      .exactOptional(),
    unitCount: z
      .number()
      .meta({
        description:
          "The SKU's count for the pricing unit. For example, if the tier price is $1 per 1000000 Bytes, then this column will show 1000000.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A SKU price consisting of tiered rates.' })
  .meta({ ref: 'Rate' })

export type Rate = z.infer<typeof RateSchema>

export const PriceSchema = z
  .object({
    effectiveTime: EstimationTimePointSchema.meta({
      description: 'The timestamp within the estimation time frame when the price was set.',
    }).exactOptional(),
    priceType: z
      .string()
      .meta({ description: 'The type of price. Possible values: "RATE"' })
      .exactOptional(),
    rate: RateSchema.meta({ description: 'A set of tiered rates.' }).exactOptional(),
  })
  .meta({ description: 'The price of a SKU at a point int time.' })
  .meta({ ref: 'Price' })

export type Price = z.infer<typeof PriceSchema>

export const SkuSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description: 'The display name for the SKU. Example: A2 Instance Core running in Americas',
      })
      .exactOptional(),
    prices: z
      .array(PriceSchema)
      .meta({
        description:
          'A timeline of prices for a SKU in chronological order. Note: The API currently only supports using a constant price for the entire estimation time frame so this list will contain a single value.',
      })
      .exactOptional(),
    sku: z
      .string()
      .meta({
        description:
          'The resource name for the SKU. Example: "services/DA34-426B-A397/skus/AA95-CD31-42FE"',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about SKUs appearing in the cost estimate.' })
  .meta({ ref: 'Sku' })

export type Sku = z.infer<typeof SkuSchema>

export const CostEstimationResultSchema = z
  .object({
    currencyCode: z
      .string()
      .meta({ description: 'Required. The ISO 4217 currency code for the cost estimate.' })
      .exactOptional(),
    segmentCostEstimates: z
      .array(SegmentCostEstimateSchema)
      .meta({
        description: 'Required. Estimated costs for each idealized month of a `CostScenario`.',
      })
      .exactOptional(),
    skus: z
      .array(SkuSchema)
      .meta({ description: 'Required. Information about SKUs used in the estimate.' })
      .exactOptional(),
  })
  .meta({ description: 'The result of a estimating the costs of a `CostScenario`.' })
  .meta({ ref: 'CostEstimationResult' })

export type CostEstimationResult = z.infer<typeof CostEstimationResultSchema>

export const ScenarioConfigSchema = z
  .object({
    estimateDuration: z
      .string()
      .meta({
        description:
          'Time frame for the estimate. Workloads must specify usage for this duration. Duration must be at least 1 hour (3,600 seconds) and at most 10 years (315,360,000 seconds). The calculations for years and months are based on a 730-hour (2,628,000-second) month. For durations longer than one month (2,628,000 seconds), the duration is rounded up to the next month, so the estimate shows you the costs for full months. For example, a duration of 3,232,800 seconds (roughly 5 weeks) is rounded up to 2 months.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for a CostScenario. Specifies how costs are calculated.' })
  .meta({ ref: 'ScenarioConfig' })

export type ScenarioConfig = z.infer<typeof ScenarioConfigSchema>

export const PremiumTierEgressWorkloadSchema = z
  .object({
    destinationContinent: z
      .enum([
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
      ])
      .meta({ description: 'Where the data is sent to.' })
      .exactOptional(),
    egressRate: UsageSchema.meta({
      description: 'Premium Tier egress usage. Expected units such as "GiBy/s, By/s, etc."',
    }).exactOptional(),
    sourceRegion: z
      .string()
      .meta({
        description:
          'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data comes from.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specify Premium Tier Internet egress networking.' })
  .meta({ ref: 'PremiumTierEgressWorkload' })

export type PremiumTierEgressWorkload = z.infer<typeof PremiumTierEgressWorkloadSchema>

export const StandardTierEgressWorkloadSchema = z
  .object({
    egressRate: UsageSchema.meta({
      description: 'Standard tier egress usage. Expected units such as "GiBy/s, By/s, etc."',
    }).exactOptional(),
    sourceRegion: z
      .string()
      .meta({
        description:
          'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data comes from.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specify Standard Tier Internet egress networking.' })
  .meta({ ref: 'StandardTierEgressWorkload' })

export type StandardTierEgressWorkload = z.infer<typeof StandardTierEgressWorkloadSchema>

export const InterRegionEgressSchema = z
  .object({
    destinationRegion: z
      .string()
      .meta({
        description:
          'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data goes to.',
      })
      .exactOptional(),
    egressRate: UsageSchema.meta({
      description: 'VM to VM egress usage. Expected units such as "GiBy/s, By/s, etc."',
    }).exactOptional(),
    sourceRegion: z
      .string()
      .meta({
        description:
          'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data comes from.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Egress traffic between two regions.' })
  .meta({ ref: 'InterRegionEgress' })

export type InterRegionEgress = z.infer<typeof InterRegionEgressSchema>

export const IntraRegionEgressSchema = z
  .object({
    egressRate: UsageSchema.meta({
      description: 'VM to VM egress usage. Expected units such as "GiBy/s, By/s, etc."',
    }).exactOptional(),
  })
  .meta({
    description:
      "Egress traffic within the same region. When source region and destination region are in the same zone, using the internal IP addresses, there isn't any egress charge.",
  })
  .meta({ ref: 'IntraRegionEgress' })

export type IntraRegionEgress = z.infer<typeof IntraRegionEgressSchema>

export const VmToVmEgressWorkloadSchema = z
  .object({
    interRegionEgress: InterRegionEgressSchema.exactOptional(),
    intraRegionEgress: IntraRegionEgressSchema.exactOptional(),
  })
  .meta({ description: 'Specify VM to VM egress.' })
  .meta({ ref: 'VmToVmEgressWorkload' })

export type VmToVmEgressWorkload = z.infer<typeof VmToVmEgressWorkloadSchema>

export const WorkloadSchema = z
  .object({
    cloudCdnEgressWorkload: CloudCdnEgressWorkloadSchema.meta({
      description: 'Usage on Google Cloud CDN Egress.',
    }).exactOptional(),
    cloudCdnWorkload: CloudCdnWorkloadSchema.meta({
      description: 'Usage on Google Cloud CDN.',
    }).exactOptional(),
    cloudInterconnectEgressWorkload: CloudInterconnectEgressWorkloadSchema.meta({
      description: 'Usage on Google Cloud Interconnect Egress.',
    }).exactOptional(),
    cloudInterconnectWorkload: CloudInterconnectWorkloadSchema.meta({
      description: 'Usage on Google Cloud Interconnect.',
    }).exactOptional(),
    cloudStorageEgressWorkload: CloudStorageEgressWorkloadSchema.meta({
      description: 'Usage on a cloud storage egress.',
    }).exactOptional(),
    cloudStorageWorkload: CloudStorageWorkloadSchema.meta({
      description: 'Usage on Google Cloud Storage.',
    }).exactOptional(),
    computeVmWorkload: ComputeVmWorkloadSchema.meta({
      description: 'Usage of a Google Compute Engine Virtual Machine.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. A name for this workload. All workloads in a `CostScenario` must have a unique `name`. Each `name` may be at most 128 characters long.',
      })
      .exactOptional(),
    premiumTierEgressWorkload: PremiumTierEgressWorkloadSchema.meta({
      description: 'Usage on Premium Tier Internet Egress.',
    }).exactOptional(),
    standardTierEgressWorkload: StandardTierEgressWorkloadSchema.meta({
      description: 'Usage on Standard Tier Internet Egress.',
    }).exactOptional(),
    vmToVmEgressWorkload: VmToVmEgressWorkloadSchema.meta({
      description: 'Usage on Vm to Vm Egress.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Specifies usage on a single Google Cloud product over a time frame. Each Google Cloud product has its own message, containing specific product configuration parameters of the product usage amounts along each dimension in which the product is billed.',
  })
  .meta({ ref: 'Workload' })

export type Workload = z.infer<typeof WorkloadSchema>

export const CostScenarioSchema = z
  .object({
    commitments: z
      .array(CommitmentSchema)
      .meta({
        description:
          'New commitments to estimate the costs for. The cost of the commitments will be included in the estimate result and discounts the commitment entitles will be included in the workload cost estimates. A maximum of 100 workloads can be provided.',
      })
      .exactOptional(),
    scenarioConfig: ScenarioConfigSchema.meta({
      description: 'Configuration for the scenario.',
    }).exactOptional(),
    workloads: z
      .array(WorkloadSchema)
      .meta({
        description:
          'The Google Cloud usage whose costs are estimated. A maximum of 100 workloads can be provided.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Encapsulates all the information needed to perform a cost estimate. It includes a specification of the Google Cloud usage whose costs are estimated, and configuration options.',
  })
  .meta({ ref: 'CostScenario' })

export type CostScenario = z.infer<typeof CostScenarioSchema>

export const EstimateCostScenarioForBillingAccountRequestSchema = z
  .object({
    costScenario: CostScenarioSchema.meta({
      description: 'The scenario to estimate costs for.',
    }).exactOptional(),
  })
  .meta({ description: 'Request for EstimateCostScenarioForBillingAccount.' })
  .meta({ ref: 'EstimateCostScenarioForBillingAccountRequest' })

export type EstimateCostScenarioForBillingAccountRequest = z.infer<
  typeof EstimateCostScenarioForBillingAccountRequestSchema
>

export const EstimateCostScenarioForBillingAccountResponseSchema = z
  .object({
    costEstimationResult: CostEstimationResultSchema.meta({
      description: 'The result of the cost estimation.',
    }).exactOptional(),
  })
  .meta({ description: 'Response for EstimateCostScenarioForBillingAccount' })
  .meta({ ref: 'EstimateCostScenarioForBillingAccountResponse' })

export type EstimateCostScenarioForBillingAccountResponse = z.infer<
  typeof EstimateCostScenarioForBillingAccountResponseSchema
>

export const EstimateCostScenarioWithListPriceRequestSchema = z
  .object({
    costScenario: CostScenarioSchema.meta({
      description: 'The scenario to estimate costs for.',
    }).exactOptional(),
  })
  .meta({ description: 'Request for EstimateCostScenarioWithListPrice.' })
  .meta({ ref: 'EstimateCostScenarioWithListPriceRequest' })

export type EstimateCostScenarioWithListPriceRequest = z.infer<
  typeof EstimateCostScenarioWithListPriceRequestSchema
>

export const EstimateCostScenarioWithListPriceResponseSchema = z
  .object({
    costEstimationResult: CostEstimationResultSchema.meta({
      description: 'The result of the cost estimation.',
    }).exactOptional(),
  })
  .meta({ description: 'Response for EstimateCostScenarioWithListPrice' })
  .meta({ ref: 'EstimateCostScenarioWithListPriceResponse' })

export type EstimateCostScenarioWithListPriceResponse = z.infer<
  typeof EstimateCostScenarioWithListPriceResponseSchema
>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())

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
