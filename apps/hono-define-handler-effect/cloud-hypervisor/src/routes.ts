import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const VmmPingResponseSchema = Schema.Struct({
  build_version: Schema.String,
  version: Schema.String,
  pid: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  features: Schema.Array(Schema.String),
}).annotate({ description: 'Virtual Machine Monitor information' })

export type VmmPingResponse = Schema.Schema.Type<typeof VmmPingResponseSchema>

export const VmStateSchema = Schema.Literals([
  'Created',
  'Running',
  'Shutdown',
  'Paused',
  'BreakPoint',
])

export type VmState = Schema.Schema.Type<typeof VmStateSchema>

export const CpuTopologySchema = Schema.Struct({
  threads_per_core: Schema.Number.check(Schema.isInt()),
  cores_per_die: Schema.Number.check(Schema.isInt()),
  dies_per_package: Schema.Number.check(Schema.isInt()),
  packages: Schema.Number.check(Schema.isInt()),
})

export type CpuTopology = Schema.Schema.Type<typeof CpuTopologySchema>

export const CpuAffinitySchema = Schema.Struct({
  vcpu: Schema.Number.check(Schema.isInt()),
  host_cpus: Schema.Array(Schema.Number.check(Schema.isInt())),
})

export type CpuAffinity = Schema.Schema.Type<typeof CpuAffinitySchema>

export const CpuFeaturesSchema = Schema.Struct({ amx: Schema.optionalKey(Schema.Boolean) })

export type CpuFeatures = Schema.Schema.Type<typeof CpuFeaturesSchema>

export const CoreSchedulingModeSchema = Schema.Literals(['Vm', 'Vcpu', 'Off']).pipe(
  Schema.withDecodingDefault(Effect.succeed('Vm')),
)

export type CoreSchedulingMode = Schema.Schema.Type<typeof CoreSchedulingModeSchema>

export const CpuProfileConfigSchema = Schema.Union([
  Schema.Literal('Host'),
  Schema.StructWithRest(
    Schema.Struct({
      File: Schema.String.annotate({
        description:
          'Path to a JSON CPU profile on the VMM host. The file must remain available with unchanged contents for reboot and restore, including at a migration destination.',
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['File'].includes(key)))),
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('Host')))
  .annotate({
    description:
      'CPU profile. File selects a JSON profile by path and is supported on x86-64 with KVM. Other platforms support Host only.',
  })

export type CpuProfileConfig = Schema.Schema.Type<typeof CpuProfileConfigSchema>

export const CpuidValueSchema = Schema.String.check(
  Schema.isPattern(/^0x[0-9a-fA-F]{1,8}$/),
).annotate({ description: 'Unsigned 32-bit value encoded as a 0x-prefixed hex string.' })

export type CpuidValue = Schema.Schema.Type<typeof CpuidValueSchema>

export const CpuidOverrideSchema = Schema.Struct({
  leaf: CpuidValueSchema,
  subleaf: CpuidValueSchema,
  eax: CpuidValueSchema,
  ebx: CpuidValueSchema,
  ecx: CpuidValueSchema,
  edx: CpuidValueSchema,
})

export type CpuidOverride = Schema.Schema.Type<typeof CpuidOverrideSchema>

export const CpusConfigSchema = Schema.Struct({
  boot_vcpus: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  max_vcpus: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  topology: Schema.optionalKey(CpuTopologySchema),
  kvm_hyperv: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  kvm_hint_realtime: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Advertise KVM_HINTS_REALTIME to the guest (x86-64 with KVM only)' }),
  max_phys_bits: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  nested: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  affinity: Schema.optionalKey(Schema.Array(CpuAffinitySchema)),
  features: Schema.optionalKey(CpuFeaturesSchema),
  core_scheduling: Schema.optionalKey(CoreSchedulingModeSchema),
  profile: Schema.optionalKey(CpuProfileConfigSchema),
  'x-cpuid-overrides': Schema.Array(CpuidOverrideSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'Experimental x86-64 common CPUID register overrides, applied in order after the selected CPU profile and before per-vCPU adjustments. The caller must ensure host compatibility.\n',
    }),
})

export type CpusConfig = Schema.Schema.Type<typeof CpusConfigSchema>

export const MemoryZoneConfigSchema = Schema.Struct({
  id: Schema.String,
  size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  file: Schema.optionalKey(Schema.String),
  mergeable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  shared: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  hugepages: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  hugepage_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  host_numa_node: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  hotplug_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  hotplugged_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  prefault: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  reserve: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Defaults to the value of hugepages.' }),
  ),
})

export type MemoryZoneConfig = Schema.Schema.Type<typeof MemoryZoneConfigSchema>

export const MemoryConfigSchema = Schema.Struct({
  size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  hotplug_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  hotplugged_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  mergeable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  hotplug_method: Schema.Literals(['Acpi', 'VirtioMem'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('VirtioMem')))
    .annotate({
      description:
        'ACPI memory hotplug is deprecated and will be removed in a future release. Use VirtioMem instead.',
    }),
  shared: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  hugepages: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  hugepage_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  prefault: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  reserve: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Defaults to the value of hugepages.' }),
  ),
  thp: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  zones: Schema.optionalKey(Schema.Array(MemoryZoneConfigSchema)),
})

