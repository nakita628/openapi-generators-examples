import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const CacheFillRegionsSchema = Type.Object(
  {
    destinationRegion: Type.Optional(
      Type.Union(
        [
          Type.Literal('CACHE_FILL_DESTINATION_REGION_UNSPECIFIED'),
          Type.Literal('CACHE_FILL_DESTINATION_REGION_ASIA_PACIFIC'),
          Type.Literal('CACHE_FILL_DESTINATION_REGION_EUROPE'),
          Type.Literal('CACHE_FILL_DESTINATION_REGION_NORTH_AMERICA'),
          Type.Literal('CACHE_FILL_DESTINATION_REGION_OCEANIA'),
          Type.Literal('CACHE_FILL_DESTINATION_REGION_SOUTH_AMERICA'),
          Type.Literal('CACHE_FILL_DESTINATION_REGION_CHINA'),
          Type.Literal('CACHE_FILL_DESTINATION_REGION_OTHERS'),
        ],
        { description: 'The destination region for cache fill.' },
      ),
    ),
    sourceRegion: Type.Optional(
      Type.Union(
        [
          Type.Literal('CACHE_FILL_SOURCE_REGION_UNSPECIFIED'),
          Type.Literal('CACHE_FILL_REGION_ASIA_PACIFIC'),
          Type.Literal('CACHE_FILL_SOURCE_REGION_EUROPE'),
          Type.Literal('CACHE_FILL_SOURCE_REGION_NORTH_AMERICA'),
          Type.Literal('CACHE_FILL_SOURCE_REGION_OCEANIA'),
          Type.Literal('CACHE_FILL_SOURCE_REGION_SOUTH_AMERICA'),
        ],
        { description: 'The source region for cache fill.' },
      ),
    ),
  },
  { ref: 'CacheFillRegions', description: 'Specifies the regions for Cache Fill.' },
)

export type CacheFillRegions = Static<typeof CacheFillRegionsSchema>

export const EstimationTimePointSchema = Type.Object(
  {
    estimationTimeFrameOffset: Type.Optional(
      Type.String({
        description:
          'The point in time, relative to the start of the time frame covered by the cost estimate.',
      }),
    ),
  },
  { ref: 'EstimationTimePoint', description: 'Represents a point in time.' },
)

export type EstimationTimePoint = Static<typeof EstimationTimePointSchema>

export const UsageRateTimelineEntrySchema = Type.Object(
  {
    effectiveTime: Type.Optional(EstimationTimePointSchema),
    usageRate: Type.Optional(Type.Number({ description: 'The usage rate.' })),
  },
  {
    ref: 'UsageRateTimelineEntry',
    description:
      'A usage rate timeline entry. Each entry specifies a constant usage rate during a time interval.',
  },
)

export type UsageRateTimelineEntry = Static<typeof UsageRateTimelineEntrySchema>

export const UsageRateTimelineSchema = Type.Object(
  {
    unit: Type.Optional(
      Type.String({
        description:
          'The unit for the usage rate in each timeline entry. If you provide an incorrect unit for an instance, the correct unit is provided in the error message. The supported units are a subset of [The Unified Code for Units of Measure](https://ucum.org/ucum.html) standard: * **Time units (TIME-UNIT)** * `s` second * `min` minute * `h` hour * `d` day * `wk` week * `mo` month * `yr` year * `ms` millisecond * `us` microsecond * `ns` nanosecond * **Basic storage units (BASIC-STORAGE-UNIT)** * `bit` bit * `By` byte * **Count units (COUNT-UNIT)** * `count` count * **Prefixes (PREFIX)** * `k` kilo (10^3) * `M` mega (10^6) * `G` giga (10^9) * `T` tera (10^12) * `P` peta (10^15) * `Ki` kibi (2^10) * `Mi` mebi (2^20) * `Gi` gibi (2^30) * `Ti` tebi (2^40) * `Pi` pebi (2^50) **Grammar** The grammar also includes these connectors: * `/` division or ratio (as an infix operator). For example: `kBy/{email}` or `MiBy/10ms`. * `.` multiplication or composition (as an infix operator). For example: `GBy.d` or `k{watt}.h`. The grammar for a unit is as follows: ``` Expression = Component { "." Component } { "/" Component } ; Component = ( [ PREFIX ] UNIT | "%" ) [ Annotation ] | Annotation | "1" ; UNIT = TIME-UNIT | STORAGE-UNIT | DATA-UNIT | COUNT-UNIT Annotation = "{" NAME "}" ; ``` Examples: * Request per second: `1/s` or `{requests}/s` * GibiBytes: `GiBy` * GibiBytes * seconds: `GiBy.s`',
      }),
    ),
    usageRateTimelineEntries: Type.Optional(
      Type.Array(UsageRateTimelineEntrySchema, {
        description:
          'The timeline entries. Each entry has a start time and usage rate. The start time specifies the effective time of the usage rate. The entries must be sorted by start time in an increasing order.',
      }),
    ),
  },
  {
    ref: 'UsageRateTimeline',
    description:
      'A timeline of usage rates. Consists of a series of entries, each of which specifies a constant rate of usage during a time interval. Each entry contains an effective time. The usage rate is in effect from that time until the effective time of the subsequent entry, or, for the last entry, for the remaining portion of estimation time frame. Effective times are specified as an offset into the estimation time frame. Usage is considered to be zero until the `effective_time` of the first entry. All subsequent entries must have an effective time greater than the previous entry and less than the estimate time frame. The effective time on all entries must be an integer number of hours.',
  },
)

