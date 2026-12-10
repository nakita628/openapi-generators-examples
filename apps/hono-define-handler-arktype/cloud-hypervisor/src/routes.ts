import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const VmmPingResponseSchema = type({
  build_version: 'string',
  version: 'string',
  pid: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  features: 'string[]',
}).describe('Virtual Machine Monitor information')

export type VmmPingResponse = typeof VmmPingResponseSchema.infer

export const VmStateSchema = type("'Created' | 'Running' | 'Shutdown' | 'Paused' | 'BreakPoint'")

export type VmState = typeof VmStateSchema.infer

export const CpuTopologySchema = type({
  threads_per_core: 'number.integer',
  cores_per_die: 'number.integer',
  dies_per_package: 'number.integer',
  packages: 'number.integer',
})

export type CpuTopology = typeof CpuTopologySchema.infer

export const CpuAffinitySchema = type({ vcpu: 'number.integer', host_cpus: 'number.integer[]' })

export type CpuAffinity = typeof CpuAffinitySchema.infer

export const CpuFeaturesSchema = type({ 'amx?': 'boolean' })

export type CpuFeatures = typeof CpuFeaturesSchema.infer

export const CoreSchedulingModeSchema = type("'Vm' | 'Vcpu' | 'Off'")

export type CoreSchedulingMode = typeof CoreSchedulingModeSchema.infer

export const CpuProfileConfigSchema = type("'Host'")
  .or(
    type({
      File: type('string').describe(
        'Path to a JSON CPU profile on the VMM host. The file must remain available with unchanged contents for reboot and restore, including at a migration destination.',
      ),
      '+': 'reject',
    }),
  )
  .describe(
    'CPU profile. File selects a JSON profile by path and is supported on x86-64 with KVM. Other platforms support Host only.',
  )

export type CpuProfileConfig = typeof CpuProfileConfigSchema.infer

export const CpuidValueSchema = type('string')
  .and(/^0x[0-9a-fA-F]{1,8}$/)
  .describe('Unsigned 32-bit value encoded as a 0x-prefixed hex string.')

export type CpuidValue = typeof CpuidValueSchema.infer

export const CpuidOverrideSchema = type({
  leaf: CpuidValueSchema,
  subleaf: CpuidValueSchema,
  eax: CpuidValueSchema,
  ebx: CpuidValueSchema,
  ecx: CpuidValueSchema,
  edx: CpuidValueSchema,
})

export type CpuidOverride = typeof CpuidOverrideSchema.infer

export const CpusConfigSchema = type({
  boot_vcpus: 'number.integer >= 1',
  max_vcpus: 'number.integer >= 1',
  'topology?': CpuTopologySchema,
  'kvm_hyperv?': 'boolean',
  'kvm_hint_realtime?': type('boolean').describe(
    'Advertise KVM_HINTS_REALTIME to the guest (x86-64 with KVM only)',
  ),
  'max_phys_bits?': 'number.integer',
  'nested?': 'boolean',
  'affinity?': type(CpuAffinitySchema).array(),
  'features?': CpuFeaturesSchema,
  'core_scheduling?': CoreSchedulingModeSchema,
  'profile?': CpuProfileConfigSchema,
  'x-cpuid-overrides?': type(CpuidOverrideSchema)
    .array()
    .describe(
      'Experimental x86-64 common CPUID register overrides, applied in order after the selected CPU profile and before per-vCPU adjustments. The caller must ensure host compatibility.\n',
    ),
})

export type CpusConfig = typeof CpusConfigSchema.infer

export const MemoryZoneConfigSchema = type({
  id: 'string',
  size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'file?': 'string',
  'mergeable?': 'boolean',
  'shared?': 'boolean',
  'hugepages?': 'boolean',
  'hugepage_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'host_numa_node?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hotplug_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'hotplugged_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'prefault?': 'boolean',
  'reserve?': type('boolean').describe('Defaults to the value of hugepages.'),
})

export type MemoryZoneConfig = typeof MemoryZoneConfigSchema.infer

export const MemoryConfigSchema = type({
  size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'hotplug_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'hotplugged_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'mergeable?': 'boolean',
  'hotplug_method?': type("'Acpi' | 'VirtioMem'").describe(
    'ACPI memory hotplug is deprecated and will be removed in a future release. Use VirtioMem instead.',
  ),
  'shared?': 'boolean',
  'hugepages?': 'boolean',
  'hugepage_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'prefault?': 'boolean',
  'reserve?': type('boolean').describe('Defaults to the value of hugepages.'),
  'thp?': 'boolean',
  'zones?': type(MemoryZoneConfigSchema).array(),
})

