import { Type, type Static } from 'typebox'

export const VmmPingResponseSchema = Type.Object(
  {
    build_version: Type.String(),
    version: Type.String(),
    pid: Type.Integer(),
    features: Type.Array(Type.String()),
  },
  { ref: 'VmmPingResponse', description: 'Virtual Machine Monitor information' },
)

export type VmmPingResponse = Static<typeof VmmPingResponseSchema>

export const VmStateSchema = Type.Union(
  [
    Type.Literal('Created'),
    Type.Literal('Running'),
    Type.Literal('Shutdown'),
    Type.Literal('Paused'),
    Type.Literal('BreakPoint'),
  ],
  { ref: 'VmState' },
)

export type VmState = Static<typeof VmStateSchema>

export const CpuTopologySchema = Type.Object(
  {
    threads_per_core: Type.Integer(),
    cores_per_die: Type.Integer(),
    dies_per_package: Type.Integer(),
    packages: Type.Integer(),
  },
  { ref: 'CpuTopology' },
)

export type CpuTopology = Static<typeof CpuTopologySchema>

export const CpuAffinitySchema = Type.Object(
  { vcpu: Type.Integer(), host_cpus: Type.Array(Type.Integer()) },
  { ref: 'CpuAffinity' },
)

export type CpuAffinity = Static<typeof CpuAffinitySchema>

export const CpuFeaturesSchema = Type.Object(
  { amx: Type.Optional(Type.Boolean()) },
  { ref: 'CpuFeatures' },
)

export type CpuFeatures = Static<typeof CpuFeaturesSchema>

export const CoreSchedulingModeSchema = Type.Optional(
  Type.Union([Type.Literal('Vm'), Type.Literal('Vcpu'), Type.Literal('Off')], {
    ref: 'CoreSchedulingMode',
    default: 'Vm',
  }),
)

export type CoreSchedulingMode = Static<typeof CoreSchedulingModeSchema>

export const CpuProfileConfigSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('Host'),
      Type.Object(
        {
          File: Type.String({
            description:
              'Path to a JSON CPU profile on the VMM host. The file must remain available with unchanged contents for reboot and restore, including at a migration destination.',
          }),
        },
        { additionalProperties: false },
      ),
    ],
    {
      ref: 'CpuProfileConfig',
      description:
        'CPU profile. File selects a JSON profile by path and is supported on x86-64 with KVM. Other platforms support Host only.',
      default: 'Host',
    },
  ),
)

export type CpuProfileConfig = Static<typeof CpuProfileConfigSchema>

export const CpuidValueSchema = Type.String({
  ref: 'CpuidValue',
  pattern: '^0x[0-9a-fA-F]{1,8}$',
  description: 'Unsigned 32-bit value encoded as a 0x-prefixed hex string.',
})

export type CpuidValue = Static<typeof CpuidValueSchema>

export const CpuidOverrideSchema = Type.Object(
  {
    leaf: CpuidValueSchema,
    subleaf: CpuidValueSchema,
    eax: CpuidValueSchema,
    ebx: CpuidValueSchema,
    ecx: CpuidValueSchema,
    edx: CpuidValueSchema,
  },
  { ref: 'CpuidOverride' },
)

export type CpuidOverride = Static<typeof CpuidOverrideSchema>

export const CpusConfigSchema = Type.Object(
  {
    boot_vcpus: Type.Integer({ minimum: 1 }),
    max_vcpus: Type.Integer({ minimum: 1 }),
    topology: Type.Optional(CpuTopologySchema),
    kvm_hyperv: Type.Optional(Type.Boolean({ default: false })),
    kvm_hint_realtime: Type.Optional(
      Type.Boolean({
        description: 'Advertise KVM_HINTS_REALTIME to the guest (x86-64 with KVM only)',
        default: false,
      }),
    ),
    max_phys_bits: Type.Optional(Type.Integer()),
    nested: Type.Optional(Type.Boolean({ default: false })),
    affinity: Type.Optional(Type.Array(CpuAffinitySchema)),
    features: Type.Optional(CpuFeaturesSchema),
    core_scheduling: Type.Optional(CoreSchedulingModeSchema),
    profile: Type.Optional(CpuProfileConfigSchema),
    'x-cpuid-overrides': Type.Optional(
      Type.Array(CpuidOverrideSchema, {
        description:
          'Experimental x86-64 common CPUID register overrides, applied in order after the selected CPU profile and before per-vCPU adjustments. The caller must ensure host compatibility.\n',
        default: [],
      }),
    ),
  },
  { ref: 'CpusConfig' },
)

export type CpusConfig = Static<typeof CpusConfigSchema>

export const MemoryZoneConfigSchema = Type.Object(
  {
    id: Type.String(),
    size: Type.Integer(),
    file: Type.Optional(Type.String()),
    mergeable: Type.Optional(Type.Boolean({ default: false })),
    shared: Type.Optional(Type.Boolean({ default: false })),
    hugepages: Type.Optional(Type.Boolean({ default: false })),
    hugepage_size: Type.Optional(Type.Integer()),
    host_numa_node: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    hotplug_size: Type.Optional(Type.Integer()),
    hotplugged_size: Type.Optional(Type.Integer()),
    prefault: Type.Optional(Type.Boolean({ default: false })),
    reserve: Type.Optional(Type.Boolean({ description: 'Defaults to the value of hugepages.' })),
  },
  { ref: 'MemoryZoneConfig' },
)

