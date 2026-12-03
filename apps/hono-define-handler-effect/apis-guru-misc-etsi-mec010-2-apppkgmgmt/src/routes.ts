import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ActionSchema = Schema.Literals([
  'DROP',
  'FORWARD_DECAPSULATED',
  'FORWARD_AS_IS',
  'PASSTHROUGH',
  'DUPLICATED_DECAPSULATED',
  'DUPLICATE_AS_IS',
]).annotate({
  description:
    "'Identifies the action of the MEC host data plane, when a packet matches the trafficFilter.'",
})

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const AlgorithmSchema = Schema.String.annotate({
  description:
    ' Name of the algorithm used to generate the checksum,  as defined in ETSI GS NFV-SOL 004. For example, SHA-256, SHA-512.',
})

export type Algorithm = Schema.Schema.Type<typeof AlgorithmSchema>

export const IpAddressTypeSchema = Schema.Literals(['IP_V6', 'IP_V4']).annotate({
  description: 'Specifies the IP address type',
})

export type IpAddressType = Schema.Schema.Type<typeof IpAddressTypeSchema>

export const DNSRuleDescriptorSchema = Schema.Struct({
  dnsRuleId: Schema.String.annotate({ description: 'Identifies the DNS Rule' }),
  domainName: Schema.String.annotate({ description: 'FQDN of the DNS rule' }),
  ipAddress: Schema.String.annotate({ description: 'IP address given by the DNS rule' }),
  ipAddressType: IpAddressTypeSchema,
  ttl: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Time-to-live value' }),
  ),
})

export type DNSRuleDescriptor = Schema.Schema.Type<typeof DNSRuleDescriptorSchema>

export const VirtualNetworkInterfaceRequirementsSchema = Schema.String

export type VirtualNetworkInterfaceRequirements = Schema.Schema.Type<
  typeof VirtualNetworkInterfaceRequirementsSchema
>

export const AppExternalCpdSchema = Schema.Struct({
  inherited_attributes: Schema.Struct({}).annotate({
    description: 'All attributes inherited from Cpd.',
  }),
  virtualNetworkInterfaceRequirements: Schema.optionalKey(
    Schema.Array(VirtualNetworkInterfaceRequirementsSchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'Specifies requirements on a virtual network interface realizing the CPs instantiated from this CPD.',
      }),
  ),
})

export type AppExternalCpd = Schema.Schema.Type<typeof AppExternalCpdSchema>

export const FeatureDependencySchema = Schema.Struct({
  featureName: Schema.String.annotate({
    description: 'The name of the feature, for example, UserApps, UEIdentity, etc.',
  }),
  version: Schema.String.annotate({ description: 'The version of the feature.' }),
})

export type FeatureDependency = Schema.Schema.Type<typeof FeatureDependencySchema>

export const LatencyDescriptorSchema = Schema.Struct({
  maxLatency: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The value of the maximum latency in nano seconds tolerated by the MEC application. See note.',
  }),
})

export type LatencyDescriptor = Schema.Schema.Type<typeof LatencyDescriptorSchema>

export const NotSpecifiedSchema = Schema.String

export type NotSpecified = Schema.Schema.Type<typeof NotSpecifiedSchema>

export const CategoryRefSchema = Schema.Unknown.annotate({ description: 'See MEC011' })

export type CategoryRef = Schema.Schema.Type<typeof CategoryRefSchema>

export const SerializerTypesSchema = Schema.String

export type SerializerTypes = Schema.Schema.Type<typeof SerializerTypesSchema>

export const SecurityInfoSchema = Schema.Unknown.annotate({ description: 'See MEC011' })

export type SecurityInfo = Schema.Schema.Type<typeof SecurityInfoSchema>

export const TransportTypesSchema = Schema.String

export type TransportTypes = Schema.Schema.Type<typeof TransportTypesSchema>

