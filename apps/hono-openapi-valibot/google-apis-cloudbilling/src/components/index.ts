import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const CacheFillRegionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        destinationRegion: v.pipe(
          v.picklist([
            'CACHE_FILL_DESTINATION_REGION_UNSPECIFIED',
            'CACHE_FILL_DESTINATION_REGION_ASIA_PACIFIC',
            'CACHE_FILL_DESTINATION_REGION_EUROPE',
            'CACHE_FILL_DESTINATION_REGION_NORTH_AMERICA',
            'CACHE_FILL_DESTINATION_REGION_OCEANIA',
            'CACHE_FILL_DESTINATION_REGION_SOUTH_AMERICA',
            'CACHE_FILL_DESTINATION_REGION_CHINA',
            'CACHE_FILL_DESTINATION_REGION_OTHERS',
          ]),
          v.description('The destination region for cache fill.'),
        ),
        sourceRegion: v.pipe(
          v.picklist([
            'CACHE_FILL_SOURCE_REGION_UNSPECIFIED',
            'CACHE_FILL_REGION_ASIA_PACIFIC',
            'CACHE_FILL_SOURCE_REGION_EUROPE',
            'CACHE_FILL_SOURCE_REGION_NORTH_AMERICA',
            'CACHE_FILL_SOURCE_REGION_OCEANIA',
            'CACHE_FILL_SOURCE_REGION_SOUTH_AMERICA',
          ]),
          v.description('The source region for cache fill.'),
        ),
      }),
    ),
    v.description('Specifies the regions for Cache Fill.'),
  ),
  v.metadata({ ref: 'CacheFillRegions' }),
)

export type CacheFillRegions = v.InferOutput<typeof CacheFillRegionsSchema>

export const EstimationTimePointSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        estimationTimeFrameOffset: v.pipe(
          v.string(),
          v.description(
            'The point in time, relative to the start of the time frame covered by the cost estimate.',
          ),
        ),
      }),
    ),
    v.description('Represents a point in time.'),
  ),
  v.metadata({ ref: 'EstimationTimePoint' }),
)

export type EstimationTimePoint = v.InferOutput<typeof EstimationTimePointSchema>

export const UsageRateTimelineEntrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        effectiveTime: v.pipe(
          EstimationTimePointSchema,
          v.description(
            'The effective time for this entry. The usage rate is in effect starting at this time until the effective time of the subsequent entry in the timeline. The last entry defines the usage rate until the end of the `Usage` time frame. Must correspond to an integer number of hours.',
          ),
        ),
        usageRate: v.pipe(v.number(), v.description('The usage rate.')),
      }),
    ),
    v.description(
      'A usage rate timeline entry. Each entry specifies a constant usage rate during a time interval.',
    ),
  ),
  v.metadata({ ref: 'UsageRateTimelineEntry' }),
)

export type UsageRateTimelineEntry = v.InferOutput<typeof UsageRateTimelineEntrySchema>

export const UsageRateTimelineSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        unit: v.pipe(
          v.string(),
          v.description(
            'The unit for the usage rate in each timeline entry. If you provide an incorrect unit for an instance, the correct unit is provided in the error message. The supported units are a subset of [The Unified Code for Units of Measure](https://ucum.org/ucum.html) standard: * **Time units (TIME-UNIT)** * `s` second * `min` minute * `h` hour * `d` day * `wk` week * `mo` month * `yr` year * `ms` millisecond * `us` microsecond * `ns` nanosecond * **Basic storage units (BASIC-STORAGE-UNIT)** * `bit` bit * `By` byte * **Count units (COUNT-UNIT)** * `count` count * **Prefixes (PREFIX)** * `k` kilo (10^3) * `M` mega (10^6) * `G` giga (10^9) * `T` tera (10^12) * `P` peta (10^15) * `Ki` kibi (2^10) * `Mi` mebi (2^20) * `Gi` gibi (2^30) * `Ti` tebi (2^40) * `Pi` pebi (2^50) **Grammar** The grammar also includes these connectors: * `/` division or ratio (as an infix operator). For example: `kBy/{email}` or `MiBy/10ms`. * `.` multiplication or composition (as an infix operator). For example: `GBy.d` or `k{watt}.h`. The grammar for a unit is as follows: ``` Expression = Component { "." Component } { "/" Component } ; Component = ( [ PREFIX ] UNIT | "%" ) [ Annotation ] | Annotation | "1" ; UNIT = TIME-UNIT | STORAGE-UNIT | DATA-UNIT | COUNT-UNIT Annotation = "{" NAME "}" ; ``` Examples: * Request per second: `1/s` or `{requests}/s` * GibiBytes: `GiBy` * GibiBytes * seconds: `GiBy.s`',
          ),
        ),
        usageRateTimelineEntries: v.pipe(
          v.array(UsageRateTimelineEntrySchema),
          v.description(
            'The timeline entries. Each entry has a start time and usage rate. The start time specifies the effective time of the usage rate. The entries must be sorted by start time in an increasing order.',
          ),
        ),
      }),
    ),
    v.description(
      'A timeline of usage rates. Consists of a series of entries, each of which specifies a constant rate of usage during a time interval. Each entry contains an effective time. The usage rate is in effect from that time until the effective time of the subsequent entry, or, for the last entry, for the remaining portion of estimation time frame. Effective times are specified as an offset into the estimation time frame. Usage is considered to be zero until the `effective_time` of the first entry. All subsequent entries must have an effective time greater than the previous entry and less than the estimate time frame. The effective time on all entries must be an integer number of hours.',
    ),
  ),
  v.metadata({ ref: 'UsageRateTimeline' }),
)

