import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AllowedClientSchema = v.pipe(
  v.partial(
    v.object({
      allowDev: v.pipe(
        v.boolean(),
        v.description('Allow dev flag. Which controls whether to allow creation of devices.'),
      ),
      allowSuid: v.pipe(v.boolean(), v.description('Allow the setuid flag.')),
      allowedClientsCidr: v.pipe(
        v.string(),
        v.description('The subnet of IP addresses permitted to access the share.'),
      ),
      mountPermissions: v.pipe(
        v.picklist(['MOUNT_PERMISSIONS_UNSPECIFIED', 'READ', 'READ_WRITE']),
        v.description('Mount permissions.'),
      ),
      network: v.pipe(v.string(), v.description('The network the access point sits on.')),
      nfsPath: v.pipe(
        v.string(),
        v.description(
          'Output only. The path to access NFS, in format shareIP:/InstanceID InstanceID is the generated ID instead of customer provided name. example like "10.0.0.0:/g123456789-nfs001"',
        ),
        v.metadata({ readOnly: true }),
      ),
      noRootSquash: v.pipe(
        v.boolean(),
        v.description(
          'Disable root squashing, which is a feature of NFS. Root squash is a special mapping of the remote superuser (root) identity when using identity authentication.',
        ),
      ),
      shareIp: v.pipe(
        v.string(),
        v.description(
          "Output only. The IP address of the share on this network. Assigned automatically during provisioning based on the network's services_cidr.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description("Represents an 'access point' for the share."),
)

export type AllowedClient = v.InferOutput<typeof AllowedClientSchema>

export const DetachLunRequestSchema = v.pipe(
  v.partial(
    v.object({
      lun: v.pipe(v.string(), v.description('Required. Name of the Lun to detach.')),
      skipReboot: v.pipe(
        v.boolean(),
        v.description('If true, performs lun unmapping without instance reboot.'),
      ),
    }),
  ),
  v.description('Message for detach specific LUN from an Instance.'),
)

export type DetachLunRequest = v.InferOutput<typeof DetachLunRequestSchema>

export const DisableInteractiveSerialConsoleRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Message for disabling the interactive serial console on an instance.'),
)

export type DisableInteractiveSerialConsoleRequest = v.InferOutput<
  typeof DisableInteractiveSerialConsoleRequestSchema
>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const EnableInteractiveSerialConsoleRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Message for enabling the interactive serial console on an instance.'),
)

export type EnableInteractiveSerialConsoleRequest = v.InferOutput<
  typeof EnableInteractiveSerialConsoleRequestSchema
>

export const EvictLunRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for skip lun cooloff and delete it.'),
)

export type EvictLunRequest = v.InferOutput<typeof EvictLunRequestSchema>

export const EvictVolumeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for skip volume cooloff and delete it.'),
)

export type EvictVolumeRequest = v.InferOutput<typeof EvictVolumeRequestSchema>

export const GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Interface name. This is not a globally unique identifier. Name is unique only inside the ServerNetworkTemplate. This is of syntax or and forms part of the network template name.',
        ),
      ),
      required: v.pipe(
        v.boolean(),
        v.description('If true, interface must have network connected.'),
      ),
      type: v.pipe(
        v.picklist(['INTERFACE_TYPE_UNSPECIFIED', 'BOND', 'NIC']),
        v.description('Interface type.'),
      ),
    }),
  ),
  v.description('Logical interface.'),
)

export type GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterface = v.InferOutput<
  typeof GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterfaceSchema
>

export const ServerNetworkTemplateSchema = v.pipe(
  v.partial(
    v.object({
      applicableInstanceTypes: v.pipe(
        v.array(v.string()),
        v.description('Instance types this template is applicable to.'),
      ),
      logicalInterfaces: v.pipe(
        v.array(GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterfaceSchema),
        v.description('Logical interfaces.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Template\'s unique name. The full resource name follows the pattern: `projects/{project}/locations/{location}/serverNetworkTemplate/{server_network_template}` Generally, the {server_network_template} follows the syntax of "bond" or "nic".',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Network template.'),
)

export type ServerNetworkTemplate = v.InferOutput<typeof ServerNetworkTemplateSchema>

export const OSImageSchema = v.pipe(
  v.partial(
    v.object({
      applicableInstanceTypes: v.pipe(
        v.array(v.string()),
        v.description(
          'Instance types this image is applicable to. [Available types](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
        ),
      ),
      code: v.pipe(v.string(), v.description('OS Image code.')),
      description: v.pipe(v.string(), v.description('OS Image description.')),
      name: v.pipe(
        v.string(),
        v.description("Output only. OS Image's unique name."),
        v.metadata({ readOnly: true }),
      ),
      supportedNetworkTemplates: v.pipe(
        v.array(ServerNetworkTemplateSchema),
        v.description('Network templates that can be used with this OS Image.'),
      ),
    }),
  ),
  v.description('Operation System image.'),
)

export type OSImage = v.InferOutput<typeof OSImageSchema>

export const FetchInstanceProvisioningSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({ images: v.pipe(v.array(OSImageSchema), v.description('The OS images available.')) }),
  ),
  v.description('Response with all provisioning settings.'),
)

export type FetchInstanceProvisioningSettingsResponse = v.InferOutput<
  typeof FetchInstanceProvisioningSettingsResponseSchema
>

export const LogicalNetworkInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      defaultGateway: v.pipe(
        v.boolean(),
        v.description(
          'Whether this interface is the default gateway for the instance. Only one interface can be the default gateway for the instance.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('An identifier for the `Network`, generated by the backend.'),
      ),
      ipAddress: v.pipe(v.string(), v.description('IP address in the network')),
      network: v.pipe(v.string(), v.description('Name of the network')),
      networkType: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'CLIENT', 'PRIVATE']),
        v.description('Type of network.'),
      ),
    }),
  ),
  v.description('Each logical network interface is effectively a network and IP pair.'),
)

export type LogicalNetworkInterface = v.InferOutput<typeof LogicalNetworkInterfaceSchema>