export const TransportDescriptorSchema = Schema.Struct({
  protocol: Schema.String.annotate({
    description: 'The name of the protocol used. Shall be set to HTTP for a REST API.',
  }),
  security: SecurityInfoSchema,
  type: TransportTypesSchema,
  version: Schema.String.annotate({ description: 'The version of the protocol used.' }),
})

export type TransportDescriptor = Schema.Schema.Type<typeof TransportDescriptorSchema>

export const TransportDependencySchema = Schema.Struct({
  labels: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'Set of labels that allow to define groups of transport bindings. The mechanism of the grouping is defined below this table.',
    }),
  serializers: Schema.Array(SerializerTypesSchema)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'Information about the serializers in this transport binding, as defined in the SerializerTypes type in ETSI GS MEC 011 [i.4]. Support for at least one of the entries is required in conjunction with the transport.',
    }),
  transport: TransportDescriptorSchema,
})

export type TransportDependency = Schema.Schema.Type<typeof TransportDependencySchema>

export const ServiceDependencySchema = Schema.Struct({
  requestedPermissions: Schema.optionalKey(
    Schema.Array(NotSpecifiedSchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'Requested permissions regarding the access of the application to the service. See clause 8.2 of ETSI GS MEC 009 [4].\nThe format of this attribute is left for the data model design stage.',
      }),
  ),
  serCategory: Schema.optionalKey(CategoryRefSchema),
  serName: Schema.String.annotate({
    description: 'The name of the service, for example, RNIS, LocationService, etc.',
  }),
  serTransportDependencies: Schema.optionalKey(
    Schema.Array(TransportDependencySchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'Indicates transport and serialization format dependencies of consuming the service. Defaults to REST + JSON if absent. See note.',
      }),
  ),
  version: Schema.String.annotate({ description: 'The version of the service.' }),
})

export type ServiceDependency = Schema.Schema.Type<typeof ServiceDependencySchema>

export const SerNameSchema = Schema.String.annotate({
  description: 'The name of the service, for example, RNIS, LocationService, etc.',
})

export type SerName = Schema.Schema.Type<typeof SerNameSchema>

export const SerializersSchema = Schema.Array(SerializerTypesSchema)
  .check(Schema.isMinLength(1))
  .annotate({
    description:
      "'Information about the serializers in this binding, as defined in the SerializerTypes type in ETSI GS MEC 011 '",
  })

export type Serializers = Schema.Schema.Type<typeof SerializersSchema>

export const TransportsSupportedSchema = Schema.StructWithRest(
  Schema.Struct({
    serializers: Schema.optionalKey(SerializersSchema),
    transport: Schema.optionalKey(TransportDescriptorSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['featureName', 'version'].every((key) => key in input)))
  .annotate({
    description:
      "'Indicates transports and serialization formats supported made available to the service-consuming application. Defaults to REST + JSON if absent.'",
  })

export type TransportsSupported = Schema.Schema.Type<typeof TransportsSupportedSchema>

export const SerVersionSchema = Schema.String.annotate({
  description: 'The version of the service.',
})

export type SerVersion = Schema.Schema.Type<typeof SerVersionSchema>

export const ServiceDescriptorSchema = Schema.Struct({
  serCategory: Schema.optionalKey(CategoryRefSchema),
  serName: SerNameSchema,
  transportsSupported: Schema.optionalKey(TransportsSupportedSchema),
  version: SerVersionSchema,
}).annotate({
  description:
    "'The ServiceDescriptor data type describes a MEC service produced by a service-providing MEC application.'",
})

export type ServiceDescriptor = Schema.Schema.Type<typeof ServiceDescriptorSchema>

export const InterfaceTypeSchema = Schema.Literals(['TUNNEL', 'MAC', 'IP']).annotate({
  description: 'Type of interface.',
})

export type InterfaceType = Schema.Schema.Type<typeof InterfaceTypeSchema>

export const TunnelTypeSchema = Schema.Literals(['GTP-U', 'GRE']).annotate({
  description: 'Type of tunnel.',
})

export type TunnelType = Schema.Schema.Type<typeof TunnelTypeSchema>

export const TunnelInfoSchema = Schema.Struct({
  tunnelDstAddress: Schema.String.annotate({ description: 'Destination address of the tunnel.' }),
  tunnelSpecificData: Schema.optionalKey(NotSpecifiedSchema),
  tunnelSrcAddress: Schema.String.annotate({ description: 'Source address of the tunnel.' }),
  tunnelType: TunnelTypeSchema,
})

export type TunnelInfo = Schema.Schema.Type<typeof TunnelInfoSchema>

export const InterfaceDescriptorSchema = Schema.Struct({
  dstIPAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the interface type is IP, the destination address identifies the IP address of the destination. Only used for dstInterface.',
    }),
  ),
  dstMACAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the interface type is MAC, the destination address identifies the MAC address of the destination. Only used for dstInterface.',
    }),
  ),
  interfaceType: InterfaceTypeSchema,
  srcMACAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the interface type is MAC, the source address identifies the MAC address of the interface.',
    }),
  ),
  tunnelInfo: Schema.optionalKey(TunnelInfoSchema),
})