export type UsageRateTimeline = v.InferOutput<typeof UsageRateTimelineSchema>

export const UsageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        usageRateTimeline: v.pipe(
          UsageRateTimelineSchema,
          v.description('A timeline of usage rates over the estimate interval.'),
        ),
      }),
    ),
    v.description('An amount of usage over a time frame.'),
  ),
  v.metadata({ ref: 'Usage' }),
)

export type Usage = v.InferOutput<typeof UsageSchema>

export const CloudCdnEgressWorkloadSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cacheEgressDestination: v.pipe(
          v.picklist([
            'CACHE_EGRESS_DESTINATION_UNSPECIFIED',
            'CACHE_EGRESS_DESTINATION_ASIA_PACIFIC',
            'CACHE_EGRESS_DESTINATION_CHINA',
            'CACHE_EGRESS_DESTINATION_EUROPE',
            'CACHE_EGRESS_DESTINATION_NORTH_AMERICA',
            'CACHE_EGRESS_DESTINATION_OCEANIA',
            'CACHE_EGRESS_DESTINATION_LATIN_AMERICA',
            'CACHE_EGRESS_DESTINATION_OTHER_DESTINATIONS',
          ]),
          v.description('The destination for the cache egress charges.'),
        ),
        cacheEgressRate: v.pipe(
          UsageSchema,
          v.description(
            'Cache egress usage. The rate of data cache egressed in the destination. For example : units such as "GiBy/s" or "TBy/mo".',
          ),
        ),
      }),
    ),
    v.description('Specifies usage for Cloud CDN egress.'),
  ),
  v.metadata({ ref: 'CloudCdnEgressWorkload' }),
)

export type CloudCdnEgressWorkload = v.InferOutput<typeof CloudCdnEgressWorkloadSchema>

export const CloudCdnWorkloadSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cacheFillOriginService: v.pipe(
          v.picklist([
            'CACHE_FILL_ORIGIN_SERVICE_UNSPECIFIED',
            'CACHE_FILL_ORIGIN_SERVICE_GOOGLE_CLOUD_STORAGE_BUCKET',
            'CACHE_FILL_ORIGIN_SERVICE_BACKEND_SERVICE',
          ]),
          v.description('The source service for the cache fill.'),
        ),
        cacheFillRate: v.pipe(
          UsageSchema,
          v.description(
            'Cache fill usage. The rate of data transferred between cache fill regions. For example: units such as "GiBy/s" or "TBy/mo".',
          ),
        ),
        cacheFillRegions: v.pipe(
          CacheFillRegionsSchema,
          v.description(
            'The regions where data is transferred from Google data locations into Google global cache servers. The SKU prices for cache fill across services are the same.',
          ),
        ),
        cacheLookUpRate: v.pipe(
          UsageSchema,
          v.description(
            'Cache look up requests. This is specified to indicate the number of requests. For example: units such as "1/s".',
          ),
        ),
      }),
    ),
    v.description('Specifies usage for Cloud CDN resources.'),
  ),
  v.metadata({ ref: 'CloudCdnWorkload' }),
)

export type CloudCdnWorkload = v.InferOutput<typeof CloudCdnWorkloadSchema>

export const CloudInterconnectEgressWorkloadSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        egressRate: v.pipe(
          UsageSchema,
          v.description(
            'Data egress usage. This usage applies when you move or copy data from one Google Cloud service to another service. Expected units such as "GiBy/s, By/s, etc."',
          ),
        ),
        interconnectConnectionLocation: v.pipe(
          v.picklist([
            'INTERCONNECT_CONNECTION_LOCATION_UNSPECIFIED',
            'INTERCONNECT_CONNECTION_LOCATION_ASIA',
            'INTERCONNECT_CONNECTION_LOCATION_EUROPE',
            'INTERCONNECT_CONNECTION_LOCATION_NORTH_AMERICA',
            'INTERCONNECT_CONNECTION_LOCATION_SOUTH_AMERICA',
            'INTERCONNECT_CONNECTION_LOCATION_AUSTRALIA',
          ]),
          v.description(
            'Locations in the [Interconnect connection location table](https://cloud.google.com/vpc/network-pricing#interconnect-pricing). This is the interconnect egress charges.',
          ),
        ),
      }),
    ),
    v.description(
      'The interconnect egress only includes the Interconnect Egress. Please use the standard egress traffic interface to specify your standard egress usage.',
    ),
  ),
  v.metadata({ ref: 'CloudInterconnectEgressWorkload' }),
)

export type CloudInterconnectEgressWorkload = v.InferOutput<
  typeof CloudInterconnectEgressWorkloadSchema
>

