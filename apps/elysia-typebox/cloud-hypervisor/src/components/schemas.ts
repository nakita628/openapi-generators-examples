import { t } from 'elysia'

export const VmmPingResponseSchema = t.Object(
  {
    build_version: t.String(),
    version: t.String(),
    pid: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    features: t.Array(t.String()),
  },
  { description: 'Virtual Machine Monitor information' },
)

export const VmStateSchema = t.UnionEnum(
  ['Created', 'Running', 'Shutdown', 'Paused', 'BreakPoint'],
  { default: undefined },
)

export const CpuTopologySchema = t.Object({
  threads_per_core: t.Integer({ maximum: 9007199254740991 }),
  cores_per_die: t.Integer({ maximum: 9007199254740991 }),
  dies_per_package: t.Integer({ maximum: 9007199254740991 }),
  packages: t.Integer({ maximum: 9007199254740991 }),
})

export const CpuAffinitySchema = t.Object({
  vcpu: t.Integer({ maximum: 9007199254740991 }),
  host_cpus: t.Array(t.Integer({ maximum: 9007199254740991 })),
})

export const CpuFeaturesSchema = t.Object({ amx: t.Optional(t.Boolean()) })

export const CoreSchedulingModeSchema = t.UnionEnum(['Vm', 'Vcpu', 'Off'], { default: 'Vm' })

export const CpuProfileConfigSchema = t.Union(
  [
    t.Literal('Host'),
    t.Object(
      {
        File: t.String({
          description:
            'Path to a JSON CPU profile on the VMM host. The file must remain available with unchanged contents for reboot and restore, including at a migration destination.',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    description:
      'CPU profile. File selects a JSON profile by path and is supported on x86-64 with KVM. Other platforms support Host only.',
    default: 'Host',
  },
)

export const CpuidValueSchema = t.String({
  pattern: '^0x[0-9a-fA-F]{1,8}$',
  description: 'Unsigned 32-bit value encoded as a 0x-prefixed hex string.',
})

export const CpuidOverrideSchema = t.Object({
  leaf: CpuidValueSchema,
  subleaf: CpuidValueSchema,
  eax: CpuidValueSchema,
  ebx: CpuidValueSchema,
  ecx: CpuidValueSchema,
  edx: CpuidValueSchema,
})

export const CpusConfigSchema = t.Object({
  boot_vcpus: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  max_vcpus: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  topology: t.Optional(CpuTopologySchema),
  kvm_hyperv: t.Optional(t.Boolean({ default: false })),
  kvm_hint_realtime: t.Optional(
    t.Boolean({
      description: 'Advertise KVM_HINTS_REALTIME to the guest (x86-64 with KVM only)',
      default: false,
    }),
  ),
  max_phys_bits: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  nested: t.Optional(t.Boolean({ default: false })),
  affinity: t.Optional(t.Array(CpuAffinitySchema)),
  features: t.Optional(CpuFeaturesSchema),
  core_scheduling: t.Optional(CoreSchedulingModeSchema),
  profile: t.Optional(CpuProfileConfigSchema),
  'x-cpuid-overrides': t.Optional(
    t.Array(CpuidOverrideSchema, {
      description:
        'Experimental x86-64 common CPUID register overrides, applied in order after the selected CPU profile and before per-vCPU adjustments. The caller must ensure host compatibility.\n',
      default: [],
    }),
  ),
})

export const MemoryZoneConfigSchema = t.Object({
  id: t.String(),
  size: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  file: t.Optional(t.String()),
  mergeable: t.Optional(t.Boolean({ default: false })),
  shared: t.Optional(t.Boolean({ default: false })),
  hugepages: t.Optional(t.Boolean({ default: false })),
  hugepage_size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  host_numa_node: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  hotplug_size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  hotplugged_size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  prefault: t.Optional(t.Boolean({ default: false })),
  reserve: t.Optional(t.Boolean({ description: 'Defaults to the value of hugepages.' })),
})

export const MemoryConfigSchema = t.Object({
  size: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  hotplug_size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  hotplugged_size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  mergeable: t.Optional(t.Boolean({ default: false })),
  hotplug_method: t.Optional(
    t.UnionEnum(['Acpi', 'VirtioMem'], {
      description:
        'ACPI memory hotplug is deprecated and will be removed in a future release. Use VirtioMem instead.',
      default: 'VirtioMem',
    }),
  ),
  shared: t.Optional(t.Boolean({ default: false })),
  hugepages: t.Optional(t.Boolean({ default: false })),
  hugepage_size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  prefault: t.Optional(t.Boolean({ default: false })),
  reserve: t.Optional(t.Boolean({ description: 'Defaults to the value of hugepages.' })),
  thp: t.Optional(t.Boolean({ default: true })),
  zones: t.Optional(t.Array(MemoryZoneConfigSchema)),
})

export const PayloadConfigSchema = t.Object(
  {
    firmware: t.Optional(t.String()),
    kernel: t.Optional(t.String()),
    cmdline: t.Optional(t.String()),
    initramfs: t.Optional(t.String()),
    igvm: t.Optional(t.String()),
    host_data: t.Optional(t.String()),
  },
  { description: 'Payloads to boot in guest' },
)

export const TokenBucketSchema = t.Object(
  {
    size: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'The total number of tokens this bucket can hold.',
    }),
    one_time_burst: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'The initial size of a token bucket.',
      }),
    ),
    refill_time: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'The amount of milliseconds it takes for the bucket to refill.',
    }),
    burst_rate: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The peak rate in tokens per second (bytes/s for bandwidth, operations/s for ops). Enables bounded bursts.',
      }),
    ),
    burst_seconds: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The burst length in seconds, with depth equal to burst_rate times burst_seconds. Requires burst_rate and defaults to 1 when burst_rate is set.',
      }),
    ),
    burst_recharge_seconds: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The seconds to regain full burst credit from empty while idle. Requires burst_rate and defaults to burst_rate times burst_seconds divided by the sustained rate.',
      }),
    ),
  },
  {
    description:
      'A plain bucket holds _size_ tokens, refills over _refill_time_ milliseconds, and allows initial _one_time_burst_ credit that does not replenish. Available tokens can be consumed at device speed. With bounded bursts, _size_ and _refill_time_ define the sustained rate, and the full initial depth is _burst_rate_ times _burst_seconds_. A peak bucket holds _burst_rate_ tokens and refills at _burst_rate_ tokens/s; requests need both meters. This is a token-bucket envelope, not a strict per-second ceiling, and oversized requests carry debt. Optional _burst_recharge_seconds_ changes idle recharge time without increasing the rate under continuous demand.',
  },
)

