import * as v from 'valibot'

export const VmmPingResponseSchema = v.pipe(
  v.pipe(
    v.object({
      build_version: v.string(),
      version: v.string(),
      pid: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      features: v.array(v.string()),
    }),
    v.description('Virtual Machine Monitor information'),
  ),
  v.metadata({ ref: 'VmmPingResponse' }),
)

export type VmmPingResponse = v.InferOutput<typeof VmmPingResponseSchema>

export const VmStateSchema = v.pipe(
  v.picklist(['Created', 'Running', 'Shutdown', 'Paused', 'BreakPoint']),
  v.metadata({ ref: 'VmState' }),
)

export type VmState = v.InferOutput<typeof VmStateSchema>

export const CpuTopologySchema = v.pipe(
  v.object({
    threads_per_core: v.pipe(v.number(), v.integer()),
    cores_per_die: v.pipe(v.number(), v.integer()),
    dies_per_package: v.pipe(v.number(), v.integer()),
    packages: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'CpuTopology' }),
)

export type CpuTopology = v.InferOutput<typeof CpuTopologySchema>

export const CpuAffinitySchema = v.pipe(
  v.object({
    vcpu: v.pipe(v.number(), v.integer()),
    host_cpus: v.array(v.pipe(v.number(), v.integer())),
  }),
  v.metadata({ ref: 'CpuAffinity' }),
)

export type CpuAffinity = v.InferOutput<typeof CpuAffinitySchema>

export const CpuFeaturesSchema = v.pipe(
  v.partial(v.object({ amx: v.boolean() })),
  v.metadata({ ref: 'CpuFeatures' }),
)

export type CpuFeatures = v.InferOutput<typeof CpuFeaturesSchema>

export const CoreSchedulingModeSchema = v.pipe(
  v.optional(v.picklist(['Vm', 'Vcpu', 'Off']), 'Vm'),
  v.metadata({ ref: 'CoreSchedulingMode' }),
)

export type CoreSchedulingMode = v.InferOutput<typeof CoreSchedulingModeSchema>

export const CpuProfileConfigSchema = v.pipe(
  v.pipe(
    v.optional(
      v.union([
        v.literal('Host'),
        v.strictObject({
          File: v.pipe(
            v.string(),
            v.description(
              'Path to a JSON CPU profile on the VMM host. The file must remain available with unchanged contents for reboot and restore, including at a migration destination.',
            ),
          ),
        }),
      ]),
      'Host',
    ),
    v.description(
      'CPU profile. File selects a JSON profile by path and is supported on x86-64 with KVM. Other platforms support Host only.',
    ),
  ),
  v.metadata({ ref: 'CpuProfileConfig' }),
)

export type CpuProfileConfig = v.InferOutput<typeof CpuProfileConfigSchema>

export const CpuidValueSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^0x[0-9a-fA-F]{1,8}$/)),
    v.description('Unsigned 32-bit value encoded as a 0x-prefixed hex string.'),
  ),
  v.metadata({ ref: 'CpuidValue' }),
)

export type CpuidValue = v.InferOutput<typeof CpuidValueSchema>

export const CpuidOverrideSchema = v.pipe(
  v.object({
    leaf: CpuidValueSchema,
    subleaf: CpuidValueSchema,
    eax: CpuidValueSchema,
    ebx: CpuidValueSchema,
    ecx: CpuidValueSchema,
    edx: CpuidValueSchema,
  }),
  v.metadata({ ref: 'CpuidOverride' }),
)

export type CpuidOverride = v.InferOutput<typeof CpuidOverrideSchema>

export const CpusConfigSchema = v.pipe(
  v.object({
    boot_vcpus: v.pipe(v.number(), v.integer(), v.minValue(1)),
    max_vcpus: v.pipe(v.number(), v.integer(), v.minValue(1)),
    topology: v.optional(CpuTopologySchema),
    kvm_hyperv: v.optional(v.boolean(), false),
    kvm_hint_realtime: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Advertise KVM_HINTS_REALTIME to the guest (x86-64 with KVM only)'),
    ),
    max_phys_bits: v.optional(v.pipe(v.number(), v.integer())),
    nested: v.optional(v.boolean(), false),
    affinity: v.optional(v.array(CpuAffinitySchema)),
    features: v.optional(CpuFeaturesSchema),
    core_scheduling: v.optional(CoreSchedulingModeSchema),
    profile: v.optional(CpuProfileConfigSchema),
    'x-cpuid-overrides': v.pipe(
      v.optional(v.array(CpuidOverrideSchema), []),
      v.description(
        'Experimental x86-64 common CPUID register overrides, applied in order after the selected CPU profile and before per-vCPU adjustments. The caller must ensure host compatibility.\n',
      ),
    ),
  }),
  v.metadata({ ref: 'CpusConfig' }),
)

export type CpusConfig = v.InferOutput<typeof CpusConfigSchema>

export const MemoryZoneConfigSchema = v.pipe(
  v.object({
    id: v.string(),
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    file: v.optional(v.string()),
    mergeable: v.optional(v.boolean(), false),
    shared: v.optional(v.boolean(), false),
    hugepages: v.optional(v.boolean(), false),
    hugepage_size: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    host_numa_node: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    hotplug_size: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    hotplugged_size: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    prefault: v.optional(v.boolean(), false),
    reserve: v.optional(v.pipe(v.boolean(), v.description('Defaults to the value of hugepages.'))),
  }),
  v.metadata({ ref: 'MemoryZoneConfig' }),
)

export type MemoryZoneConfig = v.InferOutput<typeof MemoryZoneConfigSchema>

