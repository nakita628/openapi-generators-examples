import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ActionSchema = type(
  "'DROP' | 'FORWARD_DECAPSULATED' | 'FORWARD_AS_IS' | 'PASSTHROUGH' | 'DUPLICATED_DECAPSULATED' | 'DUPLICATE_AS_IS'",
)
  .describe(
    "'Identifies the action of the MEC host data plane, when a packet matches the trafficFilter.'",
  )
  .configure({ ref: 'Action' })

export type Action = typeof ActionSchema.infer

export const AlgorithmSchema = type('string')
  .describe(
    ' Name of the algorithm used to generate the checksum,  as defined in ETSI GS NFV-SOL 004. For example, SHA-256, SHA-512.',
  )
  .configure({ ref: 'Algorithm' })

export type Algorithm = typeof AlgorithmSchema.infer

export const IpAddressTypeSchema = type("'IP_V6' | 'IP_V4'")
  .describe('Specifies the IP address type')
  .configure({ ref: 'IpAddressType' })

export type IpAddressType = typeof IpAddressTypeSchema.infer

export const DNSRuleDescriptorSchema = type({
  dnsRuleId: type('string').describe('Identifies the DNS Rule'),
  domainName: type('string').describe('FQDN of the DNS rule'),
  ipAddress: type('string').describe('IP address given by the DNS rule'),
  ipAddressType: IpAddressTypeSchema,
  'ttl?': type('number.integer').describe('Time-to-live value'),
}).configure({ ref: 'DNSRuleDescriptor' })

export type DNSRuleDescriptor = typeof DNSRuleDescriptorSchema.infer

export const VirtualNetworkInterfaceRequirementsSchema = type('string').configure({
  ref: 'VirtualNetworkInterfaceRequirements',
})

export type VirtualNetworkInterfaceRequirements =
  typeof VirtualNetworkInterfaceRequirementsSchema.infer

export const AppExternalCpdSchema = type({
  inherited_attributes: type({}).describe('All attributes inherited from Cpd.'),
  'virtualNetworkInterfaceRequirements?': type(
    type(VirtualNetworkInterfaceRequirementsSchema).array(),
  )
    .and(type('unknown[] >= 0'))
    .describe(
      'Specifies requirements on a virtual network interface realizing the CPs instantiated from this CPD.',
    ),
}).configure({ ref: 'AppExternalCpd' })

export type AppExternalCpd = typeof AppExternalCpdSchema.infer

export const FeatureDependencySchema = type({
  featureName: type('string').describe(
    'The name of the feature, for example, UserApps, UEIdentity, etc.',
  ),
  version: type('string').describe('The version of the feature.'),
}).configure({ ref: 'FeatureDependency' })

export type FeatureDependency = typeof FeatureDependencySchema.infer

export const LatencyDescriptorSchema = type({
  maxLatency: type('number.integer').describe(
    'The value of the maximum latency in nano seconds tolerated by the MEC application. See note.',
  ),
}).configure({ ref: 'LatencyDescriptor' })

export type LatencyDescriptor = typeof LatencyDescriptorSchema.infer

export const NotSpecifiedSchema = type('string').configure({ ref: 'Not_specified' })

export type NotSpecified = typeof NotSpecifiedSchema.infer

export const CategoryRefSchema = type('unknown')
  .describe('See MEC011')
  .configure({ ref: 'CategoryRef' })

export type CategoryRef = typeof CategoryRefSchema.infer

export const SerializerTypesSchema = type('string').configure({ ref: 'SerializerTypes' })

export type SerializerTypes = typeof SerializerTypesSchema.infer

export const SecurityInfoSchema = type('unknown')
  .describe('See MEC011')
  .configure({ ref: 'SecurityInfo' })

export type SecurityInfo = typeof SecurityInfoSchema.infer

export const TransportTypesSchema = type('string').configure({ ref: 'TransportTypes' })

export type TransportTypes = typeof TransportTypesSchema.infer

export const TransportDescriptorSchema = type({
  protocol: type('string').describe(
    'The name of the protocol used. Shall be set to HTTP for a REST API.',
  ),
  security: SecurityInfoSchema,
  type: TransportTypesSchema,
  version: type('string').describe('The version of the protocol used.'),
}).configure({ ref: 'TransportDescriptor' })

export type TransportDescriptor = typeof TransportDescriptorSchema.infer