export type MemoryConfig = typeof MemoryConfigSchema.infer

export const PayloadConfigSchema = type({
  'firmware?': 'string',
  'kernel?': 'string',
  'cmdline?': 'string',
  'initramfs?': 'string',
  'igvm?': 'string',
  'host_data?': 'string',
}).describe('Payloads to boot in guest')

export type PayloadConfig = typeof PayloadConfigSchema.infer

export const TokenBucketSchema = type({
  size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('The total number of tokens this bucket can hold.'),
  'one_time_burst?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('The initial size of a token bucket.'),
  refill_time: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('The amount of milliseconds it takes for the bucket to refill.'),
  'burst_rate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe(
      'The peak rate in tokens per second (bytes/s for bandwidth, operations/s for ops). Enables bounded bursts.',
    ),
  'burst_seconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe(
      'The burst length in seconds, with depth equal to burst_rate times burst_seconds. Requires burst_rate and defaults to 1 when burst_rate is set.',
    ),
  'burst_recharge_seconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe(
      'The seconds to regain full burst credit from empty while idle. Requires burst_rate and defaults to burst_rate times burst_seconds divided by the sustained rate.',
    ),
}).describe(
  'A plain bucket holds _size_ tokens, refills over _refill_time_ milliseconds, and allows initial _one_time_burst_ credit that does not replenish. Available tokens can be consumed at device speed. With bounded bursts, _size_ and _refill_time_ define the sustained rate, and the full initial depth is _burst_rate_ times _burst_seconds_. A peak bucket holds _burst_rate_ tokens and refills at _burst_rate_ tokens/s; requests need both meters. This is a token-bucket envelope, not a strict per-second ceiling, and oversized requests carry debt. Optional _burst_recharge_seconds_ changes idle recharge time without increasing the rate under continuous demand.',
)

export type TokenBucket = typeof TokenBucketSchema.infer

export const RateLimiterConfigSchema = type({
  'bandwidth?': TokenBucketSchema,
  'ops?': TokenBucketSchema,
}).describe(
  'Defines an IO rate limiter with independent bytes/s and ops/s limits. Limits are defined by configuring each of the _bandwidth_ and _ops_ token buckets.',
)

export type RateLimiterConfig = typeof RateLimiterConfigSchema.infer

export const RateLimitGroupConfigSchema = type({
  id: 'string',
  rate_limiter_config: RateLimiterConfigSchema,
})

export type RateLimitGroupConfig = typeof RateLimitGroupConfigSchema.infer

export const IommuTypeSchema = type("'Off' | 'Virtio' | 'Smmuv3'").describe(
  'Virtual IOMMU the device is attached to.',
)

export type IommuType = typeof IommuTypeSchema.infer

export const VirtQueueAffinitySchema = type({
  queue_index: 'number.integer',
  host_cpus: 'number.integer[]',
})

export type VirtQueueAffinity = typeof VirtQueueAffinitySchema.infer

export const ImageTypeSchema = type(
  "'FlatVmdk' | 'FixedVhd' | 'Qcow2' | 'Raw' | 'Vhdx' | 'Unknown'",
).describe('Unknown is only valid for vhost-user disks.')

export type ImageType = typeof ImageTypeSchema.infer

export const LockGranularitySchema = type("'ByteRange' | 'Full'")

export type LockGranularity = typeof LockGranularitySchema.infer

export const DiskConfigSchema = type({
  'path?': 'string',
  'readonly?': 'boolean',
  'direct?': 'boolean',
  'iommu?': IommuTypeSchema,
  'num_queues?': 'number.integer',
  'queue_size?': 'number.integer',
  'vhost_user?': 'boolean',
  'vhost_socket?': 'string',
  'rate_limiter_config?': RateLimiterConfigSchema,
  'pci_segment?': 'number.integer',
  'pci_device_id?': 'number.integer',
  'id?': 'string',
  'serial?': 'string',
  'rate_limit_group?': 'string',
  'queue_affinity?': type(VirtQueueAffinitySchema).array(),
  'backing_files?': 'boolean',
  'sparse?': 'boolean',
  'image_type?': ImageTypeSchema,
  'lock_granularity?': LockGranularitySchema,
  'guest_block_size?': 'number.integer',
}).describe('image_type is required unless vhost_user is true.')

export type DiskConfig = typeof DiskConfigSchema.infer