export type InterfaceDescriptor = Schema.Schema.Type<typeof InterfaceDescriptorSchema>

export const FilterTypeSchema = Schema.Literals(['FLOW', 'PACKET']).annotate({
  description: 'Definition of filter type: per FLOW or PACKET',
})

export type FilterType = Schema.Schema.Type<typeof FilterTypeSchema>

export const TrafficFilterSchema = Schema.Struct({
  dSCP: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Used to match all IPv4 packets that have the same DSCP.',
    }),
  ),
  dstAddress: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'A IP address or a range of IP addresses.For IPv4, the IP address could be an IP address plus mask, or an individual IP address, or a range of IP addresses.For IPv6, the IP address could be an IP prefix, or a range of IP prefixes.',
      }),
  ),
  dstPort: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'A port or a range of ports.' }),
  ),
  dstTunnelPort: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Used for GTP tunnel based traffic rule.' }),
  ),
  protocol: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Specify the protocol of the traffic filter.' }),
  ),
  qCI: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Used to match all packets that have the same QCI.',
    }),
  ),
  srcAddress: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'An IP address or a range of IP addresses.For IPv4, the IP address could be an IP address plus mask, or an individual IP address, or a range of IP addresses.For IPv6, the IP address could be an IP prefix, or a range of IP prefixes.',
      }),
  ),
  srcPort: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'A port or a range of ports.' }),
  ),
  srcTunnelAddress: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Used for GTP tunnel based traffic rule.' }),
  ),
  srcTunnelPort: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Used for GTP tunnel based traffic rule.' }),
  ),
  tC: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Used to match all IPv6 packets that have the same TC.',
    }),
  ),
  tag: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Used for tag based traffic rule.' }),
  ),
  tgtTunnelAddress: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Used for GTP tunnel based traffic rule.' }),
  ),
})

export type TrafficFilter = Schema.Schema.Type<typeof TrafficFilterSchema>

export const TrafficRuleDescriptorSchema = Schema.Struct({
  action: ActionSchema,
  dstInterface: Schema.optionalKey(
    Schema.Array(InterfaceDescriptorSchema).check(Schema.isMinLength(0), Schema.isMaxLength(2)),
  ),
  filterType: FilterTypeSchema,
  priority: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Priority of this traffic rule. If traffic rule conflicts, the one with higher priority take precedence.',
  }),
  trafficFilter: Schema.Array(TrafficFilterSchema)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'The filter used to identify specific flow/packets that need to be handled by the MEC host.',
    }),
  trafficRuleId: Schema.String.annotate({ description: 'Identifies the traffic rule.' }),
})

export type TrafficRuleDescriptor = Schema.Schema.Type<typeof TrafficRuleDescriptorSchema>

export const ChangeAppInstanceStateOpConfigSchema = Schema.String.annotate({ description: 'NFV' })