export const VlanAttachmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bandwidth: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Capacities in the [pricing table](https://cloud.google.com/vpc/network-pricing#interconnect-pricing) Examples of capacity are: 50/100/200/300/400/500-Mbps, 1/2/5/10/20/50-Gbps.',
          ),
        ),
        vlanCount: v.pipe(
          UsageSchema,
          v.description(
            'VLAN usage. This is specified as a unitless quantity which indicates the number of VLAN attachment used in interconnect.',
          ),
        ),
      }),
    ),
    v.description('VLAN attachment for cloud interconnect.'),
  ),
  v.metadata({ ref: 'VlanAttachment' }),
)

export type VlanAttachment = v.InferOutput<typeof VlanAttachmentSchema>

export const CloudInterconnectWorkloadSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        interconnectAttachments: v.pipe(
          v.array(VlanAttachmentSchema),
          v.description('VLAN attachment used for interconnect.'),
        ),
        interconnectType: v.pipe(
          v.picklist([
            'INTERCONNECT_TYPE_UNSPECIFIED',
            'INTERCONNECT_TYPE_DEDICATED',
            'INTERCONNECT_TYPE_PARTNER',
          ]),
          v.description('Vlan attachment type.'),
        ),
        linkType: v.pipe(
          v.picklist([
            'LINK_TYPE_UNSPECIFIED',
            'LINK_TYPE_ETHERNET_10G_LR',
            'LINK_TYPE_ETHERNET_100G_LR',
          ]),
          v.description('Interconnect circuit link type.'),
        ),
        provisionedLinkCount: v.pipe(
          UsageSchema,
          v.description(
            'Interconnect usage. This is specified as a unitless quantity which indicates the number of circuit provisioned in interconnect.',
          ),
        ),
      }),
    ),
    v.description('Specifies usage for Cloud Interconnect resources.'),
  ),
  v.metadata({ ref: 'CloudInterconnectWorkload' }),
)

export type CloudInterconnectWorkload = v.InferOutput<typeof CloudInterconnectWorkloadSchema>

export const CloudStorageEgressWorkloadSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        destinationContinent: v.pipe(
          v.picklist([
            'DESTINATION_CONTINENT_UNSPECIFIED',
            'DESTINATION_CONTINENT_ASIA_PACIFIC',
            'DESTINATION_CONTINENT_AUTRALIA',
            'DESTINATION_CONTINENT_EUROPE',
            'DESTINATION_CONTINENT_NORTH_AMERICA',
            'DESTINATION_CONTINENT_SOUTH_AMERICA',
          ]),
          v.description('Where the data is sent to.'),
        ),
        egressRate: v.pipe(
          UsageSchema,
          v.description(
            'Egress usage rate. This usage applies when you move or copy data from one Cloud Storage bucket to another or when another Google Cloud service accesses data in your Cloud Storage bucket. Expected units such as "GiBy/s, By/s, ..."',
          ),
        ),
        sourceContinent: v.pipe(
          v.picklist([
            'SOURCE_CONTINENT_UNSPECIFIED',
            'SOURCE_CONTINENT_ASIA_PACIFIC',
            'SOURCE_CONTINENT_AUSTRALIA',
            'SOURCE_CONTINENT_EUROPE',
            'SOURCE_CONTINENT_NORTH_AMERICA',
            'SOURCE_CONTINENT_SOUTH_AMERICA',
          ]),
          v.description('Where the data comes from.'),
        ),
      }),
    ),
    v.description(
      'Specification of a network type. Network egress within Google Cloud applies when you move or copy data from one Cloud Storage bucket to another or when another Google Cloud service accesses data in your Cloud Storage bucket.This includes the network egress within Google Cloud and the general network usage.',
    ),
  ),
  v.metadata({ ref: 'CloudStorageEgressWorkload' }),
)

export type CloudStorageEgressWorkload = v.InferOutput<typeof CloudStorageEgressWorkloadSchema>

export const DualRegionalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The [location name](https://cloud.google.com/storage/docs/locations#available-locations) where the data is stored. For example: "asia1" for dual region.',
          ),
        ),
      }),
    ),
    v.description('Area contains dual locations.'),
  ),
  v.metadata({ ref: 'DualRegional' }),
)

export type DualRegional = v.InferOutput<typeof DualRegionalSchema>

export const MultiRegionalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The [location name](https://cloud.google.com/storage/docs/locations#available-locations) where the data is stored. For example: "us" for multi-region.',
          ),
        ),
      }),
    ),
    v.description('Area contains multiple locations.'),
  ),
  v.metadata({ ref: 'MultiRegional' }),
)

export type MultiRegional = v.InferOutput<typeof MultiRegionalSchema>

export const RegionalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The [location name](https://cloud.google.com/storage/docs/locations#available-locations). For example: "us-central1" for region.',
          ),
        ),
      }),
    ),
    v.description('Area contains only one location.'),
  ),
  v.metadata({ ref: 'Regional' }),
)

export type Regional = v.InferOutput<typeof RegionalSchema>

