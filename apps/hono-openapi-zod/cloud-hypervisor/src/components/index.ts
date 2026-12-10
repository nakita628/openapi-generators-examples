import * as z from 'zod'

export const VmmPingResponseSchema = z
  .object({
    build_version: z.string(),
    version: z.string(),
    pid: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    features: z.array(z.string()),
  })
  .meta({ description: 'Virtual Machine Monitor information' })
  .meta({ ref: 'VmmPingResponse' })

export type VmmPingResponse = z.infer<typeof VmmPingResponseSchema>

export const VmStateSchema = z
  .enum(['Created', 'Running', 'Shutdown', 'Paused', 'BreakPoint'])
  .meta({ ref: 'VmState' })

export type VmState = z.infer<typeof VmStateSchema>

export const CpuTopologySchema = z
  .object({
    threads_per_core: z.int(),
    cores_per_die: z.int(),
    dies_per_package: z.int(),
    packages: z.int(),
  })
  .meta({ ref: 'CpuTopology' })

export type CpuTopology = z.infer<typeof CpuTopologySchema>

export const CpuAffinitySchema = z
  .object({ vcpu: z.int(), host_cpus: z.array(z.int()) })
  .meta({ ref: 'CpuAffinity' })

export type CpuAffinity = z.infer<typeof CpuAffinitySchema>

export const CpuFeaturesSchema = z
  .object({ amx: z.boolean().exactOptional() })
  .meta({ ref: 'CpuFeatures' })

export type CpuFeatures = z.infer<typeof CpuFeaturesSchema>

export const CoreSchedulingModeSchema = z
  .enum(['Vm', 'Vcpu', 'Off'])
  .default('Vm')
  .meta({ ref: 'CoreSchedulingMode' })

export type CoreSchedulingMode = z.infer<typeof CoreSchedulingModeSchema>

export const CpuProfileConfigSchema = z
  .xor([
    z.literal('Host'),
    z.strictObject({
      File: z
        .string()
        .meta({
          description:
            'Path to a JSON CPU profile on the VMM host. The file must remain available with unchanged contents for reboot and restore, including at a migration destination.',
        }),
    }),
  ])
  .default('Host')
  .meta({
    description:
      'CPU profile. File selects a JSON profile by path and is supported on x86-64 with KVM. Other platforms support Host only.',
  })
  .meta({ ref: 'CpuProfileConfig' })

export type CpuProfileConfig = z.infer<typeof CpuProfileConfigSchema>

export const CpuidValueSchema = z
  .string()
  .regex(/^0x[0-9a-fA-F]{1,8}$/)
  .meta({ description: 'Unsigned 32-bit value encoded as a 0x-prefixed hex string.' })
  .meta({ ref: 'CpuidValue' })

export type CpuidValue = z.infer<typeof CpuidValueSchema>

export const CpuidOverrideSchema = z
  .object({
    leaf: CpuidValueSchema,
    subleaf: CpuidValueSchema,
    eax: CpuidValueSchema,
    ebx: CpuidValueSchema,
    ecx: CpuidValueSchema,
    edx: CpuidValueSchema,
  })
  .meta({ ref: 'CpuidOverride' })

export type CpuidOverride = z.infer<typeof CpuidOverrideSchema>

