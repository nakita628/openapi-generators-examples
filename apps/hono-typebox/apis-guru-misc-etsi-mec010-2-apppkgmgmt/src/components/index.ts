import { Type, type Static } from 'typebox'

export const ActionSchema = Type.Union(
  [
    Type.Literal('DROP'),
    Type.Literal('FORWARD_DECAPSULATED'),
    Type.Literal('FORWARD_AS_IS'),
    Type.Literal('PASSTHROUGH'),
    Type.Literal('DUPLICATED_DECAPSULATED'),
    Type.Literal('DUPLICATE_AS_IS'),
  ],
  {
    description:
      "'Identifies the action of the MEC host data plane, when a packet matches the trafficFilter.'",
  },
)

export type Action = Static<typeof ActionSchema>

export const AlgorithmSchema = Type.String({
  description:
    ' Name of the algorithm used to generate the checksum,  as defined in ETSI GS NFV-SOL 004. For example, SHA-256, SHA-512.',
})

export type Algorithm = Static<typeof AlgorithmSchema>

export const IpAddressTypeSchema = Type.Union([Type.Literal('IP_V6'), Type.Literal('IP_V4')], {
  description: 'Specifies the IP address type',
})

export type IpAddressType = Static<typeof IpAddressTypeSchema>

export const DNSRuleDescriptorSchema = Type.Object({
  dnsRuleId: Type.String({ description: 'Identifies the DNS Rule' }),
  domainName: Type.String({ description: 'FQDN of the DNS rule' }),
  ipAddress: Type.String({ description: 'IP address given by the DNS rule' }),
  ipAddressType: IpAddressTypeSchema,
  ttl: Type.Optional(Type.Integer({ description: 'Time-to-live value' })),
})

export type DNSRuleDescriptor = Static<typeof DNSRuleDescriptorSchema>

export const VirtualNetworkInterfaceRequirementsSchema = Type.String()

export type VirtualNetworkInterfaceRequirements = Static<
  typeof VirtualNetworkInterfaceRequirementsSchema
>

export const AppExternalCpdSchema = Type.Object({
  inherited_attributes: Type.Object({}, { description: 'All attributes inherited from Cpd.' }),
  virtualNetworkInterfaceRequirements: Type.Optional(
    Type.Array(VirtualNetworkInterfaceRequirementsSchema, {
      minItems: 0,
      description:
        'Specifies requirements on a virtual network interface realizing the CPs instantiated from this CPD.',
    }),
  ),
})

export type AppExternalCpd = Static<typeof AppExternalCpdSchema>

export const FeatureDependencySchema = Type.Object({
  featureName: Type.String({
    description: 'The name of the feature, for example, UserApps, UEIdentity, etc.',
  }),
  version: Type.String({ description: 'The version of the feature.' }),
})

export type FeatureDependency = Static<typeof FeatureDependencySchema>

export const LatencyDescriptorSchema = Type.Object({
  maxLatency: Type.Integer({
    description:
      'The value of the maximum latency in nano seconds tolerated by the MEC application. See note.',
  }),
})

export type LatencyDescriptor = Static<typeof LatencyDescriptorSchema>

export const NotSpecifiedSchema = Type.String()

export type NotSpecified = Static<typeof NotSpecifiedSchema>

export const CategoryRefSchema = Type.Any({ description: 'See MEC011' })

export type CategoryRef = Static<typeof CategoryRefSchema>

export const SerializerTypesSchema = Type.String()

export type SerializerTypes = Static<typeof SerializerTypesSchema>

export const SecurityInfoSchema = Type.Any({ description: 'See MEC011' })

export type SecurityInfo = Static<typeof SecurityInfoSchema>

export const TransportTypesSchema = Type.String()

export type TransportTypes = Static<typeof TransportTypesSchema>

export const TransportDescriptorSchema = Type.Object({
  protocol: Type.String({
    description: 'The name of the protocol used. Shall be set to HTTP for a REST API.',
  }),
  security: SecurityInfoSchema,
  type: TransportTypesSchema,
  version: Type.String({ description: 'The version of the protocol used.' }),
})