export const NetConfigSchema = type({
  'tap?': 'string',
  'ip?': type('string').describe(
    'IPv4 or IPv6 address. If omitted, no address is assigned to the TAP device.',
  ),
  'mask?': type('string').describe(
    'Must be a valid IPv4 netmask if ip is an IPv4 address or a valid IPv6 netmask if ip is an IPv6 address.',
  ),
  'mac?': 'string',
  'host_mac?': 'string',
  'mtu?': 'number.integer',
  'iommu?': IommuTypeSchema,
  'num_queues?': 'number.integer',
  'queue_size?': 'number.integer',
  'vhost_user?': 'boolean',
  'vhost_socket?': 'string',
  'vhost_mode?': "'Client' | 'Server'",
  'id?': 'string',
  'pci_segment?': 'number.integer',
  'pci_device_id?': 'number.integer',
  'rate_limiter_config?': RateLimiterConfigSchema,
  'offload_tso?': 'boolean',
  'offload_ufo?': 'boolean',
  'offload_csum?': 'boolean',
})

export type NetConfig = typeof NetConfigSchema.infer

export const RngConfigSchema = type({
  'id?': 'string',
  'pci_segment?': 'number.integer',
  'pci_device_id?': 'number.integer',
  'iommu?': IommuTypeSchema,
  src: 'string',
})

export type RngConfig = typeof RngConfigSchema.infer

export const BalloonConfigSchema = type({
  'id?': 'string',
  'pci_segment?': 'number.integer',
  'pci_device_id?': 'number.integer',
  'iommu?': IommuTypeSchema,
  size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'deflate_on_oom?': type('boolean').describe(
    'Deflate balloon when the guest is under memory pressure.',
  ),
  'free_page_reporting?': type('boolean').describe('Enable guest to report free pages.'),
})

export type BalloonConfig = typeof BalloonConfigSchema.infer

export const FsConfigSchema = type({
  tag: 'string',
  socket: 'string',
  'num_queues?': 'number.integer',
  'queue_size?': 'number.integer',
  'pci_segment?': 'number.integer',
  'pci_device_id?': 'number.integer',
  'id?': 'string',
})

export type FsConfig = typeof FsConfigSchema.infer

export const GenericVhostUserConfigSchema = type({
  socket: 'string',
  queue_sizes: 'number.integer[]',
  'pci_segment?': 'number.integer',
  'pci_device_id?': 'number.integer',
  'id?': 'string',
  device_type: 'number.integer >= 0 & number.integer <= 4294967295',
})

export type GenericVhostUserConfig = typeof GenericVhostUserConfigSchema.infer

export const PmemConfigSchema = type({
  file: 'string',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'iommu?': IommuTypeSchema,
  'discard_writes?': 'boolean',
  'readonly?': 'boolean',
  'pci_segment?': 'number.integer',
  'pci_device_id?': 'number.integer',
  'id?': 'string',
})

export type PmemConfig = typeof PmemConfigSchema.infer

export const TcpConsoleConfigSchema = type({
  address: type('string').describe(
    'Loopback IPv4 or IPv6 literal and a nonzero port.\nIPv6 addresses must be enclosed in brackets.\nHostnames are not accepted.\n',
  ),
  'server?': type('true').describe('Only server mode is supported.'),
  '+': 'reject',
})

export type TcpConsoleConfig = typeof TcpConsoleConfigSchema.infer

export const ConsoleModeSchema = type("'Off' | 'Pty' | 'Tty' | 'File' | 'Socket' | 'Tcp' | 'Null'")

export type ConsoleMode = typeof ConsoleModeSchema.infer

export const SerialConfigSchema = type({
  'file?': type('string').describe(
    'Required if `mode` is `File`. For `Pty`, it holds the path of the\nPTY once the device has been created.\n',
  ),
  'socket?': type('string').describe('Required if `mode` is `Socket`.'),
  'tcp?': TcpConsoleConfigSchema.describe('Required if `mode` is `Tcp`.'),
  mode: ConsoleModeSchema,
})

export type SerialConfig = typeof SerialConfigSchema.infer

export const ConsoleConfigSchema = type({
  'file?': type('string').describe(
    'Required if `mode` is `File`. For `Pty`, it holds the path of the\nPTY once the device has been created.\n',
  ),
  'socket?': type('string').describe('Required if `mode` is `Socket`.'),
  'tcp?': TcpConsoleConfigSchema.describe('Required if `mode` is `Tcp`.'),
  mode: ConsoleModeSchema,
  'iommu?': IommuTypeSchema,
  'id?': 'string',
  'pci_segment?': 'number.integer',
  'pci_device_id?': 'number.integer',
})