export const CloudStorageWorkloadSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataRetrieval: v.pipe(
          UsageSchema,
          v.description(
            'Data retrieval usage. A retrieval cost applies when data or metadata is read, copied, or rewritten . For example: units such as "GiBy/s" or "By/s".',
          ),
        ),
        dataStored: v.pipe(
          UsageSchema,
          v.description(
            'Data storage usage. The amount of data stored in buckets. For example: units such as "GiBy/s" or "TBy/mo".',
          ),
        ),
        dualRegion: v.pipe(DualRegionalSchema, v.description('Specify dual regions.')),
        multiRegion: v.pipe(MultiRegionalSchema, v.description('Specify multi regions.')),
        operationA: v.pipe(
          UsageSchema,
          v.description(
            'Class A operation usage in Cloud Storage, such as listing the objects in buckets. See the [operations pricing](https://cloud.google.com/storage/pricing#operations-pricing) tables for a list of which operations fall into each class. For example: units such as "1/s".',
          ),
        ),
        operationB: v.pipe(
          UsageSchema,
          v.description(
            'Class B operation usage in Cloud Storage, such as `getIamPolicy`. See the [operations pricing](https://cloud.google.com/storage/pricing#operations-pricing) tables for a list of which operations fall into each class. For example: units such as "1/s".',
          ),
        ),
        region: v.pipe(RegionalSchema, v.description('Specify a single region.')),
        storageClass: v.pipe(
          v.string(),
          v.description(
            'The [storage class](https://cloud.google.com/storage/docs/storage-classes#classes) of the data and operation. For example: "standard" and "nearline".',
          ),
        ),
      }),
    ),
    v.description('Specifies usage of Cloud Storage resources.'),
  ),
  v.metadata({ ref: 'CloudStorageWorkload' }),
)

export type CloudStorageWorkload = v.InferOutput<typeof CloudStorageWorkloadSchema>

export const GuestAcceleratorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        acceleratorCount: v.pipe(
          v.string(),
          v.description('The number of the guest accelerator cards exposed to each instance.'),
        ),
        acceleratorType: v.pipe(
          v.string(),
          v.description('The type of the guest accelerator cards. For example: "nvidia-tesla-t4".'),
        ),
      }),
    ),
    v.description('Specification of a set of guest accelerators attached to a machine.'),
  ),
  v.metadata({ ref: 'GuestAccelerator' }),
)

export type GuestAccelerator = v.InferOutput<typeof GuestAcceleratorSchema>

export const VmResourceBasedCudSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        guestAccelerator: v.pipe(
          GuestAcceleratorSchema,
          v.description('Guest accelerator, known as GPU.'),
        ),
        machineSeries: v.pipe(
          v.string(),
          v.description(
            'The machine series for CUD. For example: "n1" for general purpose N1 machine type commitments. "n2" for general purpose N2 machine type commitments. "e2" for general purpose E2 machine type commitments. "n2d" for general purpose N2D machine type commitments. "t2d" for general purpose T2D machine type commitments. "c2"/"c2d" for compute-optimized commitments. "m1"/"m2" for the memory-optimized commitments. "a2\' for the accelerator-optimized commitments.',
          ),
        ),
        memorySizeGb: v.pipe(
          v.number(),
          v.description(
            'Memory size of the VM in GB (2^30 bytes). Must be an increment of 0.25 (256 MB).',
          ),
        ),
        plan: v.pipe(
          v.picklist(['COMMITMENT_PLAN_UNSPECIFIED', 'TWELVE_MONTH', 'THIRTY_SIX_MONTH']),
          v.description('Commitment usage plan.'),
        ),
        region: v.pipe(
          v.string(),
          v.description('The region where the VM runs. For example: "us-central1"'),
        ),
        virtualCpuCount: v.pipe(
          v.string(),
          v.description(
            'The number of vCPUs. The number of vCPUs must be an integer of 0 or more and can be even or odd.',
          ),
        ),
      }),
    ),
    v.description('Specifies a resource-based committed use discount (CUD).'),
  ),
  v.metadata({ ref: 'VmResourceBasedCud' }),
)

export type VmResourceBasedCud = v.InferOutput<typeof VmResourceBasedCudSchema>

export const CommitmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Required. A name for this commitment. All commitments in a CostScenario must have unique names. Each name may be at most 128 characters long.',
          ),
        ),
        vmResourceBasedCud: v.pipe(
          VmResourceBasedCudSchema,
          v.description('A resource-based committed use discount (CUD).'),
        ),
      }),
    ),
    v.description(
      'Commitments give you the ability to pay a recurring fee in exchange for a benefit, such as a discount for your use. For example, this object might contain details of a [spend-based committed use discount (CUD)](https://cloud.google.com/docs/cuds#spend_based_commitments). Within a CostScenario, adding a commitment includes the cost of the commitment and any discounts.',
    ),
  ),
  v.metadata({ ref: 'Commitment' }),
)

export type Commitment = v.InferOutput<typeof CommitmentSchema>

export const MoneySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Money' }),
)

export type Money = v.InferOutput<typeof MoneySchema>

export const CreditEstimateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        creditAmount: v.pipe(MoneySchema, v.description('The estimated credit amount.')),
        creditDescription: v.pipe(v.string(), v.description('The credit description.')),
        creditType: v.pipe(v.string(), v.description('The credit type.')),
      }),
    ),
    v.description('An estimated credit applied to the costs on a SKU.'),
  ),
  v.metadata({ ref: 'CreditEstimate' }),
)