export type UsageRateTimeline = Static<typeof UsageRateTimelineSchema>

export const UsageSchema = Type.Object(
  { usageRateTimeline: Type.Optional(UsageRateTimelineSchema) },
  { ref: 'Usage', description: 'An amount of usage over a time frame.' },
)

export type Usage = Static<typeof UsageSchema>

export const CloudCdnEgressWorkloadSchema = Type.Object(
  {
    cacheEgressDestination: Type.Optional(
      Type.Union(
        [
          Type.Literal('CACHE_EGRESS_DESTINATION_UNSPECIFIED'),
          Type.Literal('CACHE_EGRESS_DESTINATION_ASIA_PACIFIC'),
          Type.Literal('CACHE_EGRESS_DESTINATION_CHINA'),
          Type.Literal('CACHE_EGRESS_DESTINATION_EUROPE'),
          Type.Literal('CACHE_EGRESS_DESTINATION_NORTH_AMERICA'),
          Type.Literal('CACHE_EGRESS_DESTINATION_OCEANIA'),
          Type.Literal('CACHE_EGRESS_DESTINATION_LATIN_AMERICA'),
          Type.Literal('CACHE_EGRESS_DESTINATION_OTHER_DESTINATIONS'),
        ],
        { description: 'The destination for the cache egress charges.' },
      ),
    ),
    cacheEgressRate: Type.Optional(UsageSchema),
  },
  { ref: 'CloudCdnEgressWorkload', description: 'Specifies usage for Cloud CDN egress.' },
)

export type CloudCdnEgressWorkload = Static<typeof CloudCdnEgressWorkloadSchema>

export const CloudCdnWorkloadSchema = Type.Object(
  {
    cacheFillOriginService: Type.Optional(
      Type.Union(
        [
          Type.Literal('CACHE_FILL_ORIGIN_SERVICE_UNSPECIFIED'),
          Type.Literal('CACHE_FILL_ORIGIN_SERVICE_GOOGLE_CLOUD_STORAGE_BUCKET'),
          Type.Literal('CACHE_FILL_ORIGIN_SERVICE_BACKEND_SERVICE'),
        ],
        { description: 'The source service for the cache fill.' },
      ),
    ),
    cacheFillRate: Type.Optional(UsageSchema),
    cacheFillRegions: Type.Optional(CacheFillRegionsSchema),
    cacheLookUpRate: Type.Optional(UsageSchema),
  },
  { ref: 'CloudCdnWorkload', description: 'Specifies usage for Cloud CDN resources.' },
)

export type CloudCdnWorkload = Static<typeof CloudCdnWorkloadSchema>

export const CloudInterconnectEgressWorkloadSchema = Type.Object(
  {
    egressRate: Type.Optional(UsageSchema),
    interconnectConnectionLocation: Type.Optional(
      Type.Union(
        [
          Type.Literal('INTERCONNECT_CONNECTION_LOCATION_UNSPECIFIED'),
          Type.Literal('INTERCONNECT_CONNECTION_LOCATION_ASIA'),
          Type.Literal('INTERCONNECT_CONNECTION_LOCATION_EUROPE'),
          Type.Literal('INTERCONNECT_CONNECTION_LOCATION_NORTH_AMERICA'),
          Type.Literal('INTERCONNECT_CONNECTION_LOCATION_SOUTH_AMERICA'),
          Type.Literal('INTERCONNECT_CONNECTION_LOCATION_AUSTRALIA'),
        ],
        {
          description:
            'Locations in the [Interconnect connection location table](https://cloud.google.com/vpc/network-pricing#interconnect-pricing). This is the interconnect egress charges.',
        },
      ),
    ),
  },
  {
    ref: 'CloudInterconnectEgressWorkload',
    description:
      'The interconnect egress only includes the Interconnect Egress. Please use the standard egress traffic interface to specify your standard egress usage.',
  },
)

export type CloudInterconnectEgressWorkload = Static<typeof CloudInterconnectEgressWorkloadSchema>