export const GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      interfaceIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The index of the logical interface mapping to the index of the hardware bond or nic on the chosen network template. This field is deprecated.',
        ),
      ),
      logicalNetworkInterfaces: v.pipe(
        v.array(LogicalNetworkInterfaceSchema),
        v.description('List of logical network interfaces within a logical interface.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Interface name. This is of syntax or and forms part of the network template name.',
        ),
      ),
    }),
  ),
  v.description(
    'Each logical interface represents a logical abstraction of the underlying physical interface (for eg. bond, nic) of the instance. Each logical interface can effectively map to multiple network-IP pairs and still be mapped to one underlying physical interface.',
  ),
)

export type GoogleCloudBaremetalsolutionV2LogicalInterface = v.InferOutput<
  typeof GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema
>

export const LunSchema = v.pipe(
  v.partial(
    v.object({
      bootLun: v.pipe(v.boolean(), v.description('Display if this LUN is a boot LUN.')),
      expireTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Time after which LUN will be fully deleted. It is filled only for LUNs in COOL_OFF state.',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(v.string(), v.description('An identifier for the LUN, generated by the backend.')),
      instances: v.pipe(
        v.array(v.string()),
        v.description('Output only. Instances this Lun is attached to.'),
        v.metadata({ readOnly: true }),
      ),
      multiprotocolType: v.pipe(
        v.picklist(['MULTIPROTOCOL_TYPE_UNSPECIFIED', 'LINUX']),
        v.description(
          'The LUN multiprotocol type ensures the characteristics of the LUN are optimized for each operating system.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The name of the LUN.'),
        v.metadata({ readOnly: true }),
      ),
      shareable: v.pipe(
        v.boolean(),
        v.description('Display if this LUN can be shared between multiple physical servers.'),
      ),
      sizeGb: v.pipe(v.string(), v.description('The size of this LUN, in gigabytes.')),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'UPDATING', 'READY', 'DELETING', 'COOL_OFF']),
        v.description('The state of this storage volume.'),
      ),
      storageType: v.pipe(
        v.picklist(['STORAGE_TYPE_UNSPECIFIED', 'SSD', 'HDD']),
        v.description('The storage type for this LUN.'),
      ),
      storageVolume: v.pipe(v.string(), v.description('Display the storage volume for this LUN.')),
      wwid: v.pipe(v.string(), v.description('The WWID for this LUN.')),
    }),
  ),
  v.description('A storage volume logical unit number (LUN).'),
)

export type Lun = v.InferOutput<typeof LunSchema>

export const NetworkMountPointSchema = v.pipe(
  v.partial(
    v.object({
      defaultGateway: v.pipe(v.boolean(), v.description('Network should be a default gateway.')),
      instance: v.pipe(v.string(), v.description('Instance to attach network to.')),
      ipAddress: v.pipe(v.string(), v.description('Ip address of the server.')),
      logicalInterface: v.pipe(v.string(), v.description('Logical interface to detach from.')),
    }),
  ),
  v.description('Mount point for a network.'),
)

export type NetworkMountPoint = v.InferOutput<typeof NetworkMountPointSchema>

export const NetworkAddressReservationSchema = v.pipe(
  v.partial(
    v.object({
      endAddress: v.pipe(
        v.string(),
        v.description(
          'The last address of this reservation block, inclusive. I.e., for cases when reservations are only single addresses, end_address and start_address will be the same. Must be specified as a single IPv4 address, e.g. 10.1.2.2.',
        ),
      ),
      note: v.pipe(
        v.string(),
        v.description('A note about this reservation, intended for human consumption.'),
      ),
      startAddress: v.pipe(
        v.string(),
        v.description(
          'The first address of this reservation block. Must be specified as a single IPv4 address, e.g. 10.1.2.2.',
        ),
      ),
    }),
  ),
  v.description('A reservation of one or more addresses in a network.'),
)

export type NetworkAddressReservation = v.InferOutput<typeof NetworkAddressReservationSchema>

export const QosPolicySchema = v.pipe(
  v.partial(
    v.object({
      bandwidthGbps: v.pipe(
        v.number(),
        v.description('The bandwidth permitted by the QOS policy, in gbps.'),
      ),
    }),
  ),
  v.description('QOS policy parameters.'),
)

export type QosPolicy = v.InferOutput<typeof QosPolicySchema>

export const VlanAttachmentSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Immutable. The identifier of the attachment within vrf.'),
      ),
      pairingKey: v.pipe(v.string(), v.description('Input only. Pairing key.')),
      peerIp: v.pipe(v.string(), v.description('The peer IP of the attachment.')),
      peerVlanId: v.pipe(v.string(), v.description('The peer vlan ID of the attachment.')),
      qosPolicy: v.pipe(
        QosPolicySchema,
        v.description(
          'The QOS policy applied to this VLAN attachment. This value should be preferred to using qos at vrf level.',
        ),
      ),
      routerIp: v.pipe(v.string(), v.description('The router IP of the attachment.')),
    }),
  ),
  v.description('VLAN attachment details.'),
)

export type VlanAttachment = v.InferOutput<typeof VlanAttachmentSchema>

export const VRFSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the VRF.')),
      qosPolicy: v.pipe(
        QosPolicySchema,
        v.description(
          'The QOS policy applied to this VRF. The value is only meaningful when all the vlan attachments have the same QoS. This field should not be used for new integrations, use vlan attachment level qos instead. The field is left for backward-compatibility.',
        ),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'PROVISIONING', 'PROVISIONED']),
        v.description('The possible state of VRF.'),
      ),
      vlanAttachments: v.pipe(
        v.array(VlanAttachmentSchema),
        v.description('The list of VLAN attachments for the VRF.'),
      ),
    }),
  ),
  v.description('A network VRF.'),
)

export type VRF = v.InferOutput<typeof VRFSchema>