export type TransportDescriptor = Static<typeof TransportDescriptorSchema>

export const TransportDependencySchema = Type.Object({
  labels: Type.Array(Type.String(), {
    minItems: 1,
    description:
      'Set of labels that allow to define groups of transport bindings. The mechanism of the grouping is defined below this table.',
  }),
  serializers: Type.Array(SerializerTypesSchema, {
    minItems: 1,
    description:
      'Information about the serializers in this transport binding, as defined in the SerializerTypes type in ETSI GS MEC 011 [i.4]. Support for at least one of the entries is required in conjunction with the transport.',
  }),
  transport: TransportDescriptorSchema,
})

export type TransportDependency = Static<typeof TransportDependencySchema>

export const ServiceDependencySchema = Type.Object({
  requestedPermissions: Type.Optional(
    Type.Array(NotSpecifiedSchema, {
      minItems: 0,
      description:
        'Requested permissions regarding the access of the application to the service. See clause 8.2 of ETSI GS MEC 009 [4].\nThe format of this attribute is left for the data model design stage.',
    }),
  ),
  serCategory: Type.Optional(CategoryRefSchema),
  serName: Type.String({
    description: 'The name of the service, for example, RNIS, LocationService, etc.',
  }),
  serTransportDependencies: Type.Optional(
    Type.Array(TransportDependencySchema, {
      minItems: 0,
      description:
        'Indicates transport and serialization format dependencies of consuming the service. Defaults to REST + JSON if absent. See note.',
    }),
  ),
  version: Type.String({ description: 'The version of the service.' }),
})

export type ServiceDependency = Static<typeof ServiceDependencySchema>

export const SerNameSchema = Type.String({
  description: 'The name of the service, for example, RNIS, LocationService, etc.',
})

export type SerName = Static<typeof SerNameSchema>

export const SerializersSchema = Type.Array(SerializerTypesSchema, {
  minItems: 1,
  description:
    "'Information about the serializers in this binding, as defined in the SerializerTypes type in ETSI GS MEC 011 '",
})

export type Serializers = Static<typeof SerializersSchema>

export const TransportsSupportedSchema = Type.Object(
  {
    serializers: Type.Optional(SerializersSchema),
    transport: Type.Optional(TransportDescriptorSchema),
    featureName: Type.Unknown(),
    version: Type.Unknown(),
  },
  {
    description:
      "'Indicates transports and serialization formats supported made available to the service-consuming application. Defaults to REST + JSON if absent.'",
  },
)

export type TransportsSupported = Static<typeof TransportsSupportedSchema>

export const SerVersionSchema = Type.String({ description: 'The version of the service.' })

export type SerVersion = Static<typeof SerVersionSchema>

export const ServiceDescriptorSchema = Type.Object(
  {
    serCategory: Type.Optional(CategoryRefSchema),
    serName: SerNameSchema,
    transportsSupported: Type.Optional(TransportsSupportedSchema),
    version: SerVersionSchema,
  },
  {
    description:
      "'The ServiceDescriptor data type describes a MEC service produced by a service-providing MEC application.'",
  },
)

export type ServiceDescriptor = Static<typeof ServiceDescriptorSchema>

export const InterfaceTypeSchema = Type.Union(
  [Type.Literal('TUNNEL'), Type.Literal('MAC'), Type.Literal('IP')],
  { description: 'Type of interface.' },
)

export type InterfaceType = Static<typeof InterfaceTypeSchema>

export const TunnelTypeSchema = Type.Union([Type.Literal('GTP-U'), Type.Literal('GRE')], {
  description: 'Type of tunnel.',
})

export type TunnelType = Static<typeof TunnelTypeSchema>

export const TunnelInfoSchema = Type.Object({
  tunnelDstAddress: Type.String({ description: 'Destination address of the tunnel.' }),
  tunnelSpecificData: Type.Optional(NotSpecifiedSchema),
  tunnelSrcAddress: Type.String({ description: 'Source address of the tunnel.' }),
  tunnelType: TunnelTypeSchema,
})

export type TunnelInfo = Static<typeof TunnelInfoSchema>