export const VlanAttachmentSchema = Type.Object(
  {
    bandwidth: Type.Optional(
      Type.Union(
        [
          Type.Literal('BANDWIDTH_UNSPECIFIED'),
          Type.Literal('BANDWIDTH_BPS_50M'),
          Type.Literal('BANDWIDTH_BPS_100M'),
          Type.Literal('BANDWIDTH_BPS_200M'),
          Type.Literal('BANDWIDTH_BPS_300M'),
          Type.Literal('BANDWIDTH_BPS_400M'),
          Type.Literal('BANDWIDTH_BPS_500M'),
          Type.Literal('BANDWIDTH_BPS_1G'),
          Type.Literal('BANDWIDTH_BPS_2G'),
          Type.Literal('BANDWIDTH_BPS_5G'),
          Type.Literal('BANDWIDTH_BPS_10G'),
          Type.Literal('BANDWIDTH_BPS_20G'),
          Type.Literal('BANDWIDTH_BPS_50G'),
        ],
        {
          description:
            'Capacities in the [pricing table](https://cloud.google.com/vpc/network-pricing#interconnect-pricing) Examples of capacity are: 50/100/200/300/400/500-Mbps, 1/2/5/10/20/50-Gbps.',
        },
      ),
    ),
    vlanCount: Type.Optional(UsageSchema),
  },
  { ref: 'VlanAttachment', description: 'VLAN attachment for cloud interconnect.' },
)

export type VlanAttachment = Static<typeof VlanAttachmentSchema>

export const CloudInterconnectWorkloadSchema = Type.Object(
  {
    interconnectAttachments: Type.Optional(
      Type.Array(VlanAttachmentSchema, { description: 'VLAN attachment used for interconnect.' }),
    ),
    interconnectType: Type.Optional(
      Type.Union(
        [
          Type.Literal('INTERCONNECT_TYPE_UNSPECIFIED'),
          Type.Literal('INTERCONNECT_TYPE_DEDICATED'),
          Type.Literal('INTERCONNECT_TYPE_PARTNER'),
        ],
        { description: 'Vlan attachment type.' },
      ),
    ),
    linkType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LINK_TYPE_UNSPECIFIED'),
          Type.Literal('LINK_TYPE_ETHERNET_10G_LR'),
          Type.Literal('LINK_TYPE_ETHERNET_100G_LR'),
        ],
        { description: 'Interconnect circuit link type.' },
      ),
    ),
    provisionedLinkCount: Type.Optional(UsageSchema),
  },
  {
    ref: 'CloudInterconnectWorkload',
    description: 'Specifies usage for Cloud Interconnect resources.',
  },
)

export type CloudInterconnectWorkload = Static<typeof CloudInterconnectWorkloadSchema>

export const CloudStorageEgressWorkloadSchema = Type.Object(
  {
    destinationContinent: Type.Optional(
      Type.Union(
        [
          Type.Literal('DESTINATION_CONTINENT_UNSPECIFIED'),
          Type.Literal('DESTINATION_CONTINENT_ASIA_PACIFIC'),
          Type.Literal('DESTINATION_CONTINENT_AUTRALIA'),
          Type.Literal('DESTINATION_CONTINENT_EUROPE'),
          Type.Literal('DESTINATION_CONTINENT_NORTH_AMERICA'),
          Type.Literal('DESTINATION_CONTINENT_SOUTH_AMERICA'),
        ],
        { description: 'Where the data is sent to.' },
      ),
    ),
    egressRate: Type.Optional(UsageSchema),
    sourceContinent: Type.Optional(
      Type.Union(
        [
          Type.Literal('SOURCE_CONTINENT_UNSPECIFIED'),
          Type.Literal('SOURCE_CONTINENT_ASIA_PACIFIC'),
          Type.Literal('SOURCE_CONTINENT_AUSTRALIA'),
          Type.Literal('SOURCE_CONTINENT_EUROPE'),
          Type.Literal('SOURCE_CONTINENT_NORTH_AMERICA'),
          Type.Literal('SOURCE_CONTINENT_SOUTH_AMERICA'),
        ],
        { description: 'Where the data comes from.' },
      ),
    ),
  },
  {
    ref: 'CloudStorageEgressWorkload',
    description:
      'Specification of a network type. Network egress within Google Cloud applies when you move or copy data from one Cloud Storage bucket to another or when another Google Cloud service accesses data in your Cloud Storage bucket.This includes the network egress within Google Cloud and the general network usage.',
  },
)

export type CloudStorageEgressWorkload = Static<typeof CloudStorageEgressWorkloadSchema>

export const DualRegionalSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The [location name](https://cloud.google.com/storage/docs/locations#available-locations) where the data is stored. For example: "asia1" for dual region.',
      }),
    ),
  },
  { ref: 'DualRegional', description: 'Area contains dual locations.' },
)

export type DualRegional = Static<typeof DualRegionalSchema>