export type MemoryConfig = Schema.Schema.Type<typeof MemoryConfigSchema>

export const PayloadConfigSchema = Schema.Struct({
  firmware: Schema.optionalKey(Schema.String),
  kernel: Schema.optionalKey(Schema.String),
  cmdline: Schema.optionalKey(Schema.String),
  initramfs: Schema.optionalKey(Schema.String),
  igvm: Schema.optionalKey(Schema.String),
  host_data: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Payloads to boot in guest' })

export type PayloadConfig = Schema.Schema.Type<typeof PayloadConfigSchema>

export const TokenBucketSchema = Schema.Struct({
  size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'The total number of tokens this bucket can hold.' }),
  one_time_burst: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({ description: 'The initial size of a token bucket.' }),
  ),
  refill_time: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'The amount of milliseconds it takes for the bucket to refill.' }),
  burst_rate: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      )
      .annotate({
        description:
          'The peak rate in tokens per second (bytes/s for bandwidth, operations/s for ops). Enables bounded bursts.',
      }),
  ),
  burst_seconds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      )
      .annotate({
        description:
          'The burst length in seconds, with depth equal to burst_rate times burst_seconds. Requires burst_rate and defaults to 1 when burst_rate is set.',
      }),
  ),
  burst_recharge_seconds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      )
      .annotate({
        description:
          'The seconds to regain full burst credit from empty while idle. Requires burst_rate and defaults to burst_rate times burst_seconds divided by the sustained rate.',
      }),
  ),
}).annotate({
  description:
    'A plain bucket holds _size_ tokens, refills over _refill_time_ milliseconds, and allows initial _one_time_burst_ credit that does not replenish. Available tokens can be consumed at device speed. With bounded bursts, _size_ and _refill_time_ define the sustained rate, and the full initial depth is _burst_rate_ times _burst_seconds_. A peak bucket holds _burst_rate_ tokens and refills at _burst_rate_ tokens/s; requests need both meters. This is a token-bucket envelope, not a strict per-second ceiling, and oversized requests carry debt. Optional _burst_recharge_seconds_ changes idle recharge time without increasing the rate under continuous demand.',
})

export type TokenBucket = Schema.Schema.Type<typeof TokenBucketSchema>

export const RateLimiterConfigSchema = Schema.Struct({
  bandwidth: Schema.optionalKey(TokenBucketSchema),
  ops: Schema.optionalKey(TokenBucketSchema),
}).annotate({
  description:
    'Defines an IO rate limiter with independent bytes/s and ops/s limits. Limits are defined by configuring each of the _bandwidth_ and _ops_ token buckets.',
})

export type RateLimiterConfig = Schema.Schema.Type<typeof RateLimiterConfigSchema>

export const RateLimitGroupConfigSchema = Schema.Struct({
  id: Schema.String,
  rate_limiter_config: RateLimiterConfigSchema,
})

export type RateLimitGroupConfig = Schema.Schema.Type<typeof RateLimitGroupConfigSchema>

export const IommuTypeSchema = Schema.Literals(['Off', 'Virtio', 'Smmuv3'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('Off')))
  .annotate({ description: 'Virtual IOMMU the device is attached to.' })

export type IommuType = Schema.Schema.Type<typeof IommuTypeSchema>

export const VirtQueueAffinitySchema = Schema.Struct({
  queue_index: Schema.Number.check(Schema.isInt()),
  host_cpus: Schema.Array(Schema.Number.check(Schema.isInt())),
})

export type VirtQueueAffinity = Schema.Schema.Type<typeof VirtQueueAffinitySchema>

export const ImageTypeSchema = Schema.Literals([
  'FlatVmdk',
  'FixedVhd',
  'Qcow2',
  'Raw',
  'Vhdx',
  'Unknown',
]).annotate({ description: 'Unknown is only valid for vhost-user disks.' })

export type ImageType = Schema.Schema.Type<typeof ImageTypeSchema>

export const LockGranularitySchema = Schema.Literals(['ByteRange', 'Full']).pipe(
  Schema.withDecodingDefault(Effect.succeed('ByteRange')),
)

export type LockGranularity = Schema.Schema.Type<typeof LockGranularitySchema>

export const DiskConfigSchema = Schema.Struct({
  path: Schema.optionalKey(Schema.String),
  readonly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  iommu: Schema.optionalKey(IommuTypeSchema),
  num_queues: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(1)),
  ),
  queue_size: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(128)),
  ),
  vhost_user: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  vhost_socket: Schema.optionalKey(Schema.String),
  rate_limiter_config: Schema.optionalKey(RateLimiterConfigSchema),
  pci_segment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pci_device_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.String),
  serial: Schema.optionalKey(Schema.String),
  rate_limit_group: Schema.optionalKey(Schema.String),
  queue_affinity: Schema.optionalKey(Schema.Array(VirtQueueAffinitySchema)),
  backing_files: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  sparse: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  image_type: Schema.optionalKey(ImageTypeSchema),
  lock_granularity: Schema.optionalKey(LockGranularitySchema),
  guest_block_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: 'image_type is required unless vhost_user is true.' })