export type MemoryZoneConfig = Static<typeof MemoryZoneConfigSchema>

export const MemoryConfigSchema = Type.Object(
  {
    size: Type.Integer(),
    hotplug_size: Type.Optional(Type.Integer()),
    hotplugged_size: Type.Optional(Type.Integer()),
    mergeable: Type.Optional(Type.Boolean({ default: false })),
    hotplug_method: Type.Optional(
      Type.Union([Type.Literal('Acpi'), Type.Literal('VirtioMem')], {
        description:
          'ACPI memory hotplug is deprecated and will be removed in a future release. Use VirtioMem instead.',
        default: 'VirtioMem',
      }),
    ),
    shared: Type.Optional(Type.Boolean({ default: false })),
    hugepages: Type.Optional(Type.Boolean({ default: false })),
    hugepage_size: Type.Optional(Type.Integer()),
    prefault: Type.Optional(Type.Boolean({ default: false })),
    reserve: Type.Optional(Type.Boolean({ description: 'Defaults to the value of hugepages.' })),
    thp: Type.Optional(Type.Boolean({ default: true })),
    zones: Type.Optional(Type.Array(MemoryZoneConfigSchema)),
  },
  { ref: 'MemoryConfig' },
)

export type MemoryConfig = Static<typeof MemoryConfigSchema>

export const PayloadConfigSchema = Type.Object(
  {
    firmware: Type.Optional(Type.String()),
    kernel: Type.Optional(Type.String()),
    cmdline: Type.Optional(Type.String()),
    initramfs: Type.Optional(Type.String()),
    igvm: Type.Optional(Type.String()),
    host_data: Type.Optional(Type.String()),
  },
  { ref: 'PayloadConfig', description: 'Payloads to boot in guest' },
)

export type PayloadConfig = Static<typeof PayloadConfigSchema>

export const TokenBucketSchema = Type.Object(
  {
    size: Type.Integer({
      minimum: 0,
      description: 'The total number of tokens this bucket can hold.',
    }),
    one_time_burst: Type.Optional(
      Type.Integer({ minimum: 0, description: 'The initial size of a token bucket.' }),
    ),
    refill_time: Type.Integer({
      minimum: 0,
      description: 'The amount of milliseconds it takes for the bucket to refill.',
    }),
    burst_rate: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'The peak rate in tokens per second (bytes/s for bandwidth, operations/s for ops). Enables bounded bursts.',
      }),
    ),
    burst_seconds: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'The burst length in seconds, with depth equal to burst_rate times burst_seconds. Requires burst_rate and defaults to 1 when burst_rate is set.',
      }),
    ),
    burst_recharge_seconds: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'The seconds to regain full burst credit from empty while idle. Requires burst_rate and defaults to burst_rate times burst_seconds divided by the sustained rate.',
      }),
    ),
  },
  {
    ref: 'TokenBucket',
    description:
      'A plain bucket holds _size_ tokens, refills over _refill_time_ milliseconds, and allows initial _one_time_burst_ credit that does not replenish. Available tokens can be consumed at device speed. With bounded bursts, _size_ and _refill_time_ define the sustained rate, and the full initial depth is _burst_rate_ times _burst_seconds_. A peak bucket holds _burst_rate_ tokens and refills at _burst_rate_ tokens/s; requests need both meters. This is a token-bucket envelope, not a strict per-second ceiling, and oversized requests carry debt. Optional _burst_recharge_seconds_ changes idle recharge time without increasing the rate under continuous demand.',
  },
)

export type TokenBucket = Static<typeof TokenBucketSchema>

export const RateLimiterConfigSchema = Type.Object(
  { bandwidth: Type.Optional(TokenBucketSchema), ops: Type.Optional(TokenBucketSchema) },
  {
    ref: 'RateLimiterConfig',
    description:
      'Defines an IO rate limiter with independent bytes/s and ops/s limits. Limits are defined by configuring each of the _bandwidth_ and _ops_ token buckets.',
  },
)

export type RateLimiterConfig = Static<typeof RateLimiterConfigSchema>

export const RateLimitGroupConfigSchema = Type.Object(
  { id: Type.String(), rate_limiter_config: RateLimiterConfigSchema },
  { ref: 'RateLimitGroupConfig' },
)

export type RateLimitGroupConfig = Static<typeof RateLimitGroupConfigSchema>

export const IommuTypeSchema = Type.Optional(
  Type.Union([Type.Literal('Off'), Type.Literal('Virtio'), Type.Literal('Smmuv3')], {
    ref: 'IommuType',
    description: 'Virtual IOMMU the device is attached to.',
    default: 'Off',
  }),
)

export type IommuType = Static<typeof IommuTypeSchema>

export const VirtQueueAffinitySchema = Type.Object(
  { queue_index: Type.Integer(), host_cpus: Type.Array(Type.Integer()) },
  { ref: 'VirtQueueAffinity' },
)

export type VirtQueueAffinity = Static<typeof VirtQueueAffinitySchema>

export const ImageTypeSchema = Type.Union(
  [
    Type.Literal('FlatVmdk'),
    Type.Literal('FixedVhd'),
    Type.Literal('Qcow2'),
    Type.Literal('Raw'),
    Type.Literal('Vhdx'),
    Type.Literal('Unknown'),
  ],
  { ref: 'ImageType', description: 'Unknown is only valid for vhost-user disks.' },
)

export type ImageType = Static<typeof ImageTypeSchema>

