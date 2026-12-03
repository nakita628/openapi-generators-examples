import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AllowedClientSchema = Type.Object(
  {
    allowDev: Type.Optional(
      Type.Boolean({
        description: 'Allow dev flag. Which controls whether to allow creation of devices.',
      }),
    ),
    allowSuid: Type.Optional(Type.Boolean({ description: 'Allow the setuid flag.' })),
    allowedClientsCidr: Type.Optional(
      Type.String({ description: 'The subnet of IP addresses permitted to access the share.' }),
    ),
    mountPermissions: Type.Optional(
      Type.Union(
        [
          Type.Literal('MOUNT_PERMISSIONS_UNSPECIFIED'),
          Type.Literal('READ'),
          Type.Literal('READ_WRITE'),
        ],
        { description: 'Mount permissions.' },
      ),
    ),
    network: Type.Optional(Type.String({ description: 'The network the access point sits on.' })),
    nfsPath: Type.Optional(
      Type.String({
        description:
          'Output only. The path to access NFS, in format shareIP:/InstanceID InstanceID is the generated ID instead of customer provided name. example like "10.0.0.0:/g123456789-nfs001"',
        readOnly: true,
      }),
    ),
    noRootSquash: Type.Optional(
      Type.Boolean({
        description:
          'Disable root squashing, which is a feature of NFS. Root squash is a special mapping of the remote superuser (root) identity when using identity authentication.',
      }),
    ),
    shareIp: Type.Optional(
      Type.String({
        description:
          "Output only. The IP address of the share on this network. Assigned automatically during provisioning based on the network's services_cidr.",
        readOnly: true,
      }),
    ),
  },
  { ref: 'AllowedClient', description: "Represents an 'access point' for the share." },
)

export type AllowedClient = Static<typeof AllowedClientSchema>

export const DetachLunRequestSchema = Type.Object(
  {
    lun: Type.Optional(Type.String({ description: 'Required. Name of the Lun to detach.' })),
    skipReboot: Type.Optional(
      Type.Boolean({ description: 'If true, performs lun unmapping without instance reboot.' }),
    ),
  },
  { ref: 'DetachLunRequest', description: 'Message for detach specific LUN from an Instance.' },
)

export type DetachLunRequest = Static<typeof DetachLunRequestSchema>

export const DisableInteractiveSerialConsoleRequestSchema = Type.Object(
  {},
  {
    ref: 'DisableInteractiveSerialConsoleRequest',
    description: 'Message for disabling the interactive serial console on an instance.',
  },
)

export type DisableInteractiveSerialConsoleRequest = Static<
  typeof DisableInteractiveSerialConsoleRequestSchema
>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const EnableInteractiveSerialConsoleRequestSchema = Type.Object(
  {},
  {
    ref: 'EnableInteractiveSerialConsoleRequest',
    description: 'Message for enabling the interactive serial console on an instance.',
  },
)

export type EnableInteractiveSerialConsoleRequest = Static<
  typeof EnableInteractiveSerialConsoleRequestSchema
>

export const EvictLunRequestSchema = Type.Object(
  {},
  { ref: 'EvictLunRequest', description: 'Request for skip lun cooloff and delete it.' },
)

export type EvictLunRequest = Static<typeof EvictLunRequestSchema>

export const EvictVolumeRequestSchema = Type.Object(
  {},
  { ref: 'EvictVolumeRequest', description: 'Request for skip volume cooloff and delete it.' },
)

export type EvictVolumeRequest = Static<typeof EvictVolumeRequestSchema>

export const GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterfaceSchema =
  Type.Object(
    {
      name: Type.Optional(
        Type.String({
          description:
            'Interface name. This is not a globally unique identifier. Name is unique only inside the ServerNetworkTemplate. This is of syntax or and forms part of the network template name.',
        }),
      ),
      required: Type.Optional(
        Type.Boolean({ description: 'If true, interface must have network connected.' }),
      ),
      type: Type.Optional(
        Type.Union(
          [Type.Literal('INTERFACE_TYPE_UNSPECIFIED'), Type.Literal('BOND'), Type.Literal('NIC')],
          { description: 'Interface type.' },
        ),
      ),
    },
    {
      ref: 'GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterface',
      description: 'Logical interface.',
    },
  )

export type GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterface = Static<
  typeof GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterfaceSchema
>