export const MemoryConfigSchema = v.pipe(
  v.object({
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    hotplug_size: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    hotplugged_size: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    mergeable: v.optional(v.boolean(), false),
    hotplug_method: v.pipe(
      v.optional(v.picklist(['Acpi', 'VirtioMem']), 'VirtioMem'),
      v.description(
        'ACPI memory hotplug is deprecated and will be removed in a future release. Use VirtioMem instead.',
      ),
    ),
    shared: v.optional(v.boolean(), false),
    hugepages: v.optional(v.boolean(), false),
    hugepage_size: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    prefault: v.optional(v.boolean(), false),
    reserve: v.optional(v.pipe(v.boolean(), v.description('Defaults to the value of hugepages.'))),
    thp: v.optional(v.boolean(), true),
    zones: v.optional(v.array(MemoryZoneConfigSchema)),
  }),
  v.metadata({ ref: 'MemoryConfig' }),
)

export type MemoryConfig = v.InferOutput<typeof MemoryConfigSchema>

export const PayloadConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        firmware: v.string(),
        kernel: v.string(),
        cmdline: v.string(),
        initramfs: v.string(),
        igvm: v.string(),
        host_data: v.string(),
      }),
    ),
    v.description('Payloads to boot in guest'),
  ),
  v.metadata({ ref: 'PayloadConfig' }),
)

export type PayloadConfig = v.InferOutput<typeof PayloadConfigSchema>

export const TokenBucketSchema = v.pipe(
  v.pipe(
    v.object({
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description('The total number of tokens this bucket can hold.'),
      ),
      one_time_burst: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('The initial size of a token bucket.'),
        ),
      ),
      refill_time: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description('The amount of milliseconds it takes for the bucket to refill.'),
      ),
      burst_rate: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          v.description(
            'The peak rate in tokens per second (bytes/s for bandwidth, operations/s for ops). Enables bounded bursts.',
          ),
        ),
      ),
      burst_seconds: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          v.description(
            'The burst length in seconds, with depth equal to burst_rate times burst_seconds. Requires burst_rate and defaults to 1 when burst_rate is set.',
          ),
        ),
      ),
      burst_recharge_seconds: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          v.description(
            'The seconds to regain full burst credit from empty while idle. Requires burst_rate and defaults to burst_rate times burst_seconds divided by the sustained rate.',
          ),
        ),
      ),
    }),
    v.description(
      'A plain bucket holds _size_ tokens, refills over _refill_time_ milliseconds, and allows initial _one_time_burst_ credit that does not replenish. Available tokens can be consumed at device speed. With bounded bursts, _size_ and _refill_time_ define the sustained rate, and the full initial depth is _burst_rate_ times _burst_seconds_. A peak bucket holds _burst_rate_ tokens and refills at _burst_rate_ tokens/s; requests need both meters. This is a token-bucket envelope, not a strict per-second ceiling, and oversized requests carry debt. Optional _burst_recharge_seconds_ changes idle recharge time without increasing the rate under continuous demand.',
    ),
  ),
  v.metadata({ ref: 'TokenBucket' }),
)

export type TokenBucket = v.InferOutput<typeof TokenBucketSchema>

export const RateLimiterConfigSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ bandwidth: TokenBucketSchema, ops: TokenBucketSchema })),
    v.description(
      'Defines an IO rate limiter with independent bytes/s and ops/s limits. Limits are defined by configuring each of the _bandwidth_ and _ops_ token buckets.',
    ),
  ),
  v.metadata({ ref: 'RateLimiterConfig' }),
)

export type RateLimiterConfig = v.InferOutput<typeof RateLimiterConfigSchema>

export const RateLimitGroupConfigSchema = v.pipe(
  v.object({ id: v.string(), rate_limiter_config: RateLimiterConfigSchema }),
  v.metadata({ ref: 'RateLimitGroupConfig' }),
)

export type RateLimitGroupConfig = v.InferOutput<typeof RateLimitGroupConfigSchema>

export const IommuTypeSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['Off', 'Virtio', 'Smmuv3']), 'Off'),
    v.description('Virtual IOMMU the device is attached to.'),
  ),
  v.metadata({ ref: 'IommuType' }),
)

export type IommuType = v.InferOutput<typeof IommuTypeSchema>

export const VirtQueueAffinitySchema = v.pipe(
  v.object({
    queue_index: v.pipe(v.number(), v.integer()),
    host_cpus: v.array(v.pipe(v.number(), v.integer())),
  }),
  v.metadata({ ref: 'VirtQueueAffinity' }),
)

export type VirtQueueAffinity = v.InferOutput<typeof VirtQueueAffinitySchema>

export const ImageTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['FlatVmdk', 'FixedVhd', 'Qcow2', 'Raw', 'Vhdx', 'Unknown']),
    v.description('Unknown is only valid for vhost-user disks.'),
  ),
  v.metadata({ ref: 'ImageType' }),
)

export type ImageType = v.InferOutput<typeof ImageTypeSchema>

export const LockGranularitySchema = v.pipe(
  v.optional(v.picklist(['ByteRange', 'Full']), 'ByteRange'),
  v.metadata({ ref: 'LockGranularity' }),
)

export type LockGranularity = v.InferOutput<typeof LockGranularitySchema>