export const LockGranularitySchema = Type.Optional(
  Type.Union([Type.Literal('ByteRange'), Type.Literal('Full')], {
    ref: 'LockGranularity',
    default: 'ByteRange',
  }),
)

export type LockGranularity = Static<typeof LockGranularitySchema>

export const DiskConfigSchema = Type.Object(
  {
    path: Type.Optional(Type.String()),
    readonly: Type.Optional(Type.Boolean({ default: false })),
    direct: Type.Optional(Type.Boolean({ default: false })),
    iommu: Type.Optional(IommuTypeSchema),
    num_queues: Type.Optional(Type.Integer({ default: 1 })),
    queue_size: Type.Optional(Type.Integer({ default: 128 })),
    vhost_user: Type.Optional(Type.Boolean({ default: false })),
    vhost_socket: Type.Optional(Type.String()),
    rate_limiter_config: Type.Optional(RateLimiterConfigSchema),
    pci_segment: Type.Optional(Type.Integer()),
    pci_device_id: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String()),
    serial: Type.Optional(Type.String()),
    rate_limit_group: Type.Optional(Type.String()),
    queue_affinity: Type.Optional(Type.Array(VirtQueueAffinitySchema)),
    backing_files: Type.Optional(Type.Boolean({ default: false })),
    sparse: Type.Optional(Type.Boolean({ default: true })),
    image_type: Type.Optional(ImageTypeSchema),
    lock_granularity: Type.Optional(LockGranularitySchema),
    guest_block_size: Type.Optional(Type.Integer()),
  },
  { ref: 'DiskConfig', description: 'image_type is required unless vhost_user is true.' },
)

export type DiskConfig = Static<typeof DiskConfigSchema>

export const NetConfigSchema = Type.Object(
  {
    tap: Type.Optional(Type.String()),
    ip: Type.Optional(
      Type.String({
        description: 'IPv4 or IPv6 address. If omitted, no address is assigned to the TAP device.',
      }),
    ),
    mask: Type.Optional(
      Type.String({
        description:
          'Must be a valid IPv4 netmask if ip is an IPv4 address or a valid IPv6 netmask if ip is an IPv6 address.',
      }),
    ),
    mac: Type.Optional(Type.String()),
    host_mac: Type.Optional(Type.String()),
    mtu: Type.Optional(Type.Integer()),
    iommu: Type.Optional(IommuTypeSchema),
    num_queues: Type.Optional(Type.Integer({ default: 2 })),
    queue_size: Type.Optional(Type.Integer({ default: 256 })),
    vhost_user: Type.Optional(Type.Boolean({ default: false })),
    vhost_socket: Type.Optional(Type.String()),
    vhost_mode: Type.Optional(
      Type.Union([Type.Literal('Client'), Type.Literal('Server')], { default: 'Client' }),
    ),
    id: Type.Optional(Type.String()),
    pci_segment: Type.Optional(Type.Integer()),
    pci_device_id: Type.Optional(Type.Integer()),
    rate_limiter_config: Type.Optional(RateLimiterConfigSchema),
    offload_tso: Type.Optional(Type.Boolean({ default: false })),
    offload_ufo: Type.Optional(Type.Boolean({ default: false })),
    offload_csum: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'NetConfig' },
)

export type NetConfig = Static<typeof NetConfigSchema>

export const RngConfigSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    pci_segment: Type.Optional(Type.Integer()),
    pci_device_id: Type.Optional(Type.Integer()),
    iommu: Type.Optional(IommuTypeSchema),
    src: Type.String(),
  },
  { ref: 'RngConfig' },
)

export type RngConfig = Static<typeof RngConfigSchema>

export const BalloonConfigSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    pci_segment: Type.Optional(Type.Integer()),
    pci_device_id: Type.Optional(Type.Integer()),
    iommu: Type.Optional(IommuTypeSchema),
    size: Type.Integer(),
    deflate_on_oom: Type.Optional(
      Type.Boolean({
        description: 'Deflate balloon when the guest is under memory pressure.',
        default: false,
      }),
    ),
    free_page_reporting: Type.Optional(
      Type.Boolean({ description: 'Enable guest to report free pages.', default: false }),
    ),
  },
  { ref: 'BalloonConfig' },
)

export type BalloonConfig = Static<typeof BalloonConfigSchema>

export const FsConfigSchema = Type.Object(
  {
    tag: Type.String(),
    socket: Type.String(),
    num_queues: Type.Optional(Type.Integer({ default: 1 })),
    queue_size: Type.Optional(Type.Integer({ default: 1024 })),
    pci_segment: Type.Optional(Type.Integer()),
    pci_device_id: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String()),
  },
  { ref: 'FsConfig' },
)

export type FsConfig = Static<typeof FsConfigSchema>

export const GenericVhostUserConfigSchema = Type.Object(
  {
    socket: Type.String(),
    queue_sizes: Type.Array(Type.Integer()),
    pci_segment: Type.Optional(Type.Integer()),
    pci_device_id: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String()),
    device_type: Type.Integer({ minimum: 0, maximum: 4294967295 }),
  },
  { ref: 'GenericVhostUserConfig' },
)

export type GenericVhostUserConfig = Static<typeof GenericVhostUserConfigSchema>

export const PmemConfigSchema = Type.Object(
  {
    file: Type.String(),
    size: Type.Optional(Type.Integer()),
    iommu: Type.Optional(IommuTypeSchema),
    discard_writes: Type.Optional(Type.Boolean({ default: false })),
    readonly: Type.Optional(Type.Boolean({ default: false })),
    pci_segment: Type.Optional(Type.Integer()),
    pci_device_id: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String()),
  },
  { ref: 'PmemConfig' },
)