export type ConsoleConfig = typeof ConsoleConfigSchema.infer

export const DebugConsoleConfigSchema = type({
  'file?': type('string').describe('Required if `mode` is `File`.'),
  mode: "'Off' | 'Tty' | 'File' | 'Null'",
  'iobase?': 'number.integer',
})

export type DebugConsoleConfig = typeof DebugConsoleConfigSchema.infer

export const DeviceConfigSchema = type({
  'path?': type('string').describe(
    'Sysfs path of the VFIO device. Exactly one of `path` or an\nexternally-opened cdev FD must be supplied; an FD is passed\nout of band via SCM_RIGHTS on the UNIX domain socket, never\nin this body.\n',
  ),
  'iommu?': IommuTypeSchema,
  'pci_segment?': 'number.integer',
  'pci_device_id?': 'number.integer',
  'id?': 'string',
  'x_nv_gpudirect_clique?': 'number.integer',
  'x_exclude_mmap_bars?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
})

export type DeviceConfig = typeof DeviceConfigSchema.infer

export const UserDeviceConfigSchema = type({
  socket: 'string',
  'id?': 'string',
  'pci_segment?': 'number.integer',
  'pci_device_id?': 'number.integer',
})

export type UserDeviceConfig = typeof UserDeviceConfigSchema.infer

export const VdpaConfigSchema = type({
  path: 'string',
  'num_queues?': 'number.integer',
  'iommu?': IommuTypeSchema,
  'pci_segment?': 'number.integer',
  'pci_device_id?': 'number.integer',
  'id?': 'string',
})

export type VdpaConfig = typeof VdpaConfigSchema.infer

export const VsockConfigSchema = type({
  cid: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 3n || ctx.mustBe('at least 3'))
    .narrow((data, ctx) => data <= 4294967294n || ctx.mustBe('at most 4294967294'))
    .describe('Guest Vsock CID'),
  socket: type('string').describe('Path to UNIX domain socket, used to proxy vsock connections.'),
  'socket_type?': type("'Stream' | 'SeqPacket'").describe(
    'UNIX listener socket type for host initiated connections.',
  ),
  'iommu?': IommuTypeSchema,
  'pci_segment?': 'number.integer',
  'pci_device_id?': 'number.integer',
  'id?': 'string',
})

export type VsockConfig = typeof VsockConfigSchema.infer

export const NumaDistanceSchema = type({
  destination: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  distance: 'number.integer',
})

export type NumaDistance = typeof NumaDistanceSchema.infer

export const NumaConfigSchema = type({
  guest_numa_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'cpus?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'distances?': type(NumaDistanceSchema).array(),
  'memory_zones?': 'string[]',
  'pci_segments?': 'number.integer[]',
  'device_id?': 'string',
})

export type NumaConfig = typeof NumaConfigSchema.infer

export const RtcConfigSchema = type({
  'id?': 'string',
  'pci_segment?': 'number.integer',
  'pci_device_id?': 'number.integer',
  'iommu?': IommuTypeSchema,
})

export type RtcConfig = typeof RtcConfigSchema.infer