export type DiskConfig = Schema.Schema.Type<typeof DiskConfigSchema>

export const NetConfigSchema = Schema.Struct({
  tap: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IPv4 or IPv6 address. If omitted, no address is assigned to the TAP device.',
    }),
  ),
  mask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Must be a valid IPv4 netmask if ip is an IPv4 address or a valid IPv6 netmask if ip is an IPv6 address.',
    }),
  ),
  mac: Schema.optionalKey(Schema.String),
  host_mac: Schema.optionalKey(Schema.String),
  mtu: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  iommu: Schema.optionalKey(IommuTypeSchema),
  num_queues: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(2)),
  ),
  queue_size: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(256)),
  ),
  vhost_user: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  vhost_socket: Schema.optionalKey(Schema.String),
  vhost_mode: Schema.Literals(['Client', 'Server']).pipe(
    Schema.withDecodingDefault(Effect.succeed('Client')),
  ),
  id: Schema.optionalKey(Schema.String),
  pci_segment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pci_device_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rate_limiter_config: Schema.optionalKey(RateLimiterConfigSchema),
  offload_tso: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  offload_ufo: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  offload_csum: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type NetConfig = Schema.Schema.Type<typeof NetConfigSchema>

export const RngConfigSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  pci_segment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pci_device_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  iommu: Schema.optionalKey(IommuTypeSchema),
  src: Schema.String,
})

export type RngConfig = Schema.Schema.Type<typeof RngConfigSchema>

export const BalloonConfigSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  pci_segment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pci_device_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  iommu: Schema.optionalKey(IommuTypeSchema),
  size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  deflate_on_oom: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Deflate balloon when the guest is under memory pressure.',
  }),
  free_page_reporting: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Enable guest to report free pages.' }),
})

export type BalloonConfig = Schema.Schema.Type<typeof BalloonConfigSchema>

export const FsConfigSchema = Schema.Struct({
  tag: Schema.String,
  socket: Schema.String,
  num_queues: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(1)),
  ),
  queue_size: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(1024)),
  ),
  pci_segment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pci_device_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.String),
})

export type FsConfig = Schema.Schema.Type<typeof FsConfigSchema>

export const GenericVhostUserConfigSchema = Schema.Struct({
  socket: Schema.String,
  queue_sizes: Schema.Array(Schema.Number.check(Schema.isInt())),
  pci_segment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pci_device_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.String),
  device_type: Schema.Number.check(Schema.isUint32()),
})

export type GenericVhostUserConfig = Schema.Schema.Type<typeof GenericVhostUserConfigSchema>

export const PmemConfigSchema = Schema.Struct({
  file: Schema.String,
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  iommu: Schema.optionalKey(IommuTypeSchema),
  discard_writes: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  readonly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  pci_segment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pci_device_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.String),
})

export type PmemConfig = Schema.Schema.Type<typeof PmemConfigSchema>

export const TcpConsoleConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.String.annotate({
      description:
        'Loopback IPv4 or IPv6 literal and a nonzero port.\nIPv6 addresses must be enclosed in brackets.\nHostnames are not accepted.\n',
      jsonSchemaExamples: ['127.0.0.1:4444'],
    }),
    server: Schema.Literal(true)
      .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
      .annotate({ description: 'Only server mode is supported.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['address', 'server'].includes(key)),
  ),
)

export type TcpConsoleConfig = Schema.Schema.Type<typeof TcpConsoleConfigSchema>

export const ConsoleModeSchema = Schema.Literals([
  'Off',
  'Pty',
  'Tty',
  'File',
  'Socket',
  'Tcp',
  'Null',
])

export type ConsoleMode = Schema.Schema.Type<typeof ConsoleModeSchema>

export const SerialConfigSchema = Schema.Struct({
  file: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required if `mode` is `File`. For `Pty`, it holds the path of the\nPTY once the device has been created.\n',
    }),
  ),
  socket: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required if `mode` is `Socket`.' }),
  ),
  tcp: Schema.optionalKey(
    TcpConsoleConfigSchema.annotate({ description: 'Required if `mode` is `Tcp`.' }),
  ),
  mode: ConsoleModeSchema,
})

export type SerialConfig = Schema.Schema.Type<typeof SerialConfigSchema>

export const ConsoleConfigSchema = Schema.Struct({
  file: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required if `mode` is `File`. For `Pty`, it holds the path of the\nPTY once the device has been created.\n',
    }),
  ),
  socket: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required if `mode` is `Socket`.' }),
  ),
  tcp: Schema.optionalKey(
    TcpConsoleConfigSchema.annotate({ description: 'Required if `mode` is `Tcp`.' }),
  ),
  mode: ConsoleModeSchema,
  iommu: Schema.optionalKey(IommuTypeSchema),
  id: Schema.optionalKey(Schema.String),
  pci_segment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pci_device_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ConsoleConfig = Schema.Schema.Type<typeof ConsoleConfigSchema>

