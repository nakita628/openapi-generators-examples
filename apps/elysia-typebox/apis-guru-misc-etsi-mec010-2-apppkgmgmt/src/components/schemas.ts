import { t } from 'elysia'

export const ActionSchema = t.UnionEnum(
  [
    'DROP',
    'FORWARD_DECAPSULATED',
    'FORWARD_AS_IS',
    'PASSTHROUGH',
    'DUPLICATED_DECAPSULATED',
    'DUPLICATE_AS_IS',
  ],
  {
    description:
      "'Identifies the action of the MEC host data plane, when a packet matches the trafficFilter.'",
    default: undefined,
  },
)

export const AlgorithmSchema = t.String({
  description:
    ' Name of the algorithm used to generate the checksum,  as defined in ETSI GS NFV-SOL 004. For example, SHA-256, SHA-512.',
})

export const IpAddressTypeSchema = t.UnionEnum(['IP_V6', 'IP_V4'], {
  description: 'Specifies the IP address type',
  default: undefined,
})

export const DNSRuleDescriptorSchema = t.Object({
  dnsRuleId: t.String({ description: 'Identifies the DNS Rule' }),
  domainName: t.String({ description: 'FQDN of the DNS rule' }),
  ipAddress: t.String({ description: 'IP address given by the DNS rule' }),
  ipAddressType: IpAddressTypeSchema,
  ttl: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Time-to-live value' })),
})

export const VirtualNetworkInterfaceRequirementsSchema = t.String()

export const AppExternalCpdSchema = t.Object({
  inherited_attributes: t.Object({}, { description: 'All attributes inherited from Cpd.' }),
  virtualNetworkInterfaceRequirements: t.Optional(
    t.Array(VirtualNetworkInterfaceRequirementsSchema, {
      minItems: 0,
      description:
        'Specifies requirements on a virtual network interface realizing the CPs instantiated from this CPD.',
    }),
  ),
})

export const FeatureDependencySchema = t.Object({
  featureName: t.String({
    description: 'The name of the feature, for example, UserApps, UEIdentity, etc.',
  }),
  version: t.String({ description: 'The version of the feature.' }),
})

export const LatencyDescriptorSchema = t.Object({
  maxLatency: t.Integer({
    format: 'Uint32',
    maximum: 9007199254740991,
    description:
      'The value of the maximum latency in nano seconds tolerated by the MEC application. See note.',
  }),
})

export const NotSpecifiedSchema = t.String()

export const CategoryRefSchema = t.Unknown()

export const SerializerTypesSchema = t.String()

export const SecurityInfoSchema = t.Unknown()

export const TransportTypesSchema = t.String()

export const TransportDescriptorSchema = t.Object({
  protocol: t.String({
    description: 'The name of the protocol used. Shall be set to HTTP for a REST API.',
  }),
  security: SecurityInfoSchema,
  type: TransportTypesSchema,
  version: t.String({ description: 'The version of the protocol used.' }),
})

export const TransportDependencySchema = t.Object({
  labels: t.Array(t.String(), {
    minItems: 1,
    description:
      'Set of labels that allow to define groups of transport bindings. The mechanism of the grouping is defined below this table.',
  }),
  serializers: t.Array(SerializerTypesSchema, {
    minItems: 1,
    description:
      'Information about the serializers in this transport binding, as defined in the SerializerTypes type in ETSI GS MEC 011 [i.4]. Support for at least one of the entries is required in conjunction with the transport.',
  }),
  transport: TransportDescriptorSchema,
})

export const ServiceDependencySchema = t.Object({
  requestedPermissions: t.Optional(
    t.Array(NotSpecifiedSchema, {
      minItems: 0,
      description:
        'Requested permissions regarding the access of the application to the service. See clause 8.2 of ETSI GS MEC 009 [4].\nThe format of this attribute is left for the data model design stage.',
    }),
  ),
  serCategory: t.Optional(CategoryRefSchema),
  serName: t.String({
    description: 'The name of the service, for example, RNIS, LocationService, etc.',
  }),
  serTransportDependencies: t.Optional(
    t.Array(TransportDependencySchema, {
      minItems: 0,
      description:
        'Indicates transport and serialization format dependencies of consuming the service. Defaults to REST + JSON if absent. See note.',
    }),
  ),
  version: t.String({ description: 'The version of the service.' }),
})

export const SerNameSchema = t.String({
  description: 'The name of the service, for example, RNIS, LocationService, etc.',
})

export const SerializersSchema = t.Array(SerializerTypesSchema, {
  minItems: 1,
  description:
    "'Information about the serializers in this binding, as defined in the SerializerTypes type in ETSI GS MEC 011 '",
})