export type ChangeAppInstanceStateOpConfig = Schema.Schema.Type<
  typeof ChangeAppInstanceStateOpConfigSchema
>

export const SwImageDescriptorSchema = Schema.String.annotate({ description: 'Ref NFV' })

export type SwImageDescriptor = Schema.Schema.Type<typeof SwImageDescriptorSchema>

export const TerminateAppInstanceOpConfigSchema = Schema.String.annotate({ description: 'NFV' })

export type TerminateAppInstanceOpConfig = Schema.Schema.Type<
  typeof TerminateAppInstanceOpConfigSchema
>

export const VirtualComputeDescriptionSchema = Schema.String.annotate({ description: 'Ref NFV' })

export type VirtualComputeDescription = Schema.Schema.Type<typeof VirtualComputeDescriptionSchema>

export const VirtualStorageDescriptorSchema = Schema.String.annotate({ description: 'Ref NFV' })

export type VirtualStorageDescriptor = Schema.Schema.Type<typeof VirtualStorageDescriptorSchema>

export const AppDSchema = Schema.Struct({
  appDId: Schema.String.annotate({
    description:
      'Identifier of this MEC application descriptor. This attribute shall be globally unique. See note 1.',
  }),
  appDNSRule: Schema.optionalKey(
    Schema.Array(DNSRuleDescriptorSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Describes DNS rules the MEC application requires.' }),
  ),
  appDVersion: Schema.String.annotate({
    description: 'Identifies the version of the application descriptor.',
  }),
  appDescription: Schema.String.annotate({
    description: 'Human readable description of the MEC application.',
  }),
  appExtCpd: Schema.optionalKey(
    Schema.Array(AppExternalCpdSchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description: 'Describes external interface(s) exposed by this MEC application.',
      }),
  ),
  appFeatureOptional: Schema.optionalKey(
    Schema.Array(FeatureDependencySchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Describes features a MEC application may use if available.' }),
  ),
  appFeatureRequired: Schema.optionalKey(
    Schema.Array(FeatureDependencySchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Describes features a MEC application requires to run.' }),
  ),
  appInfoName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human readable name for the MEC application.' }),
  ),
  appLatency: Schema.optionalKey(LatencyDescriptorSchema),
  appName: Schema.String.annotate({ description: 'Name to identify the MEC application.' }),
  appProvider: Schema.String.annotate({
    description: 'Provider of the application and of the AppD.',
  }),
  appServiceOptional: Schema.optionalKey(
    Schema.Array(ServiceDependencySchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Describes services a MEC application may use if available.' }),
  ),
  appServiceProduced: Schema.optionalKey(
    Schema.Array(ServiceDescriptorSchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'Describes services a MEC application is able to produce to the platform or other MEC applications. Only relevant for service-producing apps.',
      }),
  ),
  appServiceRequired: Schema.optionalKey(
    Schema.Array(ServiceDependencySchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Describes services a MEC application requires to run.' }),
  ),
  appSoftVersion: Schema.String.annotate({
    description: 'Identifies the version of software of the MEC application.',
  }),
  appTrafficRule: Schema.optionalKey(
    Schema.Array(TrafficRuleDescriptorSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Describes traffic rules the MEC application requires.' }),
  ),
  changeAppInstanceStateOpConfig: Schema.optionalKey(ChangeAppInstanceStateOpConfigSchema),
  mecVersion: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'Identifies version(s) of MEC system compatible with the MEC application described in this version of the AppD.',
    }),
  swImageDescriptor: SwImageDescriptorSchema,
  terminateAppInstanceOpConfig: Schema.optionalKey(TerminateAppInstanceOpConfigSchema),
  transportDependencies: Schema.optionalKey(
    Schema.Array(TransportDependencySchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'Transports, if any, that this application requires to be provided by the platform. These transports will be used by the application to deliver services provided by this application. Only relevant for service-producing apps. See note 2.',
      }),
  ),
  virtualComputeDescriptor: VirtualComputeDescriptionSchema,
  virtualStorageDescriptor: Schema.optionalKey(
    Schema.Array(VirtualStorageDescriptorSchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'Defines descriptors of virtual storage resources to be used by the MEC application.',
      }),
  ),
})

