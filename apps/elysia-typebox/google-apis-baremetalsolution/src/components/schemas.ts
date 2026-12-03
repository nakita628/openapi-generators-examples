import { t } from 'elysia'

export const AllowedClientSchema = t.Object(
  {
    allowDev: t.Optional(
      t.Boolean({
        description: 'Allow dev flag. Which controls whether to allow creation of devices.',
      }),
    ),
    allowSuid: t.Optional(t.Boolean({ description: 'Allow the setuid flag.' })),
    allowedClientsCidr: t.Optional(
      t.String({ description: 'The subnet of IP addresses permitted to access the share.' }),
    ),
    mountPermissions: t.Optional(
      t.UnionEnum(['MOUNT_PERMISSIONS_UNSPECIFIED', 'READ', 'READ_WRITE'], {
        description: 'Mount permissions.',
        default: undefined,
      }),
    ),
    network: t.Optional(t.String({ description: 'The network the access point sits on.' })),
    nfsPath: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The path to access NFS, in format shareIP:/InstanceID InstanceID is the generated ID instead of customer provided name. example like "10.0.0.0:/g123456789-nfs001"',
        readOnly: true,
      }),
    ),
    noRootSquash: t.Optional(
      t.Boolean({
        description:
          'Disable root squashing, which is a feature of NFS. Root squash is a special mapping of the remote superuser (root) identity when using identity authentication.',
      }),
    ),
    shareIp: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The IP address of the share on this network. Assigned automatically during provisioning based on the network's services_cidr.",
        readOnly: true,
      }),
    ),
  },
  { description: "Represents an 'access point' for the share." },
)

export const DetachLunRequestSchema = t.Object(
  {
    lun: t.Optional(t.String({ description: 'Required. Name of the Lun to detach.' })),
    skipReboot: t.Optional(
      t.Boolean({ description: 'If true, performs lun unmapping without instance reboot.' }),
    ),
  },
  { description: 'Message for detach specific LUN from an Instance.' },
)

export const DisableInteractiveSerialConsoleRequestSchema = t.Object(
  {},
  { description: 'Message for disabling the interactive serial console on an instance.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const EnableInteractiveSerialConsoleRequestSchema = t.Object(
  {},
  { description: 'Message for enabling the interactive serial console on an instance.' },
)

export const EvictLunRequestSchema = t.Object(
  {},
  { description: 'Request for skip lun cooloff and delete it.' },
)

export const EvictVolumeRequestSchema = t.Object(
  {},
  { description: 'Request for skip volume cooloff and delete it.' },
)

export const GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterfaceSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Interface name. This is not a globally unique identifier. Name is unique only inside the ServerNetworkTemplate. This is of syntax or and forms part of the network template name.',
      }),
    ),
    required: t.Optional(
      t.Boolean({ description: 'If true, interface must have network connected.' }),
    ),
    type: t.Optional(
      t.UnionEnum(['INTERFACE_TYPE_UNSPECIFIED', 'BOND', 'NIC'], {
        description: 'Interface type.',
        default: undefined,
      }),
    ),
  },
  { description: 'Logical interface.' },
)

export const ServerNetworkTemplateSchema = t.Object(
  {
    applicableInstanceTypes: t.Optional(
      t.Array(t.String(), { description: 'Instance types this template is applicable to.' }),
    ),
    logicalInterfaces: t.Optional(
      t.Array(GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterfaceSchema, {
        description: 'Logical interfaces.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Template\'s unique name. The full resource name follows the pattern: `projects/{project}/locations/{location}/serverNetworkTemplate/{server_network_template}` Generally, the {server_network_template} follows the syntax of "bond" or "nic".',
        readOnly: true,
      }),
    ),
  },
  { description: 'Network template.' },
)

export const OSImageSchema = t.Object(
  {
    applicableInstanceTypes: t.Optional(
      t.Array(t.String(), {
        description:
          'Instance types this image is applicable to. [Available types](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
      }),
    ),
    code: t.Optional(t.String({ description: 'OS Image code.' })),
    description: t.Optional(t.String({ description: 'OS Image description.' })),
    name: t.ReadonlyOptional(
      t.String({ description: "Output only. OS Image's unique name.", readOnly: true }),
    ),
    supportedNetworkTemplates: t.Optional(
      t.Array(ServerNetworkTemplateSchema, {
        description: 'Network templates that can be used with this OS Image.',
      }),
    ),
  },
  { description: 'Operation System image.' },
)

export const FetchInstanceProvisioningSettingsResponseSchema = t.Object(
  { images: t.Optional(t.Array(OSImageSchema, { description: 'The OS images available.' })) },
  { description: 'Response with all provisioning settings.' },
)

export const LogicalNetworkInterfaceSchema = t.Object(
  {
    defaultGateway: t.Optional(
      t.Boolean({
        description:
          'Whether this interface is the default gateway for the instance. Only one interface can be the default gateway for the instance.',
      }),
    ),
    id: t.Optional(
      t.String({ description: 'An identifier for the `Network`, generated by the backend.' }),
    ),
    ipAddress: t.Optional(t.String({ description: 'IP address in the network' })),
    network: t.Optional(t.String({ description: 'Name of the network' })),
    networkType: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'CLIENT', 'PRIVATE'], {
        description: 'Type of network.',
        default: undefined,
      }),
    ),
  },
  { description: 'Each logical network interface is effectively a network and IP pair.' },
)