export const ServerNetworkTemplateSchema = Type.Object(
  {
    applicableInstanceTypes: Type.Optional(
      Type.Array(Type.String(), { description: 'Instance types this template is applicable to.' }),
    ),
    logicalInterfaces: Type.Optional(
      Type.Array(GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterfaceSchema, {
        description: 'Logical interfaces.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Template\'s unique name. The full resource name follows the pattern: `projects/{project}/locations/{location}/serverNetworkTemplate/{server_network_template}` Generally, the {server_network_template} follows the syntax of "bond" or "nic".',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ServerNetworkTemplate', description: 'Network template.' },
)

export type ServerNetworkTemplate = Static<typeof ServerNetworkTemplateSchema>

export const OSImageSchema = Type.Object(
  {
    applicableInstanceTypes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Instance types this image is applicable to. [Available types](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
      }),
    ),
    code: Type.Optional(Type.String({ description: 'OS Image code.' })),
    description: Type.Optional(Type.String({ description: 'OS Image description.' })),
    name: Type.Optional(
      Type.String({ description: "Output only. OS Image's unique name.", readOnly: true }),
    ),
    supportedNetworkTemplates: Type.Optional(
      Type.Array(ServerNetworkTemplateSchema, {
        description: 'Network templates that can be used with this OS Image.',
      }),
    ),
  },
  { ref: 'OSImage', description: 'Operation System image.' },
)

export type OSImage = Static<typeof OSImageSchema>

export const FetchInstanceProvisioningSettingsResponseSchema = Type.Object(
  { images: Type.Optional(Type.Array(OSImageSchema, { description: 'The OS images available.' })) },
  {
    ref: 'FetchInstanceProvisioningSettingsResponse',
    description: 'Response with all provisioning settings.',
  },
)

export type FetchInstanceProvisioningSettingsResponse = Static<
  typeof FetchInstanceProvisioningSettingsResponseSchema
>

export const LogicalNetworkInterfaceSchema = Type.Object(
  {
    defaultGateway: Type.Optional(
      Type.Boolean({
        description:
          'Whether this interface is the default gateway for the instance. Only one interface can be the default gateway for the instance.',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'An identifier for the `Network`, generated by the backend.' }),
    ),
    ipAddress: Type.Optional(Type.String({ description: 'IP address in the network' })),
    network: Type.Optional(Type.String({ description: 'Name of the network' })),
    networkType: Type.Optional(
      Type.Union(
        [Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('CLIENT'), Type.Literal('PRIVATE')],
        { description: 'Type of network.' },
      ),
    ),
  },
  {
    ref: 'LogicalNetworkInterface',
    description: 'Each logical network interface is effectively a network and IP pair.',
  },
)

export type LogicalNetworkInterface = Static<typeof LogicalNetworkInterfaceSchema>

export const GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema = Type.Object(
  {
    interfaceIndex: Type.Optional(
      Type.Integer({
        description:
          'The index of the logical interface mapping to the index of the hardware bond or nic on the chosen network template. This field is deprecated.',
      }),
    ),
    logicalNetworkInterfaces: Type.Optional(
      Type.Array(LogicalNetworkInterfaceSchema, {
        description: 'List of logical network interfaces within a logical interface.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Interface name. This is of syntax or and forms part of the network template name.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudBaremetalsolutionV2LogicalInterface',
    description:
      'Each logical interface represents a logical abstraction of the underlying physical interface (for eg. bond, nic) of the instance. Each logical interface can effectively map to multiple network-IP pairs and still be mapped to one underlying physical interface.',
  },
)

export type GoogleCloudBaremetalsolutionV2LogicalInterface = Static<
  typeof GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema
>

export const LunSchema = Type.Object(
  {
    bootLun: Type.Optional(Type.Boolean({ description: 'Display if this LUN is a boot LUN.' })),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Output only. Time after which LUN will be fully deleted. It is filled only for LUNs in COOL_OFF state.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'An identifier for the LUN, generated by the backend.' }),
    ),
    instances: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. Instances this Lun is attached to.',
        readOnly: true,
      }),
    ),
    multiprotocolType: Type.Optional(
      Type.Union([Type.Literal('MULTIPROTOCOL_TYPE_UNSPECIFIED'), Type.Literal('LINUX')], {
        description:
          'The LUN multiprotocol type ensures the characteristics of the LUN are optimized for each operating system.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. The name of the LUN.', readOnly: true }),
    ),
    shareable: Type.Optional(
      Type.Boolean({
        description: 'Display if this LUN can be shared between multiple physical servers.',
      }),
    ),
    sizeGb: Type.Optional(Type.String({ description: 'The size of this LUN, in gigabytes.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('UPDATING'),
          Type.Literal('READY'),
          Type.Literal('DELETING'),
          Type.Literal('COOL_OFF'),
        ],
        { description: 'The state of this storage volume.' },
      ),
    ),
    storageType: Type.Optional(
      Type.Union(
        [Type.Literal('STORAGE_TYPE_UNSPECIFIED'), Type.Literal('SSD'), Type.Literal('HDD')],
        { description: 'The storage type for this LUN.' },
      ),
    ),
    storageVolume: Type.Optional(
      Type.String({ description: 'Display the storage volume for this LUN.' }),
    ),
    wwid: Type.Optional(Type.String({ description: 'The WWID for this LUN.' })),
  },
  { ref: 'Lun', description: 'A storage volume logical unit number (LUN).' },
)

export type Lun = Static<typeof LunSchema>

export const NetworkMountPointSchema = Type.Object(
  {
    defaultGateway: Type.Optional(
      Type.Boolean({ description: 'Network should be a default gateway.' }),
    ),
    instance: Type.Optional(Type.String({ description: 'Instance to attach network to.' })),
    ipAddress: Type.Optional(Type.String({ description: 'Ip address of the server.' })),
    logicalInterface: Type.Optional(
      Type.String({ description: 'Logical interface to detach from.' }),
    ),
  },
  { ref: 'NetworkMountPoint', description: 'Mount point for a network.' },
)

export type NetworkMountPoint = Static<typeof NetworkMountPointSchema>

export const NetworkAddressReservationSchema = Type.Object(
  {
    endAddress: Type.Optional(
      Type.String({
        description:
          'The last address of this reservation block, inclusive. I.e., for cases when reservations are only single addresses, end_address and start_address will be the same. Must be specified as a single IPv4 address, e.g. 10.1.2.2.',
      }),
    ),
    note: Type.Optional(
      Type.String({
        description: 'A note about this reservation, intended for human consumption.',
      }),
    ),
    startAddress: Type.Optional(
      Type.String({
        description:
          'The first address of this reservation block. Must be specified as a single IPv4 address, e.g. 10.1.2.2.',
      }),
    ),
  },
  {
    ref: 'NetworkAddressReservation',
    description: 'A reservation of one or more addresses in a network.',
  },
)

export type NetworkAddressReservation = Static<typeof NetworkAddressReservationSchema>

export const QosPolicySchema = Type.Object(
  {
    bandwidthGbps: Type.Optional(
      Type.Number({ description: 'The bandwidth permitted by the QOS policy, in gbps.' }),
    ),
  },
  { ref: 'QosPolicy', description: 'QOS policy parameters.' },
)

export type QosPolicy = Static<typeof QosPolicySchema>

export const VlanAttachmentSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'Immutable. The identifier of the attachment within vrf.' }),
    ),
    pairingKey: Type.Optional(Type.String({ description: 'Input only. Pairing key.' })),
    peerIp: Type.Optional(Type.String({ description: 'The peer IP of the attachment.' })),
    peerVlanId: Type.Optional(Type.String({ description: 'The peer vlan ID of the attachment.' })),
    qosPolicy: Type.Optional(QosPolicySchema),
    routerIp: Type.Optional(Type.String({ description: 'The router IP of the attachment.' })),
  },
  { ref: 'VlanAttachment', description: 'VLAN attachment details.' },
)

export type VlanAttachment = Static<typeof VlanAttachmentSchema>