export const MultiRegionalSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The [location name](https://cloud.google.com/storage/docs/locations#available-locations) where the data is stored. For example: "us" for multi-region.',
      }),
    ),
  },
  { ref: 'MultiRegional', description: 'Area contains multiple locations.' },
)

export type MultiRegional = Static<typeof MultiRegionalSchema>

export const RegionalSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The [location name](https://cloud.google.com/storage/docs/locations#available-locations). For example: "us-central1" for region.',
      }),
    ),
  },
  { ref: 'Regional', description: 'Area contains only one location.' },
)

export type Regional = Static<typeof RegionalSchema>

export const CloudStorageWorkloadSchema = Type.Object(
  {
    dataRetrieval: Type.Optional(UsageSchema),
    dataStored: Type.Optional(UsageSchema),
    dualRegion: Type.Optional(DualRegionalSchema),
    multiRegion: Type.Optional(MultiRegionalSchema),
    operationA: Type.Optional(UsageSchema),
    operationB: Type.Optional(UsageSchema),
    region: Type.Optional(RegionalSchema),
    storageClass: Type.Optional(
      Type.String({
        description:
          'The [storage class](https://cloud.google.com/storage/docs/storage-classes#classes) of the data and operation. For example: "standard" and "nearline".',
      }),
    ),
  },
  { ref: 'CloudStorageWorkload', description: 'Specifies usage of Cloud Storage resources.' },
)

export type CloudStorageWorkload = Static<typeof CloudStorageWorkloadSchema>

export const GuestAcceleratorSchema = Type.Object(
  {
    acceleratorCount: Type.Optional(
      Type.String({
        description: 'The number of the guest accelerator cards exposed to each instance.',
      }),
    ),
    acceleratorType: Type.Optional(
      Type.String({
        description: 'The type of the guest accelerator cards. For example: "nvidia-tesla-t4".',
      }),
    ),
  },
  {
    ref: 'GuestAccelerator',
    description: 'Specification of a set of guest accelerators attached to a machine.',
  },
)

export type GuestAccelerator = Static<typeof GuestAcceleratorSchema>

export const VmResourceBasedCudSchema = Type.Object(
  {
    guestAccelerator: Type.Optional(GuestAcceleratorSchema),
    machineSeries: Type.Optional(
      Type.String({
        description:
          'The machine series for CUD. For example: "n1" for general purpose N1 machine type commitments. "n2" for general purpose N2 machine type commitments. "e2" for general purpose E2 machine type commitments. "n2d" for general purpose N2D machine type commitments. "t2d" for general purpose T2D machine type commitments. "c2"/"c2d" for compute-optimized commitments. "m1"/"m2" for the memory-optimized commitments. "a2\' for the accelerator-optimized commitments.',
      }),
    ),
    memorySizeGb: Type.Optional(
      Type.Number({
        description:
          'Memory size of the VM in GB (2^30 bytes). Must be an increment of 0.25 (256 MB).',
      }),
    ),
    plan: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMMITMENT_PLAN_UNSPECIFIED'),
          Type.Literal('TWELVE_MONTH'),
          Type.Literal('THIRTY_SIX_MONTH'),
        ],
        { description: 'Commitment usage plan.' },
      ),
    ),
    region: Type.Optional(
      Type.String({ description: 'The region where the VM runs. For example: "us-central1"' }),
    ),
    virtualCpuCount: Type.Optional(
      Type.String({
        description:
          'The number of vCPUs. The number of vCPUs must be an integer of 0 or more and can be even or odd.',
      }),
    ),
  },
  {
    ref: 'VmResourceBasedCud',
    description: 'Specifies a resource-based committed use discount (CUD).',
  },
)

export type VmResourceBasedCud = Static<typeof VmResourceBasedCudSchema>

export const CommitmentSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Required. A name for this commitment. All commitments in a CostScenario must have unique names. Each name may be at most 128 characters long.',
      }),
    ),
    vmResourceBasedCud: Type.Optional(VmResourceBasedCudSchema),
  },
  {
    ref: 'Commitment',
    description:
      'Commitments give you the ability to pay a recurring fee in exchange for a benefit, such as a discount for your use. For example, this object might contain details of a [spend-based committed use discount (CUD)](https://cloud.google.com/docs/cuds#spend_based_commitments). Within a CostScenario, adding a commitment includes the cost of the commitment and any discounts.',
  },
)

export type Commitment = Static<typeof CommitmentSchema>

export const MoneySchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({ description: 'The three-letter currency code defined in ISO 4217.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      }),
    ),
    units: Type.Optional(
      Type.String({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      }),
    ),
  },
  { ref: 'Money', description: 'Represents an amount of money with its currency type.' },
)

export type Money = Static<typeof MoneySchema>