export const CpusConfigSchema = z
  .object({
    boot_vcpus: z.int().min(1),
    max_vcpus: z.int().min(1),
    topology: CpuTopologySchema.exactOptional(),
    kvm_hyperv: z.boolean().default(false).exactOptional(),
    kvm_hint_realtime: z
      .boolean()
      .default(false)
      .meta({ description: 'Advertise KVM_HINTS_REALTIME to the guest (x86-64 with KVM only)' })
      .exactOptional(),
    max_phys_bits: z.int().exactOptional(),
    nested: z.boolean().default(false).exactOptional(),
    affinity: z.array(CpuAffinitySchema).exactOptional(),
    features: CpuFeaturesSchema.exactOptional(),
    core_scheduling: CoreSchedulingModeSchema.exactOptional(),
    profile: CpuProfileConfigSchema.exactOptional(),
    'x-cpuid-overrides': z
      .array(CpuidOverrideSchema)
      .default([])
      .meta({
        description:
          'Experimental x86-64 common CPUID register overrides, applied in order after the selected CPU profile and before per-vCPU adjustments. The caller must ensure host compatibility.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CpusConfig' })

export type CpusConfig = z.infer<typeof CpusConfigSchema>

export const MemoryZoneConfigSchema = z
  .object({
    id: z.string(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    file: z.string().exactOptional(),
    mergeable: z.boolean().default(false).exactOptional(),
    shared: z.boolean().default(false).exactOptional(),
    hugepages: z.boolean().default(false).exactOptional(),
    hugepage_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    host_numa_node: z.int32().exactOptional(),
    hotplug_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    hotplugged_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    prefault: z.boolean().default(false).exactOptional(),
    reserve: z
      .boolean()
      .meta({ description: 'Defaults to the value of hugepages.' })
      .exactOptional(),
  })
  .meta({ ref: 'MemoryZoneConfig' })

export type MemoryZoneConfig = z.infer<typeof MemoryZoneConfigSchema>

export const MemoryConfigSchema = z
  .object({
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    hotplug_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    hotplugged_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    mergeable: z.boolean().default(false).exactOptional(),
    hotplug_method: z
      .enum(['Acpi', 'VirtioMem'])
      .default('VirtioMem')
      .meta({
        description:
          'ACPI memory hotplug is deprecated and will be removed in a future release. Use VirtioMem instead.',
      })
      .exactOptional(),
    shared: z.boolean().default(false).exactOptional(),
    hugepages: z.boolean().default(false).exactOptional(),
    hugepage_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    prefault: z.boolean().default(false).exactOptional(),
    reserve: z
      .boolean()
      .meta({ description: 'Defaults to the value of hugepages.' })
      .exactOptional(),
    thp: z.boolean().default(true).exactOptional(),
    zones: z.array(MemoryZoneConfigSchema).exactOptional(),
  })
  .meta({ ref: 'MemoryConfig' })

export type MemoryConfig = z.infer<typeof MemoryConfigSchema>

export const PayloadConfigSchema = z
  .object({
    firmware: z.string().exactOptional(),
    kernel: z.string().exactOptional(),
    cmdline: z.string().exactOptional(),
    initramfs: z.string().exactOptional(),
    igvm: z.string().exactOptional(),
    host_data: z.string().exactOptional(),
  })
  .meta({ description: 'Payloads to boot in guest' })
  .meta({ ref: 'PayloadConfig' })

export type PayloadConfig = z.infer<typeof PayloadConfigSchema>

export const TokenBucketSchema = z
  .object({
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'The total number of tokens this bucket can hold.' }),
    one_time_burst: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'The initial size of a token bucket.' })
      .exactOptional(),
    refill_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'The amount of milliseconds it takes for the bucket to refill.' }),
    burst_rate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .meta({
        description:
          'The peak rate in tokens per second (bytes/s for bandwidth, operations/s for ops). Enables bounded bursts.',
      })
      .exactOptional(),
    burst_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .meta({
        description:
          'The burst length in seconds, with depth equal to burst_rate times burst_seconds. Requires burst_rate and defaults to 1 when burst_rate is set.',
      })
      .exactOptional(),
    burst_recharge_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .meta({
        description:
          'The seconds to regain full burst credit from empty while idle. Requires burst_rate and defaults to burst_rate times burst_seconds divided by the sustained rate.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A plain bucket holds _size_ tokens, refills over _refill_time_ milliseconds, and allows initial _one_time_burst_ credit that does not replenish. Available tokens can be consumed at device speed. With bounded bursts, _size_ and _refill_time_ define the sustained rate, and the full initial depth is _burst_rate_ times _burst_seconds_. A peak bucket holds _burst_rate_ tokens and refills at _burst_rate_ tokens/s; requests need both meters. This is a token-bucket envelope, not a strict per-second ceiling, and oversized requests carry debt. Optional _burst_recharge_seconds_ changes idle recharge time without increasing the rate under continuous demand.',
  })
  .meta({ ref: 'TokenBucket' })

export type TokenBucket = z.infer<typeof TokenBucketSchema>

export const RateLimiterConfigSchema = z
  .object({ bandwidth: TokenBucketSchema.exactOptional(), ops: TokenBucketSchema.exactOptional() })
  .meta({
    description:
      'Defines an IO rate limiter with independent bytes/s and ops/s limits. Limits are defined by configuring each of the _bandwidth_ and _ops_ token buckets.',
  })
  .meta({ ref: 'RateLimiterConfig' })

export type RateLimiterConfig = z.infer<typeof RateLimiterConfigSchema>

export const RateLimitGroupConfigSchema = z
  .object({ id: z.string(), rate_limiter_config: RateLimiterConfigSchema })
  .meta({ ref: 'RateLimitGroupConfig' })

export type RateLimitGroupConfig = z.infer<typeof RateLimitGroupConfigSchema>

export const IommuTypeSchema = z
  .enum(['Off', 'Virtio', 'Smmuv3'])
  .default('Off')
  .meta({ description: 'Virtual IOMMU the device is attached to.' })
  .meta({ ref: 'IommuType' })

export type IommuType = z.infer<typeof IommuTypeSchema>

export const VirtQueueAffinitySchema = z
  .object({ queue_index: z.int(), host_cpus: z.array(z.int()) })
  .meta({ ref: 'VirtQueueAffinity' })

export type VirtQueueAffinity = z.infer<typeof VirtQueueAffinitySchema>

export const ImageTypeSchema = z
  .enum(['FlatVmdk', 'FixedVhd', 'Qcow2', 'Raw', 'Vhdx', 'Unknown'])
  .meta({ description: 'Unknown is only valid for vhost-user disks.' })
  .meta({ ref: 'ImageType' })

export type ImageType = z.infer<typeof ImageTypeSchema>

export const LockGranularitySchema = z
  .enum(['ByteRange', 'Full'])
  .default('ByteRange')
  .meta({ ref: 'LockGranularity' })

export type LockGranularity = z.infer<typeof LockGranularitySchema>