export type AppD = Schema.Schema.Type<typeof AppDSchema>

export const AppDIdSchema = Schema.String.annotate({
  description:
    'Identifier of this MEC application descriptor. This attribute shall be globally unique.',
})

export type AppDId = Schema.Schema.Type<typeof AppDIdSchema>

export const AppDVersionSchema = Schema.String.annotate({
  description: 'Identifies the version of the application descriptor.',
})

export type AppDVersion = Schema.Schema.Type<typeof AppDVersionSchema>

export const AppNameSchema = Schema.String.annotate({
  description: 'Name to identify the MEC application.',
})

export type AppName = Schema.Schema.Type<typeof AppNameSchema>

export const AppPkgNotificationTypeSchema = Schema.Literals([
  'AppPackageOnBoarded',
  'AppPacakgeEnabled',
  'AppPacakgeDisabled',
  'AppPackageDeleted',
]).annotate({ description: 'Discriminator for the different notification types' })

export type AppPkgNotificationType = Schema.Schema.Type<typeof AppPkgNotificationTypeSchema>

export const AppPkgOperationalStateSchema = Schema.Literals(['ENABLED', 'DISABLED']).annotate({
  description:
    'Operational state of the onboarded application package: Ã¢â‚¬Â¢ENABLED: the application package can be used for instantiation of new application instances. Ã¢â‚¬Â¢DISABLED: the application package cannot be used for further application instantiation requests.',
})

export type AppPkgOperationalState = Schema.Schema.Type<typeof AppPkgOperationalStateSchema>

export const AppPkgSubscriptionTypeSchema = Schema.Literals([
  'AppPackageOnBoarding',
  'AppPacakgeOperationChange',
  'AppPackageDeletion',
]).annotate({ description: 'Subscribed notification type.' })

export type AppPkgSubscriptionType = Schema.Schema.Type<typeof AppPkgSubscriptionTypeSchema>

export const AppPkgArtifactInfoSchema = Schema.Unknown.annotate({
  description:
    'Additional information of application package artifacts that are not application software images. Type is TBD',
})

export type AppPkgArtifactInfo = Schema.Schema.Type<typeof AppPkgArtifactInfoSchema>

export const AppPkgFilterSchema = Schema.String.annotate({
  description:
    'The attribute-based filter is to filter application packages on which the query applies.',
})

export type AppPkgFilter = Schema.Schema.Type<typeof AppPkgFilterSchema>

export const AppPkgIdSchema = Schema.String.annotate({
  description: 'Identifier of the onboarded application package.',
})

export type AppPkgId = Schema.Schema.Type<typeof AppPkgIdSchema>

export const LinkTypeSchema = Schema.Struct({
  href: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'URI referring to a resource',
  }),
})

export type LinkType = Schema.Schema.Type<typeof LinkTypeSchema>

export const AppPkgInfoLinksSchema = Schema.Struct({
  appD: LinkTypeSchema,
  appPkgContent: LinkTypeSchema,
  self: LinkTypeSchema,
}).annotate({ description: 'Links to resources related to this resource.' })

export type AppPkgInfoLinks = Schema.Schema.Type<typeof AppPkgInfoLinksSchema>

export const AppProviderSchema = Schema.String.annotate({
  description: 'Provider of the application and of the AppD.',
})

export type AppProvider = Schema.Schema.Type<typeof AppProviderSchema>

export const AppSoftwareVersionSchema = Schema.String.annotate({
  description:
    'Software version of the application. This is updated when there is any change to the software in the onboarded application package.',
})

export type AppSoftwareVersion = Schema.Schema.Type<typeof AppSoftwareVersionSchema>