export const CreditEstimateSchema = Type.Object(
  {
    creditAmount: Type.Optional(MoneySchema),
    creditDescription: Type.Optional(Type.String({ description: 'The credit description.' })),
    creditType: Type.Optional(Type.String({ description: 'The credit type.' })),
  },
  { ref: 'CreditEstimate', description: 'An estimated credit applied to the costs on a SKU.' },
)

export type CreditEstimate = Static<typeof CreditEstimateSchema>

export const CostEstimateSchema = Type.Object(
  {
    creditEstimates: Type.Optional(
      Type.Array(CreditEstimateSchema, { description: 'The estimated credits applied.' }),
    ),
    netCostEstimate: Type.Optional(MoneySchema),
    preCreditCostEstimate: Type.Optional(MoneySchema),
  },
  { ref: 'CostEstimate', description: 'An estimated cost.' },
)

export type CostEstimate = Static<typeof CostEstimateSchema>

export const SkuCostEstimateSchema = Type.Object(
  {
    costEstimate: Type.Optional(CostEstimateSchema),
    sku: Type.Optional(
      Type.String({
        description:
          'The resource name for the SKU. Example: "services/DA34-426B-A397/skus/AA95-CD31-42FE" More information about the SKU can be found in the `skus` field of the `CostEstimationResult`.',
      }),
    ),
    usageAmount: Type.Optional(Type.Number({ description: 'The amount of usage on this SKU.' })),
    usageUnit: Type.Optional(Type.String({ description: 'The unit for the usage on this SKU.' })),
  },
  { ref: 'SkuCostEstimate', description: 'Estimated cost for usage on a SKU.' },
)

export type SkuCostEstimate = Static<typeof SkuCostEstimateSchema>

export const CommitmentCostEstimateSchema = Type.Object(
  {
    commitmentTotalCostEstimate: Type.Optional(CostEstimateSchema),
    name: Type.Optional(
      Type.String({
        description: 'The name of the commitment, as specified in the `CostScenario`.',
      }),
    ),
    skuCostEstimates: Type.Optional(
      Type.Array(SkuCostEstimateSchema, {
        description: 'Estimated costs for each SKU in the commitment.',
      }),
    ),
  },
  { ref: 'CommitmentCostEstimate', description: 'Estimated cost for a commitment.' },
)

export type CommitmentCostEstimate = Static<typeof CommitmentCostEstimateSchema>

export const CustomMachineTypeSchema = Type.Object(
  {
    machineSeries: Type.Optional(
      Type.String({
        description:
          'Required. The machine series. Only certain [machine series](https://cloud.google.com/compute/docs/general-purpose-machines#custom_machine_types) support custom configurations. For example: "n1".',
      }),
    ),
    memorySizeGb: Type.Optional(
      Type.Number({
        description:
          'Required. Memory size of the VM in GB (2^30 bytes). Must be an increment of 0.25 (256 MB). Each [machine series](https://cloud.google.com/compute/docs/machine-types#machine_type_comparison) has limitations on allowed values for the ratio of memory-to-vCPU count.',
      }),
    ),
    virtualCpuCount: Type.Optional(
      Type.String({
        description:
          'Required. The number of vCPUs. The allowed values depend on the [machine series](https://cloud.google.com/compute/docs/machine-types#machine_type_comparison).',
      }),
    ),
  },
  { ref: 'CustomMachineType', description: 'Specification of a custom machine type.' },
)

export type CustomMachineType = Static<typeof CustomMachineTypeSchema>

export const PredefinedMachineTypeSchema = Type.Object(
  {
    machineType: Type.Optional(
      Type.String({
        description:
          'The [machine type](https://cloud.google.com/compute/docs/machine-types). For example: "n1-standard1".',
      }),
    ),
  },
  { ref: 'PredefinedMachineType', description: 'Specification of a predefined machine type.' },
)

export type PredefinedMachineType = Static<typeof PredefinedMachineTypeSchema>

export const MachineTypeSchema = Type.Object(
  {
    customMachineType: Type.Optional(CustomMachineTypeSchema),
    predefinedMachineType: Type.Optional(PredefinedMachineTypeSchema),
  },
  {
    ref: 'MachineType',
    description: 'Specification of machine series, memory, and number of vCPUs.',
  },
)

export type MachineType = Static<typeof MachineTypeSchema>

export const PersistentDiskSchema = Type.Object(
  {
    diskSize: Type.Optional(UsageSchema),
    diskType: Type.Optional(
      Type.String({
        description:
          'The [disk type](https://cloud.google.com/compute/docs/disks#disk-types). For example: "pd-standard".',
      }),
    ),
    provisionedIops: Type.Optional(UsageSchema),
    scope: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCOPE_UNSPECIFIED'),
          Type.Literal('SCOPE_ZONAL'),
          Type.Literal('SCOPE_REGIONAL'),
        ],
        {
          description:
            'The geographic scope of the disk. Defaults to `SCOPE_ZONAL` if not specified.',
        },
      ),
    ),
  },
  { ref: 'PersistentDisk', description: 'Specification of a persistent disk attached to a VM.' },
)

