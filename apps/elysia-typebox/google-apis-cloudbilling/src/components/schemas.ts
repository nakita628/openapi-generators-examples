import { t } from 'elysia'

export const CacheFillRegionsSchema = t.Object(
  {
    destinationRegion: t.Optional(
      t.UnionEnum(
        [
          'CACHE_FILL_DESTINATION_REGION_UNSPECIFIED',
          'CACHE_FILL_DESTINATION_REGION_ASIA_PACIFIC',
          'CACHE_FILL_DESTINATION_REGION_EUROPE',
          'CACHE_FILL_DESTINATION_REGION_NORTH_AMERICA',
          'CACHE_FILL_DESTINATION_REGION_OCEANIA',
          'CACHE_FILL_DESTINATION_REGION_SOUTH_AMERICA',
          'CACHE_FILL_DESTINATION_REGION_CHINA',
          'CACHE_FILL_DESTINATION_REGION_OTHERS',
        ],
        { description: 'The destination region for cache fill.', default: undefined },
      ),
    ),
    sourceRegion: t.Optional(
      t.UnionEnum(
        [
          'CACHE_FILL_SOURCE_REGION_UNSPECIFIED',
          'CACHE_FILL_REGION_ASIA_PACIFIC',
          'CACHE_FILL_SOURCE_REGION_EUROPE',
          'CACHE_FILL_SOURCE_REGION_NORTH_AMERICA',
          'CACHE_FILL_SOURCE_REGION_OCEANIA',
          'CACHE_FILL_SOURCE_REGION_SOUTH_AMERICA',
        ],
        { description: 'The source region for cache fill.', default: undefined },
      ),
    ),
  },
  { description: 'Specifies the regions for Cache Fill.' },
)

export const EstimationTimePointSchema = t.Object(
  {
    estimationTimeFrameOffset: t.Optional(
      t.String({
        description:
          'The point in time, relative to the start of the time frame covered by the cost estimate.',
      }),
    ),
  },
  { description: 'Represents a point in time.' },
)

export const UsageRateTimelineEntrySchema = t.Object(
  {
    effectiveTime: t.Optional(EstimationTimePointSchema),
    usageRate: t.Optional(t.Number({ format: 'double', description: 'The usage rate.' })),
  },
  {
    description:
      'A usage rate timeline entry. Each entry specifies a constant usage rate during a time interval.',
  },
)

export const UsageRateTimelineSchema = t.Object(
  {
    unit: t.Optional(
      t.String({
        description:
          'The unit for the usage rate in each timeline entry. If you provide an incorrect unit for an instance, the correct unit is provided in the error message. The supported units are a subset of [The Unified Code for Units of Measure](https://ucum.org/ucum.html) standard: * **Time units (TIME-UNIT)** * `s` second * `min` minute * `h` hour * `d` day * `wk` week * `mo` month * `yr` year * `ms` millisecond * `us` microsecond * `ns` nanosecond * **Basic storage units (BASIC-STORAGE-UNIT)** * `bit` bit * `By` byte * **Count units (COUNT-UNIT)** * `count` count * **Prefixes (PREFIX)** * `k` kilo (10^3) * `M` mega (10^6) * `G` giga (10^9) * `T` tera (10^12) * `P` peta (10^15) * `Ki` kibi (2^10) * `Mi` mebi (2^20) * `Gi` gibi (2^30) * `Ti` tebi (2^40) * `Pi` pebi (2^50) **Grammar** The grammar also includes these connectors: * `/` division or ratio (as an infix operator). For example: `kBy/{email}` or `MiBy/10ms`. * `.` multiplication or composition (as an infix operator). For example: `GBy.d` or `k{watt}.h`. The grammar for a unit is as follows: ``` Expression = Component { "." Component } { "/" Component } ; Component = ( [ PREFIX ] UNIT | "%" ) [ Annotation ] | Annotation | "1" ; UNIT = TIME-UNIT | STORAGE-UNIT | DATA-UNIT | COUNT-UNIT Annotation = "{" NAME "}" ; ``` Examples: * Request per second: `1/s` or `{requests}/s` * GibiBytes: `GiBy` * GibiBytes * seconds: `GiBy.s`',
      }),
    ),
    usageRateTimelineEntries: t.Optional(
      t.Array(UsageRateTimelineEntrySchema, {
        description:
          'The timeline entries. Each entry has a start time and usage rate. The start time specifies the effective time of the usage rate. The entries must be sorted by start time in an increasing order.',
      }),
    ),
  },
  {
    description:
      'A timeline of usage rates. Consists of a series of entries, each of which specifies a constant rate of usage during a time interval. Each entry contains an effective time. The usage rate is in effect from that time until the effective time of the subsequent entry, or, for the last entry, for the remaining portion of estimation time frame. Effective times are specified as an offset into the estimation time frame. Usage is considered to be zero until the `effective_time` of the first entry. All subsequent entries must have an effective time greater than the previous entry and less than the estimate time frame. The effective time on all entries must be an integer number of hours.',
  },
)