export const PciSegmentConfigSchema = type({
  'pci_segment?': 'number.integer',
  'mmio32_aperture_weight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mmio64_aperture_weight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type PciSegmentConfig = typeof PciSegmentConfigSchema.infer

export const PlatformConfigSchema = type({
  'num_pci_segments?': 'number.integer',
  'iommu_segments?': 'number.integer[]',
  'iommu_address_width_bits?': 'number.integer',
  'system_serial_number?': 'string',
  'system_uuid?': 'string',
  'oem_strings?': 'string[]',
  'system_manufacturer?': 'string',
  'system_product_name?': 'string',
  'system_version?': 'string',
  'system_family?': 'string',
  'system_sku_number?': 'string',
  'chassis_asset_tag?': 'string',
  'sev_snp?': type('boolean').describe('Set vm_type to SevSnp to enable SEV-SNP.'),
  'iommufd?': 'boolean',
  'vfio_p2p_dma?': 'boolean',
  'vm_type?': "'Default' | 'SevSnp'",
})

export type PlatformConfig = typeof PlatformConfigSchema.infer

export const TpmConfigSchema = type({ socket: 'string' })

export type TpmConfig = typeof TpmConfigSchema.infer

export const LandlockConfigSchema = type({ path: 'string', access: 'string' })

export type LandlockConfig = typeof LandlockConfigSchema.infer

export const VmConfigSchema = type({
  'cpus?': CpusConfigSchema,
  'memory?': MemoryConfigSchema,
  payload: PayloadConfigSchema,
  'rate_limit_groups?': type(RateLimitGroupConfigSchema).array(),
  'disks?': type(DiskConfigSchema).array(),
  'net?': type(NetConfigSchema).array(),
  'rng?': RngConfigSchema,
  'balloon?': BalloonConfigSchema,
  'fs?': type(FsConfigSchema).array(),
  'generic_vhost_user?': type(GenericVhostUserConfigSchema).array(),
  'pmem?': type(PmemConfigSchema).array(),
  'serial?': SerialConfigSchema,
  'console?': ConsoleConfigSchema,
  'debug_console?': DebugConsoleConfigSchema,
  'devices?': type(DeviceConfigSchema).array(),
  'user_devices?': type(UserDeviceConfigSchema).array(),
  'vdpa?': type(VdpaConfigSchema).array(),
  'vsock?': VsockConfigSchema,
  'numa?': type(NumaConfigSchema).array(),
  'watchdog?': 'boolean',
  'rtc?': RtcConfigSchema,
  'pvpanic?': 'boolean',
  'pci_segments?': type(PciSegmentConfigSchema).array(),
  'platform?': PlatformConfigSchema,
  'tpm?': TpmConfigSchema,
  'landlock_enable?': 'boolean',
  'landlock_rules?': type(LandlockConfigSchema).array(),
}).describe('Virtual machine configuration')

export type VmConfig = typeof VmConfigSchema.infer

export const DeviceNodeSchema = type({
  id: 'string',
  resources: type(type({})).array(),
  'parent?': 'string',
  children: 'string[]',
  'pci_bdf?': 'string',
})

export type DeviceNode = typeof DeviceNodeSchema.infer

export const VmInfoSchema = type({
  config: VmConfigSchema,
  state: VmStateSchema,
  memory_actual_size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'device_tree?': type({ '[string]': DeviceNodeSchema }),
}).describe('Virtual Machine information')

export type VmInfo = typeof VmInfoSchema.infer

export const VmCountersSchema = type({
  '[string]': type({
    device_type: type('string').describe('The virtio device type, such as block or net'),
  }).narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['device_type'].includes(key) ||
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
          )
          .allows(value),
    ),
  ),
})

export type VmCounters = typeof VmCountersSchema.infer

export const BalloonStatsSchema = type({
  'swap_in?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Memory swapped into the guest in bytes'),
  'swap_out?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Memory swapped out by the guest in bytes'),
  'major_faults?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of major page faults'),
  'minor_faults?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of minor page faults'),
  'free_memory?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unused guest memory in bytes'),
  'total_memory?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total guest memory in bytes'),
  'available_memory?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Guest memory available without swapping in bytes'),
  'disk_caches?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Reclaimable guest disk caches in bytes'),
  'hugetlb_allocations?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of successful hugetlb allocations'),
  'hugetlb_failures?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of failed hugetlb allocations'),
  'oom_kills?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of guest OOM kills reported by Linux'),
  'alloc_stalls?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of guest memory allocation stalls reported by Linux'),
  'async_scans?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Memory scanned asynchronously by Linux in bytes'),
  'direct_scans?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Memory scanned directly by Linux in bytes'),
  'async_reclaims?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Memory reclaimed asynchronously by Linux in bytes'),
  'direct_reclaims?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Memory reclaimed directly by Linux in bytes'),
})

export type BalloonStats = typeof BalloonStatsSchema.infer

export const BalloonStatsResponseSchema = type({
  balloon_actual: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Current balloon size in bytes'),
  last_update: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Host UNIX timestamp in milliseconds when statistics were last updated, or zero before the first sample',
    ),
  stats: BalloonStatsSchema,
})

export type BalloonStatsResponse = typeof BalloonStatsResponseSchema.infer

export const PciDeviceInfoSchema = type({ id: 'string', bdf: 'string' }).describe(
  'Information about a PCI device',
)

export type PciDeviceInfo = typeof PciDeviceInfoSchema.infer

export const VmResizeSchema = type({
  'desired_vcpus?': 'number.integer >= 1',
  'desired_ram?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('desired memory ram in bytes'),
  'desired_balloon?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('desired balloon size in bytes'),
})

export type VmResize = typeof VmResizeSchema.infer