export const DiskConfigSchema = z
  .object({
    path: z.string().exactOptional(),
    readonly: z.boolean().default(false).exactOptional(),
    direct: z.boolean().default(false).exactOptional(),
    iommu: IommuTypeSchema.exactOptional(),
    num_queues: z.int().default(1).exactOptional(),
    queue_size: z.int().default(128).exactOptional(),
    vhost_user: z.boolean().default(false).exactOptional(),
    vhost_socket: z.string().exactOptional(),
    rate_limiter_config: RateLimiterConfigSchema.exactOptional(),
    pci_segment: z.int().exactOptional(),
    pci_device_id: z.int().exactOptional(),
    id: z.string().exactOptional(),
    serial: z.string().exactOptional(),
    rate_limit_group: z.string().exactOptional(),
    queue_affinity: z.array(VirtQueueAffinitySchema).exactOptional(),
    backing_files: z.boolean().default(false).exactOptional(),
    sparse: z.boolean().default(true).exactOptional(),
    image_type: ImageTypeSchema.exactOptional(),
    lock_granularity: LockGranularitySchema.exactOptional(),
    guest_block_size: z.int().exactOptional(),
  })
  .meta({ description: 'image_type is required unless vhost_user is true.' })
  .meta({ ref: 'DiskConfig' })

export type DiskConfig = z.infer<typeof DiskConfigSchema>

export const NetConfigSchema = z
  .object({
    tap: z.string().exactOptional(),
    ip: z
      .string()
      .meta({
        description: 'IPv4 or IPv6 address. If omitted, no address is assigned to the TAP device.',
      })
      .exactOptional(),
    mask: z
      .string()
      .meta({
        description:
          'Must be a valid IPv4 netmask if ip is an IPv4 address or a valid IPv6 netmask if ip is an IPv6 address.',
      })
      .exactOptional(),
    mac: z.string().exactOptional(),
    host_mac: z.string().exactOptional(),
    mtu: z.int().exactOptional(),
    iommu: IommuTypeSchema.exactOptional(),
    num_queues: z.int().default(2).exactOptional(),
    queue_size: z.int().default(256).exactOptional(),
    vhost_user: z.boolean().default(false).exactOptional(),
    vhost_socket: z.string().exactOptional(),
    vhost_mode: z.enum(['Client', 'Server']).default('Client').exactOptional(),
    id: z.string().exactOptional(),
    pci_segment: z.int().exactOptional(),
    pci_device_id: z.int().exactOptional(),
    rate_limiter_config: RateLimiterConfigSchema.exactOptional(),
    offload_tso: z.boolean().default(false).exactOptional(),
    offload_ufo: z.boolean().default(false).exactOptional(),
    offload_csum: z.boolean().default(false).exactOptional(),
  })
  .meta({ ref: 'NetConfig' })

export type NetConfig = z.infer<typeof NetConfigSchema>

export const RngConfigSchema = z
  .object({
    id: z.string().exactOptional(),
    pci_segment: z.int().exactOptional(),
    pci_device_id: z.int().exactOptional(),
    iommu: IommuTypeSchema.exactOptional(),
    src: z.string(),
  })
  .meta({ ref: 'RngConfig' })

export type RngConfig = z.infer<typeof RngConfigSchema>

export const BalloonConfigSchema = z
  .object({
    id: z.string().exactOptional(),
    pci_segment: z.int().exactOptional(),
    pci_device_id: z.int().exactOptional(),
    iommu: IommuTypeSchema.exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    deflate_on_oom: z
      .boolean()
      .default(false)
      .meta({ description: 'Deflate balloon when the guest is under memory pressure.' })
      .exactOptional(),
    free_page_reporting: z
      .boolean()
      .default(false)
      .meta({ description: 'Enable guest to report free pages.' })
      .exactOptional(),
  })
  .meta({ ref: 'BalloonConfig' })

export type BalloonConfig = z.infer<typeof BalloonConfigSchema>

export const FsConfigSchema = z
  .object({
    tag: z.string(),
    socket: z.string(),
    num_queues: z.int().default(1).exactOptional(),
    queue_size: z.int().default(1024).exactOptional(),
    pci_segment: z.int().exactOptional(),
    pci_device_id: z.int().exactOptional(),
    id: z.string().exactOptional(),
  })
  .meta({ ref: 'FsConfig' })

export type FsConfig = z.infer<typeof FsConfigSchema>

export const GenericVhostUserConfigSchema = z
  .object({
    socket: z.string(),
    queue_sizes: z.array(z.int()),
    pci_segment: z.int().exactOptional(),
    pci_device_id: z.int().exactOptional(),
    id: z.string().exactOptional(),
    device_type: z.uint32(),
  })
  .meta({ ref: 'GenericVhostUserConfig' })

export type GenericVhostUserConfig = z.infer<typeof GenericVhostUserConfigSchema>