export const DiskConfigSchema = v.pipe(
  v.pipe(
    v.object({
      path: v.optional(v.string()),
      readonly: v.optional(v.boolean(), false),
      direct: v.optional(v.boolean(), false),
      iommu: v.optional(IommuTypeSchema),
      num_queues: v.optional(v.pipe(v.number(), v.integer()), 1),
      queue_size: v.optional(v.pipe(v.number(), v.integer()), 128),
      vhost_user: v.optional(v.boolean(), false),
      vhost_socket: v.optional(v.string()),
      rate_limiter_config: v.optional(RateLimiterConfigSchema),
      pci_segment: v.optional(v.pipe(v.number(), v.integer())),
      pci_device_id: v.optional(v.pipe(v.number(), v.integer())),
      id: v.optional(v.string()),
      serial: v.optional(v.string()),
      rate_limit_group: v.optional(v.string()),
      queue_affinity: v.optional(v.array(VirtQueueAffinitySchema)),
      backing_files: v.optional(v.boolean(), false),
      sparse: v.optional(v.boolean(), true),
      image_type: v.optional(ImageTypeSchema),
      lock_granularity: v.optional(LockGranularitySchema),
      guest_block_size: v.optional(v.pipe(v.number(), v.integer())),
    }),
    v.description('image_type is required unless vhost_user is true.'),
  ),
  v.metadata({ ref: 'DiskConfig' }),
)

export type DiskConfig = v.InferOutput<typeof DiskConfigSchema>

export const NetConfigSchema = v.pipe(
  v.object({
    tap: v.optional(v.string()),
    ip: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'IPv4 or IPv6 address. If omitted, no address is assigned to the TAP device.',
        ),
      ),
    ),
    mask: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Must be a valid IPv4 netmask if ip is an IPv4 address or a valid IPv6 netmask if ip is an IPv6 address.',
        ),
      ),
    ),
    mac: v.optional(v.string()),
    host_mac: v.optional(v.string()),
    mtu: v.optional(v.pipe(v.number(), v.integer())),
    iommu: v.optional(IommuTypeSchema),
    num_queues: v.optional(v.pipe(v.number(), v.integer()), 2),
    queue_size: v.optional(v.pipe(v.number(), v.integer()), 256),
    vhost_user: v.optional(v.boolean(), false),
    vhost_socket: v.optional(v.string()),
    vhost_mode: v.optional(v.picklist(['Client', 'Server']), 'Client'),
    id: v.optional(v.string()),
    pci_segment: v.optional(v.pipe(v.number(), v.integer())),
    pci_device_id: v.optional(v.pipe(v.number(), v.integer())),
    rate_limiter_config: v.optional(RateLimiterConfigSchema),
    offload_tso: v.optional(v.boolean(), false),
    offload_ufo: v.optional(v.boolean(), false),
    offload_csum: v.optional(v.boolean(), false),
  }),
  v.metadata({ ref: 'NetConfig' }),
)

export type NetConfig = v.InferOutput<typeof NetConfigSchema>

export const RngConfigSchema = v.pipe(
  v.object({
    id: v.optional(v.string()),
    pci_segment: v.optional(v.pipe(v.number(), v.integer())),
    pci_device_id: v.optional(v.pipe(v.number(), v.integer())),
    iommu: v.optional(IommuTypeSchema),
    src: v.string(),
  }),
  v.metadata({ ref: 'RngConfig' }),
)

export type RngConfig = v.InferOutput<typeof RngConfigSchema>

export const BalloonConfigSchema = v.pipe(
  v.object({
    id: v.optional(v.string()),
    pci_segment: v.optional(v.pipe(v.number(), v.integer())),
    pci_device_id: v.optional(v.pipe(v.number(), v.integer())),
    iommu: v.optional(IommuTypeSchema),
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    deflate_on_oom: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Deflate balloon when the guest is under memory pressure.'),
    ),
    free_page_reporting: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Enable guest to report free pages.'),
    ),
  }),
  v.metadata({ ref: 'BalloonConfig' }),
)

export type BalloonConfig = v.InferOutput<typeof BalloonConfigSchema>

export const FsConfigSchema = v.pipe(
  v.object({
    tag: v.string(),
    socket: v.string(),
    num_queues: v.optional(v.pipe(v.number(), v.integer()), 1),
    queue_size: v.optional(v.pipe(v.number(), v.integer()), 1024),
    pci_segment: v.optional(v.pipe(v.number(), v.integer())),
    pci_device_id: v.optional(v.pipe(v.number(), v.integer())),
    id: v.optional(v.string()),
  }),
  v.metadata({ ref: 'FsConfig' }),
)

export type FsConfig = v.InferOutput<typeof FsConfigSchema>

export const GenericVhostUserConfigSchema = v.pipe(
  v.object({
    socket: v.string(),
    queue_sizes: v.array(v.pipe(v.number(), v.integer())),
    pci_segment: v.optional(v.pipe(v.number(), v.integer())),
    pci_device_id: v.optional(v.pipe(v.number(), v.integer())),
    id: v.optional(v.string()),
    device_type: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
  }),
  v.metadata({ ref: 'GenericVhostUserConfig' }),
)

export type GenericVhostUserConfig = v.InferOutput<typeof GenericVhostUserConfigSchema>

export const PmemConfigSchema = v.pipe(
  v.object({
    file: v.string(),
    size: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    iommu: v.optional(IommuTypeSchema),
    discard_writes: v.optional(v.boolean(), false),
    readonly: v.optional(v.boolean(), false),
    pci_segment: v.optional(v.pipe(v.number(), v.integer())),
    pci_device_id: v.optional(v.pipe(v.number(), v.integer())),
    id: v.optional(v.string()),
  }),
  v.metadata({ ref: 'PmemConfig' }),
)

export type PmemConfig = v.InferOutput<typeof PmemConfigSchema>