export const DebugConsoleConfigSchema = Schema.Struct({
  file: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required if `mode` is `File`.' }),
  ),
  mode: Schema.Literals(['Off', 'Tty', 'File', 'Null']),
  iobase: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type DebugConsoleConfig = Schema.Schema.Type<typeof DebugConsoleConfigSchema>

export const DeviceConfigSchema = Schema.Struct({
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Sysfs path of the VFIO device. Exactly one of `path` or an\nexternally-opened cdev FD must be supplied; an FD is passed\nout of band via SCM_RIGHTS on the UNIX domain socket, never\nin this body.\n',
    }),
  ),
  iommu: Schema.optionalKey(IommuTypeSchema),
  pci_segment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pci_device_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.String),
  x_nv_gpudirect_clique: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  x_exclude_mmap_bars: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
})

export type DeviceConfig = Schema.Schema.Type<typeof DeviceConfigSchema>

export const UserDeviceConfigSchema = Schema.Struct({
  socket: Schema.String,
  id: Schema.optionalKey(Schema.String),
  pci_segment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pci_device_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type UserDeviceConfig = Schema.Schema.Type<typeof UserDeviceConfigSchema>

export const VdpaConfigSchema = Schema.Struct({
  path: Schema.String,
  num_queues: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(1)),
  ),
  iommu: Schema.optionalKey(IommuTypeSchema),
  pci_segment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pci_device_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.String),
})

export type VdpaConfig = Schema.Schema.Type<typeof VdpaConfigSchema>

export const VsockConfigSchema = Schema.Struct({
  cid: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(3n),
      Schema.isLessThanOrEqualToBigInt(4294967294n),
    )
    .annotate({ description: 'Guest Vsock CID' }),
  socket: Schema.String.annotate({
    description: 'Path to UNIX domain socket, used to proxy vsock connections.',
  }),
  socket_type: Schema.Literals(['Stream', 'SeqPacket'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('Stream')))
    .annotate({ description: 'UNIX listener socket type for host initiated connections.' }),
  iommu: Schema.optionalKey(IommuTypeSchema),
  pci_segment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pci_device_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.String),
})

export type VsockConfig = Schema.Schema.Type<typeof VsockConfigSchema>

export const NumaDistanceSchema = Schema.Struct({
  destination: Schema.Number.check(Schema.isInt32()),
  distance: Schema.Number.check(Schema.isInt()),
})

export type NumaDistance = Schema.Schema.Type<typeof NumaDistanceSchema>

export const NumaConfigSchema = Schema.Struct({
  guest_numa_id: Schema.Number.check(Schema.isInt32()),
  cpus: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  distances: Schema.optionalKey(Schema.Array(NumaDistanceSchema)),
  memory_zones: Schema.optionalKey(Schema.Array(Schema.String)),
  pci_segments: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  device_id: Schema.optionalKey(Schema.String),
})

export type NumaConfig = Schema.Schema.Type<typeof NumaConfigSchema>

export const RtcConfigSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  pci_segment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pci_device_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  iommu: Schema.optionalKey(IommuTypeSchema),
})

export type RtcConfig = Schema.Schema.Type<typeof RtcConfigSchema>

export const PciSegmentConfigSchema = Schema.Struct({
  pci_segment: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  mmio32_aperture_weight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  mmio64_aperture_weight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type PciSegmentConfig = Schema.Schema.Type<typeof PciSegmentConfigSchema>

export const PlatformConfigSchema = Schema.Struct({
  num_pci_segments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  iommu_segments: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  iommu_address_width_bits: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  system_serial_number: Schema.optionalKey(Schema.String),
  system_uuid: Schema.optionalKey(Schema.String),
  oem_strings: Schema.optionalKey(Schema.Array(Schema.String)),
  system_manufacturer: Schema.optionalKey(Schema.String),
  system_product_name: Schema.optionalKey(Schema.String),
  system_version: Schema.optionalKey(Schema.String),
  system_family: Schema.optionalKey(Schema.String),
  system_sku_number: Schema.optionalKey(Schema.String),
  chassis_asset_tag: Schema.optionalKey(Schema.String),
  sev_snp: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Set vm_type to SevSnp to enable SEV-SNP.',
    jsonSchemaDeprecated: true,
  }),
  iommufd: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  vfio_p2p_dma: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  vm_type: Schema.optionalKey(Schema.Literals(['Default', 'SevSnp'])),
})

export type PlatformConfig = Schema.Schema.Type<typeof PlatformConfigSchema>

export const TpmConfigSchema = Schema.Struct({ socket: Schema.String })

export type TpmConfig = Schema.Schema.Type<typeof TpmConfigSchema>

export const LandlockConfigSchema = Schema.Struct({ path: Schema.String, access: Schema.String })