export const PmemConfigSchema = z
  .object({
    file: z.string(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    iommu: IommuTypeSchema.exactOptional(),
    discard_writes: z.boolean().default(false).exactOptional(),
    readonly: z.boolean().default(false).exactOptional(),
    pci_segment: z.int().exactOptional(),
    pci_device_id: z.int().exactOptional(),
    id: z.string().exactOptional(),
  })
  .meta({ ref: 'PmemConfig' })

export type PmemConfig = z.infer<typeof PmemConfigSchema>

export const TcpConsoleConfigSchema = z
  .strictObject({
    address: z
      .string()
      .meta({
        description:
          'Loopback IPv4 or IPv6 literal and a nonzero port.\nIPv6 addresses must be enclosed in brackets.\nHostnames are not accepted.\n',
        examples: ['127.0.0.1:4444'],
      }),
    server: z
      .literal(true)
      .default(true)
      .meta({ description: 'Only server mode is supported.' })
      .exactOptional(),
  })
  .meta({ ref: 'TcpConsoleConfig' })

export type TcpConsoleConfig = z.infer<typeof TcpConsoleConfigSchema>

export const ConsoleModeSchema = z
  .enum(['Off', 'Pty', 'Tty', 'File', 'Socket', 'Tcp', 'Null'])
  .meta({ ref: 'ConsoleMode' })

export type ConsoleMode = z.infer<typeof ConsoleModeSchema>

export const SerialConfigSchema = z
  .object({
    file: z
      .string()
      .meta({
        description:
          'Required if `mode` is `File`. For `Pty`, it holds the path of the\nPTY once the device has been created.\n',
      })
      .exactOptional(),
    socket: z.string().meta({ description: 'Required if `mode` is `Socket`.' }).exactOptional(),
    tcp: TcpConsoleConfigSchema.meta({
      description: 'Required if `mode` is `Tcp`.',
    }).exactOptional(),
    mode: ConsoleModeSchema,
  })
  .meta({ ref: 'SerialConfig' })

export type SerialConfig = z.infer<typeof SerialConfigSchema>

export const ConsoleConfigSchema = z
  .object({
    file: z
      .string()
      .meta({
        description:
          'Required if `mode` is `File`. For `Pty`, it holds the path of the\nPTY once the device has been created.\n',
      })
      .exactOptional(),
    socket: z.string().meta({ description: 'Required if `mode` is `Socket`.' }).exactOptional(),
    tcp: TcpConsoleConfigSchema.meta({
      description: 'Required if `mode` is `Tcp`.',
    }).exactOptional(),
    mode: ConsoleModeSchema,
    iommu: IommuTypeSchema.exactOptional(),
    id: z.string().exactOptional(),
    pci_segment: z.int().exactOptional(),
    pci_device_id: z.int().exactOptional(),
  })
  .meta({ ref: 'ConsoleConfig' })

export type ConsoleConfig = z.infer<typeof ConsoleConfigSchema>

export const DebugConsoleConfigSchema = z
  .object({
    file: z.string().meta({ description: 'Required if `mode` is `File`.' }).exactOptional(),
    mode: z.enum(['Off', 'Tty', 'File', 'Null']),
    iobase: z.int().exactOptional(),
  })
  .meta({ ref: 'DebugConsoleConfig' })

export type DebugConsoleConfig = z.infer<typeof DebugConsoleConfigSchema>

export const DeviceConfigSchema = z
  .object({
    path: z
      .string()
      .meta({
        description:
          'Sysfs path of the VFIO device. Exactly one of `path` or an\nexternally-opened cdev FD must be supplied; an FD is passed\nout of band via SCM_RIGHTS on the UNIX domain socket, never\nin this body.\n',
      })
      .exactOptional(),
    iommu: IommuTypeSchema.exactOptional(),
    pci_segment: z.int().exactOptional(),
    pci_device_id: z.int().exactOptional(),
    id: z.string().exactOptional(),
    x_nv_gpudirect_clique: z.int().exactOptional(),
    x_exclude_mmap_bars: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeviceConfig' })

export type DeviceConfig = z.infer<typeof DeviceConfigSchema>

export const UserDeviceConfigSchema = z
  .object({
    socket: z.string(),
    id: z.string().exactOptional(),
    pci_segment: z.int().exactOptional(),
    pci_device_id: z.int().exactOptional(),
  })
  .meta({ ref: 'UserDeviceConfig' })

export type UserDeviceConfig = z.infer<typeof UserDeviceConfigSchema>

export const VdpaConfigSchema = z
  .object({
    path: z.string(),
    num_queues: z.int().default(1).exactOptional(),
    iommu: IommuTypeSchema.exactOptional(),
    pci_segment: z.int().exactOptional(),
    pci_device_id: z.int().exactOptional(),
    id: z.string().exactOptional(),
  })
  .meta({ ref: 'VdpaConfig' })

export type VdpaConfig = z.infer<typeof VdpaConfigSchema>

export const VsockConfigSchema = z
  .object({
    cid: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(3n).max(4294967294n))
      .meta({ description: 'Guest Vsock CID' }),
    socket: z
      .string()
      .meta({ description: 'Path to UNIX domain socket, used to proxy vsock connections.' }),
    socket_type: z
      .enum(['Stream', 'SeqPacket'])
      .default('Stream')
      .meta({ description: 'UNIX listener socket type for host initiated connections.' })
      .exactOptional(),
    iommu: IommuTypeSchema.exactOptional(),
    pci_segment: z.int().exactOptional(),
    pci_device_id: z.int().exactOptional(),
    id: z.string().exactOptional(),
  })
  .meta({ ref: 'VsockConfig' })

export type VsockConfig = z.infer<typeof VsockConfigSchema>

export const NumaDistanceSchema = z
  .object({ destination: z.int32(), distance: z.int() })
  .meta({ ref: 'NumaDistance' })

export type NumaDistance = z.infer<typeof NumaDistanceSchema>

export const NumaConfigSchema = z
  .object({
    guest_numa_id: z.int32(),
    cpus: z.array(z.int32()).exactOptional(),
    distances: z.array(NumaDistanceSchema).exactOptional(),
    memory_zones: z.array(z.string()).exactOptional(),
    pci_segments: z.array(z.int()).exactOptional(),
    device_id: z.string().exactOptional(),
  })
  .meta({ ref: 'NumaConfig' })

export type NumaConfig = z.infer<typeof NumaConfigSchema>

export const RtcConfigSchema = z
  .object({
    id: z.string().exactOptional(),
    pci_segment: z.int().exactOptional(),
    pci_device_id: z.int().exactOptional(),
    iommu: IommuTypeSchema.exactOptional(),
  })
  .meta({ ref: 'RtcConfig' })

export type RtcConfig = z.infer<typeof RtcConfigSchema>

export const PciSegmentConfigSchema = z
  .object({
    pci_segment: z.int().default(0).exactOptional(),
    mmio32_aperture_weight: z.int32().exactOptional(),
    mmio64_aperture_weight: z.int32().exactOptional(),
  })
  .meta({ ref: 'PciSegmentConfig' })

export type PciSegmentConfig = z.infer<typeof PciSegmentConfigSchema>

export const PlatformConfigSchema = z
  .object({
    num_pci_segments: z.int().exactOptional(),
    iommu_segments: z.array(z.int()).exactOptional(),
    iommu_address_width_bits: z.int().exactOptional(),
    system_serial_number: z.string().exactOptional(),
    system_uuid: z.string().exactOptional(),
    oem_strings: z.array(z.string()).exactOptional(),
    system_manufacturer: z.string().exactOptional(),
    system_product_name: z.string().exactOptional(),
    system_version: z.string().exactOptional(),
    system_family: z.string().exactOptional(),
    system_sku_number: z.string().exactOptional(),
    chassis_asset_tag: z.string().exactOptional(),
    sev_snp: z
      .boolean()
      .default(false)
      .meta({ description: 'Set vm_type to SevSnp to enable SEV-SNP.', deprecated: true })
      .exactOptional(),
    iommufd: z.boolean().default(true).exactOptional(),
    vfio_p2p_dma: z.boolean().default(true).exactOptional(),
    vm_type: z.enum(['Default', 'SevSnp']).exactOptional(),
  })
  .meta({ ref: 'PlatformConfig' })

export type PlatformConfig = z.infer<typeof PlatformConfigSchema>

export const TpmConfigSchema = z.object({ socket: z.string() }).meta({ ref: 'TpmConfig' })

export type TpmConfig = z.infer<typeof TpmConfigSchema>

export const LandlockConfigSchema = z
  .object({ path: z.string(), access: z.string() })
  .meta({ ref: 'LandlockConfig' })

export type LandlockConfig = z.infer<typeof LandlockConfigSchema>

export const VmConfigSchema = z
  .object({
    cpus: CpusConfigSchema.exactOptional(),
    memory: MemoryConfigSchema.exactOptional(),
    payload: PayloadConfigSchema,
    rate_limit_groups: z.array(RateLimitGroupConfigSchema).exactOptional(),
    disks: z.array(DiskConfigSchema).exactOptional(),
    net: z.array(NetConfigSchema).exactOptional(),
    rng: RngConfigSchema.exactOptional(),
    balloon: BalloonConfigSchema.exactOptional(),
    fs: z.array(FsConfigSchema).exactOptional(),
    generic_vhost_user: z.array(GenericVhostUserConfigSchema).exactOptional(),
    pmem: z.array(PmemConfigSchema).exactOptional(),
    serial: SerialConfigSchema.exactOptional(),
    console: ConsoleConfigSchema.exactOptional(),
    debug_console: DebugConsoleConfigSchema.exactOptional(),
    devices: z.array(DeviceConfigSchema).exactOptional(),
    user_devices: z.array(UserDeviceConfigSchema).exactOptional(),
    vdpa: z.array(VdpaConfigSchema).exactOptional(),
    vsock: VsockConfigSchema.exactOptional(),
    numa: z.array(NumaConfigSchema).exactOptional(),
    watchdog: z.boolean().default(false).exactOptional(),
    rtc: RtcConfigSchema.exactOptional(),
    pvpanic: z.boolean().default(false).exactOptional(),
    pci_segments: z.array(PciSegmentConfigSchema).exactOptional(),
    platform: PlatformConfigSchema.exactOptional(),
    tpm: TpmConfigSchema.exactOptional(),
    landlock_enable: z.boolean().default(false).exactOptional(),
    landlock_rules: z.array(LandlockConfigSchema).exactOptional(),
  })
  .meta({ description: 'Virtual machine configuration' })
  .meta({ ref: 'VmConfig' })

export type VmConfig = z.infer<typeof VmConfigSchema>

export const DeviceNodeSchema = z
  .object({
    id: z.string(),
    resources: z.array(z.object({})),
    parent: z.string().exactOptional(),
    children: z.array(z.string()),
    pci_bdf: z.string().exactOptional(),
  })
  .meta({ ref: 'DeviceNode' })

export type DeviceNode = z.infer<typeof DeviceNodeSchema>

export const VmInfoSchema = z
  .object({
    config: VmConfigSchema,
    state: VmStateSchema,
    memory_actual_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    device_tree: z.record(z.string(), DeviceNodeSchema).exactOptional(),
  })
  .meta({ description: 'Virtual Machine information' })
  .meta({ ref: 'VmInfo' })

export type VmInfo = z.infer<typeof VmInfoSchema>

export const VmCountersSchema = z
  .record(
    z.string(),
    z
      .looseObject({
        device_type: z
          .string()
          .meta({ description: 'The virtio device type, such as block or net' }),
      })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['device_type'].includes(key) ||
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.uint64())
              .safeParse(value).success,
        ),
      ),
  )
  .meta({ ref: 'VmCounters' })

