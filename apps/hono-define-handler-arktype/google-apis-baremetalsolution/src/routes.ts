import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AllowedClientSchema = type({
  'allowDev?': type('boolean').describe(
    'Allow dev flag. Which controls whether to allow creation of devices.',
  ),
  'allowSuid?': type('boolean').describe('Allow the setuid flag.'),
  'allowedClientsCidr?': type('string').describe(
    'The subnet of IP addresses permitted to access the share.',
  ),
  'mountPermissions?': type("'MOUNT_PERMISSIONS_UNSPECIFIED' | 'READ' | 'READ_WRITE'").describe(
    'Mount permissions.',
  ),
  'network?': type('string').describe('The network the access point sits on.'),
  'nfsPath?': type('string').describe(
    'Output only. The path to access NFS, in format shareIP:/InstanceID InstanceID is the generated ID instead of customer provided name. example like "10.0.0.0:/g123456789-nfs001"',
  ),
  'noRootSquash?': type('boolean').describe(
    'Disable root squashing, which is a feature of NFS. Root squash is a special mapping of the remote superuser (root) identity when using identity authentication.',
  ),
  'shareIp?': type('string').describe(
    "Output only. The IP address of the share on this network. Assigned automatically during provisioning based on the network's services_cidr.",
  ),
}).describe("Represents an 'access point' for the share.")

export type AllowedClient = typeof AllowedClientSchema.infer

export const DetachLunRequestSchema = type({
  'lun?': type('string').describe('Required. Name of the Lun to detach.'),
  'skipReboot?': type('boolean').describe(
    'If true, performs lun unmapping without instance reboot.',
  ),
}).describe('Message for detach specific LUN from an Instance.')

export type DetachLunRequest = typeof DetachLunRequestSchema.infer

export const DisableInteractiveSerialConsoleRequestSchema = type({}).describe(
  'Message for disabling the interactive serial console on an instance.',
)

export type DisableInteractiveSerialConsoleRequest =
  typeof DisableInteractiveSerialConsoleRequestSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const EnableInteractiveSerialConsoleRequestSchema = type({}).describe(
  'Message for enabling the interactive serial console on an instance.',
)

export type EnableInteractiveSerialConsoleRequest =
  typeof EnableInteractiveSerialConsoleRequestSchema.infer

export const EvictLunRequestSchema = type({}).describe(
  'Request for skip lun cooloff and delete it.',
)

export type EvictLunRequest = typeof EvictLunRequestSchema.infer

export const EvictVolumeRequestSchema = type({}).describe(
  'Request for skip volume cooloff and delete it.',
)

export type EvictVolumeRequest = typeof EvictVolumeRequestSchema.infer

export const GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterfaceSchema = type({
  'name?': type('string').describe(
    'Interface name. This is not a globally unique identifier. Name is unique only inside the ServerNetworkTemplate. This is of syntax or and forms part of the network template name.',
  ),
  'required?': type('boolean').describe('If true, interface must have network connected.'),
  'type?': type("'INTERFACE_TYPE_UNSPECIFIED' | 'BOND' | 'NIC'").describe('Interface type.'),
}).describe('Logical interface.')

export type GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterface =
  typeof GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterfaceSchema.infer

export const ServerNetworkTemplateSchema = type({
  'applicableInstanceTypes?': type('string[]').describe(
    'Instance types this template is applicable to.',
  ),
  'logicalInterfaces?': type(
    GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterfaceSchema,
  )
    .array()
    .describe('Logical interfaces.'),
  'name?': type('string').describe(
    'Output only. Template\'s unique name. The full resource name follows the pattern: `projects/{project}/locations/{location}/serverNetworkTemplate/{server_network_template}` Generally, the {server_network_template} follows the syntax of "bond" or "nic".',
  ),
}).describe('Network template.')

export type ServerNetworkTemplate = typeof ServerNetworkTemplateSchema.infer

export const OSImageSchema = type({
  'applicableInstanceTypes?': type('string[]').describe(
    'Instance types this image is applicable to. [Available types](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
  ),
  'code?': type('string').describe('OS Image code.'),
  'description?': type('string').describe('OS Image description.'),
  'name?': type('string').describe("Output only. OS Image's unique name."),
  'supportedNetworkTemplates?': type(ServerNetworkTemplateSchema)
    .array()
    .describe('Network templates that can be used with this OS Image.'),
}).describe('Operation System image.')

export type OSImage = typeof OSImageSchema.infer

export const FetchInstanceProvisioningSettingsResponseSchema = type({
  'images?': type(OSImageSchema).array().describe('The OS images available.'),
}).describe('Response with all provisioning settings.')

export type FetchInstanceProvisioningSettingsResponse =
  typeof FetchInstanceProvisioningSettingsResponseSchema.infer

export const LogicalNetworkInterfaceSchema = type({
  'defaultGateway?': type('boolean').describe(
    'Whether this interface is the default gateway for the instance. Only one interface can be the default gateway for the instance.',
  ),
  'id?': type('string').describe('An identifier for the `Network`, generated by the backend.'),
  'ipAddress?': type('string').describe('IP address in the network'),
  'network?': type('string').describe('Name of the network'),
  'networkType?': type("'TYPE_UNSPECIFIED' | 'CLIENT' | 'PRIVATE'").describe('Type of network.'),
}).describe('Each logical network interface is effectively a network and IP pair.')

export type LogicalNetworkInterface = typeof LogicalNetworkInterfaceSchema.infer