export type PmemConfig = Static<typeof PmemConfigSchema>

export const TcpConsoleConfigSchema = Type.Object(
  {
    address: Type.String({
      description:
        'Loopback IPv4 or IPv6 literal and a nonzero port.\nIPv6 addresses must be enclosed in brackets.\nHostnames are not accepted.\n',
      examples: ['127.0.0.1:4444'],
    }),
    server: Type.Optional(
      Type.Literal(true, { description: 'Only server mode is supported.', default: true }),
    ),
  },
  { ref: 'TcpConsoleConfig', additionalProperties: false },
)

export type TcpConsoleConfig = Static<typeof TcpConsoleConfigSchema>

export const ConsoleModeSchema = Type.Union(
  [
    Type.Literal('Off'),
    Type.Literal('Pty'),
    Type.Literal('Tty'),
    Type.Literal('File'),
    Type.Literal('Socket'),
    Type.Literal('Tcp'),
    Type.Literal('Null'),
  ],
  { ref: 'ConsoleMode' },
)

export type ConsoleMode = Static<typeof ConsoleModeSchema>

export const SerialConfigSchema = Type.Object(
  {
    file: Type.Optional(
      Type.String({
        description:
          'Required if `mode` is `File`. For `Pty`, it holds the path of the\nPTY once the device has been created.\n',
      }),
    ),
    socket: Type.Optional(Type.String({ description: 'Required if `mode` is `Socket`.' })),
    tcp: Type.Optional(TcpConsoleConfigSchema),
    mode: ConsoleModeSchema,
  },
  { ref: 'SerialConfig' },
)

export type SerialConfig = Static<typeof SerialConfigSchema>

export const ConsoleConfigSchema = Type.Object(
  {
    file: Type.Optional(
      Type.String({
        description:
          'Required if `mode` is `File`. For `Pty`, it holds the path of the\nPTY once the device has been created.\n',
      }),
    ),
    socket: Type.Optional(Type.String({ description: 'Required if `mode` is `Socket`.' })),
    tcp: Type.Optional(TcpConsoleConfigSchema),
    mode: ConsoleModeSchema,
    iommu: Type.Optional(IommuTypeSchema),
    id: Type.Optional(Type.String()),
    pci_segment: Type.Optional(Type.Integer()),
    pci_device_id: Type.Optional(Type.Integer()),
  },
  { ref: 'ConsoleConfig' },
)

export type ConsoleConfig = Static<typeof ConsoleConfigSchema>

export const DebugConsoleConfigSchema = Type.Object(
  {
    file: Type.Optional(Type.String({ description: 'Required if `mode` is `File`.' })),
    mode: Type.Union([
      Type.Literal('Off'),
      Type.Literal('Tty'),
      Type.Literal('File'),
      Type.Literal('Null'),
    ]),
    iobase: Type.Optional(Type.Integer()),
  },
  { ref: 'DebugConsoleConfig' },
)

export type DebugConsoleConfig = Static<typeof DebugConsoleConfigSchema>

export const DeviceConfigSchema = Type.Object(
  {
    path: Type.Optional(
      Type.String({
        description:
          'Sysfs path of the VFIO device. Exactly one of `path` or an\nexternally-opened cdev FD must be supplied; an FD is passed\nout of band via SCM_RIGHTS on the UNIX domain socket, never\nin this body.\n',
      }),
    ),
    iommu: Type.Optional(IommuTypeSchema),
    pci_segment: Type.Optional(Type.Integer()),
    pci_device_id: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String()),
    x_nv_gpudirect_clique: Type.Optional(Type.Integer()),
    x_exclude_mmap_bars: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'DeviceConfig' },
)

export type DeviceConfig = Static<typeof DeviceConfigSchema>

export const UserDeviceConfigSchema = Type.Object(
  {
    socket: Type.String(),
    id: Type.Optional(Type.String()),
    pci_segment: Type.Optional(Type.Integer()),
    pci_device_id: Type.Optional(Type.Integer()),
  },
  { ref: 'UserDeviceConfig' },
)

export type UserDeviceConfig = Static<typeof UserDeviceConfigSchema>

export const VdpaConfigSchema = Type.Object(
  {
    path: Type.String(),
    num_queues: Type.Optional(Type.Integer({ default: 1 })),
    iommu: Type.Optional(IommuTypeSchema),
    pci_segment: Type.Optional(Type.Integer()),
    pci_device_id: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String()),
  },
  { ref: 'VdpaConfig' },
)

export type VdpaConfig = Static<typeof VdpaConfigSchema>

export const VsockConfigSchema = Type.Object(
  {
    cid: Type.Integer({ minimum: 3, maximum: 4294967294, description: 'Guest Vsock CID' }),
    socket: Type.String({
      description: 'Path to UNIX domain socket, used to proxy vsock connections.',
    }),
    socket_type: Type.Optional(
      Type.Union([Type.Literal('Stream'), Type.Literal('SeqPacket')], {
        description: 'UNIX listener socket type for host initiated connections.',
        default: 'Stream',
      }),
    ),
    iommu: Type.Optional(IommuTypeSchema),
    pci_segment: Type.Optional(Type.Integer()),
    pci_device_id: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String()),
  },
  { ref: 'VsockConfig' },
)