export type VmCounters = z.infer<typeof VmCountersSchema>

export const BalloonStatsSchema = z
  .object({
    swap_in: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Memory swapped into the guest in bytes' })
      .exactOptional(),
    swap_out: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Memory swapped out by the guest in bytes' })
      .exactOptional(),
    major_faults: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of major page faults' })
      .exactOptional(),
    minor_faults: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of minor page faults' })
      .exactOptional(),
    free_memory: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unused guest memory in bytes' })
      .exactOptional(),
    total_memory: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total guest memory in bytes' })
      .exactOptional(),
    available_memory: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Guest memory available without swapping in bytes' })
      .exactOptional(),
    disk_caches: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Reclaimable guest disk caches in bytes' })
      .exactOptional(),
    hugetlb_allocations: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of successful hugetlb allocations' })
      .exactOptional(),
    hugetlb_failures: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of failed hugetlb allocations' })
      .exactOptional(),
    oom_kills: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of guest OOM kills reported by Linux' })
      .exactOptional(),
    alloc_stalls: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of guest memory allocation stalls reported by Linux' })
      .exactOptional(),
    async_scans: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Memory scanned asynchronously by Linux in bytes' })
      .exactOptional(),
    direct_scans: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Memory scanned directly by Linux in bytes' })
      .exactOptional(),
    async_reclaims: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Memory reclaimed asynchronously by Linux in bytes' })
      .exactOptional(),
    direct_reclaims: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Memory reclaimed directly by Linux in bytes' })
      .exactOptional(),
  })
  .meta({ ref: 'BalloonStats' })

