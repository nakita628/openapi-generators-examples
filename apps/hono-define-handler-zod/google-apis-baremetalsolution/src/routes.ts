import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AllowedClientSchema = z
  .object({
    allowDev: z
      .boolean()
      .meta({ description: 'Allow dev flag. Which controls whether to allow creation of devices.' })
      .exactOptional(),
    allowSuid: z.boolean().meta({ description: 'Allow the setuid flag.' }).exactOptional(),
    allowedClientsCidr: z
      .string()
      .meta({ description: 'The subnet of IP addresses permitted to access the share.' })
      .exactOptional(),
    mountPermissions: z
      .enum(['MOUNT_PERMISSIONS_UNSPECIFIED', 'READ', 'READ_WRITE'])
      .meta({ description: 'Mount permissions.' })
      .exactOptional(),
    network: z
      .string()
      .meta({ description: 'The network the access point sits on.' })
      .exactOptional(),
    nfsPath: z
      .string()
      .meta({
        description:
          'Output only. The path to access NFS, in format shareIP:/InstanceID InstanceID is the generated ID instead of customer provided name. example like "10.0.0.0:/g123456789-nfs001"',
        readOnly: true,
      })
      .exactOptional(),
    noRootSquash: z
      .boolean()
      .meta({
        description:
          'Disable root squashing, which is a feature of NFS. Root squash is a special mapping of the remote superuser (root) identity when using identity authentication.',
      })
      .exactOptional(),
    shareIp: z
      .string()
      .meta({
        description:
          "Output only. The IP address of the share on this network. Assigned automatically during provisioning based on the network's services_cidr.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: "Represents an 'access point' for the share." })

export type AllowedClient = z.infer<typeof AllowedClientSchema>

export const DetachLunRequestSchema = z
  .object({
    lun: z.string().meta({ description: 'Required. Name of the Lun to detach.' }).exactOptional(),
    skipReboot: z
      .boolean()
      .meta({ description: 'If true, performs lun unmapping without instance reboot.' })
      .exactOptional(),
  })
  .meta({ description: 'Message for detach specific LUN from an Instance.' })

export type DetachLunRequest = z.infer<typeof DetachLunRequestSchema>

export const DisableInteractiveSerialConsoleRequestSchema = z
  .object({})
  .meta({ description: 'Message for disabling the interactive serial console on an instance.' })

export type DisableInteractiveSerialConsoleRequest = z.infer<
  typeof DisableInteractiveSerialConsoleRequestSchema
>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const EnableInteractiveSerialConsoleRequestSchema = z
  .object({})
  .meta({ description: 'Message for enabling the interactive serial console on an instance.' })

export type EnableInteractiveSerialConsoleRequest = z.infer<
  typeof EnableInteractiveSerialConsoleRequestSchema
>

export const EvictLunRequestSchema = z
  .object({})
  .meta({ description: 'Request for skip lun cooloff and delete it.' })

export type EvictLunRequest = z.infer<typeof EvictLunRequestSchema>

export const EvictVolumeRequestSchema = z
  .object({})
  .meta({ description: 'Request for skip volume cooloff and delete it.' })

export type EvictVolumeRequest = z.infer<typeof EvictVolumeRequestSchema>

export const GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterfaceSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Interface name. This is not a globally unique identifier. Name is unique only inside the ServerNetworkTemplate. This is of syntax or and forms part of the network template name.',
      })
      .exactOptional(),
    required: z
      .boolean()
      .meta({ description: 'If true, interface must have network connected.' })
      .exactOptional(),
    type: z
      .enum(['INTERFACE_TYPE_UNSPECIFIED', 'BOND', 'NIC'])
      .meta({ description: 'Interface type.' })
      .exactOptional(),
  })
  .meta({ description: 'Logical interface.' })

export type GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterface = z.infer<
  typeof GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterfaceSchema
>