export type VsockConfig = Static<typeof VsockConfigSchema>

export const NumaDistanceSchema = Type.Object(
  {
    destination: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    distance: Type.Integer(),
  },
  { ref: 'NumaDistance' },
)

export type NumaDistance = Static<typeof NumaDistanceSchema>

export const NumaConfigSchema = Type.Object(
  {
    guest_numa_id: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    cpus: Type.Optional(Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }))),
    distances: Type.Optional(Type.Array(NumaDistanceSchema)),
    memory_zones: Type.Optional(Type.Array(Type.String())),
    pci_segments: Type.Optional(Type.Array(Type.Integer())),
    device_id: Type.Optional(Type.String()),
  },
  { ref: 'NumaConfig' },
)

export type NumaConfig = Static<typeof NumaConfigSchema>

export const RtcConfigSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    pci_segment: Type.Optional(Type.Integer()),
    pci_device_id: Type.Optional(Type.Integer()),
    iommu: Type.Optional(IommuTypeSchema),
  },
  { ref: 'RtcConfig' },
)

export type RtcConfig = Static<typeof RtcConfigSchema>

export const PciSegmentConfigSchema = Type.Object(
  {
    pci_segment: Type.Optional(Type.Integer({ default: 0 })),
    mmio32_aperture_weight: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    ),
    mmio64_aperture_weight: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { ref: 'PciSegmentConfig' },
)

export type PciSegmentConfig = Static<typeof PciSegmentConfigSchema>

export const PlatformConfigSchema = Type.Object(
  {
    num_pci_segments: Type.Optional(Type.Integer()),
    iommu_segments: Type.Optional(Type.Array(Type.Integer())),
    iommu_address_width_bits: Type.Optional(Type.Integer()),
    system_serial_number: Type.Optional(Type.String()),
    system_uuid: Type.Optional(Type.String()),
    oem_strings: Type.Optional(Type.Array(Type.String())),
    system_manufacturer: Type.Optional(Type.String()),
    system_product_name: Type.Optional(Type.String()),
    system_version: Type.Optional(Type.String()),
    system_family: Type.Optional(Type.String()),
    system_sku_number: Type.Optional(Type.String()),
    chassis_asset_tag: Type.Optional(Type.String()),
    sev_snp: Type.Optional(
      Type.Boolean({
        description: 'Set vm_type to SevSnp to enable SEV-SNP.',
        deprecated: true,
        default: false,
      }),
    ),
    iommufd: Type.Optional(Type.Boolean({ default: true })),
    vfio_p2p_dma: Type.Optional(Type.Boolean({ default: true })),
    vm_type: Type.Optional(Type.Union([Type.Literal('Default'), Type.Literal('SevSnp')])),
  },
  { ref: 'PlatformConfig' },
)

export type PlatformConfig = Static<typeof PlatformConfigSchema>

export const TpmConfigSchema = Type.Object({ socket: Type.String() }, { ref: 'TpmConfig' })

export type TpmConfig = Static<typeof TpmConfigSchema>

export const LandlockConfigSchema = Type.Object(
  { path: Type.String(), access: Type.String() },
  { ref: 'LandlockConfig' },
)

export type LandlockConfig = Static<typeof LandlockConfigSchema>

export const VmConfigSchema = Type.Object(
  {
    cpus: Type.Optional(CpusConfigSchema),
    memory: Type.Optional(MemoryConfigSchema),
    payload: PayloadConfigSchema,
    rate_limit_groups: Type.Optional(Type.Array(RateLimitGroupConfigSchema)),
    disks: Type.Optional(Type.Array(DiskConfigSchema)),
    net: Type.Optional(Type.Array(NetConfigSchema)),
    rng: Type.Optional(RngConfigSchema),
    balloon: Type.Optional(BalloonConfigSchema),
    fs: Type.Optional(Type.Array(FsConfigSchema)),
    generic_vhost_user: Type.Optional(Type.Array(GenericVhostUserConfigSchema)),
    pmem: Type.Optional(Type.Array(PmemConfigSchema)),
    serial: Type.Optional(SerialConfigSchema),
    console: Type.Optional(ConsoleConfigSchema),
    debug_console: Type.Optional(DebugConsoleConfigSchema),
    devices: Type.Optional(Type.Array(DeviceConfigSchema)),
    user_devices: Type.Optional(Type.Array(UserDeviceConfigSchema)),
    vdpa: Type.Optional(Type.Array(VdpaConfigSchema)),
    vsock: Type.Optional(VsockConfigSchema),
    numa: Type.Optional(Type.Array(NumaConfigSchema)),
    watchdog: Type.Optional(Type.Boolean({ default: false })),
    rtc: Type.Optional(RtcConfigSchema),
    pvpanic: Type.Optional(Type.Boolean({ default: false })),
    pci_segments: Type.Optional(Type.Array(PciSegmentConfigSchema)),
    platform: Type.Optional(PlatformConfigSchema),
    tpm: Type.Optional(TpmConfigSchema),
    landlock_enable: Type.Optional(Type.Boolean({ default: false })),
    landlock_rules: Type.Optional(Type.Array(LandlockConfigSchema)),
  },
  { ref: 'VmConfig', description: 'Virtual machine configuration' },
)

export type VmConfig = Static<typeof VmConfigSchema>