export const NetworkSchema = v.pipe(
  v.partial(
    v.object({
      cidr: v.pipe(v.string(), v.description('The cidr of the Network.')),
      gatewayIp: v.pipe(
        v.string(),
        v.description('Output only. Gateway ip address.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('An identifier for the `Network`, generated by the backend.'),
      ),
      ipAddress: v.pipe(v.string(), v.description('IP address configured.')),
      jumboFramesEnabled: v.pipe(
        v.boolean(),
        v.description('Whether network uses standard frames or jumbo ones.'),
      ),
      labels: v.pipe(v.record(v.string(), v.string()), v.description('Labels as key value pairs.')),
      macAddress: v.pipe(v.array(v.string()), v.description('List of physical interfaces.')),
      mountPoints: v.pipe(
        v.array(NetworkMountPointSchema),
        v.description('Input only. List of mount points to attach the network to.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of this `Network`. Resource names are schemeless URIs that follow the conventions in https://cloud.google.com/apis/design/resource_names. Format: `projects/{project}/locations/{location}/networks/{network}`',
        ),
        v.metadata({ readOnly: true }),
      ),
      pod: v.pipe(
        v.string(),
        v.description('Output only. Pod name.'),
        v.metadata({ readOnly: true }),
      ),
      reservations: v.pipe(
        v.array(NetworkAddressReservationSchema),
        v.description(
          'List of IP address reservations in this network. When updating this field, an error will be generated if a reservation conflicts with an IP address already allocated to a physical server.',
        ),
      ),
      servicesCidr: v.pipe(
        v.string(),
        v.description('IP range for reserved for services (e.g. NFS).'),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'PROVISIONING',
          'PROVISIONED',
          'DEPROVISIONING',
          'UPDATING',
        ]),
        v.description('The Network state.'),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'CLIENT', 'PRIVATE']),
        v.description('The type of this network.'),
      ),
      vlanId: v.pipe(v.string(), v.description('The vlan id of the Network.')),
      vrf: v.pipe(VRFSchema, v.description('The vrf for the Network.')),
    }),
  ),
  v.description('A Network.'),
)

export type Network = v.InferOutput<typeof NetworkSchema>

export const SnapshotReservationDetailSchema = v.pipe(
  v.partial(
    v.object({
      reservedSpaceGib: v.pipe(
        v.string(),
        v.description('The space on this storage volume reserved for snapshots, shown in GiB.'),
      ),
      reservedSpacePercent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Percent of the total Volume size reserved for snapshot copies. Enabling snapshots requires reserving 20% or more of the storage volume space for snapshots. Maximum reserved space for snapshots is 40%. Setting this field will effectively set snapshot_enabled to true.',
        ),
      ),
      reservedSpaceRemainingGib: v.pipe(
        v.string(),
        v.description(
          "The amount, in GiB, of available space in this storage volume's reserved snapshot space.",
        ),
      ),
      reservedSpaceUsedPercent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The percent of snapshot space on this storage volume actually being used by the snapshot copies. This value might be higher than 100% if the snapshot copies have overflowed into the data portion of the storage volume.',
        ),
      ),
    }),
  ),
  v.description('Details about snapshot space reservation and usage on the storage volume.'),
)

export type SnapshotReservationDetail = v.InferOutput<typeof SnapshotReservationDetailSchema>

export const VolumeSchema = v.pipe(
  v.partial(
    v.object({
      attached: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Is the Volume attached at at least one instance. This field is a lightweight counterpart of `instances` field. It is filled in List responses as well.',
        ),
        v.metadata({ readOnly: true }),
      ),
      autoGrownSizeGib: v.pipe(
        v.string(),
        v.description(
          'The size, in GiB, that this storage volume has expanded as a result of an auto grow policy. In the absence of auto-grow, the value is 0.',
        ),
      ),
      bootVolume: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Whether this volume is a boot volume. A boot volume is one which contains a boot LUN.',
        ),
        v.metadata({ readOnly: true }),
      ),
      currentSizeGib: v.pipe(
        v.string(),
        v.description(
          'The current size of this storage volume, in GiB, including space reserved for snapshots. This size might be different than the requested size if the storage volume has been configured with auto grow or auto shrink.',
        ),
      ),
      emergencySizeGib: v.pipe(
        v.string(),
        v.description(
          'Additional emergency size that was requested for this Volume, in GiB. current_size_gib includes this value.',
        ),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Time after which volume will be fully deleted. It is filled only for volumes in COOLOFF state.',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('An identifier for the `Volume`, generated by the backend.'),
      ),
      instances: v.pipe(
        v.array(v.string()),
        v.description(
          'Output only. Instances this Volume is attached to. This field is set only in Get requests.',
        ),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(v.record(v.string(), v.string()), v.description('Labels as key value pairs.')),
      maxSizeGib: v.pipe(
        v.string(),
        v.description('Maximum size volume can be expanded to in case of evergency, in GiB.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of this `Volume`. Resource names are schemeless URIs that follow the conventions in https://cloud.google.com/apis/design/resource_names. Format: `projects/{project}/locations/{location}/volumes/{volume}`',
        ),
        v.metadata({ readOnly: true }),
      ),
      notes: v.pipe(
        v.string(),
        v.description(
          'Input only. User-specified notes for new Volume. Used to provision Volumes that require manual intervention.',
        ),
      ),
      originallyRequestedSizeGib: v.pipe(
        v.string(),
        v.description('Originally requested size, in GiB.'),
      ),
      performanceTier: v.pipe(
        v.picklist([
          'VOLUME_PERFORMANCE_TIER_UNSPECIFIED',
          'VOLUME_PERFORMANCE_TIER_SHARED',
          'VOLUME_PERFORMANCE_TIER_ASSIGNED',
          'VOLUME_PERFORMANCE_TIER_HT',
        ]),
        v.description('Immutable. Performance tier of the Volume. Default is SHARED.'),
      ),
      pod: v.pipe(v.string(), v.description('Immutable. Pod name.')),
      protocol: v.pipe(
        v.picklist(['PROTOCOL_UNSPECIFIED', 'FIBRE_CHANNEL', 'NFS']),
        v.description('Output only. Storage protocol for the Volume.'),
        v.metadata({ readOnly: true }),
      ),
      remainingSpaceGib: v.pipe(
        v.string(),
        v.description(
          'The space remaining in the storage volume for new LUNs, in GiB, excluding space reserved for snapshots.',
        ),
      ),
      requestedSizeGib: v.pipe(
        v.string(),
        v.description('The requested size of this storage volume, in GiB.'),
      ),
      snapshotAutoDeleteBehavior: v.pipe(
        v.picklist([
          'SNAPSHOT_AUTO_DELETE_BEHAVIOR_UNSPECIFIED',
          'DISABLED',
          'OLDEST_FIRST',
          'NEWEST_FIRST',
        ]),
        v.description('The behavior to use when snapshot reserved space is full.'),
      ),
      snapshotEnabled: v.pipe(v.boolean(), v.description('Whether snapshots are enabled.')),
      snapshotReservationDetail: v.pipe(
        SnapshotReservationDetailSchema,
        v.description('Details about snapshot space reservation and usage on the storage volume.'),
      ),
      snapshotSchedulePolicy: v.pipe(
        v.string(),
        v.description('The name of the snapshot schedule policy in use for this volume, if any.'),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'READY', 'DELETING', 'UPDATING', 'COOL_OFF']),
        v.description('The state of this storage volume.'),
      ),
      storageAggregatePool: v.pipe(
        v.string(),
        v.description(
          'Input only. Name of the storage aggregate pool to allocate the volume in. Can be used only for VOLUME_PERFORMANCE_TIER_ASSIGNED volumes.',
        ),
      ),
      storageType: v.pipe(
        v.picklist(['STORAGE_TYPE_UNSPECIFIED', 'SSD', 'HDD']),
        v.description('The storage type for this volume.'),
      ),
      workloadProfile: v.pipe(
        v.picklist(['WORKLOAD_PROFILE_UNSPECIFIED', 'GENERIC', 'HANA']),
        v.description('The workload profile for the volume.'),
      ),
    }),
  ),
  v.description('A storage volume.'),
)

