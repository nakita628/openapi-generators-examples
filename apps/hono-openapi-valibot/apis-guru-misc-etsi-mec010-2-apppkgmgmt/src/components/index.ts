import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ActionSchema = v.pipe(
  v.pipe(
    v.picklist([
      'DROP',
      'FORWARD_DECAPSULATED',
      'FORWARD_AS_IS',
      'PASSTHROUGH',
      'DUPLICATED_DECAPSULATED',
      'DUPLICATE_AS_IS',
    ]),
    v.description(
      "'Identifies the action of the MEC host data plane, when a packet matches the trafficFilter.'",
    ),
  ),
  v.metadata({ ref: 'Action' }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const AlgorithmSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      ' Name of the algorithm used to generate the checksum,  as defined in ETSI GS NFV-SOL 004. For example, SHA-256, SHA-512.',
    ),
  ),
  v.metadata({ ref: 'Algorithm' }),
)

export type Algorithm = v.InferOutput<typeof AlgorithmSchema>

export const IpAddressTypeSchema = v.pipe(
  v.pipe(v.picklist(['IP_V6', 'IP_V4']), v.description('Specifies the IP address type')),
  v.metadata({ ref: 'IpAddressType' }),
)

export type IpAddressType = v.InferOutput<typeof IpAddressTypeSchema>

export const DNSRuleDescriptorSchema = v.pipe(
  v.object({
    dnsRuleId: v.pipe(v.string(), v.description('Identifies the DNS Rule')),
    domainName: v.pipe(v.string(), v.description('FQDN of the DNS rule')),
    ipAddress: v.pipe(v.string(), v.description('IP address given by the DNS rule')),
    ipAddressType: IpAddressTypeSchema,
    ttl: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Time-to-live value'))),
  }),
  v.metadata({ ref: 'DNSRuleDescriptor' }),
)

export type DNSRuleDescriptor = v.InferOutput<typeof DNSRuleDescriptorSchema>

export const VirtualNetworkInterfaceRequirementsSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'VirtualNetworkInterfaceRequirements' }),
)

export type VirtualNetworkInterfaceRequirements = v.InferOutput<
  typeof VirtualNetworkInterfaceRequirementsSchema
>

export const AppExternalCpdSchema = v.pipe(
  v.object({
    inherited_attributes: v.pipe(v.object({}), v.description('All attributes inherited from Cpd.')),
    virtualNetworkInterfaceRequirements: v.optional(
      v.pipe(
        v.pipe(v.array(VirtualNetworkInterfaceRequirementsSchema), v.minLength(0)),
        v.description(
          'Specifies requirements on a virtual network interface realizing the CPs instantiated from this CPD.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'AppExternalCpd' }),
)

export type AppExternalCpd = v.InferOutput<typeof AppExternalCpdSchema>

export const FeatureDependencySchema = v.pipe(
  v.object({
    featureName: v.pipe(
      v.string(),
      v.description('The name of the feature, for example, UserApps, UEIdentity, etc.'),
    ),
    version: v.pipe(v.string(), v.description('The version of the feature.')),
  }),
  v.metadata({ ref: 'FeatureDependency' }),
)

export type FeatureDependency = v.InferOutput<typeof FeatureDependencySchema>

export const LatencyDescriptorSchema = v.pipe(
  v.object({
    maxLatency: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The value of the maximum latency in nano seconds tolerated by the MEC application. See note.',
      ),
    ),
  }),
  v.metadata({ ref: 'LatencyDescriptor' }),
)

export type LatencyDescriptor = v.InferOutput<typeof LatencyDescriptorSchema>

export const NotSpecifiedSchema = v.pipe(v.string(), v.metadata({ ref: 'Not_specified' }))

export type NotSpecified = v.InferOutput<typeof NotSpecifiedSchema>

export const CategoryRefSchema = v.pipe(
  v.pipe(v.any(), v.description('See MEC011')),
  v.metadata({ ref: 'CategoryRef' }),
)

export type CategoryRef = v.InferOutput<typeof CategoryRefSchema>

export const SerializerTypesSchema = v.pipe(v.string(), v.metadata({ ref: 'SerializerTypes' }))

export type SerializerTypes = v.InferOutput<typeof SerializerTypesSchema>

export const SecurityInfoSchema = v.pipe(
  v.pipe(v.any(), v.description('See MEC011')),
  v.metadata({ ref: 'SecurityInfo' }),
)

export type SecurityInfo = v.InferOutput<typeof SecurityInfoSchema>

export const TransportTypesSchema = v.pipe(v.string(), v.metadata({ ref: 'TransportTypes' }))

export type TransportTypes = v.InferOutput<typeof TransportTypesSchema>

export const TransportDescriptorSchema = v.pipe(
  v.object({
    protocol: v.pipe(
      v.string(),
      v.description('The name of the protocol used. Shall be set to HTTP for a REST API.'),
    ),
    security: SecurityInfoSchema,
    type: TransportTypesSchema,
    version: v.pipe(v.string(), v.description('The version of the protocol used.')),
  }),
  v.metadata({ ref: 'TransportDescriptor' }),
)

export type TransportDescriptor = v.InferOutput<typeof TransportDescriptorSchema>

export const TransportDependencySchema = v.pipe(
  v.object({
    labels: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1)),
      v.description(
        'Set of labels that allow to define groups of transport bindings. The mechanism of the grouping is defined below this table.',
      ),
    ),
    serializers: v.pipe(
      v.pipe(v.array(SerializerTypesSchema), v.minLength(1)),
      v.description(
        'Information about the serializers in this transport binding, as defined in the SerializerTypes type in ETSI GS MEC 011 [i.4]. Support for at least one of the entries is required in conjunction with the transport.',
      ),
    ),
    transport: TransportDescriptorSchema,
  }),
  v.metadata({ ref: 'TransportDependency' }),
)