export const GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema = type({
  'interfaceIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the logical interface mapping to the index of the hardware bond or nic on the chosen network template. This field is deprecated.',
  ),
  'logicalNetworkInterfaces?': type(LogicalNetworkInterfaceSchema)
    .array()
    .describe('List of logical network interfaces within a logical interface.'),
  'name?': type('string').describe(
    'Interface name. This is of syntax or and forms part of the network template name.',
  ),
}).describe(
  'Each logical interface represents a logical abstraction of the underlying physical interface (for eg. bond, nic) of the instance. Each logical interface can effectively map to multiple network-IP pairs and still be mapped to one underlying physical interface.',
)

export type GoogleCloudBaremetalsolutionV2LogicalInterface =
  typeof GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema.infer

export const LunSchema = type({
  'bootLun?': type('boolean').describe('Display if this LUN is a boot LUN.'),
  'expireTime?': type('string').describe(
    'Output only. Time after which LUN will be fully deleted. It is filled only for LUNs in COOL_OFF state.',
  ),
  'id?': type('string').describe('An identifier for the LUN, generated by the backend.'),
  'instances?': type('string[]').describe('Output only. Instances this Lun is attached to.'),
  'multiprotocolType?': type("'MULTIPROTOCOL_TYPE_UNSPECIFIED' | 'LINUX'").describe(
    'The LUN multiprotocol type ensures the characteristics of the LUN are optimized for each operating system.',
  ),
  'name?': type('string').describe('Output only. The name of the LUN.'),
  'shareable?': type('boolean').describe(
    'Display if this LUN can be shared between multiple physical servers.',
  ),
  'sizeGb?': type('string').describe('The size of this LUN, in gigabytes.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CREATING' | 'UPDATING' | 'READY' | 'DELETING' | 'COOL_OFF'",
  ).describe('The state of this storage volume.'),
  'storageType?': type("'STORAGE_TYPE_UNSPECIFIED' | 'SSD' | 'HDD'").describe(
    'The storage type for this LUN.',
  ),
  'storageVolume?': type('string').describe('Display the storage volume for this LUN.'),
  'wwid?': type('string').describe('The WWID for this LUN.'),
}).describe('A storage volume logical unit number (LUN).')

export type Lun = typeof LunSchema.infer

export const NetworkMountPointSchema = type({
  'defaultGateway?': type('boolean').describe('Network should be a default gateway.'),
  'instance?': type('string').describe('Instance to attach network to.'),
  'ipAddress?': type('string').describe('Ip address of the server.'),
  'logicalInterface?': type('string').describe('Logical interface to detach from.'),
}).describe('Mount point for a network.')

export type NetworkMountPoint = typeof NetworkMountPointSchema.infer

export const NetworkAddressReservationSchema = type({
  'endAddress?': type('string').describe(
    'The last address of this reservation block, inclusive. I.e., for cases when reservations are only single addresses, end_address and start_address will be the same. Must be specified as a single IPv4 address, e.g. 10.1.2.2.',
  ),
  'note?': type('string').describe(
    'A note about this reservation, intended for human consumption.',
  ),
  'startAddress?': type('string').describe(
    'The first address of this reservation block. Must be specified as a single IPv4 address, e.g. 10.1.2.2.',
  ),
}).describe('A reservation of one or more addresses in a network.')

export type NetworkAddressReservation = typeof NetworkAddressReservationSchema.infer

export const QosPolicySchema = type({
  'bandwidthGbps?': type('number').describe('The bandwidth permitted by the QOS policy, in gbps.'),
}).describe('QOS policy parameters.')

export type QosPolicy = typeof QosPolicySchema.infer

export const VlanAttachmentSchema = type({
  'id?': type('string').describe('Immutable. The identifier of the attachment within vrf.'),
  'pairingKey?': type('string').describe('Input only. Pairing key.'),
  'peerIp?': type('string').describe('The peer IP of the attachment.'),
  'peerVlanId?': type('string').describe('The peer vlan ID of the attachment.'),
  'qosPolicy?': QosPolicySchema.describe(
    'The QOS policy applied to this VLAN attachment. This value should be preferred to using qos at vrf level.',
  ),
  'routerIp?': type('string').describe('The router IP of the attachment.'),
}).describe('VLAN attachment details.')

export type VlanAttachment = typeof VlanAttachmentSchema.infer

export const VRFSchema = type({
  'name?': type('string').describe('The name of the VRF.'),
  'qosPolicy?': QosPolicySchema.describe(
    'The QOS policy applied to this VRF. The value is only meaningful when all the vlan attachments have the same QoS. This field should not be used for new integrations, use vlan attachment level qos instead. The field is left for backward-compatibility.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'PROVISIONING' | 'PROVISIONED'").describe(
    'The possible state of VRF.',
  ),
  'vlanAttachments?': type(VlanAttachmentSchema)
    .array()
    .describe('The list of VLAN attachments for the VRF.'),
}).describe('A network VRF.')

export type VRF = typeof VRFSchema.infer

