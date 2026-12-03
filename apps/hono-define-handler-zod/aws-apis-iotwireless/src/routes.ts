import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AmazonIdSchema = z.string().max(2048).meta({ description: 'The Sidewalk Amazon ID.' })

export type AmazonId = z.infer<typeof AmazonIdSchema>

export const AppServerPrivateKeySchema = z
  .string()
  .regex(/[a-fA-F0-9]{64}/)
  .min(1)
  .max(4096)

export type AppServerPrivateKey = z.infer<typeof AppServerPrivateKeySchema>

export const SidewalkAccountInfoSchema = z
  .object({
    AmazonId: z
      .intersection(AmazonIdSchema, z.any().meta({ description: 'The Sidewalk Amazon ID.' }))
      .exactOptional(),
    AppServerPrivateKey: z
      .intersection(
        AppServerPrivateKeySchema,
        z.any().meta({ description: 'The Sidewalk application server private key.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a Sidewalk account.' })

export type SidewalkAccountInfo = z.infer<typeof SidewalkAccountInfoSchema>

export const PartnerAccountArnSchema = z.string()

export type PartnerAccountArn = z.infer<typeof PartnerAccountArnSchema>

export const AssociateAwsAccountWithPartnerAccountResponseSchema = z.object({
  Sidewalk: z
    .intersection(
      SidewalkAccountInfoSchema,
      z.any().meta({ description: 'The Sidewalk account credentials.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      PartnerAccountArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name of the resource.' }),
    )
    .exactOptional(),
})

export type AssociateAwsAccountWithPartnerAccountResponse = z.infer<
  typeof AssociateAwsAccountWithPartnerAccountResponseSchema
>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(TagKeySchema, z.any().meta({ description: "The tag's key value." })),
    Value: z.intersection(TagValueSchema, z.any().meta({ description: "The tag's value." })),
  })
  .meta({ description: 'A simple label consisting of a customer-defined key-value pair' })

export type Tag = z.infer<typeof TagSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const AssociateMulticastGroupWithFuotaTaskResponseSchema = z.object({})

export type AssociateMulticastGroupWithFuotaTaskResponse = z.infer<
  typeof AssociateMulticastGroupWithFuotaTaskResponseSchema
>

export const AssociateWirelessDeviceWithFuotaTaskResponseSchema = z.object({})

export type AssociateWirelessDeviceWithFuotaTaskResponse = z.infer<
  typeof AssociateWirelessDeviceWithFuotaTaskResponseSchema
>

export const AssociateWirelessDeviceWithMulticastGroupResponseSchema = z.object({})

export type AssociateWirelessDeviceWithMulticastGroupResponse = z.infer<
  typeof AssociateWirelessDeviceWithMulticastGroupResponseSchema
>

export const AssociateWirelessDeviceWithThingResponseSchema = z.object({})

export type AssociateWirelessDeviceWithThingResponse = z.infer<
  typeof AssociateWirelessDeviceWithThingResponseSchema
>

export const IotCertificateIdSchema = z.string().min(1).max(4096)

export type IotCertificateId = z.infer<typeof IotCertificateIdSchema>

export const AssociateWirelessGatewayWithCertificateResponseSchema = z.object({
  IotCertificateId: z
    .intersection(
      IotCertificateIdSchema,
      z
        .any()
        .meta({ description: 'The ID of the certificate associated with the wireless gateway.' }),
    )
    .exactOptional(),
})

export type AssociateWirelessGatewayWithCertificateResponse = z.infer<
  typeof AssociateWirelessGatewayWithCertificateResponseSchema
>

export const AssociateWirelessGatewayWithThingResponseSchema = z.object({})

export type AssociateWirelessGatewayWithThingResponse = z.infer<
  typeof AssociateWirelessGatewayWithThingResponseSchema
>

export const CancelMulticastGroupSessionResponseSchema = z.object({})

export type CancelMulticastGroupSessionResponse = z.infer<
  typeof CancelMulticastGroupSessionResponseSchema
>

export const DestinationArnSchema = z.string()

export type DestinationArn = z.infer<typeof DestinationArnSchema>

export const DestinationNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9-_]+/)
  .max(128)

export type DestinationName = z.infer<typeof DestinationNameSchema>

export const CreateDestinationResponseSchema = z.object({
  Arn: z
    .intersection(
      DestinationArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name of the new resource.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      DestinationNameSchema,
      z.any().meta({ description: 'The name of the new resource.' }),
    )
    .exactOptional(),
})

export type CreateDestinationResponse = z.infer<typeof CreateDestinationResponseSchema>

export const DeviceProfileArnSchema = z.string()

export type DeviceProfileArn = z.infer<typeof DeviceProfileArnSchema>

export const DeviceProfileIdSchema = z.string().max(256)

export type DeviceProfileId = z.infer<typeof DeviceProfileIdSchema>

export const CreateDeviceProfileResponseSchema = z.object({
  Arn: z
    .intersection(
      DeviceProfileArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name of the new resource.' }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      DeviceProfileIdSchema,
      z.any().meta({ description: 'The ID of the new device profile.' }),
    )
    .exactOptional(),
})

export type CreateDeviceProfileResponse = z.infer<typeof CreateDeviceProfileResponseSchema>

export const SupportsClassBSchema = z.boolean()

export type SupportsClassB = z.infer<typeof SupportsClassBSchema>

export const ClassBTimeoutSchema = z.int().min(0).max(1000)

export type ClassBTimeout = z.infer<typeof ClassBTimeoutSchema>

export const PingSlotPeriodSchema = z.int().min(32).max(4096)

export type PingSlotPeriod = z.infer<typeof PingSlotPeriodSchema>

export const PingSlotDrSchema = z.int().min(0).max(15)

export type PingSlotDr = z.infer<typeof PingSlotDrSchema>

export const PingSlotFreqSchema = z.int().min(1000000).max(16700000)

export type PingSlotFreq = z.infer<typeof PingSlotFreqSchema>

export const SupportsClassCSchema = z.boolean()

export type SupportsClassC = z.infer<typeof SupportsClassCSchema>

export const ClassCTimeoutSchema = z.int().min(0).max(1000)

export type ClassCTimeout = z.infer<typeof ClassCTimeoutSchema>

export const MacVersionSchema = z.string().max(64)

export type MacVersion = z.infer<typeof MacVersionSchema>

export const RegParamsRevisionSchema = z.string().max(64)

export type RegParamsRevision = z.infer<typeof RegParamsRevisionSchema>

export const RxDelay1Schema = z.int().min(0).max(15)

export type RxDelay1 = z.infer<typeof RxDelay1Schema>

export const RxDrOffset1Schema = z.int().min(0).max(7)

export type RxDrOffset1 = z.infer<typeof RxDrOffset1Schema>

export const RxDataRate2Schema = z.int().min(0).max(15)

export type RxDataRate2 = z.infer<typeof RxDataRate2Schema>

export const RxFreq2Schema = z.int().min(1000000).max(16700000)

export type RxFreq2 = z.infer<typeof RxFreq2Schema>

export const PresetFreqSchema = z.int().min(1000000).max(16700000)

export type PresetFreq = z.infer<typeof PresetFreqSchema>

export const FactoryPresetFreqsListSchema = z.array(PresetFreqSchema).min(0).max(20)

export type FactoryPresetFreqsList = z.infer<typeof FactoryPresetFreqsListSchema>

export const MaxEirpSchema = z.int().min(0).max(15)

export type MaxEirp = z.infer<typeof MaxEirpSchema>

export const MaxDutyCycleSchema = z.int().min(0).max(100)

export type MaxDutyCycle = z.infer<typeof MaxDutyCycleSchema>

export const RfRegionSchema = z
  .string()
  .max(64)
  .meta({ description: 'The frequency band (RFRegion) value.' })

export type RfRegion = z.infer<typeof RfRegionSchema>

export const SupportsJoinSchema = z.boolean()

export type SupportsJoin = z.infer<typeof SupportsJoinSchema>

export const Supports32BitFCntSchema = z.boolean()

export type Supports32BitFCnt = z.infer<typeof Supports32BitFCntSchema>

export const FuotaTaskArnSchema = z
  .string()
  .max(128)
  .meta({ description: 'The arn of a FUOTA task.' })

export type FuotaTaskArn = z.infer<typeof FuotaTaskArnSchema>

export const FuotaTaskIdSchema = z
  .string()
  .max(256)
  .meta({ description: 'The ID of a FUOTA task.' })

export type FuotaTaskId = z.infer<typeof FuotaTaskIdSchema>

export const CreateFuotaTaskResponseSchema = z.object({
  Arn: FuotaTaskArnSchema.exactOptional(),
  Id: FuotaTaskIdSchema.exactOptional(),
})

export type CreateFuotaTaskResponse = z.infer<typeof CreateFuotaTaskResponseSchema>

export const SupportedRfRegionSchema = z
  .enum([
    'EU868',
    'US915',
    'AU915',
    'AS923-1',
    'AS923-2',
    'AS923-3',
    'AS923-4',
    'EU433',
    'CN470',
    'CN779',
    'RU864',
    'KR920',
    'IN865',
  ])
  .meta({ description: 'Supported RfRegions' })

export type SupportedRfRegion = z.infer<typeof SupportedRfRegionSchema>

export const MulticastGroupArnSchema = z
  .string()
  .max(128)
  .meta({ description: 'The arn of the multicast group.' })

export type MulticastGroupArn = z.infer<typeof MulticastGroupArnSchema>

export const MulticastGroupIdSchema = z
  .string()
  .max(256)
  .meta({ description: 'The ID of the multicast group.' })

export type MulticastGroupId = z.infer<typeof MulticastGroupIdSchema>

export const CreateMulticastGroupResponseSchema = z.object({
  Arn: MulticastGroupArnSchema.exactOptional(),
  Id: MulticastGroupIdSchema.exactOptional(),
})

export type CreateMulticastGroupResponse = z.infer<typeof CreateMulticastGroupResponseSchema>

export const DlClassSchema = z
  .enum(['ClassB', 'ClassC'])
  .meta({ description: 'DlClass for LoRaWAM, valid values are ClassB and ClassC.' })

export type DlClass = z.infer<typeof DlClassSchema>

export const NetworkAnalyzerConfigurationArnSchema = z.string().max(1124)

export type NetworkAnalyzerConfigurationArn = z.infer<typeof NetworkAnalyzerConfigurationArnSchema>

export const NetworkAnalyzerConfigurationNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9-_]+/)
  .min(1)
  .max(1024)
  .meta({ description: 'Name of the network analyzer configuration.' })

export type NetworkAnalyzerConfigurationName = z.infer<
  typeof NetworkAnalyzerConfigurationNameSchema
>

export const CreateNetworkAnalyzerConfigurationResponseSchema = z.object({
  Arn: z
    .intersection(
      NetworkAnalyzerConfigurationArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name of the new resource.' }),
    )
    .exactOptional(),
  Name: NetworkAnalyzerConfigurationNameSchema.exactOptional(),
})

export type CreateNetworkAnalyzerConfigurationResponse = z.infer<
  typeof CreateNetworkAnalyzerConfigurationResponseSchema
>

export const WirelessDeviceFrameInfoSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({
    description:
      ' <code>FrameInfo</code> of your wireless device resources for the trace content. Use FrameInfo to debug the communication between your LoRaWAN end devices and the network server.',
  })

export type WirelessDeviceFrameInfo = z.infer<typeof WirelessDeviceFrameInfoSchema>

export const LogLevelSchema = z
  .enum(['INFO', 'ERROR', 'DISABLED'])
  .meta({
    description:
      'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
  })

export type LogLevel = z.infer<typeof LogLevelSchema>

export const WirelessDeviceIdSchema = z
  .string()
  .max(256)
  .meta({ description: 'The ID of the wireless device.' })

export type WirelessDeviceId = z.infer<typeof WirelessDeviceIdSchema>

export const WirelessGatewayIdSchema = z.string().max(256)

export type WirelessGatewayId = z.infer<typeof WirelessGatewayIdSchema>

export const ServiceProfileArnSchema = z.string()

export type ServiceProfileArn = z.infer<typeof ServiceProfileArnSchema>

export const ServiceProfileIdSchema = z.string().max(256)

export type ServiceProfileId = z.infer<typeof ServiceProfileIdSchema>

export const CreateServiceProfileResponseSchema = z.object({
  Arn: z
    .intersection(
      ServiceProfileArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name of the new resource.' }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      ServiceProfileIdSchema,
      z.any().meta({ description: 'The ID of the new service profile.' }),
    )
    .exactOptional(),
})

export type CreateServiceProfileResponse = z.infer<typeof CreateServiceProfileResponseSchema>

export const AddGwMetadataSchema = z.boolean()

export type AddGwMetadata = z.infer<typeof AddGwMetadataSchema>

export const DrMinBoxSchema = z.int().min(0).max(15)

export type DrMinBox = z.infer<typeof DrMinBoxSchema>

export const DrMaxBoxSchema = z.int().min(0).max(15)

export type DrMaxBox = z.infer<typeof DrMaxBoxSchema>

export const PrAllowedSchema = z.boolean()

export type PrAllowed = z.infer<typeof PrAllowedSchema>

export const RaAllowedSchema = z.boolean()

export type RaAllowed = z.infer<typeof RaAllowedSchema>

export const WirelessDeviceArnSchema = z.string()

export type WirelessDeviceArn = z.infer<typeof WirelessDeviceArnSchema>

export const CreateWirelessDeviceResponseSchema = z.object({
  Arn: z
    .intersection(
      WirelessDeviceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name of the new resource.' }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      WirelessDeviceIdSchema,
      z.any().meta({ description: 'The ID of the new wireless device.' }),
    )
    .exactOptional(),
})

export type CreateWirelessDeviceResponse = z.infer<typeof CreateWirelessDeviceResponseSchema>

export const DevEuiSchema = z.string().regex(/[a-fA-F0-9]{16}/)

export type DevEui = z.infer<typeof DevEuiSchema>

export const AppKeySchema = z.string().regex(/[a-fA-F0-9]{32}/)

export type AppKey = z.infer<typeof AppKeySchema>

export const NwkKeySchema = z.string().regex(/[a-fA-F0-9]{32}/)

export type NwkKey = z.infer<typeof NwkKeySchema>

export const JoinEuiSchema = z.string().regex(/[a-fA-F0-9]{16}/)

export type JoinEui = z.infer<typeof JoinEuiSchema>

export const OtaaV11Schema = z
  .object({
    AppKey: z
      .intersection(AppKeySchema, z.any().meta({ description: 'The AppKey value.' }))
      .exactOptional(),
    NwkKey: z
      .intersection(NwkKeySchema, z.any().meta({ description: 'The NwkKey value.' }))
      .exactOptional(),
    JoinEui: z
      .intersection(JoinEuiSchema, z.any().meta({ description: 'The JoinEUI value.' }))
      .exactOptional(),
  })
  .meta({ description: 'OTAA device object for v1.1' })

export type OtaaV11 = z.infer<typeof OtaaV11Schema>

export const AppEuiSchema = z.string().regex(/[a-fA-F0-9]{16}/)

export type AppEui = z.infer<typeof AppEuiSchema>

export const GenAppKeySchema = z.string().regex(/[a-fA-F0-9]{32}/)

export type GenAppKey = z.infer<typeof GenAppKeySchema>

export const OtaaV10XSchema = z
  .object({
    AppKey: z
      .intersection(AppKeySchema, z.any().meta({ description: 'The AppKey value.' }))
      .exactOptional(),
    AppEui: z
      .intersection(AppEuiSchema, z.any().meta({ description: 'The AppEUI value.' }))
      .exactOptional(),
    GenAppKey: z
      .intersection(GenAppKeySchema, z.any().meta({ description: 'The GenAppKey value.' }))
      .exactOptional(),
  })
  .meta({ description: 'OTAA device object for v1.0.x' })

export type OtaaV10X = z.infer<typeof OtaaV10XSchema>

export const DevAddrSchema = z.string().regex(/[a-fA-F0-9]{8}/)

export type DevAddr = z.infer<typeof DevAddrSchema>

export const FNwkSIntKeySchema = z.string().regex(/[a-fA-F0-9]{32}/)

export type FNwkSIntKey = z.infer<typeof FNwkSIntKeySchema>

export const SNwkSIntKeySchema = z.string().regex(/[a-fA-F0-9]{32}/)

export type SNwkSIntKey = z.infer<typeof SNwkSIntKeySchema>

export const NwkSEncKeySchema = z.string().regex(/[a-fA-F0-9]{32}/)

export type NwkSEncKey = z.infer<typeof NwkSEncKeySchema>

export const AppSKeySchema = z.string().regex(/[a-fA-F0-9]{32}/)

export type AppSKey = z.infer<typeof AppSKeySchema>

export const SessionKeysAbpV11Schema = z
  .object({
    FNwkSIntKey: z
      .intersection(FNwkSIntKeySchema, z.any().meta({ description: 'The FNwkSIntKey value.' }))
      .exactOptional(),
    SNwkSIntKey: z
      .intersection(SNwkSIntKeySchema, z.any().meta({ description: 'The SNwkSIntKey value.' }))
      .exactOptional(),
    NwkSEncKey: z
      .intersection(NwkSEncKeySchema, z.any().meta({ description: 'The NwkSEncKey value.' }))
      .exactOptional(),
    AppSKey: z
      .intersection(AppSKeySchema, z.any().meta({ description: 'The AppSKey value.' }))
      .exactOptional(),
  })
  .meta({ description: 'Session keys for ABP v1.1' })

export type SessionKeysAbpV11 = z.infer<typeof SessionKeysAbpV11Schema>

export const FCntStartSchema = z
  .int()
  .min(0)
  .max(65535)
  .meta({ description: 'The FCnt init value.' })

export type FCntStart = z.infer<typeof FCntStartSchema>

export const AbpV11Schema = z
  .object({
    DevAddr: z
      .intersection(DevAddrSchema, z.any().meta({ description: 'The DevAddr value.' }))
      .exactOptional(),
    SessionKeys: z
      .intersection(
        SessionKeysAbpV11Schema,
        z.any().meta({ description: 'Session keys for ABP v1.1' }),
      )
      .exactOptional(),
    FCntStart: z
      .intersection(FCntStartSchema, z.any().meta({ description: 'The FCnt init value.' }))
      .exactOptional(),
  })
  .meta({ description: 'ABP device object for LoRaWAN specification v1.1' })

export type AbpV11 = z.infer<typeof AbpV11Schema>

export const NwkSKeySchema = z.string().regex(/[a-fA-F0-9]{32}/)

export type NwkSKey = z.infer<typeof NwkSKeySchema>

export const SessionKeysAbpV10XSchema = z
  .object({
    NwkSKey: z
      .intersection(NwkSKeySchema, z.any().meta({ description: 'The NwkSKey value.' }))
      .exactOptional(),
    AppSKey: z
      .intersection(AppSKeySchema, z.any().meta({ description: 'The AppSKey value.' }))
      .exactOptional(),
  })
  .meta({ description: 'Session keys for ABP v1.1' })

export type SessionKeysAbpV10X = z.infer<typeof SessionKeysAbpV10XSchema>

export const AbpV10XSchema = z
  .object({
    DevAddr: z
      .intersection(DevAddrSchema, z.any().meta({ description: 'The DevAddr value.' }))
      .exactOptional(),
    SessionKeys: z
      .intersection(
        SessionKeysAbpV10XSchema,
        z.any().meta({ description: 'Session keys for ABP v1.0.x' }),
      )
      .exactOptional(),
    FCntStart: z
      .intersection(FCntStartSchema, z.any().meta({ description: 'The FCnt init value.' }))
      .exactOptional(),
  })
  .meta({ description: 'ABP device object for LoRaWAN specification v1.0.x' })

export type AbpV10X = z.infer<typeof AbpV10XSchema>

export const FPortSchema = z.int().min(1).max(223).meta({ description: 'The Fport value.' })

export type FPort = z.infer<typeof FPortSchema>

export const PositioningSchema = z
  .object({
    ClockSync: FPortSchema.exactOptional(),
    Stream: FPortSchema.exactOptional(),
    Gnss: FPortSchema.exactOptional(),
  })
  .meta({ description: 'The FPorts for the position information.' })

export type Positioning = z.infer<typeof PositioningSchema>

export const ApplicationConfigTypeSchema = z.literal('SemtechGeolocation')

export type ApplicationConfigType = z.infer<typeof ApplicationConfigTypeSchema>