export type TransportDependency = v.InferOutput<typeof TransportDependencySchema>

export const ServiceDependencySchema = v.pipe(
  v.object({
    requestedPermissions: v.optional(
      v.pipe(
        v.pipe(v.array(NotSpecifiedSchema), v.minLength(0)),
        v.description(
          'Requested permissions regarding the access of the application to the service. See clause 8.2 of ETSI GS MEC 009 [4].\nThe format of this attribute is left for the data model design stage.',
        ),
      ),
    ),
    serCategory: v.optional(CategoryRefSchema),
    serName: v.pipe(
      v.string(),
      v.description('The name of the service, for example, RNIS, LocationService, etc.'),
    ),
    serTransportDependencies: v.optional(
      v.pipe(
        v.pipe(v.array(TransportDependencySchema), v.minLength(0)),
        v.description(
          'Indicates transport and serialization format dependencies of consuming the service. Defaults to REST + JSON if absent. See note.',
        ),
      ),
    ),
    version: v.pipe(v.string(), v.description('The version of the service.')),
  }),
  v.metadata({ ref: 'ServiceDependency' }),
)

export type ServiceDependency = v.InferOutput<typeof ServiceDependencySchema>

export const SerNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The name of the service, for example, RNIS, LocationService, etc.'),
  ),
  v.metadata({ ref: 'SerName' }),
)

export type SerName = v.InferOutput<typeof SerNameSchema>

export const SerializersSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(SerializerTypesSchema), v.minLength(1)),
    v.description(
      "'Information about the serializers in this binding, as defined in the SerializerTypes type in ETSI GS MEC 011 '",
    ),
  ),
  v.metadata({ ref: 'Serializers' }),
)

export type Serializers = v.InferOutput<typeof SerializersSchema>

export const TransportsSupportedSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.looseObject({
        serializers: v.optional(SerializersSchema),
        transport: v.optional(TransportDescriptorSchema),
      }),
      v.check((input) => ['featureName', 'version'].every((key) => key in input)),
    ),
    v.description(
      "'Indicates transports and serialization formats supported made available to the service-consuming application. Defaults to REST + JSON if absent.'",
    ),
  ),
  v.metadata({ ref: 'TransportsSupported' }),
)

export type TransportsSupported = v.InferOutput<typeof TransportsSupportedSchema>

export const SerVersionSchema = v.pipe(
  v.pipe(v.string(), v.description('The version of the service.')),
  v.metadata({ ref: 'SerVersion' }),
)

export type SerVersion = v.InferOutput<typeof SerVersionSchema>

export const ServiceDescriptorSchema = v.pipe(
  v.pipe(
    v.object({
      serCategory: v.optional(CategoryRefSchema),
      serName: SerNameSchema,
      transportsSupported: v.optional(TransportsSupportedSchema),
      version: SerVersionSchema,
    }),
    v.description(
      "'The ServiceDescriptor data type describes a MEC service produced by a service-providing MEC application.'",
    ),
  ),
  v.metadata({ ref: 'ServiceDescriptor' }),
)

export type ServiceDescriptor = v.InferOutput<typeof ServiceDescriptorSchema>

export const InterfaceTypeSchema = v.pipe(
  v.pipe(v.picklist(['TUNNEL', 'MAC', 'IP']), v.description('Type of interface.')),
  v.metadata({ ref: 'InterfaceType' }),
)

export type InterfaceType = v.InferOutput<typeof InterfaceTypeSchema>

export const TunnelTypeSchema = v.pipe(
  v.pipe(v.picklist(['GTP-U', 'GRE']), v.description('Type of tunnel.')),
  v.metadata({ ref: 'TunnelType' }),
)

export type TunnelType = v.InferOutput<typeof TunnelTypeSchema>