export type BalloonStats = z.infer<typeof BalloonStatsSchema>

export const BalloonStatsResponseSchema = z
  .object({
    balloon_actual: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Current balloon size in bytes' }),
    last_update: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Host UNIX timestamp in milliseconds when statistics were last updated, or zero before the first sample',
      }),
    stats: BalloonStatsSchema,
  })
  .meta({ ref: 'BalloonStatsResponse' })

export type BalloonStatsResponse = z.infer<typeof BalloonStatsResponseSchema>

export const PciDeviceInfoSchema = z
  .object({ id: z.string(), bdf: z.string() })
  .meta({ description: 'Information about a PCI device' })
  .meta({ ref: 'PciDeviceInfo' })

export type PciDeviceInfo = z.infer<typeof PciDeviceInfoSchema>

export const VmResizeSchema = z
  .object({
    desired_vcpus: z.int().min(1).exactOptional(),
    desired_ram: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'desired memory ram in bytes' })
      .exactOptional(),
    desired_balloon: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'desired balloon size in bytes' })
      .exactOptional(),
  })
  .meta({ ref: 'VmResize' })

export type VmResize = z.infer<typeof VmResizeSchema>

export const VmResizeDiskSchema = z
  .object({
    id: z.string().meta({ description: 'disk identifier' }),
    desired_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'desired disk size in bytes' }),
  })
  .meta({ ref: 'VmResizeDisk' })

export type VmResizeDisk = z.infer<typeof VmResizeDiskSchema>

export const VmResizeZoneSchema = z
  .object({
    id: z.string(),
    desired_ram: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'desired memory zone size in bytes' }),
  })
  .meta({ ref: 'VmResizeZone' })

export type VmResizeZone = z.infer<typeof VmResizeZoneSchema>

export const VmRemoveDeviceSchema = z.object({ id: z.string() }).meta({ ref: 'VmRemoveDevice' })

export type VmRemoveDevice = z.infer<typeof VmRemoveDeviceSchema>

export const SnapshotModeSchema = z
  .enum(['Full', 'Delta'])
  .default('Full')
  .meta({ ref: 'SnapshotMode' })

export type SnapshotMode = z.infer<typeof SnapshotModeSchema>

export const VmSnapshotConfigSchema = z
  .object({ destination_url: z.string(), mode: SnapshotModeSchema.exactOptional() })
  .meta({ ref: 'VmSnapshotConfig' })

export type VmSnapshotConfig = z.infer<typeof VmSnapshotConfigSchema>

export const VmCoredumpDataSchema = z
  .object({ destination_url: z.string() })
  .meta({ ref: 'VmCoredumpData' })

export type VmCoredumpData = z.infer<typeof VmCoredumpDataSchema>

export const SnapshotClockModeSchema = z
  .enum(['Advance', 'Preserve'])
  .default('Advance')
  .meta({
    description:
      'Whether to advance the guest clock by elapsed wall time when supported (Advance) or restore it without that adjustment (Preserve).\n',
  })
  .meta({ ref: 'SnapshotClockMode' })