export const RateLimiterConfigSchema = t.Object(
  { bandwidth: t.Optional(TokenBucketSchema), ops: t.Optional(TokenBucketSchema) },
  {
    description:
      'Defines an IO rate limiter with independent bytes/s and ops/s limits. Limits are defined by configuring each of the _bandwidth_ and _ops_ token buckets.',
  },
)

export const RateLimitGroupConfigSchema = t.Object({
  id: t.String(),
  rate_limiter_config: RateLimiterConfigSchema,
})

export const IommuTypeSchema = t.UnionEnum(['Off', 'Virtio', 'Smmuv3'], {
  description: 'Virtual IOMMU the device is attached to.',
  default: 'Off',
})

export const VirtQueueAffinitySchema = t.Object({
  queue_index: t.Integer({ maximum: 9007199254740991 }),
  host_cpus: t.Array(t.Integer({ maximum: 9007199254740991 })),
})

export const ImageTypeSchema = t.UnionEnum(
  ['FlatVmdk', 'FixedVhd', 'Qcow2', 'Raw', 'Vhdx', 'Unknown'],
  { description: 'Unknown is only valid for vhost-user disks.', default: undefined },
)

export const LockGranularitySchema = t.UnionEnum(['ByteRange', 'Full'], { default: 'ByteRange' })