export const InterfaceDescriptorSchema = Type.Object({
  dstIPAddress: Type.Optional(
    Type.String({
      description:
        'If the interface type is IP, the destination address identifies the IP address of the destination. Only used for dstInterface.',
    }),
  ),
  dstMACAddress: Type.Optional(
    Type.String({
      description:
        'If the interface type is MAC, the destination address identifies the MAC address of the destination. Only used for dstInterface.',
    }),
  ),
  interfaceType: InterfaceTypeSchema,
  srcMACAddress: Type.Optional(
    Type.String({
      description:
        'If the interface type is MAC, the source address identifies the MAC address of the interface.',
    }),
  ),
  tunnelInfo: Type.Optional(TunnelInfoSchema),
})

export type InterfaceDescriptor = Static<typeof InterfaceDescriptorSchema>

export const FilterTypeSchema = Type.Union([Type.Literal('FLOW'), Type.Literal('PACKET')], {
  description: 'Definition of filter type: per FLOW or PACKET',
})

export type FilterType = Static<typeof FilterTypeSchema>

export const TrafficFilterSchema = Type.Object({
  dSCP: Type.Optional(
    Type.Integer({ description: 'Used to match all IPv4 packets that have the same DSCP.' }),
  ),
  dstAddress: Type.Optional(
    Type.Array(Type.String(), {
      minItems: 0,
      description:
        'A IP address or a range of IP addresses.For IPv4, the IP address could be an IP address plus mask, or an individual IP address, or a range of IP addresses.For IPv6, the IP address could be an IP prefix, or a range of IP prefixes.',
    }),
  ),
  dstPort: Type.Optional(
    Type.Array(Type.String(), { minItems: 0, description: 'A port or a range of ports.' }),
  ),
  dstTunnelPort: Type.Optional(
    Type.Array(Type.String(), {
      minItems: 0,
      description: 'Used for GTP tunnel based traffic rule.',
    }),
  ),
  protocol: Type.Optional(
    Type.Array(Type.String(), {
      minItems: 0,
      description: 'Specify the protocol of the traffic filter.',
    }),
  ),
  qCI: Type.Optional(
    Type.Integer({ description: 'Used to match all packets that have the same QCI.' }),
  ),
  srcAddress: Type.Optional(
    Type.Array(Type.String(), {
      minItems: 0,
      description:
        'An IP address or a range of IP addresses.For IPv4, the IP address could be an IP address plus mask, or an individual IP address, or a range of IP addresses.For IPv6, the IP address could be an IP prefix, or a range of IP prefixes.',
    }),
  ),
  srcPort: Type.Optional(
    Type.Array(Type.String(), { minItems: 0, description: 'A port or a range of ports.' }),
  ),
  srcTunnelAddress: Type.Optional(
    Type.Array(Type.String(), {
      minItems: 0,
      description: 'Used for GTP tunnel based traffic rule.',
    }),
  ),
  srcTunnelPort: Type.Optional(
    Type.Array(Type.String(), {
      minItems: 0,
      description: 'Used for GTP tunnel based traffic rule.',
    }),
  ),
  tC: Type.Optional(
    Type.Integer({ description: 'Used to match all IPv6 packets that have the same TC.' }),
  ),
  tag: Type.Optional(
    Type.Array(Type.String(), { minItems: 0, description: 'Used for tag based traffic rule.' }),
  ),
  tgtTunnelAddress: Type.Optional(
    Type.Array(Type.String(), {
      minItems: 0,
      description: 'Used for GTP tunnel based traffic rule.',
    }),
  ),
})

export type TrafficFilter = Static<typeof TrafficFilterSchema>

export const TrafficRuleDescriptorSchema = Type.Object({
  action: ActionSchema,
  dstInterface: Type.Optional(Type.Array(InterfaceDescriptorSchema, { minItems: 0, maxItems: 2 })),
  filterType: FilterTypeSchema,
  priority: Type.Integer({
    description:
      'Priority of this traffic rule. If traffic rule conflicts, the one with higher priority take precedence.',
  }),
  trafficFilter: Type.Array(TrafficFilterSchema, {
    minItems: 1,
    description:
      'The filter used to identify specific flow/packets that need to be handled by the MEC host.',
  }),
  trafficRuleId: Type.String({ description: 'Identifies the traffic rule.' }),
})