export const VRFSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the VRF.' })),
    qosPolicy: Type.Optional(QosPolicySchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PROVISIONING'),
          Type.Literal('PROVISIONED'),
        ],
        { description: 'The possible state of VRF.' },
      ),
    ),
    vlanAttachments: Type.Optional(
      Type.Array(VlanAttachmentSchema, {
        description: 'The list of VLAN attachments for the VRF.',
      }),
    ),
  },
  { ref: 'VRF', description: 'A network VRF.' },
)

export type VRF = Static<typeof VRFSchema>

export const NetworkSchema = Type.Object(
  {
    cidr: Type.Optional(Type.String({ description: 'The cidr of the Network.' })),
    gatewayIp: Type.Optional(
      Type.String({ description: 'Output only. Gateway ip address.', readOnly: true }),
    ),
    id: Type.Optional(
      Type.String({ description: 'An identifier for the `Network`, generated by the backend.' }),
    ),
    ipAddress: Type.Optional(Type.String({ description: 'IP address configured.' })),
    jumboFramesEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether network uses standard frames or jumbo ones.' }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Labels as key value pairs.' }),
    ),
    macAddress: Type.Optional(
      Type.Array(Type.String(), { description: 'List of physical interfaces.' }),
    ),
    mountPoints: Type.Optional(
      Type.Array(NetworkMountPointSchema, {
        description: 'Input only. List of mount points to attach the network to.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of this `Network`. Resource names are schemeless URIs that follow the conventions in https://cloud.google.com/apis/design/resource_names. Format: `projects/{project}/locations/{location}/networks/{network}`',
        readOnly: true,
      }),
    ),
    pod: Type.Optional(Type.String({ description: 'Output only. Pod name.', readOnly: true })),
    reservations: Type.Optional(
      Type.Array(NetworkAddressReservationSchema, {
        description:
          'List of IP address reservations in this network. When updating this field, an error will be generated if a reservation conflicts with an IP address already allocated to a physical server.',
      }),
    ),
    servicesCidr: Type.Optional(
      Type.String({ description: 'IP range for reserved for services (e.g. NFS).' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PROVISIONING'),
          Type.Literal('PROVISIONED'),
          Type.Literal('DEPROVISIONING'),
          Type.Literal('UPDATING'),
        ],
        { description: 'The Network state.' },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('CLIENT'), Type.Literal('PRIVATE')],
        { description: 'The type of this network.' },
      ),
    ),
    vlanId: Type.Optional(Type.String({ description: 'The vlan id of the Network.' })),
    vrf: Type.Optional(VRFSchema),
  },
  { ref: 'Network', description: 'A Network.' },
)

export type Network = Static<typeof NetworkSchema>

export const SnapshotReservationDetailSchema = Type.Object(
  {
    reservedSpaceGib: Type.Optional(
      Type.String({
        description: 'The space on this storage volume reserved for snapshots, shown in GiB.',
      }),
    ),
    reservedSpacePercent: Type.Optional(
      Type.Integer({
        description:
          'Percent of the total Volume size reserved for snapshot copies. Enabling snapshots requires reserving 20% or more of the storage volume space for snapshots. Maximum reserved space for snapshots is 40%. Setting this field will effectively set snapshot_enabled to true.',
      }),
    ),
    reservedSpaceRemainingGib: Type.Optional(
      Type.String({
        description:
          "The amount, in GiB, of available space in this storage volume's reserved snapshot space.",
      }),
    ),
    reservedSpaceUsedPercent: Type.Optional(
      Type.Integer({
        description:
          'The percent of snapshot space on this storage volume actually being used by the snapshot copies. This value might be higher than 100% if the snapshot copies have overflowed into the data portion of the storage volume.',
      }),
    ),
  },
  {
    ref: 'SnapshotReservationDetail',
    description: 'Details about snapshot space reservation and usage on the storage volume.',
  },
)

export type SnapshotReservationDetail = Static<typeof SnapshotReservationDetailSchema>