export const DiskConfigSchema = t.Object(
  {
    path: t.Optional(t.String()),
    readonly: t.Optional(t.Boolean({ default: false })),
    direct: t.Optional(t.Boolean({ default: false })),
    iommu: t.Optional(IommuTypeSchema),
    num_queues: t.Optional(t.Integer({ format: 'uint16', maximum: 9007199254740991, default: 1 })),
    queue_size: t.Optional(t.Integer({ maximum: 9007199254740991, default: 128 })),
    vhost_user: t.Optional(t.Boolean({ default: false })),
    vhost_socket: t.Optional(t.String()),
    rate_limiter_config: t.Optional(RateLimiterConfigSchema),
    pci_segment: t.Optional(t.Integer({ format: 'int16', maximum: 9007199254740991 })),
    pci_device_id: t.Optional(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
    id: t.Optional(t.String()),
    serial: t.Optional(t.String()),
    rate_limit_group: t.Optional(t.String()),
    queue_affinity: t.Optional(t.Array(VirtQueueAffinitySchema)),
    backing_files: t.Optional(t.Boolean({ default: false })),
    sparse: t.Optional(t.Boolean({ default: true })),
    image_type: t.Optional(ImageTypeSchema),
    lock_granularity: t.Optional(LockGranularitySchema),
    guest_block_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'image_type is required unless vhost_user is true.' },
)

export const NetConfigSchema = t.Object({
  tap: t.Optional(t.String()),
  ip: t.Optional(
    t.String({
      description: 'IPv4 or IPv6 address. If omitted, no address is assigned to the TAP device.',
    }),
  ),
  mask: t.Optional(
    t.String({
      description:
        'Must be a valid IPv4 netmask if ip is an IPv4 address or a valid IPv6 netmask if ip is an IPv6 address.',
    }),
  ),
  mac: t.Optional(t.String()),
  host_mac: t.Optional(t.String()),
  mtu: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  iommu: t.Optional(IommuTypeSchema),
  num_queues: t.Optional(t.Integer({ format: 'uint16', maximum: 9007199254740991, default: 2 })),
  queue_size: t.Optional(t.Integer({ maximum: 9007199254740991, default: 256 })),
  vhost_user: t.Optional(t.Boolean({ default: false })),
  vhost_socket: t.Optional(t.String()),
  vhost_mode: t.Optional(t.UnionEnum(['Client', 'Server'], { default: 'Client' })),
  id: t.Optional(t.String()),
  pci_segment: t.Optional(t.Integer({ format: 'int16', maximum: 9007199254740991 })),
  pci_device_id: t.Optional(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
  rate_limiter_config: t.Optional(RateLimiterConfigSchema),
  offload_tso: t.Optional(t.Boolean({ default: false })),
  offload_ufo: t.Optional(t.Boolean({ default: false })),
  offload_csum: t.Optional(t.Boolean({ default: false })),
})

export const RngConfigSchema = t.Object({
  id: t.Optional(t.String()),
  pci_segment: t.Optional(t.Integer({ format: 'int16', maximum: 9007199254740991 })),
  pci_device_id: t.Optional(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
  iommu: t.Optional(IommuTypeSchema),
  src: t.String(),
})

export const BalloonConfigSchema = t.Object({
  id: t.Optional(t.String()),
  pci_segment: t.Optional(t.Integer({ format: 'int16', maximum: 9007199254740991 })),
  pci_device_id: t.Optional(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
  iommu: t.Optional(IommuTypeSchema),
  size: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  deflate_on_oom: t.Optional(
    t.Boolean({
      description: 'Deflate balloon when the guest is under memory pressure.',
      default: false,
    }),
  ),
  free_page_reporting: t.Optional(
    t.Boolean({ description: 'Enable guest to report free pages.', default: false }),
  ),
})

export const FsConfigSchema = t.Object({
  tag: t.String(),
  socket: t.String(),
  num_queues: t.Optional(t.Integer({ format: 'uint16', maximum: 9007199254740991, default: 1 })),
  queue_size: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1024 })),
  pci_segment: t.Optional(t.Integer({ format: 'int16', maximum: 9007199254740991 })),
  pci_device_id: t.Optional(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
  id: t.Optional(t.String()),
})

export const GenericVhostUserConfigSchema = t.Object({
  socket: t.String(),
  queue_sizes: t.Array(t.Integer({ format: 'uint16', maximum: 9007199254740991 })),
  pci_segment: t.Optional(t.Integer({ format: 'int16', maximum: 9007199254740991 })),
  pci_device_id: t.Optional(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
  id: t.Optional(t.String()),
  device_type: t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
})

export const PmemConfigSchema = t.Object({
  file: t.String(),
  size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  iommu: t.Optional(IommuTypeSchema),
  discard_writes: t.Optional(t.Boolean({ default: false })),
  readonly: t.Optional(t.Boolean({ default: false })),
  pci_segment: t.Optional(t.Integer({ format: 'int16', maximum: 9007199254740991 })),
  pci_device_id: t.Optional(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
  id: t.Optional(t.String()),
})

export const TcpConsoleConfigSchema = t.Object(
  {
    address: t.String({
      example: '127.0.0.1:4444',
      description:
        'Loopback IPv4 or IPv6 literal and a nonzero port.\nIPv6 addresses must be enclosed in brackets.\nHostnames are not accepted.\n',
    }),
    server: t.Optional(
      t.Literal(true, { description: 'Only server mode is supported.', default: true }),
    ),
  },
  { additionalProperties: false },
)

export const ConsoleModeSchema = t.UnionEnum(
  ['Off', 'Pty', 'Tty', 'File', 'Socket', 'Tcp', 'Null'],
  { default: undefined },
)

export const SerialConfigSchema = t.Object({
  file: t.Optional(
    t.String({
      description:
        'Required if `mode` is `File`. For `Pty`, it holds the path of the\nPTY once the device has been created.\n',
    }),
  ),
  socket: t.Optional(t.String({ description: 'Required if `mode` is `Socket`.' })),
  tcp: t.Optional(TcpConsoleConfigSchema),
  mode: ConsoleModeSchema,
})

export const ConsoleConfigSchema = t.Object({
  file: t.Optional(
    t.String({
      description:
        'Required if `mode` is `File`. For `Pty`, it holds the path of the\nPTY once the device has been created.\n',
    }),
  ),
  socket: t.Optional(t.String({ description: 'Required if `mode` is `Socket`.' })),
  tcp: t.Optional(TcpConsoleConfigSchema),
  mode: ConsoleModeSchema,
  iommu: t.Optional(IommuTypeSchema),
  id: t.Optional(t.String()),
  pci_segment: t.Optional(t.Integer({ format: 'int16', maximum: 9007199254740991 })),
  pci_device_id: t.Optional(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
})

export const DebugConsoleConfigSchema = t.Object({
  file: t.Optional(t.String({ description: 'Required if `mode` is `File`.' })),
  mode: t.UnionEnum(['Off', 'Tty', 'File', 'Null'], { default: undefined }),
  iobase: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const DeviceConfigSchema = t.Object({
  path: t.Optional(
    t.String({
      description:
        'Sysfs path of the VFIO device. Exactly one of `path` or an\nexternally-opened cdev FD must be supplied; an FD is passed\nout of band via SCM_RIGHTS on the UNIX domain socket, never\nin this body.\n',
    }),
  ),
  iommu: t.Optional(IommuTypeSchema),
  pci_segment: t.Optional(t.Integer({ format: 'int16', maximum: 9007199254740991 })),
  pci_device_id: t.Optional(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
  id: t.Optional(t.String()),
  x_nv_gpudirect_clique: t.Optional(t.Integer({ format: 'int8', maximum: 9007199254740991 })),
  x_exclude_mmap_bars: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ),
})

export const UserDeviceConfigSchema = t.Object({
  socket: t.String(),
  id: t.Optional(t.String()),
  pci_segment: t.Optional(t.Integer({ format: 'int16', maximum: 9007199254740991 })),
  pci_device_id: t.Optional(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
})

export const VdpaConfigSchema = t.Object({
  path: t.String(),
  num_queues: t.Optional(t.Integer({ format: 'uint16', maximum: 9007199254740991, default: 1 })),
  iommu: t.Optional(IommuTypeSchema),
  pci_segment: t.Optional(t.Integer({ format: 'int16', maximum: 9007199254740991 })),
  pci_device_id: t.Optional(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
  id: t.Optional(t.String()),
})

export const VsockConfigSchema = t.Object({
  cid: t.Integer({
    format: 'int64',
    minimum: 3,
    maximum: 4294967294,
    description: 'Guest Vsock CID',
  }),
  socket: t.String({ description: 'Path to UNIX domain socket, used to proxy vsock connections.' }),
  socket_type: t.Optional(
    t.UnionEnum(['Stream', 'SeqPacket'], {
      description: 'UNIX listener socket type for host initiated connections.',
      default: 'Stream',
    }),
  ),
  iommu: t.Optional(IommuTypeSchema),
  pci_segment: t.Optional(t.Integer({ format: 'int16', maximum: 9007199254740991 })),
  pci_device_id: t.Optional(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
  id: t.Optional(t.String()),
})

export const NumaDistanceSchema = t.Object({
  destination: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  distance: t.Integer({ format: 'uint8', maximum: 9007199254740991 }),
})

export const NumaConfigSchema = t.Object({
  guest_numa_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  cpus: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  distances: t.Optional(t.Array(NumaDistanceSchema)),
  memory_zones: t.Optional(t.Array(t.String())),
  pci_segments: t.Optional(t.Array(t.Integer({ format: 'uint16', maximum: 9007199254740991 }))),
  device_id: t.Optional(t.String()),
})

export const RtcConfigSchema = t.Object({
  id: t.Optional(t.String()),
  pci_segment: t.Optional(t.Integer({ format: 'int16', maximum: 9007199254740991 })),
  pci_device_id: t.Optional(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
  iommu: t.Optional(IommuTypeSchema),
})

export const PciSegmentConfigSchema = t.Object({
  pci_segment: t.Optional(t.Integer({ format: 'int16', maximum: 9007199254740991, default: 0 })),
  mmio32_aperture_weight: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  mmio64_aperture_weight: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const PlatformConfigSchema = t.Object({
  num_pci_segments: t.Optional(t.Integer({ format: 'int16', maximum: 9007199254740991 })),
  iommu_segments: t.Optional(t.Array(t.Integer({ format: 'int16', maximum: 9007199254740991 }))),
  iommu_address_width_bits: t.Optional(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
  system_serial_number: t.Optional(t.String()),
  system_uuid: t.Optional(t.String()),
  oem_strings: t.Optional(t.Array(t.String())),
  system_manufacturer: t.Optional(t.String()),
  system_product_name: t.Optional(t.String()),
  system_version: t.Optional(t.String()),
  system_family: t.Optional(t.String()),
  system_sku_number: t.Optional(t.String()),
  chassis_asset_tag: t.Optional(t.String()),
  sev_snp: t.Optional(
    t.Boolean({
      description: 'Set vm_type to SevSnp to enable SEV-SNP.',
      default: false,
      deprecated: true,
    }),
  ),
  iommufd: t.Optional(t.Boolean({ default: true })),
  vfio_p2p_dma: t.Optional(t.Boolean({ default: true })),
  vm_type: t.Optional(t.UnionEnum(['Default', 'SevSnp'], { default: undefined })),
})

export const TpmConfigSchema = t.Object({ socket: t.String() })

export const LandlockConfigSchema = t.Object({ path: t.String(), access: t.String() })

export const VmConfigSchema = t.Object(
  {
    cpus: t.Optional(CpusConfigSchema),
    memory: t.Optional(MemoryConfigSchema),
    payload: PayloadConfigSchema,
    rate_limit_groups: t.Optional(t.Array(RateLimitGroupConfigSchema)),
    disks: t.Optional(t.Array(DiskConfigSchema)),
    net: t.Optional(t.Array(NetConfigSchema)),
    rng: t.Optional(RngConfigSchema),
    balloon: t.Optional(BalloonConfigSchema),
    fs: t.Optional(t.Array(FsConfigSchema)),
    generic_vhost_user: t.Optional(t.Array(GenericVhostUserConfigSchema)),
    pmem: t.Optional(t.Array(PmemConfigSchema)),
    serial: t.Optional(SerialConfigSchema),
    console: t.Optional(ConsoleConfigSchema),
    debug_console: t.Optional(DebugConsoleConfigSchema),
    devices: t.Optional(t.Array(DeviceConfigSchema)),
    user_devices: t.Optional(t.Array(UserDeviceConfigSchema)),
    vdpa: t.Optional(t.Array(VdpaConfigSchema)),
    vsock: t.Optional(VsockConfigSchema),
    numa: t.Optional(t.Array(NumaConfigSchema)),
    watchdog: t.Optional(t.Boolean({ default: false })),
    rtc: t.Optional(RtcConfigSchema),
    pvpanic: t.Optional(t.Boolean({ default: false })),
    pci_segments: t.Optional(t.Array(PciSegmentConfigSchema)),
    platform: t.Optional(PlatformConfigSchema),
    tpm: t.Optional(TpmConfigSchema),
    landlock_enable: t.Optional(t.Boolean({ default: false })),
    landlock_rules: t.Optional(t.Array(LandlockConfigSchema)),
  },
  { description: 'Virtual machine configuration' },
)

export const DeviceNodeSchema = t.Object({
  id: t.String(),
  resources: t.Array(t.Object({})),
  parent: t.Optional(t.String()),
  children: t.Array(t.String()),
  pci_bdf: t.Optional(t.String()),
})

export const VmInfoSchema = t.Object(
  {
    config: VmConfigSchema,
    state: VmStateSchema,
    memory_actual_size: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    device_tree: t.Optional(t.Record(t.String(), DeviceNodeSchema)),
  },
  { description: 'Virtual Machine information' },
)

export const VmCountersSchema = t.Record(
  t.String(),
  t.Object(
    { device_type: t.String({ description: 'The virtio device type, such as block or net' }) },
    { additionalProperties: t.Integer({ format: 'uint64', maximum: 9007199254740991 }) },
  ),
)

export const BalloonStatsSchema = t.Object({
  swap_in: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Memory swapped into the guest in bytes',
    }),
  ),
  swap_out: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Memory swapped out by the guest in bytes',
    }),
  ),
  major_faults: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of major page faults',
    }),
  ),
  minor_faults: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of minor page faults',
    }),
  ),
  free_memory: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unused guest memory in bytes',
    }),
  ),
  total_memory: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total guest memory in bytes',
    }),
  ),
  available_memory: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Guest memory available without swapping in bytes',
    }),
  ),
  disk_caches: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Reclaimable guest disk caches in bytes',
    }),
  ),
  hugetlb_allocations: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of successful hugetlb allocations',
    }),
  ),
  hugetlb_failures: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of failed hugetlb allocations',
    }),
  ),
  oom_kills: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of guest OOM kills reported by Linux',
    }),
  ),
  alloc_stalls: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of guest memory allocation stalls reported by Linux',
    }),
  ),
  async_scans: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Memory scanned asynchronously by Linux in bytes',
    }),
  ),
  direct_scans: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Memory scanned directly by Linux in bytes',
    }),
  ),
  async_reclaims: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Memory reclaimed asynchronously by Linux in bytes',
    }),
  ),
  direct_reclaims: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Memory reclaimed directly by Linux in bytes',
    }),
  ),
})