export type PersistentDisk = Static<typeof PersistentDiskSchema>

export const ComputeVmWorkloadSchema = Type.Object(
  {
    enableConfidentialCompute: Type.Optional(
      Type.Boolean({
        description: 'Defines whether each instance has confidential compute enabled.',
      }),
    ),
    guestAccelerator: Type.Optional(GuestAcceleratorSchema),
    instancesRunning: Type.Optional(UsageSchema),
    licenses: Type.Optional(
      Type.Array(Type.String(), { description: 'Premium image licenses used by each instance.' }),
    ),
    machineType: Type.Optional(MachineTypeSchema),
    persistentDisks: Type.Optional(
      Type.Array(PersistentDiskSchema, {
        description: 'Persistent disks attached to each instance. Must include a boot disk.',
      }),
    ),
    preemptible: Type.Optional(
      Type.Boolean({ description: 'Defines whether each instance is preemptible.' }),
    ),
    region: Type.Optional(
      Type.String({
        description:
          'The [region](https://cloud.google.com/compute/docs/regions-zones) where the VMs run. For example: "us-central1".',
      }),
    ),
  },
  {
    ref: 'ComputeVmWorkload',
    description: 'Specificies usage of a set of identical compute VM instances.',
  },
)

export type ComputeVmWorkload = Static<typeof ComputeVmWorkloadSchema>

export const WorkloadCostEstimateSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of the workload, as specified in the `CostScenario`.' }),
    ),
    skuCostEstimates: Type.Optional(
      Type.Array(SkuCostEstimateSchema, {
        description: 'Estimated costs for each SKU in the workload.',
      }),
    ),
    workloadTotalCostEstimate: Type.Optional(CostEstimateSchema),
  },
  { ref: 'WorkloadCostEstimate', description: 'Estimated cost for a workload.' },
)

export type WorkloadCostEstimate = Static<typeof WorkloadCostEstimateSchema>

export const SegmentCostEstimateSchema = Type.Object(
  {
    commitmentCostEstimates: Type.Optional(
      Type.Array(CommitmentCostEstimateSchema, {
        description: 'Estimated costs for each commitment.',
      }),
    ),
    segmentStartTime: Type.Optional(EstimationTimePointSchema),
    segmentTotalCostEstimate: Type.Optional(CostEstimateSchema),
    workloadCostEstimates: Type.Optional(
      Type.Array(WorkloadCostEstimateSchema, { description: 'Estimated costs for each workload.' }),
    ),
  },
  { ref: 'SegmentCostEstimate', description: 'Workload cost estimates for a single time segment.' },
)

export type SegmentCostEstimate = Static<typeof SegmentCostEstimateSchema>

export const RateTierSchema = Type.Object(
  {
    price: Type.Optional(MoneySchema),
    startAmount: Type.Optional(
      Type.Number({
        description:
          'The magnitude of usage in which the tier interval begins. Example: "From 100 GiBi the price is $1 per byte" implies `start_amount` = 100',
      }),
    ),
  },
  { ref: 'RateTier', description: 'Pricing details for a service tier.' },
)

export type RateTier = Static<typeof RateTierSchema>

export const RateSchema = Type.Object(
  {
    tiers: Type.Optional(Type.Array(RateTierSchema, { description: 'The service tiers.' })),
    unit: Type.Optional(
      Type.String({
        description:
          "The SKU's pricing unit. For example, if the tier price is $1 per 1000000 Bytes, then this field will show 'By'. The `start_amount` field in each tier will be in this unit.",
      }),
    ),
    unitCount: Type.Optional(
      Type.Number({
        description:
          "The SKU's count for the pricing unit. For example, if the tier price is $1 per 1000000 Bytes, then this column will show 1000000.",
      }),
    ),
  },
  { ref: 'Rate', description: 'A SKU price consisting of tiered rates.' },
)

export type Rate = Static<typeof RateSchema>

export const PriceSchema = Type.Object(
  {
    effectiveTime: Type.Optional(EstimationTimePointSchema),
    priceType: Type.Optional(
      Type.String({ description: 'The type of price. Possible values: "RATE"' }),
    ),
    rate: Type.Optional(RateSchema),
  },
  { ref: 'Price', description: 'The price of a SKU at a point int time.' },
)

export type Price = Static<typeof PriceSchema>

export const SkuSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'The display name for the SKU. Example: A2 Instance Core running in Americas',
      }),
    ),
    prices: Type.Optional(
      Type.Array(PriceSchema, {
        description:
          'A timeline of prices for a SKU in chronological order. Note: The API currently only supports using a constant price for the entire estimation time frame so this list will contain a single value.',
      }),
    ),
    sku: Type.Optional(
      Type.String({
        description:
          'The resource name for the SKU. Example: "services/DA34-426B-A397/skus/AA95-CD31-42FE"',
      }),
    ),
  },
  { ref: 'Sku', description: 'Information about SKUs appearing in the cost estimate.' },
)