export const TunnelInfoSchema = v.pipe(
  v.object({
    tunnelDstAddress: v.pipe(v.string(), v.description('Destination address of the tunnel.')),
    tunnelSpecificData: v.optional(NotSpecifiedSchema),
    tunnelSrcAddress: v.pipe(v.string(), v.description('Source address of the tunnel.')),
    tunnelType: TunnelTypeSchema,
  }),
  v.metadata({ ref: 'TunnelInfo' }),
)

export type TunnelInfo = v.InferOutput<typeof TunnelInfoSchema>

export const InterfaceDescriptorSchema = v.pipe(
  v.object({
    dstIPAddress: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If the interface type is IP, the destination address identifies the IP address of the destination. Only used for dstInterface.',
        ),
      ),
    ),
    dstMACAddress: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If the interface type is MAC, the destination address identifies the MAC address of the destination. Only used for dstInterface.',
        ),
      ),
    ),
    interfaceType: InterfaceTypeSchema,
    srcMACAddress: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If the interface type is MAC, the source address identifies the MAC address of the interface.',
        ),
      ),
    ),
    tunnelInfo: v.optional(TunnelInfoSchema),
  }),
  v.metadata({ ref: 'InterfaceDescriptor' }),
)

export type InterfaceDescriptor = v.InferOutput<typeof InterfaceDescriptorSchema>

export const FilterTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['FLOW', 'PACKET']),
    v.description('Definition of filter type: per FLOW or PACKET'),
  ),
  v.metadata({ ref: 'FilterType' }),
)

export type FilterType = v.InferOutput<typeof FilterTypeSchema>

export const TrafficFilterSchema = v.pipe(
  v.partial(
    v.object({
      dSCP: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Used to match all IPv4 packets that have the same DSCP.'),
      ),
      dstAddress: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(0)),
        v.description(
          'A IP address or a range of IP addresses.For IPv4, the IP address could be an IP address plus mask, or an individual IP address, or a range of IP addresses.For IPv6, the IP address could be an IP prefix, or a range of IP prefixes.',
        ),
      ),
      dstPort: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(0)),
        v.description('A port or a range of ports.'),
      ),
      dstTunnelPort: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(0)),
        v.description('Used for GTP tunnel based traffic rule.'),
      ),
      protocol: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(0)),
        v.description('Specify the protocol of the traffic filter.'),
      ),
      qCI: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Used to match all packets that have the same QCI.'),
      ),
      srcAddress: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(0)),
        v.description(
          'An IP address or a range of IP addresses.For IPv4, the IP address could be an IP address plus mask, or an individual IP address, or a range of IP addresses.For IPv6, the IP address could be an IP prefix, or a range of IP prefixes.',
        ),
      ),
      srcPort: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(0)),
        v.description('A port or a range of ports.'),
      ),
      srcTunnelAddress: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(0)),
        v.description('Used for GTP tunnel based traffic rule.'),
      ),
      srcTunnelPort: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(0)),
        v.description('Used for GTP tunnel based traffic rule.'),
      ),
      tC: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Used to match all IPv6 packets that have the same TC.'),
      ),
      tag: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(0)),
        v.description('Used for tag based traffic rule.'),
      ),
      tgtTunnelAddress: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(0)),
        v.description('Used for GTP tunnel based traffic rule.'),
      ),
    }),
  ),
  v.metadata({ ref: 'TrafficFilter' }),
)

export type TrafficFilter = v.InferOutput<typeof TrafficFilterSchema>

export const TrafficRuleDescriptorSchema = v.pipe(
  v.object({
    action: ActionSchema,
    dstInterface: v.optional(
      v.pipe(v.array(InterfaceDescriptorSchema), v.minLength(0), v.maxLength(2)),
    ),
    filterType: FilterTypeSchema,
    priority: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Priority of this traffic rule. If traffic rule conflicts, the one with higher priority take precedence.',
      ),
    ),
    trafficFilter: v.pipe(
      v.pipe(v.array(TrafficFilterSchema), v.minLength(1)),
      v.description(
        'The filter used to identify specific flow/packets that need to be handled by the MEC host.',
      ),
    ),
    trafficRuleId: v.pipe(v.string(), v.description('Identifies the traffic rule.')),
  }),
  v.metadata({ ref: 'TrafficRuleDescriptor' }),
)

export type TrafficRuleDescriptor = v.InferOutput<typeof TrafficRuleDescriptorSchema>

export const ChangeAppInstanceStateOpConfigSchema = v.pipe(
  v.pipe(v.string(), v.description('NFV')),
  v.metadata({ ref: 'ChangeAppInstanceStateOpConfig' }),
)

export type ChangeAppInstanceStateOpConfig = v.InferOutput<
  typeof ChangeAppInstanceStateOpConfigSchema
>