export const UsageSchema = t.Object(
  { usageRateTimeline: t.Optional(UsageRateTimelineSchema) },
  { description: 'An amount of usage over a time frame.' },
)

export const CloudCdnEgressWorkloadSchema = t.Object(
  {
    cacheEgressDestination: t.Optional(
      t.UnionEnum(
        [
          'CACHE_EGRESS_DESTINATION_UNSPECIFIED',
          'CACHE_EGRESS_DESTINATION_ASIA_PACIFIC',
          'CACHE_EGRESS_DESTINATION_CHINA',
          'CACHE_EGRESS_DESTINATION_EUROPE',
          'CACHE_EGRESS_DESTINATION_NORTH_AMERICA',
          'CACHE_EGRESS_DESTINATION_OCEANIA',
          'CACHE_EGRESS_DESTINATION_LATIN_AMERICA',
          'CACHE_EGRESS_DESTINATION_OTHER_DESTINATIONS',
        ],
        { description: 'The destination for the cache egress charges.', default: undefined },
      ),
    ),
    cacheEgressRate: t.Optional(UsageSchema),
  },
  { description: 'Specifies usage for Cloud CDN egress.' },
)

export const CloudCdnWorkloadSchema = t.Object(
  {
    cacheFillOriginService: t.Optional(
      t.UnionEnum(
        [
          'CACHE_FILL_ORIGIN_SERVICE_UNSPECIFIED',
          'CACHE_FILL_ORIGIN_SERVICE_GOOGLE_CLOUD_STORAGE_BUCKET',
          'CACHE_FILL_ORIGIN_SERVICE_BACKEND_SERVICE',
        ],
        { description: 'The source service for the cache fill.', default: undefined },
      ),
    ),
    cacheFillRate: t.Optional(UsageSchema),
    cacheFillRegions: t.Optional(CacheFillRegionsSchema),
    cacheLookUpRate: t.Optional(UsageSchema),
  },
  { description: 'Specifies usage for Cloud CDN resources.' },
)