export type LandlockConfig = Schema.Schema.Type<typeof LandlockConfigSchema>

export const VmConfigSchema = Schema.Struct({
  cpus: Schema.optionalKey(CpusConfigSchema),
  memory: Schema.optionalKey(MemoryConfigSchema),
  payload: PayloadConfigSchema,
  rate_limit_groups: Schema.optionalKey(Schema.Array(RateLimitGroupConfigSchema)),
  disks: Schema.optionalKey(Schema.Array(DiskConfigSchema)),
  net: Schema.optionalKey(Schema.Array(NetConfigSchema)),
  rng: Schema.optionalKey(RngConfigSchema),
  balloon: Schema.optionalKey(BalloonConfigSchema),
  fs: Schema.optionalKey(Schema.Array(FsConfigSchema)),
  generic_vhost_user: Schema.optionalKey(Schema.Array(GenericVhostUserConfigSchema)),
  pmem: Schema.optionalKey(Schema.Array(PmemConfigSchema)),
  serial: Schema.optionalKey(SerialConfigSchema),
  console: Schema.optionalKey(ConsoleConfigSchema),
  debug_console: Schema.optionalKey(DebugConsoleConfigSchema),
  devices: Schema.optionalKey(Schema.Array(DeviceConfigSchema)),
  user_devices: Schema.optionalKey(Schema.Array(UserDeviceConfigSchema)),
  vdpa: Schema.optionalKey(Schema.Array(VdpaConfigSchema)),
  vsock: Schema.optionalKey(VsockConfigSchema),
  numa: Schema.optionalKey(Schema.Array(NumaConfigSchema)),
  watchdog: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  rtc: Schema.optionalKey(RtcConfigSchema),
  pvpanic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  pci_segments: Schema.optionalKey(Schema.Array(PciSegmentConfigSchema)),
  platform: Schema.optionalKey(PlatformConfigSchema),
  tpm: Schema.optionalKey(TpmConfigSchema),
  landlock_enable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  landlock_rules: Schema.optionalKey(Schema.Array(LandlockConfigSchema)),
}).annotate({ description: 'Virtual machine configuration' })

export type VmConfig = Schema.Schema.Type<typeof VmConfigSchema>

export const DeviceNodeSchema = Schema.Struct({
  id: Schema.String,
  resources: Schema.Array(Schema.Struct({})),
  parent: Schema.optionalKey(Schema.String),
  children: Schema.Array(Schema.String),
  pci_bdf: Schema.optionalKey(Schema.String),
})

export type DeviceNode = Schema.Schema.Type<typeof DeviceNodeSchema>

export const VmInfoSchema = Schema.Struct({
  config: VmConfigSchema,
  state: VmStateSchema,
  memory_actual_size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  device_tree: Schema.optionalKey(Schema.Record(Schema.String, DeviceNodeSchema)),
}).annotate({ description: 'Virtual Machine information' })

export type VmInfo = Schema.Schema.Type<typeof VmInfoSchema>

export const VmCountersSchema = Schema.Record(
  Schema.String,
  Schema.StructWithRest(
    Schema.Struct({
      device_type: Schema.String.annotate({
        description: 'The virtio device type, such as block or net',
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['device_type'].includes(key) ||
          Schema.is(
            Schema.toEncoded(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
            ),
          )(value),
      ),
    ),
  ),
)

export type VmCounters = Schema.Schema.Type<typeof VmCountersSchema>

export const BalloonStatsSchema = Schema.Struct({
  swap_in: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Memory swapped into the guest in bytes' }),
  ),
  swap_out: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Memory swapped out by the guest in bytes' }),
  ),
  major_faults: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Number of major page faults' }),
  ),
  minor_faults: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Number of minor page faults' }),
  ),
  free_memory: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unused guest memory in bytes' }),
  ),
  total_memory: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Total guest memory in bytes' }),
  ),
  available_memory: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Guest memory available without swapping in bytes' }),
  ),
  disk_caches: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Reclaimable guest disk caches in bytes' }),
  ),
  hugetlb_allocations: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Number of successful hugetlb allocations' }),
  ),
  hugetlb_failures: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Number of failed hugetlb allocations' }),
  ),
  oom_kills: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Number of guest OOM kills reported by Linux' }),
  ),
  alloc_stalls: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Number of guest memory allocation stalls reported by Linux' }),
  ),
  async_scans: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Memory scanned asynchronously by Linux in bytes' }),
  ),
  direct_scans: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Memory scanned directly by Linux in bytes' }),
  ),
  async_reclaims: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Memory reclaimed asynchronously by Linux in bytes' }),
  ),
  direct_reclaims: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Memory reclaimed directly by Linux in bytes' }),
  ),
})

export type BalloonStats = Schema.Schema.Type<typeof BalloonStatsSchema>

export const BalloonStatsResponseSchema = Schema.Struct({
  balloon_actual: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Current balloon size in bytes' }),
  last_update: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'Host UNIX timestamp in milliseconds when statistics were last updated, or zero before the first sample',
    }),
  stats: BalloonStatsSchema,
})