export const VmResizeDiskSchema = type({
  id: type('string').describe('disk identifier'),
  desired_size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('desired disk size in bytes'),
})

export type VmResizeDisk = typeof VmResizeDiskSchema.infer

export const VmResizeZoneSchema = type({
  id: 'string',
  desired_ram: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('desired memory zone size in bytes'),
})

export type VmResizeZone = typeof VmResizeZoneSchema.infer

export const VmRemoveDeviceSchema = type({ id: 'string' })

export type VmRemoveDevice = typeof VmRemoveDeviceSchema.infer

export const SnapshotModeSchema = type("'Full' | 'Delta'")

export type SnapshotMode = typeof SnapshotModeSchema.infer

export const VmSnapshotConfigSchema = type({
  destination_url: 'string',
  'mode?': SnapshotModeSchema,
})

export type VmSnapshotConfig = typeof VmSnapshotConfigSchema.infer

export const VmCoredumpDataSchema = type({ destination_url: 'string' })

export type VmCoredumpData = typeof VmCoredumpDataSchema.infer

export const SnapshotClockModeSchema = type("'Advance' | 'Preserve'").describe(
  'Whether to advance the guest clock by elapsed wall time when supported (Advance) or restore it without that adjustment (Preserve).\n',
)

export type SnapshotClockMode = typeof SnapshotClockModeSchema.infer

export const MemoryRestoreModeSchema = type(
  "'Copy' | 'OnDemand' | 'OnDemandNoBackgroundFetchPages' | 'CopyOnWrite'",
)

export type MemoryRestoreMode = typeof MemoryRestoreModeSchema.infer

export const ExternalFdDeviceIdSchema = type({ id: 'string' })

export type ExternalFdDeviceId = typeof ExternalFdDeviceIdSchema.infer

export const ExternalFdNetTargetSchema = type({ Net: ExternalFdDeviceIdSchema })

export type ExternalFdNetTarget = typeof ExternalFdNetTargetSchema.infer

export const ExternalFdVfioTargetSchema = type({ Vfio: ExternalFdDeviceIdSchema })

export type ExternalFdVfioTarget = typeof ExternalFdVfioTargetSchema.infer

export const ExternalFdDeviceTargetSchema = type(ExternalFdNetTargetSchema).or(
  ExternalFdVfioTargetSchema,
)

export type ExternalFdDeviceTarget = typeof ExternalFdDeviceTargetSchema.infer

export const ExternalFdVmTargetSchema = type("'Iommu'")

export type ExternalFdVmTarget = typeof ExternalFdVmTargetSchema.infer

export const ExternalFdTargetSchema = type(ExternalFdDeviceTargetSchema).or(
  ExternalFdVmTargetSchema,
)

export type ExternalFdTarget = typeof ExternalFdTargetSchema.infer

export const RestoredNetConfigSchema = type({
  id: 'string',
  'num_fds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  'fds?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('Descriptor numbers in JSON are ignored; use SCM_RIGHTS.'),
})

export type RestoredNetConfig = typeof RestoredNetConfigSchema.infer

export const RestoredVfioConfigSchema = type({
  id: 'string',
  'fd?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The descriptor number in JSON is ignored; use SCM_RIGHTS.',
  ),
})

export type RestoredVfioConfig = typeof RestoredVfioConfigSchema.infer

export const VmMemoryZoneUpdateDataSchema = type({
  id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  host_numa_node: 'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0',
})

export type VmMemoryZoneUpdateData = typeof VmMemoryZoneUpdateDataSchema.infer

export const RestoreConfigSchema = type({
  source_url: 'string',
  'prefault?': 'boolean',
  'memory_restore_mode?': MemoryRestoreModeSchema,
  'net_fds?': type(RestoredNetConfigSchema)
    .array()
    .describe('Deprecated: use external_fds with Net targets instead.\n'),
  'vfio_fds?': type(RestoredVfioConfigSchema)
    .array()
    .describe('Deprecated: use external_fds with Vfio targets instead.\n'),
  'iommufd_fd?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Deprecated: use external_fds with an Iommu target instead.\n',
  ),
  'resume?': 'boolean',
  'clock_restore_mode?': SnapshotClockModeSchema,
  'zone_updates?': type(VmMemoryZoneUpdateDataSchema).array(),
  'serial?': SerialConfigSchema.describe(
    'New output of the serial console, in the mode of the snapshot.',
  ),
  'console?': SerialConfigSchema.describe(
    'New output of the virtio console, in the mode of the snapshot.',
  ),
  'external_fds?': type(
    type({
      target: ExternalFdTargetSchema,
      expected_fds: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .describe('Number of file descriptors expected for this entry.'),
    }),
  )
    .array()
    .describe(
      'File descriptor entries and counts. The corresponding descriptors must be supplied out of band via SCM_RIGHTS on the API UNIX socket. Do not combine external_fds with legacy FD fields.\n',
    ),
})