export const NetworkSchema = type({
  'cidr?': type('string').describe('The cidr of the Network.'),
  'gatewayIp?': type('string').describe('Output only. Gateway ip address.'),
  'id?': type('string').describe('An identifier for the `Network`, generated by the backend.'),
  'ipAddress?': type('string').describe('IP address configured.'),
  'jumboFramesEnabled?': type('boolean').describe(
    'Whether network uses standard frames or jumbo ones.',
  ),
  'labels?': type({ '[string]': 'string' }).describe('Labels as key value pairs.'),
  'macAddress?': type('string[]').describe('List of physical interfaces.'),
  'mountPoints?': type(NetworkMountPointSchema)
    .array()
    .describe('Input only. List of mount points to attach the network to.'),
  'name?': type('string').describe(
    'Output only. The resource name of this `Network`. Resource names are schemeless URIs that follow the conventions in https://cloud.google.com/apis/design/resource_names. Format: `projects/{project}/locations/{location}/networks/{network}`',
  ),
  'pod?': type('string').describe('Output only. Pod name.'),
  'reservations?': type(NetworkAddressReservationSchema)
    .array()
    .describe(
      'List of IP address reservations in this network. When updating this field, an error will be generated if a reservation conflicts with an IP address already allocated to a physical server.',
    ),
  'servicesCidr?': type('string').describe('IP range for reserved for services (e.g. NFS).'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'PROVISIONING' | 'PROVISIONED' | 'DEPROVISIONING' | 'UPDATING'",
  ).describe('The Network state.'),
  'type?': type("'TYPE_UNSPECIFIED' | 'CLIENT' | 'PRIVATE'").describe('The type of this network.'),
  'vlanId?': type('string').describe('The vlan id of the Network.'),
  'vrf?': VRFSchema.describe('The vrf for the Network.'),
}).describe('A Network.')

export type Network = typeof NetworkSchema.infer

export const SnapshotReservationDetailSchema = type({
  'reservedSpaceGib?': type('string').describe(
    'The space on this storage volume reserved for snapshots, shown in GiB.',
  ),
  'reservedSpacePercent?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Percent of the total Volume size reserved for snapshot copies. Enabling snapshots requires reserving 20% or more of the storage volume space for snapshots. Maximum reserved space for snapshots is 40%. Setting this field will effectively set snapshot_enabled to true.',
  ),
  'reservedSpaceRemainingGib?': type('string').describe(
    "The amount, in GiB, of available space in this storage volume's reserved snapshot space.",
  ),
  'reservedSpaceUsedPercent?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The percent of snapshot space on this storage volume actually being used by the snapshot copies. This value might be higher than 100% if the snapshot copies have overflowed into the data portion of the storage volume.',
  ),
}).describe('Details about snapshot space reservation and usage on the storage volume.')

export type SnapshotReservationDetail = typeof SnapshotReservationDetailSchema.infer

export const VolumeSchema = type({
  'attached?': type('boolean').describe(
    'Output only. Is the Volume attached at at least one instance. This field is a lightweight counterpart of `instances` field. It is filled in List responses as well.',
  ),
  'autoGrownSizeGib?': type('string').describe(
    'The size, in GiB, that this storage volume has expanded as a result of an auto grow policy. In the absence of auto-grow, the value is 0.',
  ),
  'bootVolume?': type('boolean').describe(
    'Output only. Whether this volume is a boot volume. A boot volume is one which contains a boot LUN.',
  ),
  'currentSizeGib?': type('string').describe(
    'The current size of this storage volume, in GiB, including space reserved for snapshots. This size might be different than the requested size if the storage volume has been configured with auto grow or auto shrink.',
  ),
  'emergencySizeGib?': type('string').describe(
    'Additional emergency size that was requested for this Volume, in GiB. current_size_gib includes this value.',
  ),
  'expireTime?': type('string').describe(
    'Output only. Time after which volume will be fully deleted. It is filled only for volumes in COOLOFF state.',
  ),
  'id?': type('string').describe('An identifier for the `Volume`, generated by the backend.'),
  'instances?': type('string[]').describe(
    'Output only. Instances this Volume is attached to. This field is set only in Get requests.',
  ),
  'labels?': type({ '[string]': 'string' }).describe('Labels as key value pairs.'),
  'maxSizeGib?': type('string').describe(
    'Maximum size volume can be expanded to in case of evergency, in GiB.',
  ),
  'name?': type('string').describe(
    'Output only. The resource name of this `Volume`. Resource names are schemeless URIs that follow the conventions in https://cloud.google.com/apis/design/resource_names. Format: `projects/{project}/locations/{location}/volumes/{volume}`',
  ),
  'notes?': type('string').describe(
    'Input only. User-specified notes for new Volume. Used to provision Volumes that require manual intervention.',
  ),
  'originallyRequestedSizeGib?': type('string').describe('Originally requested size, in GiB.'),
  'performanceTier?': type(
    "'VOLUME_PERFORMANCE_TIER_UNSPECIFIED' | 'VOLUME_PERFORMANCE_TIER_SHARED' | 'VOLUME_PERFORMANCE_TIER_ASSIGNED' | 'VOLUME_PERFORMANCE_TIER_HT'",
  ).describe('Immutable. Performance tier of the Volume. Default is SHARED.'),
  'pod?': type('string').describe('Immutable. Pod name.'),
  'protocol?': type("'PROTOCOL_UNSPECIFIED' | 'FIBRE_CHANNEL' | 'NFS'").describe(
    'Output only. Storage protocol for the Volume.',
  ),
  'remainingSpaceGib?': type('string').describe(
    'The space remaining in the storage volume for new LUNs, in GiB, excluding space reserved for snapshots.',
  ),
  'requestedSizeGib?': type('string').describe(
    'The requested size of this storage volume, in GiB.',
  ),
  'snapshotAutoDeleteBehavior?': type(
    "'SNAPSHOT_AUTO_DELETE_BEHAVIOR_UNSPECIFIED' | 'DISABLED' | 'OLDEST_FIRST' | 'NEWEST_FIRST'",
  ).describe('The behavior to use when snapshot reserved space is full.'),
  'snapshotEnabled?': type('boolean').describe('Whether snapshots are enabled.'),
  'snapshotReservationDetail?': SnapshotReservationDetailSchema.describe(
    'Details about snapshot space reservation and usage on the storage volume.',
  ),
  'snapshotSchedulePolicy?': type('string').describe(
    'The name of the snapshot schedule policy in use for this volume, if any.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CREATING' | 'READY' | 'DELETING' | 'UPDATING' | 'COOL_OFF'",
  ).describe('The state of this storage volume.'),
  'storageAggregatePool?': type('string').describe(
    'Input only. Name of the storage aggregate pool to allocate the volume in. Can be used only for VOLUME_PERFORMANCE_TIER_ASSIGNED volumes.',
  ),
  'storageType?': type("'STORAGE_TYPE_UNSPECIFIED' | 'SSD' | 'HDD'").describe(
    'The storage type for this volume.',
  ),
  'workloadProfile?': type("'WORKLOAD_PROFILE_UNSPECIFIED' | 'GENERIC' | 'HANA'").describe(
    'The workload profile for the volume.',
  ),
}).describe('A storage volume.')