export const GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema = t.Object(
  {
    interfaceIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The index of the logical interface mapping to the index of the hardware bond or nic on the chosen network template. This field is deprecated.',
      }),
    ),
    logicalNetworkInterfaces: t.Optional(
      t.Array(LogicalNetworkInterfaceSchema, {
        description: 'List of logical network interfaces within a logical interface.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Interface name. This is of syntax or and forms part of the network template name.',
      }),
    ),
  },
  {
    description:
      'Each logical interface represents a logical abstraction of the underlying physical interface (for eg. bond, nic) of the instance. Each logical interface can effectively map to multiple network-IP pairs and still be mapped to one underlying physical interface.',
  },
)

export const LunSchema = t.Object(
  {
    bootLun: t.Optional(t.Boolean({ description: 'Display if this LUN is a boot LUN.' })),
    expireTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time after which LUN will be fully deleted. It is filled only for LUNs in COOL_OFF state.',
        readOnly: true,
      }),
    ),
    id: t.Optional(
      t.String({ description: 'An identifier for the LUN, generated by the backend.' }),
    ),
    instances: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. Instances this Lun is attached to.',
        readOnly: true,
      }),
    ),
    multiprotocolType: t.Optional(
      t.UnionEnum(['MULTIPROTOCOL_TYPE_UNSPECIFIED', 'LINUX'], {
        description:
          'The LUN multiprotocol type ensures the characteristics of the LUN are optimized for each operating system.',
        default: undefined,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The name of the LUN.', readOnly: true }),
    ),
    shareable: t.Optional(
      t.Boolean({
        description: 'Display if this LUN can be shared between multiple physical servers.',
      }),
    ),
    sizeGb: t.Optional(t.String({ description: 'The size of this LUN, in gigabytes.' })),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'CREATING', 'UPDATING', 'READY', 'DELETING', 'COOL_OFF'], {
        description: 'The state of this storage volume.',
        default: undefined,
      }),
    ),
    storageType: t.Optional(
      t.UnionEnum(['STORAGE_TYPE_UNSPECIFIED', 'SSD', 'HDD'], {
        description: 'The storage type for this LUN.',
        default: undefined,
      }),
    ),
    storageVolume: t.Optional(
      t.String({ description: 'Display the storage volume for this LUN.' }),
    ),
    wwid: t.Optional(t.String({ description: 'The WWID for this LUN.' })),
  },
  { description: 'A storage volume logical unit number (LUN).' },
)

export const NetworkMountPointSchema = t.Object(
  {
    defaultGateway: t.Optional(t.Boolean({ description: 'Network should be a default gateway.' })),
    instance: t.Optional(t.String({ description: 'Instance to attach network to.' })),
    ipAddress: t.Optional(t.String({ description: 'Ip address of the server.' })),
    logicalInterface: t.Optional(t.String({ description: 'Logical interface to detach from.' })),
  },
  { description: 'Mount point for a network.' },
)

export const NetworkAddressReservationSchema = t.Object(
  {
    endAddress: t.Optional(
      t.String({
        description:
          'The last address of this reservation block, inclusive. I.e., for cases when reservations are only single addresses, end_address and start_address will be the same. Must be specified as a single IPv4 address, e.g. 10.1.2.2.',
      }),
    ),
    note: t.Optional(
      t.String({ description: 'A note about this reservation, intended for human consumption.' }),
    ),
    startAddress: t.Optional(
      t.String({
        description:
          'The first address of this reservation block. Must be specified as a single IPv4 address, e.g. 10.1.2.2.',
      }),
    ),
  },
  { description: 'A reservation of one or more addresses in a network.' },
)

export const QosPolicySchema = t.Object(
  {
    bandwidthGbps: t.Optional(
      t.Number({
        format: 'double',
        description: 'The bandwidth permitted by the QOS policy, in gbps.',
      }),
    ),
  },
  { description: 'QOS policy parameters.' },
)

export const VlanAttachmentSchema = t.Object(
  {
    id: t.Optional(
      t.String({ description: 'Immutable. The identifier of the attachment within vrf.' }),
    ),
    pairingKey: t.Optional(t.String({ description: 'Input only. Pairing key.' })),
    peerIp: t.Optional(t.String({ description: 'The peer IP of the attachment.' })),
    peerVlanId: t.Optional(t.String({ description: 'The peer vlan ID of the attachment.' })),
    qosPolicy: t.Optional(QosPolicySchema),
    routerIp: t.Optional(t.String({ description: 'The router IP of the attachment.' })),
  },
  { description: 'VLAN attachment details.' },
)

export const VRFSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of the VRF.' })),
    qosPolicy: t.Optional(QosPolicySchema),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PROVISIONING', 'PROVISIONED'], {
        description: 'The possible state of VRF.',
        default: undefined,
      }),
    ),
    vlanAttachments: t.Optional(
      t.Array(VlanAttachmentSchema, { description: 'The list of VLAN attachments for the VRF.' }),
    ),
  },
  { description: 'A network VRF.' },
)