export const BalloonStatsResponseSchema = t.Object({
  balloon_actual: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Current balloon size in bytes',
  }),
  last_update: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Host UNIX timestamp in milliseconds when statistics were last updated, or zero before the first sample',
  }),
  stats: BalloonStatsSchema,
})

export const PciDeviceInfoSchema = t.Object(
  { id: t.String(), bdf: t.String() },
  { description: 'Information about a PCI device' },
)

export const VmResizeSchema = t.Object({
  desired_vcpus: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  desired_ram: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'desired memory ram in bytes',
    }),
  ),
  desired_balloon: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'desired balloon size in bytes',
    }),
  ),
})

export const VmResizeDiskSchema = t.Object({
  id: t.String({ description: 'disk identifier' }),
  desired_size: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'desired disk size in bytes',
  }),
})

export const VmResizeZoneSchema = t.Object({
  id: t.String(),
  desired_ram: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'desired memory zone size in bytes',
  }),
})

export const VmRemoveDeviceSchema = t.Object({ id: t.String() })

export const SnapshotModeSchema = t.UnionEnum(['Full', 'Delta'], { default: 'Full' })

export const VmSnapshotConfigSchema = t.Object({
  destination_url: t.String(),
  mode: t.Optional(SnapshotModeSchema),
})

export const VmCoredumpDataSchema = t.Object({ destination_url: t.String() })