export const CloudInterconnectEgressWorkloadSchema = t.Object(
  {
    egressRate: t.Optional(UsageSchema),
    interconnectConnectionLocation: t.Optional(
      t.UnionEnum(
        [
          'INTERCONNECT_CONNECTION_LOCATION_UNSPECIFIED',
          'INTERCONNECT_CONNECTION_LOCATION_ASIA',
          'INTERCONNECT_CONNECTION_LOCATION_EUROPE',
          'INTERCONNECT_CONNECTION_LOCATION_NORTH_AMERICA',
          'INTERCONNECT_CONNECTION_LOCATION_SOUTH_AMERICA',
          'INTERCONNECT_CONNECTION_LOCATION_AUSTRALIA',
        ],
        {
          description:
            'Locations in the [Interconnect connection location table](https://cloud.google.com/vpc/network-pricing#interconnect-pricing). This is the interconnect egress charges.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'The interconnect egress only includes the Interconnect Egress. Please use the standard egress traffic interface to specify your standard egress usage.',
  },
)

export const VlanAttachmentSchema = t.Object(
  {
    bandwidth: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Capacities in the [pricing table](https://cloud.google.com/vpc/network-pricing#interconnect-pricing) Examples of capacity are: 50/100/200/300/400/500-Mbps, 1/2/5/10/20/50-Gbps.',
          default: undefined,
        },
      ),
    ),
    vlanCount: t.Optional(UsageSchema),
  },
  { description: 'VLAN attachment for cloud interconnect.' },
)

export const CloudInterconnectWorkloadSchema = t.Object(
  {
    interconnectAttachments: t.Optional(
      t.Array(VlanAttachmentSchema, { description: 'VLAN attachment used for interconnect.' }),
    ),
    interconnectType: t.Optional(
      t.UnionEnum(
        [
          'INTERCONNECT_TYPE_UNSPECIFIED',
          'INTERCONNECT_TYPE_DEDICATED',
          'INTERCONNECT_TYPE_PARTNER',
        ],
        { description: 'Vlan attachment type.', default: undefined },
      ),
    ),
    linkType: t.Optional(
      t.UnionEnum(
        ['LINK_TYPE_UNSPECIFIED', 'LINK_TYPE_ETHERNET_10G_LR', 'LINK_TYPE_ETHERNET_100G_LR'],
        { description: 'Interconnect circuit link type.', default: undefined },
      ),
    ),
    provisionedLinkCount: t.Optional(UsageSchema),
  },
  { description: 'Specifies usage for Cloud Interconnect resources.' },
)

export const CloudStorageEgressWorkloadSchema = t.Object(
  {
    destinationContinent: t.Optional(
      t.UnionEnum(
        [
          'DESTINATION_CONTINENT_UNSPECIFIED',
          'DESTINATION_CONTINENT_ASIA_PACIFIC',
          'DESTINATION_CONTINENT_AUTRALIA',
          'DESTINATION_CONTINENT_EUROPE',
          'DESTINATION_CONTINENT_NORTH_AMERICA',
          'DESTINATION_CONTINENT_SOUTH_AMERICA',
        ],
        { description: 'Where the data is sent to.', default: undefined },
      ),
    ),
    egressRate: t.Optional(UsageSchema),
    sourceContinent: t.Optional(
      t.UnionEnum(
        [
          'SOURCE_CONTINENT_UNSPECIFIED',
          'SOURCE_CONTINENT_ASIA_PACIFIC',
          'SOURCE_CONTINENT_AUSTRALIA',
          'SOURCE_CONTINENT_EUROPE',
          'SOURCE_CONTINENT_NORTH_AMERICA',
          'SOURCE_CONTINENT_SOUTH_AMERICA',
        ],
        { description: 'Where the data comes from.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Specification of a network type. Network egress within Google Cloud applies when you move or copy data from one Cloud Storage bucket to another or when another Google Cloud service accesses data in your Cloud Storage bucket.This includes the network egress within Google Cloud and the general network usage.',
  },
)

export const DualRegionalSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The [location name](https://cloud.google.com/storage/docs/locations#available-locations) where the data is stored. For example: "asia1" for dual region.',
      }),
    ),
  },
  { description: 'Area contains dual locations.' },
)

export const MultiRegionalSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The [location name](https://cloud.google.com/storage/docs/locations#available-locations) where the data is stored. For example: "us" for multi-region.',
      }),
    ),
  },
  { description: 'Area contains multiple locations.' },
)

export const RegionalSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The [location name](https://cloud.google.com/storage/docs/locations#available-locations). For example: "us-central1" for region.',
      }),
    ),
  },
  { description: 'Area contains only one location.' },
)

export const CloudStorageWorkloadSchema = t.Object(
  {
    dataRetrieval: t.Optional(UsageSchema),
    dataStored: t.Optional(UsageSchema),
    dualRegion: t.Optional(DualRegionalSchema),
    multiRegion: t.Optional(MultiRegionalSchema),
    operationA: t.Optional(UsageSchema),
    operationB: t.Optional(UsageSchema),
    region: t.Optional(RegionalSchema),
    storageClass: t.Optional(
      t.String({
        description:
          'The [storage class](https://cloud.google.com/storage/docs/storage-classes#classes) of the data and operation. For example: "standard" and "nearline".',
      }),
    ),
  },
  { description: 'Specifies usage of Cloud Storage resources.' },
)