export const NetworkSchema = t.Object(
  {
    cidr: t.Optional(t.String({ description: 'The cidr of the Network.' })),
    gatewayIp: t.ReadonlyOptional(
      t.String({ description: 'Output only. Gateway ip address.', readOnly: true }),
    ),
    id: t.Optional(
      t.String({ description: 'An identifier for the `Network`, generated by the backend.' }),
    ),
    ipAddress: t.Optional(t.String({ description: 'IP address configured.' })),
    jumboFramesEnabled: t.Optional(
      t.Boolean({ description: 'Whether network uses standard frames or jumbo ones.' }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Labels as key value pairs.' }),
    ),
    macAddress: t.Optional(t.Array(t.String(), { description: 'List of physical interfaces.' })),
    mountPoints: t.Optional(
      t.Array(NetworkMountPointSchema, {
        description: 'Input only. List of mount points to attach the network to.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of this `Network`. Resource names are schemeless URIs that follow the conventions in https://cloud.google.com/apis/design/resource_names. Format: `projects/{project}/locations/{location}/networks/{network}`',
        readOnly: true,
      }),
    ),
    pod: t.ReadonlyOptional(t.String({ description: 'Output only. Pod name.', readOnly: true })),
    reservations: t.Optional(
      t.Array(NetworkAddressReservationSchema, {
        description:
          'List of IP address reservations in this network. When updating this field, an error will be generated if a reservation conflicts with an IP address already allocated to a physical server.',
      }),
    ),
    servicesCidr: t.Optional(
      t.String({ description: 'IP range for reserved for services (e.g. NFS).' }),
    ),
    state: t.Optional(
      t.UnionEnum(
        ['STATE_UNSPECIFIED', 'PROVISIONING', 'PROVISIONED', 'DEPROVISIONING', 'UPDATING'],
        { description: 'The Network state.', default: undefined },
      ),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'CLIENT', 'PRIVATE'], {
        description: 'The type of this network.',
        default: undefined,
      }),
    ),
    vlanId: t.Optional(t.String({ description: 'The vlan id of the Network.' })),
    vrf: t.Optional(VRFSchema),
  },
  { description: 'A Network.' },
)

export const SnapshotReservationDetailSchema = t.Object(
  {
    reservedSpaceGib: t.Optional(
      t.String({
        description: 'The space on this storage volume reserved for snapshots, shown in GiB.',
      }),
    ),
    reservedSpacePercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Percent of the total Volume size reserved for snapshot copies. Enabling snapshots requires reserving 20% or more of the storage volume space for snapshots. Maximum reserved space for snapshots is 40%. Setting this field will effectively set snapshot_enabled to true.',
      }),
    ),
    reservedSpaceRemainingGib: t.Optional(
      t.String({
        description:
          "The amount, in GiB, of available space in this storage volume's reserved snapshot space.",
      }),
    ),
    reservedSpaceUsedPercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The percent of snapshot space on this storage volume actually being used by the snapshot copies. This value might be higher than 100% if the snapshot copies have overflowed into the data portion of the storage volume.',
      }),
    ),
  },
  { description: 'Details about snapshot space reservation and usage on the storage volume.' },
)

