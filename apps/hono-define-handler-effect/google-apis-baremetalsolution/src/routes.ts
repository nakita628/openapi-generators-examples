import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AllowedClientSchema = Schema.Struct({
  allowDev: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allow dev flag. Which controls whether to allow creation of devices.',
    }),
  ),
  allowSuid: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Allow the setuid flag.' })),
  allowedClientsCidr: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subnet of IP addresses permitted to access the share.',
    }),
  ),
  mountPermissions: Schema.optionalKey(
    Schema.Literals(['MOUNT_PERMISSIONS_UNSPECIFIED', 'READ', 'READ_WRITE']).annotate({
      description: 'Mount permissions.',
    }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({ description: 'The network the access point sits on.' }),
  ),
  nfsPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The path to access NFS, in format shareIP:/InstanceID InstanceID is the generated ID instead of customer provided name. example like "10.0.0.0:/g123456789-nfs001"',
      readOnly: true,
    }),
  ),
  noRootSquash: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Disable root squashing, which is a feature of NFS. Root squash is a special mapping of the remote superuser (root) identity when using identity authentication.',
    }),
  ),
  shareIp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The IP address of the share on this network. Assigned automatically during provisioning based on the network's services_cidr.",
      readOnly: true,
    }),
  ),
}).annotate({ description: "Represents an 'access point' for the share." })

export type AllowedClient = Schema.Schema.Type<typeof AllowedClientSchema>

export const DetachLunRequestSchema = Schema.Struct({
  lun: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Name of the Lun to detach.' }),
  ),
  skipReboot: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, performs lun unmapping without instance reboot.',
    }),
  ),
}).annotate({ description: 'Message for detach specific LUN from an Instance.' })

export type DetachLunRequest = Schema.Schema.Type<typeof DetachLunRequestSchema>

export const DisableInteractiveSerialConsoleRequestSchema = Schema.Struct({}).annotate({
  description: 'Message for disabling the interactive serial console on an instance.',
})

export type DisableInteractiveSerialConsoleRequest = Schema.Schema.Type<
  typeof DisableInteractiveSerialConsoleRequestSchema
>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const EnableInteractiveSerialConsoleRequestSchema = Schema.Struct({}).annotate({
  description: 'Message for enabling the interactive serial console on an instance.',
})

export type EnableInteractiveSerialConsoleRequest = Schema.Schema.Type<
  typeof EnableInteractiveSerialConsoleRequestSchema
>

export const EvictLunRequestSchema = Schema.Struct({}).annotate({
  description: 'Request for skip lun cooloff and delete it.',
})

export type EvictLunRequest = Schema.Schema.Type<typeof EvictLunRequestSchema>

export const EvictVolumeRequestSchema = Schema.Struct({}).annotate({
  description: 'Request for skip volume cooloff and delete it.',
})

export type EvictVolumeRequest = Schema.Schema.Type<typeof EvictVolumeRequestSchema>

export const GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterfaceSchema =
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Interface name. This is not a globally unique identifier. Name is unique only inside the ServerNetworkTemplate. This is of syntax or and forms part of the network template name.',
      }),
    ),
    required: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'If true, interface must have network connected.' }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['INTERFACE_TYPE_UNSPECIFIED', 'BOND', 'NIC']).annotate({
        description: 'Interface type.',
      }),
    ),
  }).annotate({ description: 'Logical interface.' })

export type GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterface =
  Schema.Schema.Type<
    typeof GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterfaceSchema
  >

export const ServerNetworkTemplateSchema = Schema.Struct({
  applicableInstanceTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Instance types this template is applicable to.',
    }),
  ),
  logicalInterfaces: Schema.optionalKey(
    Schema.Array(
      GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterfaceSchema,
    ).annotate({ description: 'Logical interfaces.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Template\'s unique name. The full resource name follows the pattern: `projects/{project}/locations/{location}/serverNetworkTemplate/{server_network_template}` Generally, the {server_network_template} follows the syntax of "bond" or "nic".',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Network template.' })

export type ServerNetworkTemplate = Schema.Schema.Type<typeof ServerNetworkTemplateSchema>

export const OSImageSchema = Schema.Struct({
  applicableInstanceTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Instance types this image is applicable to. [Available types](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
    }),
  ),
  code: Schema.optionalKey(Schema.String.annotate({ description: 'OS Image code.' })),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'OS Image description.' })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "Output only. OS Image's unique name.", readOnly: true }),
  ),
  supportedNetworkTemplates: Schema.optionalKey(
    Schema.Array(ServerNetworkTemplateSchema).annotate({
      description: 'Network templates that can be used with this OS Image.',
    }),
  ),
}).annotate({ description: 'Operation System image.' })

export type OSImage = Schema.Schema.Type<typeof OSImageSchema>

export const FetchInstanceProvisioningSettingsResponseSchema = Schema.Struct({
  images: Schema.optionalKey(
    Schema.Array(OSImageSchema).annotate({ description: 'The OS images available.' }),
  ),
}).annotate({ description: 'Response with all provisioning settings.' })

export type FetchInstanceProvisioningSettingsResponse = Schema.Schema.Type<
  typeof FetchInstanceProvisioningSettingsResponseSchema
>

export const LogicalNetworkInterfaceSchema = Schema.Struct({
  defaultGateway: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this interface is the default gateway for the instance. Only one interface can be the default gateway for the instance.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An identifier for the `Network`, generated by the backend.',
    }),
  ),
  ipAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'IP address in the network' }),
  ),
  network: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the network' })),
  networkType: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'CLIENT', 'PRIVATE']).annotate({
      description: 'Type of network.',
    }),
  ),
}).annotate({ description: 'Each logical network interface is effectively a network and IP pair.' })