export type Volume = v.InferOutput<typeof VolumeSchema>

export const InstanceSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Create a time stamp.'),
        v.metadata({ readOnly: true }),
      ),
      firmwareVersion: v.pipe(
        v.string(),
        v.description('Output only. The firmware version for the instance.'),
        v.metadata({ readOnly: true }),
      ),
      hyperthreadingEnabled: v.pipe(
        v.boolean(),
        v.description(
          'True if you enable hyperthreading for the server, otherwise false. The default value is false.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('Output only. An identifier for the `Instance`, generated by the backend.'),
        v.metadata({ readOnly: true }),
      ),
      interactiveSerialConsoleEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Output only. True if the interactive serial console feature is enabled for the instance, false otherwise. The default value is false.',
        ),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(v.record(v.string(), v.string()), v.description('Labels as key value pairs.')),
      logicalInterfaces: v.pipe(
        v.array(GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema),
        v.description(
          'List of logical interfaces for the instance. The number of logical interfaces will be the same as number of hardware bond/nic on the chosen network template. For the non-multivlan configurations (for eg, existing servers) that use existing default network template (bondaa-bondaa), both the Instance.networks field and the Instance.logical_interfaces fields will be filled to ensure backward compatibility. For the others, only Instance.logical_interfaces will be filled.',
        ),
      ),
      loginInfo: v.pipe(
        v.string(),
        v.description('Output only. Text field about info for logging in.'),
        v.metadata({ readOnly: true }),
      ),
      luns: v.pipe(
        v.array(LunSchema),
        v.description('Immutable. List of LUNs associated with this server.'),
      ),
      machineType: v.pipe(
        v.string(),
        v.description(
          'Immutable. The server type. [Available server types](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. The resource name of this `Instance`. Resource names are schemeless URIs that follow the conventions in https://cloud.google.com/apis/design/resource_names. Format: `projects/{project}/locations/{location}/instances/{instance}`',
        ),
      ),
      networkTemplate: v.pipe(
        v.string(),
        v.description(
          'Instance network template name. For eg, bondaa-bondaa, bondab-nic, etc. Generally, the template name follows the syntax of "bond" or "nic".',
        ),
      ),
      networks: v.pipe(
        v.array(NetworkSchema),
        v.description('Output only. List of networks associated with this server.'),
        v.metadata({ readOnly: true }),
      ),
      osImage: v.pipe(v.string(), v.description('The OS image currently installed on the server.')),
      pod: v.pipe(
        v.string(),
        v.description(
          'Immutable. Pod name. Pod is an independent part of infrastructure. Instance can be connected to the assets (networks, volumes) allocated in the same pod only.',
        ),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'PROVISIONING',
          'RUNNING',
          'DELETED',
          'UPDATING',
          'STARTING',
          'STOPPING',
          'SHUTDOWN',
        ]),
        v.description('Output only. The state of the server.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Update a time stamp.'),
        v.metadata({ readOnly: true }),
      ),
      volumes: v.pipe(
        v.array(VolumeSchema),
        v.description(
          "Input only. List of Volumes to attach to this Instance on creation. This field won't be populated in Get/List responses.",
        ),
      ),
      workloadProfile: v.pipe(
        v.picklist([
          'WORKLOAD_PROFILE_UNSPECIFIED',
          'WORKLOAD_PROFILE_GENERIC',
          'WORKLOAD_PROFILE_HANA',
        ]),
        v.description('The workload profile for the instance.'),
      ),
    }),
  ),
  v.description('A server.'),
)

export type Instance = v.InferOutput<typeof InstanceSchema>

export const NetworkAddressSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(v.string(), v.description('IPv4 address to be assigned to the server.')),
      existingNetworkId: v.pipe(v.string(), v.description('Name of the existing network to use.')),
      networkId: v.pipe(
        v.string(),
        v.description('Id of the network to use, within the same ProvisioningConfig request.'),
      ),
    }),
  ),
  v.description('A network.'),
)

export type NetworkAddress = v.InferOutput<typeof NetworkAddressSchema>