export type TrafficRuleDescriptor = Static<typeof TrafficRuleDescriptorSchema>

export const ChangeAppInstanceStateOpConfigSchema = Type.String({ description: 'NFV' })

export type ChangeAppInstanceStateOpConfig = Static<typeof ChangeAppInstanceStateOpConfigSchema>

export const SwImageDescriptorSchema = Type.String({ description: 'Ref NFV' })

export type SwImageDescriptor = Static<typeof SwImageDescriptorSchema>

export const TerminateAppInstanceOpConfigSchema = Type.String({ description: 'NFV' })

export type TerminateAppInstanceOpConfig = Static<typeof TerminateAppInstanceOpConfigSchema>

export const VirtualComputeDescriptionSchema = Type.String({ description: 'Ref NFV' })

export type VirtualComputeDescription = Static<typeof VirtualComputeDescriptionSchema>

export const VirtualStorageDescriptorSchema = Type.String({ description: 'Ref NFV' })

export type VirtualStorageDescriptor = Static<typeof VirtualStorageDescriptorSchema>

export const AppDSchema = Type.Object({
  appDId: Type.String({
    description:
      'Identifier of this MEC application descriptor. This attribute shall be globally unique. See note 1.',
  }),
  appDNSRule: Type.Optional(
    Type.Array(DNSRuleDescriptorSchema, {
      minItems: 0,
      description: 'Describes DNS rules the MEC application requires.',
    }),
  ),
  appDVersion: Type.String({
    description: 'Identifies the version of the application descriptor.',
  }),
  appDescription: Type.String({
    description: 'Human readable description of the MEC application.',
  }),
  appExtCpd: Type.Optional(
    Type.Array(AppExternalCpdSchema, {
      minItems: 0,
      description: 'Describes external interface(s) exposed by this MEC application.',
    }),
  ),
  appFeatureOptional: Type.Optional(
    Type.Array(FeatureDependencySchema, {
      minItems: 0,
      description: 'Describes features a MEC application may use if available.',
    }),
  ),
  appFeatureRequired: Type.Optional(
    Type.Array(FeatureDependencySchema, {
      minItems: 0,
      description: 'Describes features a MEC application requires to run.',
    }),
  ),
  appInfoName: Type.Optional(
    Type.String({ description: 'Human readable name for the MEC application.' }),
  ),
  appLatency: Type.Optional(LatencyDescriptorSchema),
  appName: Type.String({ description: 'Name to identify the MEC application.' }),
  appProvider: Type.String({ description: 'Provider of the application and of the AppD.' }),
  appServiceOptional: Type.Optional(
    Type.Array(ServiceDependencySchema, {
      minItems: 0,
      description: 'Describes services a MEC application may use if available.',
    }),
  ),
  appServiceProduced: Type.Optional(
    Type.Array(ServiceDescriptorSchema, {
      minItems: 0,
      description:
        'Describes services a MEC application is able to produce to the platform or other MEC applications. Only relevant for service-producing apps.',
    }),
  ),
  appServiceRequired: Type.Optional(
    Type.Array(ServiceDependencySchema, {
      minItems: 0,
      description: 'Describes services a MEC application requires to run.',
    }),
  ),
  appSoftVersion: Type.String({
    description: 'Identifies the version of software of the MEC application.',
  }),
  appTrafficRule: Type.Optional(
    Type.Array(TrafficRuleDescriptorSchema, {
      minItems: 0,
      description: 'Describes traffic rules the MEC application requires.',
    }),
  ),
  changeAppInstanceStateOpConfig: Type.Optional(ChangeAppInstanceStateOpConfigSchema),
  mecVersion: Type.Array(Type.String(), {
    minItems: 1,
    description:
      'Identifies version(s) of MEC system compatible with the MEC application described in this version of the AppD.',
  }),
  swImageDescriptor: SwImageDescriptorSchema,
  terminateAppInstanceOpConfig: Type.Optional(TerminateAppInstanceOpConfigSchema),
  transportDependencies: Type.Optional(
    Type.Array(TransportDependencySchema, {
      minItems: 0,
      description:
        'Transports, if any, that this application requires to be provided by the platform. These transports will be used by the application to deliver services provided by this application. Only relevant for service-producing apps. See note 2.',
    }),
  ),
  virtualComputeDescriptor: VirtualComputeDescriptionSchema,
  virtualStorageDescriptor: Type.Optional(
    Type.Array(VirtualStorageDescriptorSchema, {
      minItems: 0,
      description:
        'Defines descriptors of virtual storage resources to be used by the MEC application.',
    }),
  ),
})

