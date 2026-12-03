import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AmazonIdSchema = z
  .string()
  .max(2048)
  .meta({ description: 'The Sidewalk Amazon ID.' })
  .meta({ ref: 'AmazonId' })

export type AmazonId = z.infer<typeof AmazonIdSchema>

export const AppServerPrivateKeySchema = z
  .string()
  .regex(/[a-fA-F0-9]{64}/)
  .min(1)
  .max(4096)
  .meta({ ref: 'AppServerPrivateKey' })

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
  .meta({ ref: 'SidewalkAccountInfo' })

export type SidewalkAccountInfo = z.infer<typeof SidewalkAccountInfoSchema>

export const PartnerAccountArnSchema = z.string().meta({ ref: 'PartnerAccountArn' })

export type PartnerAccountArn = z.infer<typeof PartnerAccountArnSchema>

export const AssociateAwsAccountWithPartnerAccountResponseSchema = z
  .object({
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
  .meta({ ref: 'AssociateAwsAccountWithPartnerAccountResponse' })

export type AssociateAwsAccountWithPartnerAccountResponse = z.infer<
  typeof AssociateAwsAccountWithPartnerAccountResponseSchema
>

export const TagKeySchema = z.string().min(1).max(128).meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256).meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(TagKeySchema, z.any().meta({ description: "The tag's key value." })),
    Value: z.intersection(TagValueSchema, z.any().meta({ description: "The tag's value." })),
  })
  .meta({ description: 'A simple label consisting of a customer-defined key-value pair' })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const ValidationExceptionSchema = z.any().meta({ ref: 'ValidationException' })

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = z.any().meta({ ref: 'InternalServerException' })

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = z.any().meta({ ref: 'ThrottlingException' })

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const AccessDeniedExceptionSchema = z.any().meta({ ref: 'AccessDeniedException' })

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const AssociateMulticastGroupWithFuotaTaskResponseSchema = z
  .object({})
  .meta({ ref: 'AssociateMulticastGroupWithFuotaTaskResponse' })

export type AssociateMulticastGroupWithFuotaTaskResponse = z.infer<
  typeof AssociateMulticastGroupWithFuotaTaskResponseSchema
>

export const AssociateWirelessDeviceWithFuotaTaskResponseSchema = z
  .object({})
  .meta({ ref: 'AssociateWirelessDeviceWithFuotaTaskResponse' })

export type AssociateWirelessDeviceWithFuotaTaskResponse = z.infer<
  typeof AssociateWirelessDeviceWithFuotaTaskResponseSchema
>

export const AssociateWirelessDeviceWithMulticastGroupResponseSchema = z
  .object({})
  .meta({ ref: 'AssociateWirelessDeviceWithMulticastGroupResponse' })

export type AssociateWirelessDeviceWithMulticastGroupResponse = z.infer<
  typeof AssociateWirelessDeviceWithMulticastGroupResponseSchema
>

export const AssociateWirelessDeviceWithThingResponseSchema = z
  .object({})
  .meta({ ref: 'AssociateWirelessDeviceWithThingResponse' })

export type AssociateWirelessDeviceWithThingResponse = z.infer<
  typeof AssociateWirelessDeviceWithThingResponseSchema
>

export const IotCertificateIdSchema = z.string().min(1).max(4096).meta({ ref: 'IotCertificateId' })

export type IotCertificateId = z.infer<typeof IotCertificateIdSchema>