export type Volume = typeof VolumeSchema.infer

export const InstanceSchema = type({
  'createTime?': type('string').describe('Output only. Create a time stamp.'),
  'firmwareVersion?': type('string').describe(
    'Output only. The firmware version for the instance.',
  ),
  'hyperthreadingEnabled?': type('boolean').describe(
    'True if you enable hyperthreading for the server, otherwise false. The default value is false.',
  ),
  'id?': type('string').describe(
    'Output only. An identifier for the `Instance`, generated by the backend.',
  ),
  'interactiveSerialConsoleEnabled?': type('boolean').describe(
    'Output only. True if the interactive serial console feature is enabled for the instance, false otherwise. The default value is false.',
  ),
  'labels?': type({ '[string]': 'string' }).describe('Labels as key value pairs.'),
  'logicalInterfaces?': type(GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema)
    .array()
    .describe(
      'List of logical interfaces for the instance. The number of logical interfaces will be the same as number of hardware bond/nic on the chosen network template. For the non-multivlan configurations (for eg, existing servers) that use existing default network template (bondaa-bondaa), both the Instance.networks field and the Instance.logical_interfaces fields will be filled to ensure backward compatibility. For the others, only Instance.logical_interfaces will be filled.',
    ),
  'loginInfo?': type('string').describe('Output only. Text field about info for logging in.'),
  'luns?': type(LunSchema).array().describe('Immutable. List of LUNs associated with this server.'),
  'machineType?': type('string').describe(
    'Immutable. The server type. [Available server types](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
  ),
  'name?': type('string').describe(
    'Immutable. The resource name of this `Instance`. Resource names are schemeless URIs that follow the conventions in https://cloud.google.com/apis/design/resource_names. Format: `projects/{project}/locations/{location}/instances/{instance}`',
  ),
  'networkTemplate?': type('string').describe(
    'Instance network template name. For eg, bondaa-bondaa, bondab-nic, etc. Generally, the template name follows the syntax of "bond" or "nic".',
  ),
  'networks?': type(NetworkSchema)
    .array()
    .describe('Output only. List of networks associated with this server.'),
  'osImage?': type('string').describe('The OS image currently installed on the server.'),
  'pod?': type('string').describe(
    'Immutable. Pod name. Pod is an independent part of infrastructure. Instance can be connected to the assets (networks, volumes) allocated in the same pod only.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'PROVISIONING' | 'RUNNING' | 'DELETED' | 'UPDATING' | 'STARTING' | 'STOPPING' | 'SHUTDOWN'",
  ).describe('Output only. The state of the server.'),
  'updateTime?': type('string').describe('Output only. Update a time stamp.'),
  'volumes?': type(VolumeSchema)
    .array()
    .describe(
      "Input only. List of Volumes to attach to this Instance on creation. This field won't be populated in Get/List responses.",
    ),
  'workloadProfile?': type(
    "'WORKLOAD_PROFILE_UNSPECIFIED' | 'WORKLOAD_PROFILE_GENERIC' | 'WORKLOAD_PROFILE_HANA'",
  ).describe('The workload profile for the instance.'),
}).describe('A server.')

export type Instance = typeof InstanceSchema.infer

export const NetworkAddressSchema = type({
  'address?': type('string').describe('IPv4 address to be assigned to the server.'),
  'existingNetworkId?': type('string').describe('Name of the existing network to use.'),
  'networkId?': type('string').describe(
    'Id of the network to use, within the same ProvisioningConfig request.',
  ),
}).describe('A network.')

export type NetworkAddress = typeof NetworkAddressSchema.infer