export type SnapshotClockMode = z.infer<typeof SnapshotClockModeSchema>

export const MemoryRestoreModeSchema = z
  .enum(['Copy', 'OnDemand', 'OnDemandNoBackgroundFetchPages', 'CopyOnWrite'])
  .default('Copy')
  .meta({ ref: 'MemoryRestoreMode' })

export type MemoryRestoreMode = z.infer<typeof MemoryRestoreModeSchema>

export const ExternalFdDeviceIdSchema = z
  .object({ id: z.string() })
  .meta({ ref: 'ExternalFdDeviceId' })

export type ExternalFdDeviceId = z.infer<typeof ExternalFdDeviceIdSchema>

export const ExternalFdNetTargetSchema = z
  .object({ Net: ExternalFdDeviceIdSchema })
  .meta({ ref: 'ExternalFdNetTarget' })

export type ExternalFdNetTarget = z.infer<typeof ExternalFdNetTargetSchema>

export const ExternalFdVfioTargetSchema = z
  .object({ Vfio: ExternalFdDeviceIdSchema })
  .meta({ ref: 'ExternalFdVfioTarget' })

export type ExternalFdVfioTarget = z.infer<typeof ExternalFdVfioTargetSchema>

export const ExternalFdDeviceTargetSchema = z
  .xor([ExternalFdNetTargetSchema, ExternalFdVfioTargetSchema])
  .meta({ ref: 'ExternalFdDeviceTarget' })

export type ExternalFdDeviceTarget = z.infer<typeof ExternalFdDeviceTargetSchema>

export const ExternalFdVmTargetSchema = z.literal('Iommu').meta({ ref: 'ExternalFdVmTarget' })

export type ExternalFdVmTarget = z.infer<typeof ExternalFdVmTargetSchema>

export const ExternalFdTargetSchema = z
  .xor([ExternalFdDeviceTargetSchema, ExternalFdVmTargetSchema])
  .meta({ ref: 'ExternalFdTarget' })

export type ExternalFdTarget = z.infer<typeof ExternalFdTargetSchema>

export const RestoredNetConfigSchema = z
  .object({
    id: z.string(),
    num_fds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .default(0n)
      .exactOptional(),
    fds: z
      .array(z.int32())
      .meta({ description: 'Descriptor numbers in JSON are ignored; use SCM_RIGHTS.' })
      .exactOptional(),
  })
  .meta({ ref: 'RestoredNetConfig' })

export type RestoredNetConfig = z.infer<typeof RestoredNetConfigSchema>

export const RestoredVfioConfigSchema = z
  .object({
    id: z.string(),
    fd: z
      .int32()
      .meta({ description: 'The descriptor number in JSON is ignored; use SCM_RIGHTS.' })
      .exactOptional(),
  })
  .meta({ ref: 'RestoredVfioConfig' })

export type RestoredVfioConfig = z.infer<typeof RestoredVfioConfigSchema>

export const VmMemoryZoneUpdateDataSchema = z
  .object({ id: z.string().min(1), host_numa_node: z.uint32().min(0) })
  .meta({ ref: 'VmMemoryZoneUpdateData' })

export type VmMemoryZoneUpdateData = z.infer<typeof VmMemoryZoneUpdateDataSchema>