export type AppD = Static<typeof AppDSchema>

export const AppDIdSchema = Type.String({
  description:
    'Identifier of this MEC application descriptor. This attribute shall be globally unique.',
})

export type AppDId = Static<typeof AppDIdSchema>

export const AppDVersionSchema = Type.String({
  description: 'Identifies the version of the application descriptor.',
})

export type AppDVersion = Static<typeof AppDVersionSchema>

export const AppNameSchema = Type.String({ description: 'Name to identify the MEC application.' })

export type AppName = Static<typeof AppNameSchema>

export const AppPkgNotificationTypeSchema = Type.Union(
  [
    Type.Literal('AppPackageOnBoarded'),
    Type.Literal('AppPacakgeEnabled'),
    Type.Literal('AppPacakgeDisabled'),
    Type.Literal('AppPackageDeleted'),
  ],
  { description: 'Discriminator for the different notification types' },
)

export type AppPkgNotificationType = Static<typeof AppPkgNotificationTypeSchema>

export const AppPkgOperationalStateSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  {
    description:
      'Operational state of the onboarded application package: Ã¢â‚¬Â¢ENABLED: the application package can be used for instantiation of new application instances. Ã¢â‚¬Â¢DISABLED: the application package cannot be used for further application instantiation requests.',
  },
)

export type AppPkgOperationalState = Static<typeof AppPkgOperationalStateSchema>

export const AppPkgSubscriptionTypeSchema = Type.Union(
  [
    Type.Literal('AppPackageOnBoarding'),
    Type.Literal('AppPacakgeOperationChange'),
    Type.Literal('AppPackageDeletion'),
  ],
  { description: 'Subscribed notification type.' },
)

export type AppPkgSubscriptionType = Static<typeof AppPkgSubscriptionTypeSchema>

export const AppPkgArtifactInfoSchema = Type.Any({
  description:
    'Additional information of application package artifacts that are not application software images. Type is TBD',
})

export type AppPkgArtifactInfo = Static<typeof AppPkgArtifactInfoSchema>

export const AppPkgFilterSchema = Type.String({
  description:
    'The attribute-based filter is to filter application packages on which the query applies.',
})

export type AppPkgFilter = Static<typeof AppPkgFilterSchema>

export const AppPkgIdSchema = Type.String({
  description: 'Identifier of the onboarded application package.',
})

export type AppPkgId = Static<typeof AppPkgIdSchema>

export const LinkTypeSchema = Type.Object({
  href: Type.String({ format: 'uri', description: 'URI referring to a resource' }),
})

export type LinkType = Static<typeof LinkTypeSchema>

export const AppPkgInfoLinksSchema = Type.Object(
  { appD: LinkTypeSchema, appPkgContent: LinkTypeSchema, self: LinkTypeSchema },
  { description: 'Links to resources related to this resource.' },
)

export type AppPkgInfoLinks = Static<typeof AppPkgInfoLinksSchema>

export const AppProviderSchema = Type.String({
  description: 'Provider of the application and of the AppD.',
})

export type AppProvider = Static<typeof AppProviderSchema>

export const AppSoftwareVersionSchema = Type.String({
  description:
    'Software version of the application. This is updated when there is any change to the software in the onboarded application package.',
})

export type AppSoftwareVersion = Static<typeof AppSoftwareVersionSchema>