export const GuestAcceleratorSchema = t.Object(
  {
    acceleratorCount: t.Optional(
      t.String({
        description: 'The number of the guest accelerator cards exposed to each instance.',
      }),
    ),
    acceleratorType: t.Optional(
      t.String({
        description: 'The type of the guest accelerator cards. For example: "nvidia-tesla-t4".',
      }),
    ),
  },
  { description: 'Specification of a set of guest accelerators attached to a machine.' },
)

export const VmResourceBasedCudSchema = t.Object(
  {
    guestAccelerator: t.Optional(GuestAcceleratorSchema),
    machineSeries: t.Optional(
      t.String({
        description:
          'The machine series for CUD. For example: "n1" for general purpose N1 machine type commitments. "n2" for general purpose N2 machine type commitments. "e2" for general purpose E2 machine type commitments. "n2d" for general purpose N2D machine type commitments. "t2d" for general purpose T2D machine type commitments. "c2"/"c2d" for compute-optimized commitments. "m1"/"m2" for the memory-optimized commitments. "a2\' for the accelerator-optimized commitments.',
      }),
    ),
    memorySizeGb: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Memory size of the VM in GB (2^30 bytes). Must be an increment of 0.25 (256 MB).',
      }),
    ),
    plan: t.Optional(
      t.UnionEnum(['COMMITMENT_PLAN_UNSPECIFIED', 'TWELVE_MONTH', 'THIRTY_SIX_MONTH'], {
        description: 'Commitment usage plan.',
        default: undefined,
      }),
    ),
    region: t.Optional(
      t.String({ description: 'The region where the VM runs. For example: "us-central1"' }),
    ),
    virtualCpuCount: t.Optional(
      t.String({
        description:
          'The number of vCPUs. The number of vCPUs must be an integer of 0 or more and can be even or odd.',
      }),
    ),
  },
  { description: 'Specifies a resource-based committed use discount (CUD).' },
)

export const CommitmentSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Required. A name for this commitment. All commitments in a CostScenario must have unique names. Each name may be at most 128 characters long.',
      }),
    ),
    vmResourceBasedCud: t.Optional(VmResourceBasedCudSchema),
  },
  {
    description:
      'Commitments give you the ability to pay a recurring fee in exchange for a benefit, such as a discount for your use. For example, this object might contain details of a [spend-based committed use discount (CUD)](https://cloud.google.com/docs/cuds#spend_based_commitments). Within a CostScenario, adding a commitment includes the cost of the commitment and any discounts.',
  },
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

export const CreditEstimateSchema = t.Object(
  {
    creditAmount: t.Optional(MoneySchema),
    creditDescription: t.Optional(t.String({ description: 'The credit description.' })),
    creditType: t.Optional(t.String({ description: 'The credit type.' })),
  },
  { description: 'An estimated credit applied to the costs on a SKU.' },
)

export const CostEstimateSchema = t.Object(
  {
    creditEstimates: t.Optional(
      t.Array(CreditEstimateSchema, { description: 'The estimated credits applied.' }),
    ),
    netCostEstimate: t.Optional(MoneySchema),
    preCreditCostEstimate: t.Optional(MoneySchema),
  },
  { description: 'An estimated cost.' },
)

export const SkuCostEstimateSchema = t.Object(
  {
    costEstimate: t.Optional(CostEstimateSchema),
    sku: t.Optional(
      t.String({
        description:
          'The resource name for the SKU. Example: "services/DA34-426B-A397/skus/AA95-CD31-42FE" More information about the SKU can be found in the `skus` field of the `CostEstimationResult`.',
      }),
    ),
    usageAmount: t.Optional(
      t.Number({ format: 'double', description: 'The amount of usage on this SKU.' }),
    ),
    usageUnit: t.Optional(t.String({ description: 'The unit for the usage on this SKU.' })),
  },
  { description: 'Estimated cost for usage on a SKU.' },
)

export const CommitmentCostEstimateSchema = t.Object(
  {
    commitmentTotalCostEstimate: t.Optional(CostEstimateSchema),
    name: t.Optional(
      t.String({ description: 'The name of the commitment, as specified in the `CostScenario`.' }),
    ),
    skuCostEstimates: t.Optional(
      t.Array(SkuCostEstimateSchema, {
        description: 'Estimated costs for each SKU in the commitment.',
      }),
    ),
  },
  { description: 'Estimated cost for a commitment.' },
)