export const HashSchema = Schema.String.annotate({
  description: "'String 1 The hexadecimal value of the checksum'",
})

export type Hash = Schema.Schema.Type<typeof HashSchema>

export const ChecksumSchema = Schema.Struct({
  algorithm: AlgorithmSchema,
  hash: HashSchema,
}).annotate({ description: '' })

export type Checksum = Schema.Schema.Type<typeof ChecksumSchema>

export const OnboardingStateSchema = Schema.Literals([
  'CREATED',
  'UPLOADING',
  'PROCESSING',
  'ONBOARDED',
]).annotate({ description: 'Onboarding state of application package' })

export type OnboardingState = Schema.Schema.Type<typeof OnboardingStateSchema>

export const AppPkgSWImageInfoSchema = Schema.Unknown.annotate({
  description: 'Information of application software image in application package. Type is TBD',
})

export type AppPkgSWImageInfo = Schema.Schema.Type<typeof AppPkgSWImageInfoSchema>

export const UsageStateSchema = Schema.Literals(['IN_USE', 'NOT_IN_USE']).annotate({
  description: 'Usage state of the onboarded instance of the application package',
})

export type UsageState = Schema.Schema.Type<typeof UsageStateSchema>

export const KeyValuePairsSchema = Schema.Unknown.annotate({
  description:
    "'This data type represents a list of key-value pairs. The order of the pairs in the list is not significant. In JSON, a set of key-value pairs is represented as an object. It shall comply with the provisions defined in clause 4 of IETF RFC 8259'",
})

export type KeyValuePairs = Schema.Schema.Type<typeof KeyValuePairsSchema>

export const AppPkgInfoSchema = Schema.Struct({
  _links: AppPkgInfoLinksSchema,
  additionalArtifacts: Schema.optionalKey(AppPkgArtifactInfoSchema),
  appDId: AppDIdSchema,
  appDVersion: AppDVersionSchema,
  appName: AppNameSchema,
  appProvider: Schema.optionalKey(AppProviderSchema),
  appSoftwareVersion: AppSoftwareVersionSchema,
  checksum: ChecksumSchema,
  id: AppPkgIdSchema,
  onboardingState: OnboardingStateSchema,
  operationalState: AppPkgOperationalStateSchema,
  softwareImages: AppPkgSWImageInfoSchema,
  usageState: UsageStateSchema,
  userDefinedData: Schema.optionalKey(KeyValuePairsSchema),
}).annotate({
  description:
    "'The data type AppPkgInfo represents the parameters for an application package resource'",
})

export type AppPkgInfo = Schema.Schema.Type<typeof AppPkgInfoSchema>

export const AppPkgInfoModificationsSchema = Schema.Struct({
  operationState: Schema.Literals(['DISABLED', 'ENABLED']),
}).annotate({
  description:
    "'The data type represents the operational state for an application package resource'",
})

export type AppPkgInfoModifications = Schema.Schema.Type<typeof AppPkgInfoModificationsSchema>

export const AppPkgNotificationLinksSchema = Schema.Struct({
  subscription: LinkTypeSchema,
}).annotate({ description: 'Links to resources related to this resource.' })

export type AppPkgNotificationLinks = Schema.Schema.Type<typeof AppPkgNotificationLinksSchema>

export const AppPkgNotificationIdSchema = Schema.String.annotate({ description: "''" })

export type AppPkgNotificationId = Schema.Schema.Type<typeof AppPkgNotificationIdSchema>

export const SubscriptionIdSchema = Schema.String.annotate({
  description: 'Identifier of the subscription related to this notification.',
})

export type SubscriptionId = Schema.Schema.Type<typeof SubscriptionIdSchema>

export const TimeStampSchema = Schema.Struct({
  nanoSeconds: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The nanoseconds part of the Time. Time is defined as Unix-time since January 1, 1970, 00:00:00 UTC.',
  }),
  seconds: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The seconds part of the Time. Time is defined as Unix-time since January 1, 1970, 00:00:00 UTC.',
  }),
})