export const DeviceNodeSchema = Type.Object(
  {
    id: Type.String(),
    resources: Type.Array(Type.Object({})),
    parent: Type.Optional(Type.String()),
    children: Type.Array(Type.String()),
    pci_bdf: Type.Optional(Type.String()),
  },
  { ref: 'DeviceNode' },
)

export type DeviceNode = Static<typeof DeviceNodeSchema>

export const VmInfoSchema = Type.Object(
  {
    config: VmConfigSchema,
    state: VmStateSchema,
    memory_actual_size: Type.Integer(),
    device_tree: Type.Optional(Type.Record(Type.String(), DeviceNodeSchema)),
  },
  { ref: 'VmInfo', description: 'Virtual Machine information' },
)

export type VmInfo = Static<typeof VmInfoSchema>

export const VmCountersSchema = Type.Record(
  Type.String(),
  Type.Object(
    { device_type: Type.String({ description: 'The virtio device type, such as block or net' }) },
    { additionalProperties: Type.Integer() },
  ),
  { ref: 'VmCounters' },
)

export type VmCounters = Static<typeof VmCountersSchema>

export const BalloonStatsSchema = Type.Object(
  {
    swap_in: Type.Optional(Type.Integer({ description: 'Memory swapped into the guest in bytes' })),
    swap_out: Type.Optional(
      Type.Integer({ description: 'Memory swapped out by the guest in bytes' }),
    ),
    major_faults: Type.Optional(Type.Integer({ description: 'Number of major page faults' })),
    minor_faults: Type.Optional(Type.Integer({ description: 'Number of minor page faults' })),
    free_memory: Type.Optional(Type.Integer({ description: 'Unused guest memory in bytes' })),
    total_memory: Type.Optional(Type.Integer({ description: 'Total guest memory in bytes' })),
    available_memory: Type.Optional(
      Type.Integer({ description: 'Guest memory available without swapping in bytes' }),
    ),
    disk_caches: Type.Optional(
      Type.Integer({ description: 'Reclaimable guest disk caches in bytes' }),
    ),
    hugetlb_allocations: Type.Optional(
      Type.Integer({ description: 'Number of successful hugetlb allocations' }),
    ),
    hugetlb_failures: Type.Optional(
      Type.Integer({ description: 'Number of failed hugetlb allocations' }),
    ),
    oom_kills: Type.Optional(
      Type.Integer({ description: 'Number of guest OOM kills reported by Linux' }),
    ),
    alloc_stalls: Type.Optional(
      Type.Integer({ description: 'Number of guest memory allocation stalls reported by Linux' }),
    ),
    async_scans: Type.Optional(
      Type.Integer({ description: 'Memory scanned asynchronously by Linux in bytes' }),
    ),
    direct_scans: Type.Optional(
      Type.Integer({ description: 'Memory scanned directly by Linux in bytes' }),
    ),
    async_reclaims: Type.Optional(
      Type.Integer({ description: 'Memory reclaimed asynchronously by Linux in bytes' }),
    ),
    direct_reclaims: Type.Optional(
      Type.Integer({ description: 'Memory reclaimed directly by Linux in bytes' }),
    ),
  },
  { ref: 'BalloonStats' },
)

export type BalloonStats = Static<typeof BalloonStatsSchema>

export const BalloonStatsResponseSchema = Type.Object(
  {
    balloon_actual: Type.Integer({ description: 'Current balloon size in bytes' }),
    last_update: Type.Integer({
      description:
        'Host UNIX timestamp in milliseconds when statistics were last updated, or zero before the first sample',
    }),
    stats: BalloonStatsSchema,
  },
  { ref: 'BalloonStatsResponse' },
)

export type BalloonStatsResponse = Static<typeof BalloonStatsResponseSchema>

export const PciDeviceInfoSchema = Type.Object(
  { id: Type.String(), bdf: Type.String() },
  { ref: 'PciDeviceInfo', description: 'Information about a PCI device' },
)

export type PciDeviceInfo = Static<typeof PciDeviceInfoSchema>

export const VmResizeSchema = Type.Object(
  {
    desired_vcpus: Type.Optional(Type.Integer({ minimum: 1 })),
    desired_ram: Type.Optional(Type.Integer({ description: 'desired memory ram in bytes' })),
    desired_balloon: Type.Optional(Type.Integer({ description: 'desired balloon size in bytes' })),
  },
  { ref: 'VmResize' },
)

export type VmResize = Static<typeof VmResizeSchema>

export const VmResizeDiskSchema = Type.Object(
  {
    id: Type.String({ description: 'disk identifier' }),
    desired_size: Type.Integer({ description: 'desired disk size in bytes' }),
  },
  { ref: 'VmResizeDisk' },
)

export type VmResizeDisk = Static<typeof VmResizeDiskSchema>

export const VmResizeZoneSchema = Type.Object(
  {
    id: Type.String(),
    desired_ram: Type.Integer({ description: 'desired memory zone size in bytes' }),
  },
  { ref: 'VmResizeZone' },
)

export type VmResizeZone = Static<typeof VmResizeZoneSchema>

export const VmRemoveDeviceSchema = Type.Object({ id: Type.String() }, { ref: 'VmRemoveDevice' })

export type VmRemoveDevice = Static<typeof VmRemoveDeviceSchema>

export const SnapshotModeSchema = Type.Optional(
  Type.Union([Type.Literal('Full'), Type.Literal('Delta')], {
    ref: 'SnapshotMode',
    default: 'Full',
  }),
)

export type SnapshotMode = Static<typeof SnapshotModeSchema>