export const SnapshotClockModeSchema = t.UnionEnum(['Advance', 'Preserve'], {
  description:
    'Whether to advance the guest clock by elapsed wall time when supported (Advance) or restore it without that adjustment (Preserve).\n',
  default: 'Advance',
})

export const MemoryRestoreModeSchema = t.UnionEnum(
  ['Copy', 'OnDemand', 'OnDemandNoBackgroundFetchPages', 'CopyOnWrite'],
  { default: 'Copy' },
)

export const ExternalFdDeviceIdSchema = t.Object({ id: t.String() })

export const ExternalFdNetTargetSchema = t.Object({ Net: ExternalFdDeviceIdSchema })

export const ExternalFdVfioTargetSchema = t.Object({ Vfio: ExternalFdDeviceIdSchema })

export const ExternalFdDeviceTargetSchema = t.Union([
  ExternalFdNetTargetSchema,
  ExternalFdVfioTargetSchema,
])

export const ExternalFdVmTargetSchema = t.Literal('Iommu')

export const ExternalFdTargetSchema = t.Union([
  ExternalFdDeviceTargetSchema,
  ExternalFdVmTargetSchema,
])

export const RestoredNetConfigSchema = t.Object({
  id: t.String(),
  num_fds: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991, default: 0 })),
  fds: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
      description: 'Descriptor numbers in JSON are ignored; use SCM_RIGHTS.',
    }),
  ),
})