export const TransportsSupportedSchema = t.Object(
  { serializers: t.Optional(SerializersSchema), transport: t.Optional(TransportDescriptorSchema) },
  {
    description:
      "'Indicates transports and serialization formats supported made available to the service-consuming application. Defaults to REST + JSON if absent.'",
  },
)

export const SerVersionSchema = t.String({ description: 'The version of the service.' })

export const ServiceDescriptorSchema = t.Object(
  {
    serCategory: t.Optional(CategoryRefSchema),
    serName: SerNameSchema,
    transportsSupported: t.Optional(TransportsSupportedSchema),
    version: SerVersionSchema,
  },
  {
    description:
      "'The ServiceDescriptor data type describes a MEC service produced by a service-providing MEC application.'",
  },
)

export const InterfaceTypeSchema = t.UnionEnum(['TUNNEL', 'MAC', 'IP'], {
  description: 'Type of interface.',
  default: undefined,
})

export const TunnelTypeSchema = t.UnionEnum(['GTP-U', 'GRE'], {
  description: 'Type of tunnel.',
  default: undefined,
})

export const TunnelInfoSchema = t.Object({
  tunnelDstAddress: t.String({ description: 'Destination address of the tunnel.' }),
  tunnelSpecificData: t.Optional(NotSpecifiedSchema),
  tunnelSrcAddress: t.String({ description: 'Source address of the tunnel.' }),
  tunnelType: TunnelTypeSchema,
})

export const InterfaceDescriptorSchema = t.Object({
  dstIPAddress: t.Optional(
    t.String({
      description:
        'If the interface type is IP, the destination address identifies the IP address of the destination. Only used for dstInterface.',
    }),
  ),
  dstMACAddress: t.Optional(
    t.String({
      description:
        'If the interface type is MAC, the destination address identifies the MAC address of the destination. Only used for dstInterface.',
    }),
  ),
  interfaceType: InterfaceTypeSchema,
  srcMACAddress: t.Optional(
    t.String({
      description:
        'If the interface type is MAC, the source address identifies the MAC address of the interface.',
    }),
  ),
  tunnelInfo: t.Optional(TunnelInfoSchema),
})

export const FilterTypeSchema = t.UnionEnum(['FLOW', 'PACKET'], {
  description: 'Definition of filter type: per FLOW or PACKET',
  default: undefined,
})

export const TrafficFilterSchema = t.Object({
  dSCP: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Used to match all IPv4 packets that have the same DSCP.',
    }),
  ),
  dstAddress: t.Optional(
    t.Array(t.String(), {
      minItems: 0,
      description:
        'A IP address or a range of IP addresses.For IPv4, the IP address could be an IP address plus mask, or an individual IP address, or a range of IP addresses.For IPv6, the IP address could be an IP prefix, or a range of IP prefixes.',
    }),
  ),
  dstPort: t.Optional(
    t.Array(t.String(), { minItems: 0, description: 'A port or a range of ports.' }),
  ),
  dstTunnelPort: t.Optional(
    t.Array(t.String(), { minItems: 0, description: 'Used for GTP tunnel based traffic rule.' }),
  ),
  protocol: t.Optional(
    t.Array(t.String(), {
      minItems: 0,
      description: 'Specify the protocol of the traffic filter.',
    }),
  ),
  qCI: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Used to match all packets that have the same QCI.',
    }),
  ),
  srcAddress: t.Optional(
    t.Array(t.String(), {
      minItems: 0,
      description:
        'An IP address or a range of IP addresses.For IPv4, the IP address could be an IP address plus mask, or an individual IP address, or a range of IP addresses.For IPv6, the IP address could be an IP prefix, or a range of IP prefixes.',
    }),
  ),
  srcPort: t.Optional(
    t.Array(t.String(), { minItems: 0, description: 'A port or a range of ports.' }),
  ),
  srcTunnelAddress: t.Optional(
    t.Array(t.String(), { minItems: 0, description: 'Used for GTP tunnel based traffic rule.' }),
  ),
  srcTunnelPort: t.Optional(
    t.Array(t.String(), { minItems: 0, description: 'Used for GTP tunnel based traffic rule.' }),
  ),
  tC: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Used to match all IPv6 packets that have the same TC.',
    }),
  ),
  tag: t.Optional(
    t.Array(t.String(), { minItems: 0, description: 'Used for tag based traffic rule.' }),
  ),
  tgtTunnelAddress: t.Optional(
    t.Array(t.String(), { minItems: 0, description: 'Used for GTP tunnel based traffic rule.' }),
  ),
})