export const TcpConsoleConfigSchema = v.pipe(
  v.strictObject({
    address: v.pipe(
      v.string(),
      v.description(
        'Loopback IPv4 or IPv6 literal and a nonzero port.\nIPv6 addresses must be enclosed in brackets.\nHostnames are not accepted.\n',
      ),
      v.metadata({ examples: ['127.0.0.1:4444'] }),
    ),
    server: v.pipe(
      v.optional(v.literal(true), true),
      v.description('Only server mode is supported.'),
    ),
  }),
  v.metadata({ ref: 'TcpConsoleConfig' }),
)

export type TcpConsoleConfig = v.InferOutput<typeof TcpConsoleConfigSchema>

export const ConsoleModeSchema = v.pipe(
  v.picklist(['Off', 'Pty', 'Tty', 'File', 'Socket', 'Tcp', 'Null']),
  v.metadata({ ref: 'ConsoleMode' }),
)

export type ConsoleMode = v.InferOutput<typeof ConsoleModeSchema>

export const SerialConfigSchema = v.pipe(
  v.object({
    file: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Required if `mode` is `File`. For `Pty`, it holds the path of the\nPTY once the device has been created.\n',
        ),
      ),
    ),
    socket: v.optional(v.pipe(v.string(), v.description('Required if `mode` is `Socket`.'))),
    tcp: v.optional(v.pipe(TcpConsoleConfigSchema, v.description('Required if `mode` is `Tcp`.'))),
    mode: ConsoleModeSchema,
  }),
  v.metadata({ ref: 'SerialConfig' }),
)

export type SerialConfig = v.InferOutput<typeof SerialConfigSchema>

export const ConsoleConfigSchema = v.pipe(
  v.object({
    file: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Required if `mode` is `File`. For `Pty`, it holds the path of the\nPTY once the device has been created.\n',
        ),
      ),
    ),
    socket: v.optional(v.pipe(v.string(), v.description('Required if `mode` is `Socket`.'))),
    tcp: v.optional(v.pipe(TcpConsoleConfigSchema, v.description('Required if `mode` is `Tcp`.'))),
    mode: ConsoleModeSchema,
    iommu: v.optional(IommuTypeSchema),
    id: v.optional(v.string()),
    pci_segment: v.optional(v.pipe(v.number(), v.integer())),
    pci_device_id: v.optional(v.pipe(v.number(), v.integer())),
  }),
  v.metadata({ ref: 'ConsoleConfig' }),
)

export type ConsoleConfig = v.InferOutput<typeof ConsoleConfigSchema>

export const DebugConsoleConfigSchema = v.pipe(
  v.object({
    file: v.optional(v.pipe(v.string(), v.description('Required if `mode` is `File`.'))),
    mode: v.picklist(['Off', 'Tty', 'File', 'Null']),
    iobase: v.optional(v.pipe(v.number(), v.integer())),
  }),
  v.metadata({ ref: 'DebugConsoleConfig' }),
)

export type DebugConsoleConfig = v.InferOutput<typeof DebugConsoleConfigSchema>

export const DeviceConfigSchema = v.pipe(
  v.partial(
    v.object({
      path: v.pipe(
        v.string(),
        v.description(
          'Sysfs path of the VFIO device. Exactly one of `path` or an\nexternally-opened cdev FD must be supplied; an FD is passed\nout of band via SCM_RIGHTS on the UNIX domain socket, never\nin this body.\n',
        ),
      ),
      iommu: IommuTypeSchema,
      pci_segment: v.pipe(v.number(), v.integer()),
      pci_device_id: v.pipe(v.number(), v.integer()),
      id: v.string(),
      x_nv_gpudirect_clique: v.pipe(v.number(), v.integer()),
      x_exclude_mmap_bars: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'DeviceConfig' }),
)

export type DeviceConfig = v.InferOutput<typeof DeviceConfigSchema>

export const UserDeviceConfigSchema = v.pipe(
  v.object({
    socket: v.string(),
    id: v.optional(v.string()),
    pci_segment: v.optional(v.pipe(v.number(), v.integer())),
    pci_device_id: v.optional(v.pipe(v.number(), v.integer())),
  }),
  v.metadata({ ref: 'UserDeviceConfig' }),
)

export type UserDeviceConfig = v.InferOutput<typeof UserDeviceConfigSchema>

export const VdpaConfigSchema = v.pipe(
  v.object({
    path: v.string(),
    num_queues: v.optional(v.pipe(v.number(), v.integer()), 1),
    iommu: v.optional(IommuTypeSchema),
    pci_segment: v.optional(v.pipe(v.number(), v.integer())),
    pci_device_id: v.optional(v.pipe(v.number(), v.integer())),
    id: v.optional(v.string()),
  }),
  v.metadata({ ref: 'VdpaConfig' }),
)

export type VdpaConfig = v.InferOutput<typeof VdpaConfigSchema>

export const VsockConfigSchema = v.pipe(
  v.object({
    cid: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(3n),
        v.maxValue(4294967294n),
      ),
      v.description('Guest Vsock CID'),
    ),
    socket: v.pipe(
      v.string(),
      v.description('Path to UNIX domain socket, used to proxy vsock connections.'),
    ),
    socket_type: v.pipe(
      v.optional(v.picklist(['Stream', 'SeqPacket']), 'Stream'),
      v.description('UNIX listener socket type for host initiated connections.'),
    ),
    iommu: v.optional(IommuTypeSchema),
    pci_segment: v.optional(v.pipe(v.number(), v.integer())),
    pci_device_id: v.optional(v.pipe(v.number(), v.integer())),
    id: v.optional(v.string()),
  }),
  v.metadata({ ref: 'VsockConfig' }),
)