export const RestoredVfioConfigSchema = t.Object({
  id: t.String(),
  fd: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The descriptor number in JSON is ignored; use SCM_RIGHTS.',
    }),
  ),
})

export const VmMemoryZoneUpdateDataSchema = t.Object({
  id: t.String({ minLength: 1 }),
  host_numa_node: t.Integer({ format: 'uint32', minimum: 0, maximum: 9007199254740991 }),
})

export const RestoreConfigSchema = t.Object({
  source_url: t.String(),
  prefault: t.Optional(t.Boolean()),
  memory_restore_mode: t.Optional(MemoryRestoreModeSchema),
  net_fds: t.Optional(
    t.Array(RestoredNetConfigSchema, {
      description: 'Deprecated: use external_fds with Net targets instead.\n',
      deprecated: true,
    }),
  ),
  vfio_fds: t.Optional(
    t.Array(RestoredVfioConfigSchema, {
      description: 'Deprecated: use external_fds with Vfio targets instead.\n',
      deprecated: true,
    }),
  ),
  iommufd_fd: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Deprecated: use external_fds with an Iommu target instead.\n',
      deprecated: true,
    }),
  ),
  resume: t.Optional(t.Boolean()),
  clock_restore_mode: t.Optional(SnapshotClockModeSchema),
  zone_updates: t.Optional(t.Array(VmMemoryZoneUpdateDataSchema)),
  serial: t.Optional(SerialConfigSchema),
  console: t.Optional(SerialConfigSchema),
  external_fds: t.Optional(
    t.Array(
      t.Object({
        target: ExternalFdTargetSchema,
        expected_fds: t.Integer({
          format: 'uint64',
          maximum: 9007199254740991,
          description: 'Number of file descriptors expected for this entry.',
        }),
      }),
      {
        description:
          'File descriptor entries and counts. The corresponding descriptors must be supplied out of band via SCM_RIGHTS on the API UNIX socket. Do not combine external_fds with legacy FD fields.\n',
      },
    ),
  ),
})