export const TrafficRuleDescriptorSchema = t.Object({
  action: ActionSchema,
  dstInterface: t.Optional(t.Array(InterfaceDescriptorSchema, { minItems: 0, maxItems: 2 })),
  filterType: FilterTypeSchema,
  priority: t.Integer({
    maximum: 9007199254740991,
    description:
      'Priority of this traffic rule. If traffic rule conflicts, the one with higher priority take precedence.',
  }),
  trafficFilter: t.Array(TrafficFilterSchema, {
    minItems: 1,
    description:
      'The filter used to identify specific flow/packets that need to be handled by the MEC host.',
  }),
  trafficRuleId: t.String({ description: 'Identifies the traffic rule.' }),
})

export const ChangeAppInstanceStateOpConfigSchema = t.String({ description: 'NFV' })

export const SwImageDescriptorSchema = t.String({ description: 'Ref NFV' })

export const TerminateAppInstanceOpConfigSchema = t.String({ description: 'NFV' })

export const VirtualComputeDescriptionSchema = t.String({ description: 'Ref NFV' })

export const VirtualStorageDescriptorSchema = t.String({ description: 'Ref NFV' })

export const AppDSchema = t.Object({
  appDId: t.String({
    description:
      'Identifier of this MEC application descriptor. This attribute shall be globally unique. See note 1.',
  }),
  appDNSRule: t.Optional(
    t.Array(DNSRuleDescriptorSchema, {
      minItems: 0,
      description: 'Describes DNS rules the MEC application requires.',
    }),
  ),
  appDVersion: t.String({ description: 'Identifies the version of the application descriptor.' }),
  appDescription: t.String({ description: 'Human readable description of the MEC application.' }),
  appExtCpd: t.Optional(
    t.Array(AppExternalCpdSchema, {
      minItems: 0,
      description: 'Describes external interface(s) exposed by this MEC application.',
    }),
  ),
  appFeatureOptional: t.Optional(
    t.Array(FeatureDependencySchema, {
      minItems: 0,
      description: 'Describes features a MEC application may use if available.',
    }),
  ),
  appFeatureRequired: t.Optional(
    t.Array(FeatureDependencySchema, {
      minItems: 0,
      description: 'Describes features a MEC application requires to run.',
    }),
  ),
  appInfoName: t.Optional(
    t.String({ description: 'Human readable name for the MEC application.' }),
  ),
  appLatency: t.Optional(LatencyDescriptorSchema),
  appName: t.String({ description: 'Name to identify the MEC application.' }),
  appProvider: t.String({ description: 'Provider of the application and of the AppD.' }),
  appServiceOptional: t.Optional(
    t.Array(ServiceDependencySchema, {
      minItems: 0,
      description: 'Describes services a MEC application may use if available.',
    }),
  ),
  appServiceProduced: t.Optional(
    t.Array(ServiceDescriptorSchema, {
      minItems: 0,
      description:
        'Describes services a MEC application is able to produce to the platform or other MEC applications. Only relevant for service-producing apps.',
    }),
  ),
  appServiceRequired: t.Optional(
    t.Array(ServiceDependencySchema, {
      minItems: 0,
      description: 'Describes services a MEC application requires to run.',
    }),
  ),
  appSoftVersion: t.String({
    description: 'Identifies the version of software of the MEC application.',
  }),
  appTrafficRule: t.Optional(
    t.Array(TrafficRuleDescriptorSchema, {
      minItems: 0,
      description: 'Describes traffic rules the MEC application requires.',
    }),
  ),
  changeAppInstanceStateOpConfig: t.Optional(ChangeAppInstanceStateOpConfigSchema),
  mecVersion: t.Array(t.String(), {
    minItems: 1,
    description:
      'Identifies version(s) of MEC system compatible with the MEC application described in this version of the AppD.',
  }),
  swImageDescriptor: SwImageDescriptorSchema,
  terminateAppInstanceOpConfig: t.Optional(TerminateAppInstanceOpConfigSchema),
  transportDependencies: t.Optional(
    t.Array(TransportDependencySchema, {
      minItems: 0,
      description:
        'Transports, if any, that this application requires to be provided by the platform. These transports will be used by the application to deliver services provided by this application. Only relevant for service-producing apps. See note 2.',
    }),
  ),
  virtualComputeDescriptor: VirtualComputeDescriptionSchema,
  virtualStorageDescriptor: t.Optional(
    t.Array(VirtualStorageDescriptorSchema, {
      minItems: 0,
      description:
        'Defines descriptors of virtual storage resources to be used by the MEC application.',
    }),
  ),
})