export const ApplicationConfigSchema = z
  .object({
    FPort: FPortSchema.exactOptional(),
    Type: z
      .intersection(
        ApplicationConfigTypeSchema,
        z
          .any()
          .meta({
            description:
              'Application type, which can be specified to obtain real-time position information of your LoRaWAN device.',
          }),
      )
      .exactOptional(),
    DestinationName: z
      .intersection(
        DestinationNameSchema,
        z
          .any()
          .meta({
            description:
              "The name of the position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'LoRaWAN application configuration, which can be used to perform geolocation.',
  })

export type ApplicationConfig = z.infer<typeof ApplicationConfigSchema>

export const ApplicationsSchema = z.array(ApplicationConfigSchema)

export type Applications = z.infer<typeof ApplicationsSchema>

export const FPortsSchema = z
  .object({
    Fuota: FPortSchema.exactOptional(),
    Multicast: FPortSchema.exactOptional(),
    ClockSync: FPortSchema.exactOptional(),
    Positioning: z
      .intersection(
        PositioningSchema,
        z
          .any()
          .meta({
            description:
              'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
          }),
      )
      .exactOptional(),
    Applications: z
      .intersection(
        ApplicationsSchema,
        z
          .any()
          .meta({
            description:
              'Optional LoRaWAN application information, which can be used for geolocation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'List of FPort assigned for different LoRaWAN application packages to use' })

export type FPorts = z.infer<typeof FPortsSchema>

export const WirelessGatewayArnSchema = z.string()

export type WirelessGatewayArn = z.infer<typeof WirelessGatewayArnSchema>

export const CreateWirelessGatewayResponseSchema = z.object({
  Arn: z
    .intersection(
      WirelessGatewayArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name of the new resource.' }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      WirelessDeviceIdSchema,
      z.any().meta({ description: 'The ID of the new wireless gateway.' }),
    )
    .exactOptional(),
})

export type CreateWirelessGatewayResponse = z.infer<typeof CreateWirelessGatewayResponseSchema>

export const GatewayEuiSchema = z
  .string()
  .regex(
    /^(([0-9A-Fa-f]{2}-){7}|([0-9A-Fa-f]{2}:){7}|([0-9A-Fa-f]{2}\s){7}|([0-9A-Fa-f]{2}){7})([0-9A-Fa-f]{2})$/,
  )

export type GatewayEui = z.infer<typeof GatewayEuiSchema>

export const JoinEuiRangeSchema = z
  .array(JoinEuiSchema)
  .length(2)
  .meta({
    description: 'A pair of join EUI describing a range [BegEui, EndEui], both ends are inclusive.',
  })

export type JoinEuiRange = z.infer<typeof JoinEuiRangeSchema>

export const JoinEuiFiltersSchema = z
  .array(JoinEuiRangeSchema)
  .min(0)
  .max(3)
  .meta({ description: 'A list of JoinEuiRange used by LoRa gateways to filter LoRa frames.' })

export type JoinEuiFilters = z.infer<typeof JoinEuiFiltersSchema>

export const NetIdSchema = z
  .string()
  .regex(/[a-fA-F0-9]{6}/)
  .meta({ description: 'LoRaWAN network ID.' })

export type NetId = z.infer<typeof NetIdSchema>

export const NetIdFiltersSchema = z
  .array(NetIdSchema)
  .min(0)
  .max(10)
  .meta({
    description:
      'A list of NetId values that are used by LoRa gateways to filter the uplink frames.',
  })

export type NetIdFilters = z.infer<typeof NetIdFiltersSchema>

export const SubBandSchema = z
  .int()
  .min(1)
  .max(8)
  .meta({ description: 'A subset of supported frequency channels in a certain RFRegion.' })

export type SubBand = z.infer<typeof SubBandSchema>

export const SubBandsSchema = z
  .array(SubBandSchema)
  .min(0)
  .max(8)
  .meta({
    description: 'A list of integer indicating which sub bands are supported by LoRa gateway.',
  })

export type SubBands = z.infer<typeof SubBandsSchema>

export const BeaconingDataRateSchema = z.int().min(0).max(15)

export type BeaconingDataRate = z.infer<typeof BeaconingDataRateSchema>

export const BeaconingFrequencySchema = z.int().min(100000000).max(1000000000)

export type BeaconingFrequency = z.infer<typeof BeaconingFrequencySchema>

export const BeaconingFrequenciesSchema = z.array(BeaconingFrequencySchema).min(0).max(10)

export type BeaconingFrequencies = z.infer<typeof BeaconingFrequenciesSchema>

export const BeaconingSchema = z
  .object({
    DataRate: z
      .intersection(
        BeaconingDataRateSchema,
        z.any().meta({ description: 'The data rate for gateways that are sending the beacons.' }),
      )
      .exactOptional(),
    Frequencies: z
      .intersection(
        BeaconingFrequenciesSchema,
        z.any().meta({ description: 'The frequency list for the gateways to send the beacons.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Beaconing parameters for configuring the wireless gateways.' })

export type Beaconing = z.infer<typeof BeaconingSchema>

export const GatewayMaxEirpSchema = z.float32().min(0).max(30)

export type GatewayMaxEirp = z.infer<typeof GatewayMaxEirpSchema>

export const WirelessGatewayTaskDefinitionIdSchema = z
  .string()
  .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
  .max(36)

export type WirelessGatewayTaskDefinitionId = z.infer<typeof WirelessGatewayTaskDefinitionIdSchema>

export const WirelessGatewayTaskStatusSchema = z.enum([
  'PENDING',
  'IN_PROGRESS',
  'FIRST_RETRY',
  'SECOND_RETRY',
  'COMPLETED',
  'FAILED',
])

export type WirelessGatewayTaskStatus = z.infer<typeof WirelessGatewayTaskStatusSchema>

export const CreateWirelessGatewayTaskResponseSchema = z.object({
  WirelessGatewayTaskDefinitionId: z
    .intersection(
      WirelessGatewayTaskDefinitionIdSchema,
      z.any().meta({ description: 'The ID of the WirelessGatewayTaskDefinition.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      WirelessGatewayTaskStatusSchema,
      z.any().meta({ description: 'The status of the request.' }),
    )
    .exactOptional(),
})

export type CreateWirelessGatewayTaskResponse = z.infer<
  typeof CreateWirelessGatewayTaskResponseSchema
>

export const WirelessGatewayTaskDefinitionArnSchema = z.string()

export type WirelessGatewayTaskDefinitionArn = z.infer<
  typeof WirelessGatewayTaskDefinitionArnSchema
>

export const CreateWirelessGatewayTaskDefinitionResponseSchema = z.object({
  Id: z
    .intersection(
      WirelessGatewayTaskDefinitionIdSchema,
      z.any().meta({ description: 'The ID of the new wireless gateway task definition.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      WirelessGatewayTaskDefinitionArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name of the resource.' }),
    )
    .exactOptional(),
})

export type CreateWirelessGatewayTaskDefinitionResponse = z.infer<
  typeof CreateWirelessGatewayTaskDefinitionResponseSchema
>

export const UpdateDataSourceSchema = z.string().min(1).max(4096)

export type UpdateDataSource = z.infer<typeof UpdateDataSourceSchema>

export const UpdateSignatureSchema = z.string().min(1).max(4096)

export type UpdateSignature = z.infer<typeof UpdateSignatureSchema>

export const CrcSchema = z.int().min(1).max(4294967295)

export type Crc = z.infer<typeof CrcSchema>

export const PackageVersionSchema = z.string().min(1).max(32)

export type PackageVersion = z.infer<typeof PackageVersionSchema>

export const ModelSchema = z.string().min(1).max(4096)

export type Model = z.infer<typeof ModelSchema>

export const StationSchema = z.string().min(1).max(4096)

export type Station = z.infer<typeof StationSchema>

export const LoRaWANGatewayVersionSchema = z
  .object({
    PackageVersion: z
      .intersection(
        PackageVersionSchema,
        z.any().meta({ description: 'The version of the wireless gateway firmware.' }),
      )
      .exactOptional(),
    Model: z
      .intersection(
        ModelSchema,
        z.any().meta({ description: 'The model number of the wireless gateway.' }),
      )
      .exactOptional(),
    Station: z
      .intersection(
        StationSchema,
        z.any().meta({ description: 'The basic station version of the wireless gateway.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'LoRaWANGatewayVersion object.' })

export type LoRaWANGatewayVersion = z.infer<typeof LoRaWANGatewayVersionSchema>

export const LoRaWANUpdateGatewayTaskCreateSchema = z
  .object({
    UpdateSignature: z
      .intersection(
        UpdateSignatureSchema,
        z.any().meta({ description: 'The signature used to verify the update firmware.' }),
      )
      .exactOptional(),
    SigKeyCrc: z
      .intersection(
        CrcSchema,
        z.any().meta({ description: 'The CRC of the signature private key to check.' }),
      )
      .exactOptional(),
    CurrentVersion: z
      .intersection(
        LoRaWANGatewayVersionSchema,
        z
          .any()
          .meta({ description: 'The version of the gateways that should receive the update.' }),
      )
      .exactOptional(),
    UpdateVersion: z
      .intersection(
        LoRaWANGatewayVersionSchema,
        z.any().meta({ description: 'The firmware version to update the gateway to.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'LoRaWANUpdateGatewayTaskCreate object.' })

export type LoRaWANUpdateGatewayTaskCreate = z.infer<typeof LoRaWANUpdateGatewayTaskCreateSchema>

export const DeleteDestinationResponseSchema = z.object({})

export type DeleteDestinationResponse = z.infer<typeof DeleteDestinationResponseSchema>

export const DeleteDeviceProfileResponseSchema = z.object({})

export type DeleteDeviceProfileResponse = z.infer<typeof DeleteDeviceProfileResponseSchema>

export const DeleteFuotaTaskResponseSchema = z.object({})

export type DeleteFuotaTaskResponse = z.infer<typeof DeleteFuotaTaskResponseSchema>

export const DeleteMulticastGroupResponseSchema = z.object({})

export type DeleteMulticastGroupResponse = z.infer<typeof DeleteMulticastGroupResponseSchema>

export const DeleteNetworkAnalyzerConfigurationResponseSchema = z.object({})

export type DeleteNetworkAnalyzerConfigurationResponse = z.infer<
  typeof DeleteNetworkAnalyzerConfigurationResponseSchema
>

export const DeleteQueuedMessagesResponseSchema = z.object({})

export type DeleteQueuedMessagesResponse = z.infer<typeof DeleteQueuedMessagesResponseSchema>

export const DeleteServiceProfileResponseSchema = z.object({})

export type DeleteServiceProfileResponse = z.infer<typeof DeleteServiceProfileResponseSchema>

export const DeleteWirelessDeviceResponseSchema = z.object({})

export type DeleteWirelessDeviceResponse = z.infer<typeof DeleteWirelessDeviceResponseSchema>

export const DeleteWirelessDeviceImportTaskResponseSchema = z.object({})

export type DeleteWirelessDeviceImportTaskResponse = z.infer<
  typeof DeleteWirelessDeviceImportTaskResponseSchema
>

export const DeleteWirelessGatewayResponseSchema = z.object({})

export type DeleteWirelessGatewayResponse = z.infer<typeof DeleteWirelessGatewayResponseSchema>

export const DeleteWirelessGatewayTaskResponseSchema = z.object({})

export type DeleteWirelessGatewayTaskResponse = z.infer<
  typeof DeleteWirelessGatewayTaskResponseSchema
>

export const DeleteWirelessGatewayTaskDefinitionResponseSchema = z.object({})

export type DeleteWirelessGatewayTaskDefinitionResponse = z.infer<
  typeof DeleteWirelessGatewayTaskDefinitionResponseSchema
>

export const DeregisterWirelessDeviceResponseSchema = z.object({})

export type DeregisterWirelessDeviceResponse = z.infer<
  typeof DeregisterWirelessDeviceResponseSchema
>

export const DisassociateAwsAccountFromPartnerAccountResponseSchema = z.object({})

export type DisassociateAwsAccountFromPartnerAccountResponse = z.infer<
  typeof DisassociateAwsAccountFromPartnerAccountResponseSchema
>

export const DisassociateMulticastGroupFromFuotaTaskResponseSchema = z.object({})

export type DisassociateMulticastGroupFromFuotaTaskResponse = z.infer<
  typeof DisassociateMulticastGroupFromFuotaTaskResponseSchema
>

export const DisassociateWirelessDeviceFromFuotaTaskResponseSchema = z.object({})

export type DisassociateWirelessDeviceFromFuotaTaskResponse = z.infer<
  typeof DisassociateWirelessDeviceFromFuotaTaskResponseSchema
>

export const DisassociateWirelessDeviceFromMulticastGroupResponseSchema = z.object({})

export type DisassociateWirelessDeviceFromMulticastGroupResponse = z.infer<
  typeof DisassociateWirelessDeviceFromMulticastGroupResponseSchema
>

export const DisassociateWirelessDeviceFromThingResponseSchema = z.object({})

export type DisassociateWirelessDeviceFromThingResponse = z.infer<
  typeof DisassociateWirelessDeviceFromThingResponseSchema
>

export const DisassociateWirelessGatewayFromCertificateResponseSchema = z.object({})

export type DisassociateWirelessGatewayFromCertificateResponse = z.infer<
  typeof DisassociateWirelessGatewayFromCertificateResponseSchema
>

export const DisassociateWirelessGatewayFromThingResponseSchema = z.object({})

export type DisassociateWirelessGatewayFromThingResponse = z.infer<
  typeof DisassociateWirelessGatewayFromThingResponseSchema
>

export const ExpressionSchema = z.string().max(2048)

export type Expression = z.infer<typeof ExpressionSchema>

export const ExpressionTypeSchema = z.enum(['RuleName', 'MqttTopic'])

export type ExpressionType = z.infer<typeof ExpressionTypeSchema>

export const DescriptionSchema = z
  .string()
  .max(2048)
  .meta({ description: 'The description of the new resource.' })

export type Description = z.infer<typeof DescriptionSchema>

export const RoleArnSchema = z.string().min(20).max(2048)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const GetDestinationResponseSchema = z.object({
  Arn: z
    .intersection(
      DestinationArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name of the resource.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(DestinationNameSchema, z.any().meta({ description: 'The name of the resource.' }))
    .exactOptional(),
  Expression: z
    .intersection(
      ExpressionSchema,
      z.any().meta({ description: 'The rule name or topic rule to send messages to.' }),
    )
    .exactOptional(),
  ExpressionType: z
    .intersection(
      ExpressionTypeSchema,
      z.any().meta({ description: 'The type of value in <code>Expression</code>.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the resource.' }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z.any().meta({ description: 'The ARN of the IAM Role that authorizes the destination.' }),
    )
    .exactOptional(),
})

export type GetDestinationResponse = z.infer<typeof GetDestinationResponseSchema>

export const DeviceProfileNameSchema = z.string().max(256)

export type DeviceProfileName = z.infer<typeof DeviceProfileNameSchema>

export const LoRaWANDeviceProfileSchema = z
  .object({
    SupportsClassB: z
      .intersection(
        SupportsClassBSchema,
        z.any().meta({ description: 'The SupportsClassB value.' }),
      )
      .exactOptional(),
    ClassBTimeout: z
      .intersection(ClassBTimeoutSchema, z.any().meta({ description: 'The ClassBTimeout value.' }))
      .exactOptional(),
    PingSlotPeriod: z
      .intersection(
        PingSlotPeriodSchema,
        z.any().meta({ description: 'The PingSlotPeriod value.' }),
      )
      .exactOptional(),
    PingSlotDr: z
      .intersection(PingSlotDrSchema, z.any().meta({ description: 'The PingSlotDR value.' }))
      .exactOptional(),
    PingSlotFreq: z
      .intersection(PingSlotFreqSchema, z.any().meta({ description: 'The PingSlotFreq value.' }))
      .exactOptional(),
    SupportsClassC: z
      .intersection(
        SupportsClassCSchema,
        z.any().meta({ description: 'The SupportsClassC value.' }),
      )
      .exactOptional(),
    ClassCTimeout: z
      .intersection(ClassCTimeoutSchema, z.any().meta({ description: 'The ClassCTimeout value.' }))
      .exactOptional(),
    MacVersion: z
      .intersection(
        MacVersionSchema,
        z
          .any()
          .meta({
            description:
              'The MAC version (such as OTAA 1.1 or OTAA 1.0.3) to use with this device profile.',
          }),
      )
      .exactOptional(),
    RegParamsRevision: z
      .intersection(
        RegParamsRevisionSchema,
        z.any().meta({ description: 'The version of regional parameters.' }),
      )
      .exactOptional(),
    RxDelay1: z
      .intersection(RxDelay1Schema, z.any().meta({ description: 'The RXDelay1 value.' }))
      .exactOptional(),
    RxDrOffset1: z
      .intersection(RxDrOffset1Schema, z.any().meta({ description: 'The RXDROffset1 value.' }))
      .exactOptional(),
    RxDataRate2: z
      .intersection(RxDataRate2Schema, z.any().meta({ description: 'The RXDataRate2 value.' }))
      .exactOptional(),
    RxFreq2: z
      .intersection(RxFreq2Schema, z.any().meta({ description: 'The RXFreq2 value.' }))
      .exactOptional(),
    FactoryPresetFreqsList: z
      .intersection(
        FactoryPresetFreqsListSchema,
        z
          .any()
          .meta({ description: 'The list of values that make up the FactoryPresetFreqs value.' }),
      )
      .exactOptional(),
    MaxEirp: z
      .intersection(MaxEirpSchema, z.any().meta({ description: 'The MaxEIRP value.' }))
      .exactOptional(),
    MaxDutyCycle: z
      .intersection(MaxDutyCycleSchema, z.any().meta({ description: 'The MaxDutyCycle value.' }))
      .exactOptional(),
    RfRegion: z
      .intersection(
        RfRegionSchema,
        z.any().meta({ description: 'The frequency band (RFRegion) value.' }),
      )
      .exactOptional(),
    SupportsJoin: z
      .intersection(SupportsJoinSchema, z.any().meta({ description: 'The SupportsJoin value.' }))
      .exactOptional(),
    Supports32BitFCnt: z
      .intersection(
        Supports32BitFCntSchema,
        z.any().meta({ description: 'The Supports32BitFCnt value.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'LoRaWANDeviceProfile object.' })

export type LoRaWANDeviceProfile = z.infer<typeof LoRaWANDeviceProfileSchema>

export const ApplicationServerPublicKeySchema = z
  .string()
  .regex(/[a-fA-F0-9]{64}/)
  .min(1)
  .max(4096)

export type ApplicationServerPublicKey = z.infer<typeof ApplicationServerPublicKeySchema>

export const QualificationStatusSchema = z.boolean()

export type QualificationStatus = z.infer<typeof QualificationStatusSchema>

export const DakCertificateIdSchema = z.string().max(256)

export type DakCertificateId = z.infer<typeof DakCertificateIdSchema>

export const MaxAllowedSignatureSchema = z.int()

export type MaxAllowedSignature = z.infer<typeof MaxAllowedSignatureSchema>

export const FactorySupportSchema = z.boolean()

export type FactorySupport = z.infer<typeof FactorySupportSchema>

export const ApIdSchema = z.string().max(256)

export type ApId = z.infer<typeof ApIdSchema>

export const DeviceTypeIdSchema = z.string().max(2048)

export type DeviceTypeId = z.infer<typeof DeviceTypeIdSchema>

export const DakCertificateMetadataSchema = z
  .object({
    CertificateId: z.intersection(
      DakCertificateIdSchema,
      z.any().meta({ description: 'The certificate ID for the DAK.' }),
    ),
    MaxAllowedSignature: z
      .intersection(
        MaxAllowedSignatureSchema,
        z
          .any()
          .meta({
            description:
              "The maximum number of signatures that the DAK can sign. A value of <code>-1</code> indicates that there's no device limit.",
          }),
      )
      .exactOptional(),
    FactorySupport: z
      .intersection(
        FactorySupportSchema,
        z.any().meta({ description: 'Whether factory support has been enabled.' }),
      )
      .exactOptional(),
    ApId: z
      .intersection(
        ApIdSchema,
        z
          .any()
          .meta({
            description:
              "The advertised product ID (APID) that's used for pre-production and production applications.",
          }),
      )
      .exactOptional(),
    DeviceTypeId: z
      .intersection(
        DeviceTypeIdSchema,
        z
          .any()
          .meta({ description: "The device type ID that's used for prototyping applications." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The device attestation key (DAK) information.' })

export type DakCertificateMetadata = z.infer<typeof DakCertificateMetadataSchema>

export const DakCertificateMetadataListSchema = z.array(DakCertificateMetadataSchema)

export type DakCertificateMetadataList = z.infer<typeof DakCertificateMetadataListSchema>

export const SidewalkGetDeviceProfileSchema = z
  .object({
    ApplicationServerPublicKey: z
      .intersection(
        ApplicationServerPublicKeySchema,
        z.any().meta({ description: 'The Sidewalk application server public key.' }),
      )
      .exactOptional(),
    QualificationStatus: z
      .intersection(
        QualificationStatusSchema,
        z
          .any()
          .meta({
            description:
              'Gets information about the certification status of a Sidewalk device profile.',
          }),
      )
      .exactOptional(),
    DakCertificateMetadata: z
      .intersection(
        DakCertificateMetadataListSchema,
        z
          .any()
          .meta({ description: 'The DAK certificate information of the Sidewalk device profile.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Gets information about a Sidewalk device profile.' })

export type SidewalkGetDeviceProfile = z.infer<typeof SidewalkGetDeviceProfileSchema>

export const GetDeviceProfileResponseSchema = z.object({
  Arn: z
    .intersection(
      DeviceProfileArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name of the resource.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      DeviceProfileNameSchema,
      z.any().meta({ description: 'The name of the resource.' }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      DeviceProfileIdSchema,
      z.any().meta({ description: 'The ID of the device profile.' }),
    )
    .exactOptional(),
  LoRaWAN: z
    .intersection(
      LoRaWANDeviceProfileSchema,
      z.any().meta({ description: 'Information about the device profile.' }),
    )
    .exactOptional(),
  Sidewalk: z
    .intersection(
      SidewalkGetDeviceProfileSchema,
      z
        .any()
        .meta({ description: 'Information about the Sidewalk parameters in the device profile.' }),
    )
    .exactOptional(),
})

export type GetDeviceProfileResponse = z.infer<typeof GetDeviceProfileResponseSchema>

export const EventNotificationTopicStatusSchema = z.enum(['Enabled', 'Disabled'])

export type EventNotificationTopicStatus = z.infer<typeof EventNotificationTopicStatusSchema>

export const SidewalkResourceTypeEventConfigurationSchema = z
  .object({
    WirelessDeviceEventTopic: z
      .intersection(
        EventNotificationTopicStatusSchema,
        z
          .any()
          .meta({
            description:
              'Denotes whether the wireless device join event topic is enabled or disabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Sidewalk resource type event configuration object for enabling or disabling topic.',
  })

export type SidewalkResourceTypeEventConfiguration = z.infer<
  typeof SidewalkResourceTypeEventConfigurationSchema
>

export const DeviceRegistrationStateResourceTypeEventConfigurationSchema = z
  .object({
    Sidewalk: z
      .intersection(
        SidewalkResourceTypeEventConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Device registration resource type state event configuration object for enabling or disabling Sidewalk related event topics.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Device registration state resource type event configuration object for enabling or disabling topic.',
  })

export type DeviceRegistrationStateResourceTypeEventConfiguration = z.infer<
  typeof DeviceRegistrationStateResourceTypeEventConfigurationSchema
>

export const ProximityResourceTypeEventConfigurationSchema = z
  .object({
    Sidewalk: z
      .intersection(
        SidewalkResourceTypeEventConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Proximity resource type event configuration object for enabling and disabling wireless device topic.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Proximity resource type event configuration object for enabling or disabling topic.',
  })

export type ProximityResourceTypeEventConfiguration = z.infer<
  typeof ProximityResourceTypeEventConfigurationSchema
>

export const LoRaWANJoinResourceTypeEventConfigurationSchema = z
  .object({
    WirelessDeviceEventTopic: z
      .intersection(
        EventNotificationTopicStatusSchema,
        z
          .any()
          .meta({
            description:
              'Denotes whether the wireless device join event topic is enabled or disabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Object for LoRaWAN join resource type event configuration.' })

export type LoRaWANJoinResourceTypeEventConfiguration = z.infer<
  typeof LoRaWANJoinResourceTypeEventConfigurationSchema
>

export const JoinResourceTypeEventConfigurationSchema = z
  .object({
    LoRaWAN: z
      .intersection(
        LoRaWANJoinResourceTypeEventConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Join resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Join resource type event configuration object for enabling or disabling topic.',
  })

export type JoinResourceTypeEventConfiguration = z.infer<
  typeof JoinResourceTypeEventConfigurationSchema
>

export const LoRaWANConnectionStatusResourceTypeEventConfigurationSchema = z
  .object({
    WirelessGatewayEventTopic: z
      .intersection(
        EventNotificationTopicStatusSchema,
        z
          .any()
          .meta({
            description:
              'Denotes whether the wireless gateway connection status event topic is enabled or disabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Object for LoRaWAN connection status resource type event configuration.' })

export type LoRaWANConnectionStatusResourceTypeEventConfiguration = z.infer<
  typeof LoRaWANConnectionStatusResourceTypeEventConfigurationSchema
>

export const ConnectionStatusResourceTypeEventConfigurationSchema = z
  .object({
    LoRaWAN: z
      .intersection(
        LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Connection status resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Connection status resource type event configuration object for enabling or disabling topic.',
  })

export type ConnectionStatusResourceTypeEventConfiguration = z.infer<
  typeof ConnectionStatusResourceTypeEventConfigurationSchema
>

export const MessageDeliveryStatusResourceTypeEventConfigurationSchema = z
  .object({ Sidewalk: SidewalkResourceTypeEventConfigurationSchema.exactOptional() })
  .meta({
    description:
      'Message delivery status resource type event configuration object for enabling or disabling relevant topic.',
  })

export type MessageDeliveryStatusResourceTypeEventConfiguration = z.infer<
  typeof MessageDeliveryStatusResourceTypeEventConfigurationSchema
>

export const GetEventConfigurationByResourceTypesResponseSchema = z.object({
  DeviceRegistrationState: z
    .intersection(
      DeviceRegistrationStateResourceTypeEventConfigurationSchema,
      z
        .any()
        .meta({
          description: 'Resource type event configuration for the device registration state event.',
        }),
    )
    .exactOptional(),
  Proximity: z
    .intersection(
      ProximityResourceTypeEventConfigurationSchema,
      z.any().meta({ description: 'Resource type event configuration for the proximity event.' }),
    )
    .exactOptional(),
  Join: z
    .intersection(
      JoinResourceTypeEventConfigurationSchema,
      z.any().meta({ description: 'Resource type event configuration for the join event.' }),
    )
    .exactOptional(),
  ConnectionStatus: z
    .intersection(
      ConnectionStatusResourceTypeEventConfigurationSchema,
      z
        .any()
        .meta({
          description: 'Resource type event configuration for the connection status event.',
        }),
    )
    .exactOptional(),
  MessageDeliveryStatus: z
    .intersection(
      MessageDeliveryStatusResourceTypeEventConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Resource type event configuration object for the message delivery status event.',
        }),
    )
    .exactOptional(),
})

export type GetEventConfigurationByResourceTypesResponse = z.infer<
  typeof GetEventConfigurationByResourceTypesResponseSchema
>

export const FuotaTaskStatusSchema = z
  .enum(['Pending', 'FuotaSession_Waiting', 'In_FuotaSession', 'FuotaDone', 'Delete_Waiting'])
  .meta({ description: 'The status of a FUOTA task.' })

export type FuotaTaskStatus = z.infer<typeof FuotaTaskStatusSchema>

export const FuotaTaskNameSchema = z
  .string()
  .max(256)
  .meta({ description: 'The name of a FUOTA task.' })

export type FuotaTaskName = z.infer<typeof FuotaTaskNameSchema>

export const StartTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'Start time of a FUOTA task.' })

export type StartTime = z.infer<typeof StartTimeSchema>

export const LoRaWANFuotaTaskGetInfoSchema = z
  .object({ RfRegion: RfRegionSchema.exactOptional(), StartTime: StartTimeSchema.exactOptional() })
  .meta({ description: 'The LoRaWAN information returned from getting a FUOTA task.' })

export type LoRaWANFuotaTaskGetInfo = z.infer<typeof LoRaWANFuotaTaskGetInfoSchema>

export const FirmwareUpdateImageSchema = z
  .string()
  .min(1)
  .max(4096)
  .meta({
    description:
      'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
  })

export type FirmwareUpdateImage = z.infer<typeof FirmwareUpdateImageSchema>

export const FirmwareUpdateRoleSchema = z
  .string()
  .min(1)
  .max(2048)
  .meta({ description: 'The firmware update role that is to be used with a FUOTA task.' })

export type FirmwareUpdateRole = z.infer<typeof FirmwareUpdateRoleSchema>

export const CreatedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'Created at timestamp for the resource.' })

export type CreatedAt = z.infer<typeof CreatedAtSchema>

export const RedundancyPercentSchema = z
  .int()
  .min(0)
  .max(100)
  .meta({
    description:
      'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
  })

export type RedundancyPercent = z.infer<typeof RedundancyPercentSchema>

export const FragmentSizeBytesSchema = z
  .int()
  .min(1)
  .meta({
    description:
      'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
  })

export type FragmentSizeBytes = z.infer<typeof FragmentSizeBytesSchema>

export const FragmentIntervalMSSchema = z
  .int()
  .min(1)
  .meta({
    description:
      "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
  })

export type FragmentIntervalMS = z.infer<typeof FragmentIntervalMSSchema>

export const GetFuotaTaskResponseSchema = z.object({
  Arn: FuotaTaskArnSchema.exactOptional(),
  Id: FuotaTaskIdSchema.exactOptional(),
  Status: FuotaTaskStatusSchema.exactOptional(),
  Name: FuotaTaskNameSchema.exactOptional(),
  Description: DescriptionSchema.exactOptional(),
  LoRaWAN: LoRaWANFuotaTaskGetInfoSchema.exactOptional(),
  FirmwareUpdateImage: FirmwareUpdateImageSchema.exactOptional(),
  FirmwareUpdateRole: FirmwareUpdateRoleSchema.exactOptional(),
  CreatedAt: CreatedAtSchema.exactOptional(),
  RedundancyPercent: RedundancyPercentSchema.exactOptional(),
  FragmentSizeBytes: FragmentSizeBytesSchema.exactOptional(),
  FragmentIntervalMS: FragmentIntervalMSSchema.exactOptional(),
})

export type GetFuotaTaskResponse = z.infer<typeof GetFuotaTaskResponseSchema>

export const WirelessGatewayTypeSchema = z
  .literal('LoRaWAN')
  .meta({ description: 'The wireless gateway type.' })

export type WirelessGatewayType = z.infer<typeof WirelessGatewayTypeSchema>

export const WirelessGatewayEventSchema = z
  .enum(['CUPS_Request', 'Certificate'])
  .meta({
    description: 'The event for a log message, if the log message is tied to a wireless gateway.',
  })

export type WirelessGatewayEvent = z.infer<typeof WirelessGatewayEventSchema>

export const WirelessGatewayEventLogOptionSchema = z
  .object({ Event: WirelessGatewayEventSchema, LogLevel: LogLevelSchema })
  .meta({
    description:
      '<p>The log options for a wireless gateway event and can be used to set log levels for a specific wireless gateway event.</p> <p>For a LoRaWAN gateway, possible events for a log message are <code>CUPS_Request</code> and <code>Certificate</code>.</p>',
  })

export type WirelessGatewayEventLogOption = z.infer<typeof WirelessGatewayEventLogOptionSchema>

export const WirelessGatewayEventLogOptionListSchema = z
  .array(WirelessGatewayEventLogOptionSchema)
  .meta({ description: 'The list of wireless gateway event log options.' })

export type WirelessGatewayEventLogOptionList = z.infer<
  typeof WirelessGatewayEventLogOptionListSchema
>

export const WirelessGatewayLogOptionSchema = z
  .object({
    Type: WirelessGatewayTypeSchema,
    LogLevel: LogLevelSchema,
    Events: WirelessGatewayEventLogOptionListSchema.exactOptional(),
  })
  .meta({
    description:
      'The log options for wireless gateways and can be used to set log levels for a specific type of wireless gateway.',
  })

export type WirelessGatewayLogOption = z.infer<typeof WirelessGatewayLogOptionSchema>

export const WirelessGatewayLogOptionListSchema = z
  .array(WirelessGatewayLogOptionSchema)
  .meta({ description: 'The list of wireless gateway log options.' })

export type WirelessGatewayLogOptionList = z.infer<typeof WirelessGatewayLogOptionListSchema>

export const WirelessDeviceTypeSchema = z.enum(['Sidewalk', 'LoRaWAN'])

export type WirelessDeviceType = z.infer<typeof WirelessDeviceTypeSchema>

export const WirelessDeviceEventSchema = z
  .enum(['Join', 'Rejoin', 'Uplink_Data', 'Downlink_Data', 'Registration'])
  .meta({
    description: 'The event for a log message, if the log message is tied to a wireless device.',
  })

export type WirelessDeviceEvent = z.infer<typeof WirelessDeviceEventSchema>

export const WirelessDeviceEventLogOptionSchema = z
  .object({ Event: WirelessDeviceEventSchema, LogLevel: LogLevelSchema })
  .meta({
    description:
      '<p>The log options for a wireless device event and can be used to set log levels for a specific wireless device event.</p> <p>For a LoRaWAN device, possible events for a log messsage are: <code>Join</code>, <code>Rejoin</code>, <code>Downlink_Data</code>, and <code>Uplink_Data</code>. For a Sidewalk device, possible events for a log message are <code>Registration</code>, <code>Downlink_Data</code>, and <code>Uplink_Data</code>.</p>',
  })

export type WirelessDeviceEventLogOption = z.infer<typeof WirelessDeviceEventLogOptionSchema>

export const WirelessDeviceEventLogOptionListSchema = z
  .array(WirelessDeviceEventLogOptionSchema)
  .meta({ description: 'The list of wireless device event log options.' })

export type WirelessDeviceEventLogOptionList = z.infer<
  typeof WirelessDeviceEventLogOptionListSchema
>

export const WirelessDeviceLogOptionSchema = z
  .object({
    Type: z.intersection(
      WirelessDeviceTypeSchema,
      z.any().meta({ description: 'The wireless device type.' }),
    ),
    LogLevel: LogLevelSchema,
    Events: WirelessDeviceEventLogOptionListSchema.exactOptional(),
  })
  .meta({
    description:
      'The log options for wireless devices and can be used to set log levels for a specific type of wireless device.',
  })

export type WirelessDeviceLogOption = z.infer<typeof WirelessDeviceLogOptionSchema>

export const WirelessDeviceLogOptionListSchema = z
  .array(WirelessDeviceLogOptionSchema)
  .meta({ description: 'The list of wireless device log options.' })

export type WirelessDeviceLogOptionList = z.infer<typeof WirelessDeviceLogOptionListSchema>

export const GetLogLevelsByResourceTypesResponseSchema = z.object({
  DefaultLogLevel: LogLevelSchema.exactOptional(),
  WirelessGatewayLogOptions: WirelessGatewayLogOptionListSchema.exactOptional(),
  WirelessDeviceLogOptions: WirelessDeviceLogOptionListSchema.exactOptional(),
})

export type GetLogLevelsByResourceTypesResponse = z.infer<
  typeof GetLogLevelsByResourceTypesResponseSchema
>

export const MulticastGroupNameSchema = z
  .string()
  .max(256)
  .meta({ description: 'The name of the multicast group.' })

export type MulticastGroupName = z.infer<typeof MulticastGroupNameSchema>

export const MulticastGroupStatusSchema = z
  .string()
  .max(256)
  .meta({ description: 'The status of the multicast group.' })

export type MulticastGroupStatus = z.infer<typeof MulticastGroupStatusSchema>

export const NumberOfDevicesRequestedSchema = z
  .int()
  .meta({
    description: 'Number of devices that are requested to be associated with the multicast group.',
  })

export type NumberOfDevicesRequested = z.infer<typeof NumberOfDevicesRequestedSchema>

export const NumberOfDevicesInGroupSchema = z
  .int()
  .meta({ description: 'Number of devices that are associated to the multicast group.' })

export type NumberOfDevicesInGroup = z.infer<typeof NumberOfDevicesInGroupSchema>

export const LoRaWANMulticastGetSchema = z
  .object({
    RfRegion: SupportedRfRegionSchema.exactOptional(),
    DlClass: DlClassSchema.exactOptional(),
    NumberOfDevicesRequested: NumberOfDevicesRequestedSchema.exactOptional(),
    NumberOfDevicesInGroup: NumberOfDevicesInGroupSchema.exactOptional(),
  })
  .meta({
    description:
      'The LoRaWAN information that is to be returned from getting multicast group information.',
  })

export type LoRaWANMulticastGet = z.infer<typeof LoRaWANMulticastGetSchema>

export const GetMulticastGroupResponseSchema = z.object({
  Arn: MulticastGroupArnSchema.exactOptional(),
  Id: MulticastGroupIdSchema.exactOptional(),
  Name: MulticastGroupNameSchema.exactOptional(),
  Description: DescriptionSchema.exactOptional(),
  Status: MulticastGroupStatusSchema.exactOptional(),
  LoRaWAN: LoRaWANMulticastGetSchema.exactOptional(),
  CreatedAt: CreatedAtSchema.exactOptional(),
})

export type GetMulticastGroupResponse = z.infer<typeof GetMulticastGroupResponseSchema>

export const DlDrSchema = z.int().min(0).max(15).meta({ description: 'Downlink data rate.' })

export type DlDr = z.infer<typeof DlDrSchema>

export const DlFreqSchema = z
  .int()
  .min(100000000)
  .max(1000000000)
  .meta({ description: 'Downlink frequency.' })

export type DlFreq = z.infer<typeof DlFreqSchema>

export const SessionStartTimeTimestampSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'Timestamp of when the multicast group session is to start.' })

export type SessionStartTimeTimestamp = z.infer<typeof SessionStartTimeTimestampSchema>

export const SessionTimeoutSchema = z
  .int()
  .min(60)
  .max(172800)
  .meta({ description: 'How long before a multicast group session is to timeout.' })

export type SessionTimeout = z.infer<typeof SessionTimeoutSchema>

export const LoRaWANMulticastSessionSchema = z
  .object({
    DlDr: DlDrSchema.exactOptional(),
    DlFreq: DlFreqSchema.exactOptional(),
    SessionStartTime: SessionStartTimeTimestampSchema.exactOptional(),
    SessionTimeout: SessionTimeoutSchema.exactOptional(),
    PingSlotPeriod: z
      .intersection(
        PingSlotPeriodSchema,
        z.any().meta({ description: 'The PingSlotPeriod value.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The LoRaWAN information used with the multicast session.' })

export type LoRaWANMulticastSession = z.infer<typeof LoRaWANMulticastSessionSchema>

export const GetMulticastGroupSessionResponseSchema = z.object({
  LoRaWAN: LoRaWANMulticastSessionSchema.exactOptional(),
})

export type GetMulticastGroupSessionResponse = z.infer<
  typeof GetMulticastGroupSessionResponseSchema
>

export const TraceContentSchema = z
  .object({
    WirelessDeviceFrameInfo: WirelessDeviceFrameInfoSchema.exactOptional(),
    LogLevel: LogLevelSchema.exactOptional(),
  })
  .meta({ description: 'Trace content for your wireless gateway and wireless device resources.' })

export type TraceContent = z.infer<typeof TraceContentSchema>

export const WirelessDeviceListSchema = z.array(WirelessDeviceIdSchema).min(0).max(250)

export type WirelessDeviceList = z.infer<typeof WirelessDeviceListSchema>

export const WirelessGatewayListSchema = z.array(WirelessGatewayIdSchema)

export type WirelessGatewayList = z.infer<typeof WirelessGatewayListSchema>

export const GetNetworkAnalyzerConfigurationResponseSchema = z.object({
  TraceContent: TraceContentSchema.exactOptional(),
  WirelessDevices: z
    .intersection(
      WirelessDeviceListSchema,
      z
        .any()
        .meta({
          description:
            'List of wireless gateway resources that have been added to the network analyzer configuration.',
        }),
    )
    .exactOptional(),
  WirelessGateways: z
    .intersection(
      WirelessGatewayListSchema,
      z
        .any()
        .meta({
          description:
            'List of wireless gateway resources that have been added to the network analyzer configuration.',
        }),
    )
    .exactOptional(),
  Description: DescriptionSchema.exactOptional(),
  Arn: z
    .intersection(
      NetworkAnalyzerConfigurationArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name of the new resource.' }),
    )
    .exactOptional(),
  Name: NetworkAnalyzerConfigurationNameSchema.exactOptional(),
})

export type GetNetworkAnalyzerConfigurationResponse = z.infer<
  typeof GetNetworkAnalyzerConfigurationResponseSchema
>

export const FingerprintSchema = z
  .string()
  .regex(/[a-fA-F0-9]{64}/)
  .length(64)

export type Fingerprint = z.infer<typeof FingerprintSchema>

export const SidewalkAccountInfoWithFingerprintSchema = z
  .object({
    AmazonId: z
      .intersection(AmazonIdSchema, z.any().meta({ description: 'The Sidewalk Amazon ID.' }))
      .exactOptional(),
    Fingerprint: z
      .intersection(
        FingerprintSchema,
        z
          .any()
          .meta({ description: 'The fingerprint of the Sidewalk application server private key.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        PartnerAccountArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name of the resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a Sidewalk account.' })

export type SidewalkAccountInfoWithFingerprint = z.infer<
  typeof SidewalkAccountInfoWithFingerprintSchema
>

export const AccountLinkedSchema = z.boolean()

export type AccountLinked = z.infer<typeof AccountLinkedSchema>

export const GetPartnerAccountResponseSchema = z.object({
  Sidewalk: z
    .intersection(
      SidewalkAccountInfoWithFingerprintSchema,
      z.any().meta({ description: 'The Sidewalk account credentials.' }),
    )
    .exactOptional(),
  AccountLinked: z
    .intersection(
      AccountLinkedSchema,
      z.any().meta({ description: 'Whether the partner account is linked to the AWS account.' }),
    )
    .exactOptional(),
})

export type GetPartnerAccountResponse = z.infer<typeof GetPartnerAccountResponseSchema>

export const PositionCoordinateValueSchema = z.float32()

export type PositionCoordinateValue = z.infer<typeof PositionCoordinateValueSchema>

export const PositionCoordinateSchema = z.array(PositionCoordinateValueSchema)

export type PositionCoordinate = z.infer<typeof PositionCoordinateSchema>

export const HorizontalAccuracySchema = z.float32().min(0)

export type HorizontalAccuracy = z.infer<typeof HorizontalAccuracySchema>

export const VerticalAccuracySchema = z.float32().min(0)

export type VerticalAccuracy = z.infer<typeof VerticalAccuracySchema>

export const AccuracySchema = z
  .object({
    HorizontalAccuracy: z
      .intersection(
        HorizontalAccuracySchema,
        z
          .any()
          .meta({
            description:
              'The horizontal accuracy of the estimated position, which is the difference between the estimated location and the actual device location.',
          }),
      )
      .exactOptional(),
    VerticalAccuracy: z
      .intersection(
        VerticalAccuracySchema,
        z
          .any()
          .meta({
            description:
              'The vertical accuracy of the estimated position, which is the difference between the estimated altitude and actual device latitude in meters.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The accuracy of the estimated position in meters. An empty value indicates that no position data is available. A value of ‘0.0’ value indicates that position data is available. This data corresponds to the position information that you specified instead of the position computed by solver.',
  })

export type Accuracy = z.infer<typeof AccuracySchema>

export const PositionSolverTypeSchema = z.literal('GNSS')

export type PositionSolverType = z.infer<typeof PositionSolverTypeSchema>

export const PositionSolverProviderSchema = z.literal('Semtech')

export type PositionSolverProvider = z.infer<typeof PositionSolverProviderSchema>

export const PositionSolverVersionSchema = z.string().min(0).max(50)

export type PositionSolverVersion = z.infer<typeof PositionSolverVersionSchema>

export const ISODateTimeStringSchema = z
  .string()
  .regex(
    /^([\+-]?\d{4}(?!\d{2}\b))((-?)((0[1-9]|1[0-2])(\3([12]\d|0[1-9]|3[01]))?|W([0-4]\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\d|[12]\d{2}|3([0-5]\d|6[1-6])))([T\s]((([01]\d|2[0-3])((:?)[0-5]\d)?|24\:?00)([\.,]\d+(?!:))?)?(\17[0-5]\d([\.,]\d+)?)?([zZ]|([\+-])([01]\d|2[0-3]):?([0-5]\d)?)?)?)?$/,
  )

export type ISODateTimeString = z.infer<typeof ISODateTimeStringSchema>

export const GetPositionResponseSchema = z
  .object({
    Position: z
      .intersection(
        PositionCoordinateSchema,
        z.any().meta({ description: 'The position information of the resource.' }),
      )
      .exactOptional(),
    Accuracy: z
      .intersection(
        AccuracySchema,
        z
          .any()
          .meta({
            description:
              'The accuracy of the estimated position in meters. An empty value indicates that no position data is available. A value of ‘0.0’ value indicates that position data is available. This data corresponds to the position information that you specified instead of the position computed by solver.',
          }),
      )
      .exactOptional(),
    SolverType: z
      .intersection(
        PositionSolverTypeSchema,
        z
          .any()
          .meta({
            description: 'The type of solver used to identify the position of the resource.',
          }),
      )
      .exactOptional(),
    SolverProvider: z
      .intersection(
        PositionSolverProviderSchema,
        z.any().meta({ description: 'The vendor of the positioning solver.' }),
      )
      .exactOptional(),
    SolverVersion: z
      .intersection(
        PositionSolverVersionSchema,
        z.any().meta({ description: 'The version of the positioning solver.' }),
      )
      .exactOptional(),
    Timestamp: z
      .intersection(
        ISODateTimeStringSchema,
        z
          .any()
          .meta({ description: "The timestamp at which the device's position was determined." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'This operation is no longer supported.', deprecated: true })

export type GetPositionResponse = z.infer<typeof GetPositionResponseSchema>

export const PositionConfigurationStatusSchema = z.enum(['Enabled', 'Disabled'])

export type PositionConfigurationStatus = z.infer<typeof PositionConfigurationStatusSchema>

export const PositionConfigurationFecSchema = z.enum(['ROSE', 'NONE'])

export type PositionConfigurationFec = z.infer<typeof PositionConfigurationFecSchema>

export const SemtechGnssDetailSchema = z
  .object({
    Provider: z
      .intersection(
        PositionSolverProviderSchema,
        z.any().meta({ description: 'The vendor of the solver object.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        PositionSolverTypeSchema,
        z.any().meta({ description: 'The type of positioning solver used.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        PositionConfigurationStatusSchema,
        z.any().meta({ description: 'The status indicating whether the solver is enabled.' }),
      )
      .exactOptional(),
    Fec: z
      .intersection(
        PositionConfigurationFecSchema,
        z.any().meta({ description: 'Whether forward error correction is enabled.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details of the Semtech GNSS solver object.' })

export type SemtechGnssDetail = z.infer<typeof SemtechGnssDetailSchema>

export const PositionSolverDetailsSchema = z
  .object({
    SemtechGnss: z
      .intersection(
        SemtechGnssDetailSchema,
        z.any().meta({ description: 'The Semtech GNSS solver object details.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The wrapper for position solver details.' })

export type PositionSolverDetails = z.infer<typeof PositionSolverDetailsSchema>

export const GetPositionConfigurationResponseSchema = z
  .object({
    Solvers: z
      .intersection(
        PositionSolverDetailsSchema,
        z.any().meta({ description: 'The wrapper for the solver configuration details object.' }),
      )
      .exactOptional(),
    Destination: z
      .intersection(
        DestinationNameSchema,
        z
          .any()
          .meta({
            description:
              "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'This operation is no longer supported.', deprecated: true })

export type GetPositionConfigurationResponse = z.infer<
  typeof GetPositionConfigurationResponseSchema
>

export const GeoJsonPayloadSchema = z.string()

export type GeoJsonPayload = z.infer<typeof GeoJsonPayloadSchema>

export const GetPositionEstimateResponseSchema = z.object({
  GeoJsonPayload: z
    .intersection(
      GeoJsonPayloadSchema,
      z
        .any()
        .meta({
          description:
            'The position information of the resource, displayed as a JSON payload. The payload uses the GeoJSON format, which a format that\'s used to encode geographic data structures. For more information, see <a href="https://geojson.org/">GeoJSON</a>.',
        }),
    )
    .exactOptional(),
})

export type GetPositionEstimateResponse = z.infer<typeof GetPositionEstimateResponseSchema>

export const MacAddressSchema = z
  .string()
  .regex(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/)
  .min(12)
  .max(17)

export type MacAddress = z.infer<typeof MacAddressSchema>

export const RSSSchema = z.int().min(-128).max(0)

export type RSS = z.infer<typeof RSSSchema>

export const WiFiAccessPointSchema = z
  .object({
    MacAddress: z.intersection(
      MacAddressSchema,
      z.any().meta({ description: 'Wi-Fi MAC Address.' }),
    ),
    Rss: z.intersection(
      RSSSchema,
      z.any().meta({ description: 'Received signal strength (dBm) of the WLAN measurement data.' }),
    ),
  })
  .meta({ description: 'Wi-Fi access point.' })

export type WiFiAccessPoint = z.infer<typeof WiFiAccessPointSchema>

export const MCCSchema = z.int().min(200).max(999)

export type MCC = z.infer<typeof MCCSchema>

export const MNCSchema = z.int().min(0).max(999)

export type MNC = z.infer<typeof MNCSchema>

export const LACSchema = z.int().min(1).max(65535)

export type LAC = z.infer<typeof LACSchema>

export const GeranCidSchema = z.int().min(0).max(65535)

export type GeranCid = z.infer<typeof GeranCidSchema>

export const BSICSchema = z.int().min(0).max(63)

export type BSIC = z.infer<typeof BSICSchema>

export const BCCHSchema = z.int().min(0).max(1023)

export type BCCH = z.infer<typeof BCCHSchema>

export const GsmLocalIdSchema = z
  .object({
    Bsic: z.intersection(
      BSICSchema,
      z.any().meta({ description: 'GSM base station identity code (BSIC).' }),
    ),
    Bcch: z.intersection(
      BCCHSchema,
      z.any().meta({ description: 'GSM broadcast control channel.' }),
    ),
  })
  .meta({
    description:
      'GSM local ID information, which corresponds to the local identification parameters of a GSM cell.',
  })

export type GsmLocalId = z.infer<typeof GsmLocalIdSchema>

export const GsmTimingAdvanceSchema = z.int().min(0).max(63)

export type GsmTimingAdvance = z.infer<typeof GsmTimingAdvanceSchema>

export const RxLevelSchema = z.int().min(-110).max(-25)

export type RxLevel = z.infer<typeof RxLevelSchema>

export const GlobalIdentitySchema = z
  .object({
    Lac: z.intersection(
      LACSchema,
      z.any().meta({ description: 'Location area code of the global identity.' }),
    ),
    GeranCid: z.intersection(
      GeranCidSchema,
      z
        .any()
        .meta({ description: 'GERAN (GSM EDGE Radio Access Network) cell global identifier.' }),
    ),
  })
  .meta({ description: 'Global identity information.' })

export type GlobalIdentity = z.infer<typeof GlobalIdentitySchema>

export const GsmNmrObjSchema = z
  .object({
    Bsic: z.intersection(
      BSICSchema,
      z.any().meta({ description: 'GSM base station identity code (BSIC).' }),
    ),
    Bcch: z.intersection(
      BCCHSchema,
      z.any().meta({ description: 'GSM broadcast control channel.' }),
    ),
    RxLevel: z
      .intersection(
        RxLevelSchema,
        z
          .any()
          .meta({
            description:
              'Rx level, which is the received signal power, measured in dBm (decibel-milliwatts).',
          }),
      )
      .exactOptional(),
    GlobalIdentity: z
      .intersection(
        GlobalIdentitySchema,
        z.any().meta({ description: 'Global identity information of the GSM object.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'GSM object for network measurement reports.' })

export type GsmNmrObj = z.infer<typeof GsmNmrObjSchema>

export const GsmNmrListSchema = z.array(GsmNmrObjSchema).min(1).max(32)

export type GsmNmrList = z.infer<typeof GsmNmrListSchema>

export const GsmObjSchema = z
  .object({
    Mcc: z.intersection(MCCSchema, z.any().meta({ description: 'Mobile Country Code.' })),
    Mnc: z.intersection(MNCSchema, z.any().meta({ description: 'Mobile Network Code.' })),
    Lac: z.intersection(LACSchema, z.any().meta({ description: 'Location area code.' })),
    GeranCid: z.intersection(
      GeranCidSchema,
      z
        .any()
        .meta({ description: 'GERAN (GSM EDGE Radio Access Network) Cell Global Identifier.' }),
    ),
    GsmLocalId: z
      .intersection(
        GsmLocalIdSchema,
        z.any().meta({ description: 'GSM local identification (local ID) information.' }),
      )
      .exactOptional(),
    GsmTimingAdvance: z
      .intersection(
        GsmTimingAdvanceSchema,
        z
          .any()
          .meta({
            description:
              'Timing advance value, which corresponds to the length of time a signal takes to reach the base station from a mobile phone.',
          }),
      )
      .exactOptional(),
    RxLevel: z
      .intersection(
        RxLevelSchema,
        z
          .any()
          .meta({
            description:
              'Rx level, which is the received signal power, measured in dBm (decibel-milliwatts).',
          }),
      )
      .exactOptional(),
    GsmNmr: z
      .intersection(
        GsmNmrListSchema,
        z.any().meta({ description: 'GSM object for network measurement reports.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'GSM object.' })

export type GsmObj = z.infer<typeof GsmObjSchema>

export const GsmListSchema = z.array(GsmObjSchema).min(1).max(16)

export type GsmList = z.infer<typeof GsmListSchema>

export const UtranCidSchema = z.int().min(0).max(268435455)

export type UtranCid = z.infer<typeof UtranCidSchema>

export const UARFCNDLSchema = z.int().min(0).max(16383)

export type UARFCNDL = z.infer<typeof UARFCNDLSchema>

export const PSCSchema = z.int().min(0).max(511)

export type PSC = z.infer<typeof PSCSchema>

export const WcdmaLocalIdSchema = z
  .object({
    Uarfcndl: z.intersection(
      UARFCNDLSchema,
      z.any().meta({ description: 'WCDMA UTRA Absolute RF Channel Number downlink.' }),
    ),
    Psc: z.intersection(PSCSchema, z.any().meta({ description: 'Primary Scrambling Code.' })),
  })
  .meta({ description: 'WCDMA local identification (local ID) information.' })

export type WcdmaLocalId = z.infer<typeof WcdmaLocalIdSchema>

export const RSCPSchema = z.int().min(-120).max(-25)

export type RSCP = z.infer<typeof RSCPSchema>

export const PathLossSchema = z.int().min(46).max(158)

export type PathLoss = z.infer<typeof PathLossSchema>

export const WcdmaNmrObjSchema = z
  .object({
    Uarfcndl: z.intersection(
      UARFCNDLSchema,
      z.any().meta({ description: 'WCDMA UTRA Absolute RF Channel Number downlink.' }),
    ),
    Psc: z.intersection(PSCSchema, z.any().meta({ description: 'Primary Scrambling Code.' })),
    UtranCid: z.intersection(
      UtranCidSchema,
      z
        .any()
        .meta({
          description: 'UTRAN (UMTS Terrestrial Radio Access Network) Cell Global Identifier.',
        }),
    ),
    Rscp: z
      .intersection(
        RSCPSchema,
        z.any().meta({ description: 'Received Signal Code Power (signal power) (dBm)' }),
      )
      .exactOptional(),
    PathLoss: z
      .intersection(
        PathLossSchema,
        z
          .any()
          .meta({
            description:
              'Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as it propagates through space.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Network Measurement Reports.' })

export type WcdmaNmrObj = z.infer<typeof WcdmaNmrObjSchema>

export const WcdmaNmrListSchema = z.array(WcdmaNmrObjSchema).min(1).max(32)

export type WcdmaNmrList = z.infer<typeof WcdmaNmrListSchema>

export const WcdmaObjSchema = z
  .object({
    Mcc: z.intersection(MCCSchema, z.any().meta({ description: 'Mobile Country Code.' })),
    Mnc: z.intersection(MNCSchema, z.any().meta({ description: 'Mobile Network Code.' })),
    Lac: z
      .intersection(LACSchema, z.any().meta({ description: 'Location Area Code.' }))
      .exactOptional(),
    UtranCid: z.intersection(
      UtranCidSchema,
      z
        .any()
        .meta({
          description: 'UTRAN (UMTS Terrestrial Radio Access Network) Cell Global Identifier.',
        }),
    ),
    WcdmaLocalId: z
      .intersection(
        WcdmaLocalIdSchema,
        z.any().meta({ description: 'WCDMA local ID information.' }),
      )
      .exactOptional(),
    Rscp: z
      .intersection(
        RSCPSchema,
        z.any().meta({ description: 'Received Signal Code Power (signal power) (dBm).' }),
      )
      .exactOptional(),
    PathLoss: z
      .intersection(
        PathLossSchema,
        z
          .any()
          .meta({
            description:
              'Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as it propagates through space.',
          }),
      )
      .exactOptional(),
    WcdmaNmr: z
      .intersection(
        WcdmaNmrListSchema,
        z.any().meta({ description: 'WCDMA object for network measurement reports.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'WCDMA.' })

export type WcdmaObj = z.infer<typeof WcdmaObjSchema>

export const WcdmaListSchema = z.array(WcdmaObjSchema).min(1).max(16)

export type WcdmaList = z.infer<typeof WcdmaListSchema>

export const UARFCNSchema = z.int().min(0).max(16383)

export type UARFCN = z.infer<typeof UARFCNSchema>

export const CellParamsSchema = z.int().min(0).max(127)

export type CellParams = z.infer<typeof CellParamsSchema>

export const TdscdmaLocalIdSchema = z
  .object({
    Uarfcn: z.intersection(
      UARFCNSchema,
      z
        .any()
        .meta({
          description:
            'TD-SCDMA UTRA (Universal Terrestrial Radio Access Network) absolute RF channel number (UARFCN).',
        }),
    ),
    CellParams: z.intersection(
      CellParamsSchema,
      z.any().meta({ description: 'Cell parameters for TD-SCDMA.' }),
    ),
  })
  .meta({ description: 'TD-SCDMA local identification (local Id) information.' })

export type TdscdmaLocalId = z.infer<typeof TdscdmaLocalIdSchema>

export const TdscdmaTimingAdvanceSchema = z.int().min(0).max(1530)

export type TdscdmaTimingAdvance = z.infer<typeof TdscdmaTimingAdvanceSchema>

export const TdscdmaNmrObjSchema = z
  .object({
    Uarfcn: z.intersection(
      UARFCNSchema,
      z
        .any()
        .meta({
          description:
            'TD-SCDMA UTRA (Universal Terrestrial Radio Access Network) absolute RF channel number.',
        }),
    ),
    CellParams: z.intersection(
      CellParamsSchema,
      z
        .any()
        .meta({ description: 'Cell parameters for TD-SCDMA network measurement reports object.' }),
    ),
    UtranCid: z
      .intersection(
        UtranCidSchema,
        z
          .any()
          .meta({
            description: 'UTRAN (UMTS Terrestrial Radio Access Network) cell global identifier.',
          }),
      )
      .exactOptional(),
    Rscp: z
      .intersection(
        RSCPSchema,
        z
          .any()
          .meta({
            description: 'Code power of the received signal, measured in decibel-milliwatts (dBm).',
          }),
      )
      .exactOptional(),
    PathLoss: z
      .intersection(
        PathLossSchema,
        z
          .any()
          .meta({
            description:
              'Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as it propagates through space.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'TD-SCDMA object for network measurement reports.' })

export type TdscdmaNmrObj = z.infer<typeof TdscdmaNmrObjSchema>

export const TdscdmaNmrListSchema = z.array(TdscdmaNmrObjSchema).min(1).max(32)

export type TdscdmaNmrList = z.infer<typeof TdscdmaNmrListSchema>

export const TdscdmaObjSchema = z
  .object({
    Mcc: z.intersection(MCCSchema, z.any().meta({ description: 'Mobile Country Code.' })),
    Mnc: z.intersection(MNCSchema, z.any().meta({ description: 'Mobile Network Code.' })),
    Lac: z
      .intersection(LACSchema, z.any().meta({ description: 'Location Area Code.' }))
      .exactOptional(),
    UtranCid: z.intersection(
      UtranCidSchema,
      z
        .any()
        .meta({
          description: 'UTRAN (UMTS Terrestrial Radio Access Network) Cell Global Identifier.',
        }),
    ),
    TdscdmaLocalId: z
      .intersection(
        TdscdmaLocalIdSchema,
        z.any().meta({ description: 'TD-SCDMA local identification (local ID) information.' }),
      )
      .exactOptional(),
    TdscdmaTimingAdvance: z
      .intersection(
        TdscdmaTimingAdvanceSchema,
        z.any().meta({ description: 'TD-SCDMA Timing advance.' }),
      )
      .exactOptional(),
    Rscp: z
      .intersection(
        RSCPSchema,
        z
          .any()
          .meta({
            description:
              'Signal power of the received signal (Received Signal Code Power), measured in decibel-milliwatts (dBm).',
          }),
      )
      .exactOptional(),
    PathLoss: z
      .intersection(
        PathLossSchema,
        z
          .any()
          .meta({
            description:
              'Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as it propagates through space.',
          }),
      )
      .exactOptional(),
    TdscdmaNmr: z
      .intersection(
        TdscdmaNmrListSchema,
        z.any().meta({ description: 'TD-SCDMA object for network measurement reports.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'TD-SCDMA object.' })

export type TdscdmaObj = z.infer<typeof TdscdmaObjSchema>

export const TdscdmaListSchema = z.array(TdscdmaObjSchema).min(1).max(16)

export type TdscdmaList = z.infer<typeof TdscdmaListSchema>

export const EutranCidSchema = z.int().min(0).max(268435455)

export type EutranCid = z.infer<typeof EutranCidSchema>

export const TACSchema = z.int().min(0).max(65535)

export type TAC = z.infer<typeof TACSchema>

export const PCISchema = z.int().min(0).max(503)

export type PCI = z.infer<typeof PCISchema>

export const EARFCNSchema = z.int().min(0).max(262143)

export type EARFCN = z.infer<typeof EARFCNSchema>

export const LteLocalIdSchema = z
  .object({
    Pci: z.intersection(PCISchema, z.any().meta({ description: 'Physical cell ID.' })),
    Earfcn: z.intersection(
      EARFCNSchema,
      z
        .any()
        .meta({
          description:
            'Evolved universal terrestrial radio access (E-UTRA) absolute radio frequency channel number (FCN).',
        }),
    ),
  })
  .meta({ description: 'LTE local identification (local ID) information.' })

export type LteLocalId = z.infer<typeof LteLocalIdSchema>

export const LteTimingAdvanceSchema = z.int().min(0).max(1282)

export type LteTimingAdvance = z.infer<typeof LteTimingAdvanceSchema>

export const RSRPSchema = z.int().min(-140).max(-44)

export type RSRP = z.infer<typeof RSRPSchema>

export const RSRQSchema = z.float32().min(-19.5).max(-3)

export type RSRQ = z.infer<typeof RSRQSchema>

export const NRCapableSchema = z.boolean()

export type NRCapable = z.infer<typeof NRCapableSchema>

export const LteNmrObjSchema = z
  .object({
    Pci: z.intersection(PCISchema, z.any().meta({ description: 'Physical cell ID.' })),
    Earfcn: z.intersection(
      EARFCNSchema,
      z
        .any()
        .meta({
          description:
            'E-UTRA (Evolved universal terrestrial Radio Access) absolute radio frequency channel Number (EARFCN).',
        }),
    ),
    EutranCid: z.intersection(
      EutranCidSchema,
      z
        .any()
        .meta({
          description:
            'E-UTRAN (Evolved Universal Terrestrial Radio Access Network) cell global identifier (EUTRANCID).',
        }),
    ),
    Rsrp: z
      .intersection(
        RSRPSchema,
        z
          .any()
          .meta({
            description:
              'Signal power of the reference signal received, measured in dBm (decibel-milliwatts).',
          }),
      )
      .exactOptional(),
    Rsrq: z
      .intersection(
        RSRQSchema,
        z
          .any()
          .meta({
            description:
              'Signal quality of the reference Signal received, measured in decibels (dB).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'LTE object for network measurement reports.' })

export type LteNmrObj = z.infer<typeof LteNmrObjSchema>

export const LteNmrListSchema = z.array(LteNmrObjSchema).min(1).max(32)

export type LteNmrList = z.infer<typeof LteNmrListSchema>

export const LteObjSchema = z
  .object({
    Mcc: z.intersection(MCCSchema, z.any().meta({ description: 'Mobile Country Code.' })),
    Mnc: z.intersection(MNCSchema, z.any().meta({ description: 'Mobile Network Code.' })),
    EutranCid: z.intersection(
      EutranCidSchema,
      z
        .any()
        .meta({
          description:
            'E-UTRAN (Evolved Universal Terrestrial Radio Access Network) Cell Global Identifier.',
        }),
    ),
    Tac: z
      .intersection(TACSchema, z.any().meta({ description: 'LTE tracking area code.' }))
      .exactOptional(),
    LteLocalId: z
      .intersection(
        LteLocalIdSchema,
        z.any().meta({ description: 'LTE local identification (local ID) information.' }),
      )
      .exactOptional(),
    LteTimingAdvance: z
      .intersection(LteTimingAdvanceSchema, z.any().meta({ description: 'LTE timing advance.' }))
      .exactOptional(),
    Rsrp: z
      .intersection(
        RSRPSchema,
        z
          .any()
          .meta({
            description:
              'Signal power of the reference signal received, measured in dBm (decibel-milliwatts).',
          }),
      )
      .exactOptional(),
    Rsrq: z
      .intersection(
        RSRQSchema,
        z
          .any()
          .meta({
            description:
              'Signal quality of the reference Signal received, measured in decibels (dB).',
          }),
      )
      .exactOptional(),
    NrCapable: z
      .intersection(
        NRCapableSchema,
        z
          .any()
          .meta({
            description:
              'Parameter that determines whether the LTE object is capable of supporting NR (new radio).',
          }),
      )
      .exactOptional(),
    LteNmr: z
      .intersection(
        LteNmrListSchema,
        z.any().meta({ description: 'LTE object for network measurement reports.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'LTE object.' })

export type LteObj = z.infer<typeof LteObjSchema>

export const LteListSchema = z.array(LteObjSchema).min(1).max(16)

export type LteList = z.infer<typeof LteListSchema>

export const SystemIdSchema = z.int().min(1).max(32767)

export type SystemId = z.infer<typeof SystemIdSchema>

export const NetworkIdSchema = z.int().min(0).max(65535)

export type NetworkId = z.infer<typeof NetworkIdSchema>

export const BaseStationIdSchema = z.int().min(0).max(65535)

export type BaseStationId = z.infer<typeof BaseStationIdSchema>

export const RegistrationZoneSchema = z.int().min(0).max(4095)

export type RegistrationZone = z.infer<typeof RegistrationZoneSchema>

export const PnOffsetSchema = z.int().min(0).max(511)

export type PnOffset = z.infer<typeof PnOffsetSchema>

export const CdmaChannelSchema = z.int().min(0).max(4095)

export type CdmaChannel = z.infer<typeof CdmaChannelSchema>

export const CdmaLocalIdSchema = z
  .object({
    PnOffset: z.intersection(
      PnOffsetSchema,
      z
        .any()
        .meta({
          description:
            'Pseudo-noise offset, which is a characteristic of the signal from a cell on a radio tower.',
        }),
    ),
    CdmaChannel: z.intersection(
      CdmaChannelSchema,
      z.any().meta({ description: 'CDMA channel information.' }),
    ),
  })
  .meta({
    description:
      'CDMA local ID information, which corresponds to the local identification parameters of a CDMA cell.',
  })

export type CdmaLocalId = z.infer<typeof CdmaLocalIdSchema>

export const PilotPowerSchema = z.int().min(-142).max(-49)

export type PilotPower = z.infer<typeof PilotPowerSchema>

export const BaseLatSchema = z.float32().min(-90).max(90)

export type BaseLat = z.infer<typeof BaseLatSchema>

export const BaseLngSchema = z.float32().min(-180).max(180)

export type BaseLng = z.infer<typeof BaseLngSchema>

export const CdmaNmrObjSchema = z
  .object({
    PnOffset: z.intersection(
      PnOffsetSchema,
      z
        .any()
        .meta({
          description:
            'Pseudo-noise offset, which is a characteristic of the signal from a cell on a radio tower.',
        }),
    ),
    CdmaChannel: z.intersection(
      CdmaChannelSchema,
      z.any().meta({ description: 'CDMA channel information.' }),
    ),
    PilotPower: z
      .intersection(
        PilotPowerSchema,
        z
          .any()
          .meta({
            description:
              'Transmit power level of the pilot signal, measured in dBm (decibel-milliwatts).',
          }),
      )
      .exactOptional(),
    BaseStationId: z
      .intersection(
        BaseStationIdSchema,
        z.any().meta({ description: 'CDMA base station ID (BSID).' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CDMA object for network measurement reports.' })

export type CdmaNmrObj = z.infer<typeof CdmaNmrObjSchema>

export const CdmaNmrListSchema = z.array(CdmaNmrObjSchema).min(1).max(32)

export type CdmaNmrList = z.infer<typeof CdmaNmrListSchema>

export const CdmaObjSchema = z
  .object({
    SystemId: z.intersection(
      SystemIdSchema,
      z.any().meta({ description: 'CDMA system ID (SID).' }),
    ),
    NetworkId: z.intersection(
      NetworkIdSchema,
      z.any().meta({ description: 'CDMA network ID (NID).' }),
    ),
    BaseStationId: z.intersection(
      BaseStationIdSchema,
      z.any().meta({ description: 'CDMA base station ID (BSID).' }),
    ),
    RegistrationZone: z
      .intersection(
        RegistrationZoneSchema,
        z.any().meta({ description: 'CDMA registration zone (RZ).' }),
      )
      .exactOptional(),
    CdmaLocalId: z
      .intersection(
        CdmaLocalIdSchema,
        z.any().meta({ description: 'CDMA local identification (local ID) parameters.' }),
      )
      .exactOptional(),
    PilotPower: z
      .intersection(
        PilotPowerSchema,
        z
          .any()
          .meta({
            description:
              'Transmit power level of the pilot signal, measured in dBm (decibel-milliwatts).',
          }),
      )
      .exactOptional(),
    BaseLat: z
      .intersection(
        BaseLatSchema,
        z.any().meta({ description: 'CDMA base station latitude in degrees.' }),
      )
      .exactOptional(),
    BaseLng: z
      .intersection(
        BaseLngSchema,
        z.any().meta({ description: 'CDMA base station longitude in degrees.' }),
      )
      .exactOptional(),
    CdmaNmr: z
      .intersection(
        CdmaNmrListSchema,
        z.any().meta({ description: 'CDMA network measurement reports.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CDMA (Code-division multiple access) object.' })

export type CdmaObj = z.infer<typeof CdmaObjSchema>

export const CdmaListSchema = z.array(CdmaObjSchema).min(1).max(16)

export type CdmaList = z.infer<typeof CdmaListSchema>

export const IPAddressSchema = z.string()

export type IPAddress = z.infer<typeof IPAddressSchema>

export const GnssNavSchema = z.string().max(2048)

export type GnssNav = z.infer<typeof GnssNavSchema>

export const GPSTSchema = z.float32()

export type GPST = z.infer<typeof GPSTSchema>

export const CaptureTimeAccuracySchema = z.float32()

export type CaptureTimeAccuracy = z.infer<typeof CaptureTimeAccuracySchema>

export const CoordinateSchema = z.float32()

export type Coordinate = z.infer<typeof CoordinateSchema>

export const AssistPositionSchema = z.array(CoordinateSchema).length(2)

export type AssistPosition = z.infer<typeof AssistPositionSchema>

export const Use2DSolverSchema = z.boolean()

export type Use2DSolver = z.infer<typeof Use2DSolverSchema>

export const SidewalkEventNotificationConfigurationsSchema = z
  .object({
    AmazonIdEventTopic: z
      .intersection(
        EventNotificationTopicStatusSchema,
        z
          .any()
          .meta({
            description: 'Denotes whether the Amazon ID event topic is enabled or disabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' <code>SidewalkEventNotificationConfigurations</code> object, which is the event configuration object for Sidewalk-related event topics.',
  })

export type SidewalkEventNotificationConfigurations = z.infer<
  typeof SidewalkEventNotificationConfigurationsSchema
>

export const DeviceRegistrationStateEventConfigurationSchema = z
  .object({
    Sidewalk: z
      .intersection(
        SidewalkEventNotificationConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              'Device registration state event configuration object for enabling or disabling Sidewalk related event topics.',
          }),
      )
      .exactOptional(),
    WirelessDeviceIdEventTopic: z
      .intersection(
        EventNotificationTopicStatusSchema,
        z
          .any()
          .meta({
            description:
              'Denotes whether the wireless device ID device registration state event topic is enabled or disabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Device registration state event configuration object for enabling and disabling relevant topics.',
  })

export type DeviceRegistrationStateEventConfiguration = z.infer<
  typeof DeviceRegistrationStateEventConfigurationSchema
>

export const ProximityEventConfigurationSchema = z
  .object({
    Sidewalk: z
      .intersection(
        SidewalkEventNotificationConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              'Proximity event configuration object for enabling or disabling Sidewalk related event topics.',
          }),
      )
      .exactOptional(),
    WirelessDeviceIdEventTopic: z
      .intersection(
        EventNotificationTopicStatusSchema,
        z
          .any()
          .meta({
            description:
              'Denotes whether the wireless device ID proximity event topic is enabled or disabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Proximity event configuration object for enabling and disabling relevant topics.',
  })

export type ProximityEventConfiguration = z.infer<typeof ProximityEventConfigurationSchema>

export const LoRaWANJoinEventNotificationConfigurationsSchema = z
  .object({
    DevEuiEventTopic: z
      .intersection(
        EventNotificationTopicStatusSchema,
        z
          .any()
          .meta({
            description: 'Denotes whether the Dev EUI join event topic is enabled or disabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Object for LoRaWAN join resource type event configuration.' })

export type LoRaWANJoinEventNotificationConfigurations = z.infer<
  typeof LoRaWANJoinEventNotificationConfigurationsSchema
>

export const JoinEventConfigurationSchema = z
  .object({
    LoRaWAN: z
      .intersection(
        LoRaWANJoinEventNotificationConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              'Join event configuration object for enabling or disabling LoRaWAN related event topics.',
          }),
      )
      .exactOptional(),
    WirelessDeviceIdEventTopic: z
      .intersection(
        EventNotificationTopicStatusSchema,
        z
          .any()
          .meta({
            description:
              'Denotes whether the wireless device ID join event topic is enabled or disabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Join event configuration object for enabling or disabling topic.' })

export type JoinEventConfiguration = z.infer<typeof JoinEventConfigurationSchema>

export const LoRaWANConnectionStatusEventNotificationConfigurationsSchema = z
  .object({
    GatewayEuiEventTopic: z
      .intersection(
        EventNotificationTopicStatusSchema,
        z
          .any()
          .meta({
            description:
              'Denotes whether the gateway EUI connection status event topic is enabled or disabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Object for LoRaWAN connection status resource type event configuration.' })

export type LoRaWANConnectionStatusEventNotificationConfigurations = z.infer<
  typeof LoRaWANConnectionStatusEventNotificationConfigurationsSchema
>

export const ConnectionStatusEventConfigurationSchema = z
  .object({
    LoRaWAN: z
      .intersection(
        LoRaWANConnectionStatusEventNotificationConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              'Connection status event configuration object for enabling or disabling LoRaWAN related event topics.',
          }),
      )
      .exactOptional(),
    WirelessGatewayIdEventTopic: z
      .intersection(
        EventNotificationTopicStatusSchema,
        z
          .any()
          .meta({
            description:
              'Denotes whether the wireless gateway ID connection status event topic is enabled or disabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Connection status event configuration object for enabling or disabling topic.',
  })

export type ConnectionStatusEventConfiguration = z.infer<
  typeof ConnectionStatusEventConfigurationSchema
>

export const MessageDeliveryStatusEventConfigurationSchema = z
  .object({
    Sidewalk: SidewalkEventNotificationConfigurationsSchema.exactOptional(),
    WirelessDeviceIdEventTopic: z
      .intersection(
        EventNotificationTopicStatusSchema,
        z
          .any()
          .meta({
            description:
              'Denotes whether the wireless device ID message delivery status event topic is enabled or disabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Message delivery status event configuration object for enabling and disabling relevant topics.',
  })

export type MessageDeliveryStatusEventConfiguration = z.infer<
  typeof MessageDeliveryStatusEventConfigurationSchema
>

export const GetResourceEventConfigurationResponseSchema = z.object({
  DeviceRegistrationState: z
    .intersection(
      DeviceRegistrationStateEventConfigurationSchema,
      z.any().meta({ description: 'Event configuration for the device registration state event.' }),
    )
    .exactOptional(),
  Proximity: z
    .intersection(
      ProximityEventConfigurationSchema,
      z.any().meta({ description: 'Event configuration for the proximity event.' }),
    )
    .exactOptional(),
  Join: z
    .intersection(
      JoinEventConfigurationSchema,
      z.any().meta({ description: 'Event configuration for the join event.' }),
    )
    .exactOptional(),
  ConnectionStatus: z
    .intersection(
      ConnectionStatusEventConfigurationSchema,
      z.any().meta({ description: 'Event configuration for the connection status event.' }),
    )
    .exactOptional(),
  MessageDeliveryStatus: z
    .intersection(
      MessageDeliveryStatusEventConfigurationSchema,
      z.any().meta({ description: 'Event configuration for the message delivery status event.' }),
    )
    .exactOptional(),
})

export type GetResourceEventConfigurationResponse = z.infer<
  typeof GetResourceEventConfigurationResponseSchema
>

export const GetResourceLogLevelResponseSchema = z.object({
  LogLevel: LogLevelSchema.exactOptional(),
})

export type GetResourceLogLevelResponse = z.infer<typeof GetResourceLogLevelResponseSchema>

export const GetResourcePositionResponseSchema = z.object({
  GeoJsonPayload: z
    .intersection(
      GeoJsonPayloadSchema,
      z
        .any()
        .meta({
          description:
            'The position information of the resource, displayed as a JSON payload. The payload uses the GeoJSON format, which a format that\'s used to encode geographic data structures. For more information, see <a href="https://geojson.org/">GeoJSON</a>.',
        }),
    )
    .exactOptional(),
})

export type GetResourcePositionResponse = z.infer<typeof GetResourcePositionResponseSchema>

export const WirelessGatewayServiceTypeSchema = z.enum(['CUPS', 'LNS'])

export type WirelessGatewayServiceType = z.infer<typeof WirelessGatewayServiceTypeSchema>

export const EndPointSchema = z.string().min(1).max(256)

export type EndPoint = z.infer<typeof EndPointSchema>

export const CertificatePEMSchema = z
  .string()
  .regex(/[^-A-Za-z0-9\+\/=]\|=[^=]\|=\{3,\}$\{1,4096\}/)
  .min(1)
  .max(4096)

export type CertificatePEM = z.infer<typeof CertificatePEMSchema>

export const GetServiceEndpointResponseSchema = z.object({
  ServiceType: z
    .intersection(
      WirelessGatewayServiceTypeSchema,
      z.any().meta({ description: "The endpoint's service type." }),
    )
    .exactOptional(),
  ServiceEndpoint: z
    .intersection(EndPointSchema, z.any().meta({ description: 'The service endpoint value.' }))
    .exactOptional(),
  ServerTrust: z
    .intersection(
      CertificatePEMSchema,
      z.any().meta({ description: 'The Root CA of the server trust certificate.' }),
    )
    .exactOptional(),
})

export type GetServiceEndpointResponse = z.infer<typeof GetServiceEndpointResponseSchema>

export const ServiceProfileNameSchema = z.string().max(256)

export type ServiceProfileName = z.infer<typeof ServiceProfileNameSchema>

export const UlRateSchema = z.int().min(0).max(2147483647)

export type UlRate = z.infer<typeof UlRateSchema>

export const UlBucketSizeSchema = z.int().min(0).max(2147483647)

export type UlBucketSize = z.infer<typeof UlBucketSizeSchema>

export const UlRatePolicySchema = z.string().max(256)

export type UlRatePolicy = z.infer<typeof UlRatePolicySchema>

export const DlRateSchema = z.int().min(0).max(2147483647)

export type DlRate = z.infer<typeof DlRateSchema>

export const DlBucketSizeSchema = z.int().min(0).max(2147483647)

export type DlBucketSize = z.infer<typeof DlBucketSizeSchema>

export const DlRatePolicySchema = z.string().max(256)

export type DlRatePolicy = z.infer<typeof DlRatePolicySchema>

export const DevStatusReqFreqSchema = z.int().min(0).max(2147483647)

export type DevStatusReqFreq = z.infer<typeof DevStatusReqFreqSchema>

export const ReportDevStatusBatterySchema = z.boolean()

export type ReportDevStatusBattery = z.infer<typeof ReportDevStatusBatterySchema>

export const ReportDevStatusMarginSchema = z.boolean()

export type ReportDevStatusMargin = z.infer<typeof ReportDevStatusMarginSchema>

export const DrMinSchema = z.int().min(0).max(15)

export type DrMin = z.infer<typeof DrMinSchema>

export const DrMaxSchema = z.int().min(0).max(15)

export type DrMax = z.infer<typeof DrMaxSchema>

export const ChannelMaskSchema = z.string().max(2048)

export type ChannelMask = z.infer<typeof ChannelMaskSchema>

export const HrAllowedSchema = z.boolean()

export type HrAllowed = z.infer<typeof HrAllowedSchema>

export const NwkGeoLocSchema = z.boolean()

export type NwkGeoLoc = z.infer<typeof NwkGeoLocSchema>

export const TargetPerSchema = z.int().min(0).max(100)

export type TargetPer = z.infer<typeof TargetPerSchema>

export const MinGwDiversitySchema = z.int().min(1).max(100)

export type MinGwDiversity = z.infer<typeof MinGwDiversitySchema>

export const LoRaWANGetServiceProfileInfoSchema = z
  .object({
    UlRate: z
      .intersection(UlRateSchema, z.any().meta({ description: 'The ULRate value.' }))
      .exactOptional(),
    UlBucketSize: z
      .intersection(UlBucketSizeSchema, z.any().meta({ description: 'The ULBucketSize value.' }))
      .exactOptional(),
    UlRatePolicy: z
      .intersection(UlRatePolicySchema, z.any().meta({ description: 'The ULRatePolicy value.' }))
      .exactOptional(),
    DlRate: z
      .intersection(DlRateSchema, z.any().meta({ description: 'The DLRate value.' }))
      .exactOptional(),
    DlBucketSize: z
      .intersection(DlBucketSizeSchema, z.any().meta({ description: 'The DLBucketSize value.' }))
      .exactOptional(),
    DlRatePolicy: z
      .intersection(DlRatePolicySchema, z.any().meta({ description: 'The DLRatePolicy value.' }))
      .exactOptional(),
    AddGwMetadata: z
      .intersection(AddGwMetadataSchema, z.any().meta({ description: 'The AddGWMetaData value.' }))
      .exactOptional(),
    DevStatusReqFreq: z
      .intersection(
        DevStatusReqFreqSchema,
        z.any().meta({ description: 'The DevStatusReqFreq value.' }),
      )
      .exactOptional(),
    ReportDevStatusBattery: z
      .intersection(
        ReportDevStatusBatterySchema,
        z.any().meta({ description: 'The ReportDevStatusBattery value.' }),
      )
      .exactOptional(),
    ReportDevStatusMargin: z
      .intersection(
        ReportDevStatusMarginSchema,
        z.any().meta({ description: 'The ReportDevStatusMargin value.' }),
      )
      .exactOptional(),
    DrMin: z
      .intersection(DrMinSchema, z.any().meta({ description: 'The DRMin value.' }))
      .exactOptional(),
    DrMax: z
      .intersection(DrMaxSchema, z.any().meta({ description: 'The DRMax value.' }))
      .exactOptional(),
    ChannelMask: z
      .intersection(ChannelMaskSchema, z.any().meta({ description: 'The ChannelMask value.' }))
      .exactOptional(),
    PrAllowed: z
      .intersection(
        PrAllowedSchema,
        z
          .any()
          .meta({
            description: 'The PRAllowed value that describes whether passive roaming is allowed.',
          }),
      )
      .exactOptional(),
    HrAllowed: z
      .intersection(
        HrAllowedSchema,
        z
          .any()
          .meta({
            description: 'The HRAllowed value that describes whether handover roaming is allowed.',
          }),
      )
      .exactOptional(),
    RaAllowed: z
      .intersection(
        RaAllowedSchema,
        z
          .any()
          .meta({
            description:
              'The RAAllowed value that describes whether roaming activation is allowed.',
          }),
      )
      .exactOptional(),
    NwkGeoLoc: z
      .intersection(NwkGeoLocSchema, z.any().meta({ description: 'The NwkGeoLoc value.' }))
      .exactOptional(),
    TargetPer: z
      .intersection(TargetPerSchema, z.any().meta({ description: 'The TargetPER value.' }))
      .exactOptional(),
    MinGwDiversity: z
      .intersection(
        MinGwDiversitySchema,
        z.any().meta({ description: 'The MinGwDiversity value.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'LoRaWANGetServiceProfileInfo object.' })

export type LoRaWANGetServiceProfileInfo = z.infer<typeof LoRaWANGetServiceProfileInfoSchema>

export const GetServiceProfileResponseSchema = z.object({
  Arn: z
    .intersection(
      ServiceProfileArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name of the resource.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      ServiceProfileNameSchema,
      z.any().meta({ description: 'The name of the resource.' }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      ServiceProfileIdSchema,
      z.any().meta({ description: 'The ID of the service profile.' }),
    )
    .exactOptional(),
  LoRaWAN: z
    .intersection(
      LoRaWANGetServiceProfileInfoSchema,
      z.any().meta({ description: 'Information about the service profile.' }),
    )
    .exactOptional(),
})

export type GetServiceProfileResponse = z.infer<typeof GetServiceProfileResponseSchema>

export const WirelessDeviceNameSchema = z.string().max(256)

export type WirelessDeviceName = z.infer<typeof WirelessDeviceNameSchema>

export const ThingNameSchema = z.string()

export type ThingName = z.infer<typeof ThingNameSchema>

export const ThingArnSchema = z.string()

export type ThingArn = z.infer<typeof ThingArnSchema>

export const LoRaWANDeviceSchema = z
  .object({
    DevEui: z
      .intersection(DevEuiSchema, z.any().meta({ description: 'The DevEUI value.' }))
      .exactOptional(),
    DeviceProfileId: z
      .intersection(
        DeviceProfileIdSchema,
        z.any().meta({ description: 'The ID of the device profile for the new wireless device.' }),
      )
      .exactOptional(),
    ServiceProfileId: z
      .intersection(
        ServiceProfileIdSchema,
        z.any().meta({ description: 'The ID of the service profile.' }),
      )
      .exactOptional(),
    OtaaV1_1: z
      .intersection(
        OtaaV11Schema,
        z.any().meta({ description: 'OTAA device object for v1.1 for create APIs' }),
      )
      .exactOptional(),
    OtaaV1_0_x: z
      .intersection(
        OtaaV10XSchema,
        z.any().meta({ description: 'OTAA device object for create APIs for v1.0.x' }),
      )
      .exactOptional(),
    AbpV1_1: z
      .intersection(
        AbpV11Schema,
        z.any().meta({ description: 'ABP device object for create APIs for v1.1' }),
      )
      .exactOptional(),
    AbpV1_0_x: z
      .intersection(AbpV10XSchema, z.any().meta({ description: 'LoRaWAN object for create APIs' }))
      .exactOptional(),
    FPorts: FPortsSchema.exactOptional(),
  })
  .meta({ description: 'LoRaWAN object for create functions.' })

export type LoRaWANDevice = z.infer<typeof LoRaWANDeviceSchema>

export const SidewalkIdSchema = z
  .string()
  .max(256)
  .meta({ description: 'The sidewalk device identification.' })

export type SidewalkId = z.infer<typeof SidewalkIdSchema>

export const SidewalkManufacturingSnSchema = z.string().max(64)

export type SidewalkManufacturingSn = z.infer<typeof SidewalkManufacturingSnSchema>

export const SigningAlgSchema = z
  .enum(['Ed25519', 'P256r1'])
  .meta({ description: 'The certificate chain algorithm provided by sidewalk.' })

export type SigningAlg = z.infer<typeof SigningAlgSchema>

export const CertificateValueSchema = z
  .string()
  .min(0)
  .max(2048)
  .meta({ description: 'Certificate value.' })

export type CertificateValue = z.infer<typeof CertificateValueSchema>

export const CertificateListSchema = z
  .object({
    SigningAlg: z.intersection(
      SigningAlgSchema,
      z.any().meta({ description: 'The certificate chain algorithm provided by sidewalk.' }),
    ),
    Value: z.intersection(
      CertificateValueSchema,
      z.any().meta({ description: 'The value of the chosen sidewalk certificate.' }),
    ),
  })
  .meta({ description: 'List of sidewalk certificates.' })

export type CertificateList = z.infer<typeof CertificateListSchema>

export const DeviceCertificateListSchema = z
  .array(CertificateListSchema)
  .meta({ description: 'List of device certificate chain.' })

export type DeviceCertificateList = z.infer<typeof DeviceCertificateListSchema>

export const PrivateKeysListSchema = z.array(CertificateListSchema)

export type PrivateKeysList = z.infer<typeof PrivateKeysListSchema>

export const WirelessDeviceSidewalkStatusSchema = z.enum([
  'PROVISIONED',
  'REGISTERED',
  'ACTIVATED',
  'UNKNOWN',
])

export type WirelessDeviceSidewalkStatus = z.infer<typeof WirelessDeviceSidewalkStatusSchema>

export const SidewalkDeviceSchema = z
  .object({
    AmazonId: AmazonIdSchema.exactOptional(),
    SidewalkId: z
      .intersection(
        SidewalkIdSchema,
        z.any().meta({ description: 'The sidewalk device identification.' }),
      )
      .exactOptional(),
    SidewalkManufacturingSn: z
      .intersection(
        SidewalkManufacturingSnSchema,
        z.any().meta({ description: 'The Sidewalk manufacturing series number.' }),
      )
      .exactOptional(),
    DeviceCertificates: z
      .intersection(
        DeviceCertificateListSchema,
        z.any().meta({ description: 'The sidewalk device certificates for Ed25519 and P256r1.' }),
      )
      .exactOptional(),
    PrivateKeys: z
      .intersection(
        PrivateKeysListSchema,
        z
          .any()
          .meta({
            description:
              'The Sidewalk device private keys that will be used for onboarding the device.',
          }),
      )
      .exactOptional(),
    DeviceProfileId: z
      .intersection(
        DeviceProfileIdSchema,
        z.any().meta({ description: 'The ID of the Sidewalk device profile.' }),
      )
      .exactOptional(),
    CertificateId: z
      .intersection(
        DakCertificateIdSchema,
        z.any().meta({ description: 'The ID of the Sidewalk device profile.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        WirelessDeviceSidewalkStatusSchema,
        z
          .any()
          .meta({ description: 'The Sidewalk device status, such as provisioned or registered.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Sidewalk device object.' })

export type SidewalkDevice = z.infer<typeof SidewalkDeviceSchema>

export const PositioningConfigStatusSchema = z.enum(['Enabled', 'Disabled'])

export type PositioningConfigStatus = z.infer<typeof PositioningConfigStatusSchema>

export const GetWirelessDeviceResponseSchema = z.object({
  Type: z
    .intersection(
      WirelessDeviceTypeSchema,
      z.any().meta({ description: 'The wireless device type.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      WirelessDeviceNameSchema,
      z.any().meta({ description: 'The name of the resource.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the resource.' }),
    )
    .exactOptional(),
  DestinationName: z
    .intersection(
      DestinationNameSchema,
      z.any().meta({ description: 'The name of the destination to which the device is assigned.' }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      WirelessDeviceIdSchema,
      z.any().meta({ description: 'The ID of the wireless device.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      WirelessDeviceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name of the resource.' }),
    )
    .exactOptional(),
  ThingName: z
    .intersection(
      ThingNameSchema,
      z
        .any()
        .meta({
          description:
            "The name of the thing associated with the wireless device. The value is empty if a thing isn't associated with the device.",
        }),
    )
    .exactOptional(),
  ThingArn: z
    .intersection(
      ThingArnSchema,
      z.any().meta({ description: 'The ARN of the thing associated with the wireless device.' }),
    )
    .exactOptional(),
  LoRaWAN: z
    .intersection(
      LoRaWANDeviceSchema,
      z.any().meta({ description: 'Information about the wireless device.' }),
    )
    .exactOptional(),
  Sidewalk: z
    .intersection(SidewalkDeviceSchema, z.any().meta({ description: 'Sidewalk device object.' }))
    .exactOptional(),
  Positioning: z
    .intersection(
      PositioningConfigStatusSchema,
      z
        .any()
        .meta({
          description:
            'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
        }),
    )
    .exactOptional(),
})

export type GetWirelessDeviceResponse = z.infer<typeof GetWirelessDeviceResponseSchema>

export const ImportTaskIdSchema = z.string().max(256)

export type ImportTaskId = z.infer<typeof ImportTaskIdSchema>

export const ImportTaskArnSchema = z.string().max(128)

export type ImportTaskArn = z.infer<typeof ImportTaskArnSchema>

export const DeviceCreationFileSchema = z.string().max(1024)

export type DeviceCreationFile = z.infer<typeof DeviceCreationFileSchema>

export const DeviceCreationFileListSchema = z.array(DeviceCreationFileSchema)

export type DeviceCreationFileList = z.infer<typeof DeviceCreationFileListSchema>

export const RoleSchema = z.string().max(2048)

export type Role = z.infer<typeof RoleSchema>

export const SidewalkGetStartImportInfoSchema = z
  .object({
    DeviceCreationFileList: z
      .intersection(
        DeviceCreationFileListSchema,
        z
          .any()
          .meta({ description: 'List of Sidewalk devices that are added to the import task.' }),
      )
      .exactOptional(),
    Role: z
      .intersection(
        RoleSchema,
        z
          .any()
          .meta({
            description:
              'The IAM role that allows AWS IoT Wireless to access the CSV file in the S3 bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Sidewalk-related information for devices in an import task that are being onboarded.',
  })

export type SidewalkGetStartImportInfo = z.infer<typeof SidewalkGetStartImportInfoSchema>

export const CreationTimeSchema = z.iso.datetime({ offset: true })

export type CreationTime = z.infer<typeof CreationTimeSchema>

export const ImportTaskStatusSchema = z.enum([
  'INITIALIZING',
  'INITIALIZED',
  'PENDING',
  'COMPLETE',
  'FAILED',
  'DELETING',
])

export type ImportTaskStatus = z.infer<typeof ImportTaskStatusSchema>

export const StatusReasonSchema = z.string()

export type StatusReason = z.infer<typeof StatusReasonSchema>

export const ImportedWirelessDeviceCountSchema = z.int()

export type ImportedWirelessDeviceCount = z.infer<typeof ImportedWirelessDeviceCountSchema>

export const GetWirelessDeviceImportTaskResponseSchema = z.object({
  Id: z
    .intersection(
      ImportTaskIdSchema,
      z
        .any()
        .meta({
          description: 'The identifier of the import task for which information is retrieved.',
        }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      ImportTaskArnSchema,
      z.any().meta({ description: 'The ARN (Amazon Resource Name) of the import task.' }),
    )
    .exactOptional(),
  DestinationName: z
    .intersection(
      DestinationNameSchema,
      z
        .any()
        .meta({
          description:
            "The name of the destination that's assigned to the wireless devices in the import task.",
        }),
    )
    .exactOptional(),
  Sidewalk: z
    .intersection(
      SidewalkGetStartImportInfoSchema,
      z.any().meta({ description: 'The Sidewalk-related information about an import task.' }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      CreationTimeSchema,
      z.any().meta({ description: 'The time at which the import task was created.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(ImportTaskStatusSchema, z.any().meta({ description: 'The import task status.' }))
    .exactOptional(),
  StatusReason: z
    .intersection(
      StatusReasonSchema,
      z
        .any()
        .meta({
          description:
            'The reason for the provided status information, such as a validation error that causes the import task to fail.',
        }),
    )
    .exactOptional(),
  InitializedImportedDeviceCount: z
    .intersection(
      ImportedWirelessDeviceCountSchema,
      z
        .any()
        .meta({
          description:
            'The number of devices in the import task that are waiting for the control log to start processing.',
        }),
    )
    .exactOptional(),
  PendingImportedDeviceCount: z
    .intersection(
      ImportedWirelessDeviceCountSchema,
      z
        .any()
        .meta({
          description:
            'The number of devices in the import task that are waiting in the import task queue to be onboarded.',
        }),
    )
    .exactOptional(),
  OnboardedImportedDeviceCount: z
    .intersection(
      ImportedWirelessDeviceCountSchema,
      z
        .any()
        .meta({
          description:
            'The number of devices in the import task that have been onboarded to the import task.',
        }),
    )
    .exactOptional(),
  FailedImportedDeviceCount: z
    .intersection(
      ImportedWirelessDeviceCountSchema,
      z
        .any()
        .meta({
          description:
            'The number of devices in the import task that failed to onboard to the import task.',
        }),
    )
    .exactOptional(),
})

export type GetWirelessDeviceImportTaskResponse = z.infer<
  typeof GetWirelessDeviceImportTaskResponseSchema
>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const LoRaWANGatewayMetadataSchema = z
  .object({
    GatewayEui: z
      .intersection(GatewayEuiSchema, z.any().meta({ description: "The gateway's EUI value." }))
      .exactOptional(),
    Snr: z
      .intersection(DoubleSchema, z.any().meta({ description: 'The SNR value.' }))
      .exactOptional(),
    Rssi: z
      .intersection(DoubleSchema, z.any().meta({ description: 'The RSSI value.' }))
      .exactOptional(),
  })
  .meta({ description: 'LoRaWAN gateway metatdata.' })

export type LoRaWANGatewayMetadata = z.infer<typeof LoRaWANGatewayMetadataSchema>

export const LoRaWANGatewayMetadataListSchema = z.array(LoRaWANGatewayMetadataSchema)

export type LoRaWANGatewayMetadataList = z.infer<typeof LoRaWANGatewayMetadataListSchema>

export const LoRaWANDeviceMetadataSchema = z
  .object({
    DevEui: z
      .intersection(DevEuiSchema, z.any().meta({ description: 'The DevEUI value.' }))
      .exactOptional(),
    FPort: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The FPort value.' }))
      .exactOptional(),
    DataRate: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The DataRate value.' }))
      .exactOptional(),
    Frequency: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: "The device's channel frequency in Hz." }),
      )
      .exactOptional(),
    Timestamp: z
      .intersection(
        ISODateTimeStringSchema,
        z.any().meta({ description: 'The date and time of the metadata.' }),
      )
      .exactOptional(),
    Gateways: z
      .intersection(
        LoRaWANGatewayMetadataListSchema,
        z.any().meta({ description: 'Information about the gateways accessed by the device.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'LoRaWAN device metatdata.' })

export type LoRaWANDeviceMetadata = z.infer<typeof LoRaWANDeviceMetadataSchema>

export const BatteryLevelSchema = z
  .enum(['normal', 'low', 'critical'])
  .meta({ description: 'Sidewalk device battery level.' })

export type BatteryLevel = z.infer<typeof BatteryLevelSchema>

export const EventSchema = z
  .enum(['discovered', 'lost', 'ack', 'nack', 'passthrough'])
  .meta({ description: 'Sidewalk device status notification.' })

export type Event = z.infer<typeof EventSchema>

export const DeviceStateSchema = z
  .enum(['Provisioned', 'RegisteredNotSeen', 'RegisteredReachable', 'RegisteredUnreachable'])
  .meta({ description: 'Device state defines the device status of sidewalk device.' })

export type DeviceState = z.infer<typeof DeviceStateSchema>

export const SidewalkDeviceMetadataSchema = z
  .object({
    Rssi: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The RSSI value.' }))
      .exactOptional(),
    BatteryLevel: z
      .intersection(
        BatteryLevelSchema,
        z.any().meta({ description: 'Sidewalk device battery level.' }),
      )
      .exactOptional(),
    Event: z
      .intersection(
        EventSchema,
        z.any().meta({ description: 'Sidewalk device status notification.' }),
      )
      .exactOptional(),
    DeviceState: z
      .intersection(
        DeviceStateSchema,
        z.any().meta({ description: 'Device state defines the device status of sidewalk device.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'MetaData for Sidewalk device.' })

export type SidewalkDeviceMetadata = z.infer<typeof SidewalkDeviceMetadataSchema>

export const GetWirelessDeviceStatisticsResponseSchema = z.object({
  WirelessDeviceId: z
    .intersection(
      WirelessDeviceIdSchema,
      z.any().meta({ description: 'The ID of the wireless device.' }),
    )
    .exactOptional(),
  LastUplinkReceivedAt: z
    .intersection(
      ISODateTimeStringSchema,
      z.any().meta({ description: 'The date and time when the most recent uplink was received.' }),
    )
    .exactOptional(),
  LoRaWAN: z
    .intersection(
      LoRaWANDeviceMetadataSchema,
      z.any().meta({ description: "Information about the wireless device's operations." }),
    )
    .exactOptional(),
  Sidewalk: z
    .intersection(
      SidewalkDeviceMetadataSchema,
      z.any().meta({ description: 'MetaData for Sidewalk device.' }),
    )
    .exactOptional(),
})

export type GetWirelessDeviceStatisticsResponse = z.infer<
  typeof GetWirelessDeviceStatisticsResponseSchema
>

export const WirelessGatewayNameSchema = z.string().max(256)

export type WirelessGatewayName = z.infer<typeof WirelessGatewayNameSchema>

export const LoRaWANGatewaySchema = z
  .object({
    GatewayEui: z
      .intersection(GatewayEuiSchema, z.any().meta({ description: "The gateway's EUI value." }))
      .exactOptional(),
    RfRegion: z
      .intersection(
        RfRegionSchema,
        z.any().meta({ description: 'The frequency band (RFRegion) value.' }),
      )
      .exactOptional(),
    JoinEuiFilters: JoinEuiFiltersSchema.exactOptional(),
    NetIdFilters: NetIdFiltersSchema.exactOptional(),
    SubBands: SubBandsSchema.exactOptional(),
    Beaconing: z
      .intersection(
        BeaconingSchema,
        z
          .any()
          .meta({
            description:
              'Beaconing object information, which consists of the data rate and frequency parameters.',
          }),
      )
      .exactOptional(),
    MaxEirp: z
      .intersection(GatewayMaxEirpSchema, z.any().meta({ description: 'The MaxEIRP value.' }))
      .exactOptional(),
  })
  .meta({ description: 'LoRaWANGateway object.' })

export type LoRaWANGateway = z.infer<typeof LoRaWANGatewaySchema>

export const GetWirelessGatewayResponseSchema = z.object({
  Name: z
    .intersection(
      WirelessGatewayNameSchema,
      z.any().meta({ description: 'The name of the resource.' }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      WirelessGatewayIdSchema,
      z.any().meta({ description: 'The ID of the wireless gateway.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the resource.' }),
    )
    .exactOptional(),
  LoRaWAN: z
    .intersection(
      LoRaWANGatewaySchema,
      z.any().meta({ description: 'Information about the wireless gateway.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      WirelessGatewayArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name of the resource.' }),
    )
    .exactOptional(),
  ThingName: z
    .intersection(
      ThingNameSchema,
      z
        .any()
        .meta({
          description:
            "The name of the thing associated with the wireless gateway. The value is empty if a thing isn't associated with the gateway.",
        }),
    )
    .exactOptional(),
  ThingArn: z
    .intersection(
      ThingArnSchema,
      z.any().meta({ description: 'The ARN of the thing associated with the wireless gateway.' }),
    )
    .exactOptional(),
})

export type GetWirelessGatewayResponse = z.infer<typeof GetWirelessGatewayResponseSchema>

export const GetWirelessGatewayCertificateResponseSchema = z.object({
  IotCertificateId: z
    .intersection(
      IotCertificateIdSchema,
      z
        .any()
        .meta({ description: 'The ID of the certificate associated with the wireless gateway.' }),
    )
    .exactOptional(),
  LoRaWANNetworkServerCertificateId: z
    .intersection(
      IotCertificateIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the certificate that is associated with the wireless gateway and used for the LoRaWANNetworkServer endpoint.',
        }),
    )
    .exactOptional(),
})

export type GetWirelessGatewayCertificateResponse = z.infer<
  typeof GetWirelessGatewayCertificateResponseSchema
>

export const LoRaWANGatewayCurrentVersionSchema = z
  .object({
    CurrentVersion: z
      .intersection(
        LoRaWANGatewayVersionSchema,
        z
          .any()
          .meta({ description: 'The version of the gateways that should receive the update.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'LoRaWANGatewayCurrentVersion object.' })

export type LoRaWANGatewayCurrentVersion = z.infer<typeof LoRaWANGatewayCurrentVersionSchema>

export const GetWirelessGatewayFirmwareInformationResponseSchema = z.object({
  LoRaWAN: z
    .intersection(
      LoRaWANGatewayCurrentVersionSchema,
      z.any().meta({ description: "Information about the wireless gateway's firmware." }),
    )
    .exactOptional(),
})

export type GetWirelessGatewayFirmwareInformationResponse = z.infer<
  typeof GetWirelessGatewayFirmwareInformationResponseSchema
>

export const ConnectionStatusSchema = z.enum(['Connected', 'Disconnected'])

export type ConnectionStatus = z.infer<typeof ConnectionStatusSchema>

export const GetWirelessGatewayStatisticsResponseSchema = z.object({
  WirelessGatewayId: z
    .intersection(
      WirelessGatewayIdSchema,
      z.any().meta({ description: 'The ID of the wireless gateway.' }),
    )
    .exactOptional(),
  LastUplinkReceivedAt: z
    .intersection(
      ISODateTimeStringSchema,
      z.any().meta({ description: 'The date and time when the most recent uplink was received.' }),
    )
    .exactOptional(),
  ConnectionStatus: z
    .intersection(
      ConnectionStatusSchema,
      z.any().meta({ description: 'The connection status of the wireless gateway.' }),
    )
    .exactOptional(),
})

export type GetWirelessGatewayStatisticsResponse = z.infer<
  typeof GetWirelessGatewayStatisticsResponseSchema
>

export const GetWirelessGatewayTaskResponseSchema = z.object({
  WirelessGatewayId: z
    .intersection(
      WirelessGatewayIdSchema,
      z.any().meta({ description: 'The ID of the wireless gateway.' }),
    )
    .exactOptional(),
  WirelessGatewayTaskDefinitionId: z
    .intersection(
      WirelessGatewayTaskDefinitionIdSchema,
      z.any().meta({ description: 'The ID of the WirelessGatewayTask.' }),
    )
    .exactOptional(),
  LastUplinkReceivedAt: z
    .intersection(
      ISODateTimeStringSchema,
      z.any().meta({ description: 'The date and time when the most recent uplink was received.' }),
    )
    .exactOptional(),
  TaskCreatedAt: z
    .intersection(
      ISODateTimeStringSchema,
      z.any().meta({ description: 'The date and time when the task was created.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      WirelessGatewayTaskStatusSchema,
      z.any().meta({ description: 'The status of the request.' }),
    )
    .exactOptional(),
})

export type GetWirelessGatewayTaskResponse = z.infer<typeof GetWirelessGatewayTaskResponseSchema>

export const AutoCreateTasksSchema = z.boolean()

export type AutoCreateTasks = z.infer<typeof AutoCreateTasksSchema>

export const WirelessGatewayTaskNameSchema = z.string().min(1).max(2048)

export type WirelessGatewayTaskName = z.infer<typeof WirelessGatewayTaskNameSchema>

export const UpdateWirelessGatewayTaskCreateSchema = z
  .object({
    UpdateDataSource: z
      .intersection(
        UpdateDataSourceSchema,
        z.any().meta({ description: 'The link to the S3 bucket.' }),
      )
      .exactOptional(),
    UpdateDataRole: z
      .intersection(
        UpdateDataSourceSchema,
        z.any().meta({ description: 'The IAM role used to read data from the S3 bucket.' }),
      )
      .exactOptional(),
    LoRaWAN: z
      .intersection(
        LoRaWANUpdateGatewayTaskCreateSchema,
        z
          .any()
          .meta({ description: 'The properties that relate to the LoRaWAN wireless gateway.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'UpdateWirelessGatewayTaskCreate object.' })

export type UpdateWirelessGatewayTaskCreate = z.infer<typeof UpdateWirelessGatewayTaskCreateSchema>

export const GetWirelessGatewayTaskDefinitionResponseSchema = z.object({
  AutoCreateTasks: z
    .intersection(
      AutoCreateTasksSchema,
      z
        .any()
        .meta({
          description:
            'Whether to automatically create tasks using this task definition for all gateways with the specified current version. If <code>false</code>, the task must me created by calling <code>CreateWirelessGatewayTask</code>.',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      WirelessGatewayTaskNameSchema,
      z.any().meta({ description: 'The name of the resource.' }),
    )
    .exactOptional(),
  Update: z
    .intersection(
      UpdateWirelessGatewayTaskCreateSchema,
      z.any().meta({ description: 'Information about the gateways to update.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      WirelessGatewayTaskDefinitionArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name of the resource.' }),
    )
    .exactOptional(),
})

export type GetWirelessGatewayTaskDefinitionResponse = z.infer<
  typeof GetWirelessGatewayTaskDefinitionResponseSchema
>

export const NextTokenSchema = z.string().max(4096)

export type NextToken = z.infer<typeof NextTokenSchema>

export const DestinationsSchema = z
  .object({
    Arn: z
      .intersection(
        DestinationArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name of the resource.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        DestinationNameSchema,
        z.any().meta({ description: 'The name of the resource.' }),
      )
      .exactOptional(),
    ExpressionType: z
      .intersection(
        ExpressionTypeSchema,
        z.any().meta({ description: 'The type of value in <code>Expression</code>.' }),
      )
      .exactOptional(),
    Expression: z
      .intersection(
        ExpressionSchema,
        z.any().meta({ description: 'The rule name or topic rule to send messages to.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the resource.' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        RoleArnSchema,
        z.any().meta({ description: 'The ARN of the IAM Role that authorizes the destination.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a destination.' })

export type Destinations = z.infer<typeof DestinationsSchema>

export const DestinationListSchema = z.array(DestinationsSchema)

export type DestinationList = z.infer<typeof DestinationListSchema>

export const ListDestinationsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
    )
    .exactOptional(),
  DestinationList: z
    .intersection(DestinationListSchema, z.any().meta({ description: 'The list of destinations.' }))
    .exactOptional(),
})

export type ListDestinationsResponse = z.infer<typeof ListDestinationsResponseSchema>

export const DeviceProfileSchema = z
  .object({
    Arn: z
      .intersection(
        DeviceProfileArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name of the resource.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        DeviceProfileNameSchema,
        z.any().meta({ description: 'The name of the resource.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        DeviceProfileIdSchema,
        z.any().meta({ description: 'The ID of the device profile.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a device profile.' })

export type DeviceProfile = z.infer<typeof DeviceProfileSchema>

export const DeviceProfileListSchema = z.array(DeviceProfileSchema)

export type DeviceProfileList = z.infer<typeof DeviceProfileListSchema>

export const ListDeviceProfilesResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
    )
    .exactOptional(),
  DeviceProfileList: z
    .intersection(
      DeviceProfileListSchema,
      z.any().meta({ description: 'The list of device profiles.' }),
    )
    .exactOptional(),
})

export type ListDeviceProfilesResponse = z.infer<typeof ListDeviceProfilesResponseSchema>

export const OnboardStatusSchema = z.enum(['INITIALIZED', 'PENDING', 'ONBOARDED', 'FAILED'])

export type OnboardStatus = z.infer<typeof OnboardStatusSchema>

export const OnboardStatusReasonSchema = z.string()

export type OnboardStatusReason = z.infer<typeof OnboardStatusReasonSchema>

export const LastUpdateTimeSchema = z.iso.datetime({ offset: true })

export type LastUpdateTime = z.infer<typeof LastUpdateTimeSchema>

export const ImportedSidewalkDeviceSchema = z
  .object({
    SidewalkManufacturingSn: z
      .intersection(
        SidewalkManufacturingSnSchema,
        z
          .any()
          .meta({
            description: 'The Sidewalk manufacturing serial number (SMSN) of the Sidewalk device.',
          }),
      )
      .exactOptional(),
    OnboardingStatus: z
      .intersection(
        OnboardStatusSchema,
        z
          .any()
          .meta({
            description: 'The onboarding status of the Sidewalk device in the import task.',
          }),
      )
      .exactOptional(),
    OnboardingStatusReason: z
      .intersection(
        OnboardStatusReasonSchema,
        z
          .any()
          .meta({
            description:
              'The reason for the onboarding status information for the Sidewalk device.',
          }),
      )
      .exactOptional(),
    LastUpdateTime: z
      .intersection(
        LastUpdateTimeSchema,
        z.any().meta({ description: 'The time at which the status information was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about a Sidewalk device that has been added to an import task.',
  })

export type ImportedSidewalkDevice = z.infer<typeof ImportedSidewalkDeviceSchema>

export const ImportedWirelessDeviceSchema = z
  .object({
    Sidewalk: z
      .intersection(
        ImportedSidewalkDeviceSchema,
        z
          .any()
          .meta({
            description:
              'The Sidewalk-related information about a device that has been added to an import task.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about a wireless device that has been added to an import task.',
  })

export type ImportedWirelessDevice = z.infer<typeof ImportedWirelessDeviceSchema>

export const ImportedWirelessDeviceListSchema = z.array(ImportedWirelessDeviceSchema)

export type ImportedWirelessDeviceList = z.infer<typeof ImportedWirelessDeviceListSchema>

export const ListDevicesForWirelessDeviceImportTaskResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next set of results, or <code>null</code> if there are no additional results.',
        }),
    )
    .exactOptional(),
  DestinationName: z
    .intersection(
      DestinationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the Sidewalk destination that describes the IoT rule to route messages received from devices in an import task that are onboarded to AWS IoT Wireless.',
        }),
    )
    .exactOptional(),
  ImportedWirelessDeviceList: z
    .intersection(
      ImportedWirelessDeviceListSchema,
      z
        .any()
        .meta({
          description: 'List of wireless devices in an import task and their onboarding status.',
        }),
    )
    .exactOptional(),
})

export type ListDevicesForWirelessDeviceImportTaskResponse = z.infer<
  typeof ListDevicesForWirelessDeviceImportTaskResponseSchema
>

export const IdentifierSchema = z.string().max(256)

export type Identifier = z.infer<typeof IdentifierSchema>

export const IdentifierTypeSchema = z.enum([
  'PartnerAccountId',
  'DevEui',
  'GatewayEui',
  'WirelessDeviceId',
  'WirelessGatewayId',
])

export type IdentifierType = z.infer<typeof IdentifierTypeSchema>

export const EventNotificationPartnerTypeSchema = z.literal('Sidewalk')

export type EventNotificationPartnerType = z.infer<typeof EventNotificationPartnerTypeSchema>

export const EventNotificationItemConfigurationsSchema = z
  .object({
    DeviceRegistrationState: z
      .intersection(
        DeviceRegistrationStateEventConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Device registration state event configuration for an event configuration item.',
          }),
      )
      .exactOptional(),
    Proximity: z
      .intersection(
        ProximityEventConfigurationSchema,
        z
          .any()
          .meta({ description: 'Proximity event configuration for an event configuration item.' }),
      )
      .exactOptional(),
    Join: z
      .intersection(
        JoinEventConfigurationSchema,
        z.any().meta({ description: 'Join event configuration for an event configuration item.' }),
      )
      .exactOptional(),
    ConnectionStatus: z
      .intersection(
        ConnectionStatusEventConfigurationSchema,
        z
          .any()
          .meta({
            description: 'Connection status event configuration for an event configuration item.',
          }),
      )
      .exactOptional(),
    MessageDeliveryStatus: z
      .intersection(
        MessageDeliveryStatusEventConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Message delivery status event configuration for an event configuration item.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Object of all event configurations and the status of the event topics.' })

export type EventNotificationItemConfigurations = z.infer<
  typeof EventNotificationItemConfigurationsSchema
>

export const EventConfigurationItemSchema = z
  .object({
    Identifier: z
      .intersection(
        IdentifierSchema,
        z.any().meta({ description: 'Resource identifier opted in for event messaging.' }),
      )
      .exactOptional(),
    IdentifierType: z
      .intersection(
        IdentifierTypeSchema,
        z
          .any()
          .meta({
            description:
              'Identifier type of the particular resource identifier for event configuration.',
          }),
      )
      .exactOptional(),
    PartnerType: z
      .intersection(
        EventNotificationPartnerTypeSchema,
        z
          .any()
          .meta({
            description: 'Partner type of the resource if the identifier type is PartnerAccountId.',
          }),
      )
      .exactOptional(),
    Events: EventNotificationItemConfigurationsSchema.exactOptional(),
  })
  .meta({ description: 'Event configuration object for a single resource.' })

export type EventConfigurationItem = z.infer<typeof EventConfigurationItemSchema>

export const EventConfigurationsListSchema = z.array(EventConfigurationItemSchema)

export type EventConfigurationsList = z.infer<typeof EventConfigurationsListSchema>

export const ListEventConfigurationsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
        }),
    )
    .exactOptional(),
  EventConfigurationsList: z
    .intersection(
      EventConfigurationsListSchema,
      z.any().meta({ description: 'Event configurations of all events for a single resource.' }),
    )
    .exactOptional(),
})

export type ListEventConfigurationsResponse = z.infer<typeof ListEventConfigurationsResponseSchema>

export const FuotaTaskSchema = z
  .object({
    Id: FuotaTaskIdSchema.exactOptional(),
    Arn: FuotaTaskArnSchema.exactOptional(),
    Name: FuotaTaskNameSchema.exactOptional(),
  })
  .meta({ description: 'A FUOTA task.' })

export type FuotaTask = z.infer<typeof FuotaTaskSchema>

export const FuotaTaskListSchema = z
  .array(FuotaTaskSchema)
  .meta({ description: 'Lists the FUOTA tasks registered to your AWS account.' })

export type FuotaTaskList = z.infer<typeof FuotaTaskListSchema>

export const ListFuotaTasksResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
        }),
    )
    .exactOptional(),
  FuotaTaskList: FuotaTaskListSchema.exactOptional(),
})

export type ListFuotaTasksResponse = z.infer<typeof ListFuotaTasksResponseSchema>

export const MulticastGroupSchema = z
  .object({
    Id: MulticastGroupIdSchema.exactOptional(),
    Arn: MulticastGroupArnSchema.exactOptional(),
    Name: MulticastGroupNameSchema.exactOptional(),
  })
  .meta({ description: 'A multicast group.' })

export type MulticastGroup = z.infer<typeof MulticastGroupSchema>

export const MulticastGroupListSchema = z
  .array(MulticastGroupSchema)
  .meta({ description: 'List of multicast groups.' })

export type MulticastGroupList = z.infer<typeof MulticastGroupListSchema>

export const ListMulticastGroupsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
        }),
    )
    .exactOptional(),
  MulticastGroupList: MulticastGroupListSchema.exactOptional(),
})

export type ListMulticastGroupsResponse = z.infer<typeof ListMulticastGroupsResponseSchema>

export const MulticastGroupByFuotaTaskSchema = z
  .object({ Id: MulticastGroupIdSchema.exactOptional() })
  .meta({ description: 'A multicast group that is associated with a FUOTA task.' })

export type MulticastGroupByFuotaTask = z.infer<typeof MulticastGroupByFuotaTaskSchema>

export const MulticastGroupListByFuotaTaskSchema = z
  .array(MulticastGroupByFuotaTaskSchema)
  .meta({ description: 'List of multicast groups associated with a FUOTA task.' })

export type MulticastGroupListByFuotaTask = z.infer<typeof MulticastGroupListByFuotaTaskSchema>

export const ListMulticastGroupsByFuotaTaskResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
        }),
    )
    .exactOptional(),
  MulticastGroupList: MulticastGroupListByFuotaTaskSchema.exactOptional(),
})

export type ListMulticastGroupsByFuotaTaskResponse = z.infer<
  typeof ListMulticastGroupsByFuotaTaskResponseSchema
>

export const NetworkAnalyzerConfigurationsSchema = z
  .object({
    Arn: z
      .intersection(
        NetworkAnalyzerConfigurationArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name of the new resource.' }),
      )
      .exactOptional(),
    Name: NetworkAnalyzerConfigurationNameSchema.exactOptional(),
  })
  .meta({ description: 'Network analyzer configurations.' })

export type NetworkAnalyzerConfigurations = z.infer<typeof NetworkAnalyzerConfigurationsSchema>

export const NetworkAnalyzerConfigurationListSchema = z.array(NetworkAnalyzerConfigurationsSchema)

export type NetworkAnalyzerConfigurationList = z.infer<
  typeof NetworkAnalyzerConfigurationListSchema
>

export const ListNetworkAnalyzerConfigurationsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
    )
    .exactOptional(),
  NetworkAnalyzerConfigurationList: z
    .intersection(
      NetworkAnalyzerConfigurationListSchema,
      z.any().meta({ description: 'The list of network analyzer configurations.' }),
    )
    .exactOptional(),
})

export type ListNetworkAnalyzerConfigurationsResponse = z.infer<
  typeof ListNetworkAnalyzerConfigurationsResponseSchema
>

export const SidewalkAccountListSchema = z.array(SidewalkAccountInfoWithFingerprintSchema)

export type SidewalkAccountList = z.infer<typeof SidewalkAccountListSchema>

export const ListPartnerAccountsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
    )
    .exactOptional(),
  Sidewalk: z
    .intersection(
      SidewalkAccountListSchema,
      z.any().meta({ description: 'The Sidewalk account credentials.' }),
    )
    .exactOptional(),
})

export type ListPartnerAccountsResponse = z.infer<typeof ListPartnerAccountsResponseSchema>

export const PositionResourceIdentifierSchema = z
  .string()
  .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)

export type PositionResourceIdentifier = z.infer<typeof PositionResourceIdentifierSchema>

export const PositionResourceTypeSchema = z.enum(['WirelessDevice', 'WirelessGateway'])

export type PositionResourceType = z.infer<typeof PositionResourceTypeSchema>

export const PositionConfigurationItemSchema = z
  .object({
    ResourceIdentifier: z
      .intersection(
        PositionResourceIdentifierSchema,
        z.any().meta({ description: 'Resource identifier for the position configuration.' }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        PositionResourceTypeSchema,
        z
          .any()
          .meta({ description: 'Resource type of the resource for the position configuration.' }),
      )
      .exactOptional(),
    Solvers: z
      .intersection(
        PositionSolverDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The details of the positioning solver object used to compute the location.',
          }),
      )
      .exactOptional(),
    Destination: z
      .intersection(
        DestinationNameSchema,
        z
          .any()
          .meta({
            description:
              "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The wrapper for a position configuration.' })

export type PositionConfigurationItem = z.infer<typeof PositionConfigurationItemSchema>

export const PositionConfigurationListSchema = z.array(PositionConfigurationItemSchema)

export type PositionConfigurationList = z.infer<typeof PositionConfigurationListSchema>

export const ListPositionConfigurationsResponseSchema = z
  .object({
    PositionConfigurationList: z
      .intersection(
        PositionConfigurationListSchema,
        z.any().meta({ description: 'A list of position configurations.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'This operation is no longer supported.', deprecated: true })

export type ListPositionConfigurationsResponse = z.infer<
  typeof ListPositionConfigurationsResponseSchema
>

export const MessageIdSchema = z.string()

export type MessageId = z.infer<typeof MessageIdSchema>

export const TransmitModeSchema = z.int().min(0).max(1)

export type TransmitMode = z.infer<typeof TransmitModeSchema>

export const DownlinkModeSchema = z.enum(['SEQUENTIAL', 'CONCURRENT', 'USING_UPLINK_GATEWAY'])

export type DownlinkMode = z.infer<typeof DownlinkModeSchema>

export const DownlinkFrequencySchema = z.int().min(100000000).max(1000000000)

export type DownlinkFrequency = z.infer<typeof DownlinkFrequencySchema>

export const GatewayListItemSchema = z
  .object({
    GatewayId: z.intersection(
      WirelessGatewayIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the wireless gateways that you want to add to the list of gateways when sending downlink messages.',
        }),
    ),
    DownlinkFrequency: z.intersection(
      DownlinkFrequencySchema,
      z
        .any()
        .meta({
          description:
            'The frequency to use for the gateways when sending a downlink message to the wireless device.',
        }),
    ),
  })
  .meta({
    description:
      'Gateway list item object that specifies the frequency and list of gateways for which the downlink message should be sent.',
  })

export type GatewayListItem = z.infer<typeof GatewayListItemSchema>

export const GatewayListSchema = z.array(GatewayListItemSchema)

export type GatewayList = z.infer<typeof GatewayListSchema>

export const TransmissionIntervalSchema = z.int().min(1).max(604800)

export type TransmissionInterval = z.infer<typeof TransmissionIntervalSchema>

export const ParticipatingGatewaysSchema = z
  .object({
    DownlinkMode: z.intersection(
      DownlinkModeSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether to send the downlink message in sequential mode or concurrent mode, or to use only the chosen gateways from the previous uplink message transmission.',
        }),
    ),
    GatewayList: z.intersection(
      GatewayListSchema,
      z
        .any()
        .meta({
          description:
            'The list of gateways that you want to use for sending the downlink data traffic.',
        }),
    ),
    TransmissionInterval: z.intersection(
      TransmissionIntervalSchema,
      z
        .any()
        .meta({
          description:
            'The duration of time for which AWS IoT Core for LoRaWAN will wait before transmitting the payload to the next gateway.',
        }),
    ),
  })
  .meta({
    description:
      'Specify the list of gateways to which you want to send downlink data traffic when the wireless device is running in class B or class C mode.',
  })

export type ParticipatingGateways = z.infer<typeof ParticipatingGatewaysSchema>

export const LoRaWANSendDataToDeviceSchema = z
  .object({
    FPort: FPortSchema.exactOptional(),
    ParticipatingGateways: z
      .intersection(
        ParticipatingGatewaysSchema,
        z
          .any()
          .meta({
            description:
              'Choose the gateways that you want to use for the downlink data traffic when the wireless device is running in class B or class C mode.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'LoRaWAN router info.' })

export type LoRaWANSendDataToDevice = z.infer<typeof LoRaWANSendDataToDeviceSchema>

export const DownlinkQueueMessageSchema = z
  .object({
    MessageId: z
      .intersection(
        MessageIdSchema,
        z
          .any()
          .meta({
            description:
              ' The message ID assigned by IoT Wireless to each downlink message, which helps identify the message.',
          }),
      )
      .exactOptional(),
    TransmitMode: z
      .intersection(
        TransmitModeSchema,
        z
          .any()
          .meta({
            description:
              'The transmit mode to use for sending data to the wireless device. This can be <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
          }),
      )
      .exactOptional(),
    ReceivedAt: z
      .intersection(
        ISODateTimeStringSchema,
        z
          .any()
          .meta({ description: 'The time at which Iot Wireless received the downlink message.' }),
      )
      .exactOptional(),
    LoRaWAN: LoRaWANSendDataToDeviceSchema.exactOptional(),
  })
  .meta({ description: 'The message in the downlink queue.' })

export type DownlinkQueueMessage = z.infer<typeof DownlinkQueueMessageSchema>

export const DownlinkQueueMessagesListSchema = z.array(DownlinkQueueMessageSchema)

export type DownlinkQueueMessagesList = z.infer<typeof DownlinkQueueMessagesListSchema>

export const ListQueuedMessagesResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
        }),
    )
    .exactOptional(),
  DownlinkQueueMessagesList: z
    .intersection(
      DownlinkQueueMessagesListSchema,
      z.any().meta({ description: 'The messages in the downlink queue.' }),
    )
    .exactOptional(),
})

export type ListQueuedMessagesResponse = z.infer<typeof ListQueuedMessagesResponseSchema>

export const ServiceProfileSchema = z
  .object({
    Arn: z
      .intersection(
        ServiceProfileArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name of the resource.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ServiceProfileNameSchema,
        z.any().meta({ description: 'The name of the resource.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        ServiceProfileIdSchema,
        z.any().meta({ description: 'The ID of the service profile.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a service profile.' })

export type ServiceProfile = z.infer<typeof ServiceProfileSchema>

export const ServiceProfileListSchema = z.array(ServiceProfileSchema)

export type ServiceProfileList = z.infer<typeof ServiceProfileListSchema>

export const ListServiceProfilesResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
    )
    .exactOptional(),
  ServiceProfileList: z
    .intersection(
      ServiceProfileListSchema,
      z.any().meta({ description: 'The list of service profiles.' }),
    )
    .exactOptional(),
})

export type ListServiceProfilesResponse = z.infer<typeof ListServiceProfilesResponseSchema>

export const TagListSchema = z
  .array(TagSchema)
  .min(0)
  .max(200)
  .meta({
    description:
      'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
  })

export type TagList = z.infer<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The tags to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const WirelessDeviceImportTaskSchema = z
  .object({
    Id: z
      .intersection(
        ImportTaskIdSchema,
        z.any().meta({ description: 'The ID of the wireless device import task.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ImportTaskArnSchema,
        z
          .any()
          .meta({
            description: 'The ARN (Amazon Resource Name) of the wireless device import task.',
          }),
      )
      .exactOptional(),
    DestinationName: z
      .intersection(
        DestinationNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Sidewalk destination that that describes the IoT rule to route messages from the device in the import task that will be onboarded to AWS IoT Wireless',
          }),
      )
      .exactOptional(),
    Sidewalk: z
      .intersection(
        SidewalkGetStartImportInfoSchema,
        z
          .any()
          .meta({
            description: 'The Sidewalk-related information of the wireless device import task.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        CreationTimeSchema,
        z.any().meta({ description: 'The time at which the import task was created.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ImportTaskStatusSchema,
        z.any().meta({ description: 'The status information of the wireless device import task.' }),
      )
      .exactOptional(),
    StatusReason: z
      .intersection(
        StatusReasonSchema,
        z
          .any()
          .meta({
            description:
              'The reason that provides additional information about the import task status.',
          }),
      )
      .exactOptional(),
    InitializedImportedDeviceCount: z
      .intersection(
        ImportedWirelessDeviceCountSchema,
        z
          .any()
          .meta({
            description:
              'The summary information of count of wireless devices that are waiting for the control log to be added to an import task.',
          }),
      )
      .exactOptional(),
    PendingImportedDeviceCount: z
      .intersection(
        ImportedWirelessDeviceCountSchema,
        z
          .any()
          .meta({
            description:
              'The summary information of count of wireless devices in an import task that are waiting in the queue to be onboarded.',
          }),
      )
      .exactOptional(),
    OnboardedImportedDeviceCount: z
      .intersection(
        ImportedWirelessDeviceCountSchema,
        z
          .any()
          .meta({
            description:
              'The summary information of count of wireless devices in an import task that have been onboarded to the import task.',
          }),
      )
      .exactOptional(),
    FailedImportedDeviceCount: z
      .intersection(
        ImportedWirelessDeviceCountSchema,
        z
          .any()
          .meta({
            description:
              'The summary information of count of wireless devices in an import task that failed to onboarded to the import task.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an import task for wireless devices.' })

export type WirelessDeviceImportTask = z.infer<typeof WirelessDeviceImportTaskSchema>

export const WirelessDeviceImportTaskListSchema = z.array(WirelessDeviceImportTaskSchema)

export type WirelessDeviceImportTaskList = z.infer<typeof WirelessDeviceImportTaskListSchema>

export const ListWirelessDeviceImportTasksResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next set of results, or <code>null</code> if there are no additional results.',
        }),
    )
    .exactOptional(),
  WirelessDeviceImportTaskList: z
    .intersection(
      WirelessDeviceImportTaskListSchema,
      z
        .any()
        .meta({
          description:
            'List of import tasks and summary information of onboarding status of devices in each import task.',
        }),
    )
    .exactOptional(),
})

export type ListWirelessDeviceImportTasksResponse = z.infer<
  typeof ListWirelessDeviceImportTasksResponseSchema
>

export const LoRaWANListDeviceSchema = z
  .object({
    DevEui: z
      .intersection(DevEuiSchema, z.any().meta({ description: 'The DevEUI value.' }))
      .exactOptional(),
  })
  .meta({ description: 'LoRaWAN object for list functions.' })

export type LoRaWANListDevice = z.infer<typeof LoRaWANListDeviceSchema>

export const SidewalkListDeviceSchema = z
  .object({
    AmazonId: z
      .intersection(AmazonIdSchema, z.any().meta({ description: 'The Sidewalk Amazon ID.' }))
      .exactOptional(),
    SidewalkId: z
      .intersection(
        SidewalkIdSchema,
        z.any().meta({ description: 'The sidewalk device identification.' }),
      )
      .exactOptional(),
    SidewalkManufacturingSn: z
      .intersection(
        SidewalkManufacturingSnSchema,
        z.any().meta({ description: 'The Sidewalk manufacturing series number.' }),
      )
      .exactOptional(),
    DeviceCertificates: z
      .intersection(
        DeviceCertificateListSchema,
        z.any().meta({ description: 'The sidewalk device certificates for Ed25519 and P256r1.' }),
      )
      .exactOptional(),
    DeviceProfileId: z
      .intersection(
        DeviceProfileIdSchema,
        z.any().meta({ description: 'Sidewalk object used by list functions.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        WirelessDeviceSidewalkStatusSchema,
        z
          .any()
          .meta({
            description: 'The status of the Sidewalk devices, such as provisioned or registered.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Sidewalk object used by list functions.' })

export type SidewalkListDevice = z.infer<typeof SidewalkListDeviceSchema>

export const FuotaDeviceStatusSchema = z
  .enum([
    'Initial',
    'Package_Not_Supported',
    'FragAlgo_unsupported',
    'Not_enough_memory',
    'FragIndex_unsupported',
    'Wrong_descriptor',
    'SessionCnt_replay',
    'MissingFrag',
    'MemoryError',
    'MICError',
    'Successful',
  ])
  .meta({ description: 'The status of a wireless device in a FUOTA task.' })

export type FuotaDeviceStatus = z.infer<typeof FuotaDeviceStatusSchema>

export const MulticastDeviceStatusSchema = z.string().max(256)

export type MulticastDeviceStatus = z.infer<typeof MulticastDeviceStatusSchema>

export const McGroupIdSchema = z
  .int()
  .min(1)
  .max(256)
  .meta({ description: 'Id of the multicast group.' })

export type McGroupId = z.infer<typeof McGroupIdSchema>

export const WirelessDeviceStatisticsSchema = z
  .object({
    Arn: z
      .intersection(
        WirelessDeviceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name of the resource.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        WirelessDeviceIdSchema,
        z.any().meta({ description: 'The ID of the wireless device reporting the data.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        WirelessDeviceTypeSchema,
        z.any().meta({ description: 'The wireless device type.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        WirelessDeviceNameSchema,
        z.any().meta({ description: 'The name of the resource.' }),
      )
      .exactOptional(),
    DestinationName: z
      .intersection(
        DestinationNameSchema,
        z
          .any()
          .meta({ description: 'The name of the destination to which the device is assigned.' }),
      )
      .exactOptional(),
    LastUplinkReceivedAt: z
      .intersection(
        ISODateTimeStringSchema,
        z
          .any()
          .meta({ description: 'The date and time when the most recent uplink was received.' }),
      )
      .exactOptional(),
    LoRaWAN: z
      .intersection(LoRaWANListDeviceSchema, z.any().meta({ description: 'LoRaWAN device info.' }))
      .exactOptional(),
    Sidewalk: z
      .intersection(
        SidewalkListDeviceSchema,
        z.any().meta({ description: 'The Sidewalk account credentials.' }),
      )
      .exactOptional(),
    FuotaDeviceStatus: FuotaDeviceStatusSchema.exactOptional(),
    MulticastDeviceStatus: z
      .intersection(
        MulticastDeviceStatusSchema,
        z.any().meta({ description: 'The status of the wireless device in the multicast group.' }),
      )
      .exactOptional(),
    McGroupId: McGroupIdSchema.exactOptional(),
  })
  .meta({ description: "Information about a wireless device's operation." })

export type WirelessDeviceStatistics = z.infer<typeof WirelessDeviceStatisticsSchema>

export const WirelessDeviceStatisticsListSchema = z.array(WirelessDeviceStatisticsSchema)

export type WirelessDeviceStatisticsList = z.infer<typeof WirelessDeviceStatisticsListSchema>

export const ListWirelessDevicesResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
    )
    .exactOptional(),
  WirelessDeviceList: z
    .intersection(
      WirelessDeviceStatisticsListSchema,
      z.any().meta({ description: 'The ID of the wireless device.' }),
    )
    .exactOptional(),
})

export type ListWirelessDevicesResponse = z.infer<typeof ListWirelessDevicesResponseSchema>

export const LoRaWANUpdateGatewayTaskEntrySchema = z
  .object({
    CurrentVersion: z
      .intersection(
        LoRaWANGatewayVersionSchema,
        z
          .any()
          .meta({ description: 'The version of the gateways that should receive the update.' }),
      )
      .exactOptional(),
    UpdateVersion: z
      .intersection(
        LoRaWANGatewayVersionSchema,
        z.any().meta({ description: 'The firmware version to update the gateway to.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'LoRaWANUpdateGatewayTaskEntry object.' })

export type LoRaWANUpdateGatewayTaskEntry = z.infer<typeof LoRaWANUpdateGatewayTaskEntrySchema>

export const UpdateWirelessGatewayTaskEntrySchema = z
  .object({
    Id: z
      .intersection(
        WirelessGatewayTaskDefinitionIdSchema,
        z.any().meta({ description: 'The ID of the new wireless gateway task entry.' }),
      )
      .exactOptional(),
    LoRaWAN: z
      .intersection(
        LoRaWANUpdateGatewayTaskEntrySchema,
        z
          .any()
          .meta({ description: 'The properties that relate to the LoRaWAN wireless gateway.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        WirelessGatewayTaskDefinitionArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name of the resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'UpdateWirelessGatewayTaskEntry object.' })

export type UpdateWirelessGatewayTaskEntry = z.infer<typeof UpdateWirelessGatewayTaskEntrySchema>

export const WirelessGatewayTaskDefinitionListSchema = z.array(UpdateWirelessGatewayTaskEntrySchema)

export type WirelessGatewayTaskDefinitionList = z.infer<
  typeof WirelessGatewayTaskDefinitionListSchema
>

export const ListWirelessGatewayTaskDefinitionsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
    )
    .exactOptional(),
  TaskDefinitions: z
    .intersection(
      WirelessGatewayTaskDefinitionListSchema,
      z.any().meta({ description: 'The list of task definitions.' }),
    )
    .exactOptional(),
})

export type ListWirelessGatewayTaskDefinitionsResponse = z.infer<
  typeof ListWirelessGatewayTaskDefinitionsResponseSchema
>

export const WirelessGatewayStatisticsSchema = z
  .object({
    Arn: z
      .intersection(
        WirelessGatewayArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name of the resource.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        WirelessGatewayIdSchema,
        z.any().meta({ description: 'The ID of the wireless gateway reporting the data.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        WirelessGatewayNameSchema,
        z.any().meta({ description: 'The name of the resource.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the resource.' }),
      )
      .exactOptional(),
    LoRaWAN: z
      .intersection(LoRaWANGatewaySchema, z.any().meta({ description: 'LoRaWAN gateway info.' }))
      .exactOptional(),
    LastUplinkReceivedAt: z
      .intersection(
        ISODateTimeStringSchema,
        z
          .any()
          .meta({ description: 'The date and time when the most recent uplink was received.' }),
      )
      .exactOptional(),
  })
  .meta({ description: "Information about a wireless gateway's operation." })

export type WirelessGatewayStatistics = z.infer<typeof WirelessGatewayStatisticsSchema>

export const WirelessGatewayStatisticsListSchema = z.array(WirelessGatewayStatisticsSchema)

export type WirelessGatewayStatisticsList = z.infer<typeof WirelessGatewayStatisticsListSchema>

export const ListWirelessGatewaysResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
    )
    .exactOptional(),
  WirelessGatewayList: z
    .intersection(
      WirelessGatewayStatisticsListSchema,
      z.any().meta({ description: 'The ID of the wireless gateway.' }),
    )
    .exactOptional(),
})

export type ListWirelessGatewaysResponse = z.infer<typeof ListWirelessGatewaysResponseSchema>

export const PutPositionConfigurationResponseSchema = z
  .object({})
  .meta({ description: 'This operation is no longer supported.', deprecated: true })

export type PutPositionConfigurationResponse = z.infer<
  typeof PutPositionConfigurationResponseSchema
>

export const SemtechGnssConfigurationSchema = z
  .object({
    Status: z.intersection(
      PositionConfigurationStatusSchema,
      z.any().meta({ description: 'The status indicating whether the solver is enabled.' }),
    ),
    Fec: z.intersection(
      PositionConfigurationFecSchema,
      z.any().meta({ description: 'Whether forward error correction is enabled.' }),
    ),
  })
  .meta({ description: 'Information about the Semtech GNSS solver configuration.' })

export type SemtechGnssConfiguration = z.infer<typeof SemtechGnssConfigurationSchema>

export const PutResourceLogLevelResponseSchema = z.object({})

export type PutResourceLogLevelResponse = z.infer<typeof PutResourceLogLevelResponseSchema>

export const ResetAllResourceLogLevelsResponseSchema = z.object({})

export type ResetAllResourceLogLevelsResponse = z.infer<
  typeof ResetAllResourceLogLevelsResponseSchema
>

export const ResetResourceLogLevelResponseSchema = z.object({})

export type ResetResourceLogLevelResponse = z.infer<typeof ResetResourceLogLevelResponseSchema>

export const MulticastGroupMessageIdSchema = z
  .string()
  .max(256)
  .meta({ description: 'ID of a multicast group message.' })

export type MulticastGroupMessageId = z.infer<typeof MulticastGroupMessageIdSchema>

export const SendDataToMulticastGroupResponseSchema = z.object({
  MessageId: MulticastGroupMessageIdSchema.exactOptional(),
})

export type SendDataToMulticastGroupResponse = z.infer<
  typeof SendDataToMulticastGroupResponseSchema
>

export const LoRaWANMulticastMetadataSchema = z
  .object({ FPort: FPortSchema.exactOptional() })
  .meta({ description: 'The metadata information of the LoRaWAN multicast group.' })

export type LoRaWANMulticastMetadata = z.infer<typeof LoRaWANMulticastMetadataSchema>

export const SendDataToWirelessDeviceResponseSchema = z.object({
  MessageId: z
    .intersection(
      MessageIdSchema,
      z.any().meta({ description: 'The ID of the message sent to the wireless device.' }),
    )
    .exactOptional(),
})

export type SendDataToWirelessDeviceResponse = z.infer<
  typeof SendDataToWirelessDeviceResponseSchema
>

export const SeqSchema = z.int().min(0).max(16383)

export type Seq = z.infer<typeof SeqSchema>

export const MessageTypeSchema = z
  .enum([
    'CUSTOM_COMMAND_ID_NOTIFY',
    'CUSTOM_COMMAND_ID_GET',
    'CUSTOM_COMMAND_ID_SET',
    'CUSTOM_COMMAND_ID_RESP',
  ])
  .meta({
    description:
      'Sidewalk device message type. Default value is <code>CUSTOM_COMMAND_ID_NOTIFY</code>.',
  })

export type MessageType = z.infer<typeof MessageTypeSchema>

export const AckModeRetryDurationSecsSchema = z.int().min(0).max(604800)

export type AckModeRetryDurationSecs = z.infer<typeof AckModeRetryDurationSecsSchema>

export const SidewalkSendDataToDeviceSchema = z
  .object({
    Seq: z
      .intersection(SeqSchema, z.any().meta({ description: 'The sequence number.' }))
      .exactOptional(),
    MessageType: MessageTypeSchema.exactOptional(),
    AckModeRetryDurationSecs: z
      .intersection(
        AckModeRetryDurationSecsSchema,
        z.any().meta({ description: 'The duration of time in seconds to retry sending the ACK.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a Sidewalk router.' })

export type SidewalkSendDataToDevice = z.infer<typeof SidewalkSendDataToDeviceSchema>

export const StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema = z.object({})

export type StartBulkAssociateWirelessDeviceWithMulticastGroupResponse = z.infer<
  typeof StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema
>

export const StartBulkDisassociateWirelessDeviceFromMulticastGroupResponseSchema = z.object({})

export type StartBulkDisassociateWirelessDeviceFromMulticastGroupResponse = z.infer<
  typeof StartBulkDisassociateWirelessDeviceFromMulticastGroupResponseSchema
>

export const StartFuotaTaskResponseSchema = z.object({})

export type StartFuotaTaskResponse = z.infer<typeof StartFuotaTaskResponseSchema>

export const StartMulticastGroupSessionResponseSchema = z.object({})

export type StartMulticastGroupSessionResponse = z.infer<
  typeof StartMulticastGroupSessionResponseSchema
>

export const StartSingleWirelessDeviceImportTaskResponseSchema = z.object({
  Id: z
    .intersection(ImportTaskIdSchema, z.any().meta({ description: 'The import task ID.' }))
    .exactOptional(),
  Arn: z
    .intersection(
      ImportTaskArnSchema,
      z.any().meta({ description: 'The ARN (Amazon Resource Name) of the import task.' }),
    )
    .exactOptional(),
})

export type StartSingleWirelessDeviceImportTaskResponse = z.infer<
  typeof StartSingleWirelessDeviceImportTaskResponseSchema
>

export const StartWirelessDeviceImportTaskResponseSchema = z.object({
  Id: z
    .intersection(ImportTaskIdSchema, z.any().meta({ description: 'The import task ID.' }))
    .exactOptional(),
  Arn: z
    .intersection(
      ImportTaskArnSchema,
      z.any().meta({ description: 'The ARN (Amazon Resource Name) of the import task.' }),
    )
    .exactOptional(),
})

export type StartWirelessDeviceImportTaskResponse = z.infer<
  typeof StartWirelessDeviceImportTaskResponseSchema
>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TooManyTagsExceptionSchema = z.any()

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const ResultSchema = z.string().max(2048)

export type Result = z.infer<typeof ResultSchema>

export const TestWirelessDeviceResponseSchema = z.object({
  Result: z
    .intersection(ResultSchema, z.any().meta({ description: 'The result returned by the test.' }))
    .exactOptional(),
})

export type TestWirelessDeviceResponse = z.infer<typeof TestWirelessDeviceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const UpdateDestinationResponseSchema = z.object({})

export type UpdateDestinationResponse = z.infer<typeof UpdateDestinationResponseSchema>

export const UpdateEventConfigurationByResourceTypesResponseSchema = z.object({})

export type UpdateEventConfigurationByResourceTypesResponse = z.infer<
  typeof UpdateEventConfigurationByResourceTypesResponseSchema
>

export const UpdateFuotaTaskResponseSchema = z.object({})

export type UpdateFuotaTaskResponse = z.infer<typeof UpdateFuotaTaskResponseSchema>

export const UpdateLogLevelsByResourceTypesResponseSchema = z.object({})

export type UpdateLogLevelsByResourceTypesResponse = z.infer<
  typeof UpdateLogLevelsByResourceTypesResponseSchema
>

export const UpdateMulticastGroupResponseSchema = z.object({})

export type UpdateMulticastGroupResponse = z.infer<typeof UpdateMulticastGroupResponseSchema>

export const UpdateNetworkAnalyzerConfigurationResponseSchema = z.object({})

export type UpdateNetworkAnalyzerConfigurationResponse = z.infer<
  typeof UpdateNetworkAnalyzerConfigurationResponseSchema
>

export const UpdatePartnerAccountResponseSchema = z.object({})

export type UpdatePartnerAccountResponse = z.infer<typeof UpdatePartnerAccountResponseSchema>

export const UpdatePositionResponseSchema = z
  .object({})
  .meta({ description: 'This operation is no longer supported.', deprecated: true })

export type UpdatePositionResponse = z.infer<typeof UpdatePositionResponseSchema>

export const UpdateResourceEventConfigurationResponseSchema = z.object({})

export type UpdateResourceEventConfigurationResponse = z.infer<
  typeof UpdateResourceEventConfigurationResponseSchema
>

export const UpdateResourcePositionResponseSchema = z.object({})

export type UpdateResourcePositionResponse = z.infer<typeof UpdateResourcePositionResponseSchema>

export const UpdateWirelessDeviceResponseSchema = z.object({})

export type UpdateWirelessDeviceResponse = z.infer<typeof UpdateWirelessDeviceResponseSchema>

export const UpdateAbpV11Schema = z
  .object({
    FCntStart: z
      .intersection(FCntStartSchema, z.any().meta({ description: 'The FCnt init value.' }))
      .exactOptional(),
  })
  .meta({ description: 'ABP device object for LoRaWAN specification v1.1' })

export type UpdateAbpV11 = z.infer<typeof UpdateAbpV11Schema>

export const UpdateAbpV10XSchema = z
  .object({
    FCntStart: z
      .intersection(FCntStartSchema, z.any().meta({ description: 'The FCnt init value.' }))
      .exactOptional(),
  })
  .meta({ description: 'ABP device object for LoRaWAN specification v1.0.x' })

export type UpdateAbpV10X = z.infer<typeof UpdateAbpV10XSchema>

export const UpdateFPortsSchema = z
  .object({
    Positioning: z
      .intersection(
        PositioningSchema,
        z
          .any()
          .meta({
            description: 'Positioning FPorts for the ClockSync, Stream, and GNSS functions.',
          }),
      )
      .exactOptional(),
    Applications: z
      .intersection(
        ApplicationsSchema,
        z
          .any()
          .meta({
            description:
              'LoRaWAN application, which can be used for geolocation by activating positioning.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Object for updating the FPorts information.' })

export type UpdateFPorts = z.infer<typeof UpdateFPortsSchema>

export const UpdateWirelessDeviceImportTaskResponseSchema = z.object({})

export type UpdateWirelessDeviceImportTaskResponse = z.infer<
  typeof UpdateWirelessDeviceImportTaskResponseSchema
>

export const UpdateWirelessGatewayResponseSchema = z.object({})

export type UpdateWirelessGatewayResponse = z.infer<typeof UpdateWirelessGatewayResponseSchema>

export const AmazonResourceNameSchema = z.string().min(1).max(1011)

export type AmazonResourceName = z.infer<typeof AmazonResourceNameSchema>

export const ClientRequestTokenSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_]+$/)
  .min(1)
  .max(64)
  .meta({
    description:
      'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
  })

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const AssociateAwsAccountWithPartnerAccountRequestSchema = z.object({
  Sidewalk: z.intersection(
    SidewalkAccountInfoSchema,
    z.any().meta({ description: 'The Sidewalk account credentials.' }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The tags to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        }),
    )
    .exactOptional(),
})

export type AssociateAwsAccountWithPartnerAccountRequest = z.infer<
  typeof AssociateAwsAccountWithPartnerAccountRequestSchema
>

export const AssociateMulticastGroupWithFuotaTaskRequestSchema = z.object({
  MulticastGroupId: MulticastGroupIdSchema,
})

export type AssociateMulticastGroupWithFuotaTaskRequest = z.infer<
  typeof AssociateMulticastGroupWithFuotaTaskRequestSchema
>

export const AssociateWirelessDeviceWithFuotaTaskRequestSchema = z.object({
  WirelessDeviceId: WirelessDeviceIdSchema,
})

export type AssociateWirelessDeviceWithFuotaTaskRequest = z.infer<
  typeof AssociateWirelessDeviceWithFuotaTaskRequestSchema
>

export const AssociateWirelessDeviceWithMulticastGroupRequestSchema = z.object({
  WirelessDeviceId: WirelessDeviceIdSchema,
})

export type AssociateWirelessDeviceWithMulticastGroupRequest = z.infer<
  typeof AssociateWirelessDeviceWithMulticastGroupRequestSchema
>

export const AssociateWirelessDeviceWithThingRequestSchema = z.object({
  ThingArn: z.intersection(
    ThingArnSchema,
    z.any().meta({ description: 'The ARN of the thing to associate with the wireless device.' }),
  ),
})

export type AssociateWirelessDeviceWithThingRequest = z.infer<
  typeof AssociateWirelessDeviceWithThingRequestSchema
>

export const AssociateWirelessGatewayWithCertificateRequestSchema = z.object({
  IotCertificateId: z.intersection(
    IotCertificateIdSchema,
    z
      .any()
      .meta({ description: 'The ID of the certificate to associate with the wireless gateway.' }),
  ),
})

export type AssociateWirelessGatewayWithCertificateRequest = z.infer<
  typeof AssociateWirelessGatewayWithCertificateRequestSchema
>

export const AssociateWirelessGatewayWithThingRequestSchema = z.object({
  ThingArn: z.intersection(
    ThingArnSchema,
    z.any().meta({ description: 'The ARN of the thing to associate with the wireless gateway.' }),
  ),
})

export type AssociateWirelessGatewayWithThingRequest = z.infer<
  typeof AssociateWirelessGatewayWithThingRequestSchema
>

export const CancelMulticastGroupSessionRequestSchema = z.object({})

export type CancelMulticastGroupSessionRequest = z.infer<
  typeof CancelMulticastGroupSessionRequestSchema
>

export const CellTowersSchema = z
  .object({
    Gsm: z
      .intersection(GsmListSchema, z.any().meta({ description: 'GSM object information.' }))
      .exactOptional(),
    Wcdma: z
      .intersection(WcdmaListSchema, z.any().meta({ description: 'WCDMA object information.' }))
      .exactOptional(),
    Tdscdma: z
      .intersection(
        TdscdmaListSchema,
        z.any().meta({ description: 'TD-SCDMA object information.' }),
      )
      .exactOptional(),
    Lte: z
      .intersection(LteListSchema, z.any().meta({ description: 'LTE object information.' }))
      .exactOptional(),
    Cdma: z
      .intersection(CdmaListSchema, z.any().meta({ description: 'CDMA object information.' }))
      .exactOptional(),
  })
  .meta({ description: 'The cell towers that were used to perform the measurements.' })

export type CellTowers = z.infer<typeof CellTowersSchema>

export const CreateDestinationRequestSchema = z.object({
  Name: z.intersection(
    DestinationNameSchema,
    z.any().meta({ description: 'The name of the new resource.' }),
  ),
  ExpressionType: z.intersection(
    ExpressionTypeSchema,
    z.any().meta({ description: 'The type of value in <code>Expression</code>.' }),
  ),
  Expression: z.intersection(
    ExpressionSchema,
    z.any().meta({ description: 'The rule name or topic rule to send messages to.' }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the new resource.' }),
    )
    .exactOptional(),
  RoleArn: z.intersection(
    RoleArnSchema,
    z.any().meta({ description: 'The ARN of the IAM Role that authorizes the destination.' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The tags to attach to the new destination. Tags are metadata that you can use to manage a resource.',
        }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
        }),
    )
    .exactOptional(),
})

export type CreateDestinationRequest = z.infer<typeof CreateDestinationRequestSchema>

export const SidewalkCreateDeviceProfileSchema = z
  .object({})
  .meta({ description: 'Sidewalk object for creating a device profile.' })

export type SidewalkCreateDeviceProfile = z.infer<typeof SidewalkCreateDeviceProfileSchema>

export const CreateDeviceProfileRequestSchema = z.object({
  Name: z
    .intersection(
      DeviceProfileNameSchema,
      z.any().meta({ description: 'The name of the new resource.' }),
    )
    .exactOptional(),
  LoRaWAN: z
    .intersection(
      LoRaWANDeviceProfileSchema,
      z
        .any()
        .meta({
          description: 'The device profile information to use to create the device profile.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The tags to attach to the new device profile. Tags are metadata that you can use to manage a resource.',
        }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
        }),
    )
    .exactOptional(),
  Sidewalk: z
    .intersection(
      SidewalkCreateDeviceProfileSchema,
      z
        .any()
        .meta({
          description: 'The Sidewalk-related information for creating the Sidewalk device profile.',
        }),
    )
    .exactOptional(),
})

export type CreateDeviceProfileRequest = z.infer<typeof CreateDeviceProfileRequestSchema>

export const LoRaWANFuotaTaskSchema = z
  .object({ RfRegion: SupportedRfRegionSchema.exactOptional() })
  .meta({ description: 'The LoRaWAN information used with a FUOTA task.' })

export type LoRaWANFuotaTask = z.infer<typeof LoRaWANFuotaTaskSchema>

export const CreateFuotaTaskRequestSchema = z.object({
  Name: FuotaTaskNameSchema.exactOptional(),
  Description: DescriptionSchema.exactOptional(),
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
  LoRaWAN: LoRaWANFuotaTaskSchema.exactOptional(),
  FirmwareUpdateImage: FirmwareUpdateImageSchema,
  FirmwareUpdateRole: FirmwareUpdateRoleSchema,
  Tags: TagListSchema.exactOptional(),
  RedundancyPercent: RedundancyPercentSchema.exactOptional(),
  FragmentSizeBytes: FragmentSizeBytesSchema.exactOptional(),
  FragmentIntervalMS: FragmentIntervalMSSchema.exactOptional(),
})

export type CreateFuotaTaskRequest = z.infer<typeof CreateFuotaTaskRequestSchema>

export const LoRaWANMulticastSchema = z
  .object({
    RfRegion: SupportedRfRegionSchema.exactOptional(),
    DlClass: DlClassSchema.exactOptional(),
  })
  .meta({ description: 'The LoRaWAN information that is to be used with the multicast group.' })

export type LoRaWANMulticast = z.infer<typeof LoRaWANMulticastSchema>

export const CreateMulticastGroupRequestSchema = z.object({
  Name: MulticastGroupNameSchema.exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the multicast group.' }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
        }),
    )
    .exactOptional(),
  LoRaWAN: LoRaWANMulticastSchema,
  Tags: TagListSchema.exactOptional(),
})

export type CreateMulticastGroupRequest = z.infer<typeof CreateMulticastGroupRequestSchema>

export const CreateNetworkAnalyzerConfigurationRequestSchema = z.object({
  Name: NetworkAnalyzerConfigurationNameSchema,
  TraceContent: TraceContentSchema.exactOptional(),
  WirelessDevices: z
    .intersection(
      WirelessDeviceListSchema,
      z
        .any()
        .meta({
          description:
            'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
        }),
    )
    .exactOptional(),
  WirelessGateways: z
    .intersection(
      WirelessGatewayListSchema,
      z
        .any()
        .meta({
          description:
            'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
        }),
    )
    .exactOptional(),
  Description: DescriptionSchema.exactOptional(),
  Tags: TagListSchema.exactOptional(),
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
})

export type CreateNetworkAnalyzerConfigurationRequest = z.infer<
  typeof CreateNetworkAnalyzerConfigurationRequestSchema
>

export const LoRaWANServiceProfileSchema = z
  .object({
    AddGwMetadata: z
      .intersection(AddGwMetadataSchema, z.any().meta({ description: 'The AddGWMetaData value.' }))
      .exactOptional(),
    DrMin: z
      .intersection(DrMinBoxSchema, z.any().meta({ description: 'The DrMin value.' }))
      .exactOptional(),
    DrMax: z
      .intersection(DrMaxBoxSchema, z.any().meta({ description: 'The DrMax value.' }))
      .exactOptional(),
    PrAllowed: z
      .intersection(
        PrAllowedSchema,
        z
          .any()
          .meta({
            description: 'The PRAllowed value that describes whether passive roaming is allowed.',
          }),
      )
      .exactOptional(),
    RaAllowed: z
      .intersection(
        RaAllowedSchema,
        z
          .any()
          .meta({
            description:
              'The RAAllowed value that describes whether roaming activation is allowed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'LoRaWANServiceProfile object.' })

export type LoRaWANServiceProfile = z.infer<typeof LoRaWANServiceProfileSchema>

export const CreateServiceProfileRequestSchema = z.object({
  Name: z
    .intersection(
      ServiceProfileNameSchema,
      z.any().meta({ description: 'The name of the new resource.' }),
    )
    .exactOptional(),
  LoRaWAN: z
    .intersection(
      LoRaWANServiceProfileSchema,
      z
        .any()
        .meta({
          description: 'The service profile information to use to create the service profile.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The tags to attach to the new service profile. Tags are metadata that you can use to manage a resource.',
        }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
        }),
    )
    .exactOptional(),
})

export type CreateServiceProfileRequest = z.infer<typeof CreateServiceProfileRequestSchema>

export const SidewalkCreateWirelessDeviceSchema = z
  .object({
    DeviceProfileId: z
      .intersection(
        DeviceProfileIdSchema,
        z.any().meta({ description: 'The ID of the Sidewalk device profile.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Sidewalk object for creating a wireless device.' })

export type SidewalkCreateWirelessDevice = z.infer<typeof SidewalkCreateWirelessDeviceSchema>

export const CreateWirelessDeviceRequestSchema = z.object({
  Type: z.intersection(
    WirelessDeviceTypeSchema,
    z.any().meta({ description: 'The wireless device type.' }),
  ),
  Name: z
    .intersection(
      WirelessDeviceNameSchema,
      z.any().meta({ description: 'The name of the new resource.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the new resource.' }),
    )
    .exactOptional(),
  DestinationName: z.intersection(
    DestinationNameSchema,
    z
      .any()
      .meta({ description: 'The name of the destination to assign to the new wireless device.' }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
        }),
    )
    .exactOptional(),
  LoRaWAN: z
    .intersection(
      LoRaWANDeviceSchema,
      z
        .any()
        .meta({
          description: 'The device configuration information to use to create the wireless device.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The tags to attach to the new wireless device. Tags are metadata that you can use to manage a resource.',
        }),
    )
    .exactOptional(),
  Positioning: z
    .intersection(
      PositioningConfigStatusSchema,
      z
        .any()
        .meta({
          description:
            'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
        }),
    )
    .exactOptional(),
  Sidewalk: z
    .intersection(
      SidewalkCreateWirelessDeviceSchema,
      z
        .any()
        .meta({
          description: 'The device configuration information to use to create the Sidewalk device.',
        }),
    )
    .exactOptional(),
})

export type CreateWirelessDeviceRequest = z.infer<typeof CreateWirelessDeviceRequestSchema>

export const CreateWirelessGatewayRequestSchema = z.object({
  Name: z
    .intersection(
      WirelessGatewayNameSchema,
      z.any().meta({ description: 'The name of the new resource.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the new resource.' }),
    )
    .exactOptional(),
  LoRaWAN: z.intersection(
    LoRaWANGatewaySchema,
    z
      .any()
      .meta({
        description: 'The gateway configuration information to use to create the wireless gateway.',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The tags to attach to the new wireless gateway. Tags are metadata that you can use to manage a resource.',
        }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
        }),
    )
    .exactOptional(),
})

export type CreateWirelessGatewayRequest = z.infer<typeof CreateWirelessGatewayRequestSchema>

export const CreateWirelessGatewayTaskDefinitionRequestSchema = z.object({
  AutoCreateTasks: z.intersection(
    AutoCreateTasksSchema,
    z
      .any()
      .meta({
        description:
          'Whether to automatically create tasks using this task definition for all gateways with the specified current version. If <code>false</code>, the task must me created by calling <code>CreateWirelessGatewayTask</code>.',
      }),
  ),
  Name: z
    .intersection(
      WirelessGatewayTaskNameSchema,
      z.any().meta({ description: 'The name of the new resource.' }),
    )
    .exactOptional(),
  Update: z
    .intersection(
      UpdateWirelessGatewayTaskCreateSchema,
      z.any().meta({ description: 'Information about the gateways to update.' }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The tags to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        }),
    )
    .exactOptional(),
})

export type CreateWirelessGatewayTaskDefinitionRequest = z.infer<
  typeof CreateWirelessGatewayTaskDefinitionRequestSchema
>

export const CreateWirelessGatewayTaskRequestSchema = z.object({
  WirelessGatewayTaskDefinitionId: z.intersection(
    WirelessGatewayTaskDefinitionIdSchema,
    z.any().meta({ description: 'The ID of the WirelessGatewayTaskDefinition.' }),
  ),
})

export type CreateWirelessGatewayTaskRequest = z.infer<
  typeof CreateWirelessGatewayTaskRequestSchema
>

export const CreationDateSchema = z.iso.datetime({ offset: true })

export type CreationDate = z.infer<typeof CreationDateSchema>

export const DeleteDestinationRequestSchema = z.object({})

export type DeleteDestinationRequest = z.infer<typeof DeleteDestinationRequestSchema>

export const DeleteDeviceProfileRequestSchema = z.object({})

export type DeleteDeviceProfileRequest = z.infer<typeof DeleteDeviceProfileRequestSchema>

export const DeleteFuotaTaskRequestSchema = z.object({})

export type DeleteFuotaTaskRequest = z.infer<typeof DeleteFuotaTaskRequestSchema>

export const DeleteMulticastGroupRequestSchema = z.object({})

export type DeleteMulticastGroupRequest = z.infer<typeof DeleteMulticastGroupRequestSchema>

export const DeleteNetworkAnalyzerConfigurationRequestSchema = z.object({})

export type DeleteNetworkAnalyzerConfigurationRequest = z.infer<
  typeof DeleteNetworkAnalyzerConfigurationRequestSchema
>

export const DeleteQueuedMessagesRequestSchema = z.object({})

export type DeleteQueuedMessagesRequest = z.infer<typeof DeleteQueuedMessagesRequestSchema>

export const DeleteServiceProfileRequestSchema = z.object({})

export type DeleteServiceProfileRequest = z.infer<typeof DeleteServiceProfileRequestSchema>

export const DeleteWirelessDeviceImportTaskRequestSchema = z.object({})

export type DeleteWirelessDeviceImportTaskRequest = z.infer<
  typeof DeleteWirelessDeviceImportTaskRequestSchema
>

export const DeleteWirelessDeviceRequestSchema = z.object({})

export type DeleteWirelessDeviceRequest = z.infer<typeof DeleteWirelessDeviceRequestSchema>

export const DeleteWirelessGatewayRequestSchema = z.object({})

export type DeleteWirelessGatewayRequest = z.infer<typeof DeleteWirelessGatewayRequestSchema>

export const DeleteWirelessGatewayTaskDefinitionRequestSchema = z.object({})

export type DeleteWirelessGatewayTaskDefinitionRequest = z.infer<
  typeof DeleteWirelessGatewayTaskDefinitionRequestSchema
>

export const DeleteWirelessGatewayTaskRequestSchema = z.object({})

export type DeleteWirelessGatewayTaskRequest = z.infer<
  typeof DeleteWirelessGatewayTaskRequestSchema
>

export const DeregisterWirelessDeviceRequestSchema = z.object({})

export type DeregisterWirelessDeviceRequest = z.infer<typeof DeregisterWirelessDeviceRequestSchema>

export const DeviceNameSchema = z.string()

export type DeviceName = z.infer<typeof DeviceNameSchema>

export const DeviceProfileTypeSchema = z.enum(['Sidewalk', 'LoRaWAN'])

export type DeviceProfileType = z.infer<typeof DeviceProfileTypeSchema>

export const PartnerAccountIdSchema = z.string().max(256)

export type PartnerAccountId = z.infer<typeof PartnerAccountIdSchema>

export const PartnerTypeSchema = z.literal('Sidewalk')

export type PartnerType = z.infer<typeof PartnerTypeSchema>

export const DisassociateAwsAccountFromPartnerAccountRequestSchema = z.object({})

export type DisassociateAwsAccountFromPartnerAccountRequest = z.infer<
  typeof DisassociateAwsAccountFromPartnerAccountRequestSchema
>

export const DisassociateMulticastGroupFromFuotaTaskRequestSchema = z.object({})

export type DisassociateMulticastGroupFromFuotaTaskRequest = z.infer<
  typeof DisassociateMulticastGroupFromFuotaTaskRequestSchema
>

export const DisassociateWirelessDeviceFromFuotaTaskRequestSchema = z.object({})

export type DisassociateWirelessDeviceFromFuotaTaskRequest = z.infer<
  typeof DisassociateWirelessDeviceFromFuotaTaskRequestSchema
>

export const DisassociateWirelessDeviceFromMulticastGroupRequestSchema = z.object({})

export type DisassociateWirelessDeviceFromMulticastGroupRequest = z.infer<
  typeof DisassociateWirelessDeviceFromMulticastGroupRequestSchema
>

export const DisassociateWirelessDeviceFromThingRequestSchema = z.object({})

export type DisassociateWirelessDeviceFromThingRequest = z.infer<
  typeof DisassociateWirelessDeviceFromThingRequestSchema
>

export const DisassociateWirelessGatewayFromCertificateRequestSchema = z.object({})

export type DisassociateWirelessGatewayFromCertificateRequest = z.infer<
  typeof DisassociateWirelessGatewayFromCertificateRequestSchema
>

export const DisassociateWirelessGatewayFromThingRequestSchema = z.object({})

export type DisassociateWirelessGatewayFromThingRequest = z.infer<
  typeof DisassociateWirelessGatewayFromThingRequestSchema
>

export const EventNotificationResourceTypeSchema = z.enum([
  'SidewalkAccount',
  'WirelessDevice',
  'WirelessGateway',
])

export type EventNotificationResourceType = z.infer<typeof EventNotificationResourceTypeSchema>

export const GetDestinationRequestSchema = z.object({})

export type GetDestinationRequest = z.infer<typeof GetDestinationRequestSchema>

export const GetDeviceProfileRequestSchema = z.object({})

export type GetDeviceProfileRequest = z.infer<typeof GetDeviceProfileRequestSchema>

export const GetEventConfigurationByResourceTypesRequestSchema = z.object({})

export type GetEventConfigurationByResourceTypesRequest = z.infer<
  typeof GetEventConfigurationByResourceTypesRequestSchema
>

export const GetFuotaTaskRequestSchema = z.object({})

export type GetFuotaTaskRequest = z.infer<typeof GetFuotaTaskRequestSchema>

export const GetLogLevelsByResourceTypesRequestSchema = z.object({})

export type GetLogLevelsByResourceTypesRequest = z.infer<
  typeof GetLogLevelsByResourceTypesRequestSchema
>

export const GetMulticastGroupRequestSchema = z.object({})

export type GetMulticastGroupRequest = z.infer<typeof GetMulticastGroupRequestSchema>

export const GetMulticastGroupSessionRequestSchema = z.object({})

export type GetMulticastGroupSessionRequest = z.infer<typeof GetMulticastGroupSessionRequestSchema>

export const GetNetworkAnalyzerConfigurationRequestSchema = z.object({})

export type GetNetworkAnalyzerConfigurationRequest = z.infer<
  typeof GetNetworkAnalyzerConfigurationRequestSchema
>

export const GetPartnerAccountRequestSchema = z.object({})

export type GetPartnerAccountRequest = z.infer<typeof GetPartnerAccountRequestSchema>

export const GetPositionConfigurationRequestSchema = z
  .object({})
  .meta({ description: 'This operation is no longer supported.', deprecated: true })

export type GetPositionConfigurationRequest = z.infer<typeof GetPositionConfigurationRequestSchema>

export const WiFiAccessPointsSchema = z.array(WiFiAccessPointSchema)

export type WiFiAccessPoints = z.infer<typeof WiFiAccessPointsSchema>

export const IpSchema = z
  .object({
    IpAddress: z.intersection(
      IPAddressSchema,
      z.any().meta({ description: 'IP address information.' }),
    ),
  })
  .meta({ description: 'IP address used for resolving device location.' })

export type Ip = z.infer<typeof IpSchema>

export const GnssSchema = z
  .object({
    Payload: z.intersection(
      GnssNavSchema,
      z
        .any()
        .meta({
          description:
            'Payload that contains the GNSS scan result, or NAV message, in hexadecimal notation.',
        }),
    ),
    CaptureTime: z
      .intersection(
        GPSTSchema,
        z
          .any()
          .meta({
            description:
              'Optional parameter that gives an estimate of the time when the GNSS scan information is taken, in seconds GPS time (GPST). If capture time is not specified, the local server time is used.',
          }),
      )
      .exactOptional(),
    CaptureTimeAccuracy: z
      .intersection(
        CaptureTimeAccuracySchema,
        z
          .any()
          .meta({
            description:
              'Optional value that gives the capture time estimate accuracy, in seconds. If capture time accuracy is not specified, default value of 300 is used.',
          }),
      )
      .exactOptional(),
    AssistPosition: z
      .intersection(
        AssistPositionSchema,
        z
          .any()
          .meta({
            description:
              'Optional assistance position information, specified using latitude and longitude values in degrees. The coordinates are inside the WGS84 reference frame.',
          }),
      )
      .exactOptional(),
    AssistAltitude: z
      .intersection(
        CoordinateSchema,
        z
          .any()
          .meta({
            description:
              'Optional assistance altitude, which is the altitude of the device at capture time, specified in meters above the WGS84 reference ellipsoid.',
          }),
      )
      .exactOptional(),
    Use2DSolver: z
      .intersection(
        Use2DSolverSchema,
        z
          .any()
          .meta({
            description:
              'Optional parameter that forces 2D solve, which modifies the positioning algorithm to a 2D solution problem. When this parameter is specified, the assistance altitude should have an accuracy of at least 10 meters.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Global navigation satellite system (GNSS) object used for positioning.' })

export type Gnss = z.infer<typeof GnssSchema>

export const GetPositionEstimateRequestSchema = z.object({
  WiFiAccessPoints: z
    .intersection(
      WiFiAccessPointsSchema,
      z
        .any()
        .meta({
          description:
            "Retrieves an estimated device position by resolving WLAN measurement data. The position is resolved using HERE's Wi-Fi based solver.",
        }),
    )
    .exactOptional(),
  CellTowers: z
    .intersection(
      CellTowersSchema,
      z
        .any()
        .meta({
          description:
            "Retrieves an estimated device position by resolving measurement data from cellular radio towers. The position is resolved using HERE's cellular-based solver.",
        }),
    )
    .exactOptional(),
  Ip: z
    .intersection(
      IpSchema,
      z
        .any()
        .meta({
          description:
            "Retrieves an estimated device position by resolving the IP address information from the device. The position is resolved using MaxMind's IP-based solver.",
        }),
    )
    .exactOptional(),
  Gnss: z
    .intersection(
      GnssSchema,
      z
        .any()
        .meta({
          description:
            'Retrieves an estimated device position by resolving the global navigation satellite system (GNSS) scan data. The position is resolved using the GNSS solver powered by LoRa Cloud.',
        }),
    )
    .exactOptional(),
  Timestamp: z
    .intersection(
      CreationDateSchema,
      z
        .any()
        .meta({
          description:
            'Optional information that specifies the time when the position information will be resolved. It uses the Unix timestamp format. If not specified, the time at which the request was received will be used.',
        }),
    )
    .exactOptional(),
})

export type GetPositionEstimateRequest = z.infer<typeof GetPositionEstimateRequestSchema>

export const GetPositionRequestSchema = z
  .object({})
  .meta({ description: 'This operation is no longer supported.', deprecated: true })

export type GetPositionRequest = z.infer<typeof GetPositionRequestSchema>

export const GetResourceEventConfigurationRequestSchema = z.object({})

export type GetResourceEventConfigurationRequest = z.infer<
  typeof GetResourceEventConfigurationRequestSchema
>

export const ResourceIdentifierSchema = z
  .string()
  .max(256)
  .meta({
    description:
      'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
  })

export type ResourceIdentifier = z.infer<typeof ResourceIdentifierSchema>

export const ResourceTypeSchema = z.string()

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const GetResourceLogLevelRequestSchema = z.object({})

export type GetResourceLogLevelRequest = z.infer<typeof GetResourceLogLevelRequestSchema>

export const GetResourcePositionRequestSchema = z.object({})

export type GetResourcePositionRequest = z.infer<typeof GetResourcePositionRequestSchema>

export const GetServiceEndpointRequestSchema = z.object({})

export type GetServiceEndpointRequest = z.infer<typeof GetServiceEndpointRequestSchema>

export const GetServiceProfileRequestSchema = z.object({})

export type GetServiceProfileRequest = z.infer<typeof GetServiceProfileRequestSchema>

export const GetWirelessDeviceImportTaskRequestSchema = z.object({})

export type GetWirelessDeviceImportTaskRequest = z.infer<
  typeof GetWirelessDeviceImportTaskRequestSchema
>

export const WirelessDeviceIdTypeSchema = z.enum([
  'WirelessDeviceId',
  'DevEui',
  'ThingName',
  'SidewalkManufacturingSn',
])

export type WirelessDeviceIdType = z.infer<typeof WirelessDeviceIdTypeSchema>

export const GetWirelessDeviceRequestSchema = z.object({})

export type GetWirelessDeviceRequest = z.infer<typeof GetWirelessDeviceRequestSchema>

export const GetWirelessDeviceStatisticsRequestSchema = z.object({})

export type GetWirelessDeviceStatisticsRequest = z.infer<
  typeof GetWirelessDeviceStatisticsRequestSchema
>

export const GetWirelessGatewayCertificateRequestSchema = z.object({})

export type GetWirelessGatewayCertificateRequest = z.infer<
  typeof GetWirelessGatewayCertificateRequestSchema
>

export const GetWirelessGatewayFirmwareInformationRequestSchema = z.object({})

export type GetWirelessGatewayFirmwareInformationRequest = z.infer<
  typeof GetWirelessGatewayFirmwareInformationRequestSchema
>

export const WirelessGatewayIdTypeSchema = z.enum(['GatewayEui', 'WirelessGatewayId', 'ThingName'])

export type WirelessGatewayIdType = z.infer<typeof WirelessGatewayIdTypeSchema>

export const GetWirelessGatewayRequestSchema = z.object({})

export type GetWirelessGatewayRequest = z.infer<typeof GetWirelessGatewayRequestSchema>

export const GetWirelessGatewayStatisticsRequestSchema = z.object({})

export type GetWirelessGatewayStatisticsRequest = z.infer<
  typeof GetWirelessGatewayStatisticsRequestSchema
>

export const GetWirelessGatewayTaskDefinitionRequestSchema = z.object({})

export type GetWirelessGatewayTaskDefinitionRequest = z.infer<
  typeof GetWirelessGatewayTaskDefinitionRequestSchema
>

export const GetWirelessGatewayTaskRequestSchema = z.object({})

export type GetWirelessGatewayTaskRequest = z.infer<typeof GetWirelessGatewayTaskRequestSchema>

export const MaxResultsSchema = z
  .int()
  .min(0)
  .max(250)
  .meta({ description: 'The maximum number of results to return in this operation.' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListDestinationsRequestSchema = z.object({})

export type ListDestinationsRequest = z.infer<typeof ListDestinationsRequestSchema>

export const ListDeviceProfilesRequestSchema = z.object({})

export type ListDeviceProfilesRequest = z.infer<typeof ListDeviceProfilesRequestSchema>

export const ListDevicesForWirelessDeviceImportTaskRequestSchema = z.object({})

export type ListDevicesForWirelessDeviceImportTaskRequest = z.infer<
  typeof ListDevicesForWirelessDeviceImportTaskRequestSchema
>

export const ListEventConfigurationsRequestSchema = z.object({})

export type ListEventConfigurationsRequest = z.infer<typeof ListEventConfigurationsRequestSchema>

export const ListFuotaTasksRequestSchema = z.object({})

export type ListFuotaTasksRequest = z.infer<typeof ListFuotaTasksRequestSchema>

export const ListMulticastGroupsByFuotaTaskRequestSchema = z.object({})

export type ListMulticastGroupsByFuotaTaskRequest = z.infer<
  typeof ListMulticastGroupsByFuotaTaskRequestSchema
>

export const ListMulticastGroupsRequestSchema = z.object({})

export type ListMulticastGroupsRequest = z.infer<typeof ListMulticastGroupsRequestSchema>

export const ListNetworkAnalyzerConfigurationsRequestSchema = z.object({})

export type ListNetworkAnalyzerConfigurationsRequest = z.infer<
  typeof ListNetworkAnalyzerConfigurationsRequestSchema
>

export const ListPartnerAccountsRequestSchema = z.object({})

export type ListPartnerAccountsRequest = z.infer<typeof ListPartnerAccountsRequestSchema>

export const ListPositionConfigurationsRequestSchema = z
  .object({})
  .meta({ description: 'This operation is no longer supported.', deprecated: true })

export type ListPositionConfigurationsRequest = z.infer<
  typeof ListPositionConfigurationsRequestSchema
>

export const ListQueuedMessagesRequestSchema = z.object({})

export type ListQueuedMessagesRequest = z.infer<typeof ListQueuedMessagesRequestSchema>

export const ListServiceProfilesRequestSchema = z.object({})

export type ListServiceProfilesRequest = z.infer<typeof ListServiceProfilesRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListWirelessDeviceImportTasksRequestSchema = z.object({})

export type ListWirelessDeviceImportTasksRequest = z.infer<
  typeof ListWirelessDeviceImportTasksRequestSchema
>

export const ListWirelessDevicesRequestSchema = z.object({})

export type ListWirelessDevicesRequest = z.infer<typeof ListWirelessDevicesRequestSchema>

export const WirelessGatewayTaskDefinitionTypeSchema = z.literal('UPDATE')

export type WirelessGatewayTaskDefinitionType = z.infer<
  typeof WirelessGatewayTaskDefinitionTypeSchema
>

export const ListWirelessGatewayTaskDefinitionsRequestSchema = z.object({})

export type ListWirelessGatewayTaskDefinitionsRequest = z.infer<
  typeof ListWirelessGatewayTaskDefinitionsRequestSchema
>

export const ListWirelessGatewaysRequestSchema = z.object({})

export type ListWirelessGatewaysRequest = z.infer<typeof ListWirelessGatewaysRequestSchema>

export const LoRaWANStartFuotaTaskSchema = z
  .object({ StartTime: StartTimeSchema.exactOptional() })
  .meta({ description: 'The LoRaWAN information used to start a FUOTA task.' })

export type LoRaWANStartFuotaTask = z.infer<typeof LoRaWANStartFuotaTaskSchema>

export const LoRaWANUpdateDeviceSchema = z
  .object({
    DeviceProfileId: z
      .intersection(
        DeviceProfileIdSchema,
        z.any().meta({ description: 'The ID of the device profile for the wireless device.' }),
      )
      .exactOptional(),
    ServiceProfileId: z
      .intersection(
        ServiceProfileIdSchema,
        z.any().meta({ description: 'The ID of the service profile.' }),
      )
      .exactOptional(),
    AbpV1_1: z
      .intersection(
        UpdateAbpV11Schema,
        z.any().meta({ description: 'ABP device object for update APIs for v1.1' }),
      )
      .exactOptional(),
    AbpV1_0_x: z
      .intersection(
        UpdateAbpV10XSchema,
        z.any().meta({ description: 'ABP device object for update APIs for v1.0.x' }),
      )
      .exactOptional(),
    FPorts: z
      .intersection(
        UpdateFPortsSchema,
        z
          .any()
          .meta({ description: 'FPorts object for the positioning information of the device.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'LoRaWAN object for update functions.' })

export type LoRaWANUpdateDevice = z.infer<typeof LoRaWANUpdateDeviceSchema>

export const MulticastWirelessMetadataSchema = z
  .object({ LoRaWAN: LoRaWANMulticastMetadataSchema.exactOptional() })
  .meta({ description: 'Wireless metadata that is to be sent to multicast group.' })

export type MulticastWirelessMetadata = z.infer<typeof MulticastWirelessMetadataSchema>

export const PayloadDataSchema = z
  .string()
  .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
  .max(2048)
  .meta({ description: 'The binary to be sent to the end device, encoded in base64.' })

export type PayloadData = z.infer<typeof PayloadDataSchema>

export const PositionSolverConfigurationsSchema = z
  .object({
    SemtechGnss: z
      .intersection(
        SemtechGnssConfigurationSchema,
        z.any().meta({ description: 'The Semtech GNSS solver configuration object.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The wrapper for position solver configurations.' })

export type PositionSolverConfigurations = z.infer<typeof PositionSolverConfigurationsSchema>

export const PutPositionConfigurationRequestSchema = z
  .object({
    Solvers: z
      .intersection(
        PositionSolverConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              'The positioning solvers used to update the position configuration of the resource.',
          }),
      )
      .exactOptional(),
    Destination: z
      .intersection(
        DestinationNameSchema,
        z
          .any()
          .meta({
            description:
              "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'This operation is no longer supported.', deprecated: true })

export type PutPositionConfigurationRequest = z.infer<typeof PutPositionConfigurationRequestSchema>

export const PutResourceLogLevelRequestSchema = z.object({ LogLevel: LogLevelSchema })

export type PutResourceLogLevelRequest = z.infer<typeof PutResourceLogLevelRequestSchema>

export const QueryStringSchema = z
  .string()
  .max(4096)
  .meta({
    description:
      'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
  })

export type QueryString = z.infer<typeof QueryStringSchema>

export const ResetAllResourceLogLevelsRequestSchema = z.object({})

export type ResetAllResourceLogLevelsRequest = z.infer<
  typeof ResetAllResourceLogLevelsRequestSchema
>

export const ResetResourceLogLevelRequestSchema = z.object({})

export type ResetResourceLogLevelRequest = z.infer<typeof ResetResourceLogLevelRequestSchema>

export const SendDataToMulticastGroupRequestSchema = z.object({
  PayloadData: PayloadDataSchema,
  WirelessMetadata: MulticastWirelessMetadataSchema,
})

export type SendDataToMulticastGroupRequest = z.infer<typeof SendDataToMulticastGroupRequestSchema>

export const WirelessMetadataSchema = z
  .object({
    LoRaWAN: z
      .intersection(
        LoRaWANSendDataToDeviceSchema,
        z.any().meta({ description: 'LoRaWAN device info.' }),
      )
      .exactOptional(),
    Sidewalk: z
      .intersection(
        SidewalkSendDataToDeviceSchema,
        z.any().meta({ description: 'The Sidewalk account credentials.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'WirelessMetadata object.' })

export type WirelessMetadata = z.infer<typeof WirelessMetadataSchema>

export const SendDataToWirelessDeviceRequestSchema = z.object({
  TransmitMode: z.intersection(
    TransmitModeSchema,
    z
      .any()
      .meta({
        description:
          'The transmit mode to use to send data to the wireless device. Can be: <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
      }),
  ),
  PayloadData: PayloadDataSchema,
  WirelessMetadata: z
    .intersection(
      WirelessMetadataSchema,
      z.any().meta({ description: 'Metadata about the message request.' }),
    )
    .exactOptional(),
})

export type SendDataToWirelessDeviceRequest = z.infer<typeof SendDataToWirelessDeviceRequestSchema>

export const SidewalkSingleStartImportInfoSchema = z
  .object({
    SidewalkManufacturingSn: z
      .intersection(
        SidewalkManufacturingSnSchema,
        z
          .any()
          .meta({
            description:
              'The Sidewalk manufacturing serial number (SMSN) of the device added to the import task.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about an import task created for an individual Sidewalk device.',
  })

export type SidewalkSingleStartImportInfo = z.infer<typeof SidewalkSingleStartImportInfoSchema>

export const SidewalkStartImportInfoSchema = z
  .object({
    DeviceCreationFile: z
      .intersection(
        DeviceCreationFileSchema,
        z
          .any()
          .meta({
            description:
              "The CSV file contained in an S3 bucket that's used for adding devices to an import task.",
          }),
      )
      .exactOptional(),
    Role: z
      .intersection(
        RoleSchema,
        z
          .any()
          .meta({
            description:
              'The IAM role that allows AWS IoT Wireless to access the CSV file in the S3 bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an import task created for bulk provisioning.' })

export type SidewalkStartImportInfo = z.infer<typeof SidewalkStartImportInfoSchema>

export const SidewalkUpdateAccountSchema = z
  .object({
    AppServerPrivateKey: z
      .intersection(
        AppServerPrivateKeySchema,
        z.any().meta({ description: 'The new Sidewalk application server private key.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Sidewalk update.' })

export type SidewalkUpdateAccount = z.infer<typeof SidewalkUpdateAccountSchema>

export const SidewalkUpdateImportInfoSchema = z
  .object({
    DeviceCreationFile: z
      .intersection(
        DeviceCreationFileSchema,
        z
          .any()
          .meta({
            description:
              "The CSV file contained in an S3 bucket that's used for appending devices to an existing import task.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Sidewalk object information for updating an import task.' })

export type SidewalkUpdateImportInfo = z.infer<typeof SidewalkUpdateImportInfoSchema>

export const StartBulkAssociateWirelessDeviceWithMulticastGroupRequestSchema = z.object({
  QueryString: QueryStringSchema.exactOptional(),
  Tags: TagListSchema.exactOptional(),
})

export type StartBulkAssociateWirelessDeviceWithMulticastGroupRequest = z.infer<
  typeof StartBulkAssociateWirelessDeviceWithMulticastGroupRequestSchema
>

export const StartBulkDisassociateWirelessDeviceFromMulticastGroupRequestSchema = z.object({
  QueryString: QueryStringSchema.exactOptional(),
  Tags: TagListSchema.exactOptional(),
})

export type StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest = z.infer<
  typeof StartBulkDisassociateWirelessDeviceFromMulticastGroupRequestSchema
>

export const StartFuotaTaskRequestSchema = z.object({
  LoRaWAN: LoRaWANStartFuotaTaskSchema.exactOptional(),
})

export type StartFuotaTaskRequest = z.infer<typeof StartFuotaTaskRequestSchema>

export const StartMulticastGroupSessionRequestSchema = z.object({
  LoRaWAN: LoRaWANMulticastSessionSchema,
})

export type StartMulticastGroupSessionRequest = z.infer<
  typeof StartMulticastGroupSessionRequestSchema
>

export const StartSingleWirelessDeviceImportTaskRequestSchema = z.object({
  DestinationName: z.intersection(
    DestinationNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the Sidewalk destination that describes the IoT rule to route messages from the device in the import task that will be onboarded to AWS IoT Wireless.',
      }),
  ),
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
  DeviceName: z
    .intersection(
      DeviceNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the wireless device for which an import task is being started.',
        }),
    )
    .exactOptional(),
  Tags: TagListSchema.exactOptional(),
  Sidewalk: z.intersection(
    SidewalkSingleStartImportInfoSchema,
    z
      .any()
      .meta({
        description: 'The Sidewalk-related parameters for importing a single wireless device.',
      }),
  ),
})

export type StartSingleWirelessDeviceImportTaskRequest = z.infer<
  typeof StartSingleWirelessDeviceImportTaskRequestSchema
>

export const StartWirelessDeviceImportTaskRequestSchema = z.object({
  DestinationName: z.intersection(
    DestinationNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the Sidewalk destination that describes the IoT rule to route messages from the devices in the import task that are onboarded to AWS IoT Wireless.',
      }),
  ),
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
  Tags: TagListSchema.exactOptional(),
  Sidewalk: z.intersection(
    SidewalkStartImportInfoSchema,
    z
      .any()
      .meta({
        description:
          'The Sidewalk-related parameters for importing wireless devices that need to be provisioned in bulk.',
      }),
  ),
})

export type StartWirelessDeviceImportTaskRequest = z.infer<
  typeof StartWirelessDeviceImportTaskRequestSchema
>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          'Adds to or modifies the tags of the given resource. Tags are metadata that you can use to manage a resource.',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TestWirelessDeviceRequestSchema = z.object({})

export type TestWirelessDeviceRequest = z.infer<typeof TestWirelessDeviceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateDestinationRequestSchema = z.object({
  ExpressionType: z
    .intersection(
      ExpressionTypeSchema,
      z.any().meta({ description: 'The type of value in <code>Expression</code>.' }),
    )
    .exactOptional(),
  Expression: z
    .intersection(
      ExpressionSchema,
      z.any().meta({ description: 'The new rule name or topic rule to send messages to.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A new description of the resource.' }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z.any().meta({ description: 'The ARN of the IAM Role that authorizes the destination.' }),
    )
    .exactOptional(),
})

export type UpdateDestinationRequest = z.infer<typeof UpdateDestinationRequestSchema>

export const UpdateEventConfigurationByResourceTypesRequestSchema = z.object({
  DeviceRegistrationState: z
    .intersection(
      DeviceRegistrationStateResourceTypeEventConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Device registration state resource type event configuration object for enabling and disabling wireless gateway topic.',
        }),
    )
    .exactOptional(),
  Proximity: z
    .intersection(
      ProximityResourceTypeEventConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Proximity resource type event configuration object for enabling and disabling wireless gateway topic.',
        }),
    )
    .exactOptional(),
  Join: z
    .intersection(
      JoinResourceTypeEventConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Join resource type event configuration object for enabling and disabling wireless device topic.',
        }),
    )
    .exactOptional(),
  ConnectionStatus: z
    .intersection(
      ConnectionStatusResourceTypeEventConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Connection status resource type event configuration object for enabling and disabling wireless gateway topic.',
        }),
    )
    .exactOptional(),
  MessageDeliveryStatus: z
    .intersection(
      MessageDeliveryStatusResourceTypeEventConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Message delivery status resource type event configuration object for enabling and disabling wireless device topic.',
        }),
    )
    .exactOptional(),
})

export type UpdateEventConfigurationByResourceTypesRequest = z.infer<
  typeof UpdateEventConfigurationByResourceTypesRequestSchema
>

export const UpdateFuotaTaskRequestSchema = z.object({
  Name: FuotaTaskNameSchema.exactOptional(),
  Description: DescriptionSchema.exactOptional(),
  LoRaWAN: LoRaWANFuotaTaskSchema.exactOptional(),
  FirmwareUpdateImage: FirmwareUpdateImageSchema.exactOptional(),
  FirmwareUpdateRole: FirmwareUpdateRoleSchema.exactOptional(),
  RedundancyPercent: RedundancyPercentSchema.exactOptional(),
  FragmentSizeBytes: FragmentSizeBytesSchema.exactOptional(),
  FragmentIntervalMS: FragmentIntervalMSSchema.exactOptional(),
})

export type UpdateFuotaTaskRequest = z.infer<typeof UpdateFuotaTaskRequestSchema>

export const UpdateLogLevelsByResourceTypesRequestSchema = z.object({
  DefaultLogLevel: LogLevelSchema.exactOptional(),
  WirelessDeviceLogOptions: WirelessDeviceLogOptionListSchema.exactOptional(),
  WirelessGatewayLogOptions: WirelessGatewayLogOptionListSchema.exactOptional(),
})

export type UpdateLogLevelsByResourceTypesRequest = z.infer<
  typeof UpdateLogLevelsByResourceTypesRequestSchema
>

export const UpdateMulticastGroupRequestSchema = z.object({
  Name: MulticastGroupNameSchema.exactOptional(),
  Description: DescriptionSchema.exactOptional(),
  LoRaWAN: LoRaWANMulticastSchema.exactOptional(),
})

export type UpdateMulticastGroupRequest = z.infer<typeof UpdateMulticastGroupRequestSchema>

export const UpdateNetworkAnalyzerConfigurationRequestSchema = z.object({
  TraceContent: TraceContentSchema.exactOptional(),
  WirelessDevicesToAdd: z
    .intersection(
      WirelessDeviceListSchema,
      z
        .any()
        .meta({
          description:
            'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
        }),
    )
    .exactOptional(),
  WirelessDevicesToRemove: z
    .intersection(
      WirelessDeviceListSchema,
      z
        .any()
        .meta({
          description:
            'Wireless device resources to remove from the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resources to remove in the input array.',
        }),
    )
    .exactOptional(),
  WirelessGatewaysToAdd: z
    .intersection(
      WirelessGatewayListSchema,
      z
        .any()
        .meta({
          description:
            'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
        }),
    )
    .exactOptional(),
  WirelessGatewaysToRemove: z
    .intersection(
      WirelessGatewayListSchema,
      z
        .any()
        .meta({
          description:
            'Wireless gateway resources to remove from the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resources to remove in the input array.',
        }),
    )
    .exactOptional(),
  Description: DescriptionSchema.exactOptional(),
})

export type UpdateNetworkAnalyzerConfigurationRequest = z.infer<
  typeof UpdateNetworkAnalyzerConfigurationRequestSchema
>

export const UpdatePartnerAccountRequestSchema = z.object({
  Sidewalk: z.intersection(
    SidewalkUpdateAccountSchema,
    z.any().meta({ description: 'The Sidewalk account credentials.' }),
  ),
})

export type UpdatePartnerAccountRequest = z.infer<typeof UpdatePartnerAccountRequestSchema>

export const UpdatePositionRequestSchema = z
  .object({
    Position: z.intersection(
      PositionCoordinateSchema,
      z.any().meta({ description: 'The position information of the resource.' }),
    ),
  })
  .meta({ description: 'This operation is no longer supported.', deprecated: true })

export type UpdatePositionRequest = z.infer<typeof UpdatePositionRequestSchema>

export const UpdateResourceEventConfigurationRequestSchema = z.object({
  DeviceRegistrationState: z
    .intersection(
      DeviceRegistrationStateEventConfigurationSchema,
      z.any().meta({ description: 'Event configuration for the device registration state event.' }),
    )
    .exactOptional(),
  Proximity: z
    .intersection(
      ProximityEventConfigurationSchema,
      z.any().meta({ description: 'Event configuration for the proximity event.' }),
    )
    .exactOptional(),
  Join: z
    .intersection(
      JoinEventConfigurationSchema,
      z.any().meta({ description: 'Event configuration for the join event.' }),
    )
    .exactOptional(),
  ConnectionStatus: z
    .intersection(
      ConnectionStatusEventConfigurationSchema,
      z.any().meta({ description: 'Event configuration for the connection status event.' }),
    )
    .exactOptional(),
  MessageDeliveryStatus: z
    .intersection(
      MessageDeliveryStatusEventConfigurationSchema,
      z.any().meta({ description: 'Event configuration for the message delivery status event.' }),
    )
    .exactOptional(),
})

export type UpdateResourceEventConfigurationRequest = z.infer<
  typeof UpdateResourceEventConfigurationRequestSchema
>

export const UpdateResourcePositionRequestSchema = z.object({
  GeoJsonPayload: z
    .intersection(
      GeoJsonPayloadSchema,
      z
        .any()
        .meta({
          description:
            'The position information of the resource, displayed as a JSON payload. The payload uses the GeoJSON format, which a format that\'s used to encode geographic data structures. For more information, see <a href="https://geojson.org/">GeoJSON</a>.',
        }),
    )
    .exactOptional(),
})

export type UpdateResourcePositionRequest = z.infer<typeof UpdateResourcePositionRequestSchema>

export const UpdateWirelessDeviceImportTaskRequestSchema = z.object({
  Sidewalk: z.intersection(
    SidewalkUpdateImportInfoSchema,
    z
      .any()
      .meta({ description: 'The Sidewalk-related parameters of the import task to be updated.' }),
  ),
})

export type UpdateWirelessDeviceImportTaskRequest = z.infer<
  typeof UpdateWirelessDeviceImportTaskRequestSchema
>

export const UpdateWirelessDeviceRequestSchema = z.object({
  DestinationName: z
    .intersection(
      DestinationNameSchema,
      z.any().meta({ description: 'The name of the new destination for the device.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      WirelessDeviceNameSchema,
      z.any().meta({ description: 'The new name of the resource.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A new description of the resource.' }),
    )
    .exactOptional(),
  LoRaWAN: z
    .intersection(
      LoRaWANUpdateDeviceSchema,
      z.any().meta({ description: "The updated wireless device's configuration." }),
    )
    .exactOptional(),
  Positioning: z
    .intersection(
      PositioningConfigStatusSchema,
      z
        .any()
        .meta({
          description:
            'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
        }),
    )
    .exactOptional(),
})

export type UpdateWirelessDeviceRequest = z.infer<typeof UpdateWirelessDeviceRequestSchema>

export const UpdateWirelessGatewayRequestSchema = z.object({
  Name: z
    .intersection(
      WirelessGatewayNameSchema,
      z.any().meta({ description: 'The new name of the resource.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A new description of the resource.' }),
    )
    .exactOptional(),
  JoinEuiFilters: JoinEuiFiltersSchema.exactOptional(),
  NetIdFilters: NetIdFiltersSchema.exactOptional(),
  MaxEirp: z
    .intersection(GatewayMaxEirpSchema, z.any().meta({ description: 'The MaxEIRP value.' }))
    .exactOptional(),
})

export type UpdateWirelessGatewayRequest = z.infer<typeof UpdateWirelessGatewayRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getPartnerAccountsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().max(4096).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(250),
      )
      .meta({ description: 'The maximum number of results to return in this operation.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListPartnerAccountsResponseSchema,
})

export const postPartnerAccountsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Sidewalk: z
      .object({
        AmazonId: z
          .intersection(AmazonIdSchema, z.any().meta({ description: 'The Sidewalk Amazon ID.' }))
          .exactOptional(),
        AppServerPrivateKey: z
          .intersection(
            AppServerPrivateKeySchema,
            z.any().meta({ description: 'The Sidewalk application server private key.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information about a Sidewalk account.' }),
    ClientRequestToken: z
      .string()
      .regex(/^[a-zA-Z0-9-_]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
      })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .min(0)
      .max(200)
      .meta({
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      })
      .exactOptional(),
  }),
  response: AssociateAwsAccountWithPartnerAccountResponseSchema,
})

export const getPartnerAccountsPartnerAccountIdPartnerTypeHandler = defineHandler({
  param: z.object({ PartnerAccountId: z.string().max(256) }),
  query: z.object({ partnerType: z.literal('Sidewalk') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetPartnerAccountResponseSchema,
})

export const deletePartnerAccountsPartnerAccountIdPartnerTypeHandler = defineHandler({
  param: z.object({ PartnerAccountId: z.string().max(256) }),
  query: z.object({ partnerType: z.literal('Sidewalk') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DisassociateAwsAccountFromPartnerAccountResponseSchema,
})

export const patchPartnerAccountsPartnerAccountIdPartnerTypeHandler = defineHandler({
  param: z.object({ PartnerAccountId: z.string().max(256) }),
  query: z.object({ partnerType: z.literal('Sidewalk') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Sidewalk: z
      .object({
        AppServerPrivateKey: z
          .intersection(
            AppServerPrivateKeySchema,
            z.any().meta({ description: 'The new Sidewalk application server private key.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Sidewalk update.' }),
  }),
  response: UpdatePartnerAccountResponseSchema,
})

export const putFuotaTasksIdMulticastGroupHandler = defineHandler({
  param: z.object({ Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    MulticastGroupId: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
  }),
  response: AssociateMulticastGroupWithFuotaTaskResponseSchema,
})

export const putFuotaTasksIdWirelessDeviceHandler = defineHandler({
  param: z.object({ Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    WirelessDeviceId: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
  }),
  response: AssociateWirelessDeviceWithFuotaTaskResponseSchema,
})

export const getFuotaTasksHandler = defineHandler({
  query: z.object({
    nextToken: z.string().max(4096).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(250),
      )
      .meta({ description: 'The maximum number of results to return in this operation.' })
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListFuotaTasksResponseSchema,
})

export const postFuotaTasksHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z.string().max(256).meta({ description: 'The name of a FUOTA task.' }).exactOptional(),
    Description: z
      .string()
      .max(2048)
      .meta({ description: 'The description of the new resource.' })
      .exactOptional(),
    ClientRequestToken: z
      .string()
      .regex(/^[a-zA-Z0-9-_]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
      })
      .exactOptional(),
    LoRaWAN: z
      .object({ RfRegion: SupportedRfRegionSchema.exactOptional() })
      .meta({ description: 'The LoRaWAN information used with a FUOTA task.' })
      .exactOptional(),
    FirmwareUpdateImage: z
      .string()
      .min(1)
      .max(4096)
      .meta({
        description:
          'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
      }),
    FirmwareUpdateRole: z
      .string()
      .min(1)
      .max(2048)
      .meta({ description: 'The firmware update role that is to be used with a FUOTA task.' }),
    Tags: z
      .array(TagSchema)
      .min(0)
      .max(200)
      .meta({
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      })
      .exactOptional(),
    RedundancyPercent: z
      .int()
      .min(0)
      .max(100)
      .meta({
        description:
          'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
      })
      .exactOptional(),
    FragmentSizeBytes: z
      .int()
      .min(1)
      .meta({
        description:
          'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
      })
      .exactOptional(),
    FragmentIntervalMS: z
      .int()
      .min(1)
      .meta({
        description:
          "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
      })
      .exactOptional(),
  }),
  response: CreateFuotaTaskResponseSchema,
})

export const getFuotaTasksIdHandler = defineHandler({
  param: z.object({ Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetFuotaTaskResponseSchema,
})

export const putFuotaTasksIdHandler = defineHandler({
  param: z.object({ Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    LoRaWAN: z
      .object({ StartTime: StartTimeSchema.exactOptional() })
      .meta({ description: 'The LoRaWAN information used to start a FUOTA task.' })
      .exactOptional(),
  }),
  response: StartFuotaTaskResponseSchema,
})

export const deleteFuotaTasksIdHandler = defineHandler({
  param: z.object({ Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteFuotaTaskResponseSchema,
})

export const patchFuotaTasksIdHandler = defineHandler({
  param: z.object({ Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z.string().max(256).meta({ description: 'The name of a FUOTA task.' }).exactOptional(),
    Description: z
      .string()
      .max(2048)
      .meta({ description: 'The description of the new resource.' })
      .exactOptional(),
    LoRaWAN: z
      .object({ RfRegion: SupportedRfRegionSchema.exactOptional() })
      .meta({ description: 'The LoRaWAN information used with a FUOTA task.' })
      .exactOptional(),
    FirmwareUpdateImage: z
      .string()
      .min(1)
      .max(4096)
      .meta({
        description:
          'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
      })
      .exactOptional(),
    FirmwareUpdateRole: z
      .string()
      .min(1)
      .max(2048)
      .meta({ description: 'The firmware update role that is to be used with a FUOTA task.' })
      .exactOptional(),
    RedundancyPercent: z
      .int()
      .min(0)
      .max(100)
      .meta({
        description:
          'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
      })
      .exactOptional(),
    FragmentSizeBytes: z
      .int()
      .min(1)
      .meta({
        description:
          'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
      })
      .exactOptional(),
    FragmentIntervalMS: z
      .int()
      .min(1)
      .meta({
        description:
          "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
      })
      .exactOptional(),
  }),
  response: UpdateFuotaTaskResponseSchema,
})

export const deleteFuotaTasksIdMulticastGroupsMulticastGroupIdHandler = defineHandler({
  param: z.object({
    Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }),
    MulticastGroupId: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DisassociateMulticastGroupFromFuotaTaskResponseSchema,
})

export const deleteFuotaTasksIdWirelessDevicesWirelessDeviceIdHandler = defineHandler({
  param: z.object({
    Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }),
    WirelessDeviceId: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DisassociateWirelessDeviceFromFuotaTaskResponseSchema,
})

export const getFuotaTasksIdMulticastGroupsHandler = defineHandler({
  param: z.object({ Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }) }),
  query: z.object({
    nextToken: z.string().max(4096).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(250),
      )
      .meta({ description: 'The maximum number of results to return in this operation.' })
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListMulticastGroupsByFuotaTaskResponseSchema,
})

export const putMulticastGroupsIdWirelessDeviceHandler = defineHandler({
  param: z.object({
    Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    WirelessDeviceId: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
  }),
  response: AssociateWirelessDeviceWithMulticastGroupResponseSchema,
})

export const getMulticastGroupsIdSessionHandler = defineHandler({
  param: z.object({
    Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetMulticastGroupSessionResponseSchema,
})

export const putMulticastGroupsIdSessionHandler = defineHandler({
  param: z.object({
    Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    LoRaWAN: z
      .object({
        DlDr: DlDrSchema.exactOptional(),
        DlFreq: DlFreqSchema.exactOptional(),
        SessionStartTime: SessionStartTimeTimestampSchema.exactOptional(),
        SessionTimeout: SessionTimeoutSchema.exactOptional(),
        PingSlotPeriod: z
          .intersection(
            PingSlotPeriodSchema,
            z.any().meta({ description: 'The PingSlotPeriod value.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The LoRaWAN information used with the multicast session.' }),
  }),
  response: StartMulticastGroupSessionResponseSchema,
})

export const deleteMulticastGroupsIdSessionHandler = defineHandler({
  param: z.object({
    Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: CancelMulticastGroupSessionResponseSchema,
})

export const getMulticastGroupsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().max(4096).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(250),
      )
      .meta({ description: 'The maximum number of results to return in this operation.' })
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListMulticastGroupsResponseSchema,
})

export const postMulticastGroupsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .max(256)
      .meta({ description: 'The name of the multicast group.' })
      .exactOptional(),
    Description: z
      .string()
      .max(2048)
      .meta({ description: 'The description of the new resource.' })
      .exactOptional(),
    ClientRequestToken: z
      .string()
      .regex(/^[a-zA-Z0-9-_]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
      })
      .exactOptional(),
    LoRaWAN: z
      .object({
        RfRegion: SupportedRfRegionSchema.exactOptional(),
        DlClass: DlClassSchema.exactOptional(),
      })
      .meta({
        description: 'The LoRaWAN information that is to be used with the multicast group.',
      }),
    Tags: z
      .array(TagSchema)
      .min(0)
      .max(200)
      .meta({
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      })
      .exactOptional(),
  }),
  response: CreateMulticastGroupResponseSchema,
})

export const getMulticastGroupsIdHandler = defineHandler({
  param: z.object({
    Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetMulticastGroupResponseSchema,
})

export const deleteMulticastGroupsIdHandler = defineHandler({
  param: z.object({
    Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteMulticastGroupResponseSchema,
})

export const patchMulticastGroupsIdHandler = defineHandler({
  param: z.object({
    Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .max(256)
      .meta({ description: 'The name of the multicast group.' })
      .exactOptional(),
    Description: z
      .string()
      .max(2048)
      .meta({ description: 'The description of the new resource.' })
      .exactOptional(),
    LoRaWAN: z
      .object({
        RfRegion: SupportedRfRegionSchema.exactOptional(),
        DlClass: DlClassSchema.exactOptional(),
      })
      .meta({ description: 'The LoRaWAN information that is to be used with the multicast group.' })
      .exactOptional(),
  }),
  response: UpdateMulticastGroupResponseSchema,
})

export const deleteMulticastGroupsIdWirelessDevicesWirelessDeviceIdHandler = defineHandler({
  param: z.object({
    Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
    WirelessDeviceId: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DisassociateWirelessDeviceFromMulticastGroupResponseSchema,
})

export const postMulticastGroupsIdDataHandler = defineHandler({
  param: z.object({
    Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    PayloadData: z
      .string()
      .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
      .max(2048)
      .meta({ description: 'The binary to be sent to the end device, encoded in base64.' }),
    WirelessMetadata: z
      .object({ LoRaWAN: LoRaWANMulticastMetadataSchema.exactOptional() })
      .meta({ description: 'Wireless metadata that is to be sent to multicast group.' }),
  }),
  response: SendDataToMulticastGroupResponseSchema,
})

export const postMulticastGroupsIdBulkHandler = defineHandler({
  param: z.object({
    Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    QueryString: z
      .string()
      .max(4096)
      .meta({
        description:
          'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
      })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .min(0)
      .max(200)
      .meta({
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      })
      .exactOptional(),
  }),
  response: StartBulkDisassociateWirelessDeviceFromMulticastGroupResponseSchema,
})

export const patchMulticastGroupsIdBulkHandler = defineHandler({
  param: z.object({
    Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    QueryString: z
      .string()
      .max(4096)
      .meta({
        description:
          'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
      })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .min(0)
      .max(200)
      .meta({
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      })
      .exactOptional(),
  }),
  response: StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema,
})

export const putWirelessDevicesIdThingHandler = defineHandler({
  param: z.object({
    Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ThingArn: z
      .string()
      .meta({ description: 'The ARN of the thing to associate with the wireless device.' }),
  }),
  response: AssociateWirelessDeviceWithThingResponseSchema,
})

export const deleteWirelessDevicesIdThingHandler = defineHandler({
  param: z.object({
    Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DisassociateWirelessDeviceFromThingResponseSchema,
})

export const getWirelessDevicesHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(250),
      )
      .meta({ description: 'The maximum number of results to return in this operation.' })
      .exactOptional(),
    nextToken: z.string().max(4096).exactOptional(),
    destinationName: z
      .string()
      .regex(/[a-zA-Z0-9-_]+/)
      .max(128)
      .exactOptional(),
    deviceProfileId: z.string().max(256).exactOptional(),
    serviceProfileId: z.string().max(256).exactOptional(),
    wirelessDeviceType: z.enum(['Sidewalk', 'LoRaWAN']).exactOptional(),
    fuotaTaskId: z
      .string()
      .max(256)
      .meta({ description: 'The ID of a FUOTA task.' })
      .exactOptional(),
    multicastGroupId: z
      .string()
      .max(256)
      .meta({ description: 'The ID of the multicast group.' })
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListWirelessDevicesResponseSchema,
})

export const postWirelessDevicesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Type: z.enum(['Sidewalk', 'LoRaWAN']).meta({ description: 'The wireless device type.' }),
    Name: z
      .string()
      .max(256)
      .meta({ description: 'The name of the new resource.' })
      .exactOptional(),
    Description: z
      .string()
      .max(2048)
      .meta({ description: 'The description of the new resource.' })
      .exactOptional(),
    DestinationName: z
      .string()
      .regex(/[a-zA-Z0-9-_]+/)
      .max(128)
      .meta({ description: 'The name of the destination to assign to the new wireless device.' }),
    ClientRequestToken: z
      .string()
      .regex(/^[a-zA-Z0-9-_]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
      })
      .exactOptional(),
    LoRaWAN: z
      .object({
        DevEui: z
          .intersection(DevEuiSchema, z.any().meta({ description: 'The DevEUI value.' }))
          .exactOptional(),
        DeviceProfileId: z
          .intersection(
            DeviceProfileIdSchema,
            z
              .any()
              .meta({ description: 'The ID of the device profile for the new wireless device.' }),
          )
          .exactOptional(),
        ServiceProfileId: z
          .intersection(
            ServiceProfileIdSchema,
            z.any().meta({ description: 'The ID of the service profile.' }),
          )
          .exactOptional(),
        OtaaV1_1: z
          .intersection(
            OtaaV11Schema,
            z.any().meta({ description: 'OTAA device object for v1.1 for create APIs' }),
          )
          .exactOptional(),
        OtaaV1_0_x: z
          .intersection(
            OtaaV10XSchema,
            z.any().meta({ description: 'OTAA device object for create APIs for v1.0.x' }),
          )
          .exactOptional(),
        AbpV1_1: z
          .intersection(
            AbpV11Schema,
            z.any().meta({ description: 'ABP device object for create APIs for v1.1' }),
          )
          .exactOptional(),
        AbpV1_0_x: z
          .intersection(
            AbpV10XSchema,
            z.any().meta({ description: 'LoRaWAN object for create APIs' }),
          )
          .exactOptional(),
        FPorts: FPortsSchema.exactOptional(),
      })
      .meta({ description: 'LoRaWAN object for create functions.' })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .min(0)
      .max(200)
      .meta({
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      })
      .exactOptional(),
    Positioning: z
      .enum(['Enabled', 'Disabled'])
      .meta({
        description:
          'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
      })
      .exactOptional(),
    Sidewalk: z
      .object({
        DeviceProfileId: z
          .intersection(
            DeviceProfileIdSchema,
            z.any().meta({ description: 'The ID of the Sidewalk device profile.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Sidewalk object for creating a wireless device.' })
      .exactOptional(),
  }),
  response: CreateWirelessDeviceResponseSchema,
})

export const deleteWirelessDevicesIdDataMessageIdHandler = defineHandler({
  param: z.object({
    Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
  }),
  query: z.object({
    messageId: z.string(),
    WirelessDeviceType: z.enum(['Sidewalk', 'LoRaWAN']).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteQueuedMessagesResponseSchema,
})

export const deleteWirelessDevicesIdHandler = defineHandler({
  param: z.object({
    Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteWirelessDeviceResponseSchema,
})

export const patchWirelessDevicesIdHandler = defineHandler({
  param: z.object({
    Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    DestinationName: z
      .string()
      .regex(/[a-zA-Z0-9-_]+/)
      .max(128)
      .meta({ description: 'The name of the new destination for the device.' })
      .exactOptional(),
    Name: z
      .string()
      .max(256)
      .meta({ description: 'The new name of the resource.' })
      .exactOptional(),
    Description: z
      .string()
      .max(2048)
      .meta({ description: 'The description of the new resource.' })
      .exactOptional(),
    LoRaWAN: z
      .object({
        DeviceProfileId: z
          .intersection(
            DeviceProfileIdSchema,
            z.any().meta({ description: 'The ID of the device profile for the wireless device.' }),
          )
          .exactOptional(),
        ServiceProfileId: z
          .intersection(
            ServiceProfileIdSchema,
            z.any().meta({ description: 'The ID of the service profile.' }),
          )
          .exactOptional(),
        AbpV1_1: z
          .intersection(
            UpdateAbpV11Schema,
            z.any().meta({ description: 'ABP device object for update APIs for v1.1' }),
          )
          .exactOptional(),
        AbpV1_0_x: z
          .intersection(
            UpdateAbpV10XSchema,
            z.any().meta({ description: 'ABP device object for update APIs for v1.0.x' }),
          )
          .exactOptional(),
        FPorts: z
          .intersection(
            UpdateFPortsSchema,
            z
              .any()
              .meta({
                description: 'FPorts object for the positioning information of the device.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'LoRaWAN object for update functions.' })
      .exactOptional(),
    Positioning: z
      .enum(['Enabled', 'Disabled'])
      .meta({
        description:
          'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
      })
      .exactOptional(),
  }),
  response: UpdateWirelessDeviceResponseSchema,
})

export const patchWirelessDevicesIdentifierDeregisterHandler = defineHandler({
  param: z.object({ Identifier: z.string().max(256) }),
  query: z.object({ WirelessDeviceType: z.enum(['Sidewalk', 'LoRaWAN']).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeregisterWirelessDeviceResponseSchema,
})

export const getWirelessDevicesIdentifierIdentifierTypeHandler = defineHandler({
  param: z.object({ Identifier: z.string().max(256) }),
  query: z.object({
    identifierType: z.enum(['WirelessDeviceId', 'DevEui', 'ThingName', 'SidewalkManufacturingSn']),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetWirelessDeviceResponseSchema,
})

export const getWirelessDevicesIdStatisticsHandler = defineHandler({
  param: z.object({
    Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetWirelessDeviceStatisticsResponseSchema,
})

export const getWirelessDevicesIdDataHandler = defineHandler({
  param: z.object({
    Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
  }),
  query: z.object({
    nextToken: z.string().max(4096).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(250),
      )
      .meta({ description: 'The maximum number of results to return in this operation.' })
      .exactOptional(),
    WirelessDeviceType: z.enum(['Sidewalk', 'LoRaWAN']).exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListQueuedMessagesResponseSchema,
})

export const postWirelessDevicesIdDataHandler = defineHandler({
  param: z.object({
    Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    TransmitMode: z
      .int()
      .min(0)
      .max(1)
      .meta({
        description:
          'The transmit mode to use to send data to the wireless device. Can be: <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
      }),
    PayloadData: z
      .string()
      .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
      .max(2048)
      .meta({ description: 'The binary to be sent to the end device, encoded in base64.' }),
    WirelessMetadata: z
      .object({
        LoRaWAN: z
          .intersection(
            LoRaWANSendDataToDeviceSchema,
            z.any().meta({ description: 'LoRaWAN device info.' }),
          )
          .exactOptional(),
        Sidewalk: z
          .intersection(
            SidewalkSendDataToDeviceSchema,
            z.any().meta({ description: 'The Sidewalk account credentials.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'WirelessMetadata object.' })
      .exactOptional(),
  }),
  response: SendDataToWirelessDeviceResponseSchema,
})

export const postWirelessDevicesIdTestHandler = defineHandler({
  param: z.object({
    Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: TestWirelessDeviceResponseSchema,
})

export const getWirelessGatewaysIdCertificateHandler = defineHandler({
  param: z.object({ Id: z.string().max(256) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetWirelessGatewayCertificateResponseSchema,
})

export const putWirelessGatewaysIdCertificateHandler = defineHandler({
  param: z.object({ Id: z.string().max(256) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    IotCertificateId: z
      .string()
      .min(1)
      .max(4096)
      .meta({ description: 'The ID of the certificate to associate with the wireless gateway.' }),
  }),
  response: AssociateWirelessGatewayWithCertificateResponseSchema,
})

export const deleteWirelessGatewaysIdCertificateHandler = defineHandler({
  param: z.object({ Id: z.string().max(256) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DisassociateWirelessGatewayFromCertificateResponseSchema,
})

export const putWirelessGatewaysIdThingHandler = defineHandler({
  param: z.object({ Id: z.string().max(256) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ThingArn: z
      .string()
      .meta({ description: 'The ARN of the thing to associate with the wireless gateway.' }),
  }),
  response: AssociateWirelessGatewayWithThingResponseSchema,
})

export const deleteWirelessGatewaysIdThingHandler = defineHandler({
  param: z.object({ Id: z.string().max(256) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DisassociateWirelessGatewayFromThingResponseSchema,
})

export const getWirelessGatewaysHandler = defineHandler({
  query: z.object({
    nextToken: z.string().max(4096).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(250),
      )
      .meta({ description: 'The maximum number of results to return in this operation.' })
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListWirelessGatewaysResponseSchema,
})

export const postWirelessGatewaysHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .max(256)
      .meta({ description: 'The name of the new resource.' })
      .exactOptional(),
    Description: z
      .string()
      .max(2048)
      .meta({ description: 'The description of the new resource.' })
      .exactOptional(),
    LoRaWAN: z
      .object({
        GatewayEui: z
          .intersection(GatewayEuiSchema, z.any().meta({ description: "The gateway's EUI value." }))
          .exactOptional(),
        RfRegion: z
          .intersection(
            RfRegionSchema,
            z.any().meta({ description: 'The frequency band (RFRegion) value.' }),
          )
          .exactOptional(),
        JoinEuiFilters: JoinEuiFiltersSchema.exactOptional(),
        NetIdFilters: NetIdFiltersSchema.exactOptional(),
        SubBands: SubBandsSchema.exactOptional(),
        Beaconing: z
          .intersection(
            BeaconingSchema,
            z
              .any()
              .meta({
                description:
                  'Beaconing object information, which consists of the data rate and frequency parameters.',
              }),
          )
          .exactOptional(),
        MaxEirp: z
          .intersection(GatewayMaxEirpSchema, z.any().meta({ description: 'The MaxEIRP value.' }))
          .exactOptional(),
      })
      .meta({ description: 'LoRaWANGateway object.' }),
    Tags: z
      .array(TagSchema)
      .min(0)
      .max(200)
      .meta({
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      })
      .exactOptional(),
    ClientRequestToken: z
      .string()
      .regex(/^[a-zA-Z0-9-_]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
      })
      .exactOptional(),
  }),
  response: CreateWirelessGatewayResponseSchema,
})

export const getWirelessGatewaysIdTasksHandler = defineHandler({
  param: z.object({ Id: z.string().max(256) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetWirelessGatewayTaskResponseSchema,
})

export const postWirelessGatewaysIdTasksHandler = defineHandler({
  param: z.object({ Id: z.string().max(256) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    WirelessGatewayTaskDefinitionId: z
      .string()
      .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
      .max(36)
      .meta({ description: 'The ID of the WirelessGatewayTaskDefinition.' }),
  }),
  response: CreateWirelessGatewayTaskResponseSchema,
})

export const deleteWirelessGatewaysIdTasksHandler = defineHandler({
  param: z.object({ Id: z.string().max(256) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteWirelessGatewayTaskResponseSchema,
})

export const deleteWirelessGatewaysIdHandler = defineHandler({
  param: z.object({ Id: z.string().max(256) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteWirelessGatewayResponseSchema,
})

export const patchWirelessGatewaysIdHandler = defineHandler({
  param: z.object({ Id: z.string().max(256) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .max(256)
      .meta({ description: 'The new name of the resource.' })
      .exactOptional(),
    Description: z
      .string()
      .max(2048)
      .meta({ description: 'The description of the new resource.' })
      .exactOptional(),
    JoinEuiFilters: z
      .array(JoinEuiRangeSchema)
      .min(0)
      .max(3)
      .meta({ description: 'A list of JoinEuiRange used by LoRa gateways to filter LoRa frames.' })
      .exactOptional(),
    NetIdFilters: z
      .array(NetIdSchema)
      .min(0)
      .max(10)
      .meta({
        description:
          'A list of NetId values that are used by LoRa gateways to filter the uplink frames.',
      })
      .exactOptional(),
    MaxEirp: z.float32().min(0).max(30).meta({ description: 'The MaxEIRP value.' }).exactOptional(),
  }),
  response: UpdateWirelessGatewayResponseSchema,
})

export const getWirelessGatewaysIdentifierIdentifierTypeHandler = defineHandler({
  param: z.object({ Identifier: z.string().max(256) }),
  query: z.object({ identifierType: z.enum(['GatewayEui', 'WirelessGatewayId', 'ThingName']) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetWirelessGatewayResponseSchema,
})

export const getWirelessGatewaysIdFirmwareInformationHandler = defineHandler({
  param: z.object({ Id: z.string().max(256) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetWirelessGatewayFirmwareInformationResponseSchema,
})

export const getWirelessGatewaysIdStatisticsHandler = defineHandler({
  param: z.object({ Id: z.string().max(256) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetWirelessGatewayStatisticsResponseSchema,
})

export const getDestinationsHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(250),
      )
      .meta({ description: 'The maximum number of results to return in this operation.' })
      .exactOptional(),
    nextToken: z.string().max(4096).exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListDestinationsResponseSchema,
})

export const postDestinationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/[a-zA-Z0-9-_]+/)
      .max(128)
      .meta({ description: 'The name of the new resource.' }),
    ExpressionType: z
      .enum(['RuleName', 'MqttTopic'])
      .meta({ description: 'The type of value in <code>Expression</code>.' }),
    Expression: z
      .string()
      .max(2048)
      .meta({ description: 'The rule name or topic rule to send messages to.' }),
    Description: z
      .string()
      .max(2048)
      .meta({ description: 'The description of the new resource.' })
      .exactOptional(),
    RoleArn: z
      .string()
      .min(20)
      .max(2048)
      .meta({ description: 'The ARN of the IAM Role that authorizes the destination.' }),
    Tags: z
      .array(TagSchema)
      .min(0)
      .max(200)
      .meta({
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      })
      .exactOptional(),
    ClientRequestToken: z
      .string()
      .regex(/^[a-zA-Z0-9-_]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
      })
      .exactOptional(),
  }),
  response: CreateDestinationResponseSchema,
})

export const getDestinationsNameHandler = defineHandler({
  param: z.object({
    Name: z
      .string()
      .regex(/[a-zA-Z0-9-_]+/)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetDestinationResponseSchema,
})

export const deleteDestinationsNameHandler = defineHandler({
  param: z.object({
    Name: z
      .string()
      .regex(/[a-zA-Z0-9-_]+/)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteDestinationResponseSchema,
})

export const patchDestinationsNameHandler = defineHandler({
  param: z.object({
    Name: z
      .string()
      .regex(/[a-zA-Z0-9-_]+/)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ExpressionType: z
      .enum(['RuleName', 'MqttTopic'])
      .meta({ description: 'The type of value in <code>Expression</code>.' })
      .exactOptional(),
    Expression: z
      .string()
      .max(2048)
      .meta({ description: 'The new rule name or topic rule to send messages to.' })
      .exactOptional(),
    Description: z
      .string()
      .max(2048)
      .meta({ description: 'The description of the new resource.' })
      .exactOptional(),
    RoleArn: z
      .string()
      .min(20)
      .max(2048)
      .meta({ description: 'The ARN of the IAM Role that authorizes the destination.' })
      .exactOptional(),
  }),
  response: UpdateDestinationResponseSchema,
})

export const getDeviceProfilesHandler = defineHandler({
  query: z.object({
    nextToken: z.string().max(4096).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(250),
      )
      .meta({ description: 'The maximum number of results to return in this operation.' })
      .exactOptional(),
    deviceProfileType: z.enum(['Sidewalk', 'LoRaWAN']).exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListDeviceProfilesResponseSchema,
})

export const postDeviceProfilesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .max(256)
      .meta({ description: 'The name of the new resource.' })
      .exactOptional(),
    LoRaWAN: z
      .object({
        SupportsClassB: z
          .intersection(
            SupportsClassBSchema,
            z.any().meta({ description: 'The SupportsClassB value.' }),
          )
          .exactOptional(),
        ClassBTimeout: z
          .intersection(
            ClassBTimeoutSchema,
            z.any().meta({ description: 'The ClassBTimeout value.' }),
          )
          .exactOptional(),
        PingSlotPeriod: z
          .intersection(
            PingSlotPeriodSchema,
            z.any().meta({ description: 'The PingSlotPeriod value.' }),
          )
          .exactOptional(),
        PingSlotDr: z
          .intersection(PingSlotDrSchema, z.any().meta({ description: 'The PingSlotDR value.' }))
          .exactOptional(),
        PingSlotFreq: z
          .intersection(
            PingSlotFreqSchema,
            z.any().meta({ description: 'The PingSlotFreq value.' }),
          )
          .exactOptional(),
        SupportsClassC: z
          .intersection(
            SupportsClassCSchema,
            z.any().meta({ description: 'The SupportsClassC value.' }),
          )
          .exactOptional(),
        ClassCTimeout: z
          .intersection(
            ClassCTimeoutSchema,
            z.any().meta({ description: 'The ClassCTimeout value.' }),
          )
          .exactOptional(),
        MacVersion: z
          .intersection(
            MacVersionSchema,
            z
              .any()
              .meta({
                description:
                  'The MAC version (such as OTAA 1.1 or OTAA 1.0.3) to use with this device profile.',
              }),
          )
          .exactOptional(),
        RegParamsRevision: z
          .intersection(
            RegParamsRevisionSchema,
            z.any().meta({ description: 'The version of regional parameters.' }),
          )
          .exactOptional(),
        RxDelay1: z
          .intersection(RxDelay1Schema, z.any().meta({ description: 'The RXDelay1 value.' }))
          .exactOptional(),
        RxDrOffset1: z
          .intersection(RxDrOffset1Schema, z.any().meta({ description: 'The RXDROffset1 value.' }))
          .exactOptional(),
        RxDataRate2: z
          .intersection(RxDataRate2Schema, z.any().meta({ description: 'The RXDataRate2 value.' }))
          .exactOptional(),
        RxFreq2: z
          .intersection(RxFreq2Schema, z.any().meta({ description: 'The RXFreq2 value.' }))
          .exactOptional(),
        FactoryPresetFreqsList: z
          .intersection(
            FactoryPresetFreqsListSchema,
            z
              .any()
              .meta({
                description: 'The list of values that make up the FactoryPresetFreqs value.',
              }),
          )
          .exactOptional(),
        MaxEirp: z
          .intersection(MaxEirpSchema, z.any().meta({ description: 'The MaxEIRP value.' }))
          .exactOptional(),
        MaxDutyCycle: z
          .intersection(
            MaxDutyCycleSchema,
            z.any().meta({ description: 'The MaxDutyCycle value.' }),
          )
          .exactOptional(),
        RfRegion: z
          .intersection(
            RfRegionSchema,
            z.any().meta({ description: 'The frequency band (RFRegion) value.' }),
          )
          .exactOptional(),
        SupportsJoin: z
          .intersection(
            SupportsJoinSchema,
            z.any().meta({ description: 'The SupportsJoin value.' }),
          )
          .exactOptional(),
        Supports32BitFCnt: z
          .intersection(
            Supports32BitFCntSchema,
            z.any().meta({ description: 'The Supports32BitFCnt value.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'LoRaWANDeviceProfile object.' })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .min(0)
      .max(200)
      .meta({
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      })
      .exactOptional(),
    ClientRequestToken: z
      .string()
      .regex(/^[a-zA-Z0-9-_]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
      })
      .exactOptional(),
    Sidewalk: z
      .object({})
      .meta({ description: 'Sidewalk object for creating a device profile.' })
      .exactOptional(),
  }),
  response: CreateDeviceProfileResponseSchema,
})

export const getDeviceProfilesIdHandler = defineHandler({
  param: z.object({ Id: z.string().max(256) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetDeviceProfileResponseSchema,
})

export const deleteDeviceProfilesIdHandler = defineHandler({
  param: z.object({ Id: z.string().max(256) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteDeviceProfileResponseSchema,
})

export const getNetworkAnalyzerConfigurationsHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(250),
      )
      .meta({ description: 'The maximum number of results to return in this operation.' })
      .exactOptional(),
    nextToken: z.string().max(4096).exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListNetworkAnalyzerConfigurationsResponseSchema,
})

export const postNetworkAnalyzerConfigurationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/[a-zA-Z0-9-_]+/)
      .min(1)
      .max(1024)
      .meta({ description: 'Name of the network analyzer configuration.' }),
    TraceContent: z
      .object({
        WirelessDeviceFrameInfo: WirelessDeviceFrameInfoSchema.exactOptional(),
        LogLevel: LogLevelSchema.exactOptional(),
      })
      .meta({
        description: 'Trace content for your wireless gateway and wireless device resources.',
      })
      .exactOptional(),
    WirelessDevices: z
      .array(WirelessDeviceIdSchema)
      .min(0)
      .max(250)
      .meta({
        description:
          'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
      })
      .exactOptional(),
    WirelessGateways: z
      .array(WirelessGatewayIdSchema)
      .meta({
        description:
          'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
      })
      .exactOptional(),
    Description: z
      .string()
      .max(2048)
      .meta({ description: 'The description of the new resource.' })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .min(0)
      .max(200)
      .meta({
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      })
      .exactOptional(),
    ClientRequestToken: z
      .string()
      .regex(/^[a-zA-Z0-9-_]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
      })
      .exactOptional(),
  }),
  response: CreateNetworkAnalyzerConfigurationResponseSchema,
})

export const getNetworkAnalyzerConfigurationsConfigurationNameHandler = defineHandler({
  param: z.object({
    ConfigurationName: z
      .string()
      .regex(/[a-zA-Z0-9-_]+/)
      .min(1)
      .max(1024)
      .meta({ description: 'Name of the network analyzer configuration.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetNetworkAnalyzerConfigurationResponseSchema,
})

export const deleteNetworkAnalyzerConfigurationsConfigurationNameHandler = defineHandler({
  param: z.object({
    ConfigurationName: z
      .string()
      .regex(/[a-zA-Z0-9-_]+/)
      .min(1)
      .max(1024)
      .meta({ description: 'Name of the network analyzer configuration.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteNetworkAnalyzerConfigurationResponseSchema,
})

export const patchNetworkAnalyzerConfigurationsConfigurationNameHandler = defineHandler({
  param: z.object({
    ConfigurationName: z
      .string()
      .regex(/[a-zA-Z0-9-_]+/)
      .min(1)
      .max(1024)
      .meta({ description: 'Name of the network analyzer configuration.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    TraceContent: z
      .object({
        WirelessDeviceFrameInfo: WirelessDeviceFrameInfoSchema.exactOptional(),
        LogLevel: LogLevelSchema.exactOptional(),
      })
      .meta({
        description: 'Trace content for your wireless gateway and wireless device resources.',
      })
      .exactOptional(),
    WirelessDevicesToAdd: z
      .array(WirelessDeviceIdSchema)
      .min(0)
      .max(250)
      .meta({
        description:
          'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
      })
      .exactOptional(),
    WirelessDevicesToRemove: z
      .array(WirelessDeviceIdSchema)
      .min(0)
      .max(250)
      .meta({
        description:
          'Wireless device resources to remove from the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resources to remove in the input array.',
      })
      .exactOptional(),
    WirelessGatewaysToAdd: z
      .array(WirelessGatewayIdSchema)
      .meta({
        description:
          'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
      })
      .exactOptional(),
    WirelessGatewaysToRemove: z
      .array(WirelessGatewayIdSchema)
      .meta({
        description:
          'Wireless gateway resources to remove from the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resources to remove in the input array.',
      })
      .exactOptional(),
    Description: z
      .string()
      .max(2048)
      .meta({ description: 'The description of the new resource.' })
      .exactOptional(),
  }),
  response: UpdateNetworkAnalyzerConfigurationResponseSchema,
})

export const getServiceProfilesHandler = defineHandler({
  query: z.object({
    nextToken: z.string().max(4096).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(250),
      )
      .meta({ description: 'The maximum number of results to return in this operation.' })
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListServiceProfilesResponseSchema,
})

export const postServiceProfilesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .max(256)
      .meta({ description: 'The name of the new resource.' })
      .exactOptional(),
    LoRaWAN: z
      .object({
        AddGwMetadata: z
          .intersection(
            AddGwMetadataSchema,
            z.any().meta({ description: 'The AddGWMetaData value.' }),
          )
          .exactOptional(),
        DrMin: z
          .intersection(DrMinBoxSchema, z.any().meta({ description: 'The DrMin value.' }))
          .exactOptional(),
        DrMax: z
          .intersection(DrMaxBoxSchema, z.any().meta({ description: 'The DrMax value.' }))
          .exactOptional(),
        PrAllowed: z
          .intersection(
            PrAllowedSchema,
            z
              .any()
              .meta({
                description:
                  'The PRAllowed value that describes whether passive roaming is allowed.',
              }),
          )
          .exactOptional(),
        RaAllowed: z
          .intersection(
            RaAllowedSchema,
            z
              .any()
              .meta({
                description:
                  'The RAAllowed value that describes whether roaming activation is allowed.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'LoRaWANServiceProfile object.' })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .min(0)
      .max(200)
      .meta({
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      })
      .exactOptional(),
    ClientRequestToken: z
      .string()
      .regex(/^[a-zA-Z0-9-_]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
      })
      .exactOptional(),
  }),
  response: CreateServiceProfileResponseSchema,
})

export const getServiceProfilesIdHandler = defineHandler({
  param: z.object({ Id: z.string().max(256) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetServiceProfileResponseSchema,
})

export const deleteServiceProfilesIdHandler = defineHandler({
  param: z.object({ Id: z.string().max(256) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteServiceProfileResponseSchema,
})

export const getWirelessGatewayTaskDefinitionsHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(250),
      )
      .meta({ description: 'The maximum number of results to return in this operation.' })
      .exactOptional(),
    nextToken: z.string().max(4096).exactOptional(),
    taskDefinitionType: z.literal('UPDATE').exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListWirelessGatewayTaskDefinitionsResponseSchema,
})

export const postWirelessGatewayTaskDefinitionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    AutoCreateTasks: z
      .boolean()
      .meta({
        description:
          'Whether to automatically create tasks using this task definition for all gateways with the specified current version. If <code>false</code>, the task must me created by calling <code>CreateWirelessGatewayTask</code>.',
      }),
    Name: z
      .string()
      .min(1)
      .max(2048)
      .meta({ description: 'The name of the new resource.' })
      .exactOptional(),
    Update: z
      .object({
        UpdateDataSource: z
          .intersection(
            UpdateDataSourceSchema,
            z.any().meta({ description: 'The link to the S3 bucket.' }),
          )
          .exactOptional(),
        UpdateDataRole: z
          .intersection(
            UpdateDataSourceSchema,
            z.any().meta({ description: 'The IAM role used to read data from the S3 bucket.' }),
          )
          .exactOptional(),
        LoRaWAN: z
          .intersection(
            LoRaWANUpdateGatewayTaskCreateSchema,
            z
              .any()
              .meta({ description: 'The properties that relate to the LoRaWAN wireless gateway.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'UpdateWirelessGatewayTaskCreate object.' })
      .exactOptional(),
    ClientRequestToken: z
      .string()
      .regex(/^[a-zA-Z0-9-_]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
      })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .min(0)
      .max(200)
      .meta({
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      })
      .exactOptional(),
  }),
  response: CreateWirelessGatewayTaskDefinitionResponseSchema,
})

export const getWirelessGatewayTaskDefinitionsIdHandler = defineHandler({
  param: z.object({
    Id: z
      .string()
      .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
      .max(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetWirelessGatewayTaskDefinitionResponseSchema,
})

export const deleteWirelessGatewayTaskDefinitionsIdHandler = defineHandler({
  param: z.object({
    Id: z
      .string()
      .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
      .max(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteWirelessGatewayTaskDefinitionResponseSchema,
})

export const getWirelessDeviceImportTaskIdHandler = defineHandler({
  param: z.object({ Id: z.string().max(256) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetWirelessDeviceImportTaskResponseSchema,
})

export const deleteWirelessDeviceImportTaskIdHandler = defineHandler({
  param: z.object({ Id: z.string().max(256) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteWirelessDeviceImportTaskResponseSchema,
})

export const patchWirelessDeviceImportTaskIdHandler = defineHandler({
  param: z.object({ Id: z.string().max(256) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Sidewalk: z
      .object({
        DeviceCreationFile: z
          .intersection(
            DeviceCreationFileSchema,
            z
              .any()
              .meta({
                description:
                  "The CSV file contained in an S3 bucket that's used for appending devices to an existing import task.",
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Sidewalk object information for updating an import task.' }),
  }),
  response: UpdateWirelessDeviceImportTaskResponseSchema,
})

export const postWirelessDeviceImportTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    DestinationName: z
      .string()
      .regex(/[a-zA-Z0-9-_]+/)
      .max(128)
      .meta({
        description:
          'The name of the Sidewalk destination that describes the IoT rule to route messages from the devices in the import task that are onboarded to AWS IoT Wireless.',
      }),
    ClientRequestToken: z
      .string()
      .regex(/^[a-zA-Z0-9-_]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
      })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .min(0)
      .max(200)
      .meta({
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      })
      .exactOptional(),
    Sidewalk: z
      .object({
        DeviceCreationFile: z
          .intersection(
            DeviceCreationFileSchema,
            z
              .any()
              .meta({
                description:
                  "The CSV file contained in an S3 bucket that's used for adding devices to an import task.",
              }),
          )
          .exactOptional(),
        Role: z
          .intersection(
            RoleSchema,
            z
              .any()
              .meta({
                description:
                  'The IAM role that allows AWS IoT Wireless to access the CSV file in the S3 bucket.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information about an import task created for bulk provisioning.' }),
  }),
  response: StartWirelessDeviceImportTaskResponseSchema,
})

export const getEventConfigurationsResourceTypesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetEventConfigurationByResourceTypesResponseSchema,
})

export const patchEventConfigurationsResourceTypesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    DeviceRegistrationState: z
      .object({
        Sidewalk: z
          .intersection(
            SidewalkResourceTypeEventConfigurationSchema,
            z
              .any()
              .meta({
                description:
                  'Device registration resource type state event configuration object for enabling or disabling Sidewalk related event topics.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Device registration state resource type event configuration object for enabling or disabling topic.',
      })
      .exactOptional(),
    Proximity: z
      .object({
        Sidewalk: z
          .intersection(
            SidewalkResourceTypeEventConfigurationSchema,
            z
              .any()
              .meta({
                description:
                  'Proximity resource type event configuration object for enabling and disabling wireless device topic.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Proximity resource type event configuration object for enabling or disabling topic.',
      })
      .exactOptional(),
    Join: z
      .object({
        LoRaWAN: z
          .intersection(
            LoRaWANJoinResourceTypeEventConfigurationSchema,
            z
              .any()
              .meta({
                description:
                  'Join resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Join resource type event configuration object for enabling or disabling topic.',
      })
      .exactOptional(),
    ConnectionStatus: z
      .object({
        LoRaWAN: z
          .intersection(
            LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
            z
              .any()
              .meta({
                description:
                  'Connection status resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Connection status resource type event configuration object for enabling or disabling topic.',
      })
      .exactOptional(),
    MessageDeliveryStatus: z
      .object({ Sidewalk: SidewalkResourceTypeEventConfigurationSchema.exactOptional() })
      .meta({
        description:
          'Message delivery status resource type event configuration object for enabling or disabling relevant topic.',
      })
      .exactOptional(),
  }),
  response: UpdateEventConfigurationByResourceTypesResponseSchema,
})

export const getLogLevelsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetLogLevelsByResourceTypesResponseSchema,
})

export const postLogLevelsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    DefaultLogLevel: z
      .enum(['INFO', 'ERROR', 'DISABLED'])
      .meta({
        description:
          'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
      })
      .exactOptional(),
    WirelessDeviceLogOptions: z
      .array(WirelessDeviceLogOptionSchema)
      .meta({ description: 'The list of wireless device log options.' })
      .exactOptional(),
    WirelessGatewayLogOptions: z
      .array(WirelessGatewayLogOptionSchema)
      .meta({ description: 'The list of wireless gateway log options.' })
      .exactOptional(),
  }),
  response: UpdateLogLevelsByResourceTypesResponseSchema,
})

export const deleteLogLevelsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ResetAllResourceLogLevelsResponseSchema,
})

export const getLogLevelsResourceIdentifierResourceTypeHandler = defineHandler({
  param: z.object({
    ResourceIdentifier: z
      .string()
      .max(256)
      .meta({
        description:
          'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
      }),
  }),
  query: z.object({ resourceType: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetResourceLogLevelResponseSchema,
})

export const putLogLevelsResourceIdentifierResourceTypeHandler = defineHandler({
  param: z.object({
    ResourceIdentifier: z
      .string()
      .max(256)
      .meta({
        description:
          'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
      }),
  }),
  query: z.object({ resourceType: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    LogLevel: z
      .enum(['INFO', 'ERROR', 'DISABLED'])
      .meta({
        description:
          'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
      }),
  }),
  response: PutResourceLogLevelResponseSchema,
})

export const deleteLogLevelsResourceIdentifierResourceTypeHandler = defineHandler({
  param: z.object({
    ResourceIdentifier: z
      .string()
      .max(256)
      .meta({
        description:
          'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
      }),
  }),
  query: z.object({ resourceType: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ResetResourceLogLevelResponseSchema,
})

export const getPositionsResourceIdentifierResourceTypeHandler = defineHandler({
  param: z.object({
    ResourceIdentifier: z
      .string()
      .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
  }),
  query: z.object({ resourceType: z.enum(['WirelessDevice', 'WirelessGateway']) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetPositionResponseSchema,
})

export const patchPositionsResourceIdentifierResourceTypeHandler = defineHandler({
  param: z.object({
    ResourceIdentifier: z
      .string()
      .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
  }),
  query: z.object({ resourceType: z.enum(['WirelessDevice', 'WirelessGateway']) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Position: z
      .array(PositionCoordinateValueSchema)
      .meta({ description: 'The position information of the resource.' }),
  }),
  response: UpdatePositionResponseSchema,
})

export const getPositionConfigurationsResourceIdentifierResourceTypeHandler = defineHandler({
  param: z.object({
    ResourceIdentifier: z
      .string()
      .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
  }),
  query: z.object({ resourceType: z.enum(['WirelessDevice', 'WirelessGateway']) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetPositionConfigurationResponseSchema,
})

export const putPositionConfigurationsResourceIdentifierResourceTypeHandler = defineHandler({
  param: z.object({
    ResourceIdentifier: z
      .string()
      .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
  }),
  query: z.object({ resourceType: z.enum(['WirelessDevice', 'WirelessGateway']) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Solvers: z
      .object({
        SemtechGnss: z
          .intersection(
            SemtechGnssConfigurationSchema,
            z.any().meta({ description: 'The Semtech GNSS solver configuration object.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The wrapper for position solver configurations.' })
      .exactOptional(),
    Destination: z
      .string()
      .regex(/[a-zA-Z0-9-_]+/)
      .max(128)
      .meta({
        description:
          "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
      })
      .exactOptional(),
  }),
  response: PutPositionConfigurationResponseSchema,
})

export const getPositionConfigurationsHandler = defineHandler({
  query: z.object({
    resourceType: z.enum(['WirelessDevice', 'WirelessGateway']).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(250),
      )
      .meta({ description: 'The maximum number of results to return in this operation.' })
      .exactOptional(),
    nextToken: z.string().max(4096).exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListPositionConfigurationsResponseSchema,
})

export const postPositionEstimateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    WiFiAccessPoints: z
      .array(WiFiAccessPointSchema)
      .meta({
        description:
          "Retrieves an estimated device position by resolving WLAN measurement data. The position is resolved using HERE's Wi-Fi based solver.",
      })
      .exactOptional(),
    CellTowers: z
      .object({
        Gsm: z
          .intersection(GsmListSchema, z.any().meta({ description: 'GSM object information.' }))
          .exactOptional(),
        Wcdma: z
          .intersection(WcdmaListSchema, z.any().meta({ description: 'WCDMA object information.' }))
          .exactOptional(),
        Tdscdma: z
          .intersection(
            TdscdmaListSchema,
            z.any().meta({ description: 'TD-SCDMA object information.' }),
          )
          .exactOptional(),
        Lte: z
          .intersection(LteListSchema, z.any().meta({ description: 'LTE object information.' }))
          .exactOptional(),
        Cdma: z
          .intersection(CdmaListSchema, z.any().meta({ description: 'CDMA object information.' }))
          .exactOptional(),
      })
      .meta({ description: 'The cell towers that were used to perform the measurements.' })
      .exactOptional(),
    Ip: z
      .object({
        IpAddress: z
          .intersection(IPAddressSchema, z.any().meta({ description: 'IP address information.' }))
          .exactOptional(),
      })
      .meta({ description: 'IP address used for resolving device location.' })
      .exactOptional(),
    Gnss: z
      .object({
        Payload: z
          .intersection(
            GnssNavSchema,
            z
              .any()
              .meta({
                description:
                  'Payload that contains the GNSS scan result, or NAV message, in hexadecimal notation.',
              }),
          )
          .exactOptional(),
        CaptureTime: z
          .intersection(
            GPSTSchema,
            z
              .any()
              .meta({
                description:
                  'Optional parameter that gives an estimate of the time when the GNSS scan information is taken, in seconds GPS time (GPST). If capture time is not specified, the local server time is used.',
              }),
          )
          .exactOptional(),
        CaptureTimeAccuracy: z
          .intersection(
            CaptureTimeAccuracySchema,
            z
              .any()
              .meta({
                description:
                  'Optional value that gives the capture time estimate accuracy, in seconds. If capture time accuracy is not specified, default value of 300 is used.',
              }),
          )
          .exactOptional(),
        AssistPosition: z
          .intersection(
            AssistPositionSchema,
            z
              .any()
              .meta({
                description:
                  'Optional assistance position information, specified using latitude and longitude values in degrees. The coordinates are inside the WGS84 reference frame.',
              }),
          )
          .exactOptional(),
        AssistAltitude: z
          .intersection(
            CoordinateSchema,
            z
              .any()
              .meta({
                description:
                  'Optional assistance altitude, which is the altitude of the device at capture time, specified in meters above the WGS84 reference ellipsoid.',
              }),
          )
          .exactOptional(),
        Use2DSolver: z
          .intersection(
            Use2DSolverSchema,
            z
              .any()
              .meta({
                description:
                  'Optional parameter that forces 2D solve, which modifies the positioning algorithm to a 2D solution problem. When this parameter is specified, the assistance altitude should have an accuracy of at least 10 meters.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'Global navigation satellite system (GNSS) object used for positioning.',
      })
      .exactOptional(),
    Timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Optional information that specifies the time when the position information will be resolved. It uses the Unix timestamp format. If not specified, the time at which the request was received will be used.',
      })
      .exactOptional(),
  }),
  response: GetPositionEstimateResponseSchema,
})

export const getEventConfigurationsIdentifierIdentifierTypeHandler = defineHandler({
  param: z.object({ Identifier: z.string().max(256) }),
  query: z.object({
    identifierType: z.enum([
      'PartnerAccountId',
      'DevEui',
      'GatewayEui',
      'WirelessDeviceId',
      'WirelessGatewayId',
    ]),
    partnerType: z.literal('Sidewalk').exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetResourceEventConfigurationResponseSchema,
})

export const patchEventConfigurationsIdentifierIdentifierTypeHandler = defineHandler({
  param: z.object({ Identifier: z.string().max(256) }),
  query: z.object({
    identifierType: z.enum([
      'PartnerAccountId',
      'DevEui',
      'GatewayEui',
      'WirelessDeviceId',
      'WirelessGatewayId',
    ]),
    partnerType: z.literal('Sidewalk').exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    DeviceRegistrationState: z
      .object({
        Sidewalk: z
          .intersection(
            SidewalkEventNotificationConfigurationsSchema,
            z
              .any()
              .meta({
                description:
                  'Device registration state event configuration object for enabling or disabling Sidewalk related event topics.',
              }),
          )
          .exactOptional(),
        WirelessDeviceIdEventTopic: z
          .intersection(
            EventNotificationTopicStatusSchema,
            z
              .any()
              .meta({
                description:
                  'Denotes whether the wireless device ID device registration state event topic is enabled or disabled.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Device registration state event configuration object for enabling and disabling relevant topics.',
      })
      .exactOptional(),
    Proximity: z
      .object({
        Sidewalk: z
          .intersection(
            SidewalkEventNotificationConfigurationsSchema,
            z
              .any()
              .meta({
                description:
                  'Proximity event configuration object for enabling or disabling Sidewalk related event topics.',
              }),
          )
          .exactOptional(),
        WirelessDeviceIdEventTopic: z
          .intersection(
            EventNotificationTopicStatusSchema,
            z
              .any()
              .meta({
                description:
                  'Denotes whether the wireless device ID proximity event topic is enabled or disabled.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Proximity event configuration object for enabling and disabling relevant topics.',
      })
      .exactOptional(),
    Join: z
      .object({
        LoRaWAN: z
          .intersection(
            LoRaWANJoinEventNotificationConfigurationsSchema,
            z
              .any()
              .meta({
                description:
                  'Join event configuration object for enabling or disabling LoRaWAN related event topics.',
              }),
          )
          .exactOptional(),
        WirelessDeviceIdEventTopic: z
          .intersection(
            EventNotificationTopicStatusSchema,
            z
              .any()
              .meta({
                description:
                  'Denotes whether the wireless device ID join event topic is enabled or disabled.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Join event configuration object for enabling or disabling topic.' })
      .exactOptional(),
    ConnectionStatus: z
      .object({
        LoRaWAN: z
          .intersection(
            LoRaWANConnectionStatusEventNotificationConfigurationsSchema,
            z
              .any()
              .meta({
                description:
                  'Connection status event configuration object for enabling or disabling LoRaWAN related event topics.',
              }),
          )
          .exactOptional(),
        WirelessGatewayIdEventTopic: z
          .intersection(
            EventNotificationTopicStatusSchema,
            z
              .any()
              .meta({
                description:
                  'Denotes whether the wireless gateway ID connection status event topic is enabled or disabled.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Connection status event configuration object for enabling or disabling topic.',
      })
      .exactOptional(),
    MessageDeliveryStatus: z
      .object({
        Sidewalk: SidewalkEventNotificationConfigurationsSchema.exactOptional(),
        WirelessDeviceIdEventTopic: z
          .intersection(
            EventNotificationTopicStatusSchema,
            z
              .any()
              .meta({
                description:
                  'Denotes whether the wireless device ID message delivery status event topic is enabled or disabled.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Message delivery status event configuration object for enabling and disabling relevant topics.',
      })
      .exactOptional(),
  }),
  response: UpdateResourceEventConfigurationResponseSchema,
})

export const getResourcePositionsResourceIdentifierResourceTypeHandler = defineHandler({
  param: z.object({
    ResourceIdentifier: z
      .string()
      .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
  }),
  query: z.object({ resourceType: z.enum(['WirelessDevice', 'WirelessGateway']) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetResourcePositionResponseSchema,
})

export const patchResourcePositionsResourceIdentifierResourceTypeHandler = defineHandler({
  param: z.object({
    ResourceIdentifier: z
      .string()
      .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
  }),
  query: z.object({ resourceType: z.enum(['WirelessDevice', 'WirelessGateway']) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    GeoJsonPayload: z
      .string()
      .meta({
        description:
          'The position information of the resource, displayed as a JSON payload. The payload uses the GeoJSON format, which a format that\'s used to encode geographic data structures. For more information, see <a href="https://geojson.org/">GeoJSON</a>.',
      })
      .exactOptional(),
  }),
  response: UpdateResourcePositionResponseSchema,
})

export const getServiceEndpointHandler = defineHandler({
  query: z.object({ serviceType: z.enum(['CUPS', 'LNS']).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetServiceEndpointResponseSchema,
})

export const getWirelessDeviceImportTaskIdHandler2 = defineHandler({
  query: z.object({
    id: z.string().max(256),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(250),
      )
      .meta({ description: 'The maximum number of results to return in this operation.' })
      .exactOptional(),
    nextToken: z.string().max(4096).exactOptional(),
    status: z.enum(['INITIALIZED', 'PENDING', 'ONBOARDED', 'FAILED']).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListDevicesForWirelessDeviceImportTaskResponseSchema,
})

export const getEventConfigurationsResourceTypeHandler = defineHandler({
  query: z.object({
    resourceType: z.enum(['SidewalkAccount', 'WirelessDevice', 'WirelessGateway']),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(250),
      )
      .meta({ description: 'The maximum number of results to return in this operation.' })
      .exactOptional(),
    nextToken: z.string().max(4096).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListEventConfigurationsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  query: z.object({ resourceArn: z.string().min(1).max(1011) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  query: z.object({ resourceArn: z.string().min(1).max(1011) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Tags: z
      .array(TagSchema)
      .min(0)
      .max(200)
      .meta({
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      }),
  }),
  response: TagResourceResponseSchema,
})

export const getWirelessDeviceImportTasksHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(250),
      )
      .meta({ description: 'The maximum number of results to return in this operation.' })
      .exactOptional(),
    nextToken: z.string().max(4096).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListWirelessDeviceImportTasksResponseSchema,
})

export const postWirelessSingleDeviceImportTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    DestinationName: z
      .string()
      .regex(/[a-zA-Z0-9-_]+/)
      .max(128)
      .meta({
        description:
          'The name of the Sidewalk destination that describes the IoT rule to route messages from the device in the import task that will be onboarded to AWS IoT Wireless.',
      }),
    ClientRequestToken: z
      .string()
      .regex(/^[a-zA-Z0-9-_]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
      })
      .exactOptional(),
    DeviceName: z
      .string()
      .meta({
        description: 'The name of the wireless device for which an import task is being started.',
      })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .min(0)
      .max(200)
      .meta({
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      })
      .exactOptional(),
    Sidewalk: z
      .object({
        SidewalkManufacturingSn: z
          .intersection(
            SidewalkManufacturingSnSchema,
            z
              .any()
              .meta({
                description:
                  'The Sidewalk manufacturing serial number (SMSN) of the device added to the import task.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'Information about an import task created for an individual Sidewalk device.',
      }),
  }),
  response: StartSingleWirelessDeviceImportTaskResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  query: z.object({
    resourceArn: z.string().min(1).max(1011),
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema).min(0).max(200),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})