export const CustomMachineTypeSchema = t.Object(
  {
    machineSeries: t.Optional(
      t.String({
        description:
          'Required. The machine series. Only certain [machine series](https://cloud.google.com/compute/docs/general-purpose-machines#custom_machine_types) support custom configurations. For example: "n1".',
      }),
    ),
    memorySizeGb: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Required. Memory size of the VM in GB (2^30 bytes). Must be an increment of 0.25 (256 MB). Each [machine series](https://cloud.google.com/compute/docs/machine-types#machine_type_comparison) has limitations on allowed values for the ratio of memory-to-vCPU count.',
      }),
    ),
    virtualCpuCount: t.Optional(
      t.String({
        description:
          'Required. The number of vCPUs. The allowed values depend on the [machine series](https://cloud.google.com/compute/docs/machine-types#machine_type_comparison).',
      }),
    ),
  },
  { description: 'Specification of a custom machine type.' },
)

export const PredefinedMachineTypeSchema = t.Object(
  {
    machineType: t.Optional(
      t.String({
        description:
          'The [machine type](https://cloud.google.com/compute/docs/machine-types). For example: "n1-standard1".',
      }),
    ),
  },
  { description: 'Specification of a predefined machine type.' },
)

export const MachineTypeSchema = t.Object(
  {
    customMachineType: t.Optional(CustomMachineTypeSchema),
    predefinedMachineType: t.Optional(PredefinedMachineTypeSchema),
  },
  { description: 'Specification of machine series, memory, and number of vCPUs.' },
)

export const PersistentDiskSchema = t.Object(
  {
    diskSize: t.Optional(UsageSchema),
    diskType: t.Optional(
      t.String({
        description:
          'The [disk type](https://cloud.google.com/compute/docs/disks#disk-types). For example: "pd-standard".',
      }),
    ),
    provisionedIops: t.Optional(UsageSchema),
    scope: t.Optional(
      t.UnionEnum(['SCOPE_UNSPECIFIED', 'SCOPE_ZONAL', 'SCOPE_REGIONAL'], {
        description:
          'The geographic scope of the disk. Defaults to `SCOPE_ZONAL` if not specified.',
        default: undefined,
      }),
    ),
  },
  { description: 'Specification of a persistent disk attached to a VM.' },
)

export const ComputeVmWorkloadSchema = t.Object(
  {
    enableConfidentialCompute: t.Optional(
      t.Boolean({ description: 'Defines whether each instance has confidential compute enabled.' }),
    ),
    guestAccelerator: t.Optional(GuestAcceleratorSchema),
    instancesRunning: t.Optional(UsageSchema),
    licenses: t.Optional(
      t.Array(t.String(), { description: 'Premium image licenses used by each instance.' }),
    ),
    machineType: t.Optional(MachineTypeSchema),
    persistentDisks: t.Optional(
      t.Array(PersistentDiskSchema, {
        description: 'Persistent disks attached to each instance. Must include a boot disk.',
      }),
    ),
    preemptible: t.Optional(
      t.Boolean({ description: 'Defines whether each instance is preemptible.' }),
    ),
    region: t.Optional(
      t.String({
        description:
          'The [region](https://cloud.google.com/compute/docs/regions-zones) where the VMs run. For example: "us-central1".',
      }),
    ),
  },
  { description: 'Specificies usage of a set of identical compute VM instances.' },
)

export const WorkloadCostEstimateSchema = t.Object(
  {
    name: t.Optional(
      t.String({ description: 'The name of the workload, as specified in the `CostScenario`.' }),
    ),
    skuCostEstimates: t.Optional(
      t.Array(SkuCostEstimateSchema, {
        description: 'Estimated costs for each SKU in the workload.',
      }),
    ),
    workloadTotalCostEstimate: t.Optional(CostEstimateSchema),
  },
  { description: 'Estimated cost for a workload.' },
)