export const RestoreConfigSchema = z
  .object({
    source_url: z.string(),
    prefault: z.boolean().exactOptional(),
    memory_restore_mode: MemoryRestoreModeSchema.exactOptional(),
    net_fds: z
      .array(RestoredNetConfigSchema)
      .meta({
        description: 'Deprecated: use external_fds with Net targets instead.\n',
        deprecated: true,
      })
      .exactOptional(),
    vfio_fds: z
      .array(RestoredVfioConfigSchema)
      .meta({
        description: 'Deprecated: use external_fds with Vfio targets instead.\n',
        deprecated: true,
      })
      .exactOptional(),
    iommufd_fd: z
      .int32()
      .meta({
        description: 'Deprecated: use external_fds with an Iommu target instead.\n',
        deprecated: true,
      })
      .exactOptional(),
    resume: z.boolean().exactOptional(),
    clock_restore_mode: SnapshotClockModeSchema.exactOptional(),
    zone_updates: z.array(VmMemoryZoneUpdateDataSchema).exactOptional(),
    serial: SerialConfigSchema.meta({
      description: 'New output of the serial console, in the mode of the snapshot.',
    }).exactOptional(),
    console: SerialConfigSchema.meta({
      description: 'New output of the virtio console, in the mode of the snapshot.',
    }).exactOptional(),
    external_fds: z
      .array(
        z.object({
          target: ExternalFdTargetSchema,
          expected_fds: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.uint64())
            .meta({ description: 'Number of file descriptors expected for this entry.' }),
        }),
      )
      .meta({
        description:
          'File descriptor entries and counts. The corresponding descriptors must be supplied out of band via SCM_RIGHTS on the API UNIX socket. Do not combine external_fds with legacy FD fields.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'RestoreConfig' })

export type RestoreConfig = z.infer<typeof RestoreConfigSchema>

export const ReceiveMigrationDataSchema = z
  .object({
    receiver_url: z.string(),
    clock_restore_mode: SnapshotClockModeSchema.exactOptional(),
    vfio_fds: z
      .array(RestoredVfioConfigSchema)
      .meta({
        description: 'Deprecated: use external_fds with Vfio targets instead.\n',
        deprecated: true,
      })
      .exactOptional(),
    iommufd_fd: z
      .int32()
      .meta({
        description: 'Deprecated: use external_fds with an Iommu target instead.\n',
        deprecated: true,
      })
      .exactOptional(),
    tls_dir: z
      .string()
      .meta({
        description:
          'Directory containing the TLS server certificate (server-cert.pem), the TLS server key (server-key.pem), and the client TLS root CA certificate (ca-cert.pem). TLS is only supported with tcp:<host>:<port> receiver URLs. Recommended for all TCP migrations. Omitting it is only intended for development and testing, as TCP migration is then unencrypted and unauthenticated.\n',
      })
      .exactOptional(),
    zone_updates: z.array(VmMemoryZoneUpdateDataSchema).exactOptional(),
    background_fetch_pages: z
      .boolean()
      .default(true)
      .meta({ description: 'Enable the background thread for faulting all remaining pages.' })
      .exactOptional(),
    serial: SerialConfigSchema.meta({
      description: 'New output of the serial console, in the mode of the source VM.',
    }).exactOptional(),
    console: SerialConfigSchema.meta({
      description: 'New output of the virtio console, in the mode of the source VM.',
    }).exactOptional(),
    external_fds: z
      .array(
        z.object({
          target: ExternalFdTargetSchema,
          expected_fds: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.uint64())
            .meta({ description: 'Number of file descriptors expected for this entry.' }),
        }),
      )
      .meta({
        description:
          'File descriptor entries and counts. The corresponding descriptors must be supplied out of band via SCM_RIGHTS on the API UNIX socket. Do not combine external_fds with legacy FD fields.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ReceiveMigrationData' })

export type ReceiveMigrationData = z.infer<typeof ReceiveMigrationDataSchema>

export const MigrationModeSchema = z
  .enum(['MemFDs', 'Precopy', 'Postcopy'])
  .default('Precopy')
  .meta({
    description:
      'Memory transfer mode. MemFDs passes the guest memory backing file descriptors to the destination over a UNIX socket. MemFDs requires every guest memory region to use shared memory or hugepage backing. Precopy transfers all guest memory before the destination resumes. Postcopy resumes the destination first and faults guest pages in on demand.\n',
  })
  .meta({ ref: 'MigrationMode' })

export type MigrationMode = z.infer<typeof MigrationModeSchema>

export const TimeoutStrategySchema = z
  .enum(['Cancel', 'Ignore'])
  .default('Cancel')
  .meta({
    description:
      'The strategy to apply when the migration timeout is reached. Cancel will abort the migration and keep the VM running on the source. Ignore will proceed with the migration regardless of the downtime requirement.\n',
  })
  .meta({ ref: 'TimeoutStrategy' })

export type TimeoutStrategy = z.infer<typeof TimeoutStrategySchema>

export const SendMigrationDataSchema = z
  .object({
    destination_url: z.string(),
    local: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Deprecated: set memory_mode to "MemFDs" instead. If true, the request is treated as if memory_mode were "MemFDs".\n',
        deprecated: true,
      })
      .exactOptional(),
    preserve_source: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Keep the source VM alive in a paused state after migration completes. This is only supported when memory_mode is "MemFDs" or the deprecated local property is true.\n',
      })
      .exactOptional(),
    downtime_ms: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .default(300n)
      .meta({
        description:
          'The maximum downtime the migration aims for, in milliseconds. Defaults to 300ms.\n',
      })
      .exactOptional(),
    timeout_s: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .default(3600n)
      .meta({
        description:
          'The timeout for the migration (maximum total duration), in seconds. Defaults to 3600s (one hour).\n',
      })
      .exactOptional(),
    timeout_strategy: TimeoutStrategySchema.exactOptional(),
    connections: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(128n))
      .default(1n)
      .meta({
        description:
          'The number of parallel TCP connections to use for migration. Must be between 1 and 128. Multiple connections are not supported with UNIX domain socket migration.\n',
      })
      .exactOptional(),
    tls_dir: z
      .string()
      .meta({
        description:
          'Directory containing the TLS root CA certificate (ca-cert.pem), the TLS client certificate (client-cert.pem), and TLS client key (client-key.pem). TLS is only supported with tcp:<host>:<port> destination URLs. Recommended for all TCP migrations. Omitting it is only intended for development and testing, as TCP migration is then unencrypted and unauthenticated.\n',
      })
      .exactOptional(),
    memory_mode: MigrationModeSchema.exactOptional(),
  })
  .meta({ ref: 'SendMigrationData' })

export type SendMigrationData = z.infer<typeof SendMigrationDataSchema>

export const VmAddUserDeviceSchema = z
  .object({
    socket: z.string(),
    pci_segment: z.int().exactOptional(),
    pci_device_id: z.int().exactOptional(),
    id: z.string().exactOptional(),
  })
  .meta({ ref: 'VmAddUserDevice' })

export type VmAddUserDevice = z.infer<typeof VmAddUserDeviceSchema>