export const SwImageDescriptorSchema = v.pipe(
  v.pipe(v.string(), v.description('Ref NFV')),
  v.metadata({ ref: 'SwImageDescriptor' }),
)

export type SwImageDescriptor = v.InferOutput<typeof SwImageDescriptorSchema>

export const TerminateAppInstanceOpConfigSchema = v.pipe(
  v.pipe(v.string(), v.description('NFV')),
  v.metadata({ ref: 'TerminateAppInstanceOpConfig' }),
)

export type TerminateAppInstanceOpConfig = v.InferOutput<typeof TerminateAppInstanceOpConfigSchema>

export const VirtualComputeDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.description('Ref NFV')),
  v.metadata({ ref: 'VirtualComputeDescription' }),
)

export type VirtualComputeDescription = v.InferOutput<typeof VirtualComputeDescriptionSchema>

export const VirtualStorageDescriptorSchema = v.pipe(
  v.pipe(v.string(), v.description('Ref NFV')),
  v.metadata({ ref: 'VirtualStorageDescriptor' }),
)

export type VirtualStorageDescriptor = v.InferOutput<typeof VirtualStorageDescriptorSchema>

export const AppDSchema = v.pipe(
  v.object({
    appDId: v.pipe(
      v.string(),
      v.description(
        'Identifier of this MEC application descriptor. This attribute shall be globally unique. See note 1.',
      ),
    ),
    appDNSRule: v.optional(
      v.pipe(
        v.pipe(v.array(DNSRuleDescriptorSchema), v.minLength(0)),
        v.description('Describes DNS rules the MEC application requires.'),
      ),
    ),
    appDVersion: v.pipe(
      v.string(),
      v.description('Identifies the version of the application descriptor.'),
    ),
    appDescription: v.pipe(
      v.string(),
      v.description('Human readable description of the MEC application.'),
    ),
    appExtCpd: v.optional(
      v.pipe(
        v.pipe(v.array(AppExternalCpdSchema), v.minLength(0)),
        v.description('Describes external interface(s) exposed by this MEC application.'),
      ),
    ),
    appFeatureOptional: v.optional(
      v.pipe(
        v.pipe(v.array(FeatureDependencySchema), v.minLength(0)),
        v.description('Describes features a MEC application may use if available.'),
      ),
    ),
    appFeatureRequired: v.optional(
      v.pipe(
        v.pipe(v.array(FeatureDependencySchema), v.minLength(0)),
        v.description('Describes features a MEC application requires to run.'),
      ),
    ),
    appInfoName: v.optional(
      v.pipe(v.string(), v.description('Human readable name for the MEC application.')),
    ),
    appLatency: v.optional(LatencyDescriptorSchema),
    appName: v.pipe(v.string(), v.description('Name to identify the MEC application.')),
    appProvider: v.pipe(v.string(), v.description('Provider of the application and of the AppD.')),
    appServiceOptional: v.optional(
      v.pipe(
        v.pipe(v.array(ServiceDependencySchema), v.minLength(0)),
        v.description('Describes services a MEC application may use if available.'),
      ),
    ),
    appServiceProduced: v.optional(
      v.pipe(
        v.pipe(v.array(ServiceDescriptorSchema), v.minLength(0)),
        v.description(
          'Describes services a MEC application is able to produce to the platform or other MEC applications. Only relevant for service-producing apps.',
        ),
      ),
    ),
    appServiceRequired: v.optional(
      v.pipe(
        v.pipe(v.array(ServiceDependencySchema), v.minLength(0)),
        v.description('Describes services a MEC application requires to run.'),
      ),
    ),
    appSoftVersion: v.pipe(
      v.string(),
      v.description('Identifies the version of software of the MEC application.'),
    ),
    appTrafficRule: v.optional(
      v.pipe(
        v.pipe(v.array(TrafficRuleDescriptorSchema), v.minLength(0)),
        v.description('Describes traffic rules the MEC application requires.'),
      ),
    ),
    changeAppInstanceStateOpConfig: v.optional(ChangeAppInstanceStateOpConfigSchema),
    mecVersion: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1)),
      v.description(
        'Identifies version(s) of MEC system compatible with the MEC application described in this version of the AppD.',
      ),
    ),
    swImageDescriptor: SwImageDescriptorSchema,
    terminateAppInstanceOpConfig: v.optional(TerminateAppInstanceOpConfigSchema),
    transportDependencies: v.optional(
      v.pipe(
        v.pipe(v.array(TransportDependencySchema), v.minLength(0)),
        v.description(
          'Transports, if any, that this application requires to be provided by the platform. These transports will be used by the application to deliver services provided by this application. Only relevant for service-producing apps. See note 2.',
        ),
      ),
    ),
    virtualComputeDescriptor: VirtualComputeDescriptionSchema,
    virtualStorageDescriptor: v.optional(
      v.pipe(
        v.pipe(v.array(VirtualStorageDescriptorSchema), v.minLength(0)),
        v.description(
          'Defines descriptors of virtual storage resources to be used by the MEC application.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'AppD' }),
)

export type AppD = v.InferOutput<typeof AppDSchema>

export const AppDIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Identifier of this MEC application descriptor. This attribute shall be globally unique.',
    ),
  ),
  v.metadata({ ref: 'AppDId' }),
)