export const AppDIdSchema = t.String({
  description:
    'Identifier of this MEC application descriptor. This attribute shall be globally unique.',
})

export const AppDVersionSchema = t.String({
  description: 'Identifies the version of the application descriptor.',
})

export const AppNameSchema = t.String({ description: 'Name to identify the MEC application.' })

export const AppPkgNotificationTypeSchema = t.UnionEnum(
  ['AppPackageOnBoarded', 'AppPacakgeEnabled', 'AppPacakgeDisabled', 'AppPackageDeleted'],
  { description: 'Discriminator for the different notification types', default: undefined },
)

export const AppPkgOperationalStateSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  description:
    'Operational state of the onboarded application package: Ã¢â‚¬Â¢ENABLED: the application package can be used for instantiation of new application instances. Ã¢â‚¬Â¢DISABLED: the application package cannot be used for further application instantiation requests.',
  default: undefined,
})

export const AppPkgSubscriptionTypeSchema = t.UnionEnum(
  ['AppPackageOnBoarding', 'AppPacakgeOperationChange', 'AppPackageDeletion'],
  { description: 'Subscribed notification type.', default: undefined },
)

export const AppPkgArtifactInfoSchema = t.Unknown()

export const AppPkgFilterSchema = t.String({
  description:
    'The attribute-based filter is to filter application packages on which the query applies.',
})

export const AppPkgIdSchema = t.String({
  description: 'Identifier of the onboarded application package.',
})

export const LinkTypeSchema = t.Object({
  href: t.String({ format: 'uri', description: 'URI referring to a resource' }),
})

export const AppPkgInfoLinksSchema = t.Object(
  { appD: LinkTypeSchema, appPkgContent: LinkTypeSchema, self: LinkTypeSchema },
  { description: 'Links to resources related to this resource.' },
)

export const AppProviderSchema = t.String({
  description: 'Provider of the application and of the AppD.',
})

export const AppSoftwareVersionSchema = t.String({
  description:
    'Software version of the application. This is updated when there is any change to the software in the onboarded application package.',
})

export const HashSchema = t.String({
  description: "'String 1 The hexadecimal value of the checksum'",
})

export const ChecksumSchema = t.Object(
  { algorithm: AlgorithmSchema, hash: HashSchema },
  { description: '' },
)

export const OnboardingStateSchema = t.UnionEnum(
  ['CREATED', 'UPLOADING', 'PROCESSING', 'ONBOARDED'],
  { description: 'Onboarding state of application package', default: undefined },
)

export const AppPkgSWImageInfoSchema = t.Unknown()

export const UsageStateSchema = t.UnionEnum(['IN_USE', 'NOT_IN_USE'], {
  description: 'Usage state of the onboarded instance of the application package',
  default: undefined,
})

export const KeyValuePairsSchema = t.Object(
  {},
  {
    description:
      "'This data type represents a list of key-value pairs. The order of the pairs in the list is not significant. In JSON, a set of key-value pairs is represented as an object. It shall comply with the provisions defined in clause 4 of IETF RFC 8259'",
  },
)

export const AppPkgInfoSchema = t.Object(
  {
    _links: AppPkgInfoLinksSchema,
    additionalArtifacts: t.Optional(AppPkgArtifactInfoSchema),
    appDId: AppDIdSchema,
    appDVersion: AppDVersionSchema,
    appName: AppNameSchema,
    appProvider: t.Optional(AppProviderSchema),
    appSoftwareVersion: AppSoftwareVersionSchema,
    checksum: ChecksumSchema,
    id: AppPkgIdSchema,
    onboardingState: OnboardingStateSchema,
    operationalState: AppPkgOperationalStateSchema,
    softwareImages: AppPkgSWImageInfoSchema,
    usageState: UsageStateSchema,
    userDefinedData: t.Optional(KeyValuePairsSchema),
  },
  {
    description:
      "'The data type AppPkgInfo represents the parameters for an application package resource'",
  },
)

export const AppPkgInfoModificationsSchema = t.Object(
  { operationState: t.UnionEnum(['DISABLED', 'ENABLED'], { default: undefined }) },
  {
    description:
      "'The data type represents the operational state for an application package resource'",
  },
)

export const AppPkgNotificationLinksSchema = t.Object(
  { subscription: LinkTypeSchema },
  { description: 'Links to resources related to this resource.' },
)

export const AppPkgNotificationIdSchema = t.String({ description: "''" })

export const SubscriptionIdSchema = t.String({
  description: 'Identifier of the subscription related to this notification.',
})