export type LogicalNetworkInterface = Schema.Schema.Type<typeof LogicalNetworkInterfaceSchema>

export const GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema = Schema.Struct({
  interfaceIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The index of the logical interface mapping to the index of the hardware bond or nic on the chosen network template. This field is deprecated.',
    }),
  ),
  logicalNetworkInterfaces: Schema.optionalKey(
    Schema.Array(LogicalNetworkInterfaceSchema).annotate({
      description: 'List of logical network interfaces within a logical interface.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Interface name. This is of syntax or and forms part of the network template name.',
    }),
  ),
}).annotate({
  description:
    'Each logical interface represents a logical abstraction of the underlying physical interface (for eg. bond, nic) of the instance. Each logical interface can effectively map to multiple network-IP pairs and still be mapped to one underlying physical interface.',
})

export type GoogleCloudBaremetalsolutionV2LogicalInterface = Schema.Schema.Type<
  typeof GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema
>

export const LunSchema = Schema.Struct({
  bootLun: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Display if this LUN is a boot LUN.' }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time after which LUN will be fully deleted. It is filled only for LUNs in COOL_OFF state.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'An identifier for the LUN, generated by the backend.' }),
  ),
  instances: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. Instances this Lun is attached to.',
      readOnly: true,
    }),
  ),
  multiprotocolType: Schema.optionalKey(
    Schema.Literals(['MULTIPROTOCOL_TYPE_UNSPECIFIED', 'LINUX']).annotate({
      description:
        'The LUN multiprotocol type ensures the characteristics of the LUN are optimized for each operating system.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The name of the LUN.', readOnly: true }),
  ),
  shareable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Display if this LUN can be shared between multiple physical servers.',
    }),
  ),
  sizeGb: Schema.optionalKey(
    Schema.String.annotate({ description: 'The size of this LUN, in gigabytes.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'CREATING',
      'UPDATING',
      'READY',
      'DELETING',
      'COOL_OFF',
    ]).annotate({ description: 'The state of this storage volume.' }),
  ),
  storageType: Schema.optionalKey(
    Schema.Literals(['STORAGE_TYPE_UNSPECIFIED', 'SSD', 'HDD']).annotate({
      description: 'The storage type for this LUN.',
    }),
  ),
  storageVolume: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display the storage volume for this LUN.' }),
  ),
  wwid: Schema.optionalKey(Schema.String.annotate({ description: 'The WWID for this LUN.' })),
}).annotate({ description: 'A storage volume logical unit number (LUN).' })

export type Lun = Schema.Schema.Type<typeof LunSchema>

export const NetworkMountPointSchema = Schema.Struct({
  defaultGateway: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Network should be a default gateway.' }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({ description: 'Instance to attach network to.' }),
  ),
  ipAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'Ip address of the server.' }),
  ),
  logicalInterface: Schema.optionalKey(
    Schema.String.annotate({ description: 'Logical interface to detach from.' }),
  ),
}).annotate({ description: 'Mount point for a network.' })

export type NetworkMountPoint = Schema.Schema.Type<typeof NetworkMountPointSchema>

export const NetworkAddressReservationSchema = Schema.Struct({
  endAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The last address of this reservation block, inclusive. I.e., for cases when reservations are only single addresses, end_address and start_address will be the same. Must be specified as a single IPv4 address, e.g. 10.1.2.2.',
    }),
  ),
  note: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A note about this reservation, intended for human consumption.',
    }),
  ),
  startAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The first address of this reservation block. Must be specified as a single IPv4 address, e.g. 10.1.2.2.',
    }),
  ),
}).annotate({ description: 'A reservation of one or more addresses in a network.' })

export type NetworkAddressReservation = Schema.Schema.Type<typeof NetworkAddressReservationSchema>

export const QosPolicySchema = Schema.Struct({
  bandwidthGbps: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The bandwidth permitted by the QOS policy, in gbps.' }),
  ),
}).annotate({ description: 'QOS policy parameters.' })

export type QosPolicy = Schema.Schema.Type<typeof QosPolicySchema>

export const VlanAttachmentSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Immutable. The identifier of the attachment within vrf.',
    }),
  ),
  pairingKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Input only. Pairing key.' }),
  ),
  peerIp: Schema.optionalKey(
    Schema.String.annotate({ description: 'The peer IP of the attachment.' }),
  ),
  peerVlanId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The peer vlan ID of the attachment.' }),
  ),
  qosPolicy: Schema.optionalKey(
    QosPolicySchema.annotate({
      description:
        'The QOS policy applied to this VLAN attachment. This value should be preferred to using qos at vrf level.',
    }),
  ),
  routerIp: Schema.optionalKey(
    Schema.String.annotate({ description: 'The router IP of the attachment.' }),
  ),
}).annotate({ description: 'VLAN attachment details.' })

export type VlanAttachment = Schema.Schema.Type<typeof VlanAttachmentSchema>

export const VRFSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the VRF.' })),
  qosPolicy: Schema.optionalKey(
    QosPolicySchema.annotate({
      description:
        'The QOS policy applied to this VRF. The value is only meaningful when all the vlan attachments have the same QoS. This field should not be used for new integrations, use vlan attachment level qos instead. The field is left for backward-compatibility.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'PROVISIONING', 'PROVISIONED']).annotate({
      description: 'The possible state of VRF.',
    }),
  ),
  vlanAttachments: Schema.optionalKey(
    Schema.Array(VlanAttachmentSchema).annotate({
      description: 'The list of VLAN attachments for the VRF.',
    }),
  ),
}).annotate({ description: 'A network VRF.' })

export type VRF = Schema.Schema.Type<typeof VRFSchema>