export const HashSchema = Type.String({
  description: "'String 1 The hexadecimal value of the checksum'",
})

export type Hash = Static<typeof HashSchema>

export const ChecksumSchema = Type.Object(
  { algorithm: AlgorithmSchema, hash: HashSchema },
  { description: '' },
)

export type Checksum = Static<typeof ChecksumSchema>

export const OnboardingStateSchema = Type.Union(
  [
    Type.Literal('CREATED'),
    Type.Literal('UPLOADING'),
    Type.Literal('PROCESSING'),
    Type.Literal('ONBOARDED'),
  ],
  { description: 'Onboarding state of application package' },
)

export type OnboardingState = Static<typeof OnboardingStateSchema>

export const AppPkgSWImageInfoSchema = Type.Any({
  description: 'Information of application software image in application package. Type is TBD',
})

export type AppPkgSWImageInfo = Static<typeof AppPkgSWImageInfoSchema>

export const UsageStateSchema = Type.Union([Type.Literal('IN_USE'), Type.Literal('NOT_IN_USE')], {
  description: 'Usage state of the onboarded instance of the application package',
})

export type UsageState = Static<typeof UsageStateSchema>

export const KeyValuePairsSchema = Type.Any({
  description:
    "'This data type represents a list of key-value pairs. The order of the pairs in the list is not significant. In JSON, a set of key-value pairs is represented as an object. It shall comply with the provisions defined in clause 4 of IETF RFC 8259'",
})

export type KeyValuePairs = Static<typeof KeyValuePairsSchema>

export const AppPkgInfoSchema = Type.Object(
  {
    _links: AppPkgInfoLinksSchema,
    additionalArtifacts: Type.Optional(AppPkgArtifactInfoSchema),
    appDId: AppDIdSchema,
    appDVersion: AppDVersionSchema,
    appName: AppNameSchema,
    appProvider: Type.Optional(AppProviderSchema),
    appSoftwareVersion: AppSoftwareVersionSchema,
    checksum: ChecksumSchema,
    id: AppPkgIdSchema,
    onboardingState: OnboardingStateSchema,
    operationalState: AppPkgOperationalStateSchema,
    softwareImages: AppPkgSWImageInfoSchema,
    usageState: UsageStateSchema,
    userDefinedData: Type.Optional(KeyValuePairsSchema),
  },
  {
    description:
      "'The data type AppPkgInfo represents the parameters for an application package resource'",
  },
)

export type AppPkgInfo = Static<typeof AppPkgInfoSchema>

export const AppPkgInfoModificationsSchema = Type.Object(
  { operationState: Type.Union([Type.Literal('DISABLED'), Type.Literal('ENABLED')]) },
  {
    description:
      "'The data type represents the operational state for an application package resource'",
  },
)

export type AppPkgInfoModifications = Static<typeof AppPkgInfoModificationsSchema>

export const AppPkgNotificationLinksSchema = Type.Object(
  { subscription: LinkTypeSchema },
  { description: 'Links to resources related to this resource.' },
)

export type AppPkgNotificationLinks = Static<typeof AppPkgNotificationLinksSchema>

export const AppPkgNotificationIdSchema = Type.String({ description: "''" })

export type AppPkgNotificationId = Static<typeof AppPkgNotificationIdSchema>

export const SubscriptionIdSchema = Type.String({
  description: 'Identifier of the subscription related to this notification.',
})

export type SubscriptionId = Static<typeof SubscriptionIdSchema>

export const TimeStampSchema = Type.Object({
  nanoSeconds: Type.Integer({
    description:
      'The nanoseconds part of the Time. Time is defined as Unix-time since January 1, 1970, 00:00:00 UTC.',
  }),
  seconds: Type.Integer({
    description:
      'The seconds part of the Time. Time is defined as Unix-time since January 1, 1970, 00:00:00 UTC.',
  }),
})

export type TimeStamp = Static<typeof TimeStampSchema>