export const VolumeSchema = Type.Object(
  {
    attached: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Is the Volume attached at at least one instance. This field is a lightweight counterpart of `instances` field. It is filled in List responses as well.',
        readOnly: true,
      }),
    ),
    autoGrownSizeGib: Type.Optional(
      Type.String({
        description:
          'The size, in GiB, that this storage volume has expanded as a result of an auto grow policy. In the absence of auto-grow, the value is 0.',
      }),
    ),
    bootVolume: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether this volume is a boot volume. A boot volume is one which contains a boot LUN.',
        readOnly: true,
      }),
    ),
    currentSizeGib: Type.Optional(
      Type.String({
        description:
          'The current size of this storage volume, in GiB, including space reserved for snapshots. This size might be different than the requested size if the storage volume has been configured with auto grow or auto shrink.',
      }),
    ),
    emergencySizeGib: Type.Optional(
      Type.String({
        description:
          'Additional emergency size that was requested for this Volume, in GiB. current_size_gib includes this value.',
      }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Output only. Time after which volume will be fully deleted. It is filled only for volumes in COOLOFF state.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'An identifier for the `Volume`, generated by the backend.' }),
    ),
    instances: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. Instances this Volume is attached to. This field is set only in Get requests.',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Labels as key value pairs.' }),
    ),
    maxSizeGib: Type.Optional(
      Type.String({
        description: 'Maximum size volume can be expanded to in case of evergency, in GiB.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of this `Volume`. Resource names are schemeless URIs that follow the conventions in https://cloud.google.com/apis/design/resource_names. Format: `projects/{project}/locations/{location}/volumes/{volume}`',
        readOnly: true,
      }),
    ),
    notes: Type.Optional(
      Type.String({
        description:
          'Input only. User-specified notes for new Volume. Used to provision Volumes that require manual intervention.',
      }),
    ),
    originallyRequestedSizeGib: Type.Optional(
      Type.String({ description: 'Originally requested size, in GiB.' }),
    ),
    performanceTier: Type.Optional(
      Type.Union(
        [
          Type.Literal('VOLUME_PERFORMANCE_TIER_UNSPECIFIED'),
          Type.Literal('VOLUME_PERFORMANCE_TIER_SHARED'),
          Type.Literal('VOLUME_PERFORMANCE_TIER_ASSIGNED'),
          Type.Literal('VOLUME_PERFORMANCE_TIER_HT'),
        ],
        { description: 'Immutable. Performance tier of the Volume. Default is SHARED.' },
      ),
    ),
    pod: Type.Optional(Type.String({ description: 'Immutable. Pod name.' })),
    protocol: Type.Optional(
      Type.Union(
        [Type.Literal('PROTOCOL_UNSPECIFIED'), Type.Literal('FIBRE_CHANNEL'), Type.Literal('NFS')],
        { description: 'Output only. Storage protocol for the Volume.', readOnly: true },
      ),
    ),
    remainingSpaceGib: Type.Optional(
      Type.String({
        description:
          'The space remaining in the storage volume for new LUNs, in GiB, excluding space reserved for snapshots.',
      }),
    ),
    requestedSizeGib: Type.Optional(
      Type.String({ description: 'The requested size of this storage volume, in GiB.' }),
    ),
    snapshotAutoDeleteBehavior: Type.Optional(
      Type.Union(
        [
          Type.Literal('SNAPSHOT_AUTO_DELETE_BEHAVIOR_UNSPECIFIED'),
          Type.Literal('DISABLED'),
          Type.Literal('OLDEST_FIRST'),
          Type.Literal('NEWEST_FIRST'),
        ],
        { description: 'The behavior to use when snapshot reserved space is full.' },
      ),
    ),
    snapshotEnabled: Type.Optional(Type.Boolean({ description: 'Whether snapshots are enabled.' })),
    snapshotReservationDetail: Type.Optional(SnapshotReservationDetailSchema),
    snapshotSchedulePolicy: Type.Optional(
      Type.String({
        description: 'The name of the snapshot schedule policy in use for this volume, if any.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('READY'),
          Type.Literal('DELETING'),
          Type.Literal('UPDATING'),
          Type.Literal('COOL_OFF'),
        ],
        { description: 'The state of this storage volume.' },
      ),
    ),
    storageAggregatePool: Type.Optional(
      Type.String({
        description:
          'Input only. Name of the storage aggregate pool to allocate the volume in. Can be used only for VOLUME_PERFORMANCE_TIER_ASSIGNED volumes.',
      }),
    ),
    storageType: Type.Optional(
      Type.Union(
        [Type.Literal('STORAGE_TYPE_UNSPECIFIED'), Type.Literal('SSD'), Type.Literal('HDD')],
        { description: 'The storage type for this volume.' },
      ),
    ),
    workloadProfile: Type.Optional(
      Type.Union(
        [
          Type.Literal('WORKLOAD_PROFILE_UNSPECIFIED'),
          Type.Literal('GENERIC'),
          Type.Literal('HANA'),
        ],
        { description: 'The workload profile for the volume.' },
      ),
    ),
  },
  { ref: 'Volume', description: 'A storage volume.' },
)

export type Volume = Static<typeof VolumeSchema>

export const InstanceSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. Create a time stamp.', readOnly: true }),
    ),
    firmwareVersion: Type.Optional(
      Type.String({
        description: 'Output only. The firmware version for the instance.',
        readOnly: true,
      }),
    ),
    hyperthreadingEnabled: Type.Optional(
      Type.Boolean({
        description:
          'True if you enable hyperthreading for the server, otherwise false. The default value is false.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Output only. An identifier for the `Instance`, generated by the backend.',
        readOnly: true,
      }),
    ),
    interactiveSerialConsoleEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Output only. True if the interactive serial console feature is enabled for the instance, false otherwise. The default value is false.',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Labels as key value pairs.' }),
    ),
    logicalInterfaces: Type.Optional(
      Type.Array(GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema, {
        description:
          'List of logical interfaces for the instance. The number of logical interfaces will be the same as number of hardware bond/nic on the chosen network template. For the non-multivlan configurations (for eg, existing servers) that use existing default network template (bondaa-bondaa), both the Instance.networks field and the Instance.logical_interfaces fields will be filled to ensure backward compatibility. For the others, only Instance.logical_interfaces will be filled.',
      }),
    ),
    loginInfo: Type.Optional(
      Type.String({
        description: 'Output only. Text field about info for logging in.',
        readOnly: true,
      }),
    ),
    luns: Type.Optional(
      Type.Array(LunSchema, {
        description: 'Immutable. List of LUNs associated with this server.',
      }),
    ),
    machineType: Type.Optional(
      Type.String({
        description:
          'Immutable. The server type. [Available server types](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of this `Instance`. Resource names are schemeless URIs that follow the conventions in https://cloud.google.com/apis/design/resource_names. Format: `projects/{project}/locations/{location}/instances/{instance}`',
      }),
    ),
    networkTemplate: Type.Optional(
      Type.String({
        description:
          'Instance network template name. For eg, bondaa-bondaa, bondab-nic, etc. Generally, the template name follows the syntax of "bond" or "nic".',
      }),
    ),
    networks: Type.Optional(
      Type.Array(NetworkSchema, {
        description: 'Output only. List of networks associated with this server.',
        readOnly: true,
      }),
    ),
    osImage: Type.Optional(
      Type.String({ description: 'The OS image currently installed on the server.' }),
    ),
    pod: Type.Optional(
      Type.String({
        description:
          'Immutable. Pod name. Pod is an independent part of infrastructure. Instance can be connected to the assets (networks, volumes) allocated in the same pod only.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PROVISIONING'),
          Type.Literal('RUNNING'),
          Type.Literal('DELETED'),
          Type.Literal('UPDATING'),
          Type.Literal('STARTING'),
          Type.Literal('STOPPING'),
          Type.Literal('SHUTDOWN'),
        ],
        { description: 'Output only. The state of the server.', readOnly: true },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. Update a time stamp.', readOnly: true }),
    ),
    volumes: Type.Optional(
      Type.Array(VolumeSchema, {
        description:
          "Input only. List of Volumes to attach to this Instance on creation. This field won't be populated in Get/List responses.",
      }),
    ),
    workloadProfile: Type.Optional(
      Type.Union(
        [
          Type.Literal('WORKLOAD_PROFILE_UNSPECIFIED'),
          Type.Literal('WORKLOAD_PROFILE_GENERIC'),
          Type.Literal('WORKLOAD_PROFILE_HANA'),
        ],
        { description: 'The workload profile for the instance.' },
      ),
    ),
  },
  { ref: 'Instance', description: 'A server.' },
)