export const InstanceConfigSchema = v.pipe(
  v.partial(
    v.object({
      accountNetworksEnabled: v.pipe(
        v.boolean(),
        v.description(
          'If true networks can be from different projects of the same vendor account.',
        ),
      ),
      clientNetwork: v.pipe(
        NetworkAddressSchema,
        v.description(
          'Client network address. Filled if InstanceConfig.multivlan_config is false.',
        ),
      ),
      hyperthreading: v.pipe(
        v.boolean(),
        v.description('Whether the instance should be provisioned with Hyperthreading enabled.'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'A transient unique identifier to idenfity an instance within an ProvisioningConfig request.',
        ),
      ),
      instanceType: v.pipe(
        v.string(),
        v.description(
          'Instance type. [Available types](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
        ),
      ),
      logicalInterfaces: v.pipe(
        v.array(GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema),
        v.description(
          'List of logical interfaces for the instance. The number of logical interfaces will be the same as number of hardware bond/nic on the chosen network template. Filled if InstanceConfig.multivlan_config is true.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The name of the instance config.'),
        v.metadata({ readOnly: true }),
      ),
      networkConfig: v.pipe(
        v.picklist(['NETWORKCONFIG_UNSPECIFIED', 'SINGLE_VLAN', 'MULTI_VLAN']),
        v.description('The type of network configuration on the instance.'),
      ),
      networkTemplate: v.pipe(
        v.string(),
        v.description(
          'Server network template name. Filled if InstanceConfig.multivlan_config is true.',
        ),
      ),
      osImage: v.pipe(
        v.string(),
        v.description(
          'OS image to initialize the instance. [Available images](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
        ),
      ),
      privateNetwork: v.pipe(
        NetworkAddressSchema,
        v.description(
          'Private network address, if any. Filled if InstanceConfig.multivlan_config is false.',
        ),
      ),
      userNote: v.pipe(
        v.string(),
        v.description(
          'User note field, it can be used by customers to add additional information for the BMS Ops team .',
        ),
      ),
    }),
  ),
  v.description('Configuration parameters for a new instance.'),
)

export type InstanceConfig = v.InferOutput<typeof InstanceConfigSchema>

export const InstanceQuotaSchema = v.pipe(
  v.partial(
    v.object({
      availableMachineCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of machines than can be created for the given location and instance_type.',
        ),
      ),
      gcpService: v.pipe(v.string(), v.description('The gcp service of the provisioning quota.')),
      instanceType: v.pipe(
        v.string(),
        v.description('Instance type. Deprecated: use gcp_service.'),
      ),
      location: v.pipe(v.string(), v.description('Location where the quota applies.')),
      name: v.pipe(
        v.string(),
        v.description('Output only. The name of the instance quota.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A resource budget.'),
)

export type InstanceQuota = v.InferOutput<typeof InstanceQuotaSchema>

export const IntakeVlanAttachmentSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('Identifier of the VLAN attachment.')),
      pairingKey: v.pipe(v.string(), v.description('Attachment pairing key.')),
    }),
  ),
  v.description('A GCP vlan attachment.'),
)

export type IntakeVlanAttachment = v.InferOutput<typeof IntakeVlanAttachmentSchema>

export const ListInstancesResponseSchema = v.pipe(
  v.partial(
    v.object({
      instances: v.pipe(v.array(InstanceSchema), v.description('The list of servers.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token identifying a page of results from the server.'),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response message for the list of servers.'),
)

export type ListInstancesResponse = v.InferOutput<typeof ListInstancesResponseSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
        ),
      ),
      locationId: v.pipe(
        v.string(),
        v.description('The canonical id for this location. For example: `"us-east1"`.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata. For example the available capacity at the given location.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
        ),
      ),
    }),
  ),
  v.description('A resource that represents Google Cloud Platform location.'),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ListLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(
        v.array(LocationSchema),
        v.description('A list of locations that matches the specified filter in the request.'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
    }),
  ),
  v.description('The response message for Locations.ListLocations.'),
)

export type ListLocationsResponse = v.InferOutput<typeof ListLocationsResponseSchema>

export const ListLunsResponseSchema = v.pipe(
  v.partial(
    v.object({
      luns: v.pipe(v.array(LunSchema), v.description('The list of luns.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token identifying a page of results from the server.'),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response message containing the list of storage volume luns.'),
)

export type ListLunsResponse = v.InferOutput<typeof ListLunsResponseSchema>

export const NetworkUsageSchema = v.pipe(
  v.partial(
    v.object({
      network: v.pipe(NetworkSchema, v.description('Network.')),
      usedIps: v.pipe(v.array(v.string()), v.description('All used IP addresses in this network.')),
    }),
  ),
  v.description('Network with all used IP addresses.'),
)

export type NetworkUsage = v.InferOutput<typeof NetworkUsageSchema>

export const ListNetworkUsageResponseSchema = v.pipe(
  v.partial(
    v.object({
      networks: v.pipe(v.array(NetworkUsageSchema), v.description('Networks with IPs.')),
    }),
  ),
  v.description('Response with Networks with IPs'),
)

export type ListNetworkUsageResponse = v.InferOutput<typeof ListNetworkUsageResponseSchema>

export const ListNetworksResponseSchema = v.pipe(
  v.partial(
    v.object({
      networks: v.pipe(v.array(NetworkSchema), v.description('The list of networks.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token identifying a page of results from the server.'),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response message containing the list of networks.'),
)

export type ListNetworksResponse = v.InferOutput<typeof ListNetworksResponseSchema>

export const NfsShareSchema = v.pipe(
  v.partial(
    v.object({
      allowedClients: v.pipe(
        v.array(AllowedClientSchema),
        v.description('List of allowed access points.'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Output only. An identifier for the NFS share, generated by the backend. This is the same value as nfs_share_id and will replace it in the future.',
        ),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(v.record(v.string(), v.string()), v.description('Labels as key value pairs.')),
      name: v.pipe(v.string(), v.description('Immutable. The name of the NFS share.')),
      nfsShareId: v.pipe(
        v.string(),
        v.description(
          'Output only. An identifier for the NFS share, generated by the backend. This field will be deprecated in the future, use `id` instead.',
        ),
        v.metadata({ readOnly: true }),
      ),
      requestedSizeGib: v.pipe(v.string(), v.description('The requested size, in GiB.')),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'PROVISIONED', 'CREATING', 'UPDATING', 'DELETING']),
        v.description('Output only. The state of the NFS share.'),
        v.metadata({ readOnly: true }),
      ),
      storageType: v.pipe(
        v.picklist(['STORAGE_TYPE_UNSPECIFIED', 'SSD', 'HDD']),
        v.description('Immutable. The storage type of the underlying volume.'),
      ),
      volume: v.pipe(
        v.string(),
        v.description(
          'Output only. The underlying volume of the share. Created automatically during provisioning.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('An NFS share.'),
)

export type NfsShare = v.InferOutput<typeof NfsShareSchema>

export const ListNfsSharesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token identifying a page of results from the server.'),
      ),
      nfsShares: v.pipe(v.array(NfsShareSchema), v.description('The list of NFS shares.')),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response message containing the list of NFS shares.'),
)

export type ListNfsSharesResponse = v.InferOutput<typeof ListNfsSharesResponseSchema>

export const ProvisioningQuotaSchema = v.pipe(
  v.partial(
    v.object({
      assetType: v.pipe(
        v.picklist([
          'ASSET_TYPE_UNSPECIFIED',
          'ASSET_TYPE_SERVER',
          'ASSET_TYPE_STORAGE',
          'ASSET_TYPE_NETWORK',
        ]),
        v.description('The asset type of this provisioning quota.'),
      ),
      availableCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The available count of the provisioning quota.'),
      ),
      gcpService: v.pipe(v.string(), v.description('The gcp service of the provisioning quota.')),
      instanceQuota: v.pipe(InstanceQuotaSchema, v.description('Instance quota.')),
      location: v.pipe(
        v.string(),
        v.description('The specific location of the provisioining quota.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The name of the provisioning quota.'),
        v.metadata({ readOnly: true }),
      ),
      networkBandwidth: v.pipe(v.string(), v.description('Network bandwidth, Gbps')),
      serverCount: v.pipe(v.string(), v.description('Server count.')),
      storageGib: v.pipe(v.string(), v.description('Storage size (GB).')),
    }),
  ),
  v.description('A provisioning quota for a given project.'),
)

export type ProvisioningQuota = v.InferOutput<typeof ProvisioningQuotaSchema>

export const ListProvisioningQuotasResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      provisioningQuotas: v.pipe(
        v.array(ProvisioningQuotaSchema),
        v.description('The provisioning quotas registered in this project.'),
      ),
    }),
  ),
  v.description('Response message for the list of provisioning quotas.'),
)

export type ListProvisioningQuotasResponse = v.InferOutput<
  typeof ListProvisioningQuotasResponseSchema
>

export const SSHKeySchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The name of this SSH key. Currently, the only valid value for the location is "global".',
        ),
        v.metadata({ readOnly: true }),
      ),
      publicKey: v.pipe(
        v.string(),
        v.description('The public SSH key. This must be in OpenSSH .authorized_keys format.'),
      ),
    }),
  ),
  v.description('An SSH key, used for authorizing with the interactive serial console feature.'),
)