export const TimeStampSchema = t.Object({
  nanoSeconds: t.Integer({
    format: 'Uint32',
    maximum: 9007199254740991,
    description:
      'The nanoseconds part of the Time. Time is defined as Unix-time since January 1, 1970, 00:00:00 UTC.',
  }),
  seconds: t.Integer({
    format: 'Uint32',
    maximum: 9007199254740991,
    description:
      'The seconds part of the Time. Time is defined as Unix-time since January 1, 1970, 00:00:00 UTC.',
  }),
})

export const AppPkgNotificationSchema = t.Object(
  {
    _links: AppPkgNotificationLinksSchema,
    appDId: AppDIdSchema,
    appPkgId: AppPkgIdSchema,
    id: AppPkgNotificationIdSchema,
    notificationType: AppPkgNotificationTypeSchema,
    operationalState: t.UnionEnum(['DISABLED', 'ENABLED'], { default: undefined }),
    subscriptionId: SubscriptionIdSchema,
    timeStamp: TimeStampSchema,
  },
  {
    description:
      "'This data type represents an application package management notification for informing the subscribers about onboarding application package resources. The notification is triggered when a new application package is onboarded'",
  },
)

export const CallbackUriSchema = t.String({
  format: 'uri',
  description: 'The URI of the endpoint for the notification to be sent to.',
})

export const SubsctiptionTypeAppPkgSchema = t.UnionEnum(
  ['AppPackageOnBoarding', 'AppPacakgeOperationChange', 'AppPackageDeletion'],
  { description: "'Subscribed notification type'", default: undefined },
)

export const AppPkgSubscriptionSchema = t.Object(
  {
    appPkgFilter: t.Optional(t.Array(AppPkgFilterSchema)),
    callbackUri: CallbackUriSchema,
    subsctiptionType: SubsctiptionTypeAppPkgSchema,
  },
  {
    description:
      '\'The data type represents the input parameters of "subscription operation" to notification of application package management for the onboarding, or operational state change of application package.\'',
  },
)

export const AppPkgSubscriptionInfoLinksSchema = t.Object(
  { self: LinkTypeSchema },
  { description: 'Links to resources related to this resource.' },
)

export const AppPkgSubscriptionInfoIdSchema = t.String({ description: "''" })

export const AppPkgSubscriptionInfoSchema = t.Object(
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

export const HrefSchema = t.String({
  format: 'uri',
  description: 'The URI referring to the subscription.',
})

export const SubscriptionsAppPkgSubscriptionSchema = t.Object(
  { href: HrefSchema, subsctiptionType: SubsctiptionTypeAppPkgSchema },
  {
    description:
      '\'The data type represents the input parameters of "subscription operation" to notification of application package management for the onboarding, or operational state change of application package.\'',
  },
)

export const AppPkgSubscriptionLinkListLinksSchema = t.Object(
  {
    self: LinkTypeSchema,
    subscriptions: t.Optional(t.Array(SubscriptionsAppPkgSubscriptionSchema)),
  },
  { description: 'Links to resources related to this resource.' },
)

export const AppPkgSubscriptionLinkListSchema = t.Object(
  { _links: AppPkgSubscriptionLinkListLinksSchema },
  {
    description:
      "'The data type represents a subscription link list of notification on application package management'",
  },
)

export const URISchema = t.String()

export const CreateAppPkgSchema = t.Object({
  appPkgName: t.String({ description: 'Name of the application package to be onboarded.' }),
  appPkgPath: URISchema,
  appPkgVersion: t.String({
    description:
      'Version of the application package to be onboarded.\nThe appPkgName with appPkgVersion can be used to uniquely identify the application package.',
  }),
  appProvider: t.Optional(
    t.String({ description: "The provider's name of the application package to be onboarded." }),
  ),
  checksum: ChecksumSchema,
  userDefinedData: t.Optional(KeyValuePairsSchema),
})

export const ProblemDetailsSchema = t.Object({
  detail: t.Optional(
    t.String({
      description: 'A human-readable explanation specific to this occurrence of the problem',
    }),
  ),
  instance: t.Optional(
    t.String({
      format: 'uri',
      description: 'A URI reference that identifies the specific occurrence of the problem',
    }),
  ),
  status: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The HTTP status code for this occurrence of the problem',
    }),
  ),
  title: t.Optional(
    t.String({ description: 'A short, human-readable summary of the problem type' }),
  ),
  type: t.Optional(
    t.String({
      format: 'uri',
      description: 'A URI reference according to IETF RFC 3986 that identifies the problem type',
    }),
  ),
})