export const AppPkgNotificationSchema = Type.Object(
  {
    _links: AppPkgNotificationLinksSchema,
    appDId: AppDIdSchema,
    appPkgId: AppPkgIdSchema,
    id: AppPkgNotificationIdSchema,
    notificationType: AppPkgNotificationTypeSchema,
    operationalState: Type.Union([Type.Literal('DISABLED'), Type.Literal('ENABLED')]),
    subscriptionId: SubscriptionIdSchema,
    timeStamp: TimeStampSchema,
  },
  {
    description:
      "'This data type represents an application package management notification for informing the subscribers about onboarding application package resources. The notification is triggered when a new application package is onboarded'",
  },
)

export type AppPkgNotification = Static<typeof AppPkgNotificationSchema>

export const CallbackUriSchema = Type.String({
  format: 'uri',
  description: 'The URI of the endpoint for the notification to be sent to.',
})

export type CallbackUri = Static<typeof CallbackUriSchema>

export const SubsctiptionTypeAppPkgSchema = Type.Union(
  [
    Type.Literal('AppPackageOnBoarding'),
    Type.Literal('AppPacakgeOperationChange'),
    Type.Literal('AppPackageDeletion'),
  ],
  { description: "'Subscribed notification type'" },
)

export type SubsctiptionTypeAppPkg = Static<typeof SubsctiptionTypeAppPkgSchema>

export const AppPkgSubscriptionSchema = Type.Object(
  {
    appPkgFilter: Type.Optional(Type.Array(AppPkgFilterSchema)),
    callbackUri: CallbackUriSchema,
    subsctiptionType: SubsctiptionTypeAppPkgSchema,
  },
  {
    description:
      '\'The data type represents the input parameters of "subscription operation" to notification of application package management for the onboarding, or operational state change of application package.\'',
  },
)

export type AppPkgSubscription = Static<typeof AppPkgSubscriptionSchema>

export const AppPkgSubscriptionInfoLinksSchema = Type.Object(
  { self: LinkTypeSchema },
  { description: 'Links to resources related to this resource.' },
)

export type AppPkgSubscriptionInfoLinks = Static<typeof AppPkgSubscriptionInfoLinksSchema>

export const AppPkgSubscriptionInfoIdSchema = Type.String({ description: "''" })

export type AppPkgSubscriptionInfoId = Static<typeof AppPkgSubscriptionInfoIdSchema>

export const AppPkgSubscriptionInfoSchema = Type.Object(
  {
    _links: AppPkgSubscriptionInfoLinksSchema,
    callbackUri: CallbackUriSchema,
    id: AppPkgSubscriptionInfoIdSchema,
    subscriptionType: AppPkgSubscriptionTypeSchema,
  },
  {
    description:
      "'The data type represents a subscription to notification of application package management for the onboarding, or operational state change of application package'",
  },
)

export type AppPkgSubscriptionInfo = Static<typeof AppPkgSubscriptionInfoSchema>

export const HrefSchema = Type.String({
  format: 'uri',
  description: 'The URI referring to the subscription.',
})

export type Href = Static<typeof HrefSchema>

export const SubscriptionsAppPkgSubscriptionSchema = Type.Object(
  { href: HrefSchema, subsctiptionType: SubsctiptionTypeAppPkgSchema },
  {
    description:
      '\'The data type represents the input parameters of "subscription operation" to notification of application package management for the onboarding, or operational state change of application package.\'',
  },
)

export type SubscriptionsAppPkgSubscription = Static<typeof SubscriptionsAppPkgSubscriptionSchema>

export const AppPkgSubscriptionLinkListLinksSchema = Type.Object(
  {
    self: LinkTypeSchema,
    subscriptions: Type.Optional(Type.Array(SubscriptionsAppPkgSubscriptionSchema)),
  },
  { description: 'Links to resources related to this resource.' },
)

export type AppPkgSubscriptionLinkListLinks = Static<typeof AppPkgSubscriptionLinkListLinksSchema>

export const AppPkgSubscriptionLinkListSchema = Type.Object(
  { _links: AppPkgSubscriptionLinkListLinksSchema },
  {
    description:
      "'The data type represents a subscription link list of notification on application package management'",
  },
)

export type AppPkgSubscriptionLinkList = Static<typeof AppPkgSubscriptionLinkListSchema>