export type VsockConfig = v.InferOutput<typeof VsockConfigSchema>

export const NumaDistanceSchema = v.pipe(
  v.object({
    destination: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    distance: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'NumaDistance' }),
)

export type NumaDistance = v.InferOutput<typeof NumaDistanceSchema>

export const NumaConfigSchema = v.pipe(
  v.object({
    guest_numa_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    cpus: v.optional(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    distances: v.optional(v.array(NumaDistanceSchema)),
    memory_zones: v.optional(v.array(v.string())),
    pci_segments: v.optional(v.array(v.pipe(v.number(), v.integer()))),
    device_id: v.optional(v.string()),
  }),
  v.metadata({ ref: 'NumaConfig' }),
)

export type NumaConfig = v.InferOutput<typeof NumaConfigSchema>

export const RtcConfigSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      pci_segment: v.pipe(v.number(), v.integer()),
      pci_device_id: v.pipe(v.number(), v.integer()),
      iommu: IommuTypeSchema,
    }),
  ),
  v.metadata({ ref: 'RtcConfig' }),
)

export type RtcConfig = v.InferOutput<typeof RtcConfigSchema>

export const PciSegmentConfigSchema = v.pipe(
  v.object({
    pci_segment: v.optional(v.pipe(v.number(), v.integer()), 0),
    mmio32_aperture_weight: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    mmio64_aperture_weight: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
  v.metadata({ ref: 'PciSegmentConfig' }),
)

export type PciSegmentConfig = v.InferOutput<typeof PciSegmentConfigSchema>

export const PlatformConfigSchema = v.pipe(
  v.object({
    num_pci_segments: v.optional(v.pipe(v.number(), v.integer())),
    iommu_segments: v.optional(v.array(v.pipe(v.number(), v.integer()))),
    iommu_address_width_bits: v.optional(v.pipe(v.number(), v.integer())),
    system_serial_number: v.optional(v.string()),
    system_uuid: v.optional(v.string()),
    oem_strings: v.optional(v.array(v.string())),
    system_manufacturer: v.optional(v.string()),
    system_product_name: v.optional(v.string()),
    system_version: v.optional(v.string()),
    system_family: v.optional(v.string()),
    system_sku_number: v.optional(v.string()),
    chassis_asset_tag: v.optional(v.string()),
    sev_snp: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Set vm_type to SevSnp to enable SEV-SNP.'),
      v.metadata({ deprecated: true }),
    ),
    iommufd: v.optional(v.boolean(), true),
    vfio_p2p_dma: v.optional(v.boolean(), true),
    vm_type: v.optional(v.picklist(['Default', 'SevSnp'])),
  }),
  v.metadata({ ref: 'PlatformConfig' }),
)

export type PlatformConfig = v.InferOutput<typeof PlatformConfigSchema>

export const TpmConfigSchema = v.pipe(
  v.object({ socket: v.string() }),
  v.metadata({ ref: 'TpmConfig' }),
)

export type TpmConfig = v.InferOutput<typeof TpmConfigSchema>

export const LandlockConfigSchema = v.pipe(
  v.object({ path: v.string(), access: v.string() }),
  v.metadata({ ref: 'LandlockConfig' }),
)

export type LandlockConfig = v.InferOutput<typeof LandlockConfigSchema>

export const VmConfigSchema = v.pipe(
  v.pipe(
    v.object({
      cpus: v.optional(CpusConfigSchema),
      memory: v.optional(MemoryConfigSchema),
      payload: PayloadConfigSchema,
      rate_limit_groups: v.optional(v.array(RateLimitGroupConfigSchema)),
      disks: v.optional(v.array(DiskConfigSchema)),
      net: v.optional(v.array(NetConfigSchema)),
      rng: v.optional(RngConfigSchema),
      balloon: v.optional(BalloonConfigSchema),
      fs: v.optional(v.array(FsConfigSchema)),
      generic_vhost_user: v.optional(v.array(GenericVhostUserConfigSchema)),
      pmem: v.optional(v.array(PmemConfigSchema)),
      serial: v.optional(SerialConfigSchema),
      console: v.optional(ConsoleConfigSchema),
      debug_console: v.optional(DebugConsoleConfigSchema),
      devices: v.optional(v.array(DeviceConfigSchema)),
      user_devices: v.optional(v.array(UserDeviceConfigSchema)),
      vdpa: v.optional(v.array(VdpaConfigSchema)),
      vsock: v.optional(VsockConfigSchema),
      numa: v.optional(v.array(NumaConfigSchema)),
      watchdog: v.optional(v.boolean(), false),
      rtc: v.optional(RtcConfigSchema),
      pvpanic: v.optional(v.boolean(), false),
      pci_segments: v.optional(v.array(PciSegmentConfigSchema)),
      platform: v.optional(PlatformConfigSchema),
      tpm: v.optional(TpmConfigSchema),
      landlock_enable: v.optional(v.boolean(), false),
      landlock_rules: v.optional(v.array(LandlockConfigSchema)),
    }),
    v.description('Virtual machine configuration'),
  ),
  v.metadata({ ref: 'VmConfig' }),
)

export type VmConfig = v.InferOutput<typeof VmConfigSchema>

export const DeviceNodeSchema = v.pipe(
  v.object({
    id: v.string(),
    resources: v.array(v.object({})),
    parent: v.optional(v.string()),
    children: v.array(v.string()),
    pci_bdf: v.optional(v.string()),
  }),
  v.metadata({ ref: 'DeviceNode' }),
)

export type DeviceNode = v.InferOutput<typeof DeviceNodeSchema>

export const VmInfoSchema = v.pipe(
  v.pipe(
    v.object({
      config: VmConfigSchema,
      state: VmStateSchema,
      memory_actual_size: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      device_tree: v.optional(v.record(v.string(), DeviceNodeSchema)),
    }),
    v.description('Virtual Machine information'),
  ),
  v.metadata({ ref: 'VmInfo' }),
)

export type VmInfo = v.InferOutput<typeof VmInfoSchema>

export const VmCountersSchema = v.pipe(
  v.record(
    v.string(),
    v.pipe(
      v.looseObject({
        device_type: v.pipe(
          v.string(),
          v.description('The virtio device type, such as block or net'),
        ),
      }),
      v.check((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['device_type'].includes(key) ||
            v.safeParse(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(0n),
                v.maxValue(18446744073709551615n),
              ),
              value,
            ).success,
        ),
      ),
    ),
  ),
  v.metadata({ ref: 'VmCounters' }),
)