export type Instance = Static<typeof InstanceSchema>

export const NetworkAddressSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({ description: 'IPv4 address to be assigned to the server.' }),
    ),
    existingNetworkId: Type.Optional(
      Type.String({ description: 'Name of the existing network to use.' }),
    ),
    networkId: Type.Optional(
      Type.String({
        description: 'Id of the network to use, within the same ProvisioningConfig request.',
      }),
    ),
  },
  { ref: 'NetworkAddress', description: 'A network.' },
)

export type NetworkAddress = Static<typeof NetworkAddressSchema>

export const InstanceConfigSchema = Type.Object(
  {
    accountNetworksEnabled: Type.Optional(
      Type.Boolean({
        description: 'If true networks can be from different projects of the same vendor account.',
      }),
    ),
    clientNetwork: Type.Optional(NetworkAddressSchema),
    hyperthreading: Type.Optional(
      Type.Boolean({
        description: 'Whether the instance should be provisioned with Hyperthreading enabled.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'A transient unique identifier to idenfity an instance within an ProvisioningConfig request.',
      }),
    ),
    instanceType: Type.Optional(
      Type.String({
        description:
          'Instance type. [Available types](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
      }),
    ),
    logicalInterfaces: Type.Optional(
      Type.Array(GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema, {
        description:
          'List of logical interfaces for the instance. The number of logical interfaces will be the same as number of hardware bond/nic on the chosen network template. Filled if InstanceConfig.multivlan_config is true.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. The name of the instance config.', readOnly: true }),
    ),
    networkConfig: Type.Optional(
      Type.Union(
        [
          Type.Literal('NETWORKCONFIG_UNSPECIFIED'),
          Type.Literal('SINGLE_VLAN'),
          Type.Literal('MULTI_VLAN'),
        ],
        { description: 'The type of network configuration on the instance.' },
      ),
    ),
    networkTemplate: Type.Optional(
      Type.String({
        description:
          'Server network template name. Filled if InstanceConfig.multivlan_config is true.',
      }),
    ),
    osImage: Type.Optional(
      Type.String({
        description:
          'OS image to initialize the instance. [Available images](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
      }),
    ),
    privateNetwork: Type.Optional(NetworkAddressSchema),
    userNote: Type.Optional(
      Type.String({
        description:
          'User note field, it can be used by customers to add additional information for the BMS Ops team .',
      }),
    ),
  },
  { ref: 'InstanceConfig', description: 'Configuration parameters for a new instance.' },
)

export type InstanceConfig = Static<typeof InstanceConfigSchema>

export const InstanceQuotaSchema = Type.Object(
  {
    availableMachineCount: Type.Optional(
      Type.Integer({
        description:
          'Number of machines than can be created for the given location and instance_type.',
      }),
    ),
    gcpService: Type.Optional(
      Type.String({ description: 'The gcp service of the provisioning quota.' }),
    ),
    instanceType: Type.Optional(
      Type.String({ description: 'Instance type. Deprecated: use gcp_service.' }),
    ),
    location: Type.Optional(Type.String({ description: 'Location where the quota applies.' })),
    name: Type.Optional(
      Type.String({ description: 'Output only. The name of the instance quota.', readOnly: true }),
    ),
  },
  { ref: 'InstanceQuota', description: 'A resource budget.' },
)

export type InstanceQuota = Static<typeof InstanceQuotaSchema>

export const IntakeVlanAttachmentSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Identifier of the VLAN attachment.' })),
    pairingKey: Type.Optional(Type.String({ description: 'Attachment pairing key.' })),
  },
  { ref: 'IntakeVlanAttachment', description: 'A GCP vlan attachment.' },
)

export type IntakeVlanAttachment = Static<typeof IntakeVlanAttachmentSchema>

export const ListInstancesResponseSchema = Type.Object(
  {
    instances: Type.Optional(Type.Array(InstanceSchema, { description: 'The list of servers.' })),
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token identifying a page of results from the server.' }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListInstancesResponse', description: 'Response message for the list of servers.' },
)

export type ListInstancesResponse = Static<typeof ListInstancesResponseSchema>

export const LocationSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description: 'The canonical id for this location. For example: `"us-east1"`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata. For example the available capacity at the given location.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { ref: 'Location', description: 'A resource that represents Google Cloud Platform location.' },
)

export type Location = Static<typeof LocationSchema>

export const ListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
  },
  {
    ref: 'ListLocationsResponse',
    description: 'The response message for Locations.ListLocations.',
  },
)

export type ListLocationsResponse = Static<typeof ListLocationsResponseSchema>

export const ListLunsResponseSchema = Type.Object(
  {
    luns: Type.Optional(Type.Array(LunSchema, { description: 'The list of luns.' })),
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token identifying a page of results from the server.' }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  {
    ref: 'ListLunsResponse',
    description: 'Response message containing the list of storage volume luns.',
  },
)

export type ListLunsResponse = Static<typeof ListLunsResponseSchema>

export const NetworkUsageSchema = Type.Object(
  {
    network: Type.Optional(NetworkSchema),
    usedIps: Type.Optional(
      Type.Array(Type.String(), { description: 'All used IP addresses in this network.' }),
    ),
  },
  { ref: 'NetworkUsage', description: 'Network with all used IP addresses.' },
)

export type NetworkUsage = Static<typeof NetworkUsageSchema>

export const ListNetworkUsageResponseSchema = Type.Object(
  {
    networks: Type.Optional(Type.Array(NetworkUsageSchema, { description: 'Networks with IPs.' })),
  },
  { ref: 'ListNetworkUsageResponse', description: 'Response with Networks with IPs' },
)

export type ListNetworkUsageResponse = Static<typeof ListNetworkUsageResponseSchema>

export const ListNetworksResponseSchema = Type.Object(
  {
    networks: Type.Optional(Type.Array(NetworkSchema, { description: 'The list of networks.' })),
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token identifying a page of results from the server.' }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListNetworksResponse', description: 'Response message containing the list of networks.' },
)