export type SSHKey = v.InferOutput<typeof SSHKeySchema>

export const ListSSHKeysResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      sshKeys: v.pipe(
        v.array(SSHKeySchema),
        v.description('The SSH keys registered in the project.'),
      ),
    }),
  ),
  v.description('Message for response of ListSSHKeys.'),
)

export type ListSSHKeysResponse = v.InferOutput<typeof ListSSHKeysResponseSchema>

export const VolumeSnapshotSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The creation time of the snapshot.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description('The description of the snapshot.')),
      id: v.pipe(
        v.string(),
        v.description('Output only. An identifier for the snapshot, generated by the backend.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.description('The name of the snapshot.')),
      storageVolume: v.pipe(
        v.string(),
        v.description('Output only. The name of the volume which this snapshot belongs to.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['SNAPSHOT_TYPE_UNSPECIFIED', 'AD_HOC', 'SCHEDULED']),
        v.description(
          'Output only. The type of the snapshot which indicates whether it was scheduled or manual/ad-hoc.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A snapshot of a volume. Only boot volumes can have snapshots.'),
)

export type VolumeSnapshot = v.InferOutput<typeof VolumeSnapshotSchema>

export const ListVolumeSnapshotsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token identifying a page of results from the server.'),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
      volumeSnapshots: v.pipe(
        v.array(VolumeSnapshotSchema),
        v.description('The list of snapshots.'),
      ),
    }),
  ),
  v.description('Response message containing the list of volume snapshots.'),
)

export type ListVolumeSnapshotsResponse = v.InferOutput<typeof ListVolumeSnapshotsResponseSchema>

export const ListVolumesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token identifying a page of results from the server.'),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
      volumes: v.pipe(v.array(VolumeSchema), v.description('The list of storage volumes.')),
    }),
  ),
  v.description('Response message containing the list of storage volumes.'),
)

export type ListVolumesResponse = v.InferOutput<typeof ListVolumesResponseSchema>

export const LunRangeSchema = v.pipe(
  v.partial(
    v.object({
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of LUNs to create.'),
      ),
      sizeGb: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The requested size of each LUN, in GB.'),
      ),
    }),
  ),
  v.description('A LUN(Logical Unit Number) range.'),
)

export type LunRange = v.InferOutput<typeof LunRangeSchema>

export const NetworkConfigSchema = v.pipe(
  v.partial(
    v.object({
      bandwidth: v.pipe(
        v.picklist(['BANDWIDTH_UNSPECIFIED', 'BW_1_GBPS', 'BW_2_GBPS', 'BW_5_GBPS', 'BW_10_GBPS']),
        v.description('Interconnect bandwidth. Set only when type is CLIENT.'),
      ),
      cidr: v.pipe(v.string(), v.description('CIDR range of the network.')),
      gcpService: v.pipe(
        v.string(),
        v.description(
          'The GCP service of the network. Available gcp_service are in https://cloud.google.com/bare-metal/docs/bms-planning.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'A transient unique identifier to identify a volume within an ProvisioningConfig request.',
        ),
      ),
      jumboFramesEnabled: v.pipe(
        v.boolean(),
        v.description('The JumboFramesEnabled option for customer to set.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The name of the network config.'),
        v.metadata({ readOnly: true }),
      ),
      serviceCidr: v.pipe(
        v.picklist(['SERVICE_CIDR_UNSPECIFIED', 'DISABLED', 'HIGH_26', 'HIGH_27', 'HIGH_28']),
        v.description('Service CIDR, if any.'),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'CLIENT', 'PRIVATE']),
        v.description('The type of this network, either Client or Private.'),
      ),
      userNote: v.pipe(
        v.string(),
        v.description(
          'User note field, it can be used by customers to add additional information for the BMS Ops team .',
        ),
      ),
      vlanAttachments: v.pipe(
        v.array(IntakeVlanAttachmentSchema),
        v.description(
          'List of VLAN attachments. As of now there are always 2 attachments, but it is going to change in the future (multi vlan).',
        ),
      ),
      vlanSameProject: v.pipe(
        v.boolean(),
        v.description('Whether the VLAN attachment pair is located in the same project.'),
      ),
    }),
  ),
  v.description('Configuration parameters for a new network.'),
)