export const InstanceConfigSchema = type({
  'accountNetworksEnabled?': type('boolean').describe(
    'If true networks can be from different projects of the same vendor account.',
  ),
  'clientNetwork?': NetworkAddressSchema.describe(
    'Client network address. Filled if InstanceConfig.multivlan_config is false.',
  ),
  'hyperthreading?': type('boolean').describe(
    'Whether the instance should be provisioned with Hyperthreading enabled.',
  ),
  'id?': type('string').describe(
    'A transient unique identifier to idenfity an instance within an ProvisioningConfig request.',
  ),
  'instanceType?': type('string').describe(
    'Instance type. [Available types](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
  ),
  'logicalInterfaces?': type(GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema)
    .array()
    .describe(
      'List of logical interfaces for the instance. The number of logical interfaces will be the same as number of hardware bond/nic on the chosen network template. Filled if InstanceConfig.multivlan_config is true.',
    ),
  'name?': type('string').describe('Output only. The name of the instance config.'),
  'networkConfig?': type("'NETWORKCONFIG_UNSPECIFIED' | 'SINGLE_VLAN' | 'MULTI_VLAN'").describe(
    'The type of network configuration on the instance.',
  ),
  'networkTemplate?': type('string').describe(
    'Server network template name. Filled if InstanceConfig.multivlan_config is true.',
  ),
  'osImage?': type('string').describe(
    'OS image to initialize the instance. [Available images](https://cloud.google.com/bare-metal/docs/bms-planning#server_configurations)',
  ),
  'privateNetwork?': NetworkAddressSchema.describe(
    'Private network address, if any. Filled if InstanceConfig.multivlan_config is false.',
  ),
  'userNote?': type('string').describe(
    'User note field, it can be used by customers to add additional information for the BMS Ops team .',
  ),
}).describe('Configuration parameters for a new instance.')

export type InstanceConfig = typeof InstanceConfigSchema.infer

export const InstanceQuotaSchema = type({
  'availableMachineCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of machines than can be created for the given location and instance_type.'),
  'gcpService?': type('string').describe('The gcp service of the provisioning quota.'),
  'instanceType?': type('string').describe('Instance type. Deprecated: use gcp_service.'),
  'location?': type('string').describe('Location where the quota applies.'),
  'name?': type('string').describe('Output only. The name of the instance quota.'),
}).describe('A resource budget.')

export type InstanceQuota = typeof InstanceQuotaSchema.infer

export const IntakeVlanAttachmentSchema = type({
  'id?': type('string').describe('Identifier of the VLAN attachment.'),
  'pairingKey?': type('string').describe('Attachment pairing key.'),
}).describe('A GCP vlan attachment.')

export type IntakeVlanAttachment = typeof IntakeVlanAttachmentSchema.infer

export const ListInstancesResponseSchema = type({
  'instances?': type(InstanceSchema).array().describe('The list of servers.'),
  'nextPageToken?': type('string').describe(
    'A token identifying a page of results from the server.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response message for the list of servers.')

export type ListInstancesResponse = typeof ListInstancesResponseSchema.infer

export const LocationSchema = type({
  'displayName?': type('string').describe(
    'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
  ),
  'locationId?': type('string').describe(
    'The canonical id for this location. For example: `"us-east1"`.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata. For example the available capacity at the given location.',
  ),
  'name?': type('string').describe(
    'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
  ),
}).describe('A resource that represents Google Cloud Platform location.')

export type Location = typeof LocationSchema.infer

export const ListLocationsResponseSchema = type({
  'locations?': type(LocationSchema)
    .array()
    .describe('A list of locations that matches the specified filter in the request.'),
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
}).describe('The response message for Locations.ListLocations.')

export type ListLocationsResponse = typeof ListLocationsResponseSchema.infer

export const ListLunsResponseSchema = type({
  'luns?': type(LunSchema).array().describe('The list of luns.'),
  'nextPageToken?': type('string').describe(
    'A token identifying a page of results from the server.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response message containing the list of storage volume luns.')

export type ListLunsResponse = typeof ListLunsResponseSchema.infer

export const NetworkUsageSchema = type({
  'network?': NetworkSchema.describe('Network.'),
  'usedIps?': type('string[]').describe('All used IP addresses in this network.'),
}).describe('Network with all used IP addresses.')

export type NetworkUsage = typeof NetworkUsageSchema.infer

export const ListNetworkUsageResponseSchema = type({
  'networks?': type(NetworkUsageSchema).array().describe('Networks with IPs.'),
}).describe('Response with Networks with IPs')

export type ListNetworkUsageResponse = typeof ListNetworkUsageResponseSchema.infer

export const ListNetworksResponseSchema = type({
  'networks?': type(NetworkSchema).array().describe('The list of networks.'),
  'nextPageToken?': type('string').describe(
    'A token identifying a page of results from the server.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response message containing the list of networks.')

export type ListNetworksResponse = typeof ListNetworksResponseSchema.infer

export const NfsShareSchema = type({
  'allowedClients?': type(AllowedClientSchema).array().describe('List of allowed access points.'),
  'id?': type('string').describe(
    'Output only. An identifier for the NFS share, generated by the backend. This is the same value as nfs_share_id and will replace it in the future.',
  ),
  'labels?': type({ '[string]': 'string' }).describe('Labels as key value pairs.'),
  'name?': type('string').describe('Immutable. The name of the NFS share.'),
  'nfsShareId?': type('string').describe(
    'Output only. An identifier for the NFS share, generated by the backend. This field will be deprecated in the future, use `id` instead.',
  ),
  'requestedSizeGib?': type('string').describe('The requested size, in GiB.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'PROVISIONED' | 'CREATING' | 'UPDATING' | 'DELETING'",
  ).describe('Output only. The state of the NFS share.'),
  'storageType?': type("'STORAGE_TYPE_UNSPECIFIED' | 'SSD' | 'HDD'").describe(
    'Immutable. The storage type of the underlying volume.',
  ),
  'volume?': type('string').describe(
    'Output only. The underlying volume of the share. Created automatically during provisioning.',
  ),
}).describe('An NFS share.')

export type NfsShare = typeof NfsShareSchema.infer

export const ListNfsSharesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token identifying a page of results from the server.',
  ),
  'nfsShares?': type(NfsShareSchema).array().describe('The list of NFS shares.'),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response message containing the list of NFS shares.')

export type ListNfsSharesResponse = typeof ListNfsSharesResponseSchema.infer

export const ProvisioningQuotaSchema = type({
  'assetType?': type(
    "'ASSET_TYPE_UNSPECIFIED' | 'ASSET_TYPE_SERVER' | 'ASSET_TYPE_STORAGE' | 'ASSET_TYPE_NETWORK'",
  ).describe('The asset type of this provisioning quota.'),
  'availableCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The available count of the provisioning quota.',
  ),
  'gcpService?': type('string').describe('The gcp service of the provisioning quota.'),
  'instanceQuota?': InstanceQuotaSchema.describe('Instance quota.'),
  'location?': type('string').describe('The specific location of the provisioining quota.'),
  'name?': type('string').describe('Output only. The name of the provisioning quota.'),
  'networkBandwidth?': type('string').describe('Network bandwidth, Gbps'),
  'serverCount?': type('string').describe('Server count.'),
  'storageGib?': type('string').describe('Storage size (GB).'),
}).describe('A provisioning quota for a given project.')

export type ProvisioningQuota = typeof ProvisioningQuotaSchema.infer

export const ListProvisioningQuotasResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'provisioningQuotas?': type(ProvisioningQuotaSchema)
    .array()
    .describe('The provisioning quotas registered in this project.'),
}).describe('Response message for the list of provisioning quotas.')

export type ListProvisioningQuotasResponse = typeof ListProvisioningQuotasResponseSchema.infer

export const SSHKeySchema = type({
  'name?': type('string').describe(
    'Output only. The name of this SSH key. Currently, the only valid value for the location is "global".',
  ),
  'publicKey?': type('string').describe(
    'The public SSH key. This must be in OpenSSH .authorized_keys format.',
  ),
}).describe('An SSH key, used for authorizing with the interactive serial console feature.')

export type SSHKey = typeof SSHKeySchema.infer

export const ListSSHKeysResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'sshKeys?': type(SSHKeySchema).array().describe('The SSH keys registered in the project.'),
}).describe('Message for response of ListSSHKeys.')