export type Sku = Static<typeof SkuSchema>

export const CostEstimationResultSchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({ description: 'Required. The ISO 4217 currency code for the cost estimate.' }),
    ),
    segmentCostEstimates: Type.Optional(
      Type.Array(SegmentCostEstimateSchema, {
        description: 'Required. Estimated costs for each idealized month of a `CostScenario`.',
      }),
    ),
    skus: Type.Optional(
      Type.Array(SkuSchema, {
        description: 'Required. Information about SKUs used in the estimate.',
      }),
    ),
  },
  {
    ref: 'CostEstimationResult',
    description: 'The result of a estimating the costs of a `CostScenario`.',
  },
)

export type CostEstimationResult = Static<typeof CostEstimationResultSchema>

export const ScenarioConfigSchema = Type.Object(
  {
    estimateDuration: Type.Optional(
      Type.String({
        description:
          'Time frame for the estimate. Workloads must specify usage for this duration. Duration must be at least 1 hour (3,600 seconds) and at most 10 years (315,360,000 seconds). The calculations for years and months are based on a 730-hour (2,628,000-second) month. For durations longer than one month (2,628,000 seconds), the duration is rounded up to the next month, so the estimate shows you the costs for full months. For example, a duration of 3,232,800 seconds (roughly 5 weeks) is rounded up to 2 months.',
      }),
    ),
  },
  {
    ref: 'ScenarioConfig',
    description: 'Configuration for a CostScenario. Specifies how costs are calculated.',
  },
)

export type ScenarioConfig = Static<typeof ScenarioConfigSchema>

export const PremiumTierEgressWorkloadSchema = Type.Object(
  {
    destinationContinent: Type.Optional(
      Type.Union(
        [
          Type.Literal('DESTINATION_CONTINENT_UNSPECIFIED'),
          Type.Literal('DESTINATION_CONTINENT_ASIA_PACIFIC'),
          Type.Literal('DESTINATION_CONTINENT_AFRICA'),
          Type.Literal('DESTINATION_CONTINENT_NORTH_AMERICA'),
          Type.Literal('DESTINATION_CONTINENT_AUTRALIA'),
          Type.Literal('DESTINATION_CONTINENT_CENTRAL_AMERICA'),
          Type.Literal('DESTINATION_CONTINENT_CHINA'),
          Type.Literal('DESTINATION_CONTINENT_EASTERN_EUROPE'),
          Type.Literal('DESTINATION_CONTINENT_WESTERN_EUROPE'),
          Type.Literal('DESTINATION_CONTINENT_EMEA'),
          Type.Literal('DESTINATION_CONTINENT_INDIA'),
          Type.Literal('DESTINATION_CONTINENT_MIDDLE_EAST'),
          Type.Literal('DESTINATION_CONTINENT_SOUTH_AMERICA'),
        ],
        { description: 'Where the data is sent to.' },
      ),
    ),
    egressRate: Type.Optional(UsageSchema),
    sourceRegion: Type.Optional(
      Type.String({
        description:
          'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data comes from.',
      }),
    ),
  },
  {
    ref: 'PremiumTierEgressWorkload',
    description: 'Specify Premium Tier Internet egress networking.',
  },
)

export type PremiumTierEgressWorkload = Static<typeof PremiumTierEgressWorkloadSchema>

export const StandardTierEgressWorkloadSchema = Type.Object(
  {
    egressRate: Type.Optional(UsageSchema),
    sourceRegion: Type.Optional(
      Type.String({
        description:
          'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data comes from.',
      }),
    ),
  },
  {
    ref: 'StandardTierEgressWorkload',
    description: 'Specify Standard Tier Internet egress networking.',
  },
)

export type StandardTierEgressWorkload = Static<typeof StandardTierEgressWorkloadSchema>

export const InterRegionEgressSchema = Type.Object(
  {
    destinationRegion: Type.Optional(
      Type.String({
        description:
          'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data goes to.',
      }),
    ),
    egressRate: Type.Optional(UsageSchema),
    sourceRegion: Type.Optional(
      Type.String({
        description:
          'Which [region](https://cloud.google.com/compute/docs/regions-zones) the egress data comes from.',
      }),
    ),
  },
  { ref: 'InterRegionEgress', description: 'Egress traffic between two regions.' },
)

export type InterRegionEgress = Static<typeof InterRegionEgressSchema>

export const IntraRegionEgressSchema = Type.Object(
  { egressRate: Type.Optional(UsageSchema) },
  {
    ref: 'IntraRegionEgress',
    description:
      "Egress traffic within the same region. When source region and destination region are in the same zone, using the internal IP addresses, there isn't any egress charge.",
  },
)