export type CreditEstimate = v.InferOutput<typeof CreditEstimateSchema>

export const CostEstimateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        creditEstimates: v.pipe(
          v.array(CreditEstimateSchema),
          v.description('The estimated credits applied.'),
        ),
        netCostEstimate: v.pipe(
          MoneySchema,
          v.description('The estimated net cost after applying credits.'),
        ),
        preCreditCostEstimate: v.pipe(
          MoneySchema,
          v.description('The estimated cost prior to applying credits.'),
        ),
      }),
    ),
    v.description('An estimated cost.'),
  ),
  v.metadata({ ref: 'CostEstimate' }),
)

export type CostEstimate = v.InferOutput<typeof CostEstimateSchema>

export const SkuCostEstimateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        costEstimate: v.pipe(
          CostEstimateSchema,
          v.description('The estimated cost for the usage on this SKU.'),
        ),
        sku: v.pipe(
          v.string(),
          v.description(
            'The resource name for the SKU. Example: "services/DA34-426B-A397/skus/AA95-CD31-42FE" More information about the SKU can be found in the `skus` field of the `CostEstimationResult`.',
          ),
        ),
        usageAmount: v.pipe(v.number(), v.description('The amount of usage on this SKU.')),
        usageUnit: v.pipe(v.string(), v.description('The unit for the usage on this SKU.')),
      }),
    ),
    v.description('Estimated cost for usage on a SKU.'),
  ),
  v.metadata({ ref: 'SkuCostEstimate' }),
)

export type SkuCostEstimate = v.InferOutput<typeof SkuCostEstimateSchema>

export const CommitmentCostEstimateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commitmentTotalCostEstimate: v.pipe(
          CostEstimateSchema,
          v.description('Total estimated costs for the commitment.'),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the commitment, as specified in the `CostScenario`.'),
        ),
        skuCostEstimates: v.pipe(
          v.array(SkuCostEstimateSchema),
          v.description('Estimated costs for each SKU in the commitment.'),
        ),
      }),
    ),
    v.description('Estimated cost for a commitment.'),
  ),
  v.metadata({ ref: 'CommitmentCostEstimate' }),
)

export type CommitmentCostEstimate = v.InferOutput<typeof CommitmentCostEstimateSchema>

export const CustomMachineTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        machineSeries: v.pipe(
          v.string(),
          v.description(
            'Required. The machine series. Only certain [machine series](https://cloud.google.com/compute/docs/general-purpose-machines#custom_machine_types) support custom configurations. For example: "n1".',
          ),
        ),
        memorySizeGb: v.pipe(
          v.number(),
          v.description(
            'Required. Memory size of the VM in GB (2^30 bytes). Must be an increment of 0.25 (256 MB). Each [machine series](https://cloud.google.com/compute/docs/machine-types#machine_type_comparison) has limitations on allowed values for the ratio of memory-to-vCPU count.',
          ),
        ),
        virtualCpuCount: v.pipe(
          v.string(),
          v.description(
            'Required. The number of vCPUs. The allowed values depend on the [machine series](https://cloud.google.com/compute/docs/machine-types#machine_type_comparison).',
          ),
        ),
      }),
    ),
    v.description('Specification of a custom machine type.'),
  ),
  v.metadata({ ref: 'CustomMachineType' }),
)

export type CustomMachineType = v.InferOutput<typeof CustomMachineTypeSchema>

export const PredefinedMachineTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        machineType: v.pipe(
          v.string(),
          v.description(
            'The [machine type](https://cloud.google.com/compute/docs/machine-types). For example: "n1-standard1".',
          ),
        ),
      }),
    ),
    v.description('Specification of a predefined machine type.'),
  ),
  v.metadata({ ref: 'PredefinedMachineType' }),
)

export type PredefinedMachineType = v.InferOutput<typeof PredefinedMachineTypeSchema>

export const MachineTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        customMachineType: CustomMachineTypeSchema,
        predefinedMachineType: PredefinedMachineTypeSchema,
      }),
    ),
    v.description('Specification of machine series, memory, and number of vCPUs.'),
  ),
  v.metadata({ ref: 'MachineType' }),
)

export type MachineType = v.InferOutput<typeof MachineTypeSchema>

export const PersistentDiskSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        diskSize: v.pipe(
          UsageSchema,
          v.description('Specifies the size of disk. Must be at least 10 GB.'),
        ),
        diskType: v.pipe(
          v.string(),
          v.description(
            'The [disk type](https://cloud.google.com/compute/docs/disks#disk-types). For example: "pd-standard".',
          ),
        ),
        provisionedIops: v.pipe(
          UsageSchema,
          v.description(
            'Indicates how many IOPS to provision for the disk for extreme persistent disks. This sets the number of I/O operations per second that the disk can handle. Values must be between 10,000 and 120,000.',
          ),
        ),
        scope: v.pipe(
          v.picklist(['SCOPE_UNSPECIFIED', 'SCOPE_ZONAL', 'SCOPE_REGIONAL']),
          v.description(
            'The geographic scope of the disk. Defaults to `SCOPE_ZONAL` if not specified.',
          ),
        ),
      }),
    ),
    v.description('Specification of a persistent disk attached to a VM.'),
  ),
  v.metadata({ ref: 'PersistentDisk' }),
)