export type BalloonStatsResponse = Schema.Schema.Type<typeof BalloonStatsResponseSchema>

export const PciDeviceInfoSchema = Schema.Struct({
  id: Schema.String,
  bdf: Schema.String,
}).annotate({ description: 'Information about a PCI device' })

export type PciDeviceInfo = Schema.Schema.Type<typeof PciDeviceInfoSchema>

export const VmResizeSchema = Schema.Struct({
  desired_vcpus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  desired_ram: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'desired memory ram in bytes' }),
  ),
  desired_balloon: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'desired balloon size in bytes' }),
  ),
})

export type VmResize = Schema.Schema.Type<typeof VmResizeSchema>

export const VmResizeDiskSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'disk identifier' }),
  desired_size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'desired disk size in bytes' }),
})

export type VmResizeDisk = Schema.Schema.Type<typeof VmResizeDiskSchema>

export const VmResizeZoneSchema = Schema.Struct({
  id: Schema.String,
  desired_ram: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'desired memory zone size in bytes' }),
})

export type VmResizeZone = Schema.Schema.Type<typeof VmResizeZoneSchema>

export const VmRemoveDeviceSchema = Schema.Struct({ id: Schema.String })

export type VmRemoveDevice = Schema.Schema.Type<typeof VmRemoveDeviceSchema>

export const SnapshotModeSchema = Schema.Literals(['Full', 'Delta']).pipe(
  Schema.withDecodingDefault(Effect.succeed('Full')),
)

export type SnapshotMode = Schema.Schema.Type<typeof SnapshotModeSchema>

export const VmSnapshotConfigSchema = Schema.Struct({
  destination_url: Schema.String,
  mode: Schema.optionalKey(SnapshotModeSchema),
})

export type VmSnapshotConfig = Schema.Schema.Type<typeof VmSnapshotConfigSchema>

export const VmCoredumpDataSchema = Schema.Struct({ destination_url: Schema.String })

export type VmCoredumpData = Schema.Schema.Type<typeof VmCoredumpDataSchema>

export const SnapshotClockModeSchema = Schema.Literals(['Advance', 'Preserve'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('Advance')))
  .annotate({
    description:
      'Whether to advance the guest clock by elapsed wall time when supported (Advance) or restore it without that adjustment (Preserve).\n',
  })

export type SnapshotClockMode = Schema.Schema.Type<typeof SnapshotClockModeSchema>

export const MemoryRestoreModeSchema = Schema.Literals([
  'Copy',
  'OnDemand',
  'OnDemandNoBackgroundFetchPages',
  'CopyOnWrite',
]).pipe(Schema.withDecodingDefault(Effect.succeed('Copy')))

export type MemoryRestoreMode = Schema.Schema.Type<typeof MemoryRestoreModeSchema>

export const ExternalFdDeviceIdSchema = Schema.Struct({ id: Schema.String })

export type ExternalFdDeviceId = Schema.Schema.Type<typeof ExternalFdDeviceIdSchema>

export const ExternalFdNetTargetSchema = Schema.Struct({ Net: ExternalFdDeviceIdSchema })

export type ExternalFdNetTarget = Schema.Schema.Type<typeof ExternalFdNetTargetSchema>

export const ExternalFdVfioTargetSchema = Schema.Struct({ Vfio: ExternalFdDeviceIdSchema })

export type ExternalFdVfioTarget = Schema.Schema.Type<typeof ExternalFdVfioTargetSchema>

export const ExternalFdDeviceTargetSchema = Schema.Union([
  ExternalFdNetTargetSchema,
  ExternalFdVfioTargetSchema,
])

export type ExternalFdDeviceTarget = Schema.Schema.Type<typeof ExternalFdDeviceTargetSchema>

export const ExternalFdVmTargetSchema = Schema.Literal('Iommu')

export type ExternalFdVmTarget = Schema.Schema.Type<typeof ExternalFdVmTargetSchema>

export const ExternalFdTargetSchema = Schema.Union([
  ExternalFdDeviceTargetSchema,
  ExternalFdVmTargetSchema,
])

export type ExternalFdTarget = Schema.Schema.Type<typeof ExternalFdTargetSchema>

export const RestoredNetConfigSchema = Schema.Struct({
  id: Schema.String,
  num_fds: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
    .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
  fds: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Descriptor numbers in JSON are ignored; use SCM_RIGHTS.',
    }),
  ),
})

export type RestoredNetConfig = Schema.Schema.Type<typeof RestoredNetConfigSchema>

export const RestoredVfioConfigSchema = Schema.Struct({
  id: Schema.String,
  fd: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The descriptor number in JSON is ignored; use SCM_RIGHTS.',
    }),
  ),
})

export type RestoredVfioConfig = Schema.Schema.Type<typeof RestoredVfioConfigSchema>

export const VmMemoryZoneUpdateDataSchema = Schema.Struct({
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  host_numa_node: Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)),
})