export type RestoreConfig = typeof RestoreConfigSchema.infer

export const ReceiveMigrationDataSchema = type({
  receiver_url: 'string',
  'clock_restore_mode?': SnapshotClockModeSchema,
  'vfio_fds?': type(RestoredVfioConfigSchema)
    .array()
    .describe('Deprecated: use external_fds with Vfio targets instead.\n'),
  'iommufd_fd?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Deprecated: use external_fds with an Iommu target instead.\n',
  ),
  'tls_dir?': type('string').describe(
    'Directory containing the TLS server certificate (server-cert.pem), the TLS server key (server-key.pem), and the client TLS root CA certificate (ca-cert.pem). TLS is only supported with tcp:<host>:<port> receiver URLs. Recommended for all TCP migrations. Omitting it is only intended for development and testing, as TCP migration is then unencrypted and unauthenticated.\n',
  ),
  'zone_updates?': type(VmMemoryZoneUpdateDataSchema).array(),
  'background_fetch_pages?': type('boolean').describe(
    'Enable the background thread for faulting all remaining pages.',
  ),
  'serial?': SerialConfigSchema.describe(
    'New output of the serial console, in the mode of the source VM.',
  ),
  'console?': SerialConfigSchema.describe(
    'New output of the virtio console, in the mode of the source VM.',
  ),
  'external_fds?': type(
    type({
      target: ExternalFdTargetSchema,
      expected_fds: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .describe('Number of file descriptors expected for this entry.'),
    }),
  )
    .array()
    .describe(
      'File descriptor entries and counts. The corresponding descriptors must be supplied out of band via SCM_RIGHTS on the API UNIX socket. Do not combine external_fds with legacy FD fields.\n',
    ),
})

export type ReceiveMigrationData = typeof ReceiveMigrationDataSchema.infer

export const MigrationModeSchema = type("'MemFDs' | 'Precopy' | 'Postcopy'").describe(
  'Memory transfer mode. MemFDs passes the guest memory backing file descriptors to the destination over a UNIX socket. MemFDs requires every guest memory region to use shared memory or hugepage backing. Precopy transfers all guest memory before the destination resumes. Postcopy resumes the destination first and faults guest pages in on demand.\n',
)

export type MigrationMode = typeof MigrationModeSchema.infer

export const TimeoutStrategySchema = type("'Cancel' | 'Ignore'").describe(
  'The strategy to apply when the migration timeout is reached. Cancel will abort the migration and keep the VM running on the source. Ignore will proceed with the migration regardless of the downtime requirement.\n',
)

export type TimeoutStrategy = typeof TimeoutStrategySchema.infer

export const SendMigrationDataSchema = type({
  destination_url: 'string',
  'local?': type('boolean').describe(
    'Deprecated: set memory_mode to "MemFDs" instead. If true, the request is treated as if memory_mode were "MemFDs".\n',
  ),
  'preserve_source?': type('boolean').describe(
    'Keep the source VM alive in a paused state after migration completes. This is only supported when memory_mode is "MemFDs" or the deprecated local property is true.\n',
  ),
  'downtime_ms?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe('The maximum downtime the migration aims for, in milliseconds. Defaults to 300ms.\n'),
  'timeout_s?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe(
      'The timeout for the migration (maximum total duration), in seconds. Defaults to 3600s (one hour).\n',
    ),
  'timeout_strategy?': TimeoutStrategySchema,
  'connections?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 128n || ctx.mustBe('at most 128'))
    .describe(
      'The number of parallel TCP connections to use for migration. Must be between 1 and 128. Multiple connections are not supported with UNIX domain socket migration.\n',
    ),
  'tls_dir?': type('string').describe(
    'Directory containing the TLS root CA certificate (ca-cert.pem), the TLS client certificate (client-cert.pem), and TLS client key (client-key.pem). TLS is only supported with tcp:<host>:<port> destination URLs. Recommended for all TCP migrations. Omitting it is only intended for development and testing, as TCP migration is then unencrypted and unauthenticated.\n',
  ),
  'memory_mode?': MigrationModeSchema,
})