export type TimeStamp = Schema.Schema.Type<typeof TimeStampSchema>

export const AppPkgNotificationSchema = Schema.Struct({
  _links: AppPkgNotificationLinksSchema,
  appDId: AppDIdSchema,
  appPkgId: AppPkgIdSchema,
  id: AppPkgNotificationIdSchema,
  notificationType: AppPkgNotificationTypeSchema,
  operationalState: Schema.Literals(['DISABLED', 'ENABLED']),
  subscriptionId: SubscriptionIdSchema,
  timeStamp: TimeStampSchema,
}).annotate({
  description:
    "'This data type represents an application package management notification for informing the subscribers about onboarding application package resources. The notification is triggered when a new application package is onboarded'",
})

export type AppPkgNotification = Schema.Schema.Type<typeof AppPkgNotificationSchema>

export const CallbackUriSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({ description: 'The URI of the endpoint for the notification to be sent to.' })

export type CallbackUri = Schema.Schema.Type<typeof CallbackUriSchema>

export const SubsctiptionTypeAppPkgSchema = Schema.Literals([
  'AppPackageOnBoarding',
  'AppPacakgeOperationChange',
  'AppPackageDeletion',
]).annotate({ description: "'Subscribed notification type'" })

export type SubsctiptionTypeAppPkg = Schema.Schema.Type<typeof SubsctiptionTypeAppPkgSchema>

export const AppPkgSubscriptionSchema = Schema.Struct({
  appPkgFilter: Schema.optionalKey(Schema.Array(AppPkgFilterSchema)),
  callbackUri: CallbackUriSchema,
  subsctiptionType: SubsctiptionTypeAppPkgSchema,
}).annotate({
  description:
    '\'The data type represents the input parameters of "subscription operation" to notification of application package management for the onboarding, or operational state change of application package.\'',
})

export type AppPkgSubscription = Schema.Schema.Type<typeof AppPkgSubscriptionSchema>

export const AppPkgSubscriptionInfoLinksSchema = Schema.Struct({ self: LinkTypeSchema }).annotate({
  description: 'Links to resources related to this resource.',
})

export type AppPkgSubscriptionInfoLinks = Schema.Schema.Type<
  typeof AppPkgSubscriptionInfoLinksSchema
>

export const AppPkgSubscriptionInfoIdSchema = Schema.String.annotate({ description: "''" })

export type AppPkgSubscriptionInfoId = Schema.Schema.Type<typeof AppPkgSubscriptionInfoIdSchema>

export const AppPkgSubscriptionInfoSchema = Schema.Struct({
  _links: AppPkgSubscriptionInfoLinksSchema,
  callbackUri: CallbackUriSchema,
  id: AppPkgSubscriptionInfoIdSchema,
  subscriptionType: AppPkgSubscriptionTypeSchema,
}).annotate({
  description:
    "'The data type represents a subscription to notification of application package management for the onboarding, or operational state change of application package'",
})

export type AppPkgSubscriptionInfo = Schema.Schema.Type<typeof AppPkgSubscriptionInfoSchema>

export const HrefSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({ description: 'The URI referring to the subscription.' })

export type Href = Schema.Schema.Type<typeof HrefSchema>

export const SubscriptionsAppPkgSubscriptionSchema = Schema.Struct({
  href: HrefSchema,
  subsctiptionType: SubsctiptionTypeAppPkgSchema,
}).annotate({
  description:
    '\'The data type represents the input parameters of "subscription operation" to notification of application package management for the onboarding, or operational state change of application package.\'',
})

export type SubscriptionsAppPkgSubscription = Schema.Schema.Type<
  typeof SubscriptionsAppPkgSubscriptionSchema
>

export const AppPkgSubscriptionLinkListLinksSchema = Schema.Struct({
  self: LinkTypeSchema,
  subscriptions: Schema.optionalKey(Schema.Array(SubscriptionsAppPkgSubscriptionSchema)),
}).annotate({ description: 'Links to resources related to this resource.' })