export const ReceiveMigrationDataSchema = t.Object({
  receiver_url: t.String(),
  clock_restore_mode: t.Optional(SnapshotClockModeSchema),
  vfio_fds: t.Optional(
    t.Array(RestoredVfioConfigSchema, {
      description: 'Deprecated: use external_fds with Vfio targets instead.\n',
      deprecated: true,
    }),
  ),
  iommufd_fd: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Deprecated: use external_fds with an Iommu target instead.\n',
      deprecated: true,
    }),
  ),
  tls_dir: t.Optional(
    t.String({
      description:
        'Directory containing the TLS server certificate (server-cert.pem), the TLS server key (server-key.pem), and the client TLS root CA certificate (ca-cert.pem). TLS is only supported with tcp:<host>:<port> receiver URLs. Recommended for all TCP migrations. Omitting it is only intended for development and testing, as TCP migration is then unencrypted and unauthenticated.\n',
    }),
  ),
  zone_updates: t.Optional(t.Array(VmMemoryZoneUpdateDataSchema)),
  background_fetch_pages: t.Optional(
    t.Boolean({
      description: 'Enable the background thread for faulting all remaining pages.',
      default: true,
    }),
  ),
  serial: t.Optional(SerialConfigSchema),
  console: t.Optional(SerialConfigSchema),
  external_fds: t.Optional(
    t.Array(
      t.Object({
        target: ExternalFdTargetSchema,
        expected_fds: t.Integer({
          format: 'uint64',
          maximum: 9007199254740991,
          description: 'Number of file descriptors expected for this entry.',
        }),
      }),
      {
        description:
          'File descriptor entries and counts. The corresponding descriptors must be supplied out of band via SCM_RIGHTS on the API UNIX socket. Do not combine external_fds with legacy FD fields.\n',
      },
    ),
  ),
})