export const VolumeSchema = t.Object(
  {
    attached: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Is the Volume attached at at least one instance. This field is a lightweight counterpart of `instances` field. It is filled in List responses as well.',
        readOnly: true,
      }),
    ),
    autoGrownSizeGib: t.Optional(
      t.String({
        description:
          'The size, in GiB, that this storage volume has expanded as a result of an auto grow policy. In the absence of auto-grow, the value is 0.',
      }),
    ),
    bootVolume: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Whether this volume is a boot volume. A boot volume is one which contains a boot LUN.',
        readOnly: true,
      }),
    ),
    currentSizeGib: t.Optional(
      t.String({
        description:
          'The current size of this storage volume, in GiB, including space reserved for snapshots. This size might be different than the requested size if the storage volume has been configured with auto grow or auto shrink.',
      }),
    ),
    emergencySizeGib: t.Optional(
      t.String({
        description:
          'Additional emergency size that was requested for this Volume, in GiB. current_size_gib includes this value.',
      }),
    ),
    expireTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time after which volume will be fully deleted. It is filled only for volumes in COOLOFF state.',
        readOnly: true,
      }),
    ),
    id: t.Optional(
      t.String({ description: 'An identifier for the `Volume`, generated by the backend.' }),
    ),
    instances: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. Instances this Volume is attached to. This field is set only in Get requests.',
        readOnly: true,
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Labels as key value pairs.' }),
    ),
    maxSizeGib: t.Optional(
      t.String({
        description: 'Maximum size volume can be expanded to in case of evergency, in GiB.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of this `Volume`. Resource names are schemeless URIs that follow the conventions in https://cloud.google.com/apis/design/resource_names. Format: `projects/{project}/locations/{location}/volumes/{volume}`',
        readOnly: true,
      }),
    ),
    notes: t.Optional(
      t.String({
        description:
          'Input only. User-specified notes for new Volume. Used to provision Volumes that require manual intervention.',
      }),
    ),
    originallyRequestedSizeGib: t.Optional(
      t.String({ description: 'Originally requested size, in GiB.' }),
    ),
    performanceTier: t.Optional(
      t.UnionEnum(
        [
          'VOLUME_PERFORMANCE_TIER_UNSPECIFIED',
          'VOLUME_PERFORMANCE_TIER_SHARED',
          'VOLUME_PERFORMANCE_TIER_ASSIGNED',
          'VOLUME_PERFORMANCE_TIER_HT',
        ],
        {
          description: 'Immutable. Performance tier of the Volume. Default is SHARED.',
          default: undefined,
        },
      ),
    ),
    pod: t.Optional(t.String({ description: 'Immutable. Pod name.' })),
    protocol: t.ReadonlyOptional(
      t.UnionEnum(['PROTOCOL_UNSPECIFIED', 'FIBRE_CHANNEL', 'NFS'], {
        description: 'Output only. Storage protocol for the Volume.',
        readOnly: true,
        default: undefined,
      }),
    ),
    remainingSpaceGib: t.Optional(
      t.String({
        description:
          'The space remaining in the storage volume for new LUNs, in GiB, excluding space reserved for snapshots.',
      }),
    ),
    requestedSizeGib: t.Optional(
      t.String({ description: 'The requested size of this storage volume, in GiB.' }),
    ),
    snapshotAutoDeleteBehavior: t.Optional(
      t.UnionEnum(
        ['SNAPSHOT_AUTO_DELETE_BEHAVIOR_UNSPECIFIED', 'DISABLED', 'OLDEST_FIRST', 'NEWEST_FIRST'],
        {
          description: 'The behavior to use when snapshot reserved space is full.',
          default: undefined,
        },
      ),
    ),
    snapshotEnabled: t.Optional(t.Boolean({ description: 'Whether snapshots are enabled.' })),
    snapshotReservationDetail: t.Optional(SnapshotReservationDetailSchema),
    snapshotSchedulePolicy: t.Optional(
      t.String({
        description: 'The name of the snapshot schedule policy in use for this volume, if any.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'CREATING', 'READY', 'DELETING', 'UPDATING', 'COOL_OFF'], {
        description: 'The state of this storage volume.',
        default: undefined,
      }),
    ),
    storageAggregatePool: t.Optional(
      t.String({
        description:
          'Input only. Name of the storage aggregate pool to allocate the volume in. Can be used only for VOLUME_PERFORMANCE_TIER_ASSIGNED volumes.',
      }),
    ),
    storageType: t.Optional(
      t.UnionEnum(['STORAGE_TYPE_UNSPECIFIED', 'SSD', 'HDD'], {
        description: 'The storage type for this volume.',
        default: undefined,
      }),
    ),
    workloadProfile: t.Optional(
      t.UnionEnum(['WORKLOAD_PROFILE_UNSPECIFIED', 'GENERIC', 'HANA'], {
        description: 'The workload profile for the volume.',
        default: undefined,
      }),
    ),
  },
  { description: 'A storage volume.' },
)

export const InstanceSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Create a time stamp.', readOnly: true }),
    ),
    firmwareVersion: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The firmware version for the instance.',
        readOnly: true,
      }),
    ),
    hyperthreadingEnabled: t.Optional(
      t.Boolean({
        description:
          'True if you enable hyperthreading for the server, otherwise false. The default value is false.',
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        description: 'Output only. An identifier for the `Instance`, generated by the backend.',
        readOnly: true,
      }),
    ),
    interactiveSerialConsoleEnabled: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. True if the interactive serial console feature is enabled for the instance, false otherwise. The default value is false.',
        readOnly: true,
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Labels as key value pairs.' }),
    ),
    logicalInterfaces: t.Optional(
      t.Array(GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema, {
        description:
          'List of logical interfaces for the instance. The number of logical interfaces will be the same as number of hardware bond/nic on the chosen network template. For the non-multivlan configurations (for eg, existing servers) that use existing default network template (bondaa-bondaa), both the Instance.networks field and the Instance.logical_interfaces fields will be filled to ensure backward compatibility. For the others, only Instance.logical_interfaces will be filled.',
      }),
    ),
    loginInfo: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Text field about info for logging in.',
        readOnly: true,
      }),
    ),
    luns: t.Optional(
      t.Array(LunSchema, { description: 'Immutable. List of LUNs associated with this server.' }),
    ),
    machineType: t.Optional(
      t.String({
        description:
          'Immutable. The server type. [Available server types](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of this `Instance`. Resource names are schemeless URIs that follow the conventions in https://cloud.google.com/apis/design/resource_names. Format: `projects/{project}/locations/{location}/instances/{instance}`',
      }),
    ),
    networkTemplate: t.Optional(
      t.String({
        description:
          'Instance network template name. For eg, bondaa-bondaa, bondab-nic, etc. Generally, the template name follows the syntax of "bond" or "nic".',
      }),
    ),
    networks: t.ReadonlyOptional(
      t.Array(NetworkSchema, {
        description: 'Output only. List of networks associated with this server.',
        readOnly: true,
      }),
    ),
    osImage: t.Optional(
      t.String({ description: 'The OS image currently installed on the server.' }),
    ),
    pod: t.Optional(
      t.String({
        description:
          'Immutable. Pod name. Pod is an independent part of infrastructure. Instance can be connected to the assets (networks, volumes) allocated in the same pod only.',
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'PROVISIONING',
          'RUNNING',
          'DELETED',
          'UPDATING',
          'STARTING',
          'STOPPING',
          'SHUTDOWN',
        ],
        {
          description: 'Output only. The state of the server.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Update a time stamp.', readOnly: true }),
    ),
    volumes: t.Optional(
      t.Array(VolumeSchema, {
        description:
          "Input only. List of Volumes to attach to this Instance on creation. This field won't be populated in Get/List responses.",
      }),
    ),
    workloadProfile: t.Optional(
      t.UnionEnum(
        ['WORKLOAD_PROFILE_UNSPECIFIED', 'WORKLOAD_PROFILE_GENERIC', 'WORKLOAD_PROFILE_HANA'],
        { description: 'The workload profile for the instance.', default: undefined },
      ),
    ),
  },
  { description: 'A server.' },
)