export type NetworkConfig = v.InferOutput<typeof NetworkConfigSchema>

export const NfsExportSchema = v.pipe(
  v.partial(
    v.object({
      allowDev: v.pipe(
        v.boolean(),
        v.description('Allow dev flag in NfsShare AllowedClientsRequest.'),
      ),
      allowSuid: v.pipe(v.boolean(), v.description('Allow the setuid flag.')),
      cidr: v.pipe(v.string(), v.description('A CIDR range.')),
      machineId: v.pipe(
        v.string(),
        v.description(
          'Either a single machine, identified by an ID, or a comma-separated list of machine IDs.',
        ),
      ),
      networkId: v.pipe(v.string(), v.description('Network to use to publish the export.')),
      noRootSquash: v.pipe(
        v.boolean(),
        v.description(
          'Disable root squashing, which is a feature of NFS. Root squash is a special mapping of the remote superuser (root) identity when using identity authentication.',
        ),
      ),
      permissions: v.pipe(
        v.picklist(['PERMISSIONS_UNSPECIFIED', 'READ_ONLY', 'READ_WRITE']),
        v.description('Export permissions.'),
      ),
    }),
  ),
  v.description('A NFS export entry.'),
)

export type NfsExport = v.InferOutput<typeof NfsExportSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const VolumeConfigSchema = v.pipe(
  v.partial(
    v.object({
      gcpService: v.pipe(
        v.string(),
        v.description(
          'The GCP service of the storage volume. Available gcp_service are in https://cloud.google.com/bare-metal/docs/bms-planning.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'A transient unique identifier to identify a volume within an ProvisioningConfig request.',
        ),
      ),
      lunRanges: v.pipe(
        v.array(LunRangeSchema),
        v.description('LUN ranges to be configured. Set only when protocol is PROTOCOL_FC.'),
      ),
      machineIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Machine ids connected to this volume. Set only when protocol is PROTOCOL_FC.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The name of the volume config.'),
        v.metadata({ readOnly: true }),
      ),
      nfsExports: v.pipe(
        v.array(NfsExportSchema),
        v.description('NFS exports. Set only when protocol is PROTOCOL_NFS.'),
      ),
      performanceTier: v.pipe(
        v.picklist([
          'VOLUME_PERFORMANCE_TIER_UNSPECIFIED',
          'VOLUME_PERFORMANCE_TIER_SHARED',
          'VOLUME_PERFORMANCE_TIER_ASSIGNED',
          'VOLUME_PERFORMANCE_TIER_HT',
        ]),
        v.description('Performance tier of the Volume. Default is SHARED.'),
      ),
      protocol: v.pipe(
        v.picklist(['PROTOCOL_UNSPECIFIED', 'PROTOCOL_FC', 'PROTOCOL_NFS']),
        v.description('Volume protocol.'),
      ),
      sizeGb: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The requested size of this volume, in GB.'),
      ),
      snapshotsEnabled: v.pipe(v.boolean(), v.description('Whether snapshots should be enabled.')),
      storageAggregatePool: v.pipe(
        v.string(),
        v.description(
          'Input only. Name of the storage aggregate pool to allocate the volume in. Can be used only for VOLUME_PERFORMANCE_TIER_ASSIGNED volumes.',
        ),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'FLASH', 'DISK']),
        v.description('The type of this Volume.'),
      ),
      userNote: v.pipe(
        v.string(),
        v.description(
          'User note field, it can be used by customers to add additional information for the BMS Ops team .',
        ),
      ),
    }),
  ),
  v.description('Configuration parameters for a new volume.'),
)

export type VolumeConfig = v.InferOutput<typeof VolumeConfigSchema>

export const ProvisioningConfigSchema = v.pipe(
  v.partial(
    v.object({
      cloudConsoleUri: v.pipe(
        v.string(),
        v.description('Output only. URI to Cloud Console UI view of this provisioning config.'),
        v.metadata({ readOnly: true }),
      ),
      customId: v.pipe(
        v.string(),
        v.description('Optional. The user-defined identifier of the provisioning config.'),
      ),
      email: v.pipe(
        v.string(),
        v.description(
          'Email provided to send a confirmation with provisioning config to. Deprecated in favour of email field in request messages.',
        ),
      ),
      handoverServiceAccount: v.pipe(
        v.string(),
        v.description(
          'A service account to enable customers to access instance credentials upon handover.',
        ),
      ),
      instances: v.pipe(v.array(InstanceConfigSchema), v.description('Instances to be created.')),
      location: v.pipe(
        v.string(),
        v.description(
          'Optional. Location name of this ProvisioningConfig. It is optional only for Intake UI transition period.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The system-generated name of the provisioning config. This follows the UUID format.',
        ),
        v.metadata({ readOnly: true }),
      ),
      networks: v.pipe(v.array(NetworkConfigSchema), v.description('Networks to be created.')),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'DRAFT',
          'SUBMITTED',
          'PROVISIONING',
          'PROVISIONED',
          'VALIDATED',
          'CANCELLED',
          'FAILED',
        ]),
        v.description('Output only. State of ProvisioningConfig.'),
        v.metadata({ readOnly: true }),
      ),
      statusMessage: v.pipe(
        v.string(),
        v.description('Optional status messages associated with the FAILED state.'),
      ),
      ticketId: v.pipe(
        v.string(),
        v.description('A generated ticket id to track provisioning request.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Last update timestamp.'),
        v.metadata({ readOnly: true }),
      ),
      volumes: v.pipe(v.array(VolumeConfigSchema), v.description('Volumes to be created.')),
      vpcScEnabled: v.pipe(
        v.boolean(),
        v.description('If true, VPC SC is enabled for the cluster.'),
      ),
    }),
  ),
  v.description('A provisioning configuration.'),
)

export type ProvisioningConfig = v.InferOutput<typeof ProvisioningConfigSchema>

export const RenameInstanceRequestSchema = v.pipe(
  v.partial(
    v.object({
      newInstanceId: v.pipe(v.string(), v.description('Required. The new `id` of the instance.')),
    }),
  ),
  v.description('Message requesting rename of a server.'),
)

export type RenameInstanceRequest = v.InferOutput<typeof RenameInstanceRequestSchema>