export type ListNetworksResponse = Static<typeof ListNetworksResponseSchema>

export const NfsShareSchema = Type.Object(
  {
    allowedClients: Type.Optional(
      Type.Array(AllowedClientSchema, { description: 'List of allowed access points.' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Output only. An identifier for the NFS share, generated by the backend. This is the same value as nfs_share_id and will replace it in the future.',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Labels as key value pairs.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Immutable. The name of the NFS share.' })),
    nfsShareId: Type.Optional(
      Type.String({
        description:
          'Output only. An identifier for the NFS share, generated by the backend. This field will be deprecated in the future, use `id` instead.',
        readOnly: true,
      }),
    ),
    requestedSizeGib: Type.Optional(Type.String({ description: 'The requested size, in GiB.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PROVISIONED'),
          Type.Literal('CREATING'),
          Type.Literal('UPDATING'),
          Type.Literal('DELETING'),
        ],
        { description: 'Output only. The state of the NFS share.', readOnly: true },
      ),
    ),
    storageType: Type.Optional(
      Type.Union(
        [Type.Literal('STORAGE_TYPE_UNSPECIFIED'), Type.Literal('SSD'), Type.Literal('HDD')],
        { description: 'Immutable. The storage type of the underlying volume.' },
      ),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Output only. The underlying volume of the share. Created automatically during provisioning.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'NfsShare', description: 'An NFS share.' },
)

export type NfsShare = Static<typeof NfsShareSchema>

export const ListNfsSharesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token identifying a page of results from the server.' }),
    ),
    nfsShares: Type.Optional(
      Type.Array(NfsShareSchema, { description: 'The list of NFS shares.' }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  {
    ref: 'ListNfsSharesResponse',
    description: 'Response message containing the list of NFS shares.',
  },
)

export type ListNfsSharesResponse = Static<typeof ListNfsSharesResponseSchema>

export const ProvisioningQuotaSchema = Type.Object(
  {
    assetType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ASSET_TYPE_UNSPECIFIED'),
          Type.Literal('ASSET_TYPE_SERVER'),
          Type.Literal('ASSET_TYPE_STORAGE'),
          Type.Literal('ASSET_TYPE_NETWORK'),
        ],
        { description: 'The asset type of this provisioning quota.' },
      ),
    ),
    availableCount: Type.Optional(
      Type.Integer({ description: 'The available count of the provisioning quota.' }),
    ),
    gcpService: Type.Optional(
      Type.String({ description: 'The gcp service of the provisioning quota.' }),
    ),
    instanceQuota: Type.Optional(InstanceQuotaSchema),
    location: Type.Optional(
      Type.String({ description: 'The specific location of the provisioining quota.' }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The name of the provisioning quota.',
        readOnly: true,
      }),
    ),
    networkBandwidth: Type.Optional(Type.String({ description: 'Network bandwidth, Gbps' })),
    serverCount: Type.Optional(Type.String({ description: 'Server count.' })),
    storageGib: Type.Optional(Type.String({ description: 'Storage size (GB).' })),
  },
  { ref: 'ProvisioningQuota', description: 'A provisioning quota for a given project.' },
)

export type ProvisioningQuota = Static<typeof ProvisioningQuotaSchema>

export const ListProvisioningQuotasResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    provisioningQuotas: Type.Optional(
      Type.Array(ProvisioningQuotaSchema, {
        description: 'The provisioning quotas registered in this project.',
      }),
    ),
  },
  {
    ref: 'ListProvisioningQuotasResponse',
    description: 'Response message for the list of provisioning quotas.',
  },
)

export type ListProvisioningQuotasResponse = Static<typeof ListProvisioningQuotasResponseSchema>

export const SSHKeySchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The name of this SSH key. Currently, the only valid value for the location is "global".',
        readOnly: true,
      }),
    ),
    publicKey: Type.Optional(
      Type.String({
        description: 'The public SSH key. This must be in OpenSSH .authorized_keys format.',
      }),
    ),
  },
  {
    ref: 'SSHKey',
    description: 'An SSH key, used for authorizing with the interactive serial console feature.',
  },
)

export type SSHKey = Static<typeof SSHKeySchema>

export const ListSSHKeysResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    sshKeys: Type.Optional(
      Type.Array(SSHKeySchema, { description: 'The SSH keys registered in the project.' }),
    ),
  },
  { ref: 'ListSSHKeysResponse', description: 'Message for response of ListSSHKeys.' },
)

export type ListSSHKeysResponse = Static<typeof ListSSHKeysResponseSchema>

export const VolumeSnapshotSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The creation time of the snapshot.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the snapshot.' })),
    id: Type.Optional(
      Type.String({
        description: 'Output only. An identifier for the snapshot, generated by the backend.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the snapshot.' })),
    storageVolume: Type.Optional(
      Type.String({
        description: 'Output only. The name of the volume which this snapshot belongs to.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('SNAPSHOT_TYPE_UNSPECIFIED'),
          Type.Literal('AD_HOC'),
          Type.Literal('SCHEDULED'),
        ],
        {
          description:
            'Output only. The type of the snapshot which indicates whether it was scheduled or manual/ad-hoc.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'VolumeSnapshot',
    description: 'A snapshot of a volume. Only boot volumes can have snapshots.',
  },
)

export type VolumeSnapshot = Static<typeof VolumeSnapshotSchema>

export const ListVolumeSnapshotsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token identifying a page of results from the server.' }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
    volumeSnapshots: Type.Optional(
      Type.Array(VolumeSnapshotSchema, { description: 'The list of snapshots.' }),
    ),
  },
  {
    ref: 'ListVolumeSnapshotsResponse',
    description: 'Response message containing the list of volume snapshots.',
  },
)

export type ListVolumeSnapshotsResponse = Static<typeof ListVolumeSnapshotsResponseSchema>

export const ListVolumesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token identifying a page of results from the server.' }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
    volumes: Type.Optional(
      Type.Array(VolumeSchema, { description: 'The list of storage volumes.' }),
    ),
  },
  {
    ref: 'ListVolumesResponse',
    description: 'Response message containing the list of storage volumes.',
  },
)

export type ListVolumesResponse = Static<typeof ListVolumesResponseSchema>