export const ServerNetworkTemplateSchema = z
  .object({
    applicableInstanceTypes: z
      .array(z.string())
      .meta({ description: 'Instance types this template is applicable to.' })
      .exactOptional(),
    logicalInterfaces: z
      .array(GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterfaceSchema)
      .meta({ description: 'Logical interfaces.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Template\'s unique name. The full resource name follows the pattern: `projects/{project}/locations/{location}/serverNetworkTemplate/{server_network_template}` Generally, the {server_network_template} follows the syntax of "bond" or "nic".',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Network template.' })

export type ServerNetworkTemplate = z.infer<typeof ServerNetworkTemplateSchema>

export const OSImageSchema = z
  .object({
    applicableInstanceTypes: z
      .array(z.string())
      .meta({
        description:
          'Instance types this image is applicable to. [Available types](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
      })
      .exactOptional(),
    code: z.string().meta({ description: 'OS Image code.' }).exactOptional(),
    description: z.string().meta({ description: 'OS Image description.' }).exactOptional(),
    name: z
      .string()
      .meta({ description: "Output only. OS Image's unique name.", readOnly: true })
      .exactOptional(),
    supportedNetworkTemplates: z
      .array(ServerNetworkTemplateSchema)
      .meta({ description: 'Network templates that can be used with this OS Image.' })
      .exactOptional(),
  })
  .meta({ description: 'Operation System image.' })

export type OSImage = z.infer<typeof OSImageSchema>

export const FetchInstanceProvisioningSettingsResponseSchema = z
  .object({
    images: z
      .array(OSImageSchema)
      .meta({ description: 'The OS images available.' })
      .exactOptional(),
  })
  .meta({ description: 'Response with all provisioning settings.' })

export type FetchInstanceProvisioningSettingsResponse = z.infer<
  typeof FetchInstanceProvisioningSettingsResponseSchema
>

export const LogicalNetworkInterfaceSchema = z
  .object({
    defaultGateway: z
      .boolean()
      .meta({
        description:
          'Whether this interface is the default gateway for the instance. Only one interface can be the default gateway for the instance.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'An identifier for the `Network`, generated by the backend.' })
      .exactOptional(),
    ipAddress: z.string().meta({ description: 'IP address in the network' }).exactOptional(),
    network: z.string().meta({ description: 'Name of the network' }).exactOptional(),
    networkType: z
      .enum(['TYPE_UNSPECIFIED', 'CLIENT', 'PRIVATE'])
      .meta({ description: 'Type of network.' })
      .exactOptional(),
  })
  .meta({ description: 'Each logical network interface is effectively a network and IP pair.' })

export type LogicalNetworkInterface = z.infer<typeof LogicalNetworkInterfaceSchema>

export const GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema = z
  .object({
    interfaceIndex: z
      .int32()
      .meta({
        description:
          'The index of the logical interface mapping to the index of the hardware bond or nic on the chosen network template. This field is deprecated.',
      })
      .exactOptional(),
    logicalNetworkInterfaces: z
      .array(LogicalNetworkInterfaceSchema)
      .meta({ description: 'List of logical network interfaces within a logical interface.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Interface name. This is of syntax or and forms part of the network template name.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Each logical interface represents a logical abstraction of the underlying physical interface (for eg. bond, nic) of the instance. Each logical interface can effectively map to multiple network-IP pairs and still be mapped to one underlying physical interface.',
  })

export type GoogleCloudBaremetalsolutionV2LogicalInterface = z.infer<
  typeof GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema
>

export const LunSchema = z
  .object({
    bootLun: z
      .boolean()
      .meta({ description: 'Display if this LUN is a boot LUN.' })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Output only. Time after which LUN will be fully deleted. It is filled only for LUNs in COOL_OFF state.',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'An identifier for the LUN, generated by the backend.' })
      .exactOptional(),
    instances: z
      .array(z.string())
      .meta({ description: 'Output only. Instances this Lun is attached to.', readOnly: true })
      .exactOptional(),
    multiprotocolType: z
      .enum(['MULTIPROTOCOL_TYPE_UNSPECIFIED', 'LINUX'])
      .meta({
        description:
          'The LUN multiprotocol type ensures the characteristics of the LUN are optimized for each operating system.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The name of the LUN.', readOnly: true })
      .exactOptional(),
    shareable: z
      .boolean()
      .meta({ description: 'Display if this LUN can be shared between multiple physical servers.' })
      .exactOptional(),
    sizeGb: z.string().meta({ description: 'The size of this LUN, in gigabytes.' }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'UPDATING', 'READY', 'DELETING', 'COOL_OFF'])
      .meta({ description: 'The state of this storage volume.' })
      .exactOptional(),
    storageType: z
      .enum(['STORAGE_TYPE_UNSPECIFIED', 'SSD', 'HDD'])
      .meta({ description: 'The storage type for this LUN.' })
      .exactOptional(),
    storageVolume: z
      .string()
      .meta({ description: 'Display the storage volume for this LUN.' })
      .exactOptional(),
    wwid: z.string().meta({ description: 'The WWID for this LUN.' }).exactOptional(),
  })
  .meta({ description: 'A storage volume logical unit number (LUN).' })

export type Lun = z.infer<typeof LunSchema>

export const NetworkMountPointSchema = z
  .object({
    defaultGateway: z
      .boolean()
      .meta({ description: 'Network should be a default gateway.' })
      .exactOptional(),
    instance: z.string().meta({ description: 'Instance to attach network to.' }).exactOptional(),
    ipAddress: z.string().meta({ description: 'Ip address of the server.' }).exactOptional(),
    logicalInterface: z
      .string()
      .meta({ description: 'Logical interface to detach from.' })
      .exactOptional(),
  })
  .meta({ description: 'Mount point for a network.' })

export type NetworkMountPoint = z.infer<typeof NetworkMountPointSchema>

export const NetworkAddressReservationSchema = z
  .object({
    endAddress: z
      .string()
      .meta({
        description:
          'The last address of this reservation block, inclusive. I.e., for cases when reservations are only single addresses, end_address and start_address will be the same. Must be specified as a single IPv4 address, e.g. 10.1.2.2.',
      })
      .exactOptional(),
    note: z
      .string()
      .meta({ description: 'A note about this reservation, intended for human consumption.' })
      .exactOptional(),
    startAddress: z
      .string()
      .meta({
        description:
          'The first address of this reservation block. Must be specified as a single IPv4 address, e.g. 10.1.2.2.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A reservation of one or more addresses in a network.' })

export type NetworkAddressReservation = z.infer<typeof NetworkAddressReservationSchema>

export const QosPolicySchema = z
  .object({
    bandwidthGbps: z
      .number()
      .meta({ description: 'The bandwidth permitted by the QOS policy, in gbps.' })
      .exactOptional(),
  })
  .meta({ description: 'QOS policy parameters.' })

export type QosPolicy = z.infer<typeof QosPolicySchema>

export const VlanAttachmentSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Immutable. The identifier of the attachment within vrf.' })
      .exactOptional(),
    pairingKey: z.string().meta({ description: 'Input only. Pairing key.' }).exactOptional(),
    peerIp: z.string().meta({ description: 'The peer IP of the attachment.' }).exactOptional(),
    peerVlanId: z
      .string()
      .meta({ description: 'The peer vlan ID of the attachment.' })
      .exactOptional(),
    qosPolicy: QosPolicySchema.meta({
      description:
        'The QOS policy applied to this VLAN attachment. This value should be preferred to using qos at vrf level.',
    }).exactOptional(),
    routerIp: z.string().meta({ description: 'The router IP of the attachment.' }).exactOptional(),
  })
  .meta({ description: 'VLAN attachment details.' })

export type VlanAttachment = z.infer<typeof VlanAttachmentSchema>

export const VRFSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the VRF.' }).exactOptional(),
    qosPolicy: QosPolicySchema.meta({
      description:
        'The QOS policy applied to this VRF. The value is only meaningful when all the vlan attachments have the same QoS. This field should not be used for new integrations, use vlan attachment level qos instead. The field is left for backward-compatibility.',
    }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'PROVISIONING', 'PROVISIONED'])
      .meta({ description: 'The possible state of VRF.' })
      .exactOptional(),
    vlanAttachments: z
      .array(VlanAttachmentSchema)
      .meta({ description: 'The list of VLAN attachments for the VRF.' })
      .exactOptional(),
  })
  .meta({ description: 'A network VRF.' })

export type VRF = z.infer<typeof VRFSchema>

export const NetworkSchema = z
  .object({
    cidr: z.string().meta({ description: 'The cidr of the Network.' }).exactOptional(),
    gatewayIp: z
      .string()
      .meta({ description: 'Output only. Gateway ip address.', readOnly: true })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'An identifier for the `Network`, generated by the backend.' })
      .exactOptional(),
    ipAddress: z.string().meta({ description: 'IP address configured.' }).exactOptional(),
    jumboFramesEnabled: z
      .boolean()
      .meta({ description: 'Whether network uses standard frames or jumbo ones.' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels as key value pairs.' })
      .exactOptional(),
    macAddress: z
      .array(z.string())
      .meta({ description: 'List of physical interfaces.' })
      .exactOptional(),
    mountPoints: z
      .array(NetworkMountPointSchema)
      .meta({ description: 'Input only. List of mount points to attach the network to.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name of this `Network`. Resource names are schemeless URIs that follow the conventions in https://cloud.google.com/apis/design/resource_names. Format: `projects/{project}/locations/{location}/networks/{network}`',
        readOnly: true,
      })
      .exactOptional(),
    pod: z.string().meta({ description: 'Output only. Pod name.', readOnly: true }).exactOptional(),
    reservations: z
      .array(NetworkAddressReservationSchema)
      .meta({
        description:
          'List of IP address reservations in this network. When updating this field, an error will be generated if a reservation conflicts with an IP address already allocated to a physical server.',
      })
      .exactOptional(),
    servicesCidr: z
      .string()
      .meta({ description: 'IP range for reserved for services (e.g. NFS).' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'PROVISIONING', 'PROVISIONED', 'DEPROVISIONING', 'UPDATING'])
      .meta({ description: 'The Network state.' })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'CLIENT', 'PRIVATE'])
      .meta({ description: 'The type of this network.' })
      .exactOptional(),
    vlanId: z.string().meta({ description: 'The vlan id of the Network.' }).exactOptional(),
    vrf: VRFSchema.meta({ description: 'The vrf for the Network.' }).exactOptional(),
  })
  .meta({ description: 'A Network.' })

export type Network = z.infer<typeof NetworkSchema>

export const SnapshotReservationDetailSchema = z
  .object({
    reservedSpaceGib: z
      .string()
      .meta({
        description: 'The space on this storage volume reserved for snapshots, shown in GiB.',
      })
      .exactOptional(),
    reservedSpacePercent: z
      .int32()
      .meta({
        description:
          'Percent of the total Volume size reserved for snapshot copies. Enabling snapshots requires reserving 20% or more of the storage volume space for snapshots. Maximum reserved space for snapshots is 40%. Setting this field will effectively set snapshot_enabled to true.',
      })
      .exactOptional(),
    reservedSpaceRemainingGib: z
      .string()
      .meta({
        description:
          "The amount, in GiB, of available space in this storage volume's reserved snapshot space.",
      })
      .exactOptional(),
    reservedSpaceUsedPercent: z
      .int32()
      .meta({
        description:
          'The percent of snapshot space on this storage volume actually being used by the snapshot copies. This value might be higher than 100% if the snapshot copies have overflowed into the data portion of the storage volume.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Details about snapshot space reservation and usage on the storage volume.',
  })

export type SnapshotReservationDetail = z.infer<typeof SnapshotReservationDetailSchema>

export const VolumeSchema = z
  .object({
    attached: z
      .boolean()
      .meta({
        description:
          'Output only. Is the Volume attached at at least one instance. This field is a lightweight counterpart of `instances` field. It is filled in List responses as well.',
        readOnly: true,
      })
      .exactOptional(),
    autoGrownSizeGib: z
      .string()
      .meta({
        description:
          'The size, in GiB, that this storage volume has expanded as a result of an auto grow policy. In the absence of auto-grow, the value is 0.',
      })
      .exactOptional(),
    bootVolume: z
      .boolean()
      .meta({
        description:
          'Output only. Whether this volume is a boot volume. A boot volume is one which contains a boot LUN.',
        readOnly: true,
      })
      .exactOptional(),
    currentSizeGib: z
      .string()
      .meta({
        description:
          'The current size of this storage volume, in GiB, including space reserved for snapshots. This size might be different than the requested size if the storage volume has been configured with auto grow or auto shrink.',
      })
      .exactOptional(),
    emergencySizeGib: z
      .string()
      .meta({
        description:
          'Additional emergency size that was requested for this Volume, in GiB. current_size_gib includes this value.',
      })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Output only. Time after which volume will be fully deleted. It is filled only for volumes in COOLOFF state.',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'An identifier for the `Volume`, generated by the backend.' })
      .exactOptional(),
    instances: z
      .array(z.string())
      .meta({
        description:
          'Output only. Instances this Volume is attached to. This field is set only in Get requests.',
        readOnly: true,
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels as key value pairs.' })
      .exactOptional(),
    maxSizeGib: z
      .string()
      .meta({ description: 'Maximum size volume can be expanded to in case of evergency, in GiB.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name of this `Volume`. Resource names are schemeless URIs that follow the conventions in https://cloud.google.com/apis/design/resource_names. Format: `projects/{project}/locations/{location}/volumes/{volume}`',
        readOnly: true,
      })
      .exactOptional(),
    notes: z
      .string()
      .meta({
        description:
          'Input only. User-specified notes for new Volume. Used to provision Volumes that require manual intervention.',
      })
      .exactOptional(),
    originallyRequestedSizeGib: z
      .string()
      .meta({ description: 'Originally requested size, in GiB.' })
      .exactOptional(),
    performanceTier: z
      .enum([
        'VOLUME_PERFORMANCE_TIER_UNSPECIFIED',
        'VOLUME_PERFORMANCE_TIER_SHARED',
        'VOLUME_PERFORMANCE_TIER_ASSIGNED',
        'VOLUME_PERFORMANCE_TIER_HT',
      ])
      .meta({ description: 'Immutable. Performance tier of the Volume. Default is SHARED.' })
      .exactOptional(),
    pod: z.string().meta({ description: 'Immutable. Pod name.' }).exactOptional(),
    protocol: z
      .enum(['PROTOCOL_UNSPECIFIED', 'FIBRE_CHANNEL', 'NFS'])
      .meta({ description: 'Output only. Storage protocol for the Volume.', readOnly: true })
      .exactOptional(),
    remainingSpaceGib: z
      .string()
      .meta({
        description:
          'The space remaining in the storage volume for new LUNs, in GiB, excluding space reserved for snapshots.',
      })
      .exactOptional(),
    requestedSizeGib: z
      .string()
      .meta({ description: 'The requested size of this storage volume, in GiB.' })
      .exactOptional(),
    snapshotAutoDeleteBehavior: z
      .enum([
        'SNAPSHOT_AUTO_DELETE_BEHAVIOR_UNSPECIFIED',
        'DISABLED',
        'OLDEST_FIRST',
        'NEWEST_FIRST',
      ])
      .meta({ description: 'The behavior to use when snapshot reserved space is full.' })
      .exactOptional(),
    snapshotEnabled: z
      .boolean()
      .meta({ description: 'Whether snapshots are enabled.' })
      .exactOptional(),
    snapshotReservationDetail: SnapshotReservationDetailSchema.meta({
      description: 'Details about snapshot space reservation and usage on the storage volume.',
    }).exactOptional(),
    snapshotSchedulePolicy: z
      .string()
      .meta({
        description: 'The name of the snapshot schedule policy in use for this volume, if any.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'READY', 'DELETING', 'UPDATING', 'COOL_OFF'])
      .meta({ description: 'The state of this storage volume.' })
      .exactOptional(),
    storageAggregatePool: z
      .string()
      .meta({
        description:
          'Input only. Name of the storage aggregate pool to allocate the volume in. Can be used only for VOLUME_PERFORMANCE_TIER_ASSIGNED volumes.',
      })
      .exactOptional(),
    storageType: z
      .enum(['STORAGE_TYPE_UNSPECIFIED', 'SSD', 'HDD'])
      .meta({ description: 'The storage type for this volume.' })
      .exactOptional(),
    workloadProfile: z
      .enum(['WORKLOAD_PROFILE_UNSPECIFIED', 'GENERIC', 'HANA'])
      .meta({ description: 'The workload profile for the volume.' })
      .exactOptional(),
  })
  .meta({ description: 'A storage volume.' })

export type Volume = z.infer<typeof VolumeSchema>

export const InstanceSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. Create a time stamp.', readOnly: true })
      .exactOptional(),
    firmwareVersion: z
      .string()
      .meta({ description: 'Output only. The firmware version for the instance.', readOnly: true })
      .exactOptional(),
    hyperthreadingEnabled: z
      .boolean()
      .meta({
        description:
          'True if you enable hyperthreading for the server, otherwise false. The default value is false.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Output only. An identifier for the `Instance`, generated by the backend.',
        readOnly: true,
      })
      .exactOptional(),
    interactiveSerialConsoleEnabled: z
      .boolean()
      .meta({
        description:
          'Output only. True if the interactive serial console feature is enabled for the instance, false otherwise. The default value is false.',
        readOnly: true,
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels as key value pairs.' })
      .exactOptional(),
    logicalInterfaces: z
      .array(GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema)
      .meta({
        description:
          'List of logical interfaces for the instance. The number of logical interfaces will be the same as number of hardware bond/nic on the chosen network template. For the non-multivlan configurations (for eg, existing servers) that use existing default network template (bondaa-bondaa), both the Instance.networks field and the Instance.logical_interfaces fields will be filled to ensure backward compatibility. For the others, only Instance.logical_interfaces will be filled.',
      })
      .exactOptional(),
    loginInfo: z
      .string()
      .meta({ description: 'Output only. Text field about info for logging in.', readOnly: true })
      .exactOptional(),
    luns: z
      .array(LunSchema)
      .meta({ description: 'Immutable. List of LUNs associated with this server.' })
      .exactOptional(),
    machineType: z
      .string()
      .meta({
        description:
          'Immutable. The server type. [Available server types](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of this `Instance`. Resource names are schemeless URIs that follow the conventions in https://cloud.google.com/apis/design/resource_names. Format: `projects/{project}/locations/{location}/instances/{instance}`',
      })
      .exactOptional(),
    networkTemplate: z
      .string()
      .meta({
        description:
          'Instance network template name. For eg, bondaa-bondaa, bondab-nic, etc. Generally, the template name follows the syntax of "bond" or "nic".',
      })
      .exactOptional(),
    networks: z
      .array(NetworkSchema)
      .meta({
        description: 'Output only. List of networks associated with this server.',
        readOnly: true,
      })
      .exactOptional(),
    osImage: z
      .string()
      .meta({ description: 'The OS image currently installed on the server.' })
      .exactOptional(),
    pod: z
      .string()
      .meta({
        description:
          'Immutable. Pod name. Pod is an independent part of infrastructure. Instance can be connected to the assets (networks, volumes) allocated in the same pod only.',
      })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'PROVISIONING',
        'RUNNING',
        'DELETED',
        'UPDATING',
        'STARTING',
        'STOPPING',
        'SHUTDOWN',
      ])
      .meta({ description: 'Output only. The state of the server.', readOnly: true })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. Update a time stamp.', readOnly: true })
      .exactOptional(),
    volumes: z
      .array(VolumeSchema)
      .meta({
        description:
          "Input only. List of Volumes to attach to this Instance on creation. This field won't be populated in Get/List responses.",
      })
      .exactOptional(),
    workloadProfile: z
      .enum(['WORKLOAD_PROFILE_UNSPECIFIED', 'WORKLOAD_PROFILE_GENERIC', 'WORKLOAD_PROFILE_HANA'])
      .meta({ description: 'The workload profile for the instance.' })
      .exactOptional(),
  })
  .meta({ description: 'A server.' })

export type Instance = z.infer<typeof InstanceSchema>

export const NetworkAddressSchema = z
  .object({
    address: z
      .string()
      .meta({ description: 'IPv4 address to be assigned to the server.' })
      .exactOptional(),
    existingNetworkId: z
      .string()
      .meta({ description: 'Name of the existing network to use.' })
      .exactOptional(),
    networkId: z
      .string()
      .meta({
        description: 'Id of the network to use, within the same ProvisioningConfig request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A network.' })

export type NetworkAddress = z.infer<typeof NetworkAddressSchema>

export const InstanceConfigSchema = z
  .object({
    accountNetworksEnabled: z
      .boolean()
      .meta({
        description: 'If true networks can be from different projects of the same vendor account.',
      })
      .exactOptional(),
    clientNetwork: NetworkAddressSchema.meta({
      description: 'Client network address. Filled if InstanceConfig.multivlan_config is false.',
    }).exactOptional(),
    hyperthreading: z
      .boolean()
      .meta({
        description: 'Whether the instance should be provisioned with Hyperthreading enabled.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'A transient unique identifier to idenfity an instance within an ProvisioningConfig request.',
      })
      .exactOptional(),
    instanceType: z
      .string()
      .meta({
        description:
          'Instance type. [Available types](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
      })
      .exactOptional(),
    logicalInterfaces: z
      .array(GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema)
      .meta({
        description:
          'List of logical interfaces for the instance. The number of logical interfaces will be the same as number of hardware bond/nic on the chosen network template. Filled if InstanceConfig.multivlan_config is true.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The name of the instance config.', readOnly: true })
      .exactOptional(),
    networkConfig: z
      .enum(['NETWORKCONFIG_UNSPECIFIED', 'SINGLE_VLAN', 'MULTI_VLAN'])
      .meta({ description: 'The type of network configuration on the instance.' })
      .exactOptional(),
    networkTemplate: z
      .string()
      .meta({
        description:
          'Server network template name. Filled if InstanceConfig.multivlan_config is true.',
      })
      .exactOptional(),
    osImage: z
      .string()
      .meta({
        description:
          'OS image to initialize the instance. [Available images](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
      })
      .exactOptional(),
    privateNetwork: NetworkAddressSchema.meta({
      description:
        'Private network address, if any. Filled if InstanceConfig.multivlan_config is false.',
    }).exactOptional(),
    userNote: z
      .string()
      .meta({
        description:
          'User note field, it can be used by customers to add additional information for the BMS Ops team .',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration parameters for a new instance.' })

export type InstanceConfig = z.infer<typeof InstanceConfigSchema>

export const InstanceQuotaSchema = z
  .object({
    availableMachineCount: z
      .int32()
      .meta({
        description:
          'Number of machines than can be created for the given location and instance_type.',
      })
      .exactOptional(),
    gcpService: z
      .string()
      .meta({ description: 'The gcp service of the provisioning quota.' })
      .exactOptional(),
    instanceType: z
      .string()
      .meta({ description: 'Instance type. Deprecated: use gcp_service.' })
      .exactOptional(),
    location: z.string().meta({ description: 'Location where the quota applies.' }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The name of the instance quota.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A resource budget.' })

export type InstanceQuota = z.infer<typeof InstanceQuotaSchema>

export const IntakeVlanAttachmentSchema = z
  .object({
    id: z.string().meta({ description: 'Identifier of the VLAN attachment.' }).exactOptional(),
    pairingKey: z.string().meta({ description: 'Attachment pairing key.' }).exactOptional(),
  })
  .meta({ description: 'A GCP vlan attachment.' })

export type IntakeVlanAttachment = z.infer<typeof IntakeVlanAttachmentSchema>

export const ListInstancesResponseSchema = z
  .object({
    instances: z
      .array(InstanceSchema)
      .meta({ description: 'The list of servers.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token identifying a page of results from the server.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the list of servers.' })

export type ListInstancesResponse = z.infer<typeof ListInstancesResponseSchema>

export const LocationSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'The canonical id for this location. For example: `"us-east1"`.' })
      .exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = z.infer<typeof LocationSchema>

export const ListLocationsResponseSchema = z
  .object({
    locations: z
      .array(LocationSchema)
      .meta({
        description: 'A list of locations that matches the specified filter in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = z.infer<typeof ListLocationsResponseSchema>

export const ListLunsResponseSchema = z
  .object({
    luns: z.array(LunSchema).meta({ description: 'The list of luns.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token identifying a page of results from the server.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message containing the list of storage volume luns.' })

export type ListLunsResponse = z.infer<typeof ListLunsResponseSchema>

export const NetworkUsageSchema = z
  .object({
    network: NetworkSchema.meta({ description: 'Network.' }).exactOptional(),
    usedIps: z
      .array(z.string())
      .meta({ description: 'All used IP addresses in this network.' })
      .exactOptional(),
  })
  .meta({ description: 'Network with all used IP addresses.' })

export type NetworkUsage = z.infer<typeof NetworkUsageSchema>

export const ListNetworkUsageResponseSchema = z
  .object({
    networks: z
      .array(NetworkUsageSchema)
      .meta({ description: 'Networks with IPs.' })
      .exactOptional(),
  })
  .meta({ description: 'Response with Networks with IPs' })

export type ListNetworkUsageResponse = z.infer<typeof ListNetworkUsageResponseSchema>

export const ListNetworksResponseSchema = z
  .object({
    networks: z.array(NetworkSchema).meta({ description: 'The list of networks.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token identifying a page of results from the server.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message containing the list of networks.' })

export type ListNetworksResponse = z.infer<typeof ListNetworksResponseSchema>

export const NfsShareSchema = z
  .object({
    allowedClients: z
      .array(AllowedClientSchema)
      .meta({ description: 'List of allowed access points.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Output only. An identifier for the NFS share, generated by the backend. This is the same value as nfs_share_id and will replace it in the future.',
        readOnly: true,
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels as key value pairs.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Immutable. The name of the NFS share.' }).exactOptional(),
    nfsShareId: z
      .string()
      .meta({
        description:
          'Output only. An identifier for the NFS share, generated by the backend. This field will be deprecated in the future, use `id` instead.',
        readOnly: true,
      })
      .exactOptional(),
    requestedSizeGib: z
      .string()
      .meta({ description: 'The requested size, in GiB.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'PROVISIONED', 'CREATING', 'UPDATING', 'DELETING'])
      .meta({ description: 'Output only. The state of the NFS share.', readOnly: true })
      .exactOptional(),
    storageType: z
      .enum(['STORAGE_TYPE_UNSPECIFIED', 'SSD', 'HDD'])
      .meta({ description: 'Immutable. The storage type of the underlying volume.' })
      .exactOptional(),
    volume: z
      .string()
      .meta({
        description:
          'Output only. The underlying volume of the share. Created automatically during provisioning.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'An NFS share.' })

export type NfsShare = z.infer<typeof NfsShareSchema>

export const ListNfsSharesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'A token identifying a page of results from the server.' })
      .exactOptional(),
    nfsShares: z
      .array(NfsShareSchema)
      .meta({ description: 'The list of NFS shares.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message containing the list of NFS shares.' })

export type ListNfsSharesResponse = z.infer<typeof ListNfsSharesResponseSchema>

export const ProvisioningQuotaSchema = z
  .object({
    assetType: z
      .enum([
        'ASSET_TYPE_UNSPECIFIED',
        'ASSET_TYPE_SERVER',
        'ASSET_TYPE_STORAGE',
        'ASSET_TYPE_NETWORK',
      ])
      .meta({ description: 'The asset type of this provisioning quota.' })
      .exactOptional(),
    availableCount: z
      .int32()
      .meta({ description: 'The available count of the provisioning quota.' })
      .exactOptional(),
    gcpService: z
      .string()
      .meta({ description: 'The gcp service of the provisioning quota.' })
      .exactOptional(),
    instanceQuota: InstanceQuotaSchema.meta({ description: 'Instance quota.' }).exactOptional(),
    location: z
      .string()
      .meta({ description: 'The specific location of the provisioining quota.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The name of the provisioning quota.', readOnly: true })
      .exactOptional(),
    networkBandwidth: z.string().meta({ description: 'Network bandwidth, Gbps' }).exactOptional(),
    serverCount: z.string().meta({ description: 'Server count.' }).exactOptional(),
    storageGib: z.string().meta({ description: 'Storage size (GB).' }).exactOptional(),
  })
  .meta({ description: 'A provisioning quota for a given project.' })

export type ProvisioningQuota = z.infer<typeof ProvisioningQuotaSchema>

export const ListProvisioningQuotasResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    provisioningQuotas: z
      .array(ProvisioningQuotaSchema)
      .meta({ description: 'The provisioning quotas registered in this project.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the list of provisioning quotas.' })

export type ListProvisioningQuotasResponse = z.infer<typeof ListProvisioningQuotasResponseSchema>

export const SSHKeySchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Output only. The name of this SSH key. Currently, the only valid value for the location is "global".',
        readOnly: true,
      })
      .exactOptional(),
    publicKey: z
      .string()
      .meta({ description: 'The public SSH key. This must be in OpenSSH .authorized_keys format.' })
      .exactOptional(),
  })
  .meta({
    description: 'An SSH key, used for authorizing with the interactive serial console feature.',
  })

export type SSHKey = z.infer<typeof SSHKeySchema>

export const ListSSHKeysResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    sshKeys: z
      .array(SSHKeySchema)
      .meta({ description: 'The SSH keys registered in the project.' })
      .exactOptional(),
  })
  .meta({ description: 'Message for response of ListSSHKeys.' })

export type ListSSHKeysResponse = z.infer<typeof ListSSHKeysResponseSchema>

export const VolumeSnapshotSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The creation time of the snapshot.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the snapshot.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Output only. An identifier for the snapshot, generated by the backend.',
        readOnly: true,
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the snapshot.' }).exactOptional(),
    storageVolume: z
      .string()
      .meta({
        description: 'Output only. The name of the volume which this snapshot belongs to.',
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .enum(['SNAPSHOT_TYPE_UNSPECIFIED', 'AD_HOC', 'SCHEDULED'])
      .meta({
        description:
          'Output only. The type of the snapshot which indicates whether it was scheduled or manual/ad-hoc.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A snapshot of a volume. Only boot volumes can have snapshots.' })

export type VolumeSnapshot = z.infer<typeof VolumeSnapshotSchema>

export const ListVolumeSnapshotsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'A token identifying a page of results from the server.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
    volumeSnapshots: z
      .array(VolumeSnapshotSchema)
      .meta({ description: 'The list of snapshots.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message containing the list of volume snapshots.' })

export type ListVolumeSnapshotsResponse = z.infer<typeof ListVolumeSnapshotsResponseSchema>

export const ListVolumesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'A token identifying a page of results from the server.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
    volumes: z
      .array(VolumeSchema)
      .meta({ description: 'The list of storage volumes.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message containing the list of storage volumes.' })

export type ListVolumesResponse = z.infer<typeof ListVolumesResponseSchema>

export const LunRangeSchema = z
  .object({
    quantity: z.int32().meta({ description: 'Number of LUNs to create.' }).exactOptional(),
    sizeGb: z
      .int32()
      .meta({ description: 'The requested size of each LUN, in GB.' })
      .exactOptional(),
  })
  .meta({ description: 'A LUN(Logical Unit Number) range.' })

export type LunRange = z.infer<typeof LunRangeSchema>

export const NetworkConfigSchema = z
  .object({
    bandwidth: z
      .enum(['BANDWIDTH_UNSPECIFIED', 'BW_1_GBPS', 'BW_2_GBPS', 'BW_5_GBPS', 'BW_10_GBPS'])
      .meta({ description: 'Interconnect bandwidth. Set only when type is CLIENT.' })
      .exactOptional(),
    cidr: z.string().meta({ description: 'CIDR range of the network.' }).exactOptional(),
    gcpService: z
      .string()
      .meta({
        description:
          'The GCP service of the network. Available gcp_service are in https://cloud.google.com/bare-metal/docs/bms-planning.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'A transient unique identifier to identify a volume within an ProvisioningConfig request.',
      })
      .exactOptional(),
    jumboFramesEnabled: z
      .boolean()
      .meta({ description: 'The JumboFramesEnabled option for customer to set.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The name of the network config.', readOnly: true })
      .exactOptional(),
    serviceCidr: z
      .enum(['SERVICE_CIDR_UNSPECIFIED', 'DISABLED', 'HIGH_26', 'HIGH_27', 'HIGH_28'])
      .meta({ description: 'Service CIDR, if any.' })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'CLIENT', 'PRIVATE'])
      .meta({ description: 'The type of this network, either Client or Private.' })
      .exactOptional(),
    userNote: z
      .string()
      .meta({
        description:
          'User note field, it can be used by customers to add additional information for the BMS Ops team .',
      })
      .exactOptional(),
    vlanAttachments: z
      .array(IntakeVlanAttachmentSchema)
      .meta({
        description:
          'List of VLAN attachments. As of now there are always 2 attachments, but it is going to change in the future (multi vlan).',
      })
      .exactOptional(),
    vlanSameProject: z
      .boolean()
      .meta({ description: 'Whether the VLAN attachment pair is located in the same project.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration parameters for a new network.' })

export type NetworkConfig = z.infer<typeof NetworkConfigSchema>

export const NfsExportSchema = z
  .object({
    allowDev: z
      .boolean()
      .meta({ description: 'Allow dev flag in NfsShare AllowedClientsRequest.' })
      .exactOptional(),
    allowSuid: z.boolean().meta({ description: 'Allow the setuid flag.' }).exactOptional(),
    cidr: z.string().meta({ description: 'A CIDR range.' }).exactOptional(),
    machineId: z
      .string()
      .meta({
        description:
          'Either a single machine, identified by an ID, or a comma-separated list of machine IDs.',
      })
      .exactOptional(),
    networkId: z
      .string()
      .meta({ description: 'Network to use to publish the export.' })
      .exactOptional(),
    noRootSquash: z
      .boolean()
      .meta({
        description:
          'Disable root squashing, which is a feature of NFS. Root squash is a special mapping of the remote superuser (root) identity when using identity authentication.',
      })
      .exactOptional(),
    permissions: z
      .enum(['PERMISSIONS_UNSPECIFIED', 'READ_ONLY', 'READ_WRITE'])
      .meta({ description: 'Export permissions.' })
      .exactOptional(),
  })
  .meta({ description: 'A NFS export entry.' })

export type NfsExport = z.infer<typeof NfsExportSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const VolumeConfigSchema = z
  .object({
    gcpService: z
      .string()
      .meta({
        description:
          'The GCP service of the storage volume. Available gcp_service are in https://cloud.google.com/bare-metal/docs/bms-planning.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'A transient unique identifier to identify a volume within an ProvisioningConfig request.',
      })
      .exactOptional(),
    lunRanges: z
      .array(LunRangeSchema)
      .meta({ description: 'LUN ranges to be configured. Set only when protocol is PROTOCOL_FC.' })
      .exactOptional(),
    machineIds: z
      .array(z.string())
      .meta({
        description: 'Machine ids connected to this volume. Set only when protocol is PROTOCOL_FC.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The name of the volume config.', readOnly: true })
      .exactOptional(),
    nfsExports: z
      .array(NfsExportSchema)
      .meta({ description: 'NFS exports. Set only when protocol is PROTOCOL_NFS.' })
      .exactOptional(),
    performanceTier: z
      .enum([
        'VOLUME_PERFORMANCE_TIER_UNSPECIFIED',
        'VOLUME_PERFORMANCE_TIER_SHARED',
        'VOLUME_PERFORMANCE_TIER_ASSIGNED',
        'VOLUME_PERFORMANCE_TIER_HT',
      ])
      .meta({ description: 'Performance tier of the Volume. Default is SHARED.' })
      .exactOptional(),
    protocol: z
      .enum(['PROTOCOL_UNSPECIFIED', 'PROTOCOL_FC', 'PROTOCOL_NFS'])
      .meta({ description: 'Volume protocol.' })
      .exactOptional(),
    sizeGb: z
      .int32()
      .meta({ description: 'The requested size of this volume, in GB.' })
      .exactOptional(),
    snapshotsEnabled: z
      .boolean()
      .meta({ description: 'Whether snapshots should be enabled.' })
      .exactOptional(),
    storageAggregatePool: z
      .string()
      .meta({
        description:
          'Input only. Name of the storage aggregate pool to allocate the volume in. Can be used only for VOLUME_PERFORMANCE_TIER_ASSIGNED volumes.',
      })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'FLASH', 'DISK'])
      .meta({ description: 'The type of this Volume.' })
      .exactOptional(),
    userNote: z
      .string()
      .meta({
        description:
          'User note field, it can be used by customers to add additional information for the BMS Ops team .',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration parameters for a new volume.' })

export type VolumeConfig = z.infer<typeof VolumeConfigSchema>

export const ProvisioningConfigSchema = z
  .object({
    cloudConsoleUri: z
      .string()
      .meta({
        description: 'Output only. URI to Cloud Console UI view of this provisioning config.',
        readOnly: true,
      })
      .exactOptional(),
    customId: z
      .string()
      .meta({ description: 'Optional. The user-defined identifier of the provisioning config.' })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description:
          'Email provided to send a confirmation with provisioning config to. Deprecated in favour of email field in request messages.',
      })
      .exactOptional(),
    handoverServiceAccount: z
      .string()
      .meta({
        description:
          'A service account to enable customers to access instance credentials upon handover.',
      })
      .exactOptional(),
    instances: z
      .array(InstanceConfigSchema)
      .meta({ description: 'Instances to be created.' })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Optional. Location name of this ProvisioningConfig. It is optional only for Intake UI transition period.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The system-generated name of the provisioning config. This follows the UUID format.',
        readOnly: true,
      })
      .exactOptional(),
    networks: z
      .array(NetworkConfigSchema)
      .meta({ description: 'Networks to be created.' })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'DRAFT',
        'SUBMITTED',
        'PROVISIONING',
        'PROVISIONED',
        'VALIDATED',
        'CANCELLED',
        'FAILED',
      ])
      .meta({ description: 'Output only. State of ProvisioningConfig.', readOnly: true })
      .exactOptional(),
    statusMessage: z
      .string()
      .meta({ description: 'Optional status messages associated with the FAILED state.' })
      .exactOptional(),
    ticketId: z
      .string()
      .meta({ description: 'A generated ticket id to track provisioning request.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. Last update timestamp.', readOnly: true })
      .exactOptional(),
    volumes: z
      .array(VolumeConfigSchema)
      .meta({ description: 'Volumes to be created.' })
      .exactOptional(),
    vpcScEnabled: z
      .boolean()
      .meta({ description: 'If true, VPC SC is enabled for the cluster.' })
      .exactOptional(),
  })
  .meta({ description: 'A provisioning configuration.' })

export type ProvisioningConfig = z.infer<typeof ProvisioningConfigSchema>

export const RenameInstanceRequestSchema = z
  .object({
    newInstanceId: z
      .string()
      .meta({ description: 'Required. The new `id` of the instance.' })
      .exactOptional(),
  })
  .meta({ description: 'Message requesting rename of a server.' })

export type RenameInstanceRequest = z.infer<typeof RenameInstanceRequestSchema>

export const RenameNetworkRequestSchema = z
  .object({
    newNetworkId: z
      .string()
      .meta({ description: 'Required. The new `id` of the network.' })
      .exactOptional(),
  })
  .meta({ description: 'Message requesting rename of a server.' })

export type RenameNetworkRequest = z.infer<typeof RenameNetworkRequestSchema>

export const RenameNfsShareRequestSchema = z
  .object({
    newNfsshareId: z
      .string()
      .meta({ description: 'Required. The new `id` of the nfsshare.' })
      .exactOptional(),
  })
  .meta({ description: 'Message requesting rename of a server.' })

export type RenameNfsShareRequest = z.infer<typeof RenameNfsShareRequestSchema>

export const RenameVolumeRequestSchema = z
  .object({
    newVolumeId: z
      .string()
      .meta({ description: 'Required. The new `id` of the volume.' })
      .exactOptional(),
  })
  .meta({ description: 'Message requesting rename of a server.' })

export type RenameVolumeRequest = z.infer<typeof RenameVolumeRequestSchema>

export const ResetInstanceRequestSchema = z
  .object({})
  .meta({ description: 'Message requesting to reset a server.' })

export type ResetInstanceRequest = z.infer<typeof ResetInstanceRequestSchema>

export const ResizeVolumeRequestSchema = z
  .object({ sizeGib: z.string().meta({ description: 'New Volume size, in GiB.' }).exactOptional() })
  .meta({ description: 'Request for emergency resize Volume.' })

export type ResizeVolumeRequest = z.infer<typeof ResizeVolumeRequestSchema>

export const RestoreVolumeSnapshotRequestSchema = z
  .object({})
  .meta({ description: 'Message for restoring a volume snapshot.' })

export type RestoreVolumeSnapshotRequest = z.infer<typeof RestoreVolumeSnapshotRequestSchema>

export const StartInstanceRequestSchema = z
  .object({})
  .meta({ description: 'Message requesting to start a server.' })

export type StartInstanceRequest = z.infer<typeof StartInstanceRequestSchema>

export const StopInstanceRequestSchema = z
  .object({})
  .meta({ description: 'Message requesting to stop a server.' })

export type StopInstanceRequest = z.infer<typeof StopInstanceRequestSchema>

export const SubmitProvisioningConfigRequestSchema = z
  .object({
    email: z
      .string()
      .meta({
        description: 'Optional. Email provided to send a confirmation with provisioning config to.',
      })
      .exactOptional(),
    provisioningConfig: ProvisioningConfigSchema.meta({
      description: 'Required. The ProvisioningConfig to create.',
    }).exactOptional(),
  })
  .meta({ description: 'Request for SubmitProvisioningConfig.' })

export type SubmitProvisioningConfigRequest = z.infer<typeof SubmitProvisioningConfigRequestSchema>

export const SubmitProvisioningConfigResponseSchema = z
  .object({
    provisioningConfig: ProvisioningConfigSchema.meta({
      description: 'The submitted provisioning config.',
    }).exactOptional(),
  })
  .meta({ description: 'Response for SubmitProvisioningConfig.' })

export type SubmitProvisioningConfigResponse = z.infer<
  typeof SubmitProvisioningConfigResponseSchema
>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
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
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postV2InstanceDetachLunHandler = defineHandler({
  param: z.object({ instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DetachLunRequestSchema,
  response: OperationSchema,
})

export const getV2LocationInstanceProvisioningSettingsFetchHandler = defineHandler({
  param: z.object({ location: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: FetchInstanceProvisioningSettingsResponseSchema,
})

export const getV2LocationNetworksListNetworkUsageHandler = defineHandler({
  param: z.object({ location: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ListNetworkUsageResponseSchema,
})

export const getV2NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: VolumeSnapshotSchema,
})

export const deleteV2NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV2NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: VolumeSchema,
  response: OperationSchema,
})

export const getV2NameLocationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListLocationsResponseSchema,
})

export const postV2NameDisableInteractiveSerialConsoleHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DisableInteractiveSerialConsoleRequestSchema,
  response: OperationSchema,
})

export const postV2NameEnableInteractiveSerialConsoleHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: EnableInteractiveSerialConsoleRequestSchema,
  response: OperationSchema,
})

export const postV2NameEvictHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: EvictLunRequestSchema,
  response: OperationSchema,
})

export const postV2NameRenameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RenameVolumeRequestSchema,
  response: VolumeSchema,
})

export const postV2NameResetHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ResetInstanceRequestSchema,
  response: OperationSchema,
})

export const postV2NameStartHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: StartInstanceRequestSchema,
  response: OperationSchema,
})

export const postV2NameStopHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: StopInstanceRequestSchema,
  response: OperationSchema,
})

export const getV2ParentInstancesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListInstancesResponseSchema,
})

export const postV2ParentInstancesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: InstanceSchema,
  response: OperationSchema,
})

export const getV2ParentLunsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListLunsResponseSchema,
})

export const getV2ParentNetworksHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListNetworksResponseSchema,
})