export const AssociateWirelessGatewayWithCertificateResponseSchema = z
  .object({
    IotCertificateId: z
      .intersection(
        IotCertificateIdSchema,
        z
          .any()
          .meta({ description: 'The ID of the certificate associated with the wireless gateway.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AssociateWirelessGatewayWithCertificateResponse' })

export type AssociateWirelessGatewayWithCertificateResponse = z.infer<
  typeof AssociateWirelessGatewayWithCertificateResponseSchema
>

export const AssociateWirelessGatewayWithThingResponseSchema = z
  .object({})
  .meta({ ref: 'AssociateWirelessGatewayWithThingResponse' })

export type AssociateWirelessGatewayWithThingResponse = z.infer<
  typeof AssociateWirelessGatewayWithThingResponseSchema
>

export const CancelMulticastGroupSessionResponseSchema = z
  .object({})
  .meta({ ref: 'CancelMulticastGroupSessionResponse' })

export type CancelMulticastGroupSessionResponse = z.infer<
  typeof CancelMulticastGroupSessionResponseSchema
>

export const DestinationArnSchema = z.string().meta({ ref: 'DestinationArn' })

export type DestinationArn = z.infer<typeof DestinationArnSchema>

export const DestinationNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9-_]+/)
  .max(128)
  .meta({ ref: 'DestinationName' })

export type DestinationName = z.infer<typeof DestinationNameSchema>

export const CreateDestinationResponseSchema = z
  .object({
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
  .meta({ ref: 'CreateDestinationResponse' })

export type CreateDestinationResponse = z.infer<typeof CreateDestinationResponseSchema>

export const DeviceProfileArnSchema = z.string().meta({ ref: 'DeviceProfileArn' })

export type DeviceProfileArn = z.infer<typeof DeviceProfileArnSchema>

export const DeviceProfileIdSchema = z.string().max(256).meta({ ref: 'DeviceProfileId' })

export type DeviceProfileId = z.infer<typeof DeviceProfileIdSchema>

export const CreateDeviceProfileResponseSchema = z
  .object({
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
  .meta({ ref: 'CreateDeviceProfileResponse' })

export type CreateDeviceProfileResponse = z.infer<typeof CreateDeviceProfileResponseSchema>

export const SupportsClassBSchema = z.boolean().meta({ ref: 'SupportsClassB' })

export type SupportsClassB = z.infer<typeof SupportsClassBSchema>

export const ClassBTimeoutSchema = z.int().min(0).max(1000).meta({ ref: 'ClassBTimeout' })

export type ClassBTimeout = z.infer<typeof ClassBTimeoutSchema>

export const PingSlotPeriodSchema = z.int().min(32).max(4096).meta({ ref: 'PingSlotPeriod' })

export type PingSlotPeriod = z.infer<typeof PingSlotPeriodSchema>

export const PingSlotDrSchema = z.int().min(0).max(15).meta({ ref: 'PingSlotDr' })

export type PingSlotDr = z.infer<typeof PingSlotDrSchema>

export const PingSlotFreqSchema = z.int().min(1000000).max(16700000).meta({ ref: 'PingSlotFreq' })

export type PingSlotFreq = z.infer<typeof PingSlotFreqSchema>

export const SupportsClassCSchema = z.boolean().meta({ ref: 'SupportsClassC' })

export type SupportsClassC = z.infer<typeof SupportsClassCSchema>

export const ClassCTimeoutSchema = z.int().min(0).max(1000).meta({ ref: 'ClassCTimeout' })

export type ClassCTimeout = z.infer<typeof ClassCTimeoutSchema>

export const MacVersionSchema = z.string().max(64).meta({ ref: 'MacVersion' })

export type MacVersion = z.infer<typeof MacVersionSchema>

export const RegParamsRevisionSchema = z.string().max(64).meta({ ref: 'RegParamsRevision' })

export type RegParamsRevision = z.infer<typeof RegParamsRevisionSchema>

export const RxDelay1Schema = z.int().min(0).max(15).meta({ ref: 'RxDelay1' })

export type RxDelay1 = z.infer<typeof RxDelay1Schema>

export const RxDrOffset1Schema = z.int().min(0).max(7).meta({ ref: 'RxDrOffset1' })

export type RxDrOffset1 = z.infer<typeof RxDrOffset1Schema>

export const RxDataRate2Schema = z.int().min(0).max(15).meta({ ref: 'RxDataRate2' })

export type RxDataRate2 = z.infer<typeof RxDataRate2Schema>

export const RxFreq2Schema = z.int().min(1000000).max(16700000).meta({ ref: 'RxFreq2' })

export type RxFreq2 = z.infer<typeof RxFreq2Schema>

export const PresetFreqSchema = z.int().min(1000000).max(16700000).meta({ ref: 'PresetFreq' })

export type PresetFreq = z.infer<typeof PresetFreqSchema>

export const FactoryPresetFreqsListSchema = z
  .array(PresetFreqSchema)
  .min(0)
  .max(20)
  .meta({ ref: 'FactoryPresetFreqsList' })

export type FactoryPresetFreqsList = z.infer<typeof FactoryPresetFreqsListSchema>

export const MaxEirpSchema = z.int().min(0).max(15).meta({ ref: 'MaxEirp' })

export type MaxEirp = z.infer<typeof MaxEirpSchema>

export const MaxDutyCycleSchema = z.int().min(0).max(100).meta({ ref: 'MaxDutyCycle' })

export type MaxDutyCycle = z.infer<typeof MaxDutyCycleSchema>

export const RfRegionSchema = z
  .string()
  .max(64)
  .meta({ description: 'The frequency band (RFRegion) value.' })
  .meta({ ref: 'RfRegion' })

export type RfRegion = z.infer<typeof RfRegionSchema>

export const SupportsJoinSchema = z.boolean().meta({ ref: 'SupportsJoin' })

export type SupportsJoin = z.infer<typeof SupportsJoinSchema>

export const Supports32BitFCntSchema = z.boolean().meta({ ref: 'Supports32BitFCnt' })

export type Supports32BitFCnt = z.infer<typeof Supports32BitFCntSchema>

export const FuotaTaskArnSchema = z
  .string()
  .max(128)
  .meta({ description: 'The arn of a FUOTA task.' })
  .meta({ ref: 'FuotaTaskArn' })

export type FuotaTaskArn = z.infer<typeof FuotaTaskArnSchema>

export const FuotaTaskIdSchema = z
  .string()
  .max(256)
  .meta({ description: 'The ID of a FUOTA task.' })
  .meta({ ref: 'FuotaTaskId' })

export type FuotaTaskId = z.infer<typeof FuotaTaskIdSchema>

export const CreateFuotaTaskResponseSchema = z
  .object({ Arn: FuotaTaskArnSchema.exactOptional(), Id: FuotaTaskIdSchema.exactOptional() })
  .meta({ ref: 'CreateFuotaTaskResponse' })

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
  .meta({ ref: 'SupportedRfRegion' })

export type SupportedRfRegion = z.infer<typeof SupportedRfRegionSchema>

export const MulticastGroupArnSchema = z
  .string()
  .max(128)
  .meta({ description: 'The arn of the multicast group.' })
  .meta({ ref: 'MulticastGroupArn' })

export type MulticastGroupArn = z.infer<typeof MulticastGroupArnSchema>

export const MulticastGroupIdSchema = z
  .string()
  .max(256)
  .meta({ description: 'The ID of the multicast group.' })
  .meta({ ref: 'MulticastGroupId' })

export type MulticastGroupId = z.infer<typeof MulticastGroupIdSchema>

export const CreateMulticastGroupResponseSchema = z
  .object({
    Arn: MulticastGroupArnSchema.exactOptional(),
    Id: MulticastGroupIdSchema.exactOptional(),
  })
  .meta({ ref: 'CreateMulticastGroupResponse' })

export type CreateMulticastGroupResponse = z.infer<typeof CreateMulticastGroupResponseSchema>

export const DlClassSchema = z
  .enum(['ClassB', 'ClassC'])
  .meta({ description: 'DlClass for LoRaWAM, valid values are ClassB and ClassC.' })
  .meta({ ref: 'DlClass' })

export type DlClass = z.infer<typeof DlClassSchema>

export const NetworkAnalyzerConfigurationArnSchema = z
  .string()
  .max(1124)
  .meta({ ref: 'NetworkAnalyzerConfigurationArn' })

export type NetworkAnalyzerConfigurationArn = z.infer<typeof NetworkAnalyzerConfigurationArnSchema>

export const NetworkAnalyzerConfigurationNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9-_]+/)
  .min(1)
  .max(1024)
  .meta({ description: 'Name of the network analyzer configuration.' })
  .meta({ ref: 'NetworkAnalyzerConfigurationName' })

export type NetworkAnalyzerConfigurationName = z.infer<
  typeof NetworkAnalyzerConfigurationNameSchema
>

export const CreateNetworkAnalyzerConfigurationResponseSchema = z
  .object({
    Arn: z
      .intersection(
        NetworkAnalyzerConfigurationArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name of the new resource.' }),
      )
      .exactOptional(),
    Name: NetworkAnalyzerConfigurationNameSchema.exactOptional(),
  })
  .meta({ ref: 'CreateNetworkAnalyzerConfigurationResponse' })

export type CreateNetworkAnalyzerConfigurationResponse = z.infer<
  typeof CreateNetworkAnalyzerConfigurationResponseSchema
>

export const WirelessDeviceFrameInfoSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({
    description:
      ' <code>FrameInfo</code> of your wireless device resources for the trace content. Use FrameInfo to debug the communication between your LoRaWAN end devices and the network server.',
  })
  .meta({ ref: 'WirelessDeviceFrameInfo' })

export type WirelessDeviceFrameInfo = z.infer<typeof WirelessDeviceFrameInfoSchema>

export const LogLevelSchema = z
  .enum(['INFO', 'ERROR', 'DISABLED'])
  .meta({
    description:
      'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
  })
  .meta({ ref: 'LogLevel' })

export type LogLevel = z.infer<typeof LogLevelSchema>

export const WirelessDeviceIdSchema = z
  .string()
  .max(256)
  .meta({ description: 'The ID of the wireless device.' })
  .meta({ ref: 'WirelessDeviceId' })

export type WirelessDeviceId = z.infer<typeof WirelessDeviceIdSchema>

export const WirelessGatewayIdSchema = z.string().max(256).meta({ ref: 'WirelessGatewayId' })

export type WirelessGatewayId = z.infer<typeof WirelessGatewayIdSchema>

export const ServiceProfileArnSchema = z.string().meta({ ref: 'ServiceProfileArn' })

export type ServiceProfileArn = z.infer<typeof ServiceProfileArnSchema>

export const ServiceProfileIdSchema = z.string().max(256).meta({ ref: 'ServiceProfileId' })

export type ServiceProfileId = z.infer<typeof ServiceProfileIdSchema>

export const CreateServiceProfileResponseSchema = z
  .object({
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
  .meta({ ref: 'CreateServiceProfileResponse' })

export type CreateServiceProfileResponse = z.infer<typeof CreateServiceProfileResponseSchema>

export const AddGwMetadataSchema = z.boolean().meta({ ref: 'AddGwMetadata' })

export type AddGwMetadata = z.infer<typeof AddGwMetadataSchema>

export const DrMinBoxSchema = z.int().min(0).max(15).meta({ ref: 'DrMinBox' })

export type DrMinBox = z.infer<typeof DrMinBoxSchema>

export const DrMaxBoxSchema = z.int().min(0).max(15).meta({ ref: 'DrMaxBox' })

export type DrMaxBox = z.infer<typeof DrMaxBoxSchema>

export const PrAllowedSchema = z.boolean().meta({ ref: 'PrAllowed' })

export type PrAllowed = z.infer<typeof PrAllowedSchema>

export const RaAllowedSchema = z.boolean().meta({ ref: 'RaAllowed' })

export type RaAllowed = z.infer<typeof RaAllowedSchema>

export const WirelessDeviceArnSchema = z.string().meta({ ref: 'WirelessDeviceArn' })

export type WirelessDeviceArn = z.infer<typeof WirelessDeviceArnSchema>

export const CreateWirelessDeviceResponseSchema = z
  .object({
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
  .meta({ ref: 'CreateWirelessDeviceResponse' })

export type CreateWirelessDeviceResponse = z.infer<typeof CreateWirelessDeviceResponseSchema>

export const DevEuiSchema = z
  .string()
  .regex(/[a-fA-F0-9]{16}/)
  .meta({ ref: 'DevEui' })

export type DevEui = z.infer<typeof DevEuiSchema>

export const AppKeySchema = z
  .string()
  .regex(/[a-fA-F0-9]{32}/)
  .meta({ ref: 'AppKey' })

export type AppKey = z.infer<typeof AppKeySchema>

export const NwkKeySchema = z
  .string()
  .regex(/[a-fA-F0-9]{32}/)
  .meta({ ref: 'NwkKey' })

export type NwkKey = z.infer<typeof NwkKeySchema>

export const JoinEuiSchema = z
  .string()
  .regex(/[a-fA-F0-9]{16}/)
  .meta({ ref: 'JoinEui' })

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
  .meta({ ref: 'OtaaV1_1' })

export type OtaaV11 = z.infer<typeof OtaaV11Schema>

export const AppEuiSchema = z
  .string()
  .regex(/[a-fA-F0-9]{16}/)
  .meta({ ref: 'AppEui' })

export type AppEui = z.infer<typeof AppEuiSchema>

export const GenAppKeySchema = z
  .string()
  .regex(/[a-fA-F0-9]{32}/)
  .meta({ ref: 'GenAppKey' })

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
  .meta({ ref: 'OtaaV1_0_x' })

export type OtaaV10X = z.infer<typeof OtaaV10XSchema>

export const DevAddrSchema = z
  .string()
  .regex(/[a-fA-F0-9]{8}/)
  .meta({ ref: 'DevAddr' })

export type DevAddr = z.infer<typeof DevAddrSchema>

export const FNwkSIntKeySchema = z
  .string()
  .regex(/[a-fA-F0-9]{32}/)
  .meta({ ref: 'FNwkSIntKey' })

export type FNwkSIntKey = z.infer<typeof FNwkSIntKeySchema>

export const SNwkSIntKeySchema = z
  .string()
  .regex(/[a-fA-F0-9]{32}/)
  .meta({ ref: 'SNwkSIntKey' })

export type SNwkSIntKey = z.infer<typeof SNwkSIntKeySchema>

export const NwkSEncKeySchema = z
  .string()
  .regex(/[a-fA-F0-9]{32}/)
  .meta({ ref: 'NwkSEncKey' })

export type NwkSEncKey = z.infer<typeof NwkSEncKeySchema>

export const AppSKeySchema = z
  .string()
  .regex(/[a-fA-F0-9]{32}/)
  .meta({ ref: 'AppSKey' })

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
  .meta({ ref: 'SessionKeysAbpV1_1' })

export type SessionKeysAbpV11 = z.infer<typeof SessionKeysAbpV11Schema>

export const FCntStartSchema = z
  .int()
  .min(0)
  .max(65535)
  .meta({ description: 'The FCnt init value.' })
  .meta({ ref: 'FCntStart' })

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
  .meta({ ref: 'AbpV1_1' })

export type AbpV11 = z.infer<typeof AbpV11Schema>

export const NwkSKeySchema = z
  .string()
  .regex(/[a-fA-F0-9]{32}/)
  .meta({ ref: 'NwkSKey' })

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
  .meta({ ref: 'SessionKeysAbpV1_0_x' })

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
  .meta({ ref: 'AbpV1_0_x' })

export type AbpV10X = z.infer<typeof AbpV10XSchema>

export const FPortSchema = z
  .int()
  .min(1)
  .max(223)
  .meta({ description: 'The Fport value.' })
  .meta({ ref: 'FPort' })

export type FPort = z.infer<typeof FPortSchema>

export const PositioningSchema = z
  .object({
    ClockSync: FPortSchema.exactOptional(),
    Stream: FPortSchema.exactOptional(),
    Gnss: FPortSchema.exactOptional(),
  })
  .meta({ description: 'The FPorts for the position information.' })
  .meta({ ref: 'Positioning' })

export type Positioning = z.infer<typeof PositioningSchema>

export const ApplicationConfigTypeSchema = z
  .literal('SemtechGeolocation')
  .meta({ ref: 'ApplicationConfigType' })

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
  .meta({ ref: 'ApplicationConfig' })

export type ApplicationConfig = z.infer<typeof ApplicationConfigSchema>

export const ApplicationsSchema = z.array(ApplicationConfigSchema).meta({ ref: 'Applications' })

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
  .meta({ ref: 'FPorts' })

export type FPorts = z.infer<typeof FPortsSchema>

export const WirelessGatewayArnSchema = z.string().meta({ ref: 'WirelessGatewayArn' })

export type WirelessGatewayArn = z.infer<typeof WirelessGatewayArnSchema>

export const CreateWirelessGatewayResponseSchema = z
  .object({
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
  .meta({ ref: 'CreateWirelessGatewayResponse' })

export type CreateWirelessGatewayResponse = z.infer<typeof CreateWirelessGatewayResponseSchema>

export const GatewayEuiSchema = z
  .string()
  .regex(
    /^(([0-9A-Fa-f]{2}-){7}|([0-9A-Fa-f]{2}:){7}|([0-9A-Fa-f]{2}\s){7}|([0-9A-Fa-f]{2}){7})([0-9A-Fa-f]{2})$/,
  )
  .meta({ ref: 'GatewayEui' })

export type GatewayEui = z.infer<typeof GatewayEuiSchema>

export const JoinEuiRangeSchema = z
  .array(JoinEuiSchema)
  .length(2)
  .meta({
    description: 'A pair of join EUI describing a range [BegEui, EndEui], both ends are inclusive.',
  })
  .meta({ ref: 'JoinEuiRange' })

export type JoinEuiRange = z.infer<typeof JoinEuiRangeSchema>

export const JoinEuiFiltersSchema = z
  .array(JoinEuiRangeSchema)
  .min(0)
  .max(3)
  .meta({ description: 'A list of JoinEuiRange used by LoRa gateways to filter LoRa frames.' })
  .meta({ ref: 'JoinEuiFilters' })

export type JoinEuiFilters = z.infer<typeof JoinEuiFiltersSchema>

export const NetIdSchema = z
  .string()
  .regex(/[a-fA-F0-9]{6}/)
  .meta({ description: 'LoRaWAN network ID.' })
  .meta({ ref: 'NetId' })

export type NetId = z.infer<typeof NetIdSchema>

export const NetIdFiltersSchema = z
  .array(NetIdSchema)
  .min(0)
  .max(10)
  .meta({
    description:
      'A list of NetId values that are used by LoRa gateways to filter the uplink frames.',
  })
  .meta({ ref: 'NetIdFilters' })

export type NetIdFilters = z.infer<typeof NetIdFiltersSchema>

export const SubBandSchema = z
  .int()
  .min(1)
  .max(8)
  .meta({ description: 'A subset of supported frequency channels in a certain RFRegion.' })
  .meta({ ref: 'SubBand' })

export type SubBand = z.infer<typeof SubBandSchema>

export const SubBandsSchema = z
  .array(SubBandSchema)
  .min(0)
  .max(8)
  .meta({
    description: 'A list of integer indicating which sub bands are supported by LoRa gateway.',
  })
  .meta({ ref: 'SubBands' })

export type SubBands = z.infer<typeof SubBandsSchema>

export const BeaconingDataRateSchema = z.int().min(0).max(15).meta({ ref: 'BeaconingDataRate' })

export type BeaconingDataRate = z.infer<typeof BeaconingDataRateSchema>

export const BeaconingFrequencySchema = z
  .int()
  .min(100000000)
  .max(1000000000)
  .meta({ ref: 'BeaconingFrequency' })

export type BeaconingFrequency = z.infer<typeof BeaconingFrequencySchema>

export const BeaconingFrequenciesSchema = z
  .array(BeaconingFrequencySchema)
  .min(0)
  .max(10)
  .meta({ ref: 'BeaconingFrequencies' })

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
  .meta({ ref: 'Beaconing' })

export type Beaconing = z.infer<typeof BeaconingSchema>

export const GatewayMaxEirpSchema = z.float32().min(0).max(30).meta({ ref: 'GatewayMaxEirp' })

export type GatewayMaxEirp = z.infer<typeof GatewayMaxEirpSchema>

export const WirelessGatewayTaskDefinitionIdSchema = z
  .string()
  .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
  .max(36)
  .meta({ ref: 'WirelessGatewayTaskDefinitionId' })

export type WirelessGatewayTaskDefinitionId = z.infer<typeof WirelessGatewayTaskDefinitionIdSchema>

export const WirelessGatewayTaskStatusSchema = z
  .enum(['PENDING', 'IN_PROGRESS', 'FIRST_RETRY', 'SECOND_RETRY', 'COMPLETED', 'FAILED'])
  .meta({ ref: 'WirelessGatewayTaskStatus' })

export type WirelessGatewayTaskStatus = z.infer<typeof WirelessGatewayTaskStatusSchema>

export const CreateWirelessGatewayTaskResponseSchema = z
  .object({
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
  .meta({ ref: 'CreateWirelessGatewayTaskResponse' })

export type CreateWirelessGatewayTaskResponse = z.infer<
  typeof CreateWirelessGatewayTaskResponseSchema
>

export const WirelessGatewayTaskDefinitionArnSchema = z
  .string()
  .meta({ ref: 'WirelessGatewayTaskDefinitionArn' })

export type WirelessGatewayTaskDefinitionArn = z.infer<
  typeof WirelessGatewayTaskDefinitionArnSchema
>

export const CreateWirelessGatewayTaskDefinitionResponseSchema = z
  .object({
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
  .meta({ ref: 'CreateWirelessGatewayTaskDefinitionResponse' })

export type CreateWirelessGatewayTaskDefinitionResponse = z.infer<
  typeof CreateWirelessGatewayTaskDefinitionResponseSchema
>

export const UpdateDataSourceSchema = z.string().min(1).max(4096).meta({ ref: 'UpdateDataSource' })

export type UpdateDataSource = z.infer<typeof UpdateDataSourceSchema>

export const UpdateSignatureSchema = z.string().min(1).max(4096).meta({ ref: 'UpdateSignature' })

export type UpdateSignature = z.infer<typeof UpdateSignatureSchema>

export const CrcSchema = z.int().min(1).max(4294967295).meta({ ref: 'Crc' })

export type Crc = z.infer<typeof CrcSchema>

export const PackageVersionSchema = z.string().min(1).max(32).meta({ ref: 'PackageVersion' })

export type PackageVersion = z.infer<typeof PackageVersionSchema>

export const ModelSchema = z.string().min(1).max(4096).meta({ ref: 'Model' })

export type Model = z.infer<typeof ModelSchema>

export const StationSchema = z.string().min(1).max(4096).meta({ ref: 'Station' })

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
  .meta({ ref: 'LoRaWANGatewayVersion' })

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
  .meta({ ref: 'LoRaWANUpdateGatewayTaskCreate' })

export type LoRaWANUpdateGatewayTaskCreate = z.infer<typeof LoRaWANUpdateGatewayTaskCreateSchema>

export const DeleteDestinationResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteDestinationResponse' })

export type DeleteDestinationResponse = z.infer<typeof DeleteDestinationResponseSchema>

export const DeleteDeviceProfileResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteDeviceProfileResponse' })

export type DeleteDeviceProfileResponse = z.infer<typeof DeleteDeviceProfileResponseSchema>

export const DeleteFuotaTaskResponseSchema = z.object({}).meta({ ref: 'DeleteFuotaTaskResponse' })

export type DeleteFuotaTaskResponse = z.infer<typeof DeleteFuotaTaskResponseSchema>

export const DeleteMulticastGroupResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteMulticastGroupResponse' })

export type DeleteMulticastGroupResponse = z.infer<typeof DeleteMulticastGroupResponseSchema>

export const DeleteNetworkAnalyzerConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteNetworkAnalyzerConfigurationResponse' })

export type DeleteNetworkAnalyzerConfigurationResponse = z.infer<
  typeof DeleteNetworkAnalyzerConfigurationResponseSchema
>

export const DeleteQueuedMessagesResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteQueuedMessagesResponse' })

export type DeleteQueuedMessagesResponse = z.infer<typeof DeleteQueuedMessagesResponseSchema>

export const DeleteServiceProfileResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteServiceProfileResponse' })

export type DeleteServiceProfileResponse = z.infer<typeof DeleteServiceProfileResponseSchema>

export const DeleteWirelessDeviceResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteWirelessDeviceResponse' })

export type DeleteWirelessDeviceResponse = z.infer<typeof DeleteWirelessDeviceResponseSchema>

export const DeleteWirelessDeviceImportTaskResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteWirelessDeviceImportTaskResponse' })

export type DeleteWirelessDeviceImportTaskResponse = z.infer<
  typeof DeleteWirelessDeviceImportTaskResponseSchema
>

export const DeleteWirelessGatewayResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteWirelessGatewayResponse' })

export type DeleteWirelessGatewayResponse = z.infer<typeof DeleteWirelessGatewayResponseSchema>

export const DeleteWirelessGatewayTaskResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteWirelessGatewayTaskResponse' })

export type DeleteWirelessGatewayTaskResponse = z.infer<
  typeof DeleteWirelessGatewayTaskResponseSchema
>

export const DeleteWirelessGatewayTaskDefinitionResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteWirelessGatewayTaskDefinitionResponse' })

export type DeleteWirelessGatewayTaskDefinitionResponse = z.infer<
  typeof DeleteWirelessGatewayTaskDefinitionResponseSchema
>

export const DeregisterWirelessDeviceResponseSchema = z
  .object({})
  .meta({ ref: 'DeregisterWirelessDeviceResponse' })

export type DeregisterWirelessDeviceResponse = z.infer<
  typeof DeregisterWirelessDeviceResponseSchema
>

export const DisassociateAwsAccountFromPartnerAccountResponseSchema = z
  .object({})
  .meta({ ref: 'DisassociateAwsAccountFromPartnerAccountResponse' })

export type DisassociateAwsAccountFromPartnerAccountResponse = z.infer<
  typeof DisassociateAwsAccountFromPartnerAccountResponseSchema
>

export const DisassociateMulticastGroupFromFuotaTaskResponseSchema = z
  .object({})
  .meta({ ref: 'DisassociateMulticastGroupFromFuotaTaskResponse' })

export type DisassociateMulticastGroupFromFuotaTaskResponse = z.infer<
  typeof DisassociateMulticastGroupFromFuotaTaskResponseSchema
>

export const DisassociateWirelessDeviceFromFuotaTaskResponseSchema = z
  .object({})
  .meta({ ref: 'DisassociateWirelessDeviceFromFuotaTaskResponse' })

export type DisassociateWirelessDeviceFromFuotaTaskResponse = z.infer<
  typeof DisassociateWirelessDeviceFromFuotaTaskResponseSchema
>

export const DisassociateWirelessDeviceFromMulticastGroupResponseSchema = z
  .object({})
  .meta({ ref: 'DisassociateWirelessDeviceFromMulticastGroupResponse' })

export type DisassociateWirelessDeviceFromMulticastGroupResponse = z.infer<
  typeof DisassociateWirelessDeviceFromMulticastGroupResponseSchema
>

export const DisassociateWirelessDeviceFromThingResponseSchema = z
  .object({})
  .meta({ ref: 'DisassociateWirelessDeviceFromThingResponse' })

export type DisassociateWirelessDeviceFromThingResponse = z.infer<
  typeof DisassociateWirelessDeviceFromThingResponseSchema
>

export const DisassociateWirelessGatewayFromCertificateResponseSchema = z
  .object({})
  .meta({ ref: 'DisassociateWirelessGatewayFromCertificateResponse' })

export type DisassociateWirelessGatewayFromCertificateResponse = z.infer<
  typeof DisassociateWirelessGatewayFromCertificateResponseSchema
>

export const DisassociateWirelessGatewayFromThingResponseSchema = z
  .object({})
  .meta({ ref: 'DisassociateWirelessGatewayFromThingResponse' })

export type DisassociateWirelessGatewayFromThingResponse = z.infer<
  typeof DisassociateWirelessGatewayFromThingResponseSchema
>

export const ExpressionSchema = z.string().max(2048).meta({ ref: 'Expression' })

export type Expression = z.infer<typeof ExpressionSchema>

export const ExpressionTypeSchema = z
  .enum(['RuleName', 'MqttTopic'])
  .meta({ ref: 'ExpressionType' })

export type ExpressionType = z.infer<typeof ExpressionTypeSchema>

export const DescriptionSchema = z
  .string()
  .max(2048)
  .meta({ description: 'The description of the new resource.' })
  .meta({ ref: 'Description' })

export type Description = z.infer<typeof DescriptionSchema>

export const RoleArnSchema = z.string().min(20).max(2048).meta({ ref: 'RoleArn' })

export type RoleArn = z.infer<typeof RoleArnSchema>

export const GetDestinationResponseSchema = z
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
  .meta({ ref: 'GetDestinationResponse' })

export type GetDestinationResponse = z.infer<typeof GetDestinationResponseSchema>

export const DeviceProfileNameSchema = z.string().max(256).meta({ ref: 'DeviceProfileName' })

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
  .meta({ ref: 'LoRaWANDeviceProfile' })

export type LoRaWANDeviceProfile = z.infer<typeof LoRaWANDeviceProfileSchema>

export const ApplicationServerPublicKeySchema = z
  .string()
  .regex(/[a-fA-F0-9]{64}/)
  .min(1)
  .max(4096)
  .meta({ ref: 'ApplicationServerPublicKey' })

export type ApplicationServerPublicKey = z.infer<typeof ApplicationServerPublicKeySchema>

export const QualificationStatusSchema = z.boolean().meta({ ref: 'QualificationStatus' })

export type QualificationStatus = z.infer<typeof QualificationStatusSchema>

export const DakCertificateIdSchema = z.string().max(256).meta({ ref: 'DakCertificateId' })

export type DakCertificateId = z.infer<typeof DakCertificateIdSchema>

export const MaxAllowedSignatureSchema = z.int().meta({ ref: 'MaxAllowedSignature' })

export type MaxAllowedSignature = z.infer<typeof MaxAllowedSignatureSchema>

export const FactorySupportSchema = z.boolean().meta({ ref: 'FactorySupport' })

export type FactorySupport = z.infer<typeof FactorySupportSchema>

export const ApIdSchema = z.string().max(256).meta({ ref: 'ApId' })

export type ApId = z.infer<typeof ApIdSchema>

export const DeviceTypeIdSchema = z.string().max(2048).meta({ ref: 'DeviceTypeId' })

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
  .meta({ ref: 'DakCertificateMetadata' })

export type DakCertificateMetadata = z.infer<typeof DakCertificateMetadataSchema>

export const DakCertificateMetadataListSchema = z
  .array(DakCertificateMetadataSchema)
  .meta({ ref: 'DakCertificateMetadataList' })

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
  .meta({ ref: 'SidewalkGetDeviceProfile' })

export type SidewalkGetDeviceProfile = z.infer<typeof SidewalkGetDeviceProfileSchema>

export const GetDeviceProfileResponseSchema = z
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
          .meta({
            description: 'Information about the Sidewalk parameters in the device profile.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetDeviceProfileResponse' })

export type GetDeviceProfileResponse = z.infer<typeof GetDeviceProfileResponseSchema>

export const EventNotificationTopicStatusSchema = z
  .enum(['Enabled', 'Disabled'])
  .meta({ ref: 'EventNotificationTopicStatus' })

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
  .meta({ ref: 'SidewalkResourceTypeEventConfiguration' })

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
  .meta({ ref: 'DeviceRegistrationStateResourceTypeEventConfiguration' })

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
  .meta({ ref: 'ProximityResourceTypeEventConfiguration' })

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
  .meta({ ref: 'LoRaWANJoinResourceTypeEventConfiguration' })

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
  .meta({ ref: 'JoinResourceTypeEventConfiguration' })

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
  .meta({ ref: 'LoRaWANConnectionStatusResourceTypeEventConfiguration' })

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
  .meta({ ref: 'ConnectionStatusResourceTypeEventConfiguration' })

export type ConnectionStatusResourceTypeEventConfiguration = z.infer<
  typeof ConnectionStatusResourceTypeEventConfigurationSchema
>

export const MessageDeliveryStatusResourceTypeEventConfigurationSchema = z
  .object({ Sidewalk: SidewalkResourceTypeEventConfigurationSchema.exactOptional() })
  .meta({
    description:
      'Message delivery status resource type event configuration object for enabling or disabling relevant topic.',
  })
  .meta({ ref: 'MessageDeliveryStatusResourceTypeEventConfiguration' })

export type MessageDeliveryStatusResourceTypeEventConfiguration = z.infer<
  typeof MessageDeliveryStatusResourceTypeEventConfigurationSchema
>

export const GetEventConfigurationByResourceTypesResponseSchema = z
  .object({
    DeviceRegistrationState: z
      .intersection(
        DeviceRegistrationStateResourceTypeEventConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Resource type event configuration for the device registration state event.',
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
  .meta({ ref: 'GetEventConfigurationByResourceTypesResponse' })

export type GetEventConfigurationByResourceTypesResponse = z.infer<
  typeof GetEventConfigurationByResourceTypesResponseSchema
>

export const FuotaTaskStatusSchema = z
  .enum(['Pending', 'FuotaSession_Waiting', 'In_FuotaSession', 'FuotaDone', 'Delete_Waiting'])
  .meta({ description: 'The status of a FUOTA task.' })
  .meta({ ref: 'FuotaTaskStatus' })

export type FuotaTaskStatus = z.infer<typeof FuotaTaskStatusSchema>

export const FuotaTaskNameSchema = z
  .string()
  .max(256)
  .meta({ description: 'The name of a FUOTA task.' })
  .meta({ ref: 'FuotaTaskName' })

export type FuotaTaskName = z.infer<typeof FuotaTaskNameSchema>

export const StartTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'Start time of a FUOTA task.' })
  .meta({ ref: 'StartTime' })

export type StartTime = z.infer<typeof StartTimeSchema>

export const LoRaWANFuotaTaskGetInfoSchema = z
  .object({ RfRegion: RfRegionSchema.exactOptional(), StartTime: StartTimeSchema.exactOptional() })
  .meta({ description: 'The LoRaWAN information returned from getting a FUOTA task.' })
  .meta({ ref: 'LoRaWANFuotaTaskGetInfo' })

export type LoRaWANFuotaTaskGetInfo = z.infer<typeof LoRaWANFuotaTaskGetInfoSchema>

export const FirmwareUpdateImageSchema = z
  .string()
  .min(1)
  .max(4096)
  .meta({
    description:
      'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
  })
  .meta({ ref: 'FirmwareUpdateImage' })

export type FirmwareUpdateImage = z.infer<typeof FirmwareUpdateImageSchema>

export const FirmwareUpdateRoleSchema = z
  .string()
  .min(1)
  .max(2048)
  .meta({ description: 'The firmware update role that is to be used with a FUOTA task.' })
  .meta({ ref: 'FirmwareUpdateRole' })

export type FirmwareUpdateRole = z.infer<typeof FirmwareUpdateRoleSchema>

export const CreatedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'Created at timestamp for the resource.' })
  .meta({ ref: 'CreatedAt' })

export type CreatedAt = z.infer<typeof CreatedAtSchema>

export const RedundancyPercentSchema = z
  .int()
  .min(0)
  .max(100)
  .meta({
    description:
      'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
  })
  .meta({ ref: 'RedundancyPercent' })

export type RedundancyPercent = z.infer<typeof RedundancyPercentSchema>

export const FragmentSizeBytesSchema = z
  .int()
  .min(1)
  .meta({
    description:
      'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
  })
  .meta({ ref: 'FragmentSizeBytes' })

export type FragmentSizeBytes = z.infer<typeof FragmentSizeBytesSchema>

export const FragmentIntervalMSSchema = z
  .int()
  .min(1)
  .meta({
    description:
      "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
  })
  .meta({ ref: 'FragmentIntervalMS' })

export type FragmentIntervalMS = z.infer<typeof FragmentIntervalMSSchema>

export const GetFuotaTaskResponseSchema = z
  .object({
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
  .meta({ ref: 'GetFuotaTaskResponse' })

export type GetFuotaTaskResponse = z.infer<typeof GetFuotaTaskResponseSchema>

export const WirelessGatewayTypeSchema = z
  .literal('LoRaWAN')
  .meta({ description: 'The wireless gateway type.' })
  .meta({ ref: 'WirelessGatewayType' })

export type WirelessGatewayType = z.infer<typeof WirelessGatewayTypeSchema>

export const WirelessGatewayEventSchema = z
  .enum(['CUPS_Request', 'Certificate'])
  .meta({
    description: 'The event for a log message, if the log message is tied to a wireless gateway.',
  })
  .meta({ ref: 'WirelessGatewayEvent' })

export type WirelessGatewayEvent = z.infer<typeof WirelessGatewayEventSchema>

export const WirelessGatewayEventLogOptionSchema = z
  .object({ Event: WirelessGatewayEventSchema, LogLevel: LogLevelSchema })
  .meta({
    description:
      '<p>The log options for a wireless gateway event and can be used to set log levels for a specific wireless gateway event.</p> <p>For a LoRaWAN gateway, possible events for a log message are <code>CUPS_Request</code> and <code>Certificate</code>.</p>',
  })
  .meta({ ref: 'WirelessGatewayEventLogOption' })

export type WirelessGatewayEventLogOption = z.infer<typeof WirelessGatewayEventLogOptionSchema>

export const WirelessGatewayEventLogOptionListSchema = z
  .array(WirelessGatewayEventLogOptionSchema)
  .meta({ description: 'The list of wireless gateway event log options.' })
  .meta({ ref: 'WirelessGatewayEventLogOptionList' })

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
  .meta({ ref: 'WirelessGatewayLogOption' })

export type WirelessGatewayLogOption = z.infer<typeof WirelessGatewayLogOptionSchema>

export const WirelessGatewayLogOptionListSchema = z
  .array(WirelessGatewayLogOptionSchema)
  .meta({ description: 'The list of wireless gateway log options.' })
  .meta({ ref: 'WirelessGatewayLogOptionList' })

export type WirelessGatewayLogOptionList = z.infer<typeof WirelessGatewayLogOptionListSchema>

export const WirelessDeviceTypeSchema = z
  .enum(['Sidewalk', 'LoRaWAN'])
  .meta({ ref: 'WirelessDeviceType' })

export type WirelessDeviceType = z.infer<typeof WirelessDeviceTypeSchema>

export const WirelessDeviceEventSchema = z
  .enum(['Join', 'Rejoin', 'Uplink_Data', 'Downlink_Data', 'Registration'])
  .meta({
    description: 'The event for a log message, if the log message is tied to a wireless device.',
  })
  .meta({ ref: 'WirelessDeviceEvent' })

export type WirelessDeviceEvent = z.infer<typeof WirelessDeviceEventSchema>

export const WirelessDeviceEventLogOptionSchema = z
  .object({ Event: WirelessDeviceEventSchema, LogLevel: LogLevelSchema })
  .meta({
    description:
      '<p>The log options for a wireless device event and can be used to set log levels for a specific wireless device event.</p> <p>For a LoRaWAN device, possible events for a log messsage are: <code>Join</code>, <code>Rejoin</code>, <code>Downlink_Data</code>, and <code>Uplink_Data</code>. For a Sidewalk device, possible events for a log message are <code>Registration</code>, <code>Downlink_Data</code>, and <code>Uplink_Data</code>.</p>',
  })
  .meta({ ref: 'WirelessDeviceEventLogOption' })

export type WirelessDeviceEventLogOption = z.infer<typeof WirelessDeviceEventLogOptionSchema>

export const WirelessDeviceEventLogOptionListSchema = z
  .array(WirelessDeviceEventLogOptionSchema)
  .meta({ description: 'The list of wireless device event log options.' })
  .meta({ ref: 'WirelessDeviceEventLogOptionList' })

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
  .meta({ ref: 'WirelessDeviceLogOption' })

export type WirelessDeviceLogOption = z.infer<typeof WirelessDeviceLogOptionSchema>

export const WirelessDeviceLogOptionListSchema = z
  .array(WirelessDeviceLogOptionSchema)
  .meta({ description: 'The list of wireless device log options.' })
  .meta({ ref: 'WirelessDeviceLogOptionList' })

export type WirelessDeviceLogOptionList = z.infer<typeof WirelessDeviceLogOptionListSchema>

export const GetLogLevelsByResourceTypesResponseSchema = z
  .object({
    DefaultLogLevel: LogLevelSchema.exactOptional(),
    WirelessGatewayLogOptions: WirelessGatewayLogOptionListSchema.exactOptional(),
    WirelessDeviceLogOptions: WirelessDeviceLogOptionListSchema.exactOptional(),
  })
  .meta({ ref: 'GetLogLevelsByResourceTypesResponse' })

export type GetLogLevelsByResourceTypesResponse = z.infer<
  typeof GetLogLevelsByResourceTypesResponseSchema
>

export const MulticastGroupNameSchema = z
  .string()
  .max(256)
  .meta({ description: 'The name of the multicast group.' })
  .meta({ ref: 'MulticastGroupName' })

export type MulticastGroupName = z.infer<typeof MulticastGroupNameSchema>

export const MulticastGroupStatusSchema = z
  .string()
  .max(256)
  .meta({ description: 'The status of the multicast group.' })
  .meta({ ref: 'MulticastGroupStatus' })

export type MulticastGroupStatus = z.infer<typeof MulticastGroupStatusSchema>

export const NumberOfDevicesRequestedSchema = z
  .int()
  .meta({
    description: 'Number of devices that are requested to be associated with the multicast group.',
  })
  .meta({ ref: 'NumberOfDevicesRequested' })

export type NumberOfDevicesRequested = z.infer<typeof NumberOfDevicesRequestedSchema>

export const NumberOfDevicesInGroupSchema = z
  .int()
  .meta({ description: 'Number of devices that are associated to the multicast group.' })
  .meta({ ref: 'NumberOfDevicesInGroup' })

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
  .meta({ ref: 'LoRaWANMulticastGet' })

export type LoRaWANMulticastGet = z.infer<typeof LoRaWANMulticastGetSchema>

export const GetMulticastGroupResponseSchema = z
  .object({
    Arn: MulticastGroupArnSchema.exactOptional(),
    Id: MulticastGroupIdSchema.exactOptional(),
    Name: MulticastGroupNameSchema.exactOptional(),
    Description: DescriptionSchema.exactOptional(),
    Status: MulticastGroupStatusSchema.exactOptional(),
    LoRaWAN: LoRaWANMulticastGetSchema.exactOptional(),
    CreatedAt: CreatedAtSchema.exactOptional(),
  })
  .meta({ ref: 'GetMulticastGroupResponse' })

export type GetMulticastGroupResponse = z.infer<typeof GetMulticastGroupResponseSchema>

export const DlDrSchema = z
  .int()
  .min(0)
  .max(15)
  .meta({ description: 'Downlink data rate.' })
  .meta({ ref: 'DlDr' })

export type DlDr = z.infer<typeof DlDrSchema>

export const DlFreqSchema = z
  .int()
  .min(100000000)
  .max(1000000000)
  .meta({ description: 'Downlink frequency.' })
  .meta({ ref: 'DlFreq' })

export type DlFreq = z.infer<typeof DlFreqSchema>

export const SessionStartTimeTimestampSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'Timestamp of when the multicast group session is to start.' })
  .meta({ ref: 'SessionStartTimeTimestamp' })

export type SessionStartTimeTimestamp = z.infer<typeof SessionStartTimeTimestampSchema>

export const SessionTimeoutSchema = z
  .int()
  .min(60)
  .max(172800)
  .meta({ description: 'How long before a multicast group session is to timeout.' })
  .meta({ ref: 'SessionTimeout' })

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
  .meta({ ref: 'LoRaWANMulticastSession' })

export type LoRaWANMulticastSession = z.infer<typeof LoRaWANMulticastSessionSchema>

export const GetMulticastGroupSessionResponseSchema = z
  .object({ LoRaWAN: LoRaWANMulticastSessionSchema.exactOptional() })
  .meta({ ref: 'GetMulticastGroupSessionResponse' })

export type GetMulticastGroupSessionResponse = z.infer<
  typeof GetMulticastGroupSessionResponseSchema
>

export const TraceContentSchema = z
  .object({
    WirelessDeviceFrameInfo: WirelessDeviceFrameInfoSchema.exactOptional(),
    LogLevel: LogLevelSchema.exactOptional(),
  })
  .meta({ description: 'Trace content for your wireless gateway and wireless device resources.' })
  .meta({ ref: 'TraceContent' })

export type TraceContent = z.infer<typeof TraceContentSchema>

export const WirelessDeviceListSchema = z
  .array(WirelessDeviceIdSchema)
  .min(0)
  .max(250)
  .meta({ ref: 'WirelessDeviceList' })

export type WirelessDeviceList = z.infer<typeof WirelessDeviceListSchema>

export const WirelessGatewayListSchema = z
  .array(WirelessGatewayIdSchema)
  .meta({ ref: 'WirelessGatewayList' })

export type WirelessGatewayList = z.infer<typeof WirelessGatewayListSchema>

export const GetNetworkAnalyzerConfigurationResponseSchema = z
  .object({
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
  .meta({ ref: 'GetNetworkAnalyzerConfigurationResponse' })

export type GetNetworkAnalyzerConfigurationResponse = z.infer<
  typeof GetNetworkAnalyzerConfigurationResponseSchema
>

export const FingerprintSchema = z
  .string()
  .regex(/[a-fA-F0-9]{64}/)
  .length(64)
  .meta({ ref: 'Fingerprint' })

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
  .meta({ ref: 'SidewalkAccountInfoWithFingerprint' })

export type SidewalkAccountInfoWithFingerprint = z.infer<
  typeof SidewalkAccountInfoWithFingerprintSchema
>

export const AccountLinkedSchema = z.boolean().meta({ ref: 'AccountLinked' })

export type AccountLinked = z.infer<typeof AccountLinkedSchema>

export const GetPartnerAccountResponseSchema = z
  .object({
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
  .meta({ ref: 'GetPartnerAccountResponse' })

export type GetPartnerAccountResponse = z.infer<typeof GetPartnerAccountResponseSchema>

export const PositionCoordinateValueSchema = z.float32().meta({ ref: 'PositionCoordinateValue' })

export type PositionCoordinateValue = z.infer<typeof PositionCoordinateValueSchema>

export const PositionCoordinateSchema = z
  .array(PositionCoordinateValueSchema)
  .meta({ ref: 'PositionCoordinate' })

export type PositionCoordinate = z.infer<typeof PositionCoordinateSchema>

export const HorizontalAccuracySchema = z.float32().min(0).meta({ ref: 'HorizontalAccuracy' })

export type HorizontalAccuracy = z.infer<typeof HorizontalAccuracySchema>

export const VerticalAccuracySchema = z.float32().min(0).meta({ ref: 'VerticalAccuracy' })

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
  .meta({ ref: 'Accuracy' })

export type Accuracy = z.infer<typeof AccuracySchema>

export const PositionSolverTypeSchema = z.literal('GNSS').meta({ ref: 'PositionSolverType' })

export type PositionSolverType = z.infer<typeof PositionSolverTypeSchema>

export const PositionSolverProviderSchema = z
  .literal('Semtech')
  .meta({ ref: 'PositionSolverProvider' })

export type PositionSolverProvider = z.infer<typeof PositionSolverProviderSchema>

export const PositionSolverVersionSchema = z
  .string()
  .min(0)
  .max(50)
  .meta({ ref: 'PositionSolverVersion' })

export type PositionSolverVersion = z.infer<typeof PositionSolverVersionSchema>

export const ISODateTimeStringSchema = z
  .string()
  .regex(
    /^([\+-]?\d{4}(?!\d{2}\b))((-?)((0[1-9]|1[0-2])(\3([12]\d|0[1-9]|3[01]))?|W([0-4]\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\d|[12]\d{2}|3([0-5]\d|6[1-6])))([T\s]((([01]\d|2[0-3])((:?)[0-5]\d)?|24\:?00)([\.,]\d+(?!:))?)?(\17[0-5]\d([\.,]\d+)?)?([zZ]|([\+-])([01]\d|2[0-3]):?([0-5]\d)?)?)?)?$/,
  )
  .meta({ ref: 'ISODateTimeString' })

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
  .meta({ ref: 'GetPositionResponse' })

export type GetPositionResponse = z.infer<typeof GetPositionResponseSchema>

export const PositionConfigurationStatusSchema = z
  .enum(['Enabled', 'Disabled'])
  .meta({ ref: 'PositionConfigurationStatus' })

export type PositionConfigurationStatus = z.infer<typeof PositionConfigurationStatusSchema>

export const PositionConfigurationFecSchema = z
  .enum(['ROSE', 'NONE'])
  .meta({ ref: 'PositionConfigurationFec' })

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
  .meta({ ref: 'SemtechGnssDetail' })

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
  .meta({ ref: 'PositionSolverDetails' })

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
  .meta({ ref: 'GetPositionConfigurationResponse' })

export type GetPositionConfigurationResponse = z.infer<
  typeof GetPositionConfigurationResponseSchema
>

export const GeoJsonPayloadSchema = z.string().meta({ ref: 'GeoJsonPayload' })

export type GeoJsonPayload = z.infer<typeof GeoJsonPayloadSchema>

export const GetPositionEstimateResponseSchema = z
  .object({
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
  .meta({ ref: 'GetPositionEstimateResponse' })

export type GetPositionEstimateResponse = z.infer<typeof GetPositionEstimateResponseSchema>

export const MacAddressSchema = z
  .string()
  .regex(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/)
  .min(12)
  .max(17)
  .meta({ ref: 'MacAddress' })

export type MacAddress = z.infer<typeof MacAddressSchema>

export const RSSSchema = z.int().min(-128).max(0).meta({ ref: 'RSS' })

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
  .meta({ ref: 'WiFiAccessPoint' })

export type WiFiAccessPoint = z.infer<typeof WiFiAccessPointSchema>

export const MCCSchema = z.int().min(200).max(999).meta({ ref: 'MCC' })

export type MCC = z.infer<typeof MCCSchema>

export const MNCSchema = z.int().min(0).max(999).meta({ ref: 'MNC' })

export type MNC = z.infer<typeof MNCSchema>

export const LACSchema = z.int().min(1).max(65535).meta({ ref: 'LAC' })

export type LAC = z.infer<typeof LACSchema>

export const GeranCidSchema = z.int().min(0).max(65535).meta({ ref: 'GeranCid' })

export type GeranCid = z.infer<typeof GeranCidSchema>

export const BSICSchema = z.int().min(0).max(63).meta({ ref: 'BSIC' })

export type BSIC = z.infer<typeof BSICSchema>

export const BCCHSchema = z.int().min(0).max(1023).meta({ ref: 'BCCH' })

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
  .meta({ ref: 'GsmLocalId' })

export type GsmLocalId = z.infer<typeof GsmLocalIdSchema>

export const GsmTimingAdvanceSchema = z.int().min(0).max(63).meta({ ref: 'GsmTimingAdvance' })

export type GsmTimingAdvance = z.infer<typeof GsmTimingAdvanceSchema>

export const RxLevelSchema = z.int().min(-110).max(-25).meta({ ref: 'RxLevel' })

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
  .meta({ ref: 'GlobalIdentity' })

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
  .meta({ ref: 'GsmNmrObj' })

export type GsmNmrObj = z.infer<typeof GsmNmrObjSchema>

export const GsmNmrListSchema = z.array(GsmNmrObjSchema).min(1).max(32).meta({ ref: 'GsmNmrList' })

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
  .meta({ ref: 'GsmObj' })

export type GsmObj = z.infer<typeof GsmObjSchema>

export const GsmListSchema = z.array(GsmObjSchema).min(1).max(16).meta({ ref: 'GsmList' })

export type GsmList = z.infer<typeof GsmListSchema>

export const UtranCidSchema = z.int().min(0).max(268435455).meta({ ref: 'UtranCid' })

export type UtranCid = z.infer<typeof UtranCidSchema>

export const UARFCNDLSchema = z.int().min(0).max(16383).meta({ ref: 'UARFCNDL' })

export type UARFCNDL = z.infer<typeof UARFCNDLSchema>

export const PSCSchema = z.int().min(0).max(511).meta({ ref: 'PSC' })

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
  .meta({ ref: 'WcdmaLocalId' })

export type WcdmaLocalId = z.infer<typeof WcdmaLocalIdSchema>

export const RSCPSchema = z.int().min(-120).max(-25).meta({ ref: 'RSCP' })

export type RSCP = z.infer<typeof RSCPSchema>

export const PathLossSchema = z.int().min(46).max(158).meta({ ref: 'PathLoss' })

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
  .meta({ ref: 'WcdmaNmrObj' })

export type WcdmaNmrObj = z.infer<typeof WcdmaNmrObjSchema>

export const WcdmaNmrListSchema = z
  .array(WcdmaNmrObjSchema)
  .min(1)
  .max(32)
  .meta({ ref: 'WcdmaNmrList' })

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
  .meta({ ref: 'WcdmaObj' })

export type WcdmaObj = z.infer<typeof WcdmaObjSchema>

export const WcdmaListSchema = z.array(WcdmaObjSchema).min(1).max(16).meta({ ref: 'WcdmaList' })

export type WcdmaList = z.infer<typeof WcdmaListSchema>

export const UARFCNSchema = z.int().min(0).max(16383).meta({ ref: 'UARFCN' })

export type UARFCN = z.infer<typeof UARFCNSchema>

export const CellParamsSchema = z.int().min(0).max(127).meta({ ref: 'CellParams' })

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
  .meta({ ref: 'TdscdmaLocalId' })

export type TdscdmaLocalId = z.infer<typeof TdscdmaLocalIdSchema>

export const TdscdmaTimingAdvanceSchema = z
  .int()
  .min(0)
  .max(1530)
  .meta({ ref: 'TdscdmaTimingAdvance' })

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
  .meta({ ref: 'TdscdmaNmrObj' })

export type TdscdmaNmrObj = z.infer<typeof TdscdmaNmrObjSchema>

export const TdscdmaNmrListSchema = z
  .array(TdscdmaNmrObjSchema)
  .min(1)
  .max(32)
  .meta({ ref: 'TdscdmaNmrList' })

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
  .meta({ ref: 'TdscdmaObj' })

export type TdscdmaObj = z.infer<typeof TdscdmaObjSchema>

export const TdscdmaListSchema = z
  .array(TdscdmaObjSchema)
  .min(1)
  .max(16)
  .meta({ ref: 'TdscdmaList' })

export type TdscdmaList = z.infer<typeof TdscdmaListSchema>

export const EutranCidSchema = z.int().min(0).max(268435455).meta({ ref: 'EutranCid' })

export type EutranCid = z.infer<typeof EutranCidSchema>

export const TACSchema = z.int().min(0).max(65535).meta({ ref: 'TAC' })

export type TAC = z.infer<typeof TACSchema>

export const PCISchema = z.int().min(0).max(503).meta({ ref: 'PCI' })

export type PCI = z.infer<typeof PCISchema>

export const EARFCNSchema = z.int().min(0).max(262143).meta({ ref: 'EARFCN' })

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
  .meta({ ref: 'LteLocalId' })

export type LteLocalId = z.infer<typeof LteLocalIdSchema>

export const LteTimingAdvanceSchema = z.int().min(0).max(1282).meta({ ref: 'LteTimingAdvance' })

export type LteTimingAdvance = z.infer<typeof LteTimingAdvanceSchema>

export const RSRPSchema = z.int().min(-140).max(-44).meta({ ref: 'RSRP' })

export type RSRP = z.infer<typeof RSRPSchema>

export const RSRQSchema = z.float32().min(-19.5).max(-3).meta({ ref: 'RSRQ' })

export type RSRQ = z.infer<typeof RSRQSchema>

export const NRCapableSchema = z.boolean().meta({ ref: 'NRCapable' })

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
  .meta({ ref: 'LteNmrObj' })

export type LteNmrObj = z.infer<typeof LteNmrObjSchema>

export const LteNmrListSchema = z.array(LteNmrObjSchema).min(1).max(32).meta({ ref: 'LteNmrList' })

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
  .meta({ ref: 'LteObj' })

export type LteObj = z.infer<typeof LteObjSchema>

export const LteListSchema = z.array(LteObjSchema).min(1).max(16).meta({ ref: 'LteList' })

export type LteList = z.infer<typeof LteListSchema>

export const SystemIdSchema = z.int().min(1).max(32767).meta({ ref: 'SystemId' })

export type SystemId = z.infer<typeof SystemIdSchema>

export const NetworkIdSchema = z.int().min(0).max(65535).meta({ ref: 'NetworkId' })

export type NetworkId = z.infer<typeof NetworkIdSchema>

export const BaseStationIdSchema = z.int().min(0).max(65535).meta({ ref: 'BaseStationId' })

export type BaseStationId = z.infer<typeof BaseStationIdSchema>

export const RegistrationZoneSchema = z.int().min(0).max(4095).meta({ ref: 'RegistrationZone' })

export type RegistrationZone = z.infer<typeof RegistrationZoneSchema>

export const PnOffsetSchema = z.int().min(0).max(511).meta({ ref: 'PnOffset' })

export type PnOffset = z.infer<typeof PnOffsetSchema>

export const CdmaChannelSchema = z.int().min(0).max(4095).meta({ ref: 'CdmaChannel' })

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
  .meta({ ref: 'CdmaLocalId' })

export type CdmaLocalId = z.infer<typeof CdmaLocalIdSchema>

export const PilotPowerSchema = z.int().min(-142).max(-49).meta({ ref: 'PilotPower' })

export type PilotPower = z.infer<typeof PilotPowerSchema>

export const BaseLatSchema = z.float32().min(-90).max(90).meta({ ref: 'BaseLat' })

export type BaseLat = z.infer<typeof BaseLatSchema>

export const BaseLngSchema = z.float32().min(-180).max(180).meta({ ref: 'BaseLng' })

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
  .meta({ ref: 'CdmaNmrObj' })

export type CdmaNmrObj = z.infer<typeof CdmaNmrObjSchema>

export const CdmaNmrListSchema = z
  .array(CdmaNmrObjSchema)
  .min(1)
  .max(32)
  .meta({ ref: 'CdmaNmrList' })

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
  .meta({ ref: 'CdmaObj' })

export type CdmaObj = z.infer<typeof CdmaObjSchema>

export const CdmaListSchema = z.array(CdmaObjSchema).min(1).max(16).meta({ ref: 'CdmaList' })

export type CdmaList = z.infer<typeof CdmaListSchema>

export const IPAddressSchema = z.string().meta({ ref: 'IPAddress' })

export type IPAddress = z.infer<typeof IPAddressSchema>

export const GnssNavSchema = z.string().max(2048).meta({ ref: 'GnssNav' })

export type GnssNav = z.infer<typeof GnssNavSchema>

export const GPSTSchema = z.float32().meta({ ref: 'GPST' })

export type GPST = z.infer<typeof GPSTSchema>

export const CaptureTimeAccuracySchema = z.float32().meta({ ref: 'CaptureTimeAccuracy' })

export type CaptureTimeAccuracy = z.infer<typeof CaptureTimeAccuracySchema>

export const CoordinateSchema = z.float32().meta({ ref: 'Coordinate' })

export type Coordinate = z.infer<typeof CoordinateSchema>

export const AssistPositionSchema = z
  .array(CoordinateSchema)
  .length(2)
  .meta({ ref: 'AssistPosition' })

export type AssistPosition = z.infer<typeof AssistPositionSchema>

export const Use2DSolverSchema = z.boolean().meta({ ref: 'Use2DSolver' })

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
  .meta({ ref: 'SidewalkEventNotificationConfigurations' })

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
  .meta({ ref: 'DeviceRegistrationStateEventConfiguration' })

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
  .meta({ ref: 'ProximityEventConfiguration' })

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
  .meta({ ref: 'LoRaWANJoinEventNotificationConfigurations' })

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
  .meta({ ref: 'JoinEventConfiguration' })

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
  .meta({ ref: 'LoRaWANConnectionStatusEventNotificationConfigurations' })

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
  .meta({ ref: 'ConnectionStatusEventConfiguration' })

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
  .meta({ ref: 'MessageDeliveryStatusEventConfiguration' })

export type MessageDeliveryStatusEventConfiguration = z.infer<
  typeof MessageDeliveryStatusEventConfigurationSchema
>

export const GetResourceEventConfigurationResponseSchema = z
  .object({
    DeviceRegistrationState: z
      .intersection(
        DeviceRegistrationStateEventConfigurationSchema,
        z
          .any()
          .meta({ description: 'Event configuration for the device registration state event.' }),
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
  .meta({ ref: 'GetResourceEventConfigurationResponse' })

export type GetResourceEventConfigurationResponse = z.infer<
  typeof GetResourceEventConfigurationResponseSchema
>

export const GetResourceLogLevelResponseSchema = z
  .object({ LogLevel: LogLevelSchema.exactOptional() })
  .meta({ ref: 'GetResourceLogLevelResponse' })

export type GetResourceLogLevelResponse = z.infer<typeof GetResourceLogLevelResponseSchema>

export const GetResourcePositionResponseSchema = z
  .object({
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
  .meta({ ref: 'GetResourcePositionResponse' })

export type GetResourcePositionResponse = z.infer<typeof GetResourcePositionResponseSchema>

export const WirelessGatewayServiceTypeSchema = z
  .enum(['CUPS', 'LNS'])
  .meta({ ref: 'WirelessGatewayServiceType' })

export type WirelessGatewayServiceType = z.infer<typeof WirelessGatewayServiceTypeSchema>

export const EndPointSchema = z.string().min(1).max(256).meta({ ref: 'EndPoint' })

export type EndPoint = z.infer<typeof EndPointSchema>

export const CertificatePEMSchema = z
  .string()
  .regex(/[^-A-Za-z0-9\+\/=]\|=[^=]\|=\{3,\}$\{1,4096\}/)
  .min(1)
  .max(4096)
  .meta({ ref: 'CertificatePEM' })

export type CertificatePEM = z.infer<typeof CertificatePEMSchema>

export const GetServiceEndpointResponseSchema = z
  .object({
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
  .meta({ ref: 'GetServiceEndpointResponse' })

export type GetServiceEndpointResponse = z.infer<typeof GetServiceEndpointResponseSchema>

export const ServiceProfileNameSchema = z.string().max(256).meta({ ref: 'ServiceProfileName' })

export type ServiceProfileName = z.infer<typeof ServiceProfileNameSchema>

export const UlRateSchema = z.int().min(0).max(2147483647).meta({ ref: 'UlRate' })

export type UlRate = z.infer<typeof UlRateSchema>

export const UlBucketSizeSchema = z.int().min(0).max(2147483647).meta({ ref: 'UlBucketSize' })

export type UlBucketSize = z.infer<typeof UlBucketSizeSchema>

export const UlRatePolicySchema = z.string().max(256).meta({ ref: 'UlRatePolicy' })

export type UlRatePolicy = z.infer<typeof UlRatePolicySchema>

export const DlRateSchema = z.int().min(0).max(2147483647).meta({ ref: 'DlRate' })

export type DlRate = z.infer<typeof DlRateSchema>

export const DlBucketSizeSchema = z.int().min(0).max(2147483647).meta({ ref: 'DlBucketSize' })

export type DlBucketSize = z.infer<typeof DlBucketSizeSchema>

export const DlRatePolicySchema = z.string().max(256).meta({ ref: 'DlRatePolicy' })

export type DlRatePolicy = z.infer<typeof DlRatePolicySchema>

export const DevStatusReqFreqSchema = z
  .int()
  .min(0)
  .max(2147483647)
  .meta({ ref: 'DevStatusReqFreq' })

export type DevStatusReqFreq = z.infer<typeof DevStatusReqFreqSchema>

export const ReportDevStatusBatterySchema = z.boolean().meta({ ref: 'ReportDevStatusBattery' })

export type ReportDevStatusBattery = z.infer<typeof ReportDevStatusBatterySchema>

export const ReportDevStatusMarginSchema = z.boolean().meta({ ref: 'ReportDevStatusMargin' })

export type ReportDevStatusMargin = z.infer<typeof ReportDevStatusMarginSchema>

export const DrMinSchema = z.int().min(0).max(15).meta({ ref: 'DrMin' })

export type DrMin = z.infer<typeof DrMinSchema>

export const DrMaxSchema = z.int().min(0).max(15).meta({ ref: 'DrMax' })

export type DrMax = z.infer<typeof DrMaxSchema>

export const ChannelMaskSchema = z.string().max(2048).meta({ ref: 'ChannelMask' })

export type ChannelMask = z.infer<typeof ChannelMaskSchema>

export const HrAllowedSchema = z.boolean().meta({ ref: 'HrAllowed' })

export type HrAllowed = z.infer<typeof HrAllowedSchema>

export const NwkGeoLocSchema = z.boolean().meta({ ref: 'NwkGeoLoc' })

export type NwkGeoLoc = z.infer<typeof NwkGeoLocSchema>

export const TargetPerSchema = z.int().min(0).max(100).meta({ ref: 'TargetPer' })

export type TargetPer = z.infer<typeof TargetPerSchema>

export const MinGwDiversitySchema = z.int().min(1).max(100).meta({ ref: 'MinGwDiversity' })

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
  .meta({ ref: 'LoRaWANGetServiceProfileInfo' })

export type LoRaWANGetServiceProfileInfo = z.infer<typeof LoRaWANGetServiceProfileInfoSchema>

export const GetServiceProfileResponseSchema = z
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
    LoRaWAN: z
      .intersection(
        LoRaWANGetServiceProfileInfoSchema,
        z.any().meta({ description: 'Information about the service profile.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetServiceProfileResponse' })

export type GetServiceProfileResponse = z.infer<typeof GetServiceProfileResponseSchema>

export const WirelessDeviceNameSchema = z.string().max(256).meta({ ref: 'WirelessDeviceName' })

export type WirelessDeviceName = z.infer<typeof WirelessDeviceNameSchema>

export const ThingNameSchema = z.string().meta({ ref: 'ThingName' })

export type ThingName = z.infer<typeof ThingNameSchema>

export const ThingArnSchema = z.string().meta({ ref: 'ThingArn' })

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
  .meta({ ref: 'LoRaWANDevice' })

export type LoRaWANDevice = z.infer<typeof LoRaWANDeviceSchema>

export const SidewalkIdSchema = z
  .string()
  .max(256)
  .meta({ description: 'The sidewalk device identification.' })
  .meta({ ref: 'SidewalkId' })

export type SidewalkId = z.infer<typeof SidewalkIdSchema>

export const SidewalkManufacturingSnSchema = z
  .string()
  .max(64)
  .meta({ ref: 'SidewalkManufacturingSn' })

export type SidewalkManufacturingSn = z.infer<typeof SidewalkManufacturingSnSchema>

export const SigningAlgSchema = z
  .enum(['Ed25519', 'P256r1'])
  .meta({ description: 'The certificate chain algorithm provided by sidewalk.' })
  .meta({ ref: 'SigningAlg' })

export type SigningAlg = z.infer<typeof SigningAlgSchema>

export const CertificateValueSchema = z
  .string()
  .min(0)
  .max(2048)
  .meta({ description: 'Certificate value.' })
  .meta({ ref: 'CertificateValue' })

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
  .meta({ ref: 'CertificateList' })

export type CertificateList = z.infer<typeof CertificateListSchema>

export const DeviceCertificateListSchema = z
  .array(CertificateListSchema)
  .meta({ description: 'List of device certificate chain.' })
  .meta({ ref: 'DeviceCertificateList' })

export type DeviceCertificateList = z.infer<typeof DeviceCertificateListSchema>

export const PrivateKeysListSchema = z.array(CertificateListSchema).meta({ ref: 'PrivateKeysList' })

export type PrivateKeysList = z.infer<typeof PrivateKeysListSchema>

export const WirelessDeviceSidewalkStatusSchema = z
  .enum(['PROVISIONED', 'REGISTERED', 'ACTIVATED', 'UNKNOWN'])
  .meta({ ref: 'WirelessDeviceSidewalkStatus' })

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
  .meta({ ref: 'SidewalkDevice' })

export type SidewalkDevice = z.infer<typeof SidewalkDeviceSchema>

export const PositioningConfigStatusSchema = z
  .enum(['Enabled', 'Disabled'])
  .meta({ ref: 'PositioningConfigStatus' })

export type PositioningConfigStatus = z.infer<typeof PositioningConfigStatusSchema>

export const GetWirelessDeviceResponseSchema = z
  .object({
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
        z
          .any()
          .meta({ description: 'The name of the destination to which the device is assigned.' }),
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
  .meta({ ref: 'GetWirelessDeviceResponse' })

export type GetWirelessDeviceResponse = z.infer<typeof GetWirelessDeviceResponseSchema>

export const ImportTaskIdSchema = z.string().max(256).meta({ ref: 'ImportTaskId' })

export type ImportTaskId = z.infer<typeof ImportTaskIdSchema>

export const ImportTaskArnSchema = z.string().max(128).meta({ ref: 'ImportTaskArn' })

export type ImportTaskArn = z.infer<typeof ImportTaskArnSchema>

export const DeviceCreationFileSchema = z.string().max(1024).meta({ ref: 'DeviceCreationFile' })

export type DeviceCreationFile = z.infer<typeof DeviceCreationFileSchema>

export const DeviceCreationFileListSchema = z
  .array(DeviceCreationFileSchema)
  .meta({ ref: 'DeviceCreationFileList' })

export type DeviceCreationFileList = z.infer<typeof DeviceCreationFileListSchema>

export const RoleSchema = z.string().max(2048).meta({ ref: 'Role' })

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
  .meta({ ref: 'SidewalkGetStartImportInfo' })

export type SidewalkGetStartImportInfo = z.infer<typeof SidewalkGetStartImportInfoSchema>

export const CreationTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'CreationTime' })

export type CreationTime = z.infer<typeof CreationTimeSchema>

export const ImportTaskStatusSchema = z
  .enum(['INITIALIZING', 'INITIALIZED', 'PENDING', 'COMPLETE', 'FAILED', 'DELETING'])
  .meta({ ref: 'ImportTaskStatus' })

export type ImportTaskStatus = z.infer<typeof ImportTaskStatusSchema>

export const StatusReasonSchema = z.string().meta({ ref: 'StatusReason' })

export type StatusReason = z.infer<typeof StatusReasonSchema>

export const ImportedWirelessDeviceCountSchema = z
  .int()
  .meta({ ref: 'ImportedWirelessDeviceCount' })

export type ImportedWirelessDeviceCount = z.infer<typeof ImportedWirelessDeviceCountSchema>

export const GetWirelessDeviceImportTaskResponseSchema = z
  .object({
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
      .intersection(
        ImportTaskStatusSchema,
        z.any().meta({ description: 'The import task status.' }),
      )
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
  .meta({ ref: 'GetWirelessDeviceImportTaskResponse' })

export type GetWirelessDeviceImportTaskResponse = z.infer<
  typeof GetWirelessDeviceImportTaskResponseSchema
>

export const IntegerSchema = z.int().meta({ ref: 'Integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const DoubleSchema = z.number().meta({ ref: 'Double' })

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
  .meta({ ref: 'LoRaWANGatewayMetadata' })

export type LoRaWANGatewayMetadata = z.infer<typeof LoRaWANGatewayMetadataSchema>

export const LoRaWANGatewayMetadataListSchema = z
  .array(LoRaWANGatewayMetadataSchema)
  .meta({ ref: 'LoRaWANGatewayMetadataList' })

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
  .meta({ ref: 'LoRaWANDeviceMetadata' })

export type LoRaWANDeviceMetadata = z.infer<typeof LoRaWANDeviceMetadataSchema>

export const BatteryLevelSchema = z
  .enum(['normal', 'low', 'critical'])
  .meta({ description: 'Sidewalk device battery level.' })
  .meta({ ref: 'BatteryLevel' })

export type BatteryLevel = z.infer<typeof BatteryLevelSchema>

export const EventSchema = z
  .enum(['discovered', 'lost', 'ack', 'nack', 'passthrough'])
  .meta({ description: 'Sidewalk device status notification.' })
  .meta({ ref: 'Event' })

export type Event = z.infer<typeof EventSchema>

export const DeviceStateSchema = z
  .enum(['Provisioned', 'RegisteredNotSeen', 'RegisteredReachable', 'RegisteredUnreachable'])
  .meta({ description: 'Device state defines the device status of sidewalk device.' })
  .meta({ ref: 'DeviceState' })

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
  .meta({ ref: 'SidewalkDeviceMetadata' })

export type SidewalkDeviceMetadata = z.infer<typeof SidewalkDeviceMetadataSchema>

export const GetWirelessDeviceStatisticsResponseSchema = z
  .object({
    WirelessDeviceId: z
      .intersection(
        WirelessDeviceIdSchema,
        z.any().meta({ description: 'The ID of the wireless device.' }),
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
  .meta({ ref: 'GetWirelessDeviceStatisticsResponse' })

export type GetWirelessDeviceStatisticsResponse = z.infer<
  typeof GetWirelessDeviceStatisticsResponseSchema
>

export const WirelessGatewayNameSchema = z.string().max(256).meta({ ref: 'WirelessGatewayName' })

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
  .meta({ ref: 'LoRaWANGateway' })

export type LoRaWANGateway = z.infer<typeof LoRaWANGatewaySchema>

export const GetWirelessGatewayResponseSchema = z
  .object({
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
  .meta({ ref: 'GetWirelessGatewayResponse' })

export type GetWirelessGatewayResponse = z.infer<typeof GetWirelessGatewayResponseSchema>

export const GetWirelessGatewayCertificateResponseSchema = z
  .object({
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
  .meta({ ref: 'GetWirelessGatewayCertificateResponse' })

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
  .meta({ ref: 'LoRaWANGatewayCurrentVersion' })

export type LoRaWANGatewayCurrentVersion = z.infer<typeof LoRaWANGatewayCurrentVersionSchema>

export const GetWirelessGatewayFirmwareInformationResponseSchema = z
  .object({
    LoRaWAN: z
      .intersection(
        LoRaWANGatewayCurrentVersionSchema,
        z.any().meta({ description: "Information about the wireless gateway's firmware." }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetWirelessGatewayFirmwareInformationResponse' })

export type GetWirelessGatewayFirmwareInformationResponse = z.infer<
  typeof GetWirelessGatewayFirmwareInformationResponseSchema
>

export const ConnectionStatusSchema = z
  .enum(['Connected', 'Disconnected'])
  .meta({ ref: 'ConnectionStatus' })

export type ConnectionStatus = z.infer<typeof ConnectionStatusSchema>

export const GetWirelessGatewayStatisticsResponseSchema = z
  .object({
    WirelessGatewayId: z
      .intersection(
        WirelessGatewayIdSchema,
        z.any().meta({ description: 'The ID of the wireless gateway.' }),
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
    ConnectionStatus: z
      .intersection(
        ConnectionStatusSchema,
        z.any().meta({ description: 'The connection status of the wireless gateway.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetWirelessGatewayStatisticsResponse' })

export type GetWirelessGatewayStatisticsResponse = z.infer<
  typeof GetWirelessGatewayStatisticsResponseSchema
>

export const GetWirelessGatewayTaskResponseSchema = z
  .object({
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
        z
          .any()
          .meta({ description: 'The date and time when the most recent uplink was received.' }),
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
  .meta({ ref: 'GetWirelessGatewayTaskResponse' })

export type GetWirelessGatewayTaskResponse = z.infer<typeof GetWirelessGatewayTaskResponseSchema>

export const AutoCreateTasksSchema = z.boolean().meta({ ref: 'AutoCreateTasks' })

export type AutoCreateTasks = z.infer<typeof AutoCreateTasksSchema>

export const WirelessGatewayTaskNameSchema = z
  .string()
  .min(1)
  .max(2048)
  .meta({ ref: 'WirelessGatewayTaskName' })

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
  .meta({ ref: 'UpdateWirelessGatewayTaskCreate' })

export type UpdateWirelessGatewayTaskCreate = z.infer<typeof UpdateWirelessGatewayTaskCreateSchema>

export const GetWirelessGatewayTaskDefinitionResponseSchema = z
  .object({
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
  .meta({ ref: 'GetWirelessGatewayTaskDefinitionResponse' })

export type GetWirelessGatewayTaskDefinitionResponse = z.infer<
  typeof GetWirelessGatewayTaskDefinitionResponseSchema
>

export const NextTokenSchema = z.string().max(4096).meta({ ref: 'NextToken' })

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
  .meta({ ref: 'Destinations' })

export type Destinations = z.infer<typeof DestinationsSchema>

export const DestinationListSchema = z.array(DestinationsSchema).meta({ ref: 'DestinationList' })

export type DestinationList = z.infer<typeof DestinationListSchema>

export const ListDestinationsResponseSchema = z
  .object({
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
      .intersection(
        DestinationListSchema,
        z.any().meta({ description: 'The list of destinations.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDestinationsResponse' })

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
  .meta({ ref: 'DeviceProfile' })

export type DeviceProfile = z.infer<typeof DeviceProfileSchema>

export const DeviceProfileListSchema = z
  .array(DeviceProfileSchema)
  .meta({ ref: 'DeviceProfileList' })

export type DeviceProfileList = z.infer<typeof DeviceProfileListSchema>

export const ListDeviceProfilesResponseSchema = z
  .object({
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
  .meta({ ref: 'ListDeviceProfilesResponse' })

export type ListDeviceProfilesResponse = z.infer<typeof ListDeviceProfilesResponseSchema>

export const OnboardStatusSchema = z
  .enum(['INITIALIZED', 'PENDING', 'ONBOARDED', 'FAILED'])
  .meta({ ref: 'OnboardStatus' })

export type OnboardStatus = z.infer<typeof OnboardStatusSchema>

export const OnboardStatusReasonSchema = z.string().meta({ ref: 'OnboardStatusReason' })

export type OnboardStatusReason = z.infer<typeof OnboardStatusReasonSchema>

export const LastUpdateTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'LastUpdateTime' })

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
  .meta({ ref: 'ImportedSidewalkDevice' })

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
  .meta({ ref: 'ImportedWirelessDevice' })

export type ImportedWirelessDevice = z.infer<typeof ImportedWirelessDeviceSchema>

export const ImportedWirelessDeviceListSchema = z
  .array(ImportedWirelessDeviceSchema)
  .meta({ ref: 'ImportedWirelessDeviceList' })

export type ImportedWirelessDeviceList = z.infer<typeof ImportedWirelessDeviceListSchema>

export const ListDevicesForWirelessDeviceImportTaskResponseSchema = z
  .object({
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
  .meta({ ref: 'ListDevicesForWirelessDeviceImportTaskResponse' })

export type ListDevicesForWirelessDeviceImportTaskResponse = z.infer<
  typeof ListDevicesForWirelessDeviceImportTaskResponseSchema
>

export const IdentifierSchema = z.string().max(256).meta({ ref: 'Identifier' })

export type Identifier = z.infer<typeof IdentifierSchema>

export const IdentifierTypeSchema = z
  .enum(['PartnerAccountId', 'DevEui', 'GatewayEui', 'WirelessDeviceId', 'WirelessGatewayId'])
  .meta({ ref: 'IdentifierType' })

export type IdentifierType = z.infer<typeof IdentifierTypeSchema>

export const EventNotificationPartnerTypeSchema = z
  .literal('Sidewalk')
  .meta({ ref: 'EventNotificationPartnerType' })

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
  .meta({ ref: 'EventNotificationItemConfigurations' })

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
  .meta({ ref: 'EventConfigurationItem' })

export type EventConfigurationItem = z.infer<typeof EventConfigurationItemSchema>

export const EventConfigurationsListSchema = z
  .array(EventConfigurationItemSchema)
  .meta({ ref: 'EventConfigurationsList' })

export type EventConfigurationsList = z.infer<typeof EventConfigurationsListSchema>

export const ListEventConfigurationsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListEventConfigurationsResponse' })

export type ListEventConfigurationsResponse = z.infer<typeof ListEventConfigurationsResponseSchema>

export const FuotaTaskSchema = z
  .object({
    Id: FuotaTaskIdSchema.exactOptional(),
    Arn: FuotaTaskArnSchema.exactOptional(),
    Name: FuotaTaskNameSchema.exactOptional(),
  })
  .meta({ description: 'A FUOTA task.' })
  .meta({ ref: 'FuotaTask' })

export type FuotaTask = z.infer<typeof FuotaTaskSchema>

export const FuotaTaskListSchema = z
  .array(FuotaTaskSchema)
  .meta({ description: 'Lists the FUOTA tasks registered to your AWS account.' })
  .meta({ ref: 'FuotaTaskList' })

export type FuotaTaskList = z.infer<typeof FuotaTaskListSchema>

export const ListFuotaTasksResponseSchema = z
  .object({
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
  .meta({ ref: 'ListFuotaTasksResponse' })

export type ListFuotaTasksResponse = z.infer<typeof ListFuotaTasksResponseSchema>

export const MulticastGroupSchema = z
  .object({
    Id: MulticastGroupIdSchema.exactOptional(),
    Arn: MulticastGroupArnSchema.exactOptional(),
    Name: MulticastGroupNameSchema.exactOptional(),
  })
  .meta({ description: 'A multicast group.' })
  .meta({ ref: 'MulticastGroup' })

export type MulticastGroup = z.infer<typeof MulticastGroupSchema>

export const MulticastGroupListSchema = z
  .array(MulticastGroupSchema)
  .meta({ description: 'List of multicast groups.' })
  .meta({ ref: 'MulticastGroupList' })

export type MulticastGroupList = z.infer<typeof MulticastGroupListSchema>

export const ListMulticastGroupsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListMulticastGroupsResponse' })

export type ListMulticastGroupsResponse = z.infer<typeof ListMulticastGroupsResponseSchema>

export const MulticastGroupByFuotaTaskSchema = z
  .object({ Id: MulticastGroupIdSchema.exactOptional() })
  .meta({ description: 'A multicast group that is associated with a FUOTA task.' })
  .meta({ ref: 'MulticastGroupByFuotaTask' })

export type MulticastGroupByFuotaTask = z.infer<typeof MulticastGroupByFuotaTaskSchema>

export const MulticastGroupListByFuotaTaskSchema = z
  .array(MulticastGroupByFuotaTaskSchema)
  .meta({ description: 'List of multicast groups associated with a FUOTA task.' })
  .meta({ ref: 'MulticastGroupListByFuotaTask' })

export type MulticastGroupListByFuotaTask = z.infer<typeof MulticastGroupListByFuotaTaskSchema>

export const ListMulticastGroupsByFuotaTaskResponseSchema = z
  .object({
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
  .meta({ ref: 'ListMulticastGroupsByFuotaTaskResponse' })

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
  .meta({ ref: 'NetworkAnalyzerConfigurations' })

export type NetworkAnalyzerConfigurations = z.infer<typeof NetworkAnalyzerConfigurationsSchema>

export const NetworkAnalyzerConfigurationListSchema = z
  .array(NetworkAnalyzerConfigurationsSchema)
  .meta({ ref: 'NetworkAnalyzerConfigurationList' })

export type NetworkAnalyzerConfigurationList = z.infer<
  typeof NetworkAnalyzerConfigurationListSchema
>

export const ListNetworkAnalyzerConfigurationsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListNetworkAnalyzerConfigurationsResponse' })

export type ListNetworkAnalyzerConfigurationsResponse = z.infer<
  typeof ListNetworkAnalyzerConfigurationsResponseSchema
>

export const SidewalkAccountListSchema = z
  .array(SidewalkAccountInfoWithFingerprintSchema)
  .meta({ ref: 'SidewalkAccountList' })

export type SidewalkAccountList = z.infer<typeof SidewalkAccountListSchema>

export const ListPartnerAccountsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListPartnerAccountsResponse' })

export type ListPartnerAccountsResponse = z.infer<typeof ListPartnerAccountsResponseSchema>

export const PositionResourceIdentifierSchema = z
  .string()
  .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
  .meta({ ref: 'PositionResourceIdentifier' })

export type PositionResourceIdentifier = z.infer<typeof PositionResourceIdentifierSchema>

export const PositionResourceTypeSchema = z
  .enum(['WirelessDevice', 'WirelessGateway'])
  .meta({ ref: 'PositionResourceType' })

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
  .meta({ ref: 'PositionConfigurationItem' })

export type PositionConfigurationItem = z.infer<typeof PositionConfigurationItemSchema>

export const PositionConfigurationListSchema = z
  .array(PositionConfigurationItemSchema)
  .meta({ ref: 'PositionConfigurationList' })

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
  .meta({ ref: 'ListPositionConfigurationsResponse' })

export type ListPositionConfigurationsResponse = z.infer<
  typeof ListPositionConfigurationsResponseSchema
>

export const MessageIdSchema = z.string().meta({ ref: 'MessageId' })

export type MessageId = z.infer<typeof MessageIdSchema>

export const TransmitModeSchema = z.int().min(0).max(1).meta({ ref: 'TransmitMode' })

export type TransmitMode = z.infer<typeof TransmitModeSchema>

export const DownlinkModeSchema = z
  .enum(['SEQUENTIAL', 'CONCURRENT', 'USING_UPLINK_GATEWAY'])
  .meta({ ref: 'DownlinkMode' })

export type DownlinkMode = z.infer<typeof DownlinkModeSchema>

export const DownlinkFrequencySchema = z
  .int()
  .min(100000000)
  .max(1000000000)
  .meta({ ref: 'DownlinkFrequency' })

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
  .meta({ ref: 'GatewayListItem' })

export type GatewayListItem = z.infer<typeof GatewayListItemSchema>

export const GatewayListSchema = z.array(GatewayListItemSchema).meta({ ref: 'GatewayList' })

export type GatewayList = z.infer<typeof GatewayListSchema>

export const TransmissionIntervalSchema = z
  .int()
  .min(1)
  .max(604800)
  .meta({ ref: 'TransmissionInterval' })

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
  .meta({ ref: 'ParticipatingGateways' })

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
  .meta({ ref: 'LoRaWANSendDataToDevice' })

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
  .meta({ ref: 'DownlinkQueueMessage' })

export type DownlinkQueueMessage = z.infer<typeof DownlinkQueueMessageSchema>

export const DownlinkQueueMessagesListSchema = z
  .array(DownlinkQueueMessageSchema)
  .meta({ ref: 'DownlinkQueueMessagesList' })

export type DownlinkQueueMessagesList = z.infer<typeof DownlinkQueueMessagesListSchema>

export const ListQueuedMessagesResponseSchema = z
  .object({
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
  .meta({ ref: 'ListQueuedMessagesResponse' })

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
  .meta({ ref: 'ServiceProfile' })

export type ServiceProfile = z.infer<typeof ServiceProfileSchema>

export const ServiceProfileListSchema = z
  .array(ServiceProfileSchema)
  .meta({ ref: 'ServiceProfileList' })

export type ServiceProfileList = z.infer<typeof ServiceProfileListSchema>

export const ListServiceProfilesResponseSchema = z
  .object({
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
  .meta({ ref: 'ListServiceProfilesResponse' })

export type ListServiceProfilesResponse = z.infer<typeof ListServiceProfilesResponseSchema>

export const TagListSchema = z
  .array(TagSchema)
  .min(0)
  .max(200)
  .meta({
    description:
      'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
  })
  .meta({ ref: 'TagList' })

export type TagList = z.infer<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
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
  .meta({ ref: 'ListTagsForResourceResponse' })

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
  .meta({ ref: 'WirelessDeviceImportTask' })

export type WirelessDeviceImportTask = z.infer<typeof WirelessDeviceImportTaskSchema>

export const WirelessDeviceImportTaskListSchema = z
  .array(WirelessDeviceImportTaskSchema)
  .meta({ ref: 'WirelessDeviceImportTaskList' })

export type WirelessDeviceImportTaskList = z.infer<typeof WirelessDeviceImportTaskListSchema>

export const ListWirelessDeviceImportTasksResponseSchema = z
  .object({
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
  .meta({ ref: 'ListWirelessDeviceImportTasksResponse' })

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
  .meta({ ref: 'LoRaWANListDevice' })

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
  .meta({ ref: 'SidewalkListDevice' })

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
  .meta({ ref: 'FuotaDeviceStatus' })

export type FuotaDeviceStatus = z.infer<typeof FuotaDeviceStatusSchema>

export const MulticastDeviceStatusSchema = z
  .string()
  .max(256)
  .meta({ ref: 'MulticastDeviceStatus' })

export type MulticastDeviceStatus = z.infer<typeof MulticastDeviceStatusSchema>

export const McGroupIdSchema = z
  .int()
  .min(1)
  .max(256)
  .meta({ description: 'Id of the multicast group.' })
  .meta({ ref: 'McGroupId' })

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
  .meta({ ref: 'WirelessDeviceStatistics' })

export type WirelessDeviceStatistics = z.infer<typeof WirelessDeviceStatisticsSchema>

export const WirelessDeviceStatisticsListSchema = z
  .array(WirelessDeviceStatisticsSchema)
  .meta({ ref: 'WirelessDeviceStatisticsList' })

export type WirelessDeviceStatisticsList = z.infer<typeof WirelessDeviceStatisticsListSchema>

export const ListWirelessDevicesResponseSchema = z
  .object({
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
  .meta({ ref: 'ListWirelessDevicesResponse' })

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
  .meta({ ref: 'LoRaWANUpdateGatewayTaskEntry' })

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
  .meta({ ref: 'UpdateWirelessGatewayTaskEntry' })

export type UpdateWirelessGatewayTaskEntry = z.infer<typeof UpdateWirelessGatewayTaskEntrySchema>

export const WirelessGatewayTaskDefinitionListSchema = z
  .array(UpdateWirelessGatewayTaskEntrySchema)
  .meta({ ref: 'WirelessGatewayTaskDefinitionList' })

export type WirelessGatewayTaskDefinitionList = z.infer<
  typeof WirelessGatewayTaskDefinitionListSchema
>

export const ListWirelessGatewayTaskDefinitionsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListWirelessGatewayTaskDefinitionsResponse' })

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
  .meta({ ref: 'WirelessGatewayStatistics' })

export type WirelessGatewayStatistics = z.infer<typeof WirelessGatewayStatisticsSchema>

export const WirelessGatewayStatisticsListSchema = z
  .array(WirelessGatewayStatisticsSchema)
  .meta({ ref: 'WirelessGatewayStatisticsList' })

export type WirelessGatewayStatisticsList = z.infer<typeof WirelessGatewayStatisticsListSchema>

export const ListWirelessGatewaysResponseSchema = z
  .object({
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
  .meta({ ref: 'ListWirelessGatewaysResponse' })

export type ListWirelessGatewaysResponse = z.infer<typeof ListWirelessGatewaysResponseSchema>

export const PutPositionConfigurationResponseSchema = z
  .object({})
  .meta({ description: 'This operation is no longer supported.', deprecated: true })
  .meta({ ref: 'PutPositionConfigurationResponse' })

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
  .meta({ ref: 'SemtechGnssConfiguration' })

export type SemtechGnssConfiguration = z.infer<typeof SemtechGnssConfigurationSchema>

export const PutResourceLogLevelResponseSchema = z
  .object({})
  .meta({ ref: 'PutResourceLogLevelResponse' })

export type PutResourceLogLevelResponse = z.infer<typeof PutResourceLogLevelResponseSchema>

export const ResetAllResourceLogLevelsResponseSchema = z
  .object({})
  .meta({ ref: 'ResetAllResourceLogLevelsResponse' })

export type ResetAllResourceLogLevelsResponse = z.infer<
  typeof ResetAllResourceLogLevelsResponseSchema
>

export const ResetResourceLogLevelResponseSchema = z
  .object({})
  .meta({ ref: 'ResetResourceLogLevelResponse' })

export type ResetResourceLogLevelResponse = z.infer<typeof ResetResourceLogLevelResponseSchema>

export const MulticastGroupMessageIdSchema = z
  .string()
  .max(256)
  .meta({ description: 'ID of a multicast group message.' })
  .meta({ ref: 'MulticastGroupMessageId' })

export type MulticastGroupMessageId = z.infer<typeof MulticastGroupMessageIdSchema>

export const SendDataToMulticastGroupResponseSchema = z
  .object({ MessageId: MulticastGroupMessageIdSchema.exactOptional() })
  .meta({ ref: 'SendDataToMulticastGroupResponse' })

export type SendDataToMulticastGroupResponse = z.infer<
  typeof SendDataToMulticastGroupResponseSchema
>

export const LoRaWANMulticastMetadataSchema = z
  .object({ FPort: FPortSchema.exactOptional() })
  .meta({ description: 'The metadata information of the LoRaWAN multicast group.' })
  .meta({ ref: 'LoRaWANMulticastMetadata' })

export type LoRaWANMulticastMetadata = z.infer<typeof LoRaWANMulticastMetadataSchema>

export const SendDataToWirelessDeviceResponseSchema = z
  .object({
    MessageId: z
      .intersection(
        MessageIdSchema,
        z.any().meta({ description: 'The ID of the message sent to the wireless device.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SendDataToWirelessDeviceResponse' })

export type SendDataToWirelessDeviceResponse = z.infer<
  typeof SendDataToWirelessDeviceResponseSchema
>

export const SeqSchema = z.int().min(0).max(16383).meta({ ref: 'Seq' })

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
  .meta({ ref: 'MessageType' })

export type MessageType = z.infer<typeof MessageTypeSchema>

export const AckModeRetryDurationSecsSchema = z
  .int()
  .min(0)
  .max(604800)
  .meta({ ref: 'AckModeRetryDurationSecs' })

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
  .meta({ ref: 'SidewalkSendDataToDevice' })

export type SidewalkSendDataToDevice = z.infer<typeof SidewalkSendDataToDeviceSchema>

export const StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema = z
  .object({})
  .meta({ ref: 'StartBulkAssociateWirelessDeviceWithMulticastGroupResponse' })

export type StartBulkAssociateWirelessDeviceWithMulticastGroupResponse = z.infer<
  typeof StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema
>

export const StartBulkDisassociateWirelessDeviceFromMulticastGroupResponseSchema = z
  .object({})
  .meta({ ref: 'StartBulkDisassociateWirelessDeviceFromMulticastGroupResponse' })

export type StartBulkDisassociateWirelessDeviceFromMulticastGroupResponse = z.infer<
  typeof StartBulkDisassociateWirelessDeviceFromMulticastGroupResponseSchema
>

export const StartFuotaTaskResponseSchema = z.object({}).meta({ ref: 'StartFuotaTaskResponse' })

export type StartFuotaTaskResponse = z.infer<typeof StartFuotaTaskResponseSchema>

export const StartMulticastGroupSessionResponseSchema = z
  .object({})
  .meta({ ref: 'StartMulticastGroupSessionResponse' })

export type StartMulticastGroupSessionResponse = z.infer<
  typeof StartMulticastGroupSessionResponseSchema
>

export const StartSingleWirelessDeviceImportTaskResponseSchema = z
  .object({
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
  .meta({ ref: 'StartSingleWirelessDeviceImportTaskResponse' })

export type StartSingleWirelessDeviceImportTaskResponse = z.infer<
  typeof StartSingleWirelessDeviceImportTaskResponseSchema
>

export const StartWirelessDeviceImportTaskResponseSchema = z
  .object({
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
  .meta({ ref: 'StartWirelessDeviceImportTaskResponse' })

export type StartWirelessDeviceImportTaskResponse = z.infer<
  typeof StartWirelessDeviceImportTaskResponseSchema
>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TooManyTagsExceptionSchema = z.any().meta({ ref: 'TooManyTagsException' })

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const ResultSchema = z.string().max(2048).meta({ ref: 'Result' })

export type Result = z.infer<typeof ResultSchema>

export const TestWirelessDeviceResponseSchema = z
  .object({
    Result: z
      .intersection(ResultSchema, z.any().meta({ description: 'The result returned by the test.' }))
      .exactOptional(),
  })
  .meta({ ref: 'TestWirelessDeviceResponse' })

export type TestWirelessDeviceResponse = z.infer<typeof TestWirelessDeviceResponseSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const UpdateDestinationResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateDestinationResponse' })

export type UpdateDestinationResponse = z.infer<typeof UpdateDestinationResponseSchema>

export const UpdateEventConfigurationByResourceTypesResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateEventConfigurationByResourceTypesResponse' })

export type UpdateEventConfigurationByResourceTypesResponse = z.infer<
  typeof UpdateEventConfigurationByResourceTypesResponseSchema
>

export const UpdateFuotaTaskResponseSchema = z.object({}).meta({ ref: 'UpdateFuotaTaskResponse' })

export type UpdateFuotaTaskResponse = z.infer<typeof UpdateFuotaTaskResponseSchema>

export const UpdateLogLevelsByResourceTypesResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateLogLevelsByResourceTypesResponse' })

export type UpdateLogLevelsByResourceTypesResponse = z.infer<
  typeof UpdateLogLevelsByResourceTypesResponseSchema
>

export const UpdateMulticastGroupResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateMulticastGroupResponse' })

export type UpdateMulticastGroupResponse = z.infer<typeof UpdateMulticastGroupResponseSchema>

export const UpdateNetworkAnalyzerConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateNetworkAnalyzerConfigurationResponse' })

export type UpdateNetworkAnalyzerConfigurationResponse = z.infer<
  typeof UpdateNetworkAnalyzerConfigurationResponseSchema
>

export const UpdatePartnerAccountResponseSchema = z
  .object({})
  .meta({ ref: 'UpdatePartnerAccountResponse' })

export type UpdatePartnerAccountResponse = z.infer<typeof UpdatePartnerAccountResponseSchema>

export const UpdatePositionResponseSchema = z
  .object({})
  .meta({ description: 'This operation is no longer supported.', deprecated: true })
  .meta({ ref: 'UpdatePositionResponse' })

export type UpdatePositionResponse = z.infer<typeof UpdatePositionResponseSchema>

export const UpdateResourceEventConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateResourceEventConfigurationResponse' })

export type UpdateResourceEventConfigurationResponse = z.infer<
  typeof UpdateResourceEventConfigurationResponseSchema
>

export const UpdateResourcePositionResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateResourcePositionResponse' })

export type UpdateResourcePositionResponse = z.infer<typeof UpdateResourcePositionResponseSchema>

export const UpdateWirelessDeviceResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateWirelessDeviceResponse' })

export type UpdateWirelessDeviceResponse = z.infer<typeof UpdateWirelessDeviceResponseSchema>

export const UpdateAbpV11Schema = z
  .object({
    FCntStart: z
      .intersection(FCntStartSchema, z.any().meta({ description: 'The FCnt init value.' }))
      .exactOptional(),
  })
  .meta({ description: 'ABP device object for LoRaWAN specification v1.1' })
  .meta({ ref: 'UpdateAbpV1_1' })

export type UpdateAbpV11 = z.infer<typeof UpdateAbpV11Schema>

export const UpdateAbpV10XSchema = z
  .object({
    FCntStart: z
      .intersection(FCntStartSchema, z.any().meta({ description: 'The FCnt init value.' }))
      .exactOptional(),
  })
  .meta({ description: 'ABP device object for LoRaWAN specification v1.0.x' })
  .meta({ ref: 'UpdateAbpV1_0_x' })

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
  .meta({ ref: 'UpdateFPorts' })

export type UpdateFPorts = z.infer<typeof UpdateFPortsSchema>

export const UpdateWirelessDeviceImportTaskResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateWirelessDeviceImportTaskResponse' })

export type UpdateWirelessDeviceImportTaskResponse = z.infer<
  typeof UpdateWirelessDeviceImportTaskResponseSchema
>

export const UpdateWirelessGatewayResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateWirelessGatewayResponse' })

export type UpdateWirelessGatewayResponse = z.infer<typeof UpdateWirelessGatewayResponseSchema>

export const AmazonResourceNameSchema = z
  .string()
  .min(1)
  .max(1011)
  .meta({ ref: 'AmazonResourceName' })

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
  .meta({ ref: 'ClientRequestToken' })

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const AssociateAwsAccountWithPartnerAccountRequestSchema = z
  .object({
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
  .meta({ ref: 'AssociateAwsAccountWithPartnerAccountRequest' })

export type AssociateAwsAccountWithPartnerAccountRequest = z.infer<
  typeof AssociateAwsAccountWithPartnerAccountRequestSchema
>

export const AssociateMulticastGroupWithFuotaTaskRequestSchema = z
  .object({ MulticastGroupId: MulticastGroupIdSchema })
  .meta({ ref: 'AssociateMulticastGroupWithFuotaTaskRequest' })

export type AssociateMulticastGroupWithFuotaTaskRequest = z.infer<
  typeof AssociateMulticastGroupWithFuotaTaskRequestSchema
>

export const AssociateWirelessDeviceWithFuotaTaskRequestSchema = z
  .object({ WirelessDeviceId: WirelessDeviceIdSchema })
  .meta({ ref: 'AssociateWirelessDeviceWithFuotaTaskRequest' })

export type AssociateWirelessDeviceWithFuotaTaskRequest = z.infer<
  typeof AssociateWirelessDeviceWithFuotaTaskRequestSchema
>

export const AssociateWirelessDeviceWithMulticastGroupRequestSchema = z
  .object({ WirelessDeviceId: WirelessDeviceIdSchema })
  .meta({ ref: 'AssociateWirelessDeviceWithMulticastGroupRequest' })

export type AssociateWirelessDeviceWithMulticastGroupRequest = z.infer<
  typeof AssociateWirelessDeviceWithMulticastGroupRequestSchema
>

export const AssociateWirelessDeviceWithThingRequestSchema = z
  .object({
    ThingArn: z.intersection(
      ThingArnSchema,
      z.any().meta({ description: 'The ARN of the thing to associate with the wireless device.' }),
    ),
  })
  .meta({ ref: 'AssociateWirelessDeviceWithThingRequest' })

export type AssociateWirelessDeviceWithThingRequest = z.infer<
  typeof AssociateWirelessDeviceWithThingRequestSchema
>

export const AssociateWirelessGatewayWithCertificateRequestSchema = z
  .object({
    IotCertificateId: z.intersection(
      IotCertificateIdSchema,
      z
        .any()
        .meta({ description: 'The ID of the certificate to associate with the wireless gateway.' }),
    ),
  })
  .meta({ ref: 'AssociateWirelessGatewayWithCertificateRequest' })

export type AssociateWirelessGatewayWithCertificateRequest = z.infer<
  typeof AssociateWirelessGatewayWithCertificateRequestSchema
>

export const AssociateWirelessGatewayWithThingRequestSchema = z
  .object({
    ThingArn: z.intersection(
      ThingArnSchema,
      z.any().meta({ description: 'The ARN of the thing to associate with the wireless gateway.' }),
    ),
  })
  .meta({ ref: 'AssociateWirelessGatewayWithThingRequest' })

export type AssociateWirelessGatewayWithThingRequest = z.infer<
  typeof AssociateWirelessGatewayWithThingRequestSchema
>

export const CancelMulticastGroupSessionRequestSchema = z
  .object({})
  .meta({ ref: 'CancelMulticastGroupSessionRequest' })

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
  .meta({ ref: 'CellTowers' })

export type CellTowers = z.infer<typeof CellTowersSchema>

export const CreateDestinationRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateDestinationRequest' })

export type CreateDestinationRequest = z.infer<typeof CreateDestinationRequestSchema>

export const SidewalkCreateDeviceProfileSchema = z
  .object({})
  .meta({ description: 'Sidewalk object for creating a device profile.' })
  .meta({ ref: 'SidewalkCreateDeviceProfile' })

export type SidewalkCreateDeviceProfile = z.infer<typeof SidewalkCreateDeviceProfileSchema>

export const CreateDeviceProfileRequestSchema = z
  .object({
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
            description:
              'The Sidewalk-related information for creating the Sidewalk device profile.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateDeviceProfileRequest' })

export type CreateDeviceProfileRequest = z.infer<typeof CreateDeviceProfileRequestSchema>

export const LoRaWANFuotaTaskSchema = z
  .object({ RfRegion: SupportedRfRegionSchema.exactOptional() })
  .meta({ description: 'The LoRaWAN information used with a FUOTA task.' })
  .meta({ ref: 'LoRaWANFuotaTask' })

export type LoRaWANFuotaTask = z.infer<typeof LoRaWANFuotaTaskSchema>

export const CreateFuotaTaskRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateFuotaTaskRequest' })

export type CreateFuotaTaskRequest = z.infer<typeof CreateFuotaTaskRequestSchema>

export const LoRaWANMulticastSchema = z
  .object({
    RfRegion: SupportedRfRegionSchema.exactOptional(),
    DlClass: DlClassSchema.exactOptional(),
  })
  .meta({ description: 'The LoRaWAN information that is to be used with the multicast group.' })
  .meta({ ref: 'LoRaWANMulticast' })

export type LoRaWANMulticast = z.infer<typeof LoRaWANMulticastSchema>

export const CreateMulticastGroupRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateMulticastGroupRequest' })

export type CreateMulticastGroupRequest = z.infer<typeof CreateMulticastGroupRequestSchema>

export const CreateNetworkAnalyzerConfigurationRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateNetworkAnalyzerConfigurationRequest' })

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
  .meta({ ref: 'LoRaWANServiceProfile' })

export type LoRaWANServiceProfile = z.infer<typeof LoRaWANServiceProfileSchema>

export const CreateServiceProfileRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateServiceProfileRequest' })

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
  .meta({ ref: 'SidewalkCreateWirelessDevice' })

export type SidewalkCreateWirelessDevice = z.infer<typeof SidewalkCreateWirelessDeviceSchema>

export const CreateWirelessDeviceRequestSchema = z
  .object({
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
            description:
              'The device configuration information to use to create the wireless device.',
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
            description:
              'The device configuration information to use to create the Sidewalk device.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateWirelessDeviceRequest' })

export type CreateWirelessDeviceRequest = z.infer<typeof CreateWirelessDeviceRequestSchema>

export const CreateWirelessGatewayRequestSchema = z
  .object({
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
          description:
            'The gateway configuration information to use to create the wireless gateway.',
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
  .meta({ ref: 'CreateWirelessGatewayRequest' })

export type CreateWirelessGatewayRequest = z.infer<typeof CreateWirelessGatewayRequestSchema>

export const CreateWirelessGatewayTaskDefinitionRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateWirelessGatewayTaskDefinitionRequest' })

export type CreateWirelessGatewayTaskDefinitionRequest = z.infer<
  typeof CreateWirelessGatewayTaskDefinitionRequestSchema
>

export const CreateWirelessGatewayTaskRequestSchema = z
  .object({
    WirelessGatewayTaskDefinitionId: z.intersection(
      WirelessGatewayTaskDefinitionIdSchema,
      z.any().meta({ description: 'The ID of the WirelessGatewayTaskDefinition.' }),
    ),
  })
  .meta({ ref: 'CreateWirelessGatewayTaskRequest' })

export type CreateWirelessGatewayTaskRequest = z.infer<
  typeof CreateWirelessGatewayTaskRequestSchema
>

export const CreationDateSchema = z.iso.datetime({ offset: true }).meta({ ref: 'CreationDate' })

export type CreationDate = z.infer<typeof CreationDateSchema>

export const DeleteDestinationRequestSchema = z.object({}).meta({ ref: 'DeleteDestinationRequest' })

export type DeleteDestinationRequest = z.infer<typeof DeleteDestinationRequestSchema>

export const DeleteDeviceProfileRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteDeviceProfileRequest' })

export type DeleteDeviceProfileRequest = z.infer<typeof DeleteDeviceProfileRequestSchema>

export const DeleteFuotaTaskRequestSchema = z.object({}).meta({ ref: 'DeleteFuotaTaskRequest' })

export type DeleteFuotaTaskRequest = z.infer<typeof DeleteFuotaTaskRequestSchema>

export const DeleteMulticastGroupRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteMulticastGroupRequest' })

export type DeleteMulticastGroupRequest = z.infer<typeof DeleteMulticastGroupRequestSchema>

export const DeleteNetworkAnalyzerConfigurationRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteNetworkAnalyzerConfigurationRequest' })

export type DeleteNetworkAnalyzerConfigurationRequest = z.infer<
  typeof DeleteNetworkAnalyzerConfigurationRequestSchema
>

export const DeleteQueuedMessagesRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteQueuedMessagesRequest' })

export type DeleteQueuedMessagesRequest = z.infer<typeof DeleteQueuedMessagesRequestSchema>

export const DeleteServiceProfileRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteServiceProfileRequest' })

export type DeleteServiceProfileRequest = z.infer<typeof DeleteServiceProfileRequestSchema>

export const DeleteWirelessDeviceImportTaskRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteWirelessDeviceImportTaskRequest' })

export type DeleteWirelessDeviceImportTaskRequest = z.infer<
  typeof DeleteWirelessDeviceImportTaskRequestSchema
>

export const DeleteWirelessDeviceRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteWirelessDeviceRequest' })

export type DeleteWirelessDeviceRequest = z.infer<typeof DeleteWirelessDeviceRequestSchema>

export const DeleteWirelessGatewayRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteWirelessGatewayRequest' })

export type DeleteWirelessGatewayRequest = z.infer<typeof DeleteWirelessGatewayRequestSchema>

export const DeleteWirelessGatewayTaskDefinitionRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteWirelessGatewayTaskDefinitionRequest' })

export type DeleteWirelessGatewayTaskDefinitionRequest = z.infer<
  typeof DeleteWirelessGatewayTaskDefinitionRequestSchema
>

export const DeleteWirelessGatewayTaskRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteWirelessGatewayTaskRequest' })

export type DeleteWirelessGatewayTaskRequest = z.infer<
  typeof DeleteWirelessGatewayTaskRequestSchema
>

export const DeregisterWirelessDeviceRequestSchema = z
  .object({})
  .meta({ ref: 'DeregisterWirelessDeviceRequest' })

export type DeregisterWirelessDeviceRequest = z.infer<typeof DeregisterWirelessDeviceRequestSchema>

export const DeviceNameSchema = z.string().meta({ ref: 'DeviceName' })

export type DeviceName = z.infer<typeof DeviceNameSchema>

export const DeviceProfileTypeSchema = z
  .enum(['Sidewalk', 'LoRaWAN'])
  .meta({ ref: 'DeviceProfileType' })

export type DeviceProfileType = z.infer<typeof DeviceProfileTypeSchema>

export const PartnerAccountIdSchema = z.string().max(256).meta({ ref: 'PartnerAccountId' })

export type PartnerAccountId = z.infer<typeof PartnerAccountIdSchema>

export const PartnerTypeSchema = z.literal('Sidewalk').meta({ ref: 'PartnerType' })

export type PartnerType = z.infer<typeof PartnerTypeSchema>

export const DisassociateAwsAccountFromPartnerAccountRequestSchema = z
  .object({})
  .meta({ ref: 'DisassociateAwsAccountFromPartnerAccountRequest' })

export type DisassociateAwsAccountFromPartnerAccountRequest = z.infer<
  typeof DisassociateAwsAccountFromPartnerAccountRequestSchema
>

export const DisassociateMulticastGroupFromFuotaTaskRequestSchema = z
  .object({})
  .meta({ ref: 'DisassociateMulticastGroupFromFuotaTaskRequest' })

export type DisassociateMulticastGroupFromFuotaTaskRequest = z.infer<
  typeof DisassociateMulticastGroupFromFuotaTaskRequestSchema
>

export const DisassociateWirelessDeviceFromFuotaTaskRequestSchema = z
  .object({})
  .meta({ ref: 'DisassociateWirelessDeviceFromFuotaTaskRequest' })

export type DisassociateWirelessDeviceFromFuotaTaskRequest = z.infer<
  typeof DisassociateWirelessDeviceFromFuotaTaskRequestSchema
>

export const DisassociateWirelessDeviceFromMulticastGroupRequestSchema = z
  .object({})
  .meta({ ref: 'DisassociateWirelessDeviceFromMulticastGroupRequest' })

export type DisassociateWirelessDeviceFromMulticastGroupRequest = z.infer<
  typeof DisassociateWirelessDeviceFromMulticastGroupRequestSchema
>

export const DisassociateWirelessDeviceFromThingRequestSchema = z
  .object({})
  .meta({ ref: 'DisassociateWirelessDeviceFromThingRequest' })

export type DisassociateWirelessDeviceFromThingRequest = z.infer<
  typeof DisassociateWirelessDeviceFromThingRequestSchema
>

export const DisassociateWirelessGatewayFromCertificateRequestSchema = z
  .object({})
  .meta({ ref: 'DisassociateWirelessGatewayFromCertificateRequest' })

export type DisassociateWirelessGatewayFromCertificateRequest = z.infer<
  typeof DisassociateWirelessGatewayFromCertificateRequestSchema
>

export const DisassociateWirelessGatewayFromThingRequestSchema = z
  .object({})
  .meta({ ref: 'DisassociateWirelessGatewayFromThingRequest' })

export type DisassociateWirelessGatewayFromThingRequest = z.infer<
  typeof DisassociateWirelessGatewayFromThingRequestSchema
>

export const EventNotificationResourceTypeSchema = z
  .enum(['SidewalkAccount', 'WirelessDevice', 'WirelessGateway'])
  .meta({ ref: 'EventNotificationResourceType' })

export type EventNotificationResourceType = z.infer<typeof EventNotificationResourceTypeSchema>

export const GetDestinationRequestSchema = z.object({}).meta({ ref: 'GetDestinationRequest' })

export type GetDestinationRequest = z.infer<typeof GetDestinationRequestSchema>

export const GetDeviceProfileRequestSchema = z.object({}).meta({ ref: 'GetDeviceProfileRequest' })

export type GetDeviceProfileRequest = z.infer<typeof GetDeviceProfileRequestSchema>

export const GetEventConfigurationByResourceTypesRequestSchema = z
  .object({})
  .meta({ ref: 'GetEventConfigurationByResourceTypesRequest' })

export type GetEventConfigurationByResourceTypesRequest = z.infer<
  typeof GetEventConfigurationByResourceTypesRequestSchema
>

export const GetFuotaTaskRequestSchema = z.object({}).meta({ ref: 'GetFuotaTaskRequest' })

export type GetFuotaTaskRequest = z.infer<typeof GetFuotaTaskRequestSchema>

export const GetLogLevelsByResourceTypesRequestSchema = z
  .object({})
  .meta({ ref: 'GetLogLevelsByResourceTypesRequest' })

export type GetLogLevelsByResourceTypesRequest = z.infer<
  typeof GetLogLevelsByResourceTypesRequestSchema
>

export const GetMulticastGroupRequestSchema = z.object({}).meta({ ref: 'GetMulticastGroupRequest' })

export type GetMulticastGroupRequest = z.infer<typeof GetMulticastGroupRequestSchema>

export const GetMulticastGroupSessionRequestSchema = z
  .object({})
  .meta({ ref: 'GetMulticastGroupSessionRequest' })

export type GetMulticastGroupSessionRequest = z.infer<typeof GetMulticastGroupSessionRequestSchema>

export const GetNetworkAnalyzerConfigurationRequestSchema = z
  .object({})
  .meta({ ref: 'GetNetworkAnalyzerConfigurationRequest' })

export type GetNetworkAnalyzerConfigurationRequest = z.infer<
  typeof GetNetworkAnalyzerConfigurationRequestSchema
>

export const GetPartnerAccountRequestSchema = z.object({}).meta({ ref: 'GetPartnerAccountRequest' })

export type GetPartnerAccountRequest = z.infer<typeof GetPartnerAccountRequestSchema>

export const GetPositionConfigurationRequestSchema = z
  .object({})
  .meta({ description: 'This operation is no longer supported.', deprecated: true })
  .meta({ ref: 'GetPositionConfigurationRequest' })

export type GetPositionConfigurationRequest = z.infer<typeof GetPositionConfigurationRequestSchema>

export const WiFiAccessPointsSchema = z
  .array(WiFiAccessPointSchema)
  .meta({ ref: 'WiFiAccessPoints' })

export type WiFiAccessPoints = z.infer<typeof WiFiAccessPointsSchema>

export const IpSchema = z
  .object({
    IpAddress: z.intersection(
      IPAddressSchema,
      z.any().meta({ description: 'IP address information.' }),
    ),
  })
  .meta({ description: 'IP address used for resolving device location.' })
  .meta({ ref: 'Ip' })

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
  .meta({ ref: 'Gnss' })

export type Gnss = z.infer<typeof GnssSchema>

export const GetPositionEstimateRequestSchema = z
  .object({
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
  .meta({ ref: 'GetPositionEstimateRequest' })

export type GetPositionEstimateRequest = z.infer<typeof GetPositionEstimateRequestSchema>

export const GetPositionRequestSchema = z
  .object({})
  .meta({ description: 'This operation is no longer supported.', deprecated: true })
  .meta({ ref: 'GetPositionRequest' })

export type GetPositionRequest = z.infer<typeof GetPositionRequestSchema>

export const GetResourceEventConfigurationRequestSchema = z
  .object({})
  .meta({ ref: 'GetResourceEventConfigurationRequest' })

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
  .meta({ ref: 'ResourceIdentifier' })

export type ResourceIdentifier = z.infer<typeof ResourceIdentifierSchema>

export const ResourceTypeSchema = z.string().meta({ ref: 'ResourceType' })

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const GetResourceLogLevelRequestSchema = z
  .object({})
  .meta({ ref: 'GetResourceLogLevelRequest' })

export type GetResourceLogLevelRequest = z.infer<typeof GetResourceLogLevelRequestSchema>

export const GetResourcePositionRequestSchema = z
  .object({})
  .meta({ ref: 'GetResourcePositionRequest' })

export type GetResourcePositionRequest = z.infer<typeof GetResourcePositionRequestSchema>

export const GetServiceEndpointRequestSchema = z
  .object({})
  .meta({ ref: 'GetServiceEndpointRequest' })

export type GetServiceEndpointRequest = z.infer<typeof GetServiceEndpointRequestSchema>

export const GetServiceProfileRequestSchema = z.object({}).meta({ ref: 'GetServiceProfileRequest' })

export type GetServiceProfileRequest = z.infer<typeof GetServiceProfileRequestSchema>

export const GetWirelessDeviceImportTaskRequestSchema = z
  .object({})
  .meta({ ref: 'GetWirelessDeviceImportTaskRequest' })

export type GetWirelessDeviceImportTaskRequest = z.infer<
  typeof GetWirelessDeviceImportTaskRequestSchema
>

export const WirelessDeviceIdTypeSchema = z
  .enum(['WirelessDeviceId', 'DevEui', 'ThingName', 'SidewalkManufacturingSn'])
  .meta({ ref: 'WirelessDeviceIdType' })

export type WirelessDeviceIdType = z.infer<typeof WirelessDeviceIdTypeSchema>

export const GetWirelessDeviceRequestSchema = z.object({}).meta({ ref: 'GetWirelessDeviceRequest' })

export type GetWirelessDeviceRequest = z.infer<typeof GetWirelessDeviceRequestSchema>

export const GetWirelessDeviceStatisticsRequestSchema = z
  .object({})
  .meta({ ref: 'GetWirelessDeviceStatisticsRequest' })

export type GetWirelessDeviceStatisticsRequest = z.infer<
  typeof GetWirelessDeviceStatisticsRequestSchema
>

export const GetWirelessGatewayCertificateRequestSchema = z
  .object({})
  .meta({ ref: 'GetWirelessGatewayCertificateRequest' })

export type GetWirelessGatewayCertificateRequest = z.infer<
  typeof GetWirelessGatewayCertificateRequestSchema
>

export const GetWirelessGatewayFirmwareInformationRequestSchema = z
  .object({})
  .meta({ ref: 'GetWirelessGatewayFirmwareInformationRequest' })

export type GetWirelessGatewayFirmwareInformationRequest = z.infer<
  typeof GetWirelessGatewayFirmwareInformationRequestSchema
>

export const WirelessGatewayIdTypeSchema = z
  .enum(['GatewayEui', 'WirelessGatewayId', 'ThingName'])
  .meta({ ref: 'WirelessGatewayIdType' })

export type WirelessGatewayIdType = z.infer<typeof WirelessGatewayIdTypeSchema>

export const GetWirelessGatewayRequestSchema = z
  .object({})
  .meta({ ref: 'GetWirelessGatewayRequest' })

export type GetWirelessGatewayRequest = z.infer<typeof GetWirelessGatewayRequestSchema>

export const GetWirelessGatewayStatisticsRequestSchema = z
  .object({})
  .meta({ ref: 'GetWirelessGatewayStatisticsRequest' })

export type GetWirelessGatewayStatisticsRequest = z.infer<
  typeof GetWirelessGatewayStatisticsRequestSchema
>

export const GetWirelessGatewayTaskDefinitionRequestSchema = z
  .object({})
  .meta({ ref: 'GetWirelessGatewayTaskDefinitionRequest' })

export type GetWirelessGatewayTaskDefinitionRequest = z.infer<
  typeof GetWirelessGatewayTaskDefinitionRequestSchema
>

export const GetWirelessGatewayTaskRequestSchema = z
  .object({})
  .meta({ ref: 'GetWirelessGatewayTaskRequest' })

export type GetWirelessGatewayTaskRequest = z.infer<typeof GetWirelessGatewayTaskRequestSchema>

export const MaxResultsSchema = z
  .int()
  .min(0)
  .max(250)
  .meta({ description: 'The maximum number of results to return in this operation.' })
  .meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListDestinationsRequestSchema = z.object({}).meta({ ref: 'ListDestinationsRequest' })

export type ListDestinationsRequest = z.infer<typeof ListDestinationsRequestSchema>

export const ListDeviceProfilesRequestSchema = z
  .object({})
  .meta({ ref: 'ListDeviceProfilesRequest' })

export type ListDeviceProfilesRequest = z.infer<typeof ListDeviceProfilesRequestSchema>

export const ListDevicesForWirelessDeviceImportTaskRequestSchema = z
  .object({})
  .meta({ ref: 'ListDevicesForWirelessDeviceImportTaskRequest' })

export type ListDevicesForWirelessDeviceImportTaskRequest = z.infer<
  typeof ListDevicesForWirelessDeviceImportTaskRequestSchema
>

export const ListEventConfigurationsRequestSchema = z
  .object({})
  .meta({ ref: 'ListEventConfigurationsRequest' })

export type ListEventConfigurationsRequest = z.infer<typeof ListEventConfigurationsRequestSchema>

export const ListFuotaTasksRequestSchema = z.object({}).meta({ ref: 'ListFuotaTasksRequest' })

export type ListFuotaTasksRequest = z.infer<typeof ListFuotaTasksRequestSchema>

export const ListMulticastGroupsByFuotaTaskRequestSchema = z
  .object({})
  .meta({ ref: 'ListMulticastGroupsByFuotaTaskRequest' })

export type ListMulticastGroupsByFuotaTaskRequest = z.infer<
  typeof ListMulticastGroupsByFuotaTaskRequestSchema
>

export const ListMulticastGroupsRequestSchema = z
  .object({})
  .meta({ ref: 'ListMulticastGroupsRequest' })

export type ListMulticastGroupsRequest = z.infer<typeof ListMulticastGroupsRequestSchema>

export const ListNetworkAnalyzerConfigurationsRequestSchema = z
  .object({})
  .meta({ ref: 'ListNetworkAnalyzerConfigurationsRequest' })

export type ListNetworkAnalyzerConfigurationsRequest = z.infer<
  typeof ListNetworkAnalyzerConfigurationsRequestSchema
>

export const ListPartnerAccountsRequestSchema = z
  .object({})
  .meta({ ref: 'ListPartnerAccountsRequest' })

export type ListPartnerAccountsRequest = z.infer<typeof ListPartnerAccountsRequestSchema>

export const ListPositionConfigurationsRequestSchema = z
  .object({})
  .meta({ description: 'This operation is no longer supported.', deprecated: true })
  .meta({ ref: 'ListPositionConfigurationsRequest' })

export type ListPositionConfigurationsRequest = z.infer<
  typeof ListPositionConfigurationsRequestSchema
>

export const ListQueuedMessagesRequestSchema = z
  .object({})
  .meta({ ref: 'ListQueuedMessagesRequest' })

export type ListQueuedMessagesRequest = z.infer<typeof ListQueuedMessagesRequestSchema>

export const ListServiceProfilesRequestSchema = z
  .object({})
  .meta({ ref: 'ListServiceProfilesRequest' })

export type ListServiceProfilesRequest = z.infer<typeof ListServiceProfilesRequestSchema>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListWirelessDeviceImportTasksRequestSchema = z
  .object({})
  .meta({ ref: 'ListWirelessDeviceImportTasksRequest' })

export type ListWirelessDeviceImportTasksRequest = z.infer<
  typeof ListWirelessDeviceImportTasksRequestSchema
>

export const ListWirelessDevicesRequestSchema = z
  .object({})
  .meta({ ref: 'ListWirelessDevicesRequest' })

export type ListWirelessDevicesRequest = z.infer<typeof ListWirelessDevicesRequestSchema>

export const WirelessGatewayTaskDefinitionTypeSchema = z
  .literal('UPDATE')
  .meta({ ref: 'WirelessGatewayTaskDefinitionType' })

export type WirelessGatewayTaskDefinitionType = z.infer<
  typeof WirelessGatewayTaskDefinitionTypeSchema
>

export const ListWirelessGatewayTaskDefinitionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListWirelessGatewayTaskDefinitionsRequest' })

export type ListWirelessGatewayTaskDefinitionsRequest = z.infer<
  typeof ListWirelessGatewayTaskDefinitionsRequestSchema
>

export const ListWirelessGatewaysRequestSchema = z
  .object({})
  .meta({ ref: 'ListWirelessGatewaysRequest' })

export type ListWirelessGatewaysRequest = z.infer<typeof ListWirelessGatewaysRequestSchema>

export const LoRaWANStartFuotaTaskSchema = z
  .object({ StartTime: StartTimeSchema.exactOptional() })
  .meta({ description: 'The LoRaWAN information used to start a FUOTA task.' })
  .meta({ ref: 'LoRaWANStartFuotaTask' })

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
  .meta({ ref: 'LoRaWANUpdateDevice' })

export type LoRaWANUpdateDevice = z.infer<typeof LoRaWANUpdateDeviceSchema>

export const MulticastWirelessMetadataSchema = z
  .object({ LoRaWAN: LoRaWANMulticastMetadataSchema.exactOptional() })
  .meta({ description: 'Wireless metadata that is to be sent to multicast group.' })
  .meta({ ref: 'MulticastWirelessMetadata' })

export type MulticastWirelessMetadata = z.infer<typeof MulticastWirelessMetadataSchema>

export const PayloadDataSchema = z
  .string()
  .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
  .max(2048)
  .meta({ description: 'The binary to be sent to the end device, encoded in base64.' })
  .meta({ ref: 'PayloadData' })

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
  .meta({ ref: 'PositionSolverConfigurations' })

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
  .meta({ ref: 'PutPositionConfigurationRequest' })

export type PutPositionConfigurationRequest = z.infer<typeof PutPositionConfigurationRequestSchema>

export const PutResourceLogLevelRequestSchema = z
  .object({ LogLevel: LogLevelSchema })
  .meta({ ref: 'PutResourceLogLevelRequest' })

export type PutResourceLogLevelRequest = z.infer<typeof PutResourceLogLevelRequestSchema>

export const QueryStringSchema = z
  .string()
  .max(4096)
  .meta({
    description:
      'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
  })
  .meta({ ref: 'QueryString' })

export type QueryString = z.infer<typeof QueryStringSchema>

export const ResetAllResourceLogLevelsRequestSchema = z
  .object({})
  .meta({ ref: 'ResetAllResourceLogLevelsRequest' })

export type ResetAllResourceLogLevelsRequest = z.infer<
  typeof ResetAllResourceLogLevelsRequestSchema
>

export const ResetResourceLogLevelRequestSchema = z
  .object({})
  .meta({ ref: 'ResetResourceLogLevelRequest' })

export type ResetResourceLogLevelRequest = z.infer<typeof ResetResourceLogLevelRequestSchema>

export const SendDataToMulticastGroupRequestSchema = z
  .object({ PayloadData: PayloadDataSchema, WirelessMetadata: MulticastWirelessMetadataSchema })
  .meta({ ref: 'SendDataToMulticastGroupRequest' })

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
  .meta({ ref: 'WirelessMetadata' })

export type WirelessMetadata = z.infer<typeof WirelessMetadataSchema>

export const SendDataToWirelessDeviceRequestSchema = z
  .object({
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
  .meta({ ref: 'SendDataToWirelessDeviceRequest' })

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
  .meta({ ref: 'SidewalkSingleStartImportInfo' })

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
  .meta({ ref: 'SidewalkStartImportInfo' })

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
  .meta({ ref: 'SidewalkUpdateAccount' })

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
  .meta({ ref: 'SidewalkUpdateImportInfo' })

export type SidewalkUpdateImportInfo = z.infer<typeof SidewalkUpdateImportInfoSchema>

export const StartBulkAssociateWirelessDeviceWithMulticastGroupRequestSchema = z
  .object({ QueryString: QueryStringSchema.exactOptional(), Tags: TagListSchema.exactOptional() })
  .meta({ ref: 'StartBulkAssociateWirelessDeviceWithMulticastGroupRequest' })

export type StartBulkAssociateWirelessDeviceWithMulticastGroupRequest = z.infer<
  typeof StartBulkAssociateWirelessDeviceWithMulticastGroupRequestSchema
>

export const StartBulkDisassociateWirelessDeviceFromMulticastGroupRequestSchema = z
  .object({ QueryString: QueryStringSchema.exactOptional(), Tags: TagListSchema.exactOptional() })
  .meta({ ref: 'StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest' })

export type StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest = z.infer<
  typeof StartBulkDisassociateWirelessDeviceFromMulticastGroupRequestSchema
>

export const StartFuotaTaskRequestSchema = z
  .object({ LoRaWAN: LoRaWANStartFuotaTaskSchema.exactOptional() })
  .meta({ ref: 'StartFuotaTaskRequest' })

export type StartFuotaTaskRequest = z.infer<typeof StartFuotaTaskRequestSchema>

export const StartMulticastGroupSessionRequestSchema = z
  .object({ LoRaWAN: LoRaWANMulticastSessionSchema })
  .meta({ ref: 'StartMulticastGroupSessionRequest' })

export type StartMulticastGroupSessionRequest = z.infer<
  typeof StartMulticastGroupSessionRequestSchema
>

export const StartSingleWirelessDeviceImportTaskRequestSchema = z
  .object({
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
            description:
              'The name of the wireless device for which an import task is being started.',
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
  .meta({ ref: 'StartSingleWirelessDeviceImportTaskRequest' })

export type StartSingleWirelessDeviceImportTaskRequest = z.infer<
  typeof StartSingleWirelessDeviceImportTaskRequestSchema
>

export const StartWirelessDeviceImportTaskRequestSchema = z
  .object({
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
  .meta({ ref: 'StartWirelessDeviceImportTaskRequest' })

export type StartWirelessDeviceImportTaskRequest = z.infer<
  typeof StartWirelessDeviceImportTaskRequestSchema
>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z
  .object({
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
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TestWirelessDeviceRequestSchema = z
  .object({})
  .meta({ ref: 'TestWirelessDeviceRequest' })

export type TestWirelessDeviceRequest = z.infer<typeof TestWirelessDeviceRequestSchema>

export const UntagResourceRequestSchema = z.object({}).meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateDestinationRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateDestinationRequest' })

export type UpdateDestinationRequest = z.infer<typeof UpdateDestinationRequestSchema>

export const UpdateEventConfigurationByResourceTypesRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateEventConfigurationByResourceTypesRequest' })

export type UpdateEventConfigurationByResourceTypesRequest = z.infer<
  typeof UpdateEventConfigurationByResourceTypesRequestSchema
>

export const UpdateFuotaTaskRequestSchema = z
  .object({
    Name: FuotaTaskNameSchema.exactOptional(),
    Description: DescriptionSchema.exactOptional(),
    LoRaWAN: LoRaWANFuotaTaskSchema.exactOptional(),
    FirmwareUpdateImage: FirmwareUpdateImageSchema.exactOptional(),
    FirmwareUpdateRole: FirmwareUpdateRoleSchema.exactOptional(),
    RedundancyPercent: RedundancyPercentSchema.exactOptional(),
    FragmentSizeBytes: FragmentSizeBytesSchema.exactOptional(),
    FragmentIntervalMS: FragmentIntervalMSSchema.exactOptional(),
  })
  .meta({ ref: 'UpdateFuotaTaskRequest' })

export type UpdateFuotaTaskRequest = z.infer<typeof UpdateFuotaTaskRequestSchema>

export const UpdateLogLevelsByResourceTypesRequestSchema = z
  .object({
    DefaultLogLevel: LogLevelSchema.exactOptional(),
    WirelessDeviceLogOptions: WirelessDeviceLogOptionListSchema.exactOptional(),
    WirelessGatewayLogOptions: WirelessGatewayLogOptionListSchema.exactOptional(),
  })
  .meta({ ref: 'UpdateLogLevelsByResourceTypesRequest' })

export type UpdateLogLevelsByResourceTypesRequest = z.infer<
  typeof UpdateLogLevelsByResourceTypesRequestSchema
>

export const UpdateMulticastGroupRequestSchema = z
  .object({
    Name: MulticastGroupNameSchema.exactOptional(),
    Description: DescriptionSchema.exactOptional(),
    LoRaWAN: LoRaWANMulticastSchema.exactOptional(),
  })
  .meta({ ref: 'UpdateMulticastGroupRequest' })

export type UpdateMulticastGroupRequest = z.infer<typeof UpdateMulticastGroupRequestSchema>

export const UpdateNetworkAnalyzerConfigurationRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateNetworkAnalyzerConfigurationRequest' })

export type UpdateNetworkAnalyzerConfigurationRequest = z.infer<
  typeof UpdateNetworkAnalyzerConfigurationRequestSchema
>

export const UpdatePartnerAccountRequestSchema = z
  .object({
    Sidewalk: z.intersection(
      SidewalkUpdateAccountSchema,
      z.any().meta({ description: 'The Sidewalk account credentials.' }),
    ),
  })
  .meta({ ref: 'UpdatePartnerAccountRequest' })

export type UpdatePartnerAccountRequest = z.infer<typeof UpdatePartnerAccountRequestSchema>

export const UpdatePositionRequestSchema = z
  .object({
    Position: z.intersection(
      PositionCoordinateSchema,
      z.any().meta({ description: 'The position information of the resource.' }),
    ),
  })
  .meta({ description: 'This operation is no longer supported.', deprecated: true })
  .meta({ ref: 'UpdatePositionRequest' })

export type UpdatePositionRequest = z.infer<typeof UpdatePositionRequestSchema>

export const UpdateResourceEventConfigurationRequestSchema = z
  .object({
    DeviceRegistrationState: z
      .intersection(
        DeviceRegistrationStateEventConfigurationSchema,
        z
          .any()
          .meta({ description: 'Event configuration for the device registration state event.' }),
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
  .meta({ ref: 'UpdateResourceEventConfigurationRequest' })

export type UpdateResourceEventConfigurationRequest = z.infer<
  typeof UpdateResourceEventConfigurationRequestSchema
>

export const UpdateResourcePositionRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateResourcePositionRequest' })

export type UpdateResourcePositionRequest = z.infer<typeof UpdateResourcePositionRequestSchema>

export const UpdateWirelessDeviceImportTaskRequestSchema = z
  .object({
    Sidewalk: z.intersection(
      SidewalkUpdateImportInfoSchema,
      z
        .any()
        .meta({ description: 'The Sidewalk-related parameters of the import task to be updated.' }),
    ),
  })
  .meta({ ref: 'UpdateWirelessDeviceImportTaskRequest' })

export type UpdateWirelessDeviceImportTaskRequest = z.infer<
  typeof UpdateWirelessDeviceImportTaskRequestSchema
>

export const UpdateWirelessDeviceRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateWirelessDeviceRequest' })

export type UpdateWirelessDeviceRequest = z.infer<typeof UpdateWirelessDeviceRequestSchema>

export const UpdateWirelessGatewayRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateWirelessGatewayRequest' })

export type UpdateWirelessGatewayRequest = z.infer<typeof UpdateWirelessGatewayRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