export type PersistentDisk = v.InferOutput<typeof PersistentDiskSchema>

export const ComputeVmWorkloadSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enableConfidentialCompute: v.pipe(
          v.boolean(),
          v.description('Defines whether each instance has confidential compute enabled.'),
        ),
        guestAccelerator: v.pipe(
          GuestAcceleratorSchema,
          v.description('Guest accelerators attached to each machine.'),
        ),
        instancesRunning: v.pipe(
          UsageSchema,
          v.description(
            'VM usage. This is specified as a unitless quantity which indicates the number of instances running.',
          ),
        ),
        licenses: v.pipe(
          v.array(v.string()),
          v.description('Premium image licenses used by each instance.'),
        ),
        machineType: v.pipe(MachineTypeSchema, v.description('The machine type.')),
        persistentDisks: v.pipe(
          v.array(PersistentDiskSchema),
          v.description('Persistent disks attached to each instance. Must include a boot disk.'),
        ),
        preemptible: v.pipe(
          v.boolean(),
          v.description('Defines whether each instance is preemptible.'),
        ),
        region: v.pipe(
          v.string(),
          v.description(
            'The [region](https://cloud.google.com/compute/docs/regions-zones) where the VMs run. For example: "us-central1".',
          ),
        ),
      }),
    ),
    v.description('Specificies usage of a set of identical compute VM instances.'),
  ),
  v.metadata({ ref: 'ComputeVmWorkload' }),
)

export type ComputeVmWorkload = v.InferOutput<typeof ComputeVmWorkloadSchema>

export const WorkloadCostEstimateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the workload, as specified in the `CostScenario`.'),
        ),
        skuCostEstimates: v.pipe(
          v.array(SkuCostEstimateSchema),
          v.description('Estimated costs for each SKU in the workload.'),
        ),
        workloadTotalCostEstimate: v.pipe(
          CostEstimateSchema,
          v.description('Total estimated costs for the workload.'),
        ),
      }),
    ),
    v.description('Estimated cost for a workload.'),
  ),
  v.metadata({ ref: 'WorkloadCostEstimate' }),
)

export type WorkloadCostEstimate = v.InferOutput<typeof WorkloadCostEstimateSchema>

export const SegmentCostEstimateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commitmentCostEstimates: v.pipe(
          v.array(CommitmentCostEstimateSchema),
          v.description('Estimated costs for each commitment.'),
        ),
        segmentStartTime: v.pipe(
          EstimationTimePointSchema,
          v.description('Timestamp for the start of the segment.'),
        ),
        segmentTotalCostEstimate: v.pipe(
          CostEstimateSchema,
          v.description('Total estimated costs for the time segment.'),
        ),
        workloadCostEstimates: v.pipe(
          v.array(WorkloadCostEstimateSchema),
          v.description('Estimated costs for each workload.'),
        ),
      }),
    ),
    v.description('Workload cost estimates for a single time segment.'),
  ),
  v.metadata({ ref: 'SegmentCostEstimate' }),
)

export type SegmentCostEstimate = v.InferOutput<typeof SegmentCostEstimateSchema>

export const RateTierSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        price: v.pipe(MoneySchema, v.description('The price for this tier.')),
        startAmount: v.pipe(
          v.number(),
          v.description(
            'The magnitude of usage in which the tier interval begins. Example: "From 100 GiBi the price is $1 per byte" implies `start_amount` = 100',
          ),
        ),
      }),
    ),
    v.description('Pricing details for a service tier.'),
  ),
  v.metadata({ ref: 'RateTier' }),
)

export type RateTier = v.InferOutput<typeof RateTierSchema>

export const RateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tiers: v.pipe(v.array(RateTierSchema), v.description('The service tiers.')),
        unit: v.pipe(
          v.string(),
          v.description(
            "The SKU's pricing unit. For example, if the tier price is $1 per 1000000 Bytes, then this field will show 'By'. The `start_amount` field in each tier will be in this unit.",
          ),
        ),
        unitCount: v.pipe(
          v.number(),
          v.description(
            "The SKU's count for the pricing unit. For example, if the tier price is $1 per 1000000 Bytes, then this column will show 1000000.",
          ),
        ),
      }),
    ),
    v.description('A SKU price consisting of tiered rates.'),
  ),
  v.metadata({ ref: 'Rate' }),
)

export type Rate = v.InferOutput<typeof RateSchema>

export const PriceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        effectiveTime: v.pipe(
          EstimationTimePointSchema,
          v.description('The timestamp within the estimation time frame when the price was set.'),
        ),
        priceType: v.pipe(v.string(), v.description('The type of price. Possible values: "RATE"')),
        rate: v.pipe(RateSchema, v.description('A set of tiered rates.')),
      }),
    ),
    v.description('The price of a SKU at a point int time.'),
  ),
  v.metadata({ ref: 'Price' }),
)

export type Price = v.InferOutput<typeof PriceSchema>