export const getV2ParentNfsSharesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListNfsSharesResponseSchema,
})

export const postV2ParentNfsSharesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: NfsShareSchema,
  response: OperationSchema,
})

export const postV2ParentProvisioningConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    email: z.string().exactOptional(),
  }),
  json: ProvisioningConfigSchema,
  response: ProvisioningConfigSchema,
})

export const postV2ParentProvisioningConfigsSubmitHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SubmitProvisioningConfigRequestSchema,
  response: SubmitProvisioningConfigResponseSchema,
})

export const getV2ParentProvisioningQuotasHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListProvisioningQuotasResponseSchema,
})

export const getV2ParentSnapshotsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListVolumeSnapshotsResponseSchema,
})

export const postV2ParentSnapshotsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: VolumeSnapshotSchema,
  response: VolumeSnapshotSchema,
})

export const getV2ParentSshKeysHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListSSHKeysResponseSchema,
})

export const postV2ParentSshKeysHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    sshKeyId: z.string().exactOptional(),
  }),
  json: SSHKeySchema,
  response: SSHKeySchema,
})

export const getV2ParentVolumesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListVolumesResponseSchema,
})

export const postV2VolumeSnapshotRestoreVolumeSnapshotHandler = defineHandler({
  param: z.object({ volumeSnapshot: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RestoreVolumeSnapshotRequestSchema,
  response: OperationSchema,
})

export const postV2VolumeResizeHandler = defineHandler({
  param: z.object({ volume: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ResizeVolumeRequestSchema,
  response: OperationSchema,
})