export type ListSSHKeysResponse = typeof ListSSHKeysResponseSchema.infer

export const VolumeSnapshotSchema = type({
  'createTime?': type('string').describe('Output only. The creation time of the snapshot.'),
  'description?': type('string').describe('The description of the snapshot.'),
  'id?': type('string').describe(
    'Output only. An identifier for the snapshot, generated by the backend.',
  ),
  'name?': type('string').describe('The name of the snapshot.'),
  'storageVolume?': type('string').describe(
    'Output only. The name of the volume which this snapshot belongs to.',
  ),
  'type?': type("'SNAPSHOT_TYPE_UNSPECIFIED' | 'AD_HOC' | 'SCHEDULED'").describe(
    'Output only. The type of the snapshot which indicates whether it was scheduled or manual/ad-hoc.',
  ),
}).describe('A snapshot of a volume. Only boot volumes can have snapshots.')

export type VolumeSnapshot = typeof VolumeSnapshotSchema.infer

export const ListVolumeSnapshotsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token identifying a page of results from the server.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
  'volumeSnapshots?': type(VolumeSnapshotSchema).array().describe('The list of snapshots.'),
}).describe('Response message containing the list of volume snapshots.')

export type ListVolumeSnapshotsResponse = typeof ListVolumeSnapshotsResponseSchema.infer

export const ListVolumesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token identifying a page of results from the server.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
  'volumes?': type(VolumeSchema).array().describe('The list of storage volumes.'),
}).describe('Response message containing the list of storage volumes.')

export type ListVolumesResponse = typeof ListVolumesResponseSchema.infer

export const LunRangeSchema = type({
  'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of LUNs to create.',
  ),
  'sizeGb?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The requested size of each LUN, in GB.',
  ),
}).describe('A LUN(Logical Unit Number) range.')

export type LunRange = typeof LunRangeSchema.infer

export const NetworkConfigSchema = type({
  'bandwidth?': type(
    "'BANDWIDTH_UNSPECIFIED' | 'BW_1_GBPS' | 'BW_2_GBPS' | 'BW_5_GBPS' | 'BW_10_GBPS'",
  ).describe('Interconnect bandwidth. Set only when type is CLIENT.'),
  'cidr?': type('string').describe('CIDR range of the network.'),
  'gcpService?': type('string').describe(
    'The GCP service of the network. Available gcp_service are in https://cloud.google.com/bare-metal/docs/bms-planning.',
  ),
  'id?': type('string').describe(
    'A transient unique identifier to identify a volume within an ProvisioningConfig request.',
  ),
  'jumboFramesEnabled?': type('boolean').describe(
    'The JumboFramesEnabled option for customer to set.',
  ),
  'name?': type('string').describe('Output only. The name of the network config.'),
  'serviceCidr?': type(
    "'SERVICE_CIDR_UNSPECIFIED' | 'DISABLED' | 'HIGH_26' | 'HIGH_27' | 'HIGH_28'",
  ).describe('Service CIDR, if any.'),
  'type?': type("'TYPE_UNSPECIFIED' | 'CLIENT' | 'PRIVATE'").describe(
    'The type of this network, either Client or Private.',
  ),
  'userNote?': type('string').describe(
    'User note field, it can be used by customers to add additional information for the BMS Ops team .',
  ),
  'vlanAttachments?': type(IntakeVlanAttachmentSchema)
    .array()
    .describe(
      'List of VLAN attachments. As of now there are always 2 attachments, but it is going to change in the future (multi vlan).',
    ),
  'vlanSameProject?': type('boolean').describe(
    'Whether the VLAN attachment pair is located in the same project.',
  ),
}).describe('Configuration parameters for a new network.')