export type IntraRegionEgress = Static<typeof IntraRegionEgressSchema>

export const VmToVmEgressWorkloadSchema = Type.Object(
  {
    interRegionEgress: Type.Optional(InterRegionEgressSchema),
    intraRegionEgress: Type.Optional(IntraRegionEgressSchema),
  },
  { ref: 'VmToVmEgressWorkload', description: 'Specify VM to VM egress.' },
)

export type VmToVmEgressWorkload = Static<typeof VmToVmEgressWorkloadSchema>

export const WorkloadSchema = Type.Object(
  {
    cloudCdnEgressWorkload: Type.Optional(CloudCdnEgressWorkloadSchema),
    cloudCdnWorkload: Type.Optional(CloudCdnWorkloadSchema),
    cloudInterconnectEgressWorkload: Type.Optional(CloudInterconnectEgressWorkloadSchema),
    cloudInterconnectWorkload: Type.Optional(CloudInterconnectWorkloadSchema),
    cloudStorageEgressWorkload: Type.Optional(CloudStorageEgressWorkloadSchema),
    cloudStorageWorkload: Type.Optional(CloudStorageWorkloadSchema),
    computeVmWorkload: Type.Optional(ComputeVmWorkloadSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Required. A name for this workload. All workloads in a `CostScenario` must have a unique `name`. Each `name` may be at most 128 characters long.',
      }),
    ),
    premiumTierEgressWorkload: Type.Optional(PremiumTierEgressWorkloadSchema),
    standardTierEgressWorkload: Type.Optional(StandardTierEgressWorkloadSchema),
    vmToVmEgressWorkload: Type.Optional(VmToVmEgressWorkloadSchema),
  },
  {
    ref: 'Workload',
    description:
      'Specifies usage on a single Google Cloud product over a time frame. Each Google Cloud product has its own message, containing specific product configuration parameters of the product usage amounts along each dimension in which the product is billed.',
  },
)

export type Workload = Static<typeof WorkloadSchema>

export const CostScenarioSchema = Type.Object(
  {
    commitments: Type.Optional(
      Type.Array(CommitmentSchema, {
        description:
          'New commitments to estimate the costs for. The cost of the commitments will be included in the estimate result and discounts the commitment entitles will be included in the workload cost estimates. A maximum of 100 workloads can be provided.',
      }),
    ),
    scenarioConfig: Type.Optional(ScenarioConfigSchema),
    workloads: Type.Optional(
      Type.Array(WorkloadSchema, {
        description:
          'The Google Cloud usage whose costs are estimated. A maximum of 100 workloads can be provided.',
      }),
    ),
  },
  {
    ref: 'CostScenario',
    description:
      'Encapsulates all the information needed to perform a cost estimate. It includes a specification of the Google Cloud usage whose costs are estimated, and configuration options.',
  },
)

export type CostScenario = Static<typeof CostScenarioSchema>

export const EstimateCostScenarioForBillingAccountRequestSchema = Type.Object(
  { costScenario: Type.Optional(CostScenarioSchema) },
  {
    ref: 'EstimateCostScenarioForBillingAccountRequest',
    description: 'Request for EstimateCostScenarioForBillingAccount.',
  },
)

export type EstimateCostScenarioForBillingAccountRequest = Static<
  typeof EstimateCostScenarioForBillingAccountRequestSchema
>

export const EstimateCostScenarioForBillingAccountResponseSchema = Type.Object(
  { costEstimationResult: Type.Optional(CostEstimationResultSchema) },
  {
    ref: 'EstimateCostScenarioForBillingAccountResponse',
    description: 'Response for EstimateCostScenarioForBillingAccount',
  },
)

export type EstimateCostScenarioForBillingAccountResponse = Static<
  typeof EstimateCostScenarioForBillingAccountResponseSchema
>

export const EstimateCostScenarioWithListPriceRequestSchema = Type.Object(
  { costScenario: Type.Optional(CostScenarioSchema) },
  {
    ref: 'EstimateCostScenarioWithListPriceRequest',
    description: 'Request for EstimateCostScenarioWithListPrice.',
  },
)

export type EstimateCostScenarioWithListPriceRequest = Static<
  typeof EstimateCostScenarioWithListPriceRequestSchema
>

export const EstimateCostScenarioWithListPriceResponseSchema = Type.Object(
  { costEstimationResult: Type.Optional(CostEstimationResultSchema) },
  {
    ref: 'EstimateCostScenarioWithListPriceResponse',
    description: 'Response for EstimateCostScenarioWithListPrice',
  },
)

export type EstimateCostScenarioWithListPriceResponse = Static<
  typeof EstimateCostScenarioWithListPriceResponseSchema
>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
