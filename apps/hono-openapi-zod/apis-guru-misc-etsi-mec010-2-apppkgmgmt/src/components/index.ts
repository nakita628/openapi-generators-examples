import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ActionSchema = z
  .enum([
    'DROP',
    'FORWARD_DECAPSULATED',
    'FORWARD_AS_IS',
    'PASSTHROUGH',
    'DUPLICATED_DECAPSULATED',
    'DUPLICATE_AS_IS',
  ])
  .meta({
    description:
      "'Identifies the action of the MEC host data plane, when a packet matches the trafficFilter.'",
  })
  .meta({ ref: 'Action' })

export type Action = z.infer<typeof ActionSchema>

export const AlgorithmSchema = z
  .string()
  .meta({
    description:
      ' Name of the algorithm used to generate the checksum,  as defined in ETSI GS NFV-SOL 004. For example, SHA-256, SHA-512.',
  })
  .meta({ ref: 'Algorithm' })

export type Algorithm = z.infer<typeof AlgorithmSchema>

export const IpAddressTypeSchema = z
  .enum(['IP_V6', 'IP_V4'])
  .meta({ description: 'Specifies the IP address type' })
  .meta({ ref: 'IpAddressType' })

export type IpAddressType = z.infer<typeof IpAddressTypeSchema>

export const DNSRuleDescriptorSchema = z
  .object({
    dnsRuleId: z.string().meta({ description: 'Identifies the DNS Rule' }),
    domainName: z.string().meta({ description: 'FQDN of the DNS rule' }),
    ipAddress: z.string().meta({ description: 'IP address given by the DNS rule' }),
    ipAddressType: IpAddressTypeSchema,
    ttl: z.int().meta({ description: 'Time-to-live value' }).exactOptional(),
  })
  .meta({ ref: 'DNSRuleDescriptor' })

export type DNSRuleDescriptor = z.infer<typeof DNSRuleDescriptorSchema>

export const VirtualNetworkInterfaceRequirementsSchema = z
  .string()
  .meta({ ref: 'VirtualNetworkInterfaceRequirements' })

export type VirtualNetworkInterfaceRequirements = z.infer<
  typeof VirtualNetworkInterfaceRequirementsSchema
>