export const NetworkSchema = Schema.Struct({
  cidr: Schema.optionalKey(Schema.String.annotate({ description: 'The cidr of the Network.' })),
  gatewayIp: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Gateway ip address.', readOnly: true }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An identifier for the `Network`, generated by the backend.',
    }),
  ),
  ipAddress: Schema.optionalKey(Schema.String.annotate({ description: 'IP address configured.' })),
  jumboFramesEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether network uses standard frames or jumbo ones.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Labels as key value pairs.',
    }),
  ),
  macAddress: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of physical interfaces.' }),
  ),
  mountPoints: Schema.optionalKey(
    Schema.Array(NetworkMountPointSchema).annotate({
      description: 'Input only. List of mount points to attach the network to.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of this `Network`. Resource names are schemeless URIs that follow the conventions in https://cloud.google.com/apis/design/resource_names. Format: `projects/{project}/locations/{location}/networks/{network}`',
      readOnly: true,
    }),
  ),
  pod: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Pod name.', readOnly: true }),
  ),
  reservations: Schema.optionalKey(
    Schema.Array(NetworkAddressReservationSchema).annotate({
      description:
        'List of IP address reservations in this network. When updating this field, an error will be generated if a reservation conflicts with an IP address already allocated to a physical server.',
    }),
  ),
  servicesCidr: Schema.optionalKey(
    Schema.String.annotate({ description: 'IP range for reserved for services (e.g. NFS).' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'PROVISIONING',
      'PROVISIONED',
      'DEPROVISIONING',
      'UPDATING',
    ]).annotate({ description: 'The Network state.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'CLIENT', 'PRIVATE']).annotate({
      description: 'The type of this network.',
    }),
  ),
  vlanId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The vlan id of the Network.' }),
  ),
  vrf: Schema.optionalKey(VRFSchema.annotate({ description: 'The vrf for the Network.' })),
}).annotate({ description: 'A Network.' })

export type Network = Schema.Schema.Type<typeof NetworkSchema>

export const SnapshotReservationDetailSchema = Schema.Struct({
  reservedSpaceGib: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The space on this storage volume reserved for snapshots, shown in GiB.',
    }),
  ),
  reservedSpacePercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Percent of the total Volume size reserved for snapshot copies. Enabling snapshots requires reserving 20% or more of the storage volume space for snapshots. Maximum reserved space for snapshots is 40%. Setting this field will effectively set snapshot_enabled to true.',
    }),
  ),
  reservedSpaceRemainingGib: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The amount, in GiB, of available space in this storage volume's reserved snapshot space.",
    }),
  ),
  reservedSpaceUsedPercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The percent of snapshot space on this storage volume actually being used by the snapshot copies. This value might be higher than 100% if the snapshot copies have overflowed into the data portion of the storage volume.',
    }),
  ),
}).annotate({
  description: 'Details about snapshot space reservation and usage on the storage volume.',
})

export type SnapshotReservationDetail = Schema.Schema.Type<typeof SnapshotReservationDetailSchema>

export const VolumeSchema = Schema.Struct({
  attached: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Is the Volume attached at at least one instance. This field is a lightweight counterpart of `instances` field. It is filled in List responses as well.',
      readOnly: true,
    }),
  ),
  autoGrownSizeGib: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The size, in GiB, that this storage volume has expanded as a result of an auto grow policy. In the absence of auto-grow, the value is 0.',
    }),
  ),
  bootVolume: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether this volume is a boot volume. A boot volume is one which contains a boot LUN.',
      readOnly: true,
    }),
  ),
  currentSizeGib: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The current size of this storage volume, in GiB, including space reserved for snapshots. This size might be different than the requested size if the storage volume has been configured with auto grow or auto shrink.',
    }),
  ),
  emergencySizeGib: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional emergency size that was requested for this Volume, in GiB. current_size_gib includes this value.',
    }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time after which volume will be fully deleted. It is filled only for volumes in COOLOFF state.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An identifier for the `Volume`, generated by the backend.',
    }),
  ),
  instances: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. Instances this Volume is attached to. This field is set only in Get requests.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Labels as key value pairs.',
    }),
  ),
  maxSizeGib: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Maximum size volume can be expanded to in case of evergency, in GiB.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of this `Volume`. Resource names are schemeless URIs that follow the conventions in https://cloud.google.com/apis/design/resource_names. Format: `projects/{project}/locations/{location}/volumes/{volume}`',
      readOnly: true,
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. User-specified notes for new Volume. Used to provision Volumes that require manual intervention.',
    }),
  ),
  originallyRequestedSizeGib: Schema.optionalKey(
    Schema.String.annotate({ description: 'Originally requested size, in GiB.' }),
  ),
  performanceTier: Schema.optionalKey(
    Schema.Literals([
      'VOLUME_PERFORMANCE_TIER_UNSPECIFIED',
      'VOLUME_PERFORMANCE_TIER_SHARED',
      'VOLUME_PERFORMANCE_TIER_ASSIGNED',
      'VOLUME_PERFORMANCE_TIER_HT',
    ]).annotate({ description: 'Immutable. Performance tier of the Volume. Default is SHARED.' }),
  ),
  pod: Schema.optionalKey(Schema.String.annotate({ description: 'Immutable. Pod name.' })),
  protocol: Schema.optionalKey(
    Schema.Literals(['PROTOCOL_UNSPECIFIED', 'FIBRE_CHANNEL', 'NFS']).annotate({
      description: 'Output only. Storage protocol for the Volume.',
      readOnly: true,
    }),
  ),
  remainingSpaceGib: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The space remaining in the storage volume for new LUNs, in GiB, excluding space reserved for snapshots.',
    }),
  ),
  requestedSizeGib: Schema.optionalKey(
    Schema.String.annotate({ description: 'The requested size of this storage volume, in GiB.' }),
  ),
  snapshotAutoDeleteBehavior: Schema.optionalKey(
    Schema.Literals([
      'SNAPSHOT_AUTO_DELETE_BEHAVIOR_UNSPECIFIED',
      'DISABLED',
      'OLDEST_FIRST',
      'NEWEST_FIRST',
    ]).annotate({ description: 'The behavior to use when snapshot reserved space is full.' }),
  ),
  snapshotEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether snapshots are enabled.' }),
  ),
  snapshotReservationDetail: Schema.optionalKey(
    SnapshotReservationDetailSchema.annotate({
      description: 'Details about snapshot space reservation and usage on the storage volume.',
    }),
  ),
  snapshotSchedulePolicy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the snapshot schedule policy in use for this volume, if any.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'CREATING',
      'READY',
      'DELETING',
      'UPDATING',
      'COOL_OFF',
    ]).annotate({ description: 'The state of this storage volume.' }),
  ),
  storageAggregatePool: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. Name of the storage aggregate pool to allocate the volume in. Can be used only for VOLUME_PERFORMANCE_TIER_ASSIGNED volumes.',
    }),
  ),
  storageType: Schema.optionalKey(
    Schema.Literals(['STORAGE_TYPE_UNSPECIFIED', 'SSD', 'HDD']).annotate({
      description: 'The storage type for this volume.',
    }),
  ),
  workloadProfile: Schema.optionalKey(
    Schema.Literals(['WORKLOAD_PROFILE_UNSPECIFIED', 'GENERIC', 'HANA']).annotate({
      description: 'The workload profile for the volume.',
    }),
  ),
}).annotate({ description: 'A storage volume.' })