export const NetworkAddressSchema = t.Object(
  {
    address: t.Optional(t.String({ description: 'IPv4 address to be assigned to the server.' })),
    existingNetworkId: t.Optional(
      t.String({ description: 'Name of the existing network to use.' }),
    ),
    networkId: t.Optional(
      t.String({
        description: 'Id of the network to use, within the same ProvisioningConfig request.',
      }),
    ),
  },
  { description: 'A network.' },
)

export const InstanceConfigSchema = t.Object(
  {
    accountNetworksEnabled: t.Optional(
      t.Boolean({
        description: 'If true networks can be from different projects of the same vendor account.',
      }),
    ),
    clientNetwork: t.Optional(NetworkAddressSchema),
    hyperthreading: t.Optional(
      t.Boolean({
        description: 'Whether the instance should be provisioned with Hyperthreading enabled.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'A transient unique identifier to idenfity an instance within an ProvisioningConfig request.',
      }),
    ),
    instanceType: t.Optional(
      t.String({
        description:
          'Instance type. [Available types](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
      }),
    ),
    logicalInterfaces: t.Optional(
      t.Array(GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema, {
        description:
          'List of logical interfaces for the instance. The number of logical interfaces will be the same as number of hardware bond/nic on the chosen network template. Filled if InstanceConfig.multivlan_config is true.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The name of the instance config.', readOnly: true }),
    ),
    networkConfig: t.Optional(
      t.UnionEnum(['NETWORKCONFIG_UNSPECIFIED', 'SINGLE_VLAN', 'MULTI_VLAN'], {
        description: 'The type of network configuration on the instance.',
        default: undefined,
      }),
    ),
    networkTemplate: t.Optional(
      t.String({
        description:
          'Server network template name. Filled if InstanceConfig.multivlan_config is true.',
      }),
    ),
    osImage: t.Optional(
      t.String({
        description:
          'OS image to initialize the instance. [Available images](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
      }),
    ),
    privateNetwork: t.Optional(NetworkAddressSchema),
    userNote: t.Optional(
      t.String({
        description:
          'User note field, it can be used by customers to add additional information for the BMS Ops team .',
      }),
    ),
  },
  { description: 'Configuration parameters for a new instance.' },
)

export const InstanceQuotaSchema = t.Object(
  {
    availableMachineCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of machines than can be created for the given location and instance_type.',
      }),
    ),
    gcpService: t.Optional(t.String({ description: 'The gcp service of the provisioning quota.' })),
    instanceType: t.Optional(
      t.String({ description: 'Instance type. Deprecated: use gcp_service.' }),
    ),
    location: t.Optional(t.String({ description: 'Location where the quota applies.' })),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The name of the instance quota.', readOnly: true }),
    ),
  },
  { description: 'A resource budget.' },
)

export const IntakeVlanAttachmentSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Identifier of the VLAN attachment.' })),
    pairingKey: t.Optional(t.String({ description: 'Attachment pairing key.' })),
  },
  { description: 'A GCP vlan attachment.' },
)