export type VmCounters = v.InferOutput<typeof VmCountersSchema>

export const BalloonStatsSchema = v.pipe(
  v.partial(
    v.object({
      swap_in: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Memory swapped into the guest in bytes'),
      ),
      swap_out: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Memory swapped out by the guest in bytes'),
      ),
      major_faults: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of major page faults'),
      ),
      minor_faults: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of minor page faults'),
      ),
      free_memory: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unused guest memory in bytes'),
      ),
      total_memory: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Total guest memory in bytes'),
      ),
      available_memory: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Guest memory available without swapping in bytes'),
      ),
      disk_caches: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Reclaimable guest disk caches in bytes'),
      ),
      hugetlb_allocations: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of successful hugetlb allocations'),
      ),
      hugetlb_failures: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of failed hugetlb allocations'),
      ),
      oom_kills: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of guest OOM kills reported by Linux'),
      ),
      alloc_stalls: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of guest memory allocation stalls reported by Linux'),
      ),
      async_scans: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Memory scanned asynchronously by Linux in bytes'),
      ),
      direct_scans: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Memory scanned directly by Linux in bytes'),
      ),
      async_reclaims: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Memory reclaimed asynchronously by Linux in bytes'),
      ),
      direct_reclaims: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Memory reclaimed directly by Linux in bytes'),
      ),
    }),
  ),
  v.metadata({ ref: 'BalloonStats' }),
)

export type BalloonStats = v.InferOutput<typeof BalloonStatsSchema>

export const BalloonStatsResponseSchema = v.pipe(
  v.object({
    balloon_actual: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Current balloon size in bytes'),
    ),
    last_update: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Host UNIX timestamp in milliseconds when statistics were last updated, or zero before the first sample',
      ),
    ),
    stats: BalloonStatsSchema,
  }),
  v.metadata({ ref: 'BalloonStatsResponse' }),
)

export type BalloonStatsResponse = v.InferOutput<typeof BalloonStatsResponseSchema>

export const PciDeviceInfoSchema = v.pipe(
  v.pipe(
    v.object({ id: v.string(), bdf: v.string() }),
    v.description('Information about a PCI device'),
  ),
  v.metadata({ ref: 'PciDeviceInfo' }),
)

export type PciDeviceInfo = v.InferOutput<typeof PciDeviceInfoSchema>

export const VmResizeSchema = v.pipe(
  v.partial(
    v.object({
      desired_vcpus: v.pipe(v.number(), v.integer(), v.minValue(1)),
      desired_ram: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('desired memory ram in bytes'),
      ),
      desired_balloon: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('desired balloon size in bytes'),
      ),
    }),
  ),
  v.metadata({ ref: 'VmResize' }),
)

export type VmResize = v.InferOutput<typeof VmResizeSchema>

export const VmResizeDiskSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('disk identifier')),
    desired_size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('desired disk size in bytes'),
    ),
  }),
  v.metadata({ ref: 'VmResizeDisk' }),
)

export type VmResizeDisk = v.InferOutput<typeof VmResizeDiskSchema>

export const VmResizeZoneSchema = v.pipe(
  v.object({
    id: v.string(),
    desired_ram: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('desired memory zone size in bytes'),
    ),
  }),
  v.metadata({ ref: 'VmResizeZone' }),
)

export type VmResizeZone = v.InferOutput<typeof VmResizeZoneSchema>

export const VmRemoveDeviceSchema = v.pipe(
  v.object({ id: v.string() }),
  v.metadata({ ref: 'VmRemoveDevice' }),
)

export type VmRemoveDevice = v.InferOutput<typeof VmRemoveDeviceSchema>

export const SnapshotModeSchema = v.pipe(
  v.optional(v.picklist(['Full', 'Delta']), 'Full'),
  v.metadata({ ref: 'SnapshotMode' }),
)

export type SnapshotMode = v.InferOutput<typeof SnapshotModeSchema>

export const VmSnapshotConfigSchema = v.pipe(
  v.object({ destination_url: v.string(), mode: v.optional(SnapshotModeSchema) }),
  v.metadata({ ref: 'VmSnapshotConfig' }),
)

export type VmSnapshotConfig = v.InferOutput<typeof VmSnapshotConfigSchema>

export const VmCoredumpDataSchema = v.pipe(
  v.object({ destination_url: v.string() }),
  v.metadata({ ref: 'VmCoredumpData' }),
)

export type VmCoredumpData = v.InferOutput<typeof VmCoredumpDataSchema>