export type Volume = Schema.Schema.Type<typeof VolumeSchema>

export const InstanceSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Create a time stamp.', readOnly: true }),
  ),
  firmwareVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The firmware version for the instance.',
      readOnly: true,
    }),
  ),
  hyperthreadingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if you enable hyperthreading for the server, otherwise false. The default value is false.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. An identifier for the `Instance`, generated by the backend.',
      readOnly: true,
    }),
  ),
  interactiveSerialConsoleEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. True if the interactive serial console feature is enabled for the instance, false otherwise. The default value is false.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Labels as key value pairs.',
    }),
  ),
  logicalInterfaces: Schema.optionalKey(
    Schema.Array(GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema).annotate({
      description:
        'List of logical interfaces for the instance. The number of logical interfaces will be the same as number of hardware bond/nic on the chosen network template. For the non-multivlan configurations (for eg, existing servers) that use existing default network template (bondaa-bondaa), both the Instance.networks field and the Instance.logical_interfaces fields will be filled to ensure backward compatibility. For the others, only Instance.logical_interfaces will be filled.',
    }),
  ),
  loginInfo: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Text field about info for logging in.',
      readOnly: true,
    }),
  ),
  luns: Schema.optionalKey(
    Schema.Array(LunSchema).annotate({
      description: 'Immutable. List of LUNs associated with this server.',
    }),
  ),
  machineType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The server type. [Available server types](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of this `Instance`. Resource names are schemeless URIs that follow the conventions in https://cloud.google.com/apis/design/resource_names. Format: `projects/{project}/locations/{location}/instances/{instance}`',
    }),
  ),
  networkTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Instance network template name. For eg, bondaa-bondaa, bondab-nic, etc. Generally, the template name follows the syntax of "bond" or "nic".',
    }),
  ),
  networks: Schema.optionalKey(
    Schema.Array(NetworkSchema).annotate({
      description: 'Output only. List of networks associated with this server.',
      readOnly: true,
    }),
  ),
  osImage: Schema.optionalKey(
    Schema.String.annotate({ description: 'The OS image currently installed on the server.' }),
  ),
  pod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Pod name. Pod is an independent part of infrastructure. Instance can be connected to the assets (networks, volumes) allocated in the same pod only.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'PROVISIONING',
      'RUNNING',
      'DELETED',
      'UPDATING',
      'STARTING',
      'STOPPING',
      'SHUTDOWN',
    ]).annotate({ description: 'Output only. The state of the server.', readOnly: true }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Update a time stamp.', readOnly: true }),
  ),
  volumes: Schema.optionalKey(
    Schema.Array(VolumeSchema).annotate({
      description:
        "Input only. List of Volumes to attach to this Instance on creation. This field won't be populated in Get/List responses.",
    }),
  ),
  workloadProfile: Schema.optionalKey(
    Schema.Literals([
      'WORKLOAD_PROFILE_UNSPECIFIED',
      'WORKLOAD_PROFILE_GENERIC',
      'WORKLOAD_PROFILE_HANA',
    ]).annotate({ description: 'The workload profile for the instance.' }),
  ),
}).annotate({ description: 'A server.' })

export type Instance = Schema.Schema.Type<typeof InstanceSchema>

export const NetworkAddressSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({ description: 'IPv4 address to be assigned to the server.' }),
  ),
  existingNetworkId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the existing network to use.' }),
  ),
  networkId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the network to use, within the same ProvisioningConfig request.',
    }),
  ),
}).annotate({ description: 'A network.' })

export type NetworkAddress = Schema.Schema.Type<typeof NetworkAddressSchema>