export const SegmentCostEstimateSchema = t.Object(
  {
    commitmentCostEstimates: t.Optional(
      t.Array(CommitmentCostEstimateSchema, {
        description: 'Estimated costs for each commitment.',
      }),
    ),
    segmentStartTime: t.Optional(EstimationTimePointSchema),
    segmentTotalCostEstimate: t.Optional(CostEstimateSchema),
    workloadCostEstimates: t.Optional(
      t.Array(WorkloadCostEstimateSchema, { description: 'Estimated costs for each workload.' }),
    ),
  },
  { description: 'Workload cost estimates for a single time segment.' },
)

export const RateTierSchema = t.Object(
  {
    price: t.Optional(MoneySchema),
    startAmount: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The magnitude of usage in which the tier interval begins. Example: "From 100 GiBi the price is $1 per byte" implies `start_amount` = 100',
      }),
    ),
  },
  { description: 'Pricing details for a service tier.' },
)

export const RateSchema = t.Object(
  {
    tiers: t.Optional(t.Array(RateTierSchema, { description: 'The service tiers.' })),
    unit: t.Optional(
      t.String({
        description:
          "The SKU's pricing unit. For example, if the tier price is $1 per 1000000 Bytes, then this field will show 'By'. The `start_amount` field in each tier will be in this unit.",
      }),
    ),
    unitCount: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The SKU's count for the pricing unit. For example, if the tier price is $1 per 1000000 Bytes, then this column will show 1000000.",
      }),
    ),
  },
  { description: 'A SKU price consisting of tiered rates.' },
)

export const PriceSchema = t.Object(
  {
    effectiveTime: t.Optional(EstimationTimePointSchema),
    priceType: t.Optional(t.String({ description: 'The type of price. Possible values: "RATE"' })),
    rate: t.Optional(RateSchema),
  },
  { description: 'The price of a SKU at a point int time.' },
)

export const SkuSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description: 'The display name for the SKU. Example: A2 Instance Core running in Americas',
      }),
    ),
    prices: t.Optional(
      t.Array(PriceSchema, {
        description:
          'A timeline of prices for a SKU in chronological order. Note: The API currently only supports using a constant price for the entire estimation time frame so this list will contain a single value.',
      }),
    ),
    sku: t.Optional(
      t.String({
        description:
          'The resource name for the SKU. Example: "services/DA34-426B-A397/skus/AA95-CD31-42FE"',
      }),
    ),
  },
  { description: 'Information about SKUs appearing in the cost estimate.' },
)

export const CostEstimationResultSchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({ description: 'Required. The ISO 4217 currency code for the cost estimate.' }),
    ),
    segmentCostEstimates: t.Optional(
      t.Array(SegmentCostEstimateSchema, {
        description: 'Required. Estimated costs for each idealized month of a `CostScenario`.',
      }),
    ),
    skus: t.Optional(
      t.Array(SkuSchema, { description: 'Required. Information about SKUs used in the estimate.' }),
    ),
  },
  { description: 'The result of a estimating the costs of a `CostScenario`.' },
)

export const ScenarioConfigSchema = t.Object(
  {
    estimateDuration: t.Optional(
      t.String({
        description:
          'Time frame for the estimate. Workloads must specify usage for this duration. Duration must be at least 1 hour (3,600 seconds) and at most 10 years (315,360,000 seconds). The calculations for years and months are based on a 730-hour (2,628,000-second) month. For durations longer than one month (2,628,000 seconds), the duration is rounded up to the next month, so the estimate shows you the costs for full months. For example, a duration of 3,232,800 seconds (roughly 5 weeks) is rounded up to 2 months.',
      }),
    ),
  },
  { description: 'Configuration for a CostScenario. Specifies how costs are calculated.' },
)

export const PremiumTierEgressWorkloadSchema = t.Object(
  {
    destinationContinent: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Where the data is sent to.', default: undefined },
      ),
    ),
    egressRate: t.Optional(UsageSchema),
    sourceRegion: t.Optional(
      t.String({
        description:
          'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data comes from.',
      }),
    ),
  },
  { description: 'Specify Premium Tier Internet egress networking.' },
)

export const StandardTierEgressWorkloadSchema = t.Object(
  {
    egressRate: t.Optional(UsageSchema),
    sourceRegion: t.Optional(
      t.String({
        description:
          'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data comes from.',
      }),
    ),
  },
  { description: 'Specify Standard Tier Internet egress networking.' },
)