export type SendMigrationData = typeof SendMigrationDataSchema.infer

export const VmAddUserDeviceSchema = type({
  socket: 'string',
  'pci_segment?': 'number.integer',
  'pci_device_id?': 'number.integer',
  'id?': 'string',
})

export type VmAddUserDevice = typeof VmAddUserDeviceSchema.infer

export const getVmmPingHandler = defineHandler({
  response: { '~standard': VmmPingResponseSchema['~standard'] },
})

export const putVmmShutdownHandler = defineHandler({})

export const getVmInfoHandler = defineHandler({
  response: { '~standard': VmInfoSchema['~standard'] },
})

export const getVmCountersHandler = defineHandler({
  response: { '~standard': VmCountersSchema['~standard'] },
})

export const getVmBalloonStatsHandler = defineHandler({
  response: { '~standard': BalloonStatsResponseSchema['~standard'] },
})

export const putVmCreateHandler = defineHandler({
  json: { '~standard': VmConfigSchema['~standard'] },
})

export const putVmDeleteHandler = defineHandler({})

export const putVmBootHandler = defineHandler({})

export const putVmPauseHandler = defineHandler({})

export const putVmResumeHandler = defineHandler({})

export const putVmShutdownHandler = defineHandler({})

export const putVmRebootHandler = defineHandler({})

export const putVmPowerButtonHandler = defineHandler({})

export const putVmResizeHandler = defineHandler({
  json: { '~standard': VmResizeSchema['~standard'] },
})

export const putVmResizeDiskHandler = defineHandler({
  json: { '~standard': VmResizeDiskSchema['~standard'] },
})

export const putVmResizeZoneHandler = defineHandler({
  json: { '~standard': VmResizeZoneSchema['~standard'] },
})

export const putVmAddDeviceHandler = defineHandler({
  json: { '~standard': DeviceConfigSchema['~standard'] },
  response: { '~standard': PciDeviceInfoSchema['~standard'] },
})

export const putVmRemoveDeviceHandler = defineHandler({
  json: { '~standard': VmRemoveDeviceSchema['~standard'] },
})

export const putVmAddDiskHandler = defineHandler({
  json: { '~standard': DiskConfigSchema['~standard'] },
  response: { '~standard': PciDeviceInfoSchema['~standard'] },
})

export const putVmAddFsHandler = defineHandler({
  json: { '~standard': FsConfigSchema['~standard'] },
  response: { '~standard': PciDeviceInfoSchema['~standard'] },
})

export const putVmAddGenericVhostUserHandler = defineHandler({
  json: { '~standard': GenericVhostUserConfigSchema['~standard'] },
  response: { '~standard': PciDeviceInfoSchema['~standard'] },
})

export const putVmAddPmemHandler = defineHandler({
  json: { '~standard': PmemConfigSchema['~standard'] },
  response: { '~standard': PciDeviceInfoSchema['~standard'] },
})

export const putVmAddNetHandler = defineHandler({
  json: { '~standard': NetConfigSchema['~standard'] },
  response: { '~standard': PciDeviceInfoSchema['~standard'] },
})

export const putVmAddVsockHandler = defineHandler({
  json: { '~standard': VsockConfigSchema['~standard'] },
  response: { '~standard': PciDeviceInfoSchema['~standard'] },
})

export const putVmAddVdpaHandler = defineHandler({
  json: { '~standard': VdpaConfigSchema['~standard'] },
  response: { '~standard': PciDeviceInfoSchema['~standard'] },
})

export const putVmAddUserDeviceHandler = defineHandler({
  json: { '~standard': VmAddUserDeviceSchema['~standard'] },
  response: { '~standard': PciDeviceInfoSchema['~standard'] },
})

export const putVmSnapshotHandler = defineHandler({
  json: { '~standard': VmSnapshotConfigSchema['~standard'] },
})

export const putVmCoredumpHandler = defineHandler({
  json: { '~standard': VmCoredumpDataSchema['~standard'] },
})

export const putVmNmiHandler = defineHandler({})

export const putVmRestoreHandler = defineHandler({
  json: { '~standard': RestoreConfigSchema['~standard'] },
})

export const putVmReceiveMigrationHandler = defineHandler({
  json: { '~standard': ReceiveMigrationDataSchema['~standard'] },
})

export const putVmSendMigrationHandler = defineHandler({
  json: { '~standard': SendMigrationDataSchema['~standard'] },
})

export const putVmCancelMigrationHandler = defineHandler({})