export const InstanceConfigSchema = Schema.Struct({
  accountNetworksEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true networks can be from different projects of the same vendor account.',
    }),
  ),
  clientNetwork: Schema.optionalKey(
    NetworkAddressSchema.annotate({
      description: 'Client network address. Filled if InstanceConfig.multivlan_config is false.',
    }),
  ),
  hyperthreading: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the instance should be provisioned with Hyperthreading enabled.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A transient unique identifier to idenfity an instance within an ProvisioningConfig request.',
    }),
  ),
  instanceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Instance type. [Available types](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
    }),
  ),
  logicalInterfaces: Schema.optionalKey(
    Schema.Array(GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema).annotate({
      description:
        'List of logical interfaces for the instance. The number of logical interfaces will be the same as number of hardware bond/nic on the chosen network template. Filled if InstanceConfig.multivlan_config is true.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the instance config.',
      readOnly: true,
    }),
  ),
  networkConfig: Schema.optionalKey(
    Schema.Literals(['NETWORKCONFIG_UNSPECIFIED', 'SINGLE_VLAN', 'MULTI_VLAN']).annotate({
      description: 'The type of network configuration on the instance.',
    }),
  ),
  networkTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Server network template name. Filled if InstanceConfig.multivlan_config is true.',
    }),
  ),
  osImage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OS image to initialize the instance. [Available images](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
    }),
  ),
  privateNetwork: Schema.optionalKey(
    NetworkAddressSchema.annotate({
      description:
        'Private network address, if any. Filled if InstanceConfig.multivlan_config is false.',
    }),
  ),
  userNote: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User note field, it can be used by customers to add additional information for the BMS Ops team .',
    }),
  ),
}).annotate({ description: 'Configuration parameters for a new instance.' })

export type InstanceConfig = Schema.Schema.Type<typeof InstanceConfigSchema>

export const InstanceQuotaSchema = Schema.Struct({
  availableMachineCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of machines than can be created for the given location and instance_type.',
    }),
  ),
  gcpService: Schema.optionalKey(
    Schema.String.annotate({ description: 'The gcp service of the provisioning quota.' }),
  ),
  instanceType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Instance type. Deprecated: use gcp_service.' }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({ description: 'Location where the quota applies.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the instance quota.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A resource budget.' })

export type InstanceQuota = Schema.Schema.Type<typeof InstanceQuotaSchema>

export const IntakeVlanAttachmentSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier of the VLAN attachment.' }),
  ),
  pairingKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Attachment pairing key.' }),
  ),
}).annotate({ description: 'A GCP vlan attachment.' })

export type IntakeVlanAttachment = Schema.Schema.Type<typeof IntakeVlanAttachmentSchema>

export const ListInstancesResponseSchema = Schema.Struct({
  instances: Schema.optionalKey(
    Schema.Array(InstanceSchema).annotate({ description: 'The list of servers.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token identifying a page of results from the server.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'Response message for the list of servers.' })

export type ListInstancesResponse = Schema.Schema.Type<typeof ListInstancesResponseSchema>

export const LocationSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The canonical id for this location. For example: `"us-east1"`.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata. For example the available capacity at the given location.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
    }),
  ),
}).annotate({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const ListLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(LocationSchema).annotate({
      description: 'A list of locations that matches the specified filter in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
}).annotate({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = Schema.Schema.Type<typeof ListLocationsResponseSchema>

export const ListLunsResponseSchema = Schema.Struct({
  luns: Schema.optionalKey(Schema.Array(LunSchema).annotate({ description: 'The list of luns.' })),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token identifying a page of results from the server.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'Response message containing the list of storage volume luns.' })

export type ListLunsResponse = Schema.Schema.Type<typeof ListLunsResponseSchema>

export const NetworkUsageSchema = Schema.Struct({
  network: Schema.optionalKey(NetworkSchema.annotate({ description: 'Network.' })),
  usedIps: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'All used IP addresses in this network.' }),
  ),
}).annotate({ description: 'Network with all used IP addresses.' })

export type NetworkUsage = Schema.Schema.Type<typeof NetworkUsageSchema>

export const ListNetworkUsageResponseSchema = Schema.Struct({
  networks: Schema.optionalKey(
    Schema.Array(NetworkUsageSchema).annotate({ description: 'Networks with IPs.' }),
  ),
}).annotate({ description: 'Response with Networks with IPs' })

export type ListNetworkUsageResponse = Schema.Schema.Type<typeof ListNetworkUsageResponseSchema>

export const ListNetworksResponseSchema = Schema.Struct({
  networks: Schema.optionalKey(
    Schema.Array(NetworkSchema).annotate({ description: 'The list of networks.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token identifying a page of results from the server.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'Response message containing the list of networks.' })

export type ListNetworksResponse = Schema.Schema.Type<typeof ListNetworksResponseSchema>

export const NfsShareSchema = Schema.Struct({
  allowedClients: Schema.optionalKey(
    Schema.Array(AllowedClientSchema).annotate({ description: 'List of allowed access points.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. An identifier for the NFS share, generated by the backend. This is the same value as nfs_share_id and will replace it in the future.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Labels as key value pairs.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Immutable. The name of the NFS share.' }),
  ),
  nfsShareId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. An identifier for the NFS share, generated by the backend. This field will be deprecated in the future, use `id` instead.',
      readOnly: true,
    }),
  ),
  requestedSizeGib: Schema.optionalKey(
    Schema.String.annotate({ description: 'The requested size, in GiB.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'PROVISIONED',
      'CREATING',
      'UPDATING',
      'DELETING',
    ]).annotate({ description: 'Output only. The state of the NFS share.', readOnly: true }),
  ),
  storageType: Schema.optionalKey(
    Schema.Literals(['STORAGE_TYPE_UNSPECIFIED', 'SSD', 'HDD']).annotate({
      description: 'Immutable. The storage type of the underlying volume.',
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The underlying volume of the share. Created automatically during provisioning.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'An NFS share.' })

export type NfsShare = Schema.Schema.Type<typeof NfsShareSchema>

export const ListNfsSharesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token identifying a page of results from the server.',
    }),
  ),
  nfsShares: Schema.optionalKey(
    Schema.Array(NfsShareSchema).annotate({ description: 'The list of NFS shares.' }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'Response message containing the list of NFS shares.' })

export type ListNfsSharesResponse = Schema.Schema.Type<typeof ListNfsSharesResponseSchema>

export const ProvisioningQuotaSchema = Schema.Struct({
  assetType: Schema.optionalKey(
    Schema.Literals([
      'ASSET_TYPE_UNSPECIFIED',
      'ASSET_TYPE_SERVER',
      'ASSET_TYPE_STORAGE',
      'ASSET_TYPE_NETWORK',
    ]).annotate({ description: 'The asset type of this provisioning quota.' }),
  ),
  availableCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The available count of the provisioning quota.',
    }),
  ),
  gcpService: Schema.optionalKey(
    Schema.String.annotate({ description: 'The gcp service of the provisioning quota.' }),
  ),
  instanceQuota: Schema.optionalKey(
    InstanceQuotaSchema.annotate({ description: 'Instance quota.' }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({ description: 'The specific location of the provisioining quota.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the provisioning quota.',
      readOnly: true,
    }),
  ),
  networkBandwidth: Schema.optionalKey(
    Schema.String.annotate({ description: 'Network bandwidth, Gbps' }),
  ),
  serverCount: Schema.optionalKey(Schema.String.annotate({ description: 'Server count.' })),
  storageGib: Schema.optionalKey(Schema.String.annotate({ description: 'Storage size (GB).' })),
}).annotate({ description: 'A provisioning quota for a given project.' })

export type ProvisioningQuota = Schema.Schema.Type<typeof ProvisioningQuotaSchema>

export const ListProvisioningQuotasResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  provisioningQuotas: Schema.optionalKey(
    Schema.Array(ProvisioningQuotaSchema).annotate({
      description: 'The provisioning quotas registered in this project.',
    }),
  ),
}).annotate({ description: 'Response message for the list of provisioning quotas.' })