export type AppDId = v.InferOutput<typeof AppDIdSchema>

export const AppDVersionSchema = v.pipe(
  v.pipe(v.string(), v.description('Identifies the version of the application descriptor.')),
  v.metadata({ ref: 'AppDVersion' }),
)

export type AppDVersion = v.InferOutput<typeof AppDVersionSchema>

export const AppNameSchema = v.pipe(
  v.pipe(v.string(), v.description('Name to identify the MEC application.')),
  v.metadata({ ref: 'AppName' }),
)

export type AppName = v.InferOutput<typeof AppNameSchema>

export const AppPkgNotificationTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'AppPackageOnBoarded',
      'AppPacakgeEnabled',
      'AppPacakgeDisabled',
      'AppPackageDeleted',
    ]),
    v.description('Discriminator for the different notification types'),
  ),
  v.metadata({ ref: 'AppPkg.NotificationType' }),
)

export type AppPkgNotificationType = v.InferOutput<typeof AppPkgNotificationTypeSchema>

export const AppPkgOperationalStateSchema = v.pipe(
  v.pipe(
    v.picklist(['ENABLED', 'DISABLED']),
    v.description(
      'Operational state of the onboarded application package: Ã¢â‚¬Â¢ENABLED: the application package can be used for instantiation of new application instances. Ã¢â‚¬Â¢DISABLED: the application package cannot be used for further application instantiation requests.',
    ),
  ),
  v.metadata({ ref: 'AppPkg.OperationalState' }),
)

export type AppPkgOperationalState = v.InferOutput<typeof AppPkgOperationalStateSchema>

export const AppPkgSubscriptionTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['AppPackageOnBoarding', 'AppPacakgeOperationChange', 'AppPackageDeletion']),
    v.description('Subscribed notification type.'),
  ),
  v.metadata({ ref: 'AppPkg.SubscriptionType' }),
)

export type AppPkgSubscriptionType = v.InferOutput<typeof AppPkgSubscriptionTypeSchema>

export const AppPkgArtifactInfoSchema = v.pipe(
  v.pipe(
    v.any(),
    v.description(
      'Additional information of application package artifacts that are not application software images. Type is TBD',
    ),
  ),
  v.metadata({ ref: 'AppPkgArtifactInfo' }),
)

export type AppPkgArtifactInfo = v.InferOutput<typeof AppPkgArtifactInfoSchema>

export const AppPkgFilterSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'The attribute-based filter is to filter application packages on which the query applies.',
    ),
  ),
  v.metadata({ ref: 'AppPkgFilter' }),
)

export type AppPkgFilter = v.InferOutput<typeof AppPkgFilterSchema>

export const AppPkgIdSchema = v.pipe(
  v.pipe(v.string(), v.description('Identifier of the onboarded application package.')),
  v.metadata({ ref: 'AppPkgId' }),
)

export type AppPkgId = v.InferOutput<typeof AppPkgIdSchema>

export const LinkTypeSchema = v.pipe(
  v.object({
    href: v.pipe(v.pipe(v.string(), v.url()), v.description('URI referring to a resource')),
  }),
  v.metadata({ ref: 'LinkType' }),
)

export type LinkType = v.InferOutput<typeof LinkTypeSchema>

export const AppPkgInfoLinksSchema = v.pipe(
  v.pipe(
    v.object({ appD: LinkTypeSchema, appPkgContent: LinkTypeSchema, self: LinkTypeSchema }),
    v.description('Links to resources related to this resource.'),
  ),
  v.metadata({ ref: 'AppPkgInfo.links' }),
)

export type AppPkgInfoLinks = v.InferOutput<typeof AppPkgInfoLinksSchema>

export const AppProviderSchema = v.pipe(
  v.pipe(v.string(), v.description('Provider of the application and of the AppD.')),
  v.metadata({ ref: 'AppProvider' }),
)

export type AppProvider = v.InferOutput<typeof AppProviderSchema>

export const AppSoftwareVersionSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Software version of the application. This is updated when there is any change to the software in the onboarded application package.',
    ),
  ),
  v.metadata({ ref: 'AppSoftwareVersion' }),
)

export type AppSoftwareVersion = v.InferOutput<typeof AppSoftwareVersionSchema>

export const HashSchema = v.pipe(
  v.pipe(v.string(), v.description("'String 1 The hexadecimal value of the checksum'")),
  v.metadata({ ref: 'Hash' }),
)