export const InterRegionEgressSchema = t.Object(
  {
    destinationRegion: t.Optional(
      t.String({
        description:
          'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data goes to.',
      }),
    ),
    egressRate: t.Optional(UsageSchema),
    sourceRegion: t.Optional(
      t.String({
        description:
          'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data comes from.',
      }),
    ),
  },
  { description: 'Egress traffic between two regions.' },
)

export const IntraRegionEgressSchema = t.Object(
  { egressRate: t.Optional(UsageSchema) },
  {
    description:
      "Egress traffic within the same region. When source region and destination region are in the same zone, using the internal IP addresses, there isn't any egress charge.",
  },
)

export const VmToVmEgressWorkloadSchema = t.Object(
  {
    interRegionEgress: t.Optional(InterRegionEgressSchema),
    intraRegionEgress: t.Optional(IntraRegionEgressSchema),
  },
  { description: 'Specify VM to VM egress.' },
)

export const WorkloadSchema = t.Object(
  {
    cloudCdnEgressWorkload: t.Optional(CloudCdnEgressWorkloadSchema),
    cloudCdnWorkload: t.Optional(CloudCdnWorkloadSchema),
    cloudInterconnectEgressWorkload: t.Optional(CloudInterconnectEgressWorkloadSchema),
    cloudInterconnectWorkload: t.Optional(CloudInterconnectWorkloadSchema),
    cloudStorageEgressWorkload: t.Optional(CloudStorageEgressWorkloadSchema),
    cloudStorageWorkload: t.Optional(CloudStorageWorkloadSchema),
    computeVmWorkload: t.Optional(ComputeVmWorkloadSchema),
    name: t.Optional(
      t.String({
        description:
          'Required. A name for this workload. All workloads in a `CostScenario` must have a unique `name`. Each `name` may be at most 128 characters long.',
      }),
    ),
    premiumTierEgressWorkload: t.Optional(PremiumTierEgressWorkloadSchema),
    standardTierEgressWorkload: t.Optional(StandardTierEgressWorkloadSchema),
    vmToVmEgressWorkload: t.Optional(VmToVmEgressWorkloadSchema),
  },
  {
    description:
      'Specifies usage on a single Google Cloud product over a time frame. Each Google Cloud product has its own message, containing specific product configuration parameters of the product usage amounts along each dimension in which the product is billed.',
  },
)

export const CostScenarioSchema = t.Object(
  {
    commitments: t.Optional(
      t.Array(CommitmentSchema, {
        description:
          'New commitments to estimate the costs for. The cost of the commitments will be included in the estimate result and discounts the commitment entitles will be included in the workload cost estimates. A maximum of 100 workloads can be provided.',
      }),
    ),
    scenarioConfig: t.Optional(ScenarioConfigSchema),
    workloads: t.Optional(
      t.Array(WorkloadSchema, {
        description:
          'The Google Cloud usage whose costs are estimated. A maximum of 100 workloads can be provided.',
      }),
    ),
  },
  {
    description:
      'Encapsulates all the information needed to perform a cost estimate. It includes a specification of the Google Cloud usage whose costs are estimated, and configuration options.',
  },
)

export const EstimateCostScenarioForBillingAccountRequestSchema = t.Object(
  { costScenario: t.Optional(CostScenarioSchema) },
  { description: 'Request for EstimateCostScenarioForBillingAccount.' },
)

export const EstimateCostScenarioForBillingAccountResponseSchema = t.Object(
  { costEstimationResult: t.Optional(CostEstimationResultSchema) },
  { description: 'Response for EstimateCostScenarioForBillingAccount' },
)

export const EstimateCostScenarioWithListPriceRequestSchema = t.Object(
  { costScenario: t.Optional(CostScenarioSchema) },
  { description: 'Request for EstimateCostScenarioWithListPrice.' },
)

export const EstimateCostScenarioWithListPriceResponseSchema = t.Object(
  { costEstimationResult: t.Optional(CostEstimationResultSchema) },
  { description: 'Response for EstimateCostScenarioWithListPrice' },
)