export const VmSnapshotConfigSchema = Type.Object(
  { destination_url: Type.String(), mode: Type.Optional(SnapshotModeSchema) },
  { ref: 'VmSnapshotConfig' },
)

export type VmSnapshotConfig = Static<typeof VmSnapshotConfigSchema>

export const VmCoredumpDataSchema = Type.Object(
  { destination_url: Type.String() },
  { ref: 'VmCoredumpData' },
)

export type VmCoredumpData = Static<typeof VmCoredumpDataSchema>

export const SnapshotClockModeSchema = Type.Optional(
  Type.Union([Type.Literal('Advance'), Type.Literal('Preserve')], {
    ref: 'SnapshotClockMode',
    description:
      'Whether to advance the guest clock by elapsed wall time when supported (Advance) or restore it without that adjustment (Preserve).\n',
    default: 'Advance',
  }),
)

export type SnapshotClockMode = Static<typeof SnapshotClockModeSchema>

export const MemoryRestoreModeSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('Copy'),
      Type.Literal('OnDemand'),
      Type.Literal('OnDemandNoBackgroundFetchPages'),
      Type.Literal('CopyOnWrite'),
    ],
    { ref: 'MemoryRestoreMode', default: 'Copy' },
  ),
)

export type MemoryRestoreMode = Static<typeof MemoryRestoreModeSchema>

export const ExternalFdDeviceIdSchema = Type.Object(
  { id: Type.String() },
  { ref: 'ExternalFdDeviceId' },
)

export type ExternalFdDeviceId = Static<typeof ExternalFdDeviceIdSchema>

export const ExternalFdNetTargetSchema = Type.Object(
  { Net: ExternalFdDeviceIdSchema },
  { ref: 'ExternalFdNetTarget' },
)

export type ExternalFdNetTarget = Static<typeof ExternalFdNetTargetSchema>

export const ExternalFdVfioTargetSchema = Type.Object(
  { Vfio: ExternalFdDeviceIdSchema },
  { ref: 'ExternalFdVfioTarget' },
)

export type ExternalFdVfioTarget = Static<typeof ExternalFdVfioTargetSchema>

export const ExternalFdDeviceTargetSchema = Type.Union(
  [ExternalFdNetTargetSchema, ExternalFdVfioTargetSchema],
  { ref: 'ExternalFdDeviceTarget' },
)

export type ExternalFdDeviceTarget = Static<typeof ExternalFdDeviceTargetSchema>

export const ExternalFdVmTargetSchema = Type.Literal('Iommu', { ref: 'ExternalFdVmTarget' })

export type ExternalFdVmTarget = Static<typeof ExternalFdVmTargetSchema>

export const ExternalFdTargetSchema = Type.Union(
  [ExternalFdDeviceTargetSchema, ExternalFdVmTargetSchema],
  { ref: 'ExternalFdTarget' },
)

export type ExternalFdTarget = Static<typeof ExternalFdTargetSchema>

export const RestoredNetConfigSchema = Type.Object(
  {
    id: Type.String(),
    num_fds: Type.Optional(Type.Integer({ default: 0 })),
    fds: Type.Optional(
      Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
        description: 'Descriptor numbers in JSON are ignored; use SCM_RIGHTS.',
      }),
    ),
  },
  { ref: 'RestoredNetConfig' },
)

export type RestoredNetConfig = Static<typeof RestoredNetConfigSchema>

export const RestoredVfioConfigSchema = Type.Object(
  {
    id: Type.String(),
    fd: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The descriptor number in JSON is ignored; use SCM_RIGHTS.',
      }),
    ),
  },
  { ref: 'RestoredVfioConfig' },
)

export type RestoredVfioConfig = Static<typeof RestoredVfioConfigSchema>

export const VmMemoryZoneUpdateDataSchema = Type.Object(
  {
    id: Type.String({ minLength: 1 }),
    host_numa_node: Type.Integer({ minimum: 0, maximum: 4294967295 }),
  },
  { ref: 'VmMemoryZoneUpdateData' },
)

export type VmMemoryZoneUpdateData = Static<typeof VmMemoryZoneUpdateDataSchema>

export const RestoreConfigSchema = Type.Object(
  {
    source_url: Type.String(),
    prefault: Type.Optional(Type.Boolean()),
    memory_restore_mode: Type.Optional(MemoryRestoreModeSchema),
    net_fds: Type.Optional(
      Type.Array(RestoredNetConfigSchema, {
        description: 'Deprecated: use external_fds with Net targets instead.\n',
        deprecated: true,
      }),
    ),
    vfio_fds: Type.Optional(
      Type.Array(RestoredVfioConfigSchema, {
        description: 'Deprecated: use external_fds with Vfio targets instead.\n',
        deprecated: true,
      }),
    ),
    iommufd_fd: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Deprecated: use external_fds with an Iommu target instead.\n',
        deprecated: true,
      }),
    ),
    resume: Type.Optional(Type.Boolean()),
    clock_restore_mode: Type.Optional(SnapshotClockModeSchema),
    zone_updates: Type.Optional(Type.Array(VmMemoryZoneUpdateDataSchema)),
    serial: Type.Optional(SerialConfigSchema),
    console: Type.Optional(SerialConfigSchema),
    external_fds: Type.Optional(
      Type.Array(
        Type.Object({
          target: ExternalFdTargetSchema,
          expected_fds: Type.Integer({
            description: 'Number of file descriptors expected for this entry.',
          }),
        }),
        {
          description:
            'File descriptor entries and counts. The corresponding descriptors must be supplied out of band via SCM_RIGHTS on the API UNIX socket. Do not combine external_fds with legacy FD fields.\n',
        },
      ),
    ),
  },
  { ref: 'RestoreConfig' },
)