export const RenameNetworkRequestSchema = v.pipe(
  v.partial(
    v.object({
      newNetworkId: v.pipe(v.string(), v.description('Required. The new `id` of the network.')),
    }),
  ),
  v.description('Message requesting rename of a server.'),
)

export type RenameNetworkRequest = v.InferOutput<typeof RenameNetworkRequestSchema>

export const RenameNfsShareRequestSchema = v.pipe(
  v.partial(
    v.object({
      newNfsshareId: v.pipe(v.string(), v.description('Required. The new `id` of the nfsshare.')),
    }),
  ),
  v.description('Message requesting rename of a server.'),
)

export type RenameNfsShareRequest = v.InferOutput<typeof RenameNfsShareRequestSchema>

export const RenameVolumeRequestSchema = v.pipe(
  v.partial(
    v.object({
      newVolumeId: v.pipe(v.string(), v.description('Required. The new `id` of the volume.')),
    }),
  ),
  v.description('Message requesting rename of a server.'),
)

export type RenameVolumeRequest = v.InferOutput<typeof RenameVolumeRequestSchema>

export const ResetInstanceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Message requesting to reset a server.'),
)

export type ResetInstanceRequest = v.InferOutput<typeof ResetInstanceRequestSchema>

export const ResizeVolumeRequestSchema = v.pipe(
  v.partial(v.object({ sizeGib: v.pipe(v.string(), v.description('New Volume size, in GiB.')) })),
  v.description('Request for emergency resize Volume.'),
)

export type ResizeVolumeRequest = v.InferOutput<typeof ResizeVolumeRequestSchema>

export const RestoreVolumeSnapshotRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Message for restoring a volume snapshot.'),
)

export type RestoreVolumeSnapshotRequest = v.InferOutput<typeof RestoreVolumeSnapshotRequestSchema>

export const StartInstanceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Message requesting to start a server.'),
)

export type StartInstanceRequest = v.InferOutput<typeof StartInstanceRequestSchema>

export const StopInstanceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Message requesting to stop a server.'),
)

export type StopInstanceRequest = v.InferOutput<typeof StopInstanceRequestSchema>

export const SubmitProvisioningConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description(
          'Optional. Email provided to send a confirmation with provisioning config to.',
        ),
      ),
      provisioningConfig: v.pipe(
        ProvisioningConfigSchema,
        v.description('Required. The ProvisioningConfig to create.'),
      ),
    }),
  ),
  v.description('Request for SubmitProvisioningConfig.'),
)

export type SubmitProvisioningConfigRequest = v.InferOutput<
  typeof SubmitProvisioningConfigRequestSchema
>

export const SubmitProvisioningConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      provisioningConfig: v.pipe(
        ProvisioningConfigSchema,
        v.description('The submitted provisioning config.'),
      ),
    }),
  ),
  v.description('Response for SubmitProvisioningConfig.'),
)

export type SubmitProvisioningConfigResponse = v.InferOutput<
  typeof SubmitProvisioningConfigResponseSchema
>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DetachLunRequestSchema,
  response: OperationSchema,
})

export const getV2LocationInstanceProvisioningSettingsFetchHandler = defineHandler({
  param: v.object({ location: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: FetchInstanceProvisioningSettingsResponseSchema,
})

export const getV2LocationNetworksListNetworkUsageHandler = defineHandler({
  param: v.object({ location: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ListNetworkUsageResponseSchema,
})

export const getV2NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: VolumeSnapshotSchema,
})

export const deleteV2NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const patchV2NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: VolumeSchema,
  response: OperationSchema,
})

export const getV2NameLocationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListLocationsResponseSchema,
})

export const postV2NameDisableInteractiveSerialConsoleHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DisableInteractiveSerialConsoleRequestSchema,
  response: OperationSchema,
})

export const postV2NameEnableInteractiveSerialConsoleHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: EnableInteractiveSerialConsoleRequestSchema,
  response: OperationSchema,
})

export const postV2NameEvictHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: EvictLunRequestSchema,
  response: OperationSchema,
})

export const postV2NameRenameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RenameVolumeRequestSchema,
  response: VolumeSchema,
})

export const postV2NameResetHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ResetInstanceRequestSchema,
  response: OperationSchema,
})

export const postV2NameStartHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: StartInstanceRequestSchema,
  response: OperationSchema,
})

export const postV2NameStopHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: StopInstanceRequestSchema,
  response: OperationSchema,
})

export const getV2ParentInstancesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListInstancesResponseSchema,
})

export const postV2ParentInstancesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: InstanceSchema,
  response: OperationSchema,
})

export const getV2ParentLunsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListLunsResponseSchema,
})

export const getV2ParentNetworksHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListNetworksResponseSchema,
})

export const getV2ParentNfsSharesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListNfsSharesResponseSchema,
})

export const postV2ParentNfsSharesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: NfsShareSchema,
  response: OperationSchema,
})

export const postV2ParentProvisioningConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      email: v.string(),
    }),
  ),
  json: ProvisioningConfigSchema,
  response: ProvisioningConfigSchema,
})

export const postV2ParentProvisioningConfigsSubmitHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SubmitProvisioningConfigRequestSchema,
  response: SubmitProvisioningConfigResponseSchema,
})

export const getV2ParentProvisioningQuotasHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListProvisioningQuotasResponseSchema,
})

export const getV2ParentSnapshotsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListVolumeSnapshotsResponseSchema,
})

export const postV2ParentSnapshotsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: VolumeSnapshotSchema,
  response: VolumeSnapshotSchema,
})

export const getV2ParentSshKeysHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListSSHKeysResponseSchema,
})

export const postV2ParentSshKeysHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      sshKeyId: v.string(),
    }),
  ),
  json: SSHKeySchema,
  response: SSHKeySchema,
})

export const getV2ParentVolumesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListVolumesResponseSchema,
})

export const postV2VolumeSnapshotRestoreVolumeSnapshotHandler = defineHandler({
  param: v.object({ volumeSnapshot: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RestoreVolumeSnapshotRequestSchema,
  response: OperationSchema,
})

export const postV2VolumeResizeHandler = defineHandler({
  param: v.object({ volume: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ResizeVolumeRequestSchema,
  response: OperationSchema,
})