export const SnapshotClockModeSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['Advance', 'Preserve']), 'Advance'),
    v.description(
      'Whether to advance the guest clock by elapsed wall time when supported (Advance) or restore it without that adjustment (Preserve).\n',
    ),
  ),
  v.metadata({ ref: 'SnapshotClockMode' }),
)

export type SnapshotClockMode = v.InferOutput<typeof SnapshotClockModeSchema>

export const MemoryRestoreModeSchema = v.pipe(
  v.optional(
    v.picklist(['Copy', 'OnDemand', 'OnDemandNoBackgroundFetchPages', 'CopyOnWrite']),
    'Copy',
  ),
  v.metadata({ ref: 'MemoryRestoreMode' }),
)

export type MemoryRestoreMode = v.InferOutput<typeof MemoryRestoreModeSchema>

export const ExternalFdDeviceIdSchema = v.pipe(
  v.object({ id: v.string() }),
  v.metadata({ ref: 'ExternalFdDeviceId' }),
)

export type ExternalFdDeviceId = v.InferOutput<typeof ExternalFdDeviceIdSchema>

export const ExternalFdNetTargetSchema = v.pipe(
  v.object({ Net: ExternalFdDeviceIdSchema }),
  v.metadata({ ref: 'ExternalFdNetTarget' }),
)

export type ExternalFdNetTarget = v.InferOutput<typeof ExternalFdNetTargetSchema>

export const ExternalFdVfioTargetSchema = v.pipe(
  v.object({ Vfio: ExternalFdDeviceIdSchema }),
  v.metadata({ ref: 'ExternalFdVfioTarget' }),
)

export type ExternalFdVfioTarget = v.InferOutput<typeof ExternalFdVfioTargetSchema>

export const ExternalFdDeviceTargetSchema = v.pipe(
  v.union([ExternalFdNetTargetSchema, ExternalFdVfioTargetSchema]),
  v.metadata({ ref: 'ExternalFdDeviceTarget' }),
)

export type ExternalFdDeviceTarget = v.InferOutput<typeof ExternalFdDeviceTargetSchema>

export const ExternalFdVmTargetSchema = v.pipe(
  v.literal('Iommu'),
  v.metadata({ ref: 'ExternalFdVmTarget' }),
)

export type ExternalFdVmTarget = v.InferOutput<typeof ExternalFdVmTargetSchema>

export const ExternalFdTargetSchema = v.pipe(
  v.union([ExternalFdDeviceTargetSchema, ExternalFdVmTargetSchema]),
  v.metadata({ ref: 'ExternalFdTarget' }),
)

export type ExternalFdTarget = v.InferOutput<typeof ExternalFdTargetSchema>

export const RestoredNetConfigSchema = v.pipe(
  v.object({
    id: v.string(),
    num_fds: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
      0n,
    ),
    fds: v.optional(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description('Descriptor numbers in JSON are ignored; use SCM_RIGHTS.'),
      ),
    ),
  }),
  v.metadata({ ref: 'RestoredNetConfig' }),
)

export type RestoredNetConfig = v.InferOutput<typeof RestoredNetConfigSchema>

export const RestoredVfioConfigSchema = v.pipe(
  v.object({
    id: v.string(),
    fd: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The descriptor number in JSON is ignored; use SCM_RIGHTS.'),
      ),
    ),
  }),
  v.metadata({ ref: 'RestoredVfioConfig' }),
)

export type RestoredVfioConfig = v.InferOutput<typeof RestoredVfioConfigSchema>

export const VmMemoryZoneUpdateDataSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.minCodePoints(1)),
    host_numa_node: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(4294967295),
      v.minValue(0),
    ),
  }),
  v.metadata({ ref: 'VmMemoryZoneUpdateData' }),
)

export type VmMemoryZoneUpdateData = v.InferOutput<typeof VmMemoryZoneUpdateDataSchema>

export const RestoreConfigSchema = v.pipe(
  v.object({
    source_url: v.string(),
    prefault: v.optional(v.boolean()),
    memory_restore_mode: v.optional(MemoryRestoreModeSchema),
    net_fds: v.optional(
      v.pipe(
        v.array(RestoredNetConfigSchema),
        v.description('Deprecated: use external_fds with Net targets instead.\n'),
        v.metadata({ deprecated: true }),
      ),
    ),
    vfio_fds: v.optional(
      v.pipe(
        v.array(RestoredVfioConfigSchema),
        v.description('Deprecated: use external_fds with Vfio targets instead.\n'),
        v.metadata({ deprecated: true }),
      ),
    ),
    iommufd_fd: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Deprecated: use external_fds with an Iommu target instead.\n'),
        v.metadata({ deprecated: true }),
      ),
    ),
    resume: v.optional(v.boolean()),
    clock_restore_mode: v.optional(SnapshotClockModeSchema),
    zone_updates: v.optional(v.array(VmMemoryZoneUpdateDataSchema)),
    serial: v.optional(
      v.pipe(
        SerialConfigSchema,
        v.description('New output of the serial console, in the mode of the snapshot.'),
      ),
    ),
    console: v.optional(
      v.pipe(
        SerialConfigSchema,
        v.description('New output of the virtio console, in the mode of the snapshot.'),
      ),
    ),
    external_fds: v.optional(
      v.pipe(
        v.array(
          v.object({
            target: ExternalFdTargetSchema,
            expected_fds: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(0n),
                v.maxValue(18446744073709551615n),
              ),
              v.description('Number of file descriptors expected for this entry.'),
            ),
          }),
        ),
        v.description(
          'File descriptor entries and counts. The corresponding descriptors must be supplied out of band via SCM_RIGHTS on the API UNIX socket. Do not combine external_fds with legacy FD fields.\n',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'RestoreConfig' }),
)