export type ListProvisioningQuotasResponse = Schema.Schema.Type<
  typeof ListProvisioningQuotasResponseSchema
>

export const SSHKeySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of this SSH key. Currently, the only valid value for the location is "global".',
      readOnly: true,
    }),
  ),
  publicKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public SSH key. This must be in OpenSSH .authorized_keys format.',
    }),
  ),
}).annotate({
  description: 'An SSH key, used for authorizing with the interactive serial console feature.',
})

export type SSHKey = Schema.Schema.Type<typeof SSHKeySchema>

export const ListSSHKeysResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  sshKeys: Schema.optionalKey(
    Schema.Array(SSHKeySchema).annotate({ description: 'The SSH keys registered in the project.' }),
  ),
}).annotate({ description: 'Message for response of ListSSHKeys.' })

export type ListSSHKeysResponse = Schema.Schema.Type<typeof ListSSHKeysResponseSchema>

export const VolumeSnapshotSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The creation time of the snapshot.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the snapshot.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. An identifier for the snapshot, generated by the backend.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the snapshot.' })),
  storageVolume: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the volume which this snapshot belongs to.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['SNAPSHOT_TYPE_UNSPECIFIED', 'AD_HOC', 'SCHEDULED']).annotate({
      description:
        'Output only. The type of the snapshot which indicates whether it was scheduled or manual/ad-hoc.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A snapshot of a volume. Only boot volumes can have snapshots.' })

export type VolumeSnapshot = Schema.Schema.Type<typeof VolumeSnapshotSchema>

export const ListVolumeSnapshotsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token identifying a page of results from the server.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
  volumeSnapshots: Schema.optionalKey(
    Schema.Array(VolumeSnapshotSchema).annotate({ description: 'The list of snapshots.' }),
  ),
}).annotate({ description: 'Response message containing the list of volume snapshots.' })

export type ListVolumeSnapshotsResponse = Schema.Schema.Type<
  typeof ListVolumeSnapshotsResponseSchema
>

export const ListVolumesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token identifying a page of results from the server.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
  volumes: Schema.optionalKey(
    Schema.Array(VolumeSchema).annotate({ description: 'The list of storage volumes.' }),
  ),
}).annotate({ description: 'Response message containing the list of storage volumes.' })

export type ListVolumesResponse = Schema.Schema.Type<typeof ListVolumesResponseSchema>

export const LunRangeSchema = Schema.Struct({
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Number of LUNs to create.' }),
  ),
  sizeGb: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The requested size of each LUN, in GB.',
    }),
  ),
}).annotate({ description: 'A LUN(Logical Unit Number) range.' })

export type LunRange = Schema.Schema.Type<typeof LunRangeSchema>

export const NetworkConfigSchema = Schema.Struct({
  bandwidth: Schema.optionalKey(
    Schema.Literals([
      'BANDWIDTH_UNSPECIFIED',
      'BW_1_GBPS',
      'BW_2_GBPS',
      'BW_5_GBPS',
      'BW_10_GBPS',
    ]).annotate({ description: 'Interconnect bandwidth. Set only when type is CLIENT.' }),
  ),
  cidr: Schema.optionalKey(Schema.String.annotate({ description: 'CIDR range of the network.' })),
  gcpService: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The GCP service of the network. Available gcp_service are in https://cloud.google.com/bare-metal/docs/bms-planning.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A transient unique identifier to identify a volume within an ProvisioningConfig request.',
    }),
  ),
  jumboFramesEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The JumboFramesEnabled option for customer to set.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the network config.',
      readOnly: true,
    }),
  ),
  serviceCidr: Schema.optionalKey(
    Schema.Literals([
      'SERVICE_CIDR_UNSPECIFIED',
      'DISABLED',
      'HIGH_26',
      'HIGH_27',
      'HIGH_28',
    ]).annotate({ description: 'Service CIDR, if any.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'CLIENT', 'PRIVATE']).annotate({
      description: 'The type of this network, either Client or Private.',
    }),
  ),
  userNote: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User note field, it can be used by customers to add additional information for the BMS Ops team .',
    }),
  ),
  vlanAttachments: Schema.optionalKey(
    Schema.Array(IntakeVlanAttachmentSchema).annotate({
      description:
        'List of VLAN attachments. As of now there are always 2 attachments, but it is going to change in the future (multi vlan).',
    }),
  ),
  vlanSameProject: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the VLAN attachment pair is located in the same project.',
    }),
  ),
}).annotate({ description: 'Configuration parameters for a new network.' })