export const ListInstancesResponseSchema = t.Object(
  {
    instances: t.Optional(t.Array(InstanceSchema, { description: 'The list of servers.' })),
    nextPageToken: t.Optional(
      t.String({ description: 'A token identifying a page of results from the server.' }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response message for the list of servers.' },
)

export const LocationSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: t.Optional(
      t.String({ description: 'The canonical id for this location. For example: `"us-east1"`.' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { description: 'A resource that represents Google Cloud Platform location.' },
)

export const ListLocationsResponseSchema = t.Object(
  {
    locations: t.Optional(
      t.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
  },
  { description: 'The response message for Locations.ListLocations.' },
)

export const ListLunsResponseSchema = t.Object(
  {
    luns: t.Optional(t.Array(LunSchema, { description: 'The list of luns.' })),
    nextPageToken: t.Optional(
      t.String({ description: 'A token identifying a page of results from the server.' }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response message containing the list of storage volume luns.' },
)

export const NetworkUsageSchema = t.Object(
  {
    network: t.Optional(NetworkSchema),
    usedIps: t.Optional(
      t.Array(t.String(), { description: 'All used IP addresses in this network.' }),
    ),
  },
  { description: 'Network with all used IP addresses.' },
)

export const ListNetworkUsageResponseSchema = t.Object(
  { networks: t.Optional(t.Array(NetworkUsageSchema, { description: 'Networks with IPs.' })) },
  { description: 'Response with Networks with IPs' },
)

export const ListNetworksResponseSchema = t.Object(
  {
    networks: t.Optional(t.Array(NetworkSchema, { description: 'The list of networks.' })),
    nextPageToken: t.Optional(
      t.String({ description: 'A token identifying a page of results from the server.' }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response message containing the list of networks.' },
)

export const NfsShareSchema = t.Object(
  {
    allowedClients: t.Optional(
      t.Array(AllowedClientSchema, { description: 'List of allowed access points.' }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. An identifier for the NFS share, generated by the backend. This is the same value as nfs_share_id and will replace it in the future.',
        readOnly: true,
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Labels as key value pairs.' }),
    ),
    name: t.Optional(t.String({ description: 'Immutable. The name of the NFS share.' })),
    nfsShareId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. An identifier for the NFS share, generated by the backend. This field will be deprecated in the future, use `id` instead.',
        readOnly: true,
      }),
    ),
    requestedSizeGib: t.Optional(t.String({ description: 'The requested size, in GiB.' })),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PROVISIONED', 'CREATING', 'UPDATING', 'DELETING'], {
        description: 'Output only. The state of the NFS share.',
        readOnly: true,
        default: undefined,
      }),
    ),
    storageType: t.Optional(
      t.UnionEnum(['STORAGE_TYPE_UNSPECIFIED', 'SSD', 'HDD'], {
        description: 'Immutable. The storage type of the underlying volume.',
        default: undefined,
      }),
    ),
    volume: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The underlying volume of the share. Created automatically during provisioning.',
        readOnly: true,
      }),
    ),
  },
  { description: 'An NFS share.' },
)

export const ListNfsSharesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'A token identifying a page of results from the server.' }),
    ),
    nfsShares: t.Optional(t.Array(NfsShareSchema, { description: 'The list of NFS shares.' })),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response message containing the list of NFS shares.' },
)

export const ProvisioningQuotaSchema = t.Object(
  {
    assetType: t.Optional(
      t.UnionEnum(
        ['ASSET_TYPE_UNSPECIFIED', 'ASSET_TYPE_SERVER', 'ASSET_TYPE_STORAGE', 'ASSET_TYPE_NETWORK'],
        { description: 'The asset type of this provisioning quota.', default: undefined },
      ),
    ),
    availableCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The available count of the provisioning quota.',
      }),
    ),
    gcpService: t.Optional(t.String({ description: 'The gcp service of the provisioning quota.' })),
    instanceQuota: t.Optional(InstanceQuotaSchema),
    location: t.Optional(
      t.String({ description: 'The specific location of the provisioining quota.' }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The name of the provisioning quota.', readOnly: true }),
    ),
    networkBandwidth: t.Optional(t.String({ description: 'Network bandwidth, Gbps' })),
    serverCount: t.Optional(t.String({ description: 'Server count.' })),
    storageGib: t.Optional(t.String({ description: 'Storage size (GB).' })),
  },
  { description: 'A provisioning quota for a given project.' },
)

export const ListProvisioningQuotasResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    provisioningQuotas: t.Optional(
      t.Array(ProvisioningQuotaSchema, {
        description: 'The provisioning quotas registered in this project.',
      }),
    ),
  },
  { description: 'Response message for the list of provisioning quotas.' },
)

export const SSHKeySchema = t.Object(
  {
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The name of this SSH key. Currently, the only valid value for the location is "global".',
        readOnly: true,
      }),
    ),
    publicKey: t.Optional(
      t.String({
        description: 'The public SSH key. This must be in OpenSSH .authorized_keys format.',
      }),
    ),
  },
  { description: 'An SSH key, used for authorizing with the interactive serial console feature.' },
)

export const ListSSHKeysResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    sshKeys: t.Optional(
      t.Array(SSHKeySchema, { description: 'The SSH keys registered in the project.' }),
    ),
  },
  { description: 'Message for response of ListSSHKeys.' },
)

export const VolumeSnapshotSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The creation time of the snapshot.', readOnly: true }),
    ),
    description: t.Optional(t.String({ description: 'The description of the snapshot.' })),
    id: t.ReadonlyOptional(
      t.String({
        description: 'Output only. An identifier for the snapshot, generated by the backend.',
        readOnly: true,
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the snapshot.' })),
    storageVolume: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The name of the volume which this snapshot belongs to.',
        readOnly: true,
      }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(['SNAPSHOT_TYPE_UNSPECIFIED', 'AD_HOC', 'SCHEDULED'], {
        description:
          'Output only. The type of the snapshot which indicates whether it was scheduled or manual/ad-hoc.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'A snapshot of a volume. Only boot volumes can have snapshots.' },
)

export const ListVolumeSnapshotsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'A token identifying a page of results from the server.' }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
    volumeSnapshots: t.Optional(
      t.Array(VolumeSnapshotSchema, { description: 'The list of snapshots.' }),
    ),
  },
  { description: 'Response message containing the list of volume snapshots.' },
)