export type RestoreConfig = v.InferOutput<typeof RestoreConfigSchema>

export const ReceiveMigrationDataSchema = v.pipe(
  v.object({
    receiver_url: v.string(),
    clock_restore_mode: v.optional(SnapshotClockModeSchema),
    vfio_fds: v.optional(
      v.pipe(
        v.array(RestoredVfioConfigSchema),
        v.description('Deprecated: use external_fds with Vfio targets instead.\n'),
        v.metadata({ deprecated: true }),
      ),
    ),
    iommufd_fd: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Deprecated: use external_fds with an Iommu target instead.\n'),
        v.metadata({ deprecated: true }),
      ),
    ),
    tls_dir: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Directory containing the TLS server certificate (server-cert.pem), the TLS server key (server-key.pem), and the client TLS root CA certificate (ca-cert.pem). TLS is only supported with tcp:<host>:<port> receiver URLs. Recommended for all TCP migrations. Omitting it is only intended for development and testing, as TCP migration is then unencrypted and unauthenticated.\n',
        ),
      ),
    ),
    zone_updates: v.optional(v.array(VmMemoryZoneUpdateDataSchema)),
    background_fetch_pages: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Enable the background thread for faulting all remaining pages.'),
    ),
    serial: v.optional(
      v.pipe(
        SerialConfigSchema,
        v.description('New output of the serial console, in the mode of the source VM.'),
      ),
    ),
    console: v.optional(
      v.pipe(
        SerialConfigSchema,
        v.description('New output of the virtio console, in the mode of the source VM.'),
      ),
    ),
    external_fds: v.optional(
      v.pipe(
        v.array(
          v.object({
            target: ExternalFdTargetSchema,
            expected_fds: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(0n),
                v.maxValue(18446744073709551615n),
              ),
              v.description('Number of file descriptors expected for this entry.'),
            ),
          }),
        ),
        v.description(
          'File descriptor entries and counts. The corresponding descriptors must be supplied out of band via SCM_RIGHTS on the API UNIX socket. Do not combine external_fds with legacy FD fields.\n',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ReceiveMigrationData' }),
)

export type ReceiveMigrationData = v.InferOutput<typeof ReceiveMigrationDataSchema>

export const MigrationModeSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['MemFDs', 'Precopy', 'Postcopy']), 'Precopy'),
    v.description(
      'Memory transfer mode. MemFDs passes the guest memory backing file descriptors to the destination over a UNIX socket. MemFDs requires every guest memory region to use shared memory or hugepage backing. Precopy transfers all guest memory before the destination resumes. Postcopy resumes the destination first and faults guest pages in on demand.\n',
    ),
  ),
  v.metadata({ ref: 'MigrationMode' }),
)

export type MigrationMode = v.InferOutput<typeof MigrationModeSchema>

export const TimeoutStrategySchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['Cancel', 'Ignore']), 'Cancel'),
    v.description(
      'The strategy to apply when the migration timeout is reached. Cancel will abort the migration and keep the VM running on the source. Ignore will proceed with the migration regardless of the downtime requirement.\n',
    ),
  ),
  v.metadata({ ref: 'TimeoutStrategy' }),
)

export type TimeoutStrategy = v.InferOutput<typeof TimeoutStrategySchema>

export const SendMigrationDataSchema = v.pipe(
  v.object({
    destination_url: v.string(),
    local: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Deprecated: set memory_mode to "MemFDs" instead. If true, the request is treated as if memory_mode were "MemFDs".\n',
      ),
      v.metadata({ deprecated: true }),
    ),
    preserve_source: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Keep the source VM alive in a paused state after migration completes. This is only supported when memory_mode is "MemFDs" or the deprecated local property is true.\n',
      ),
    ),
    downtime_ms: v.pipe(
      v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        300n,
      ),
      v.description(
        'The maximum downtime the migration aims for, in milliseconds. Defaults to 300ms.\n',
      ),
    ),
    timeout_s: v.pipe(
      v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        3600n,
      ),
      v.description(
        'The timeout for the migration (maximum total duration), in seconds. Defaults to 3600s (one hour).\n',
      ),
    ),
    timeout_strategy: v.optional(TimeoutStrategySchema),
    connections: v.pipe(
      v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(128n),
        ),
        1n,
      ),
      v.description(
        'The number of parallel TCP connections to use for migration. Must be between 1 and 128. Multiple connections are not supported with UNIX domain socket migration.\n',
      ),
    ),
    tls_dir: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Directory containing the TLS root CA certificate (ca-cert.pem), the TLS client certificate (client-cert.pem), and TLS client key (client-key.pem). TLS is only supported with tcp:<host>:<port> destination URLs. Recommended for all TCP migrations. Omitting it is only intended for development and testing, as TCP migration is then unencrypted and unauthenticated.\n',
        ),
      ),
    ),
    memory_mode: v.optional(MigrationModeSchema),
  }),
  v.metadata({ ref: 'SendMigrationData' }),
)

export type SendMigrationData = v.InferOutput<typeof SendMigrationDataSchema>

export const VmAddUserDeviceSchema = v.pipe(
  v.object({
    socket: v.string(),
    pci_segment: v.optional(v.pipe(v.number(), v.integer())),
    pci_device_id: v.optional(v.pipe(v.number(), v.integer())),
    id: v.optional(v.string()),
  }),
  v.metadata({ ref: 'VmAddUserDevice' }),
)

export type VmAddUserDevice = v.InferOutput<typeof VmAddUserDeviceSchema>