export type AppPkgSubscriptionLinkListLinks = Schema.Schema.Type<
  typeof AppPkgSubscriptionLinkListLinksSchema
>

export const AppPkgSubscriptionLinkListSchema = Schema.Struct({
  _links: AppPkgSubscriptionLinkListLinksSchema,
}).annotate({
  description:
    "'The data type represents a subscription link list of notification on application package management'",
})

export type AppPkgSubscriptionLinkList = Schema.Schema.Type<typeof AppPkgSubscriptionLinkListSchema>

export const URISchema = Schema.String

export type URI = Schema.Schema.Type<typeof URISchema>

export const CreateAppPkgSchema = Schema.Struct({
  appPkgName: Schema.String.annotate({
    description: 'Name of the application package to be onboarded.',
  }),
  appPkgPath: URISchema,
  appPkgVersion: Schema.String.annotate({
    description:
      'Version of the application package to be onboarded.\nThe appPkgName with appPkgVersion can be used to uniquely identify the application package.',
  }),
  appProvider: Schema.optionalKey(
    Schema.String.annotate({
      description: "The provider's name of the application package to be onboarded.",
    }),
  ),
  checksum: ChecksumSchema,
  userDefinedData: Schema.optionalKey(KeyValuePairsSchema),
})

export type CreateAppPkg = Schema.Schema.Type<typeof CreateAppPkgSchema>

export const ProblemDetailsSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable explanation specific to this occurrence of the problem',
    }),
  ),
  instance: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'A URI reference that identifies the specific occurrence of the problem',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The HTTP status code for this occurrence of the problem',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short, human-readable summary of the problem type' }),
  ),
  type: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'A URI reference according to IETF RFC 3986 that identifies the problem type',
    }),
  ),
})

export type ProblemDetails = Schema.Schema.Type<typeof ProblemDetailsSchema>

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

export const getAppPackagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      all_fields: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      exclude_fields: Schema.optionalKey(Schema.String),
      exclude_default: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AppPkgInfoSchema)),
})

export const postAppPackagesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAppPkgSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(AppPkgInfoSchema)),
})

export const getAppPackagesAppPkgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appPkgId: Schema.String })),
  response: Schema.toStandardSchemaV1(AppPkgInfoSchema),
})

export const deleteAppPackagesAppPkgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appPkgId: Schema.String })),
})

export const patchAppPackagesAppPkgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appPkgId: Schema.String })),
  json: Schema.toStandardSchemaV1(AppPkgInfoModificationsSchema),
  response: Schema.toStandardSchemaV1(AppPkgInfoModificationsSchema),
})

export const getAppPackagesAppPkgIdAppdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appPkgId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      all_fields: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      exclude_fields: Schema.optionalKey(Schema.String),
      exclude_default: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getAppPackagesAppPkgIdPackageContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appPkgId: Schema.String })),
})

export const putAppPackagesAppPkgIdPackageContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appPkgId: Schema.String })),
})

export const getOnboardedAppPackagesAppDIdAppdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appDId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      all_fields: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      exclude_fields: Schema.optionalKey(Schema.String),
      exclude_default: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getOnboardedAppPackagesAppDIdPackageContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appDId: Schema.String })),
})

export const putOnboardedAppPackagesAppDIdPackageContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appDId: Schema.String })),
})

export const getSubscriptionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AppPkgSubscriptionLinkListSchema),
})

export const postSubscriptionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AppPkgSubscriptionSchema),
  response: Schema.toStandardSchemaV1(AppPkgSubscriptionInfoSchema),
})

export const getSubscriptionsSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
  response: Schema.toStandardSchemaV1(AppPkgSubscriptionInfoSchema),
})

export const deleteSubscriptionsSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
})

export const postUserDefinedNotificationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AppPkgNotificationSchema),
})