export const URISchema = Type.String()

export type URI = Static<typeof URISchema>

export const CreateAppPkgSchema = Type.Object({
  appPkgName: Type.String({ description: 'Name of the application package to be onboarded.' }),
  appPkgPath: URISchema,
  appPkgVersion: Type.String({
    description:
      'Version of the application package to be onboarded.\nThe appPkgName with appPkgVersion can be used to uniquely identify the application package.',
  }),
  appProvider: Type.Optional(
    Type.String({ description: "The provider's name of the application package to be onboarded." }),
  ),
  checksum: ChecksumSchema,
  userDefinedData: Type.Optional(KeyValuePairsSchema),
})

export type CreateAppPkg = Static<typeof CreateAppPkgSchema>

export const ProblemDetailsSchema = Type.Object({
  detail: Type.Optional(
    Type.String({
      description: 'A human-readable explanation specific to this occurrence of the problem',
    }),
  ),
  instance: Type.Optional(
    Type.String({
      format: 'uri',
      description: 'A URI reference that identifies the specific occurrence of the problem',
    }),
  ),
  status: Type.Optional(
    Type.Integer({ description: 'The HTTP status code for this occurrence of the problem' }),
  ),
  title: Type.Optional(
    Type.String({ description: 'A short, human-readable summary of the problem type' }),
  ),
  type: Type.Optional(
    Type.String({
      format: 'uri',
      description: 'A URI reference according to IETF RFC 3986 that identifies the problem type',
    }),
  ),
})

export type ProblemDetails = Static<typeof ProblemDetailsSchema>

export const _204Response = { description: 'No Content' }
export const _206Response = { description: 'Partial content' }
export const _400Response = {
  content: { 'application/json': { schema: ProblemDetailsSchema } },
  description:
    'Bad Request : used to indicate that incorrect parameters were passed to the request.',
}
export const _401Response = {
  content: { 'application/json': { schema: ProblemDetailsSchema } },
  description: 'Unauthorized :  used when the client did not submit credentials.',
}
export const _403Response = {
  content: { 'application/json': { schema: ProblemDetailsSchema } },
  description: 'Forbidden :  operation is not allowed given the current status of the resource.',
}
export const _404Response = {
  content: { 'application/json': { schema: ProblemDetailsSchema } },
  description:
    'Not Found :  used when a client provided a URI that cannot be mapped to a valid resource URI.',
}
export const _406Response = {
  content: { 'application/json': { schema: ProblemDetailsSchema } },
  description:
    'Not Acceptable : used to indicate that the server cannot provide the any of the content formats supported by the client.',
}
export const _409Response = {
  content: { 'application/json': { schema: ProblemDetailsSchema } },
  description:
    'Conflict : The operation cannot be executed currently, due to a conflict with the state of the resource',
}
export const _412Response = {
  content: { 'application/json': { schema: ProblemDetailsSchema } },
  description:
    'Precondition failed :  used when a condition has failed during conditional requests, e.g. when using ETags to avoid write conflicts when using PUT',
}
export const _414Response = {
  content: { 'application/json': { schema: ProblemDetailsSchema } },
  description:
    'URI Too Long : used to indicate that the server is refusing to process the request because the request URI is longer than the server is willing or able to process.',
}
export const _415Response = {
  content: { 'application/json': { schema: ProblemDetailsSchema } },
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
      schema: ProblemDetailsSchema,
    },
  },
  description:
    'Unprocessable Entity : used to indicate that the server understands the content type of the request entity and that the syntax of the request entity is correct but that the server is unable to process the contained instructions. This error condition can occur if an JSON request body is syntactically correct but semantically incorrect, for example if the target area for the request is considered too large. This error condition can also occur if the capabilities required by the request are not supported.',
}
export const _429Response = {
  content: { 'application/json': { schema: ProblemDetailsSchema } },
  description: 'Too Many Requests : used when a rate limiter has triggered.',
}
export const AppPkgContent200Response = {
  description:
    'The payload body shall contain a copy of the file representing the AppD or a ZIP file that contains the file or multiple files representing the AppD.',
}