export const LunRangeSchema = Type.Object(
  {
    quantity: Type.Optional(Type.Integer({ description: 'Number of LUNs to create.' })),
    sizeGb: Type.Optional(Type.Integer({ description: 'The requested size of each LUN, in GB.' })),
  },
  { ref: 'LunRange', description: 'A LUN(Logical Unit Number) range.' },
)

export type LunRange = Static<typeof LunRangeSchema>

export const NetworkConfigSchema = Type.Object(
  {
    bandwidth: Type.Optional(
      Type.Union(
        [
          Type.Literal('BANDWIDTH_UNSPECIFIED'),
          Type.Literal('BW_1_GBPS'),
          Type.Literal('BW_2_GBPS'),
          Type.Literal('BW_5_GBPS'),
          Type.Literal('BW_10_GBPS'),
        ],
        { description: 'Interconnect bandwidth. Set only when type is CLIENT.' },
      ),
    ),
    cidr: Type.Optional(Type.String({ description: 'CIDR range of the network.' })),
    gcpService: Type.Optional(
      Type.String({
        description:
          'The GCP service of the network. Available gcp_service are in https://cloud.google.com/bare-metal/docs/bms-planning.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'A transient unique identifier to identify a volume within an ProvisioningConfig request.',
      }),
    ),
    jumboFramesEnabled: Type.Optional(
      Type.Boolean({ description: 'The JumboFramesEnabled option for customer to set.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. The name of the network config.', readOnly: true }),
    ),
    serviceCidr: Type.Optional(
      Type.Union(
        [
          Type.Literal('SERVICE_CIDR_UNSPECIFIED'),
          Type.Literal('DISABLED'),
          Type.Literal('HIGH_26'),
          Type.Literal('HIGH_27'),
          Type.Literal('HIGH_28'),
        ],
        { description: 'Service CIDR, if any.' },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('CLIENT'), Type.Literal('PRIVATE')],
        { description: 'The type of this network, either Client or Private.' },
      ),
    ),
    userNote: Type.Optional(
      Type.String({
        description:
          'User note field, it can be used by customers to add additional information for the BMS Ops team .',
      }),
    ),
    vlanAttachments: Type.Optional(
      Type.Array(IntakeVlanAttachmentSchema, {
        description:
          'List of VLAN attachments. As of now there are always 2 attachments, but it is going to change in the future (multi vlan).',
      }),
    ),
    vlanSameProject: Type.Optional(
      Type.Boolean({
        description: 'Whether the VLAN attachment pair is located in the same project.',
      }),
    ),
  },
  { ref: 'NetworkConfig', description: 'Configuration parameters for a new network.' },
)

export type NetworkConfig = Static<typeof NetworkConfigSchema>

export const NfsExportSchema = Type.Object(
  {
    allowDev: Type.Optional(
      Type.Boolean({ description: 'Allow dev flag in NfsShare AllowedClientsRequest.' }),
    ),
    allowSuid: Type.Optional(Type.Boolean({ description: 'Allow the setuid flag.' })),
    cidr: Type.Optional(Type.String({ description: 'A CIDR range.' })),
    machineId: Type.Optional(
      Type.String({
        description:
          'Either a single machine, identified by an ID, or a comma-separated list of machine IDs.',
      }),
    ),
    networkId: Type.Optional(Type.String({ description: 'Network to use to publish the export.' })),
    noRootSquash: Type.Optional(
      Type.Boolean({
        description:
          'Disable root squashing, which is a feature of NFS. Root squash is a special mapping of the remote superuser (root) identity when using identity authentication.',
      }),
    ),
    permissions: Type.Optional(
      Type.Union(
        [
          Type.Literal('PERMISSIONS_UNSPECIFIED'),
          Type.Literal('READ_ONLY'),
          Type.Literal('READ_WRITE'),
        ],
        { description: 'Export permissions.' },
      ),
    ),
  },
  { ref: 'NfsExport', description: 'A NFS export entry.' },
)

export type NfsExport = Static<typeof NfsExportSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const VolumeConfigSchema = Type.Object(
  {
    gcpService: Type.Optional(
      Type.String({
        description:
          'The GCP service of the storage volume. Available gcp_service are in https://cloud.google.com/bare-metal/docs/bms-planning.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'A transient unique identifier to identify a volume within an ProvisioningConfig request.',
      }),
    ),
    lunRanges: Type.Optional(
      Type.Array(LunRangeSchema, {
        description: 'LUN ranges to be configured. Set only when protocol is PROTOCOL_FC.',
      }),
    ),
    machineIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Machine ids connected to this volume. Set only when protocol is PROTOCOL_FC.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. The name of the volume config.', readOnly: true }),
    ),
    nfsExports: Type.Optional(
      Type.Array(NfsExportSchema, {
        description: 'NFS exports. Set only when protocol is PROTOCOL_NFS.',
      }),
    ),
    performanceTier: Type.Optional(
      Type.Union(
        [
          Type.Literal('VOLUME_PERFORMANCE_TIER_UNSPECIFIED'),
          Type.Literal('VOLUME_PERFORMANCE_TIER_SHARED'),
          Type.Literal('VOLUME_PERFORMANCE_TIER_ASSIGNED'),
          Type.Literal('VOLUME_PERFORMANCE_TIER_HT'),
        ],
        { description: 'Performance tier of the Volume. Default is SHARED.' },
      ),
    ),
    protocol: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROTOCOL_UNSPECIFIED'),
          Type.Literal('PROTOCOL_FC'),
          Type.Literal('PROTOCOL_NFS'),
        ],
        { description: 'Volume protocol.' },
      ),
    ),
    sizeGb: Type.Optional(
      Type.Integer({ description: 'The requested size of this volume, in GB.' }),
    ),
    snapshotsEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether snapshots should be enabled.' }),
    ),
    storageAggregatePool: Type.Optional(
      Type.String({
        description:
          'Input only. Name of the storage aggregate pool to allocate the volume in. Can be used only for VOLUME_PERFORMANCE_TIER_ASSIGNED volumes.',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('FLASH'), Type.Literal('DISK')], {
        description: 'The type of this Volume.',
      }),
    ),
    userNote: Type.Optional(
      Type.String({
        description:
          'User note field, it can be used by customers to add additional information for the BMS Ops team .',
      }),
    ),
  },
  { ref: 'VolumeConfig', description: 'Configuration parameters for a new volume.' },
)