export type NetworkConfig = Schema.Schema.Type<typeof NetworkConfigSchema>

export const NfsExportSchema = Schema.Struct({
  allowDev: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow dev flag in NfsShare AllowedClientsRequest.' }),
  ),
  allowSuid: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Allow the setuid flag.' })),
  cidr: Schema.optionalKey(Schema.String.annotate({ description: 'A CIDR range.' })),
  machineId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Either a single machine, identified by an ID, or a comma-separated list of machine IDs.',
    }),
  ),
  networkId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Network to use to publish the export.' }),
  ),
  noRootSquash: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Disable root squashing, which is a feature of NFS. Root squash is a special mapping of the remote superuser (root) identity when using identity authentication.',
    }),
  ),
  permissions: Schema.optionalKey(
    Schema.Literals(['PERMISSIONS_UNSPECIFIED', 'READ_ONLY', 'READ_WRITE']).annotate({
      description: 'Export permissions.',
    }),
  ),
}).annotate({ description: 'A NFS export entry.' })

export type NfsExport = Schema.Schema.Type<typeof NfsExportSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const VolumeConfigSchema = Schema.Struct({
  gcpService: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The GCP service of the storage volume. Available gcp_service are in https://cloud.google.com/bare-metal/docs/bms-planning.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A transient unique identifier to identify a volume within an ProvisioningConfig request.',
    }),
  ),
  lunRanges: Schema.optionalKey(
    Schema.Array(LunRangeSchema).annotate({
      description: 'LUN ranges to be configured. Set only when protocol is PROTOCOL_FC.',
    }),
  ),
  machineIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Machine ids connected to this volume. Set only when protocol is PROTOCOL_FC.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the volume config.',
      readOnly: true,
    }),
  ),
  nfsExports: Schema.optionalKey(
    Schema.Array(NfsExportSchema).annotate({
      description: 'NFS exports. Set only when protocol is PROTOCOL_NFS.',
    }),
  ),
  performanceTier: Schema.optionalKey(
    Schema.Literals([
      'VOLUME_PERFORMANCE_TIER_UNSPECIFIED',
      'VOLUME_PERFORMANCE_TIER_SHARED',
      'VOLUME_PERFORMANCE_TIER_ASSIGNED',
      'VOLUME_PERFORMANCE_TIER_HT',
    ]).annotate({ description: 'Performance tier of the Volume. Default is SHARED.' }),
  ),
  protocol: Schema.optionalKey(
    Schema.Literals(['PROTOCOL_UNSPECIFIED', 'PROTOCOL_FC', 'PROTOCOL_NFS']).annotate({
      description: 'Volume protocol.',
    }),
  ),
  sizeGb: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The requested size of this volume, in GB.',
    }),
  ),
  snapshotsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether snapshots should be enabled.' }),
  ),
  storageAggregatePool: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. Name of the storage aggregate pool to allocate the volume in. Can be used only for VOLUME_PERFORMANCE_TIER_ASSIGNED volumes.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'FLASH', 'DISK']).annotate({
      description: 'The type of this Volume.',
    }),
  ),
  userNote: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User note field, it can be used by customers to add additional information for the BMS Ops team .',
    }),
  ),
}).annotate({ description: 'Configuration parameters for a new volume.' })

export type VolumeConfig = Schema.Schema.Type<typeof VolumeConfigSchema>

export const ProvisioningConfigSchema = Schema.Struct({
  cloudConsoleUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. URI to Cloud Console UI view of this provisioning config.',
      readOnly: true,
    }),
  ),
  customId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The user-defined identifier of the provisioning config.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email provided to send a confirmation with provisioning config to. Deprecated in favour of email field in request messages.',
    }),
  ),
  handoverServiceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A service account to enable customers to access instance credentials upon handover.',
    }),
  ),
  instances: Schema.optionalKey(
    Schema.Array(InstanceConfigSchema).annotate({ description: 'Instances to be created.' }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Location name of this ProvisioningConfig. It is optional only for Intake UI transition period.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The system-generated name of the provisioning config. This follows the UUID format.',
      readOnly: true,
    }),
  ),
  networks: Schema.optionalKey(
    Schema.Array(NetworkConfigSchema).annotate({ description: 'Networks to be created.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'DRAFT',
      'SUBMITTED',
      'PROVISIONING',
      'PROVISIONED',
      'VALIDATED',
      'CANCELLED',
      'FAILED',
    ]).annotate({ description: 'Output only. State of ProvisioningConfig.', readOnly: true }),
  ),
  statusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional status messages associated with the FAILED state.',
    }),
  ),
  ticketId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A generated ticket id to track provisioning request.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Last update timestamp.', readOnly: true }),
  ),
  volumes: Schema.optionalKey(
    Schema.Array(VolumeConfigSchema).annotate({ description: 'Volumes to be created.' }),
  ),
  vpcScEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, VPC SC is enabled for the cluster.' }),
  ),
}).annotate({ description: 'A provisioning configuration.' })

export type ProvisioningConfig = Schema.Schema.Type<typeof ProvisioningConfigSchema>

export const RenameInstanceRequestSchema = Schema.Struct({
  newInstanceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The new `id` of the instance.' }),
  ),
}).annotate({ description: 'Message requesting rename of a server.' })