export const AppExternalCpdSchema = z
  .object({
    inherited_attributes: z.object({}).meta({ description: 'All attributes inherited from Cpd.' }),
    virtualNetworkInterfaceRequirements: z
      .array(VirtualNetworkInterfaceRequirementsSchema)
      .min(0)
      .meta({
        description:
          'Specifies requirements on a virtual network interface realizing the CPs instantiated from this CPD.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AppExternalCpd' })

export type AppExternalCpd = z.infer<typeof AppExternalCpdSchema>

export const FeatureDependencySchema = z
  .object({
    featureName: z
      .string()
      .meta({ description: 'The name of the feature, for example, UserApps, UEIdentity, etc.' }),
    version: z.string().meta({ description: 'The version of the feature.' }),
  })
  .meta({ ref: 'FeatureDependency' })

export type FeatureDependency = z.infer<typeof FeatureDependencySchema>

export const LatencyDescriptorSchema = z
  .object({
    maxLatency: z
      .int()
      .meta({
        description:
          'The value of the maximum latency in nano seconds tolerated by the MEC application. See note.',
      }),
  })
  .meta({ ref: 'LatencyDescriptor' })

export type LatencyDescriptor = z.infer<typeof LatencyDescriptorSchema>

export const NotSpecifiedSchema = z.string().meta({ ref: 'Not_specified' })

export type NotSpecified = z.infer<typeof NotSpecifiedSchema>

export const CategoryRefSchema = z
  .any()
  .meta({ description: 'See MEC011' })
  .meta({ ref: 'CategoryRef' })

export type CategoryRef = z.infer<typeof CategoryRefSchema>

export const SerializerTypesSchema = z.string().meta({ ref: 'SerializerTypes' })

export type SerializerTypes = z.infer<typeof SerializerTypesSchema>

export const SecurityInfoSchema = z
  .any()
  .meta({ description: 'See MEC011' })
  .meta({ ref: 'SecurityInfo' })

export type SecurityInfo = z.infer<typeof SecurityInfoSchema>

export const TransportTypesSchema = z.string().meta({ ref: 'TransportTypes' })

export type TransportTypes = z.infer<typeof TransportTypesSchema>

export const TransportDescriptorSchema = z
  .object({
    protocol: z
      .string()
      .meta({ description: 'The name of the protocol used. Shall be set to HTTP for a REST API.' }),
    security: SecurityInfoSchema,
    type: TransportTypesSchema,
    version: z.string().meta({ description: 'The version of the protocol used.' }),
  })
  .meta({ ref: 'TransportDescriptor' })

export type TransportDescriptor = z.infer<typeof TransportDescriptorSchema>

export const TransportDependencySchema = z
  .object({
    labels: z
      .array(z.string())
      .min(1)
      .meta({
        description:
          'Set of labels that allow to define groups of transport bindings. The mechanism of the grouping is defined below this table.',
      }),
    serializers: z
      .array(SerializerTypesSchema)
      .min(1)
      .meta({
        description:
          'Information about the serializers in this transport binding, as defined in the SerializerTypes type in ETSI GS MEC 011 [i.4]. Support for at least one of the entries is required in conjunction with the transport.',
      }),
    transport: TransportDescriptorSchema,
  })
  .meta({ ref: 'TransportDependency' })

export type TransportDependency = z.infer<typeof TransportDependencySchema>

export const ServiceDependencySchema = z
  .object({
    requestedPermissions: z
      .array(NotSpecifiedSchema)
      .min(0)
      .meta({
        description:
          'Requested permissions regarding the access of the application to the service. See clause 8.2 of ETSI GS MEC 009 [4].\nThe format of this attribute is left for the data model design stage.',
      })
      .exactOptional(),
    serCategory: CategoryRefSchema.exactOptional(),
    serName: z
      .string()
      .meta({ description: 'The name of the service, for example, RNIS, LocationService, etc.' }),
    serTransportDependencies: z
      .array(TransportDependencySchema)
      .min(0)
      .meta({
        description:
          'Indicates transport and serialization format dependencies of consuming the service. Defaults to REST + JSON if absent. See note.',
      })
      .exactOptional(),
    version: z.string().meta({ description: 'The version of the service.' }),
  })
  .meta({ ref: 'ServiceDependency' })

export type ServiceDependency = z.infer<typeof ServiceDependencySchema>

export const SerNameSchema = z
  .string()
  .meta({ description: 'The name of the service, for example, RNIS, LocationService, etc.' })
  .meta({ ref: 'SerName' })

export type SerName = z.infer<typeof SerNameSchema>

export const SerializersSchema = z
  .array(SerializerTypesSchema)
  .min(1)
  .meta({
    description:
      "'Information about the serializers in this binding, as defined in the SerializerTypes type in ETSI GS MEC 011 '",
  })
  .meta({ ref: 'Serializers' })

export type Serializers = z.infer<typeof SerializersSchema>

export const TransportsSupportedSchema = z
  .looseObject({
    serializers: SerializersSchema.exactOptional(),
    transport: TransportDescriptorSchema.exactOptional(),
  })
  .refine((val) => ['featureName', 'version'].every((key) => key in val))
  .meta({
    description:
      "'Indicates transports and serialization formats supported made available to the service-consuming application. Defaults to REST + JSON if absent.'",
  })
  .meta({ ref: 'TransportsSupported' })

export type TransportsSupported = z.infer<typeof TransportsSupportedSchema>

export const SerVersionSchema = z
  .string()
  .meta({ description: 'The version of the service.' })
  .meta({ ref: 'SerVersion' })

export type SerVersion = z.infer<typeof SerVersionSchema>

export const ServiceDescriptorSchema = z
  .object({
    serCategory: CategoryRefSchema.exactOptional(),
    serName: SerNameSchema,
    transportsSupported: TransportsSupportedSchema.exactOptional(),
    version: SerVersionSchema,
  })
  .meta({
    description:
      "'The ServiceDescriptor data type describes a MEC service produced by a service-providing MEC application.'",
  })
  .meta({ ref: 'ServiceDescriptor' })

export type ServiceDescriptor = z.infer<typeof ServiceDescriptorSchema>

export const InterfaceTypeSchema = z
  .enum(['TUNNEL', 'MAC', 'IP'])
  .meta({ description: 'Type of interface.' })
  .meta({ ref: 'InterfaceType' })

export type InterfaceType = z.infer<typeof InterfaceTypeSchema>

export const TunnelTypeSchema = z
  .enum(['GTP-U', 'GRE'])
  .meta({ description: 'Type of tunnel.' })
  .meta({ ref: 'TunnelType' })

export type TunnelType = z.infer<typeof TunnelTypeSchema>

export const TunnelInfoSchema = z
  .object({
    tunnelDstAddress: z.string().meta({ description: 'Destination address of the tunnel.' }),
    tunnelSpecificData: NotSpecifiedSchema.exactOptional(),
    tunnelSrcAddress: z.string().meta({ description: 'Source address of the tunnel.' }),
    tunnelType: TunnelTypeSchema,
  })
  .meta({ ref: 'TunnelInfo' })

export type TunnelInfo = z.infer<typeof TunnelInfoSchema>

export const InterfaceDescriptorSchema = z
  .object({
    dstIPAddress: z
      .string()
      .meta({
        description:
          'If the interface type is IP, the destination address identifies the IP address of the destination. Only used for dstInterface.',
      })
      .exactOptional(),
    dstMACAddress: z
      .string()
      .meta({
        description:
          'If the interface type is MAC, the destination address identifies the MAC address of the destination. Only used for dstInterface.',
      })
      .exactOptional(),
    interfaceType: InterfaceTypeSchema,
    srcMACAddress: z
      .string()
      .meta({
        description:
          'If the interface type is MAC, the source address identifies the MAC address of the interface.',
      })
      .exactOptional(),
    tunnelInfo: TunnelInfoSchema.exactOptional(),
  })
  .meta({ ref: 'InterfaceDescriptor' })

export type InterfaceDescriptor = z.infer<typeof InterfaceDescriptorSchema>

export const FilterTypeSchema = z
  .enum(['FLOW', 'PACKET'])
  .meta({ description: 'Definition of filter type: per FLOW or PACKET' })
  .meta({ ref: 'FilterType' })

export type FilterType = z.infer<typeof FilterTypeSchema>

export const TrafficFilterSchema = z
  .object({
    dSCP: z
      .int()
      .meta({ description: 'Used to match all IPv4 packets that have the same DSCP.' })
      .exactOptional(),
    dstAddress: z
      .array(z.string())
      .min(0)
      .meta({
        description:
          'A IP address or a range of IP addresses.For IPv4, the IP address could be an IP address plus mask, or an individual IP address, or a range of IP addresses.For IPv6, the IP address could be an IP prefix, or a range of IP prefixes.',
      })
      .exactOptional(),
    dstPort: z
      .array(z.string())
      .min(0)
      .meta({ description: 'A port or a range of ports.' })
      .exactOptional(),
    dstTunnelPort: z
      .array(z.string())
      .min(0)
      .meta({ description: 'Used for GTP tunnel based traffic rule.' })
      .exactOptional(),
    protocol: z
      .array(z.string())
      .min(0)
      .meta({ description: 'Specify the protocol of the traffic filter.' })
      .exactOptional(),
    qCI: z
      .int()
      .meta({ description: 'Used to match all packets that have the same QCI.' })
      .exactOptional(),
    srcAddress: z
      .array(z.string())
      .min(0)
      .meta({
        description:
          'An IP address or a range of IP addresses.For IPv4, the IP address could be an IP address plus mask, or an individual IP address, or a range of IP addresses.For IPv6, the IP address could be an IP prefix, or a range of IP prefixes.',
      })
      .exactOptional(),
    srcPort: z
      .array(z.string())
      .min(0)
      .meta({ description: 'A port or a range of ports.' })
      .exactOptional(),
    srcTunnelAddress: z
      .array(z.string())
      .min(0)
      .meta({ description: 'Used for GTP tunnel based traffic rule.' })
      .exactOptional(),
    srcTunnelPort: z
      .array(z.string())
      .min(0)
      .meta({ description: 'Used for GTP tunnel based traffic rule.' })
      .exactOptional(),
    tC: z
      .int()
      .meta({ description: 'Used to match all IPv6 packets that have the same TC.' })
      .exactOptional(),
    tag: z
      .array(z.string())
      .min(0)
      .meta({ description: 'Used for tag based traffic rule.' })
      .exactOptional(),
    tgtTunnelAddress: z
      .array(z.string())
      .min(0)
      .meta({ description: 'Used for GTP tunnel based traffic rule.' })
      .exactOptional(),
  })
  .meta({ ref: 'TrafficFilter' })

export type TrafficFilter = z.infer<typeof TrafficFilterSchema>

export const TrafficRuleDescriptorSchema = z
  .object({
    action: ActionSchema,
    dstInterface: z.array(InterfaceDescriptorSchema).min(0).max(2).exactOptional(),
    filterType: FilterTypeSchema,
    priority: z
      .int()
      .meta({
        description:
          'Priority of this traffic rule. If traffic rule conflicts, the one with higher priority take precedence.',
      }),
    trafficFilter: z
      .array(TrafficFilterSchema)
      .min(1)
      .meta({
        description:
          'The filter used to identify specific flow/packets that need to be handled by the MEC host.',
      }),
    trafficRuleId: z.string().meta({ description: 'Identifies the traffic rule.' }),
  })
  .meta({ ref: 'TrafficRuleDescriptor' })

export type TrafficRuleDescriptor = z.infer<typeof TrafficRuleDescriptorSchema>

export const ChangeAppInstanceStateOpConfigSchema = z
  .string()
  .meta({ description: 'NFV' })
  .meta({ ref: 'ChangeAppInstanceStateOpConfig' })

export type ChangeAppInstanceStateOpConfig = z.infer<typeof ChangeAppInstanceStateOpConfigSchema>

export const SwImageDescriptorSchema = z
  .string()
  .meta({ description: 'Ref NFV' })
  .meta({ ref: 'SwImageDescriptor' })

export type SwImageDescriptor = z.infer<typeof SwImageDescriptorSchema>

export const TerminateAppInstanceOpConfigSchema = z
  .string()
  .meta({ description: 'NFV' })
  .meta({ ref: 'TerminateAppInstanceOpConfig' })

export type TerminateAppInstanceOpConfig = z.infer<typeof TerminateAppInstanceOpConfigSchema>

export const VirtualComputeDescriptionSchema = z
  .string()
  .meta({ description: 'Ref NFV' })
  .meta({ ref: 'VirtualComputeDescription' })

export type VirtualComputeDescription = z.infer<typeof VirtualComputeDescriptionSchema>

export const VirtualStorageDescriptorSchema = z
  .string()
  .meta({ description: 'Ref NFV' })
  .meta({ ref: 'VirtualStorageDescriptor' })

export type VirtualStorageDescriptor = z.infer<typeof VirtualStorageDescriptorSchema>

export const AppDSchema = z
  .object({
    appDId: z
      .string()
      .meta({
        description:
          'Identifier of this MEC application descriptor. This attribute shall be globally unique. See note 1.',
      }),
    appDNSRule: z
      .array(DNSRuleDescriptorSchema)
      .min(0)
      .meta({ description: 'Describes DNS rules the MEC application requires.' })
      .exactOptional(),
    appDVersion: z
      .string()
      .meta({ description: 'Identifies the version of the application descriptor.' }),
    appDescription: z
      .string()
      .meta({ description: 'Human readable description of the MEC application.' }),
    appExtCpd: z
      .array(AppExternalCpdSchema)
      .min(0)
      .meta({ description: 'Describes external interface(s) exposed by this MEC application.' })
      .exactOptional(),
    appFeatureOptional: z
      .array(FeatureDependencySchema)
      .min(0)
      .meta({ description: 'Describes features a MEC application may use if available.' })
      .exactOptional(),
    appFeatureRequired: z
      .array(FeatureDependencySchema)
      .min(0)
      .meta({ description: 'Describes features a MEC application requires to run.' })
      .exactOptional(),
    appInfoName: z
      .string()
      .meta({ description: 'Human readable name for the MEC application.' })
      .exactOptional(),
    appLatency: LatencyDescriptorSchema.exactOptional(),
    appName: z.string().meta({ description: 'Name to identify the MEC application.' }),
    appProvider: z.string().meta({ description: 'Provider of the application and of the AppD.' }),
    appServiceOptional: z
      .array(ServiceDependencySchema)
      .min(0)
      .meta({ description: 'Describes services a MEC application may use if available.' })
      .exactOptional(),
    appServiceProduced: z
      .array(ServiceDescriptorSchema)
      .min(0)
      .meta({
        description:
          'Describes services a MEC application is able to produce to the platform or other MEC applications. Only relevant for service-producing apps.',
      })
      .exactOptional(),
    appServiceRequired: z
      .array(ServiceDependencySchema)
      .min(0)
      .meta({ description: 'Describes services a MEC application requires to run.' })
      .exactOptional(),
    appSoftVersion: z
      .string()
      .meta({ description: 'Identifies the version of software of the MEC application.' }),
    appTrafficRule: z
      .array(TrafficRuleDescriptorSchema)
      .min(0)
      .meta({ description: 'Describes traffic rules the MEC application requires.' })
      .exactOptional(),
    changeAppInstanceStateOpConfig: ChangeAppInstanceStateOpConfigSchema.exactOptional(),
    mecVersion: z
      .array(z.string())
      .min(1)
      .meta({
        description:
          'Identifies version(s) of MEC system compatible with the MEC application described in this version of the AppD.',
      }),
    swImageDescriptor: SwImageDescriptorSchema,
    terminateAppInstanceOpConfig: TerminateAppInstanceOpConfigSchema.exactOptional(),
    transportDependencies: z
      .array(TransportDependencySchema)
      .min(0)
      .meta({
        description:
          'Transports, if any, that this application requires to be provided by the platform. These transports will be used by the application to deliver services provided by this application. Only relevant for service-producing apps. See note 2.',
      })
      .exactOptional(),
    virtualComputeDescriptor: VirtualComputeDescriptionSchema,
    virtualStorageDescriptor: z
      .array(VirtualStorageDescriptorSchema)
      .min(0)
      .meta({
        description:
          'Defines descriptors of virtual storage resources to be used by the MEC application.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AppD' })

export type AppD = z.infer<typeof AppDSchema>

export const AppDIdSchema = z
  .string()
  .meta({
    description:
      'Identifier of this MEC application descriptor. This attribute shall be globally unique.',
  })
  .meta({ ref: 'AppDId' })

export type AppDId = z.infer<typeof AppDIdSchema>

export const AppDVersionSchema = z
  .string()
  .meta({ description: 'Identifies the version of the application descriptor.' })
  .meta({ ref: 'AppDVersion' })

export type AppDVersion = z.infer<typeof AppDVersionSchema>

export const AppNameSchema = z
  .string()
  .meta({ description: 'Name to identify the MEC application.' })
  .meta({ ref: 'AppName' })

export type AppName = z.infer<typeof AppNameSchema>

export const AppPkgNotificationTypeSchema = z
  .enum(['AppPackageOnBoarded', 'AppPacakgeEnabled', 'AppPacakgeDisabled', 'AppPackageDeleted'])
  .meta({ description: 'Discriminator for the different notification types' })
  .meta({ ref: 'AppPkg.NotificationType' })

export type AppPkgNotificationType = z.infer<typeof AppPkgNotificationTypeSchema>

export const AppPkgOperationalStateSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({
    description:
      'Operational state of the onboarded application package: Ã¢â‚¬Â¢ENABLED: the application package can be used for instantiation of new application instances. Ã¢â‚¬Â¢DISABLED: the application package cannot be used for further application instantiation requests.',
  })
  .meta({ ref: 'AppPkg.OperationalState' })

export type AppPkgOperationalState = z.infer<typeof AppPkgOperationalStateSchema>

export const AppPkgSubscriptionTypeSchema = z
  .enum(['AppPackageOnBoarding', 'AppPacakgeOperationChange', 'AppPackageDeletion'])
  .meta({ description: 'Subscribed notification type.' })
  .meta({ ref: 'AppPkg.SubscriptionType' })

export type AppPkgSubscriptionType = z.infer<typeof AppPkgSubscriptionTypeSchema>

export const AppPkgArtifactInfoSchema = z
  .any()
  .meta({
    description:
      'Additional information of application package artifacts that are not application software images. Type is TBD',
  })
  .meta({ ref: 'AppPkgArtifactInfo' })

export type AppPkgArtifactInfo = z.infer<typeof AppPkgArtifactInfoSchema>

export const AppPkgFilterSchema = z
  .string()
  .meta({
    description:
      'The attribute-based filter is to filter application packages on which the query applies.',
  })
  .meta({ ref: 'AppPkgFilter' })

export type AppPkgFilter = z.infer<typeof AppPkgFilterSchema>

export const AppPkgIdSchema = z
  .string()
  .meta({ description: 'Identifier of the onboarded application package.' })
  .meta({ ref: 'AppPkgId' })

export type AppPkgId = z.infer<typeof AppPkgIdSchema>

export const LinkTypeSchema = z
  .object({ href: z.url().meta({ description: 'URI referring to a resource' }) })
  .meta({ ref: 'LinkType' })

export type LinkType = z.infer<typeof LinkTypeSchema>

export const AppPkgInfoLinksSchema = z
  .object({ appD: LinkTypeSchema, appPkgContent: LinkTypeSchema, self: LinkTypeSchema })
  .meta({ description: 'Links to resources related to this resource.' })
  .meta({ ref: 'AppPkgInfo.links' })

export type AppPkgInfoLinks = z.infer<typeof AppPkgInfoLinksSchema>

export const AppProviderSchema = z
  .string()
  .meta({ description: 'Provider of the application and of the AppD.' })
  .meta({ ref: 'AppProvider' })

export type AppProvider = z.infer<typeof AppProviderSchema>

export const AppSoftwareVersionSchema = z
  .string()
  .meta({
    description:
      'Software version of the application. This is updated when there is any change to the software in the onboarded application package.',
  })
  .meta({ ref: 'AppSoftwareVersion' })

export type AppSoftwareVersion = z.infer<typeof AppSoftwareVersionSchema>

export const HashSchema = z
  .string()
  .meta({ description: "'String 1 The hexadecimal value of the checksum'" })
  .meta({ ref: 'Hash' })

export type Hash = z.infer<typeof HashSchema>

export const ChecksumSchema = z
  .object({ algorithm: AlgorithmSchema, hash: HashSchema })
  .meta({ description: '' })
  .meta({ ref: 'Checksum' })

export type Checksum = z.infer<typeof ChecksumSchema>

export const OnboardingStateSchema = z
  .enum(['CREATED', 'UPLOADING', 'PROCESSING', 'ONBOARDED'])
  .meta({ description: 'Onboarding state of application package' })
  .meta({ ref: 'OnboardingState' })

export type OnboardingState = z.infer<typeof OnboardingStateSchema>

export const AppPkgSWImageInfoSchema = z
  .any()
  .meta({
    description: 'Information of application software image in application package. Type is TBD',
  })
  .meta({ ref: 'AppPkgSWImageInfo' })

export type AppPkgSWImageInfo = z.infer<typeof AppPkgSWImageInfoSchema>

export const UsageStateSchema = z
  .enum(['IN_USE', 'NOT_IN_USE'])
  .meta({ description: 'Usage state of the onboarded instance of the application package' })
  .meta({ ref: 'UsageState' })

export type UsageState = z.infer<typeof UsageStateSchema>

export const KeyValuePairsSchema = z
  .any()
  .meta({
    description:
      "'This data type represents a list of key-value pairs. The order of the pairs in the list is not significant. In JSON, a set of key-value pairs is represented as an object. It shall comply with the provisions defined in clause 4 of IETF RFC 8259'",
  })
  .meta({ ref: 'KeyValuePairs' })

export type KeyValuePairs = z.infer<typeof KeyValuePairsSchema>

export const AppPkgInfoSchema = z
  .object({
    _links: AppPkgInfoLinksSchema,
    additionalArtifacts: AppPkgArtifactInfoSchema.exactOptional(),
    appDId: AppDIdSchema,
    appDVersion: AppDVersionSchema,
    appName: AppNameSchema,
    appProvider: AppProviderSchema.exactOptional(),
    appSoftwareVersion: AppSoftwareVersionSchema,
    checksum: ChecksumSchema,
    id: AppPkgIdSchema,
    onboardingState: OnboardingStateSchema,
    operationalState: AppPkgOperationalStateSchema,
    softwareImages: AppPkgSWImageInfoSchema,
    usageState: UsageStateSchema,
    userDefinedData: KeyValuePairsSchema.exactOptional(),
  })
  .meta({
    description:
      "'The data type AppPkgInfo represents the parameters for an application package resource'",
  })
  .meta({ ref: 'AppPkgInfo' })

export type AppPkgInfo = z.infer<typeof AppPkgInfoSchema>

export const AppPkgInfoModificationsSchema = z
  .object({ operationState: z.enum(['DISABLED', 'ENABLED']) })
  .meta({
    description:
      "'The data type represents the operational state for an application package resource'",
  })
  .meta({ ref: 'AppPkgInfoModifications' })

export type AppPkgInfoModifications = z.infer<typeof AppPkgInfoModificationsSchema>

export const AppPkgNotificationLinksSchema = z
  .object({ subscription: LinkTypeSchema })
  .meta({ description: 'Links to resources related to this resource.' })
  .meta({ ref: 'AppPkgNotification.links' })

export type AppPkgNotificationLinks = z.infer<typeof AppPkgNotificationLinksSchema>

export const AppPkgNotificationIdSchema = z
  .string()
  .meta({ description: "''" })
  .meta({ ref: 'AppPkgNotification.Id' })

export type AppPkgNotificationId = z.infer<typeof AppPkgNotificationIdSchema>

export const SubscriptionIdSchema = z
  .string()
  .meta({ description: 'Identifier of the subscription related to this notification.' })
  .meta({ ref: 'SubscriptionId' })

export type SubscriptionId = z.infer<typeof SubscriptionIdSchema>

export const TimeStampSchema = z
  .object({
    nanoSeconds: z
      .int()
      .meta({
        description:
          'The nanoseconds part of the Time. Time is defined as Unix-time since January 1, 1970, 00:00:00 UTC.',
      }),
    seconds: z
      .int()
      .meta({
        description:
          'The seconds part of the Time. Time is defined as Unix-time since January 1, 1970, 00:00:00 UTC.',
      }),
  })
  .meta({ ref: 'TimeStamp' })

export type TimeStamp = z.infer<typeof TimeStampSchema>

export const AppPkgNotificationSchema = z
  .object({
    _links: AppPkgNotificationLinksSchema,
    appDId: AppDIdSchema,
    appPkgId: AppPkgIdSchema,
    id: AppPkgNotificationIdSchema,
    notificationType: AppPkgNotificationTypeSchema,
    operationalState: z.enum(['DISABLED', 'ENABLED']),
    subscriptionId: SubscriptionIdSchema,
    timeStamp: TimeStampSchema,
  })
  .meta({
    description:
      "'This data type represents an application package management notification for informing the subscribers about onboarding application package resources. The notification is triggered when a new application package is onboarded'",
  })
  .meta({ ref: 'AppPkgNotification' })

export type AppPkgNotification = z.infer<typeof AppPkgNotificationSchema>

export const CallbackUriSchema = z
  .url()
  .meta({ description: 'The URI of the endpoint for the notification to be sent to.' })
  .meta({ ref: 'CallbackUri' })

export type CallbackUri = z.infer<typeof CallbackUriSchema>

export const SubsctiptionTypeAppPkgSchema = z
  .enum(['AppPackageOnBoarding', 'AppPacakgeOperationChange', 'AppPackageDeletion'])
  .meta({ description: "'Subscribed notification type'" })
  .meta({ ref: 'SubsctiptionType.AppPkg' })

export type SubsctiptionTypeAppPkg = z.infer<typeof SubsctiptionTypeAppPkgSchema>

export const AppPkgSubscriptionSchema = z
  .object({
    appPkgFilter: z.array(AppPkgFilterSchema).exactOptional(),
    callbackUri: CallbackUriSchema,
    subsctiptionType: SubsctiptionTypeAppPkgSchema,
  })
  .meta({
    description:
      '\'The data type represents the input parameters of "subscription operation" to notification of application package management for the onboarding, or operational state change of application package.\'',
  })
  .meta({ ref: 'AppPkgSubscription' })

export type AppPkgSubscription = z.infer<typeof AppPkgSubscriptionSchema>

export const AppPkgSubscriptionInfoLinksSchema = z
  .object({ self: LinkTypeSchema })
  .meta({ description: 'Links to resources related to this resource.' })
  .meta({ ref: 'AppPkgSubscriptionInfo.links' })

export type AppPkgSubscriptionInfoLinks = z.infer<typeof AppPkgSubscriptionInfoLinksSchema>

export const AppPkgSubscriptionInfoIdSchema = z
  .string()
  .meta({ description: "''" })
  .meta({ ref: 'AppPkgSubscriptionInfo.Id' })

export type AppPkgSubscriptionInfoId = z.infer<typeof AppPkgSubscriptionInfoIdSchema>

export const AppPkgSubscriptionInfoSchema = z
  .object({
    _links: AppPkgSubscriptionInfoLinksSchema,
    callbackUri: CallbackUriSchema,
    id: AppPkgSubscriptionInfoIdSchema,
    subscriptionType: AppPkgSubscriptionTypeSchema,
  })
  .meta({
    description:
      "'The data type represents a subscription to notification of application package management for the onboarding, or operational state change of application package'",
  })
  .meta({ ref: 'AppPkgSubscriptionInfo' })

export type AppPkgSubscriptionInfo = z.infer<typeof AppPkgSubscriptionInfoSchema>

export const HrefSchema = z
  .url()
  .meta({ description: 'The URI referring to the subscription.' })
  .meta({ ref: 'Href' })

export type Href = z.infer<typeof HrefSchema>

export const SubscriptionsAppPkgSubscriptionSchema = z
  .object({ href: HrefSchema, subsctiptionType: SubsctiptionTypeAppPkgSchema })
  .meta({
    description:
      '\'The data type represents the input parameters of "subscription operation" to notification of application package management for the onboarding, or operational state change of application package.\'',
  })
  .meta({ ref: 'Subscriptions.AppPkgSubscription' })

export type SubscriptionsAppPkgSubscription = z.infer<typeof SubscriptionsAppPkgSubscriptionSchema>

export const AppPkgSubscriptionLinkListLinksSchema = z
  .object({
    self: LinkTypeSchema,
    subscriptions: z.array(SubscriptionsAppPkgSubscriptionSchema).exactOptional(),
  })
  .meta({ description: 'Links to resources related to this resource.' })
  .meta({ ref: 'AppPkgSubscriptionLinkList.links' })

export type AppPkgSubscriptionLinkListLinks = z.infer<typeof AppPkgSubscriptionLinkListLinksSchema>

export const AppPkgSubscriptionLinkListSchema = z
  .object({ _links: AppPkgSubscriptionLinkListLinksSchema })
  .meta({
    description:
      "'The data type represents a subscription link list of notification on application package management'",
  })
  .meta({ ref: 'AppPkgSubscriptionLinkList' })

export type AppPkgSubscriptionLinkList = z.infer<typeof AppPkgSubscriptionLinkListSchema>

export const URISchema = z.string().meta({ ref: 'URI' })

export type URI = z.infer<typeof URISchema>

export const CreateAppPkgSchema = z
  .object({
    appPkgName: z
      .string()
      .meta({ description: 'Name of the application package to be onboarded.' }),
    appPkgPath: URISchema,
    appPkgVersion: z
      .string()
      .meta({
        description:
          'Version of the application package to be onboarded.\nThe appPkgName with appPkgVersion can be used to uniquely identify the application package.',
      }),
    appProvider: z
      .string()
      .meta({ description: "The provider's name of the application package to be onboarded." })
      .exactOptional(),
    checksum: ChecksumSchema,
    userDefinedData: KeyValuePairsSchema.exactOptional(),
  })
  .meta({ ref: 'CreateAppPkg' })

export type CreateAppPkg = z.infer<typeof CreateAppPkgSchema>

export const ProblemDetailsSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'A human-readable explanation specific to this occurrence of the problem',
      })
      .exactOptional(),
    instance: z
      .url()
      .meta({
        description: 'A URI reference that identifies the specific occurrence of the problem',
      })
      .exactOptional(),
    status: z
      .uint32()
      .meta({ description: 'The HTTP status code for this occurrence of the problem' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'A short, human-readable summary of the problem type' })
      .exactOptional(),
    type: z
      .url()
      .meta({
        description: 'A URI reference according to IETF RFC 3986 that identifies the problem type',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ProblemDetails' })

export type ProblemDetails = z.infer<typeof ProblemDetailsSchema>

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