export type VolumeConfig = Static<typeof VolumeConfigSchema>

export const ProvisioningConfigSchema = Type.Object(
  {
    cloudConsoleUri: Type.Optional(
      Type.String({
        description: 'Output only. URI to Cloud Console UI view of this provisioning config.',
        readOnly: true,
      }),
    ),
    customId: Type.Optional(
      Type.String({
        description: 'Optional. The user-defined identifier of the provisioning config.',
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          'Email provided to send a confirmation with provisioning config to. Deprecated in favour of email field in request messages.',
      }),
    ),
    handoverServiceAccount: Type.Optional(
      Type.String({
        description:
          'A service account to enable customers to access instance credentials upon handover.',
      }),
    ),
    instances: Type.Optional(
      Type.Array(InstanceConfigSchema, { description: 'Instances to be created.' }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Optional. Location name of this ProvisioningConfig. It is optional only for Intake UI transition period.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The system-generated name of the provisioning config. This follows the UUID format.',
        readOnly: true,
      }),
    ),
    networks: Type.Optional(
      Type.Array(NetworkConfigSchema, { description: 'Networks to be created.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('DRAFT'),
          Type.Literal('SUBMITTED'),
          Type.Literal('PROVISIONING'),
          Type.Literal('PROVISIONED'),
          Type.Literal('VALIDATED'),
          Type.Literal('CANCELLED'),
          Type.Literal('FAILED'),
        ],
        { description: 'Output only. State of ProvisioningConfig.', readOnly: true },
      ),
    ),
    statusMessage: Type.Optional(
      Type.String({ description: 'Optional status messages associated with the FAILED state.' }),
    ),
    ticketId: Type.Optional(
      Type.String({ description: 'A generated ticket id to track provisioning request.' }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. Last update timestamp.', readOnly: true }),
    ),
    volumes: Type.Optional(
      Type.Array(VolumeConfigSchema, { description: 'Volumes to be created.' }),
    ),
    vpcScEnabled: Type.Optional(
      Type.Boolean({ description: 'If true, VPC SC is enabled for the cluster.' }),
    ),
  },
  { ref: 'ProvisioningConfig', description: 'A provisioning configuration.' },
)

export type ProvisioningConfig = Static<typeof ProvisioningConfigSchema>

export const RenameInstanceRequestSchema = Type.Object(
  {
    newInstanceId: Type.Optional(
      Type.String({ description: 'Required. The new `id` of the instance.' }),
    ),
  },
  { ref: 'RenameInstanceRequest', description: 'Message requesting rename of a server.' },
)

export type RenameInstanceRequest = Static<typeof RenameInstanceRequestSchema>

export const RenameNetworkRequestSchema = Type.Object(
  {
    newNetworkId: Type.Optional(
      Type.String({ description: 'Required. The new `id` of the network.' }),
    ),
  },
  { ref: 'RenameNetworkRequest', description: 'Message requesting rename of a server.' },
)

export type RenameNetworkRequest = Static<typeof RenameNetworkRequestSchema>

export const RenameNfsShareRequestSchema = Type.Object(
  {
    newNfsshareId: Type.Optional(
      Type.String({ description: 'Required. The new `id` of the nfsshare.' }),
    ),
  },
  { ref: 'RenameNfsShareRequest', description: 'Message requesting rename of a server.' },
)

export type RenameNfsShareRequest = Static<typeof RenameNfsShareRequestSchema>

export const RenameVolumeRequestSchema = Type.Object(
  {
    newVolumeId: Type.Optional(
      Type.String({ description: 'Required. The new `id` of the volume.' }),
    ),
  },
  { ref: 'RenameVolumeRequest', description: 'Message requesting rename of a server.' },
)

export type RenameVolumeRequest = Static<typeof RenameVolumeRequestSchema>

export const ResetInstanceRequestSchema = Type.Object(
  {},
  { ref: 'ResetInstanceRequest', description: 'Message requesting to reset a server.' },
)

export type ResetInstanceRequest = Static<typeof ResetInstanceRequestSchema>

export const ResizeVolumeRequestSchema = Type.Object(
  { sizeGib: Type.Optional(Type.String({ description: 'New Volume size, in GiB.' })) },
  { ref: 'ResizeVolumeRequest', description: 'Request for emergency resize Volume.' },
)

export type ResizeVolumeRequest = Static<typeof ResizeVolumeRequestSchema>

export const RestoreVolumeSnapshotRequestSchema = Type.Object(
  {},
  { ref: 'RestoreVolumeSnapshotRequest', description: 'Message for restoring a volume snapshot.' },
)

export type RestoreVolumeSnapshotRequest = Static<typeof RestoreVolumeSnapshotRequestSchema>

export const StartInstanceRequestSchema = Type.Object(
  {},
  { ref: 'StartInstanceRequest', description: 'Message requesting to start a server.' },
)

export type StartInstanceRequest = Static<typeof StartInstanceRequestSchema>

export const StopInstanceRequestSchema = Type.Object(
  {},
  { ref: 'StopInstanceRequest', description: 'Message requesting to stop a server.' },
)

export type StopInstanceRequest = Static<typeof StopInstanceRequestSchema>

export const SubmitProvisioningConfigRequestSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description: 'Optional. Email provided to send a confirmation with provisioning config to.',
      }),
    ),
    provisioningConfig: Type.Optional(ProvisioningConfigSchema),
  },
  { ref: 'SubmitProvisioningConfigRequest', description: 'Request for SubmitProvisioningConfig.' },
)

export type SubmitProvisioningConfigRequest = Static<typeof SubmitProvisioningConfigRequestSchema>

export const SubmitProvisioningConfigResponseSchema = Type.Object(
  { provisioningConfig: Type.Optional(ProvisioningConfigSchema) },
  {
    ref: 'SubmitProvisioningConfigResponse',
    description: 'Response for SubmitProvisioningConfig.',
  },
)

export type SubmitProvisioningConfigResponse = Static<typeof SubmitProvisioningConfigResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