export const ListVolumesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'A token identifying a page of results from the server.' }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
    volumes: t.Optional(t.Array(VolumeSchema, { description: 'The list of storage volumes.' })),
  },
  { description: 'Response message containing the list of storage volumes.' },
)

export const LunRangeSchema = t.Object(
  {
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of LUNs to create.',
      }),
    ),
    sizeGb: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The requested size of each LUN, in GB.',
      }),
    ),
  },
  { description: 'A LUN(Logical Unit Number) range.' },
)

export const NetworkConfigSchema = t.Object(
  {
    bandwidth: t.Optional(
      t.UnionEnum(['BANDWIDTH_UNSPECIFIED', 'BW_1_GBPS', 'BW_2_GBPS', 'BW_5_GBPS', 'BW_10_GBPS'], {
        description: 'Interconnect bandwidth. Set only when type is CLIENT.',
        default: undefined,
      }),
    ),
    cidr: t.Optional(t.String({ description: 'CIDR range of the network.' })),
    gcpService: t.Optional(
      t.String({
        description:
          'The GCP service of the network. Available gcp_service are in https://cloud.google.com/bare-metal/docs/bms-planning.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'A transient unique identifier to identify a volume within an ProvisioningConfig request.',
      }),
    ),
    jumboFramesEnabled: t.Optional(
      t.Boolean({ description: 'The JumboFramesEnabled option for customer to set.' }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The name of the network config.', readOnly: true }),
    ),
    serviceCidr: t.Optional(
      t.UnionEnum(['SERVICE_CIDR_UNSPECIFIED', 'DISABLED', 'HIGH_26', 'HIGH_27', 'HIGH_28'], {
        description: 'Service CIDR, if any.',
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'CLIENT', 'PRIVATE'], {
        description: 'The type of this network, either Client or Private.',
        default: undefined,
      }),
    ),
    userNote: t.Optional(
      t.String({
        description:
          'User note field, it can be used by customers to add additional information for the BMS Ops team .',
      }),
    ),
    vlanAttachments: t.Optional(
      t.Array(IntakeVlanAttachmentSchema, {
        description:
          'List of VLAN attachments. As of now there are always 2 attachments, but it is going to change in the future (multi vlan).',
      }),
    ),
    vlanSameProject: t.Optional(
      t.Boolean({
        description: 'Whether the VLAN attachment pair is located in the same project.',
      }),
    ),
  },
  { description: 'Configuration parameters for a new network.' },
)

export const NfsExportSchema = t.Object(
  {
    allowDev: t.Optional(
      t.Boolean({ description: 'Allow dev flag in NfsShare AllowedClientsRequest.' }),
    ),
    allowSuid: t.Optional(t.Boolean({ description: 'Allow the setuid flag.' })),
    cidr: t.Optional(t.String({ description: 'A CIDR range.' })),
    machineId: t.Optional(
      t.String({
        description:
          'Either a single machine, identified by an ID, or a comma-separated list of machine IDs.',
      }),
    ),
    networkId: t.Optional(t.String({ description: 'Network to use to publish the export.' })),
    noRootSquash: t.Optional(
      t.Boolean({
        description:
          'Disable root squashing, which is a feature of NFS. Root squash is a special mapping of the remote superuser (root) identity when using identity authentication.',
      }),
    ),
    permissions: t.Optional(
      t.UnionEnum(['PERMISSIONS_UNSPECIFIED', 'READ_ONLY', 'READ_WRITE'], {
        description: 'Export permissions.',
        default: undefined,
      }),
    ),
  },
  { description: 'A NFS export entry.' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const VolumeConfigSchema = t.Object(
  {
    gcpService: t.Optional(
      t.String({
        description:
          'The GCP service of the storage volume. Available gcp_service are in https://cloud.google.com/bare-metal/docs/bms-planning.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'A transient unique identifier to identify a volume within an ProvisioningConfig request.',
      }),
    ),
    lunRanges: t.Optional(
      t.Array(LunRangeSchema, {
        description: 'LUN ranges to be configured. Set only when protocol is PROTOCOL_FC.',
      }),
    ),
    machineIds: t.Optional(
      t.Array(t.String(), {
        description: 'Machine ids connected to this volume. Set only when protocol is PROTOCOL_FC.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The name of the volume config.', readOnly: true }),
    ),
    nfsExports: t.Optional(
      t.Array(NfsExportSchema, {
        description: 'NFS exports. Set only when protocol is PROTOCOL_NFS.',
      }),
    ),
    performanceTier: t.Optional(
      t.UnionEnum(
        [
          'VOLUME_PERFORMANCE_TIER_UNSPECIFIED',
          'VOLUME_PERFORMANCE_TIER_SHARED',
          'VOLUME_PERFORMANCE_TIER_ASSIGNED',
          'VOLUME_PERFORMANCE_TIER_HT',
        ],
        { description: 'Performance tier of the Volume. Default is SHARED.', default: undefined },
      ),
    ),
    protocol: t.Optional(
      t.UnionEnum(['PROTOCOL_UNSPECIFIED', 'PROTOCOL_FC', 'PROTOCOL_NFS'], {
        description: 'Volume protocol.',
        default: undefined,
      }),
    ),
    sizeGb: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The requested size of this volume, in GB.',
      }),
    ),
    snapshotsEnabled: t.Optional(
      t.Boolean({ description: 'Whether snapshots should be enabled.' }),
    ),
    storageAggregatePool: t.Optional(
      t.String({
        description:
          'Input only. Name of the storage aggregate pool to allocate the volume in. Can be used only for VOLUME_PERFORMANCE_TIER_ASSIGNED volumes.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'FLASH', 'DISK'], {
        description: 'The type of this Volume.',
        default: undefined,
      }),
    ),
    userNote: t.Optional(
      t.String({
        description:
          'User note field, it can be used by customers to add additional information for the BMS Ops team .',
      }),
    ),
  },
  { description: 'Configuration parameters for a new volume.' },
)