export const TransportDependencySchema = type({
  labels: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe(
      'Set of labels that allow to define groups of transport bindings. The mechanism of the grouping is defined below this table.',
    ),
  serializers: type(type(SerializerTypesSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'Information about the serializers in this transport binding, as defined in the SerializerTypes type in ETSI GS MEC 011 [i.4]. Support for at least one of the entries is required in conjunction with the transport.',
    ),
  transport: TransportDescriptorSchema,
}).configure({ ref: 'TransportDependency' })

export type TransportDependency = typeof TransportDependencySchema.infer

export const ServiceDependencySchema = type({
  'requestedPermissions?': type(type(NotSpecifiedSchema).array())
    .and(type('unknown[] >= 0'))
    .describe(
      'Requested permissions regarding the access of the application to the service. See clause 8.2 of ETSI GS MEC 009 [4].\nThe format of this attribute is left for the data model design stage.',
    ),
  'serCategory?': CategoryRefSchema,
  serName: type('string').describe(
    'The name of the service, for example, RNIS, LocationService, etc.',
  ),
  'serTransportDependencies?': type(type(TransportDependencySchema).array())
    .and(type('unknown[] >= 0'))
    .describe(
      'Indicates transport and serialization format dependencies of consuming the service. Defaults to REST + JSON if absent. See note.',
    ),
  version: type('string').describe('The version of the service.'),
}).configure({ ref: 'ServiceDependency' })

export type ServiceDependency = typeof ServiceDependencySchema.infer

export const SerNameSchema = type('string')
  .describe('The name of the service, for example, RNIS, LocationService, etc.')
  .configure({ ref: 'SerName' })

export type SerName = typeof SerNameSchema.infer

export const SerializersSchema = type(type(SerializerTypesSchema).array())
  .and(type('unknown[] >= 1'))
  .describe(
    "'Information about the serializers in this binding, as defined in the SerializerTypes type in ETSI GS MEC 011 '",
  )
  .configure({ ref: 'Serializers' })

export type Serializers = typeof SerializersSchema.infer

export const TransportsSupportedSchema = type({
  'serializers?': SerializersSchema,
  'transport?': TransportDescriptorSchema,
  featureName: 'unknown',
  version: 'unknown',
})
  .describe(
    "'Indicates transports and serialization formats supported made available to the service-consuming application. Defaults to REST + JSON if absent.'",
  )
  .configure({ ref: 'TransportsSupported' })

export type TransportsSupported = typeof TransportsSupportedSchema.infer

export const SerVersionSchema = type('string')
  .describe('The version of the service.')
  .configure({ ref: 'SerVersion' })

export type SerVersion = typeof SerVersionSchema.infer

export const ServiceDescriptorSchema = type({
  'serCategory?': CategoryRefSchema,
  serName: SerNameSchema,
  'transportsSupported?': TransportsSupportedSchema,
  version: SerVersionSchema,
})
  .describe(
    "'The ServiceDescriptor data type describes a MEC service produced by a service-providing MEC application.'",
  )
  .configure({ ref: 'ServiceDescriptor' })

export type ServiceDescriptor = typeof ServiceDescriptorSchema.infer

export const InterfaceTypeSchema = type("'TUNNEL' | 'MAC' | 'IP'")
  .describe('Type of interface.')
  .configure({ ref: 'InterfaceType' })

export type InterfaceType = typeof InterfaceTypeSchema.infer

export const TunnelTypeSchema = type("'GTP-U' | 'GRE'")
  .describe('Type of tunnel.')
  .configure({ ref: 'TunnelType' })

export type TunnelType = typeof TunnelTypeSchema.infer

export const TunnelInfoSchema = type({
  tunnelDstAddress: type('string').describe('Destination address of the tunnel.'),
  'tunnelSpecificData?': NotSpecifiedSchema,
  tunnelSrcAddress: type('string').describe('Source address of the tunnel.'),
  tunnelType: TunnelTypeSchema,
}).configure({ ref: 'TunnelInfo' })

export type TunnelInfo = typeof TunnelInfoSchema.infer

export const InterfaceDescriptorSchema = type({
  'dstIPAddress?': type('string').describe(
    'If the interface type is IP, the destination address identifies the IP address of the destination. Only used for dstInterface.',
  ),
  'dstMACAddress?': type('string').describe(
    'If the interface type is MAC, the destination address identifies the MAC address of the destination. Only used for dstInterface.',
  ),
  interfaceType: InterfaceTypeSchema,
  'srcMACAddress?': type('string').describe(
    'If the interface type is MAC, the source address identifies the MAC address of the interface.',
  ),
  'tunnelInfo?': TunnelInfoSchema,
}).configure({ ref: 'InterfaceDescriptor' })

export type InterfaceDescriptor = typeof InterfaceDescriptorSchema.infer

export const FilterTypeSchema = type("'FLOW' | 'PACKET'")
  .describe('Definition of filter type: per FLOW or PACKET')
  .configure({ ref: 'FilterType' })

export type FilterType = typeof FilterTypeSchema.infer

export const TrafficFilterSchema = type({
  'dSCP?': type('number.integer').describe(
    'Used to match all IPv4 packets that have the same DSCP.',
  ),
  'dstAddress?': type('string[]')
    .and(type('unknown[] >= 0'))
    .describe(
      'A IP address or a range of IP addresses.For IPv4, the IP address could be an IP address plus mask, or an individual IP address, or a range of IP addresses.For IPv6, the IP address could be an IP prefix, or a range of IP prefixes.',
    ),
  'dstPort?': type('string[]').and(type('unknown[] >= 0')).describe('A port or a range of ports.'),
  'dstTunnelPort?': type('string[]')
    .and(type('unknown[] >= 0'))
    .describe('Used for GTP tunnel based traffic rule.'),
  'protocol?': type('string[]')
    .and(type('unknown[] >= 0'))
    .describe('Specify the protocol of the traffic filter.'),
  'qCI?': type('number.integer').describe('Used to match all packets that have the same QCI.'),
  'srcAddress?': type('string[]')
    .and(type('unknown[] >= 0'))
    .describe(
      'An IP address or a range of IP addresses.For IPv4, the IP address could be an IP address plus mask, or an individual IP address, or a range of IP addresses.For IPv6, the IP address could be an IP prefix, or a range of IP prefixes.',
    ),
  'srcPort?': type('string[]').and(type('unknown[] >= 0')).describe('A port or a range of ports.'),
  'srcTunnelAddress?': type('string[]')
    .and(type('unknown[] >= 0'))
    .describe('Used for GTP tunnel based traffic rule.'),
  'srcTunnelPort?': type('string[]')
    .and(type('unknown[] >= 0'))
    .describe('Used for GTP tunnel based traffic rule.'),
  'tC?': type('number.integer').describe('Used to match all IPv6 packets that have the same TC.'),
  'tag?': type('string[]').and(type('unknown[] >= 0')).describe('Used for tag based traffic rule.'),
  'tgtTunnelAddress?': type('string[]')
    .and(type('unknown[] >= 0'))
    .describe('Used for GTP tunnel based traffic rule.'),
}).configure({ ref: 'TrafficFilter' })

export type TrafficFilter = typeof TrafficFilterSchema.infer

export const TrafficRuleDescriptorSchema = type({
  action: ActionSchema,
  'dstInterface?': type(type(InterfaceDescriptorSchema).array()).and(type('0 <= unknown[] <= 2')),
  filterType: FilterTypeSchema,
  priority: type('number.integer').describe(
    'Priority of this traffic rule. If traffic rule conflicts, the one with higher priority take precedence.',
  ),
  trafficFilter: type(type(TrafficFilterSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'The filter used to identify specific flow/packets that need to be handled by the MEC host.',
    ),
  trafficRuleId: type('string').describe('Identifies the traffic rule.'),
}).configure({ ref: 'TrafficRuleDescriptor' })

export type TrafficRuleDescriptor = typeof TrafficRuleDescriptorSchema.infer

export const ChangeAppInstanceStateOpConfigSchema = type('string')
  .describe('NFV')
  .configure({ ref: 'ChangeAppInstanceStateOpConfig' })

export type ChangeAppInstanceStateOpConfig = typeof ChangeAppInstanceStateOpConfigSchema.infer

export const SwImageDescriptorSchema = type('string')
  .describe('Ref NFV')
  .configure({ ref: 'SwImageDescriptor' })

export type SwImageDescriptor = typeof SwImageDescriptorSchema.infer

export const TerminateAppInstanceOpConfigSchema = type('string')
  .describe('NFV')
  .configure({ ref: 'TerminateAppInstanceOpConfig' })

export type TerminateAppInstanceOpConfig = typeof TerminateAppInstanceOpConfigSchema.infer

export const VirtualComputeDescriptionSchema = type('string')
  .describe('Ref NFV')
  .configure({ ref: 'VirtualComputeDescription' })

export type VirtualComputeDescription = typeof VirtualComputeDescriptionSchema.infer

export const VirtualStorageDescriptorSchema = type('string')
  .describe('Ref NFV')
  .configure({ ref: 'VirtualStorageDescriptor' })

export type VirtualStorageDescriptor = typeof VirtualStorageDescriptorSchema.infer

export const AppDSchema = type({
  appDId: type('string').describe(
    'Identifier of this MEC application descriptor. This attribute shall be globally unique. See note 1.',
  ),
  'appDNSRule?': type(type(DNSRuleDescriptorSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('Describes DNS rules the MEC application requires.'),
  appDVersion: type('string').describe('Identifies the version of the application descriptor.'),
  appDescription: type('string').describe('Human readable description of the MEC application.'),
  'appExtCpd?': type(type(AppExternalCpdSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('Describes external interface(s) exposed by this MEC application.'),
  'appFeatureOptional?': type(type(FeatureDependencySchema).array())
    .and(type('unknown[] >= 0'))
    .describe('Describes features a MEC application may use if available.'),
  'appFeatureRequired?': type(type(FeatureDependencySchema).array())
    .and(type('unknown[] >= 0'))
    .describe('Describes features a MEC application requires to run.'),
  'appInfoName?': type('string').describe('Human readable name for the MEC application.'),
  'appLatency?': LatencyDescriptorSchema,
  appName: type('string').describe('Name to identify the MEC application.'),
  appProvider: type('string').describe('Provider of the application and of the AppD.'),
  'appServiceOptional?': type(type(ServiceDependencySchema).array())
    .and(type('unknown[] >= 0'))
    .describe('Describes services a MEC application may use if available.'),
  'appServiceProduced?': type(type(ServiceDescriptorSchema).array())
    .and(type('unknown[] >= 0'))
    .describe(
      'Describes services a MEC application is able to produce to the platform or other MEC applications. Only relevant for service-producing apps.',
    ),
  'appServiceRequired?': type(type(ServiceDependencySchema).array())
    .and(type('unknown[] >= 0'))
    .describe('Describes services a MEC application requires to run.'),
  appSoftVersion: type('string').describe(
    'Identifies the version of software of the MEC application.',
  ),
  'appTrafficRule?': type(type(TrafficRuleDescriptorSchema).array())
    .and(type('unknown[] >= 0'))
    .describe('Describes traffic rules the MEC application requires.'),
  'changeAppInstanceStateOpConfig?': ChangeAppInstanceStateOpConfigSchema,
  mecVersion: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe(
      'Identifies version(s) of MEC system compatible with the MEC application described in this version of the AppD.',
    ),
  swImageDescriptor: SwImageDescriptorSchema,
  'terminateAppInstanceOpConfig?': TerminateAppInstanceOpConfigSchema,
  'transportDependencies?': type(type(TransportDependencySchema).array())
    .and(type('unknown[] >= 0'))
    .describe(
      'Transports, if any, that this application requires to be provided by the platform. These transports will be used by the application to deliver services provided by this application. Only relevant for service-producing apps. See note 2.',
    ),
  virtualComputeDescriptor: VirtualComputeDescriptionSchema,
  'virtualStorageDescriptor?': type(type(VirtualStorageDescriptorSchema).array())
    .and(type('unknown[] >= 0'))
    .describe(
      'Defines descriptors of virtual storage resources to be used by the MEC application.',
    ),
}).configure({ ref: 'AppD' })

export type AppD = typeof AppDSchema.infer

export const AppDIdSchema = type('string')
  .describe(
    'Identifier of this MEC application descriptor. This attribute shall be globally unique.',
  )
  .configure({ ref: 'AppDId' })

export type AppDId = typeof AppDIdSchema.infer

export const AppDVersionSchema = type('string')
  .describe('Identifies the version of the application descriptor.')
  .configure({ ref: 'AppDVersion' })

export type AppDVersion = typeof AppDVersionSchema.infer

export const AppNameSchema = type('string')
  .describe('Name to identify the MEC application.')
  .configure({ ref: 'AppName' })

export type AppName = typeof AppNameSchema.infer

export const AppPkgNotificationTypeSchema = type(
  "'AppPackageOnBoarded' | 'AppPacakgeEnabled' | 'AppPacakgeDisabled' | 'AppPackageDeleted'",
)
  .describe('Discriminator for the different notification types')
  .configure({ ref: 'AppPkg.NotificationType' })

export type AppPkgNotificationType = typeof AppPkgNotificationTypeSchema.infer

export const AppPkgOperationalStateSchema = type("'ENABLED' | 'DISABLED'")
  .describe(
    'Operational state of the onboarded application package: Ã¢â‚¬Â¢ENABLED: the application package can be used for instantiation of new application instances. Ã¢â‚¬Â¢DISABLED: the application package cannot be used for further application instantiation requests.',
  )
  .configure({ ref: 'AppPkg.OperationalState' })

export type AppPkgOperationalState = typeof AppPkgOperationalStateSchema.infer

export const AppPkgSubscriptionTypeSchema = type(
  "'AppPackageOnBoarding' | 'AppPacakgeOperationChange' | 'AppPackageDeletion'",
)
  .describe('Subscribed notification type.')
  .configure({ ref: 'AppPkg.SubscriptionType' })

export type AppPkgSubscriptionType = typeof AppPkgSubscriptionTypeSchema.infer

export const AppPkgArtifactInfoSchema = type('unknown')
  .describe(
    'Additional information of application package artifacts that are not application software images. Type is TBD',
  )
  .configure({ ref: 'AppPkgArtifactInfo' })

export type AppPkgArtifactInfo = typeof AppPkgArtifactInfoSchema.infer

export const AppPkgFilterSchema = type('string')
  .describe(
    'The attribute-based filter is to filter application packages on which the query applies.',
  )
  .configure({ ref: 'AppPkgFilter' })

export type AppPkgFilter = typeof AppPkgFilterSchema.infer

export const AppPkgIdSchema = type('string')
  .describe('Identifier of the onboarded application package.')
  .configure({ ref: 'AppPkgId' })

export type AppPkgId = typeof AppPkgIdSchema.infer

export const LinkTypeSchema = type({
  href: type('string.url').describe('URI referring to a resource'),
}).configure({ ref: 'LinkType' })

export type LinkType = typeof LinkTypeSchema.infer

export const AppPkgInfoLinksSchema = type({
  appD: LinkTypeSchema,
  appPkgContent: LinkTypeSchema,
  self: LinkTypeSchema,
})
  .describe('Links to resources related to this resource.')
  .configure({ ref: 'AppPkgInfo.links' })

export type AppPkgInfoLinks = typeof AppPkgInfoLinksSchema.infer

export const AppProviderSchema = type('string')
  .describe('Provider of the application and of the AppD.')
  .configure({ ref: 'AppProvider' })

export type AppProvider = typeof AppProviderSchema.infer

export const AppSoftwareVersionSchema = type('string')
  .describe(
    'Software version of the application. This is updated when there is any change to the software in the onboarded application package.',
  )
  .configure({ ref: 'AppSoftwareVersion' })

export type AppSoftwareVersion = typeof AppSoftwareVersionSchema.infer

export const HashSchema = type('string')
  .describe("'String 1 The hexadecimal value of the checksum'")
  .configure({ ref: 'Hash' })

export type Hash = typeof HashSchema.infer

export const ChecksumSchema = type({ algorithm: AlgorithmSchema, hash: HashSchema })
  .describe('')
  .configure({ ref: 'Checksum' })

export type Checksum = typeof ChecksumSchema.infer

export const OnboardingStateSchema = type("'CREATED' | 'UPLOADING' | 'PROCESSING' | 'ONBOARDED'")
  .describe('Onboarding state of application package')
  .configure({ ref: 'OnboardingState' })

export type OnboardingState = typeof OnboardingStateSchema.infer

export const AppPkgSWImageInfoSchema = type('unknown')
  .describe('Information of application software image in application package. Type is TBD')
  .configure({ ref: 'AppPkgSWImageInfo' })

export type AppPkgSWImageInfo = typeof AppPkgSWImageInfoSchema.infer

export const UsageStateSchema = type("'IN_USE' | 'NOT_IN_USE'")
  .describe('Usage state of the onboarded instance of the application package')
  .configure({ ref: 'UsageState' })

export type UsageState = typeof UsageStateSchema.infer

export const KeyValuePairsSchema = type('unknown')
  .describe(
    "'This data type represents a list of key-value pairs. The order of the pairs in the list is not significant. In JSON, a set of key-value pairs is represented as an object. It shall comply with the provisions defined in clause 4 of IETF RFC 8259'",
  )
  .configure({ ref: 'KeyValuePairs' })

export type KeyValuePairs = typeof KeyValuePairsSchema.infer

export const AppPkgInfoSchema = type({
  _links: AppPkgInfoLinksSchema,
  'additionalArtifacts?': AppPkgArtifactInfoSchema,
  appDId: AppDIdSchema,
  appDVersion: AppDVersionSchema,
  appName: AppNameSchema,
  'appProvider?': AppProviderSchema,
  appSoftwareVersion: AppSoftwareVersionSchema,
  checksum: ChecksumSchema,
  id: AppPkgIdSchema,
  onboardingState: OnboardingStateSchema,
  operationalState: AppPkgOperationalStateSchema,
  softwareImages: AppPkgSWImageInfoSchema,
  usageState: UsageStateSchema,
  'userDefinedData?': KeyValuePairsSchema,
})
  .describe(
    "'The data type AppPkgInfo represents the parameters for an application package resource'",
  )
  .configure({ ref: 'AppPkgInfo' })

export type AppPkgInfo = typeof AppPkgInfoSchema.infer

export const AppPkgInfoModificationsSchema = type({ operationState: "'DISABLED' | 'ENABLED'" })
  .describe("'The data type represents the operational state for an application package resource'")
  .configure({ ref: 'AppPkgInfoModifications' })

export type AppPkgInfoModifications = typeof AppPkgInfoModificationsSchema.infer

export const AppPkgNotificationLinksSchema = type({ subscription: LinkTypeSchema })
  .describe('Links to resources related to this resource.')
  .configure({ ref: 'AppPkgNotification.links' })

export type AppPkgNotificationLinks = typeof AppPkgNotificationLinksSchema.infer

export const AppPkgNotificationIdSchema = type('string')
  .describe("''")
  .configure({ ref: 'AppPkgNotification.Id' })

export type AppPkgNotificationId = typeof AppPkgNotificationIdSchema.infer

export const SubscriptionIdSchema = type('string')
  .describe('Identifier of the subscription related to this notification.')
  .configure({ ref: 'SubscriptionId' })

export type SubscriptionId = typeof SubscriptionIdSchema.infer

export const TimeStampSchema = type({
  nanoSeconds: type('number.integer').describe(
    'The nanoseconds part of the Time. Time is defined as Unix-time since January 1, 1970, 00:00:00 UTC.',
  ),
  seconds: type('number.integer').describe(
    'The seconds part of the Time. Time is defined as Unix-time since January 1, 1970, 00:00:00 UTC.',
  ),
}).configure({ ref: 'TimeStamp' })

export type TimeStamp = typeof TimeStampSchema.infer

export const AppPkgNotificationSchema = type({
  _links: AppPkgNotificationLinksSchema,
  appDId: AppDIdSchema,
  appPkgId: AppPkgIdSchema,
  id: AppPkgNotificationIdSchema,
  notificationType: AppPkgNotificationTypeSchema,
  operationalState: "'DISABLED' | 'ENABLED'",
  subscriptionId: SubscriptionIdSchema,
  timeStamp: TimeStampSchema,
})
  .describe(
    "'This data type represents an application package management notification for informing the subscribers about onboarding application package resources. The notification is triggered when a new application package is onboarded'",
  )
  .configure({ ref: 'AppPkgNotification' })

export type AppPkgNotification = typeof AppPkgNotificationSchema.infer

export const CallbackUriSchema = type('string.url')
  .describe('The URI of the endpoint for the notification to be sent to.')
  .configure({ ref: 'CallbackUri' })

export type CallbackUri = typeof CallbackUriSchema.infer

export const SubsctiptionTypeAppPkgSchema = type(
  "'AppPackageOnBoarding' | 'AppPacakgeOperationChange' | 'AppPackageDeletion'",
)
  .describe("'Subscribed notification type'")
  .configure({ ref: 'SubsctiptionType.AppPkg' })

export type SubsctiptionTypeAppPkg = typeof SubsctiptionTypeAppPkgSchema.infer

export const AppPkgSubscriptionSchema = type({
  'appPkgFilter?': type(AppPkgFilterSchema).array(),
  callbackUri: CallbackUriSchema,
  subsctiptionType: SubsctiptionTypeAppPkgSchema,
})
  .describe(
    '\'The data type represents the input parameters of "subscription operation" to notification of application package management for the onboarding, or operational state change of application package.\'',
  )
  .configure({ ref: 'AppPkgSubscription' })

export type AppPkgSubscription = typeof AppPkgSubscriptionSchema.infer

export const AppPkgSubscriptionInfoLinksSchema = type({ self: LinkTypeSchema })
  .describe('Links to resources related to this resource.')
  .configure({ ref: 'AppPkgSubscriptionInfo.links' })

export type AppPkgSubscriptionInfoLinks = typeof AppPkgSubscriptionInfoLinksSchema.infer

export const AppPkgSubscriptionInfoIdSchema = type('string')
  .describe("''")
  .configure({ ref: 'AppPkgSubscriptionInfo.Id' })

export type AppPkgSubscriptionInfoId = typeof AppPkgSubscriptionInfoIdSchema.infer

export const AppPkgSubscriptionInfoSchema = type({
  _links: AppPkgSubscriptionInfoLinksSchema,
  callbackUri: CallbackUriSchema,
  id: AppPkgSubscriptionInfoIdSchema,
  subscriptionType: AppPkgSubscriptionTypeSchema,
})
  .describe(
    "'The data type represents a subscription to notification of application package management for the onboarding, or operational state change of application package'",
  )
  .configure({ ref: 'AppPkgSubscriptionInfo' })

export type AppPkgSubscriptionInfo = typeof AppPkgSubscriptionInfoSchema.infer

export const HrefSchema = type('string.url')
  .describe('The URI referring to the subscription.')
  .configure({ ref: 'Href' })

export type Href = typeof HrefSchema.infer

export const SubscriptionsAppPkgSubscriptionSchema = type({
  href: HrefSchema,
  subsctiptionType: SubsctiptionTypeAppPkgSchema,
})
  .describe(
    '\'The data type represents the input parameters of "subscription operation" to notification of application package management for the onboarding, or operational state change of application package.\'',
  )
  .configure({ ref: 'Subscriptions.AppPkgSubscription' })

export type SubscriptionsAppPkgSubscription = typeof SubscriptionsAppPkgSubscriptionSchema.infer

export const AppPkgSubscriptionLinkListLinksSchema = type({
  self: LinkTypeSchema,
  'subscriptions?': type(SubscriptionsAppPkgSubscriptionSchema).array(),
})
  .describe('Links to resources related to this resource.')
  .configure({ ref: 'AppPkgSubscriptionLinkList.links' })

export type AppPkgSubscriptionLinkListLinks = typeof AppPkgSubscriptionLinkListLinksSchema.infer

export const AppPkgSubscriptionLinkListSchema = type({
  _links: AppPkgSubscriptionLinkListLinksSchema,
})
  .describe(
    "'The data type represents a subscription link list of notification on application package management'",
  )
  .configure({ ref: 'AppPkgSubscriptionLinkList' })

export type AppPkgSubscriptionLinkList = typeof AppPkgSubscriptionLinkListSchema.infer

export const URISchema = type('string').configure({ ref: 'URI' })

export type URI = typeof URISchema.infer

export const CreateAppPkgSchema = type({
  appPkgName: type('string').describe('Name of the application package to be onboarded.'),
  appPkgPath: URISchema,
  appPkgVersion: type('string').describe(
    'Version of the application package to be onboarded.\nThe appPkgName with appPkgVersion can be used to uniquely identify the application package.',
  ),
  'appProvider?': type('string').describe(
    "The provider's name of the application package to be onboarded.",
  ),
  checksum: ChecksumSchema,
  'userDefinedData?': KeyValuePairsSchema,
}).configure({ ref: 'CreateAppPkg' })

export type CreateAppPkg = typeof CreateAppPkgSchema.infer

export const ProblemDetailsSchema = type({
  'detail?': type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem',
  ),
  'instance?': type('string.url').describe(
    'A URI reference that identifies the specific occurrence of the problem',
  ),
  'status?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The HTTP status code for this occurrence of the problem',
  ),
  'title?': type('string').describe('A short, human-readable summary of the problem type'),
  'type?': type('string.url').describe(
    'A URI reference according to IETF RFC 3986 that identifies the problem type',
  ),
}).configure({ ref: 'ProblemDetails' })

export type ProblemDetails = typeof ProblemDetailsSchema.infer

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