export type NetworkConfig = typeof NetworkConfigSchema.infer

export const NfsExportSchema = type({
  'allowDev?': type('boolean').describe('Allow dev flag in NfsShare AllowedClientsRequest.'),
  'allowSuid?': type('boolean').describe('Allow the setuid flag.'),
  'cidr?': type('string').describe('A CIDR range.'),
  'machineId?': type('string').describe(
    'Either a single machine, identified by an ID, or a comma-separated list of machine IDs.',
  ),
  'networkId?': type('string').describe('Network to use to publish the export.'),
  'noRootSquash?': type('boolean').describe(
    'Disable root squashing, which is a feature of NFS. Root squash is a special mapping of the remote superuser (root) identity when using identity authentication.',
  ),
  'permissions?': type("'PERMISSIONS_UNSPECIFIED' | 'READ_ONLY' | 'READ_WRITE'").describe(
    'Export permissions.',
  ),
}).describe('A NFS export entry.')

export type NfsExport = typeof NfsExportSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const VolumeConfigSchema = type({
  'gcpService?': type('string').describe(
    'The GCP service of the storage volume. Available gcp_service are in https://cloud.google.com/bare-metal/docs/bms-planning.',
  ),
  'id?': type('string').describe(
    'A transient unique identifier to identify a volume within an ProvisioningConfig request.',
  ),
  'lunRanges?': type(LunRangeSchema)
    .array()
    .describe('LUN ranges to be configured. Set only when protocol is PROTOCOL_FC.'),
  'machineIds?': type('string[]').describe(
    'Machine ids connected to this volume. Set only when protocol is PROTOCOL_FC.',
  ),
  'name?': type('string').describe('Output only. The name of the volume config.'),
  'nfsExports?': type(NfsExportSchema)
    .array()
    .describe('NFS exports. Set only when protocol is PROTOCOL_NFS.'),
  'performanceTier?': type(
    "'VOLUME_PERFORMANCE_TIER_UNSPECIFIED' | 'VOLUME_PERFORMANCE_TIER_SHARED' | 'VOLUME_PERFORMANCE_TIER_ASSIGNED' | 'VOLUME_PERFORMANCE_TIER_HT'",
  ).describe('Performance tier of the Volume. Default is SHARED.'),
  'protocol?': type("'PROTOCOL_UNSPECIFIED' | 'PROTOCOL_FC' | 'PROTOCOL_NFS'").describe(
    'Volume protocol.',
  ),
  'sizeGb?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The requested size of this volume, in GB.',
  ),
  'snapshotsEnabled?': type('boolean').describe('Whether snapshots should be enabled.'),
  'storageAggregatePool?': type('string').describe(
    'Input only. Name of the storage aggregate pool to allocate the volume in. Can be used only for VOLUME_PERFORMANCE_TIER_ASSIGNED volumes.',
  ),
  'type?': type("'TYPE_UNSPECIFIED' | 'FLASH' | 'DISK'").describe('The type of this Volume.'),
  'userNote?': type('string').describe(
    'User note field, it can be used by customers to add additional information for the BMS Ops team .',
  ),
}).describe('Configuration parameters for a new volume.')

export type VolumeConfig = typeof VolumeConfigSchema.infer

export const ProvisioningConfigSchema = type({
  'cloudConsoleUri?': type('string').describe(
    'Output only. URI to Cloud Console UI view of this provisioning config.',
  ),
  'customId?': type('string').describe(
    'Optional. The user-defined identifier of the provisioning config.',
  ),
  'email?': type('string').describe(
    'Email provided to send a confirmation with provisioning config to. Deprecated in favour of email field in request messages.',
  ),
  'handoverServiceAccount?': type('string').describe(
    'A service account to enable customers to access instance credentials upon handover.',
  ),
  'instances?': type(InstanceConfigSchema).array().describe('Instances to be created.'),
  'location?': type('string').describe(
    'Optional. Location name of this ProvisioningConfig. It is optional only for Intake UI transition period.',
  ),
  'name?': type('string').describe(
    'Output only. The system-generated name of the provisioning config. This follows the UUID format.',
  ),
  'networks?': type(NetworkConfigSchema).array().describe('Networks to be created.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'DRAFT' | 'SUBMITTED' | 'PROVISIONING' | 'PROVISIONED' | 'VALIDATED' | 'CANCELLED' | 'FAILED'",
  ).describe('Output only. State of ProvisioningConfig.'),
  'statusMessage?': type('string').describe(
    'Optional status messages associated with the FAILED state.',
  ),
  'ticketId?': type('string').describe('A generated ticket id to track provisioning request.'),
  'updateTime?': type('string').describe('Output only. Last update timestamp.'),
  'volumes?': type(VolumeConfigSchema).array().describe('Volumes to be created.'),
  'vpcScEnabled?': type('boolean').describe('If true, VPC SC is enabled for the cluster.'),
}).describe('A provisioning configuration.')

export type ProvisioningConfig = typeof ProvisioningConfigSchema.infer

export const RenameInstanceRequestSchema = type({
  'newInstanceId?': type('string').describe('Required. The new `id` of the instance.'),
}).describe('Message requesting rename of a server.')

export type RenameInstanceRequest = typeof RenameInstanceRequestSchema.infer

export const RenameNetworkRequestSchema = type({
  'newNetworkId?': type('string').describe('Required. The new `id` of the network.'),
}).describe('Message requesting rename of a server.')