export type Hash = v.InferOutput<typeof HashSchema>

export const ChecksumSchema = v.pipe(
  v.pipe(v.object({ algorithm: AlgorithmSchema, hash: HashSchema }), v.description('')),
  v.metadata({ ref: 'Checksum' }),
)

export type Checksum = v.InferOutput<typeof ChecksumSchema>

export const OnboardingStateSchema = v.pipe(
  v.pipe(
    v.picklist(['CREATED', 'UPLOADING', 'PROCESSING', 'ONBOARDED']),
    v.description('Onboarding state of application package'),
  ),
  v.metadata({ ref: 'OnboardingState' }),
)

export type OnboardingState = v.InferOutput<typeof OnboardingStateSchema>

export const AppPkgSWImageInfoSchema = v.pipe(
  v.pipe(
    v.any(),
    v.description('Information of application software image in application package. Type is TBD'),
  ),
  v.metadata({ ref: 'AppPkgSWImageInfo' }),
)

export type AppPkgSWImageInfo = v.InferOutput<typeof AppPkgSWImageInfoSchema>

export const UsageStateSchema = v.pipe(
  v.pipe(
    v.picklist(['IN_USE', 'NOT_IN_USE']),
    v.description('Usage state of the onboarded instance of the application package'),
  ),
  v.metadata({ ref: 'UsageState' }),
)

export type UsageState = v.InferOutput<typeof UsageStateSchema>

export const KeyValuePairsSchema = v.pipe(
  v.pipe(
    v.any(),
    v.description(
      "'This data type represents a list of key-value pairs. The order of the pairs in the list is not significant. In JSON, a set of key-value pairs is represented as an object. It shall comply with the provisions defined in clause 4 of IETF RFC 8259'",
    ),
  ),
  v.metadata({ ref: 'KeyValuePairs' }),
)

export type KeyValuePairs = v.InferOutput<typeof KeyValuePairsSchema>

export const AppPkgInfoSchema = v.pipe(
  v.pipe(
    v.object({
      _links: AppPkgInfoLinksSchema,
      additionalArtifacts: v.optional(AppPkgArtifactInfoSchema),
      appDId: AppDIdSchema,
      appDVersion: AppDVersionSchema,
      appName: AppNameSchema,
      appProvider: v.optional(AppProviderSchema),
      appSoftwareVersion: AppSoftwareVersionSchema,
      checksum: ChecksumSchema,
      id: AppPkgIdSchema,
      onboardingState: OnboardingStateSchema,
      operationalState: AppPkgOperationalStateSchema,
      softwareImages: AppPkgSWImageInfoSchema,
      usageState: UsageStateSchema,
      userDefinedData: v.optional(KeyValuePairsSchema),
    }),
    v.description(
      "'The data type AppPkgInfo represents the parameters for an application package resource'",
    ),
  ),
  v.metadata({ ref: 'AppPkgInfo' }),
)

export type AppPkgInfo = v.InferOutput<typeof AppPkgInfoSchema>

export const AppPkgInfoModificationsSchema = v.pipe(
  v.pipe(
    v.object({ operationState: v.picklist(['DISABLED', 'ENABLED']) }),
    v.description(
      "'The data type represents the operational state for an application package resource'",
    ),
  ),
  v.metadata({ ref: 'AppPkgInfoModifications' }),
)

export type AppPkgInfoModifications = v.InferOutput<typeof AppPkgInfoModificationsSchema>

export const AppPkgNotificationLinksSchema = v.pipe(
  v.pipe(
    v.object({ subscription: LinkTypeSchema }),
    v.description('Links to resources related to this resource.'),
  ),
  v.metadata({ ref: 'AppPkgNotification.links' }),
)

export type AppPkgNotificationLinks = v.InferOutput<typeof AppPkgNotificationLinksSchema>

export const AppPkgNotificationIdSchema = v.pipe(
  v.pipe(v.string(), v.description("''")),
  v.metadata({ ref: 'AppPkgNotification.Id' }),
)

export type AppPkgNotificationId = v.InferOutput<typeof AppPkgNotificationIdSchema>

export const SubscriptionIdSchema = v.pipe(
  v.pipe(v.string(), v.description('Identifier of the subscription related to this notification.')),
  v.metadata({ ref: 'SubscriptionId' }),
)

export type SubscriptionId = v.InferOutput<typeof SubscriptionIdSchema>

export const TimeStampSchema = v.pipe(
  v.object({
    nanoSeconds: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The nanoseconds part of the Time. Time is defined as Unix-time since January 1, 1970, 00:00:00 UTC.',
      ),
    ),
    seconds: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The seconds part of the Time. Time is defined as Unix-time since January 1, 1970, 00:00:00 UTC.',
      ),
    ),
  }),
  v.metadata({ ref: 'TimeStamp' }),
)