export const SkuSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description(
            'The display name for the SKU. Example: A2 Instance Core running in Americas',
          ),
        ),
        prices: v.pipe(
          v.array(PriceSchema),
          v.description(
            'A timeline of prices for a SKU in chronological order. Note: The API currently only supports using a constant price for the entire estimation time frame so this list will contain a single value.',
          ),
        ),
        sku: v.pipe(
          v.string(),
          v.description(
            'The resource name for the SKU. Example: "services/DA34-426B-A397/skus/AA95-CD31-42FE"',
          ),
        ),
      }),
    ),
    v.description('Information about SKUs appearing in the cost estimate.'),
  ),
  v.metadata({ ref: 'Sku' }),
)

export type Sku = v.InferOutput<typeof SkuSchema>

export const CostEstimationResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currencyCode: v.pipe(
          v.string(),
          v.description('Required. The ISO 4217 currency code for the cost estimate.'),
        ),
        segmentCostEstimates: v.pipe(
          v.array(SegmentCostEstimateSchema),
          v.description('Required. Estimated costs for each idealized month of a `CostScenario`.'),
        ),
        skus: v.pipe(
          v.array(SkuSchema),
          v.description('Required. Information about SKUs used in the estimate.'),
        ),
      }),
    ),
    v.description('The result of a estimating the costs of a `CostScenario`.'),
  ),
  v.metadata({ ref: 'CostEstimationResult' }),
)

export type CostEstimationResult = v.InferOutput<typeof CostEstimationResultSchema>

export const ScenarioConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        estimateDuration: v.pipe(
          v.string(),
          v.description(
            'Time frame for the estimate. Workloads must specify usage for this duration. Duration must be at least 1 hour (3,600 seconds) and at most 10 years (315,360,000 seconds). The calculations for years and months are based on a 730-hour (2,628,000-second) month. For durations longer than one month (2,628,000 seconds), the duration is rounded up to the next month, so the estimate shows you the costs for full months. For example, a duration of 3,232,800 seconds (roughly 5 weeks) is rounded up to 2 months.',
          ),
        ),
      }),
    ),
    v.description('Configuration for a CostScenario. Specifies how costs are calculated.'),
  ),
  v.metadata({ ref: 'ScenarioConfig' }),
)

export type ScenarioConfig = v.InferOutput<typeof ScenarioConfigSchema>

export const PremiumTierEgressWorkloadSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        destinationContinent: v.pipe(
          v.picklist([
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
          ]),
          v.description('Where the data is sent to.'),
        ),
        egressRate: v.pipe(
          UsageSchema,
          v.description('Premium Tier egress usage. Expected units such as "GiBy/s, By/s, etc."'),
        ),
        sourceRegion: v.pipe(
          v.string(),
          v.description(
            'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data comes from.',
          ),
        ),
      }),
    ),
    v.description('Specify Premium Tier Internet egress networking.'),
  ),
  v.metadata({ ref: 'PremiumTierEgressWorkload' }),
)

export type PremiumTierEgressWorkload = v.InferOutput<typeof PremiumTierEgressWorkloadSchema>

export const StandardTierEgressWorkloadSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        egressRate: v.pipe(
          UsageSchema,
          v.description('Standard tier egress usage. Expected units such as "GiBy/s, By/s, etc."'),
        ),
        sourceRegion: v.pipe(
          v.string(),
          v.description(
            'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data comes from.',
          ),
        ),
      }),
    ),
    v.description('Specify Standard Tier Internet egress networking.'),
  ),
  v.metadata({ ref: 'StandardTierEgressWorkload' }),
)

export type StandardTierEgressWorkload = v.InferOutput<typeof StandardTierEgressWorkloadSchema>

export const InterRegionEgressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        destinationRegion: v.pipe(
          v.string(),
          v.description(
            'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data goes to.',
          ),
        ),
        egressRate: v.pipe(
          UsageSchema,
          v.description('VM to VM egress usage. Expected units such as "GiBy/s, By/s, etc."'),
        ),
        sourceRegion: v.pipe(
          v.string(),
          v.description(
            'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data comes from.',
          ),
        ),
      }),
    ),
    v.description('Egress traffic between two regions.'),
  ),
  v.metadata({ ref: 'InterRegionEgress' }),
)

export type InterRegionEgress = v.InferOutput<typeof InterRegionEgressSchema>

export const IntraRegionEgressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        egressRate: v.pipe(
          UsageSchema,
          v.description('VM to VM egress usage. Expected units such as "GiBy/s, By/s, etc."'),
        ),
      }),
    ),
    v.description(
      "Egress traffic within the same region. When source region and destination region are in the same zone, using the internal IP addresses, there isn't any egress charge.",
    ),
  ),
  v.metadata({ ref: 'IntraRegionEgress' }),
)

export type IntraRegionEgress = v.InferOutput<typeof IntraRegionEgressSchema>

export const VmToVmEgressWorkloadSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        interRegionEgress: InterRegionEgressSchema,
        intraRegionEgress: IntraRegionEgressSchema,
      }),
    ),
    v.description('Specify VM to VM egress.'),
  ),
  v.metadata({ ref: 'VmToVmEgressWorkload' }),
)

export type VmToVmEgressWorkload = v.InferOutput<typeof VmToVmEgressWorkloadSchema>