export type VmMemoryZoneUpdateData = Schema.Schema.Type<typeof VmMemoryZoneUpdateDataSchema>

export const RestoreConfigSchema = Schema.Struct({
  source_url: Schema.String,
  prefault: Schema.optionalKey(Schema.Boolean),
  memory_restore_mode: Schema.optionalKey(MemoryRestoreModeSchema),
  net_fds: Schema.optionalKey(
    Schema.Array(RestoredNetConfigSchema).annotate({
      description: 'Deprecated: use external_fds with Net targets instead.\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  vfio_fds: Schema.optionalKey(
    Schema.Array(RestoredVfioConfigSchema).annotate({
      description: 'Deprecated: use external_fds with Vfio targets instead.\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  iommufd_fd: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Deprecated: use external_fds with an Iommu target instead.\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  resume: Schema.optionalKey(Schema.Boolean),
  clock_restore_mode: Schema.optionalKey(SnapshotClockModeSchema),
  zone_updates: Schema.optionalKey(Schema.Array(VmMemoryZoneUpdateDataSchema)),
  serial: Schema.optionalKey(
    SerialConfigSchema.annotate({
      description: 'New output of the serial console, in the mode of the snapshot.',
    }),
  ),
  console: Schema.optionalKey(
    SerialConfigSchema.annotate({
      description: 'New output of the virtio console, in the mode of the snapshot.',
    }),
  ),
  external_fds: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        target: ExternalFdTargetSchema,
        expected_fds: Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
          .annotate({ description: 'Number of file descriptors expected for this entry.' }),
      }),
    ).annotate({
      description:
        'File descriptor entries and counts. The corresponding descriptors must be supplied out of band via SCM_RIGHTS on the API UNIX socket. Do not combine external_fds with legacy FD fields.\n',
    }),
  ),
})

export type RestoreConfig = Schema.Schema.Type<typeof RestoreConfigSchema>

export const ReceiveMigrationDataSchema = Schema.Struct({
  receiver_url: Schema.String,
  clock_restore_mode: Schema.optionalKey(SnapshotClockModeSchema),
  vfio_fds: Schema.optionalKey(
    Schema.Array(RestoredVfioConfigSchema).annotate({
      description: 'Deprecated: use external_fds with Vfio targets instead.\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  iommufd_fd: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Deprecated: use external_fds with an Iommu target instead.\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  tls_dir: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Directory containing the TLS server certificate (server-cert.pem), the TLS server key (server-key.pem), and the client TLS root CA certificate (ca-cert.pem). TLS is only supported with tcp:<host>:<port> receiver URLs. Recommended for all TCP migrations. Omitting it is only intended for development and testing, as TCP migration is then unencrypted and unauthenticated.\n',
    }),
  ),
  zone_updates: Schema.optionalKey(Schema.Array(VmMemoryZoneUpdateDataSchema)),
  background_fetch_pages: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({ description: 'Enable the background thread for faulting all remaining pages.' }),
  serial: Schema.optionalKey(
    SerialConfigSchema.annotate({
      description: 'New output of the serial console, in the mode of the source VM.',
    }),
  ),
  console: Schema.optionalKey(
    SerialConfigSchema.annotate({
      description: 'New output of the virtio console, in the mode of the source VM.',
    }),
  ),
  external_fds: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        target: ExternalFdTargetSchema,
        expected_fds: Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
          .annotate({ description: 'Number of file descriptors expected for this entry.' }),
      }),
    ).annotate({
      description:
        'File descriptor entries and counts. The corresponding descriptors must be supplied out of band via SCM_RIGHTS on the API UNIX socket. Do not combine external_fds with legacy FD fields.\n',
    }),
  ),
})

export type ReceiveMigrationData = Schema.Schema.Type<typeof ReceiveMigrationDataSchema>

export const MigrationModeSchema = Schema.Literals(['MemFDs', 'Precopy', 'Postcopy'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('Precopy')))
  .annotate({
    description:
      'Memory transfer mode. MemFDs passes the guest memory backing file descriptors to the destination over a UNIX socket. MemFDs requires every guest memory region to use shared memory or hugepage backing. Precopy transfers all guest memory before the destination resumes. Postcopy resumes the destination first and faults guest pages in on demand.\n',
  })

export type MigrationMode = Schema.Schema.Type<typeof MigrationModeSchema>

export const TimeoutStrategySchema = Schema.Literals(['Cancel', 'Ignore'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('Cancel')))
  .annotate({
    description:
      'The strategy to apply when the migration timeout is reached. Cancel will abort the migration and keep the VM running on the source. Ignore will proceed with the migration regardless of the downtime requirement.\n',
  })

export type TimeoutStrategy = Schema.Schema.Type<typeof TimeoutStrategySchema>