export type TimeStamp = v.InferOutput<typeof TimeStampSchema>

export const AppPkgNotificationSchema = v.pipe(
  v.pipe(
    v.object({
      _links: AppPkgNotificationLinksSchema,
      appDId: AppDIdSchema,
      appPkgId: AppPkgIdSchema,
      id: AppPkgNotificationIdSchema,
      notificationType: AppPkgNotificationTypeSchema,
      operationalState: v.picklist(['DISABLED', 'ENABLED']),
      subscriptionId: SubscriptionIdSchema,
      timeStamp: TimeStampSchema,
    }),
    v.description(
      "'This data type represents an application package management notification for informing the subscribers about onboarding application package resources. The notification is triggered when a new application package is onboarded'",
    ),
  ),
  v.metadata({ ref: 'AppPkgNotification' }),
)

export type AppPkgNotification = v.InferOutput<typeof AppPkgNotificationSchema>

export const CallbackUriSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URI of the endpoint for the notification to be sent to.'),
  ),
  v.metadata({ ref: 'CallbackUri' }),
)

export type CallbackUri = v.InferOutput<typeof CallbackUriSchema>

export const SubsctiptionTypeAppPkgSchema = v.pipe(
  v.pipe(
    v.picklist(['AppPackageOnBoarding', 'AppPacakgeOperationChange', 'AppPackageDeletion']),
    v.description("'Subscribed notification type'"),
  ),
  v.metadata({ ref: 'SubsctiptionType.AppPkg' }),
)

export type SubsctiptionTypeAppPkg = v.InferOutput<typeof SubsctiptionTypeAppPkgSchema>

export const AppPkgSubscriptionSchema = v.pipe(
  v.pipe(
    v.object({
      appPkgFilter: v.optional(v.array(AppPkgFilterSchema)),
      callbackUri: CallbackUriSchema,
      subsctiptionType: SubsctiptionTypeAppPkgSchema,
    }),
    v.description(
      '\'The data type represents the input parameters of "subscription operation" to notification of application package management for the onboarding, or operational state change of application package.\'',
    ),
  ),
  v.metadata({ ref: 'AppPkgSubscription' }),
)

export type AppPkgSubscription = v.InferOutput<typeof AppPkgSubscriptionSchema>

export const AppPkgSubscriptionInfoLinksSchema = v.pipe(
  v.pipe(
    v.object({ self: LinkTypeSchema }),
    v.description('Links to resources related to this resource.'),
  ),
  v.metadata({ ref: 'AppPkgSubscriptionInfo.links' }),
)

export type AppPkgSubscriptionInfoLinks = v.InferOutput<typeof AppPkgSubscriptionInfoLinksSchema>

export const AppPkgSubscriptionInfoIdSchema = v.pipe(
  v.pipe(v.string(), v.description("''")),
  v.metadata({ ref: 'AppPkgSubscriptionInfo.Id' }),
)

export type AppPkgSubscriptionInfoId = v.InferOutput<typeof AppPkgSubscriptionInfoIdSchema>

export const AppPkgSubscriptionInfoSchema = v.pipe(
  v.pipe(
    v.object({
      _links: AppPkgSubscriptionInfoLinksSchema,
      callbackUri: CallbackUriSchema,
      id: AppPkgSubscriptionInfoIdSchema,
      subscriptionType: AppPkgSubscriptionTypeSchema,
    }),
    v.description(
      "'The data type represents a subscription to notification of application package management for the onboarding, or operational state change of application package'",
    ),
  ),
  v.metadata({ ref: 'AppPkgSubscriptionInfo' }),
)

export type AppPkgSubscriptionInfo = v.InferOutput<typeof AppPkgSubscriptionInfoSchema>

export const HrefSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.url()), v.description('The URI referring to the subscription.')),
  v.metadata({ ref: 'Href' }),
)

export type Href = v.InferOutput<typeof HrefSchema>

export const SubscriptionsAppPkgSubscriptionSchema = v.pipe(
  v.pipe(
    v.object({ href: HrefSchema, subsctiptionType: SubsctiptionTypeAppPkgSchema }),
    v.description(
      '\'The data type represents the input parameters of "subscription operation" to notification of application package management for the onboarding, or operational state change of application package.\'',
    ),
  ),
  v.metadata({ ref: 'Subscriptions.AppPkgSubscription' }),
)

export type SubscriptionsAppPkgSubscription = v.InferOutput<
  typeof SubscriptionsAppPkgSubscriptionSchema
>

export const AppPkgSubscriptionLinkListLinksSchema = v.pipe(
  v.pipe(
    v.object({
      self: LinkTypeSchema,
      subscriptions: v.optional(v.array(SubscriptionsAppPkgSubscriptionSchema)),
    }),
    v.description('Links to resources related to this resource.'),
  ),
  v.metadata({ ref: 'AppPkgSubscriptionLinkList.links' }),
)