export type RenameInstanceRequest = Schema.Schema.Type<typeof RenameInstanceRequestSchema>

export const RenameNetworkRequestSchema = Schema.Struct({
  newNetworkId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The new `id` of the network.' }),
  ),
}).annotate({ description: 'Message requesting rename of a server.' })

export type RenameNetworkRequest = Schema.Schema.Type<typeof RenameNetworkRequestSchema>

export const RenameNfsShareRequestSchema = Schema.Struct({
  newNfsshareId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The new `id` of the nfsshare.' }),
  ),
}).annotate({ description: 'Message requesting rename of a server.' })

export type RenameNfsShareRequest = Schema.Schema.Type<typeof RenameNfsShareRequestSchema>

export const RenameVolumeRequestSchema = Schema.Struct({
  newVolumeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The new `id` of the volume.' }),
  ),
}).annotate({ description: 'Message requesting rename of a server.' })

export type RenameVolumeRequest = Schema.Schema.Type<typeof RenameVolumeRequestSchema>

export const ResetInstanceRequestSchema = Schema.Struct({}).annotate({
  description: 'Message requesting to reset a server.',
})

export type ResetInstanceRequest = Schema.Schema.Type<typeof ResetInstanceRequestSchema>

export const ResizeVolumeRequestSchema = Schema.Struct({
  sizeGib: Schema.optionalKey(Schema.String.annotate({ description: 'New Volume size, in GiB.' })),
}).annotate({ description: 'Request for emergency resize Volume.' })

export type ResizeVolumeRequest = Schema.Schema.Type<typeof ResizeVolumeRequestSchema>

export const RestoreVolumeSnapshotRequestSchema = Schema.Struct({}).annotate({
  description: 'Message for restoring a volume snapshot.',
})

export type RestoreVolumeSnapshotRequest = Schema.Schema.Type<
  typeof RestoreVolumeSnapshotRequestSchema
>

export const StartInstanceRequestSchema = Schema.Struct({}).annotate({
  description: 'Message requesting to start a server.',
})

export type StartInstanceRequest = Schema.Schema.Type<typeof StartInstanceRequestSchema>

export const StopInstanceRequestSchema = Schema.Struct({}).annotate({
  description: 'Message requesting to stop a server.',
})

export type StopInstanceRequest = Schema.Schema.Type<typeof StopInstanceRequestSchema>

export const SubmitProvisioningConfigRequestSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Email provided to send a confirmation with provisioning config to.',
    }),
  ),
  provisioningConfig: Schema.optionalKey(
    ProvisioningConfigSchema.annotate({
      description: 'Required. The ProvisioningConfig to create.',
    }),
  ),
}).annotate({ description: 'Request for SubmitProvisioningConfig.' })

export type SubmitProvisioningConfigRequest = Schema.Schema.Type<
  typeof SubmitProvisioningConfigRequestSchema
>

export const SubmitProvisioningConfigResponseSchema = Schema.Struct({
  provisioningConfig: Schema.optionalKey(
    ProvisioningConfigSchema.annotate({ description: 'The submitted provisioning config.' }),
  ),
}).annotate({ description: 'Response for SubmitProvisioningConfig.' })

export type SubmitProvisioningConfigResponse = Schema.Schema.Type<
  typeof SubmitProvisioningConfigResponseSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ instance: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DetachLunRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV2LocationInstanceProvisioningSettingsFetchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ location: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FetchInstanceProvisioningSettingsResponseSchema),
})

export const getV2LocationNetworksListNetworkUsageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ location: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListNetworkUsageResponseSchema),
})

export const getV2NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VolumeSnapshotSchema),
})

export const deleteV2NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV2NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(VolumeSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV2NameLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLocationsResponseSchema),
})

export const postV2NameDisableInteractiveSerialConsoleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DisableInteractiveSerialConsoleRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV2NameEnableInteractiveSerialConsoleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EnableInteractiveSerialConsoleRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV2NameEvictHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EvictLunRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV2NameRenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RenameVolumeRequestSchema),
  response: Schema.toStandardSchemaV1(VolumeSchema),
})

export const postV2NameResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ResetInstanceRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV2NameStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(StartInstanceRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV2NameStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(StopInstanceRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV2ParentInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListInstancesResponseSchema),
})

export const postV2ParentInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InstanceSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV2ParentLunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLunsResponseSchema),
})

export const getV2ParentNetworksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListNetworksResponseSchema),
})

export const getV2ParentNfsSharesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListNfsSharesResponseSchema),
})

export const postV2ParentNfsSharesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(NfsShareSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV2ParentProvisioningConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProvisioningConfigSchema),
  response: Schema.toStandardSchemaV1(ProvisioningConfigSchema),
})

export const postV2ParentProvisioningConfigsSubmitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubmitProvisioningConfigRequestSchema),
  response: Schema.toStandardSchemaV1(SubmitProvisioningConfigResponseSchema),
})

export const getV2ParentProvisioningQuotasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListProvisioningQuotasResponseSchema),
})

export const getV2ParentSnapshotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListVolumeSnapshotsResponseSchema),
})

export const postV2ParentSnapshotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(VolumeSnapshotSchema),
  response: Schema.toStandardSchemaV1(VolumeSnapshotSchema),
})

export const getV2ParentSshKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSSHKeysResponseSchema),
})

export const postV2ParentSshKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      sshKeyId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SSHKeySchema),
  response: Schema.toStandardSchemaV1(SSHKeySchema),
})

export const getV2ParentVolumesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListVolumesResponseSchema),
})

export const postV2VolumeSnapshotRestoreVolumeSnapshotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ volumeSnapshot: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RestoreVolumeSnapshotRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV2VolumeResizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ volume: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ResizeVolumeRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})