export type RenameNetworkRequest = typeof RenameNetworkRequestSchema.infer

export const RenameNfsShareRequestSchema = type({
  'newNfsshareId?': type('string').describe('Required. The new `id` of the nfsshare.'),
}).describe('Message requesting rename of a server.')

export type RenameNfsShareRequest = typeof RenameNfsShareRequestSchema.infer

export const RenameVolumeRequestSchema = type({
  'newVolumeId?': type('string').describe('Required. The new `id` of the volume.'),
}).describe('Message requesting rename of a server.')

export type RenameVolumeRequest = typeof RenameVolumeRequestSchema.infer

export const ResetInstanceRequestSchema = type({}).describe('Message requesting to reset a server.')

export type ResetInstanceRequest = typeof ResetInstanceRequestSchema.infer

export const ResizeVolumeRequestSchema = type({
  'sizeGib?': type('string').describe('New Volume size, in GiB.'),
}).describe('Request for emergency resize Volume.')

export type ResizeVolumeRequest = typeof ResizeVolumeRequestSchema.infer

export const RestoreVolumeSnapshotRequestSchema = type({}).describe(
  'Message for restoring a volume snapshot.',
)

export type RestoreVolumeSnapshotRequest = typeof RestoreVolumeSnapshotRequestSchema.infer

export const StartInstanceRequestSchema = type({}).describe('Message requesting to start a server.')

export type StartInstanceRequest = typeof StartInstanceRequestSchema.infer

export const StopInstanceRequestSchema = type({}).describe('Message requesting to stop a server.')

export type StopInstanceRequest = typeof StopInstanceRequestSchema.infer

export const SubmitProvisioningConfigRequestSchema = type({
  'email?': type('string').describe(
    'Optional. Email provided to send a confirmation with provisioning config to.',
  ),
  'provisioningConfig?': ProvisioningConfigSchema.describe(
    'Required. The ProvisioningConfig to create.',
  ),
}).describe('Request for SubmitProvisioningConfig.')

export type SubmitProvisioningConfigRequest = typeof SubmitProvisioningConfigRequestSchema.infer

export const SubmitProvisioningConfigResponseSchema = type({
  'provisioningConfig?': ProvisioningConfigSchema.describe('The submitted provisioning config.'),
}).describe('Response for SubmitProvisioningConfig.')

export type SubmitProvisioningConfigResponse = typeof SubmitProvisioningConfigResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  param: { '~standard': type({ instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DetachLunRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV2LocationInstanceProvisioningSettingsFetchHandler = defineHandler({
  param: { '~standard': type({ location: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': FetchInstanceProvisioningSettingsResponseSchema['~standard'] },
})

export const getV2LocationNetworksListNetworkUsageHandler = defineHandler({
  param: { '~standard': type({ location: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListNetworkUsageResponseSchema['~standard'] },
})

export const getV2NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': VolumeSnapshotSchema['~standard'] },
})

export const deleteV2NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV2NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': VolumeSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV2NameLocationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLocationsResponseSchema['~standard'] },
})

export const postV2NameDisableInteractiveSerialConsoleHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DisableInteractiveSerialConsoleRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV2NameEnableInteractiveSerialConsoleHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': EnableInteractiveSerialConsoleRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV2NameEvictHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': EvictLunRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV2NameRenameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RenameVolumeRequestSchema['~standard'] },
  response: { '~standard': VolumeSchema['~standard'] },
})

export const postV2NameResetHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ResetInstanceRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV2NameStartHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': StartInstanceRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV2NameStopHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': StopInstanceRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV2ParentInstancesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListInstancesResponseSchema['~standard'] },
})

export const postV2ParentInstancesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': InstanceSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV2ParentLunsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLunsResponseSchema['~standard'] },
})

export const getV2ParentNetworksHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListNetworksResponseSchema['~standard'] },
})

export const getV2ParentNfsSharesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListNfsSharesResponseSchema['~standard'] },
})

export const postV2ParentNfsSharesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': NfsShareSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV2ParentProvisioningConfigsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'email?': 'string',
    })['~standard'],
  },
  json: { '~standard': ProvisioningConfigSchema['~standard'] },
  response: { '~standard': ProvisioningConfigSchema['~standard'] },
})

export const postV2ParentProvisioningConfigsSubmitHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SubmitProvisioningConfigRequestSchema['~standard'] },
  response: { '~standard': SubmitProvisioningConfigResponseSchema['~standard'] },
})

export const getV2ParentProvisioningQuotasHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListProvisioningQuotasResponseSchema['~standard'] },
})

export const getV2ParentSnapshotsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListVolumeSnapshotsResponseSchema['~standard'] },
})

export const postV2ParentSnapshotsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': VolumeSnapshotSchema['~standard'] },
  response: { '~standard': VolumeSnapshotSchema['~standard'] },
})

export const getV2ParentSshKeysHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSSHKeysResponseSchema['~standard'] },
})

export const postV2ParentSshKeysHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'sshKeyId?': 'string',
    })['~standard'],
  },
  json: { '~standard': SSHKeySchema['~standard'] },
  response: { '~standard': SSHKeySchema['~standard'] },
})

export const getV2ParentVolumesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListVolumesResponseSchema['~standard'] },
})

export const postV2VolumeSnapshotRestoreVolumeSnapshotHandler = defineHandler({
  param: { '~standard': type({ volumeSnapshot: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RestoreVolumeSnapshotRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV2VolumeResizeHandler = defineHandler({
  param: { '~standard': type({ volume: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ResizeVolumeRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})