export type AppPkgSubscriptionLinkListLinks = v.InferOutput<
  typeof AppPkgSubscriptionLinkListLinksSchema
>

export const AppPkgSubscriptionLinkListSchema = v.pipe(
  v.pipe(
    v.object({ _links: AppPkgSubscriptionLinkListLinksSchema }),
    v.description(
      "'The data type represents a subscription link list of notification on application package management'",
    ),
  ),
  v.metadata({ ref: 'AppPkgSubscriptionLinkList' }),
)

export type AppPkgSubscriptionLinkList = v.InferOutput<typeof AppPkgSubscriptionLinkListSchema>

export const URISchema = v.pipe(v.string(), v.metadata({ ref: 'URI' }))

export type URI = v.InferOutput<typeof URISchema>

export const CreateAppPkgSchema = v.pipe(
  v.object({
    appPkgName: v.pipe(
      v.string(),
      v.description('Name of the application package to be onboarded.'),
    ),
    appPkgPath: URISchema,
    appPkgVersion: v.pipe(
      v.string(),
      v.description(
        'Version of the application package to be onboarded.\nThe appPkgName with appPkgVersion can be used to uniquely identify the application package.',
      ),
    ),
    appProvider: v.optional(
      v.pipe(
        v.string(),
        v.description("The provider's name of the application package to be onboarded."),
      ),
    ),
    checksum: ChecksumSchema,
    userDefinedData: v.optional(KeyValuePairsSchema),
  }),
  v.metadata({ ref: 'CreateAppPkg' }),
)

export type CreateAppPkg = v.InferOutput<typeof CreateAppPkgSchema>

export const ProblemDetailsSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description('A human-readable explanation specific to this occurrence of the problem'),
      ),
      instance: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('A URI reference that identifies the specific occurrence of the problem'),
      ),
      status: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('The HTTP status code for this occurrence of the problem'),
      ),
      title: v.pipe(
        v.string(),
        v.description('A short, human-readable summary of the problem type'),
      ),
      type: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'A URI reference according to IETF RFC 3986 that identifies the problem type',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ProblemDetails' }),
)

export type ProblemDetails = v.InferOutput<typeof ProblemDetailsSchema>

export const _204Response = { description: 'No Content' }
export const _206Response = { description: 'Partial content' }
export const _400Response = {
  content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
  description:
    'Bad Request : used to indicate that incorrect parameters were passed to the request.',
}
export const _401Response = {
  content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
  description: 'Unauthorized :  used when the client did not submit credentials.',
}
export const _403Response = {
  content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
  description: 'Forbidden :  operation is not allowed given the current status of the resource.',
}
export const _404Response = {
  content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
  description:
    'Not Found :  used when a client provided a URI that cannot be mapped to a valid resource URI.',
}
export const _406Response = {
  content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
  description:
    'Not Acceptable : used to indicate that the server cannot provide the any of the content formats supported by the client.',
}
export const _409Response = {
  content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
  description:
    'Conflict : The operation cannot be executed currently, due to a conflict with the state of the resource',
}
export const _412Response = {
  content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
  description:
    'Precondition failed :  used when a condition has failed during conditional requests, e.g. when using ETags to avoid write conflicts when using PUT',
}
export const _414Response = {
  content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
  description:
    'URI Too Long : used to indicate that the server is refusing to process the request because the request URI is longer than the server is willing or able to process.',
}
export const _415Response = {
  content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
  description:
    'Unsupported Media Type :  used to indicate that the server or the client does not support the content type of the entity body.',
}
export const _416Response = { description: 'Range Not Satisfiable .' }
export const _422Response = {
  content: {
    'application/json': {
      example: {
        'application/problem+json': {
          problemDetails: {
            detail: 'The target area for the request is considered too large',
            instance: '/meAppClient.example.com/77777/msgs/abc',
            status: '422',
            title: 'Too many targets',
            type: 'https://meAppServer.example.com/rni/v2/probs/too-many targets',
          },
        },
      },
      schema: resolver(ProblemDetailsSchema),
    },
  },
  description:
    'Unprocessable Entity : used to indicate that the server understands the content type of the request entity and that the syntax of the request entity is correct but that the server is unable to process the contained instructions. This error condition can occur if an JSON request body is syntactically correct but semantically incorrect, for example if the target area for the request is considered too large. This error condition can also occur if the capabilities required by the request are not supported.',
}
export const _429Response = {
  content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
  description: 'Too Many Requests : used when a rate limiter has triggered.',
}
export const AppPkgContent200Response = {
  description:
    'The payload body shall contain a copy of the file representing the AppD or a ZIP file that contains the file or multiple files representing the AppD.',
}