export const WorkloadSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cloudCdnEgressWorkload: v.pipe(
          CloudCdnEgressWorkloadSchema,
          v.description('Usage on Google Cloud CDN Egress.'),
        ),
        cloudCdnWorkload: v.pipe(
          CloudCdnWorkloadSchema,
          v.description('Usage on Google Cloud CDN.'),
        ),
        cloudInterconnectEgressWorkload: v.pipe(
          CloudInterconnectEgressWorkloadSchema,
          v.description('Usage on Google Cloud Interconnect Egress.'),
        ),
        cloudInterconnectWorkload: v.pipe(
          CloudInterconnectWorkloadSchema,
          v.description('Usage on Google Cloud Interconnect.'),
        ),
        cloudStorageEgressWorkload: v.pipe(
          CloudStorageEgressWorkloadSchema,
          v.description('Usage on a cloud storage egress.'),
        ),
        cloudStorageWorkload: v.pipe(
          CloudStorageWorkloadSchema,
          v.description('Usage on Google Cloud Storage.'),
        ),
        computeVmWorkload: v.pipe(
          ComputeVmWorkloadSchema,
          v.description('Usage of a Google Compute Engine Virtual Machine.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Required. A name for this workload. All workloads in a `CostScenario` must have a unique `name`. Each `name` may be at most 128 characters long.',
          ),
        ),
        premiumTierEgressWorkload: v.pipe(
          PremiumTierEgressWorkloadSchema,
          v.description('Usage on Premium Tier Internet Egress.'),
        ),
        standardTierEgressWorkload: v.pipe(
          StandardTierEgressWorkloadSchema,
          v.description('Usage on Standard Tier Internet Egress.'),
        ),
        vmToVmEgressWorkload: v.pipe(
          VmToVmEgressWorkloadSchema,
          v.description('Usage on Vm to Vm Egress.'),
        ),
      }),
    ),
    v.description(
      'Specifies usage on a single Google Cloud product over a time frame. Each Google Cloud product has its own message, containing specific product configuration parameters of the product usage amounts along each dimension in which the product is billed.',
    ),
  ),
  v.metadata({ ref: 'Workload' }),
)

export type Workload = v.InferOutput<typeof WorkloadSchema>

export const CostScenarioSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commitments: v.pipe(
          v.array(CommitmentSchema),
          v.description(
            'New commitments to estimate the costs for. The cost of the commitments will be included in the estimate result and discounts the commitment entitles will be included in the workload cost estimates. A maximum of 100 workloads can be provided.',
          ),
        ),
        scenarioConfig: v.pipe(
          ScenarioConfigSchema,
          v.description('Configuration for the scenario.'),
        ),
        workloads: v.pipe(
          v.array(WorkloadSchema),
          v.description(
            'The Google Cloud usage whose costs are estimated. A maximum of 100 workloads can be provided.',
          ),
        ),
      }),
    ),
    v.description(
      'Encapsulates all the information needed to perform a cost estimate. It includes a specification of the Google Cloud usage whose costs are estimated, and configuration options.',
    ),
  ),
  v.metadata({ ref: 'CostScenario' }),
)

export type CostScenario = v.InferOutput<typeof CostScenarioSchema>

export const EstimateCostScenarioForBillingAccountRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        costScenario: v.pipe(
          CostScenarioSchema,
          v.description('The scenario to estimate costs for.'),
        ),
      }),
    ),
    v.description('Request for EstimateCostScenarioForBillingAccount.'),
  ),
  v.metadata({ ref: 'EstimateCostScenarioForBillingAccountRequest' }),
)

export type EstimateCostScenarioForBillingAccountRequest = v.InferOutput<
  typeof EstimateCostScenarioForBillingAccountRequestSchema
>

export const EstimateCostScenarioForBillingAccountResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        costEstimationResult: v.pipe(
          CostEstimationResultSchema,
          v.description('The result of the cost estimation.'),
        ),
      }),
    ),
    v.description('Response for EstimateCostScenarioForBillingAccount'),
  ),
  v.metadata({ ref: 'EstimateCostScenarioForBillingAccountResponse' }),
)

export type EstimateCostScenarioForBillingAccountResponse = v.InferOutput<
  typeof EstimateCostScenarioForBillingAccountResponseSchema
>

export const EstimateCostScenarioWithListPriceRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        costScenario: v.pipe(
          CostScenarioSchema,
          v.description('The scenario to estimate costs for.'),
        ),
      }),
    ),
    v.description('Request for EstimateCostScenarioWithListPrice.'),
  ),
  v.metadata({ ref: 'EstimateCostScenarioWithListPriceRequest' }),
)

export type EstimateCostScenarioWithListPriceRequest = v.InferOutput<
  typeof EstimateCostScenarioWithListPriceRequestSchema
>

export const EstimateCostScenarioWithListPriceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        costEstimationResult: v.pipe(
          CostEstimationResultSchema,
          v.description('The result of the cost estimation.'),
        ),
      }),
    ),
    v.description('Response for EstimateCostScenarioWithListPrice'),
  ),
  v.metadata({ ref: 'EstimateCostScenarioWithListPriceResponse' }),
)

export type EstimateCostScenarioWithListPriceResponse = v.InferOutput<
  typeof EstimateCostScenarioWithListPriceResponseSchema
>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