export const ProvisioningConfigSchema = t.Object(
  {
    cloudConsoleUri: t.ReadonlyOptional(
      t.String({
        description: 'Output only. URI to Cloud Console UI view of this provisioning config.',
        readOnly: true,
      }),
    ),
    customId: t.Optional(
      t.String({
        description: 'Optional. The user-defined identifier of the provisioning config.',
      }),
    ),
    email: t.Optional(
      t.String({
        description:
          'Email provided to send a confirmation with provisioning config to. Deprecated in favour of email field in request messages.',
      }),
    ),
    handoverServiceAccount: t.Optional(
      t.String({
        description:
          'A service account to enable customers to access instance credentials upon handover.',
      }),
    ),
    instances: t.Optional(
      t.Array(InstanceConfigSchema, { description: 'Instances to be created.' }),
    ),
    location: t.Optional(
      t.String({
        description:
          'Optional. Location name of this ProvisioningConfig. It is optional only for Intake UI transition period.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The system-generated name of the provisioning config. This follows the UUID format.',
        readOnly: true,
      }),
    ),
    networks: t.Optional(t.Array(NetworkConfigSchema, { description: 'Networks to be created.' })),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'DRAFT',
          'SUBMITTED',
          'PROVISIONING',
          'PROVISIONED',
          'VALIDATED',
          'CANCELLED',
          'FAILED',
        ],
        {
          description: 'Output only. State of ProvisioningConfig.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    statusMessage: t.Optional(
      t.String({ description: 'Optional status messages associated with the FAILED state.' }),
    ),
    ticketId: t.Optional(
      t.String({ description: 'A generated ticket id to track provisioning request.' }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Last update timestamp.', readOnly: true }),
    ),
    volumes: t.Optional(t.Array(VolumeConfigSchema, { description: 'Volumes to be created.' })),
    vpcScEnabled: t.Optional(
      t.Boolean({ description: 'If true, VPC SC is enabled for the cluster.' }),
    ),
  },
  { description: 'A provisioning configuration.' },
)

export const RenameInstanceRequestSchema = t.Object(
  {
    newInstanceId: t.Optional(t.String({ description: 'Required. The new `id` of the instance.' })),
  },
  { description: 'Message requesting rename of a server.' },
)

export const RenameNetworkRequestSchema = t.Object(
  { newNetworkId: t.Optional(t.String({ description: 'Required. The new `id` of the network.' })) },
  { description: 'Message requesting rename of a server.' },
)

export const RenameNfsShareRequestSchema = t.Object(
  {
    newNfsshareId: t.Optional(t.String({ description: 'Required. The new `id` of the nfsshare.' })),
  },
  { description: 'Message requesting rename of a server.' },
)

export const RenameVolumeRequestSchema = t.Object(
  { newVolumeId: t.Optional(t.String({ description: 'Required. The new `id` of the volume.' })) },
  { description: 'Message requesting rename of a server.' },
)

export const ResetInstanceRequestSchema = t.Object(
  {},
  { description: 'Message requesting to reset a server.' },
)

export const ResizeVolumeRequestSchema = t.Object(
  { sizeGib: t.Optional(t.String({ description: 'New Volume size, in GiB.' })) },
  { description: 'Request for emergency resize Volume.' },
)

export const RestoreVolumeSnapshotRequestSchema = t.Object(
  {},
  { description: 'Message for restoring a volume snapshot.' },
)

export const StartInstanceRequestSchema = t.Object(
  {},
  { description: 'Message requesting to start a server.' },
)

export const StopInstanceRequestSchema = t.Object(
  {},
  { description: 'Message requesting to stop a server.' },
)

export const SubmitProvisioningConfigRequestSchema = t.Object(
  {
    email: t.Optional(
      t.String({
        description: 'Optional. Email provided to send a confirmation with provisioning config to.',
      }),
    ),
    provisioningConfig: t.Optional(ProvisioningConfigSchema),
  },
  { description: 'Request for SubmitProvisioningConfig.' },
)

export const SubmitProvisioningConfigResponseSchema = t.Object(
  { provisioningConfig: t.Optional(ProvisioningConfigSchema) },
  { description: 'Response for SubmitProvisioningConfig.' },
)