export type RestoreConfig = Static<typeof RestoreConfigSchema>

export const ReceiveMigrationDataSchema = Type.Object(
  {
    receiver_url: Type.String(),
    clock_restore_mode: Type.Optional(SnapshotClockModeSchema),
    vfio_fds: Type.Optional(
      Type.Array(RestoredVfioConfigSchema, {
        description: 'Deprecated: use external_fds with Vfio targets instead.\n',
        deprecated: true,
      }),
    ),
    iommufd_fd: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Deprecated: use external_fds with an Iommu target instead.\n',
        deprecated: true,
      }),
    ),
    tls_dir: Type.Optional(
      Type.String({
        description:
          'Directory containing the TLS server certificate (server-cert.pem), the TLS server key (server-key.pem), and the client TLS root CA certificate (ca-cert.pem). TLS is only supported with tcp:<host>:<port> receiver URLs. Recommended for all TCP migrations. Omitting it is only intended for development and testing, as TCP migration is then unencrypted and unauthenticated.\n',
      }),
    ),
    zone_updates: Type.Optional(Type.Array(VmMemoryZoneUpdateDataSchema)),
    background_fetch_pages: Type.Optional(
      Type.Boolean({
        description: 'Enable the background thread for faulting all remaining pages.',
        default: true,
      }),
    ),
    serial: Type.Optional(SerialConfigSchema),
    console: Type.Optional(SerialConfigSchema),
    external_fds: Type.Optional(
      Type.Array(
        Type.Object({
          target: ExternalFdTargetSchema,
          expected_fds: Type.Integer({
            description: 'Number of file descriptors expected for this entry.',
          }),
        }),
        {
          description:
            'File descriptor entries and counts. The corresponding descriptors must be supplied out of band via SCM_RIGHTS on the API UNIX socket. Do not combine external_fds with legacy FD fields.\n',
        },
      ),
    ),
  },
  { ref: 'ReceiveMigrationData' },
)

export type ReceiveMigrationData = Static<typeof ReceiveMigrationDataSchema>

export const MigrationModeSchema = Type.Optional(
  Type.Union([Type.Literal('MemFDs'), Type.Literal('Precopy'), Type.Literal('Postcopy')], {
    ref: 'MigrationMode',
    description:
      'Memory transfer mode. MemFDs passes the guest memory backing file descriptors to the destination over a UNIX socket. MemFDs requires every guest memory region to use shared memory or hugepage backing. Precopy transfers all guest memory before the destination resumes. Postcopy resumes the destination first and faults guest pages in on demand.\n',
    default: 'Precopy',
  }),
)

export type MigrationMode = Static<typeof MigrationModeSchema>

export const TimeoutStrategySchema = Type.Optional(
  Type.Union([Type.Literal('Cancel'), Type.Literal('Ignore')], {
    ref: 'TimeoutStrategy',
    description:
      'The strategy to apply when the migration timeout is reached. Cancel will abort the migration and keep the VM running on the source. Ignore will proceed with the migration regardless of the downtime requirement.\n',
    default: 'Cancel',
  }),
)

export type TimeoutStrategy = Static<typeof TimeoutStrategySchema>

export const SendMigrationDataSchema = Type.Object(
  {
    destination_url: Type.String(),
    local: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated: set memory_mode to "MemFDs" instead. If true, the request is treated as if memory_mode were "MemFDs".\n',
        deprecated: true,
        default: false,
      }),
    ),
    preserve_source: Type.Optional(
      Type.Boolean({
        description:
          'Keep the source VM alive in a paused state after migration completes. This is only supported when memory_mode is "MemFDs" or the deprecated local property is true.\n',
        default: false,
      }),
    ),
    downtime_ms: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'The maximum downtime the migration aims for, in milliseconds. Defaults to 300ms.\n',
        default: 300,
      }),
    ),
    timeout_s: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'The timeout for the migration (maximum total duration), in seconds. Defaults to 3600s (one hour).\n',
        default: 3600,
      }),
    ),
    timeout_strategy: Type.Optional(TimeoutStrategySchema),
    connections: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 128,
        description:
          'The number of parallel TCP connections to use for migration. Must be between 1 and 128. Multiple connections are not supported with UNIX domain socket migration.\n',
        default: 1,
      }),
    ),
    tls_dir: Type.Optional(
      Type.String({
        description:
          'Directory containing the TLS root CA certificate (ca-cert.pem), the TLS client certificate (client-cert.pem), and TLS client key (client-key.pem). TLS is only supported with tcp:<host>:<port> destination URLs. Recommended for all TCP migrations. Omitting it is only intended for development and testing, as TCP migration is then unencrypted and unauthenticated.\n',
      }),
    ),
    memory_mode: Type.Optional(MigrationModeSchema),
  },
  { ref: 'SendMigrationData' },
)

export type SendMigrationData = Static<typeof SendMigrationDataSchema>

export const VmAddUserDeviceSchema = Type.Object(
  {
    socket: Type.String(),
    pci_segment: Type.Optional(Type.Integer()),
    pci_device_id: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String()),
  },
  { ref: 'VmAddUserDevice' },
)

export type VmAddUserDevice = Static<typeof VmAddUserDeviceSchema>