export const MigrationModeSchema = t.UnionEnum(['MemFDs', 'Precopy', 'Postcopy'], {
  description:
    'Memory transfer mode. MemFDs passes the guest memory backing file descriptors to the destination over a UNIX socket. MemFDs requires every guest memory region to use shared memory or hugepage backing. Precopy transfers all guest memory before the destination resumes. Postcopy resumes the destination first and faults guest pages in on demand.\n',
  default: 'Precopy',
})

export const TimeoutStrategySchema = t.UnionEnum(['Cancel', 'Ignore'], {
  description:
    'The strategy to apply when the migration timeout is reached. Cancel will abort the migration and keep the VM running on the source. Ignore will proceed with the migration regardless of the downtime requirement.\n',
  default: 'Cancel',
})

export const SendMigrationDataSchema = t.Object({
  destination_url: t.String(),
  local: t.Optional(
    t.Boolean({
      description:
        'Deprecated: set memory_mode to "MemFDs" instead. If true, the request is treated as if memory_mode were "MemFDs".\n',
      default: false,
      deprecated: true,
    }),
  ),
  preserve_source: t.Optional(
    t.Boolean({
      description:
        'Keep the source VM alive in a paused state after migration completes. This is only supported when memory_mode is "MemFDs" or the deprecated local property is true.\n',
      default: false,
    }),
  ),
  downtime_ms: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      description:
        'The maximum downtime the migration aims for, in milliseconds. Defaults to 300ms.\n',
      default: 300,
    }),
  ),
  timeout_s: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      description:
        'The timeout for the migration (maximum total duration), in seconds. Defaults to 3600s (one hour).\n',
      default: 3600,
    }),
  ),
  timeout_strategy: t.Optional(TimeoutStrategySchema),
  connections: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 128,
      description:
        'The number of parallel TCP connections to use for migration. Must be between 1 and 128. Multiple connections are not supported with UNIX domain socket migration.\n',
      default: 1,
    }),
  ),
  tls_dir: t.Optional(
    t.String({
      description:
        'Directory containing the TLS root CA certificate (ca-cert.pem), the TLS client certificate (client-cert.pem), and TLS client key (client-key.pem). TLS is only supported with tcp:<host>:<port> destination URLs. Recommended for all TCP migrations. Omitting it is only intended for development and testing, as TCP migration is then unencrypted and unauthenticated.\n',
    }),
  ),
  memory_mode: t.Optional(MigrationModeSchema),
})

export const VmAddUserDeviceSchema = t.Object({
  socket: t.String(),
  pci_segment: t.Optional(t.Integer({ format: 'int16', maximum: 9007199254740991 })),
  pci_device_id: t.Optional(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
  id: t.Optional(t.String()),
})