export const SendMigrationDataSchema = Schema.Struct({
  destination_url: Schema.String,
  local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Deprecated: set memory_mode to "MemFDs" instead. If true, the request is treated as if memory_mode were "MemFDs".\n',
    jsonSchemaDeprecated: true,
  }),
  preserve_source: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Keep the source VM alive in a paused state after migration completes. This is only supported when memory_mode is "MemFDs" or the deprecated local property is true.\n',
  }),
  downtime_ms: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(300n)))
    .annotate({
      description:
        'The maximum downtime the migration aims for, in milliseconds. Defaults to 300ms.\n',
    }),
  timeout_s: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(3600n)))
    .annotate({
      description:
        'The timeout for the migration (maximum total duration), in seconds. Defaults to 3600s (one hour).\n',
    }),
  timeout_strategy: Schema.optionalKey(TimeoutStrategySchema),
  connections: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(128n),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1n)))
    .annotate({
      description:
        'The number of parallel TCP connections to use for migration. Must be between 1 and 128. Multiple connections are not supported with UNIX domain socket migration.\n',
    }),
  tls_dir: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Directory containing the TLS root CA certificate (ca-cert.pem), the TLS client certificate (client-cert.pem), and TLS client key (client-key.pem). TLS is only supported with tcp:<host>:<port> destination URLs. Recommended for all TCP migrations. Omitting it is only intended for development and testing, as TCP migration is then unencrypted and unauthenticated.\n',
    }),
  ),
  memory_mode: Schema.optionalKey(MigrationModeSchema),
})

export type SendMigrationData = Schema.Schema.Type<typeof SendMigrationDataSchema>

export const VmAddUserDeviceSchema = Schema.Struct({
  socket: Schema.String,
  pci_segment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pci_device_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.String),
})

export type VmAddUserDevice = Schema.Schema.Type<typeof VmAddUserDeviceSchema>

export const getVmmPingHandler = defineHandler({
  response: Schema.toStandardSchemaV1(VmmPingResponseSchema),
})

export const putVmmShutdownHandler = defineHandler({})

export const getVmInfoHandler = defineHandler({ response: Schema.toStandardSchemaV1(VmInfoSchema) })

export const getVmCountersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(VmCountersSchema),
})

export const getVmBalloonStatsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(BalloonStatsResponseSchema),
})

export const putVmCreateHandler = defineHandler({ json: Schema.toStandardSchemaV1(VmConfigSchema) })

export const putVmDeleteHandler = defineHandler({})

export const putVmBootHandler = defineHandler({})

export const putVmPauseHandler = defineHandler({})

export const putVmResumeHandler = defineHandler({})

export const putVmShutdownHandler = defineHandler({})

export const putVmRebootHandler = defineHandler({})

export const putVmPowerButtonHandler = defineHandler({})

export const putVmResizeHandler = defineHandler({ json: Schema.toStandardSchemaV1(VmResizeSchema) })

export const putVmResizeDiskHandler = defineHandler({
  json: Schema.toStandardSchemaV1(VmResizeDiskSchema),
})

export const putVmResizeZoneHandler = defineHandler({
  json: Schema.toStandardSchemaV1(VmResizeZoneSchema),
})

export const putVmAddDeviceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeviceConfigSchema),
  response: Schema.toStandardSchemaV1(PciDeviceInfoSchema),
})

export const putVmRemoveDeviceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(VmRemoveDeviceSchema),
})

export const putVmAddDiskHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DiskConfigSchema),
  response: Schema.toStandardSchemaV1(PciDeviceInfoSchema),
})

export const putVmAddFsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FsConfigSchema),
  response: Schema.toStandardSchemaV1(PciDeviceInfoSchema),
})

export const putVmAddGenericVhostUserHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GenericVhostUserConfigSchema),
  response: Schema.toStandardSchemaV1(PciDeviceInfoSchema),
})

export const putVmAddPmemHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PmemConfigSchema),
  response: Schema.toStandardSchemaV1(PciDeviceInfoSchema),
})

export const putVmAddNetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NetConfigSchema),
  response: Schema.toStandardSchemaV1(PciDeviceInfoSchema),
})

export const putVmAddVsockHandler = defineHandler({
  json: Schema.toStandardSchemaV1(VsockConfigSchema),
  response: Schema.toStandardSchemaV1(PciDeviceInfoSchema),
})

export const putVmAddVdpaHandler = defineHandler({
  json: Schema.toStandardSchemaV1(VdpaConfigSchema),
  response: Schema.toStandardSchemaV1(PciDeviceInfoSchema),
})

export const putVmAddUserDeviceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(VmAddUserDeviceSchema),
  response: Schema.toStandardSchemaV1(PciDeviceInfoSchema),
})

export const putVmSnapshotHandler = defineHandler({
  json: Schema.toStandardSchemaV1(VmSnapshotConfigSchema),
})

export const putVmCoredumpHandler = defineHandler({
  json: Schema.toStandardSchemaV1(VmCoredumpDataSchema),
})

export const putVmNmiHandler = defineHandler({})

export const putVmRestoreHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RestoreConfigSchema),
})

export const putVmReceiveMigrationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReceiveMigrationDataSchema),
})

export const putVmSendMigrationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SendMigrationDataSchema),
})

export const putVmCancelMigrationHandler = defineHandler({})
