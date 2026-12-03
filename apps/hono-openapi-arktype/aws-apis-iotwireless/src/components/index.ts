import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AmazonIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe('The Sidewalk Amazon ID.')
  .configure({ ref: 'AmazonId' })

export type AmazonId = typeof AmazonIdSchema.infer

export const AppServerPrivateKeySchema = type('string')
  .and(/[a-fA-F0-9]{64}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .configure({ ref: 'AppServerPrivateKey' })

export type AppServerPrivateKey = typeof AppServerPrivateKeySchema.infer

export const SidewalkAccountInfoSchema = type({
  'AmazonId?': type(AmazonIdSchema).and(type('unknown').describe('The Sidewalk Amazon ID.')),
  'AppServerPrivateKey?': type(AppServerPrivateKeySchema).and(
    type('unknown').describe('The Sidewalk application server private key.'),
  ),
})
  .describe('Information about a Sidewalk account.')
  .configure({ ref: 'SidewalkAccountInfo' })

export type SidewalkAccountInfo = typeof SidewalkAccountInfoSchema.infer

export const PartnerAccountArnSchema = type('string').configure({ ref: 'PartnerAccountArn' })

export type PartnerAccountArn = typeof PartnerAccountArnSchema.infer

export const AssociateAwsAccountWithPartnerAccountResponseSchema = type({
  'Sidewalk?': type(SidewalkAccountInfoSchema).and(
    type('unknown').describe('The Sidewalk account credentials.'),
  ),
  'Arn?': type(PartnerAccountArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the resource.'),
  ),
}).configure({ ref: 'AssociateAwsAccountWithPartnerAccountResponse' })

export type AssociateAwsAccountWithPartnerAccountResponse =
  typeof AssociateAwsAccountWithPartnerAccountResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe("The tag's key value.")),
  Value: type(TagValueSchema).and(type('unknown').describe("The tag's value.")),
})
  .describe('A simple label consisting of a customer-defined key-value pair')
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const ValidationExceptionSchema = type('unknown').configure({ ref: 'ValidationException' })

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown').configure({
  ref: 'InternalServerException',
})

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown').configure({ ref: 'ThrottlingException' })

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown').configure({ ref: 'ConflictException' })

export type ConflictException = typeof ConflictExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown').configure({
  ref: 'AccessDeniedException',
})

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const AssociateMulticastGroupWithFuotaTaskResponseSchema = type({}).configure({
  ref: 'AssociateMulticastGroupWithFuotaTaskResponse',
})

export type AssociateMulticastGroupWithFuotaTaskResponse =
  typeof AssociateMulticastGroupWithFuotaTaskResponseSchema.infer

export const AssociateWirelessDeviceWithFuotaTaskResponseSchema = type({}).configure({
  ref: 'AssociateWirelessDeviceWithFuotaTaskResponse',
})

export type AssociateWirelessDeviceWithFuotaTaskResponse =
  typeof AssociateWirelessDeviceWithFuotaTaskResponseSchema.infer

export const AssociateWirelessDeviceWithMulticastGroupResponseSchema = type({}).configure({
  ref: 'AssociateWirelessDeviceWithMulticastGroupResponse',
})

export type AssociateWirelessDeviceWithMulticastGroupResponse =
  typeof AssociateWirelessDeviceWithMulticastGroupResponseSchema.infer

export const AssociateWirelessDeviceWithThingResponseSchema = type({}).configure({
  ref: 'AssociateWirelessDeviceWithThingResponse',
})

export type AssociateWirelessDeviceWithThingResponse =
  typeof AssociateWirelessDeviceWithThingResponseSchema.infer

export const IotCertificateIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .configure({ ref: 'IotCertificateId' })

export type IotCertificateId = typeof IotCertificateIdSchema.infer

export const AssociateWirelessGatewayWithCertificateResponseSchema = type({
  'IotCertificateId?': type(IotCertificateIdSchema).and(
    type('unknown').describe('The ID of the certificate associated with the wireless gateway.'),
  ),
}).configure({ ref: 'AssociateWirelessGatewayWithCertificateResponse' })

export type AssociateWirelessGatewayWithCertificateResponse =
  typeof AssociateWirelessGatewayWithCertificateResponseSchema.infer

export const AssociateWirelessGatewayWithThingResponseSchema = type({}).configure({
  ref: 'AssociateWirelessGatewayWithThingResponse',
})

export type AssociateWirelessGatewayWithThingResponse =
  typeof AssociateWirelessGatewayWithThingResponseSchema.infer

export const CancelMulticastGroupSessionResponseSchema = type({}).configure({
  ref: 'CancelMulticastGroupSessionResponse',
})

export type CancelMulticastGroupSessionResponse =
  typeof CancelMulticastGroupSessionResponseSchema.infer

export const DestinationArnSchema = type('string').configure({ ref: 'DestinationArn' })

export type DestinationArn = typeof DestinationArnSchema.infer

export const DestinationNameSchema = type('string')
  .and(/[a-zA-Z0-9-_]+/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'DestinationName' })

export type DestinationName = typeof DestinationNameSchema.infer

export const CreateDestinationResponseSchema = type({
  'Arn?': type(DestinationArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the new resource.'),
  ),
  'Name?': type(DestinationNameSchema).and(
    type('unknown').describe('The name of the new resource.'),
  ),
}).configure({ ref: 'CreateDestinationResponse' })

export type CreateDestinationResponse = typeof CreateDestinationResponseSchema.infer

export const DeviceProfileArnSchema = type('string').configure({ ref: 'DeviceProfileArn' })

export type DeviceProfileArn = typeof DeviceProfileArnSchema.infer

export const DeviceProfileIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'DeviceProfileId' })

export type DeviceProfileId = typeof DeviceProfileIdSchema.infer

export const CreateDeviceProfileResponseSchema = type({
  'Arn?': type(DeviceProfileArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the new resource.'),
  ),
  'Id?': type(DeviceProfileIdSchema).and(
    type('unknown').describe('The ID of the new device profile.'),
  ),
}).configure({ ref: 'CreateDeviceProfileResponse' })

export type CreateDeviceProfileResponse = typeof CreateDeviceProfileResponseSchema.infer

export const SupportsClassBSchema = type('boolean').configure({ ref: 'SupportsClassB' })

export type SupportsClassB = typeof SupportsClassBSchema.infer

export const ClassBTimeoutSchema = type('number.integer >= 0 & number.integer <= 1000').configure({
  ref: 'ClassBTimeout',
})

export type ClassBTimeout = typeof ClassBTimeoutSchema.infer

export const PingSlotPeriodSchema = type('number.integer >= 32 & number.integer <= 4096').configure(
  { ref: 'PingSlotPeriod' },
)

export type PingSlotPeriod = typeof PingSlotPeriodSchema.infer

export const PingSlotDrSchema = type('number.integer >= 0 & number.integer <= 15').configure({
  ref: 'PingSlotDr',
})

export type PingSlotDr = typeof PingSlotDrSchema.infer

export const PingSlotFreqSchema = type(
  'number.integer >= 1000000 & number.integer <= 16700000',
).configure({ ref: 'PingSlotFreq' })

export type PingSlotFreq = typeof PingSlotFreqSchema.infer

export const SupportsClassCSchema = type('boolean').configure({ ref: 'SupportsClassC' })

export type SupportsClassC = typeof SupportsClassCSchema.infer

export const ClassCTimeoutSchema = type('number.integer >= 0 & number.integer <= 1000').configure({
  ref: 'ClassCTimeout',
})

export type ClassCTimeout = typeof ClassCTimeoutSchema.infer

export const MacVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'MacVersion' })

export type MacVersion = typeof MacVersionSchema.infer

export const RegParamsRevisionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'RegParamsRevision' })

export type RegParamsRevision = typeof RegParamsRevisionSchema.infer

export const RxDelay1Schema = type('number.integer >= 0 & number.integer <= 15').configure({
  ref: 'RxDelay1',
})

export type RxDelay1 = typeof RxDelay1Schema.infer

export const RxDrOffset1Schema = type('number.integer >= 0 & number.integer <= 7').configure({
  ref: 'RxDrOffset1',
})

export type RxDrOffset1 = typeof RxDrOffset1Schema.infer

export const RxDataRate2Schema = type('number.integer >= 0 & number.integer <= 15').configure({
  ref: 'RxDataRate2',
})

export type RxDataRate2 = typeof RxDataRate2Schema.infer

export const RxFreq2Schema = type(
  'number.integer >= 1000000 & number.integer <= 16700000',
).configure({ ref: 'RxFreq2' })

export type RxFreq2 = typeof RxFreq2Schema.infer

export const PresetFreqSchema = type(
  'number.integer >= 1000000 & number.integer <= 16700000',
).configure({ ref: 'PresetFreq' })

export type PresetFreq = typeof PresetFreqSchema.infer

export const FactoryPresetFreqsListSchema = type(type(PresetFreqSchema).array())
  .and(type('0 <= unknown[] <= 20'))
  .configure({ ref: 'FactoryPresetFreqsList' })

export type FactoryPresetFreqsList = typeof FactoryPresetFreqsListSchema.infer

export const MaxEirpSchema = type('number.integer >= 0 & number.integer <= 15').configure({
  ref: 'MaxEirp',
})

export type MaxEirp = typeof MaxEirpSchema.infer

export const MaxDutyCycleSchema = type('number.integer >= 0 & number.integer <= 100').configure({
  ref: 'MaxDutyCycle',
})

export type MaxDutyCycle = typeof MaxDutyCycleSchema.infer

export const RfRegionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe('The frequency band (RFRegion) value.')
  .configure({ ref: 'RfRegion' })

export type RfRegion = typeof RfRegionSchema.infer

export const SupportsJoinSchema = type('boolean').configure({ ref: 'SupportsJoin' })

export type SupportsJoin = typeof SupportsJoinSchema.infer

export const Supports32BitFCntSchema = type('boolean').configure({ ref: 'Supports32BitFCnt' })

export type Supports32BitFCnt = typeof Supports32BitFCntSchema.infer

export const FuotaTaskArnSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe('The arn of a FUOTA task.')
  .configure({ ref: 'FuotaTaskArn' })

export type FuotaTaskArn = typeof FuotaTaskArnSchema.infer

export const FuotaTaskIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe('The ID of a FUOTA task.')
  .configure({ ref: 'FuotaTaskId' })

export type FuotaTaskId = typeof FuotaTaskIdSchema.infer

export const CreateFuotaTaskResponseSchema = type({
  'Arn?': FuotaTaskArnSchema,
  'Id?': FuotaTaskIdSchema,
}).configure({ ref: 'CreateFuotaTaskResponse' })

export type CreateFuotaTaskResponse = typeof CreateFuotaTaskResponseSchema.infer

export const SupportedRfRegionSchema = type(
  "'EU868' | 'US915' | 'AU915' | 'AS923-1' | 'AS923-2' | 'AS923-3' | 'AS923-4' | 'EU433' | 'CN470' | 'CN779' | 'RU864' | 'KR920' | 'IN865'",
)
  .describe('Supported RfRegions')
  .configure({ ref: 'SupportedRfRegion' })

export type SupportedRfRegion = typeof SupportedRfRegionSchema.infer

export const MulticastGroupArnSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe('The arn of the multicast group.')
  .configure({ ref: 'MulticastGroupArn' })

export type MulticastGroupArn = typeof MulticastGroupArnSchema.infer

export const MulticastGroupIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe('The ID of the multicast group.')
  .configure({ ref: 'MulticastGroupId' })

export type MulticastGroupId = typeof MulticastGroupIdSchema.infer

export const CreateMulticastGroupResponseSchema = type({
  'Arn?': MulticastGroupArnSchema,
  'Id?': MulticastGroupIdSchema,
}).configure({ ref: 'CreateMulticastGroupResponse' })

export type CreateMulticastGroupResponse = typeof CreateMulticastGroupResponseSchema.infer

export const DlClassSchema = type("'ClassB' | 'ClassC'")
  .describe('DlClass for LoRaWAM, valid values are ClassB and ClassC.')
  .configure({ ref: 'DlClass' })

export type DlClass = typeof DlClassSchema.infer

export const NetworkAnalyzerConfigurationArnSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1124 || ctx.mustBe('at most 1124 characters'))
  .configure({ ref: 'NetworkAnalyzerConfigurationArn' })

export type NetworkAnalyzerConfigurationArn = typeof NetworkAnalyzerConfigurationArnSchema.infer

export const NetworkAnalyzerConfigurationNameSchema = type('string')
  .and(/[a-zA-Z0-9-_]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .describe('Name of the network analyzer configuration.')
  .configure({ ref: 'NetworkAnalyzerConfigurationName' })

export type NetworkAnalyzerConfigurationName = typeof NetworkAnalyzerConfigurationNameSchema.infer

export const CreateNetworkAnalyzerConfigurationResponseSchema = type({
  'Arn?': type(NetworkAnalyzerConfigurationArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the new resource.'),
  ),
  'Name?': NetworkAnalyzerConfigurationNameSchema,
}).configure({ ref: 'CreateNetworkAnalyzerConfigurationResponse' })

export type CreateNetworkAnalyzerConfigurationResponse =
  typeof CreateNetworkAnalyzerConfigurationResponseSchema.infer

export const WirelessDeviceFrameInfoSchema = type("'ENABLED' | 'DISABLED'")
  .describe(
    ' <code>FrameInfo</code> of your wireless device resources for the trace content. Use FrameInfo to debug the communication between your LoRaWAN end devices and the network server.',
  )
  .configure({ ref: 'WirelessDeviceFrameInfo' })

export type WirelessDeviceFrameInfo = typeof WirelessDeviceFrameInfoSchema.infer

export const LogLevelSchema = type("'INFO' | 'ERROR' | 'DISABLED'")
  .describe(
    'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
  )
  .configure({ ref: 'LogLevel' })

export type LogLevel = typeof LogLevelSchema.infer

export const WirelessDeviceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe('The ID of the wireless device.')
  .configure({ ref: 'WirelessDeviceId' })

export type WirelessDeviceId = typeof WirelessDeviceIdSchema.infer

export const WirelessGatewayIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'WirelessGatewayId' })

export type WirelessGatewayId = typeof WirelessGatewayIdSchema.infer

export const ServiceProfileArnSchema = type('string').configure({ ref: 'ServiceProfileArn' })

export type ServiceProfileArn = typeof ServiceProfileArnSchema.infer

export const ServiceProfileIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'ServiceProfileId' })

export type ServiceProfileId = typeof ServiceProfileIdSchema.infer

export const CreateServiceProfileResponseSchema = type({
  'Arn?': type(ServiceProfileArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the new resource.'),
  ),
  'Id?': type(ServiceProfileIdSchema).and(
    type('unknown').describe('The ID of the new service profile.'),
  ),
}).configure({ ref: 'CreateServiceProfileResponse' })

export type CreateServiceProfileResponse = typeof CreateServiceProfileResponseSchema.infer

export const AddGwMetadataSchema = type('boolean').configure({ ref: 'AddGwMetadata' })

export type AddGwMetadata = typeof AddGwMetadataSchema.infer

export const DrMinBoxSchema = type('number.integer >= 0 & number.integer <= 15').configure({
  ref: 'DrMinBox',
})

export type DrMinBox = typeof DrMinBoxSchema.infer

export const DrMaxBoxSchema = type('number.integer >= 0 & number.integer <= 15').configure({
  ref: 'DrMaxBox',
})

export type DrMaxBox = typeof DrMaxBoxSchema.infer

export const PrAllowedSchema = type('boolean').configure({ ref: 'PrAllowed' })

export type PrAllowed = typeof PrAllowedSchema.infer

export const RaAllowedSchema = type('boolean').configure({ ref: 'RaAllowed' })

export type RaAllowed = typeof RaAllowedSchema.infer

export const WirelessDeviceArnSchema = type('string').configure({ ref: 'WirelessDeviceArn' })

export type WirelessDeviceArn = typeof WirelessDeviceArnSchema.infer

export const CreateWirelessDeviceResponseSchema = type({
  'Arn?': type(WirelessDeviceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the new resource.'),
  ),
  'Id?': type(WirelessDeviceIdSchema).and(
    type('unknown').describe('The ID of the new wireless device.'),
  ),
}).configure({ ref: 'CreateWirelessDeviceResponse' })

export type CreateWirelessDeviceResponse = typeof CreateWirelessDeviceResponseSchema.infer

export const DevEuiSchema = type('string')
  .and(/[a-fA-F0-9]{16}/)
  .configure({ ref: 'DevEui' })

export type DevEui = typeof DevEuiSchema.infer

export const AppKeySchema = type('string')
  .and(/[a-fA-F0-9]{32}/)
  .configure({ ref: 'AppKey' })

export type AppKey = typeof AppKeySchema.infer

export const NwkKeySchema = type('string')
  .and(/[a-fA-F0-9]{32}/)
  .configure({ ref: 'NwkKey' })

export type NwkKey = typeof NwkKeySchema.infer

export const JoinEuiSchema = type('string')
  .and(/[a-fA-F0-9]{16}/)
  .configure({ ref: 'JoinEui' })

export type JoinEui = typeof JoinEuiSchema.infer

export const OtaaV11Schema = type({
  'AppKey?': type(AppKeySchema).and(type('unknown').describe('The AppKey value.')),
  'NwkKey?': type(NwkKeySchema).and(type('unknown').describe('The NwkKey value.')),
  'JoinEui?': type(JoinEuiSchema).and(type('unknown').describe('The JoinEUI value.')),
})
  .describe('OTAA device object for v1.1')
  .configure({ ref: 'OtaaV1_1' })

export type OtaaV11 = typeof OtaaV11Schema.infer

export const AppEuiSchema = type('string')
  .and(/[a-fA-F0-9]{16}/)
  .configure({ ref: 'AppEui' })

export type AppEui = typeof AppEuiSchema.infer

export const GenAppKeySchema = type('string')
  .and(/[a-fA-F0-9]{32}/)
  .configure({ ref: 'GenAppKey' })

export type GenAppKey = typeof GenAppKeySchema.infer

export const OtaaV10XSchema = type({
  'AppKey?': type(AppKeySchema).and(type('unknown').describe('The AppKey value.')),
  'AppEui?': type(AppEuiSchema).and(type('unknown').describe('The AppEUI value.')),
  'GenAppKey?': type(GenAppKeySchema).and(type('unknown').describe('The GenAppKey value.')),
})
  .describe('OTAA device object for v1.0.x')
  .configure({ ref: 'OtaaV1_0_x' })

export type OtaaV10X = typeof OtaaV10XSchema.infer

export const DevAddrSchema = type('string')
  .and(/[a-fA-F0-9]{8}/)
  .configure({ ref: 'DevAddr' })

export type DevAddr = typeof DevAddrSchema.infer

export const FNwkSIntKeySchema = type('string')
  .and(/[a-fA-F0-9]{32}/)
  .configure({ ref: 'FNwkSIntKey' })

export type FNwkSIntKey = typeof FNwkSIntKeySchema.infer

export const SNwkSIntKeySchema = type('string')
  .and(/[a-fA-F0-9]{32}/)
  .configure({ ref: 'SNwkSIntKey' })

export type SNwkSIntKey = typeof SNwkSIntKeySchema.infer

export const NwkSEncKeySchema = type('string')
  .and(/[a-fA-F0-9]{32}/)
  .configure({ ref: 'NwkSEncKey' })

export type NwkSEncKey = typeof NwkSEncKeySchema.infer

export const AppSKeySchema = type('string')
  .and(/[a-fA-F0-9]{32}/)
  .configure({ ref: 'AppSKey' })

export type AppSKey = typeof AppSKeySchema.infer

export const SessionKeysAbpV11Schema = type({
  'FNwkSIntKey?': type(FNwkSIntKeySchema).and(type('unknown').describe('The FNwkSIntKey value.')),
  'SNwkSIntKey?': type(SNwkSIntKeySchema).and(type('unknown').describe('The SNwkSIntKey value.')),
  'NwkSEncKey?': type(NwkSEncKeySchema).and(type('unknown').describe('The NwkSEncKey value.')),
  'AppSKey?': type(AppSKeySchema).and(type('unknown').describe('The AppSKey value.')),
})
  .describe('Session keys for ABP v1.1')
  .configure({ ref: 'SessionKeysAbpV1_1' })

export type SessionKeysAbpV11 = typeof SessionKeysAbpV11Schema.infer

export const FCntStartSchema = type('number.integer >= 0 & number.integer <= 65535')
  .describe('The FCnt init value.')
  .configure({ ref: 'FCntStart' })

export type FCntStart = typeof FCntStartSchema.infer

export const AbpV11Schema = type({
  'DevAddr?': type(DevAddrSchema).and(type('unknown').describe('The DevAddr value.')),
  'SessionKeys?': type(SessionKeysAbpV11Schema).and(
    type('unknown').describe('Session keys for ABP v1.1'),
  ),
  'FCntStart?': type(FCntStartSchema).and(type('unknown').describe('The FCnt init value.')),
})
  .describe('ABP device object for LoRaWAN specification v1.1')
  .configure({ ref: 'AbpV1_1' })

export type AbpV11 = typeof AbpV11Schema.infer

export const NwkSKeySchema = type('string')
  .and(/[a-fA-F0-9]{32}/)
  .configure({ ref: 'NwkSKey' })

export type NwkSKey = typeof NwkSKeySchema.infer

export const SessionKeysAbpV10XSchema = type({
  'NwkSKey?': type(NwkSKeySchema).and(type('unknown').describe('The NwkSKey value.')),
  'AppSKey?': type(AppSKeySchema).and(type('unknown').describe('The AppSKey value.')),
})
  .describe('Session keys for ABP v1.1')
  .configure({ ref: 'SessionKeysAbpV1_0_x' })

export type SessionKeysAbpV10X = typeof SessionKeysAbpV10XSchema.infer

export const AbpV10XSchema = type({
  'DevAddr?': type(DevAddrSchema).and(type('unknown').describe('The DevAddr value.')),
  'SessionKeys?': type(SessionKeysAbpV10XSchema).and(
    type('unknown').describe('Session keys for ABP v1.0.x'),
  ),
  'FCntStart?': type(FCntStartSchema).and(type('unknown').describe('The FCnt init value.')),
})
  .describe('ABP device object for LoRaWAN specification v1.0.x')
  .configure({ ref: 'AbpV1_0_x' })

export type AbpV10X = typeof AbpV10XSchema.infer

export const FPortSchema = type('number.integer >= 1 & number.integer <= 223')
  .describe('The Fport value.')
  .configure({ ref: 'FPort' })

export type FPort = typeof FPortSchema.infer

export const PositioningSchema = type({
  'ClockSync?': FPortSchema,
  'Stream?': FPortSchema,
  'Gnss?': FPortSchema,
})
  .describe('The FPorts for the position information.')
  .configure({ ref: 'Positioning' })

export type Positioning = typeof PositioningSchema.infer

export const ApplicationConfigTypeSchema = type("'SemtechGeolocation'").configure({
  ref: 'ApplicationConfigType',
})

export type ApplicationConfigType = typeof ApplicationConfigTypeSchema.infer

export const ApplicationConfigSchema = type({
  'FPort?': FPortSchema,
  'Type?': type(ApplicationConfigTypeSchema).and(
    type('unknown').describe(
      'Application type, which can be specified to obtain real-time position information of your LoRaWAN device.',
    ),
  ),
  'DestinationName?': type(DestinationNameSchema).and(
    type('unknown').describe(
      "The name of the position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
    ),
  ),
})
  .describe('LoRaWAN application configuration, which can be used to perform geolocation.')
  .configure({ ref: 'ApplicationConfig' })

export type ApplicationConfig = typeof ApplicationConfigSchema.infer

export const ApplicationsSchema = type(ApplicationConfigSchema)
  .array()
  .configure({ ref: 'Applications' })

export type Applications = typeof ApplicationsSchema.infer

export const FPortsSchema = type({
  'Fuota?': FPortSchema,
  'Multicast?': FPortSchema,
  'ClockSync?': FPortSchema,
  'Positioning?': type(PositioningSchema).and(
    type('unknown').describe(
      'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
    ),
  ),
  'Applications?': type(ApplicationsSchema).and(
    type('unknown').describe(
      'Optional LoRaWAN application information, which can be used for geolocation.',
    ),
  ),
})
  .describe('List of FPort assigned for different LoRaWAN application packages to use')
  .configure({ ref: 'FPorts' })

export type FPorts = typeof FPortsSchema.infer

export const WirelessGatewayArnSchema = type('string').configure({ ref: 'WirelessGatewayArn' })

export type WirelessGatewayArn = typeof WirelessGatewayArnSchema.infer

export const CreateWirelessGatewayResponseSchema = type({
  'Arn?': type(WirelessGatewayArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the new resource.'),
  ),
  'Id?': type(WirelessDeviceIdSchema).and(
    type('unknown').describe('The ID of the new wireless gateway.'),
  ),
}).configure({ ref: 'CreateWirelessGatewayResponse' })

export type CreateWirelessGatewayResponse = typeof CreateWirelessGatewayResponseSchema.infer

export const GatewayEuiSchema = type('string')
  .and(
    /^(([0-9A-Fa-f]{2}-){7}|([0-9A-Fa-f]{2}:){7}|([0-9A-Fa-f]{2}\s){7}|([0-9A-Fa-f]{2}){7})([0-9A-Fa-f]{2})$/,
  )
  .configure({ ref: 'GatewayEui' })

export type GatewayEui = typeof GatewayEuiSchema.infer

export const JoinEuiRangeSchema = type(type(JoinEuiSchema).array())
  .and(type('unknown[] == 2'))
  .describe('A pair of join EUI describing a range [BegEui, EndEui], both ends are inclusive.')
  .configure({ ref: 'JoinEuiRange' })

export type JoinEuiRange = typeof JoinEuiRangeSchema.infer

export const JoinEuiFiltersSchema = type(type(JoinEuiRangeSchema).array())
  .and(type('0 <= unknown[] <= 3'))
  .describe('A list of JoinEuiRange used by LoRa gateways to filter LoRa frames.')
  .configure({ ref: 'JoinEuiFilters' })

export type JoinEuiFilters = typeof JoinEuiFiltersSchema.infer

export const NetIdSchema = type('string')
  .and(/[a-fA-F0-9]{6}/)
  .describe('LoRaWAN network ID.')
  .configure({ ref: 'NetId' })

export type NetId = typeof NetIdSchema.infer

export const NetIdFiltersSchema = type(type(NetIdSchema).array())
  .and(type('0 <= unknown[] <= 10'))
  .describe('A list of NetId values that are used by LoRa gateways to filter the uplink frames.')
  .configure({ ref: 'NetIdFilters' })

export type NetIdFilters = typeof NetIdFiltersSchema.infer

export const SubBandSchema = type('number.integer >= 1 & number.integer <= 8')
  .describe('A subset of supported frequency channels in a certain RFRegion.')
  .configure({ ref: 'SubBand' })

export type SubBand = typeof SubBandSchema.infer

export const SubBandsSchema = type(type(SubBandSchema).array())
  .and(type('0 <= unknown[] <= 8'))
  .describe('A list of integer indicating which sub bands are supported by LoRa gateway.')
  .configure({ ref: 'SubBands' })

export type SubBands = typeof SubBandsSchema.infer

export const BeaconingDataRateSchema = type('number.integer >= 0 & number.integer <= 15').configure(
  { ref: 'BeaconingDataRate' },
)

export type BeaconingDataRate = typeof BeaconingDataRateSchema.infer

export const BeaconingFrequencySchema = type(
  'number.integer >= 100000000 & number.integer <= 1000000000',
).configure({ ref: 'BeaconingFrequency' })

export type BeaconingFrequency = typeof BeaconingFrequencySchema.infer

export const BeaconingFrequenciesSchema = type(type(BeaconingFrequencySchema).array())
  .and(type('0 <= unknown[] <= 10'))
  .configure({ ref: 'BeaconingFrequencies' })

export type BeaconingFrequencies = typeof BeaconingFrequenciesSchema.infer

export const BeaconingSchema = type({
  'DataRate?': type(BeaconingDataRateSchema).and(
    type('unknown').describe('The data rate for gateways that are sending the beacons.'),
  ),
  'Frequencies?': type(BeaconingFrequenciesSchema).and(
    type('unknown').describe('The frequency list for the gateways to send the beacons.'),
  ),
})
  .describe('Beaconing parameters for configuring the wireless gateways.')
  .configure({ ref: 'Beaconing' })

export type Beaconing = typeof BeaconingSchema.infer

export const GatewayMaxEirpSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .atLeast(0)
  .atMost(30)
  .configure({ ref: 'GatewayMaxEirp' })

export type GatewayMaxEirp = typeof GatewayMaxEirpSchema.infer

export const WirelessGatewayTaskDefinitionIdSchema = type('string')
  .and(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
  .configure({ ref: 'WirelessGatewayTaskDefinitionId' })

export type WirelessGatewayTaskDefinitionId = typeof WirelessGatewayTaskDefinitionIdSchema.infer

export const WirelessGatewayTaskStatusSchema = type(
  "'PENDING' | 'IN_PROGRESS' | 'FIRST_RETRY' | 'SECOND_RETRY' | 'COMPLETED' | 'FAILED'",
).configure({ ref: 'WirelessGatewayTaskStatus' })

export type WirelessGatewayTaskStatus = typeof WirelessGatewayTaskStatusSchema.infer

export const CreateWirelessGatewayTaskResponseSchema = type({
  'WirelessGatewayTaskDefinitionId?': type(WirelessGatewayTaskDefinitionIdSchema).and(
    type('unknown').describe('The ID of the WirelessGatewayTaskDefinition.'),
  ),
  'Status?': type(WirelessGatewayTaskStatusSchema).and(
    type('unknown').describe('The status of the request.'),
  ),
}).configure({ ref: 'CreateWirelessGatewayTaskResponse' })

export type CreateWirelessGatewayTaskResponse = typeof CreateWirelessGatewayTaskResponseSchema.infer

export const WirelessGatewayTaskDefinitionArnSchema = type('string').configure({
  ref: 'WirelessGatewayTaskDefinitionArn',
})

export type WirelessGatewayTaskDefinitionArn = typeof WirelessGatewayTaskDefinitionArnSchema.infer

export const CreateWirelessGatewayTaskDefinitionResponseSchema = type({
  'Id?': type(WirelessGatewayTaskDefinitionIdSchema).and(
    type('unknown').describe('The ID of the new wireless gateway task definition.'),
  ),
  'Arn?': type(WirelessGatewayTaskDefinitionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the resource.'),
  ),
}).configure({ ref: 'CreateWirelessGatewayTaskDefinitionResponse' })

export type CreateWirelessGatewayTaskDefinitionResponse =
  typeof CreateWirelessGatewayTaskDefinitionResponseSchema.infer

export const UpdateDataSourceSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .configure({ ref: 'UpdateDataSource' })

export type UpdateDataSource = typeof UpdateDataSourceSchema.infer

export const UpdateSignatureSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .configure({ ref: 'UpdateSignature' })

export type UpdateSignature = typeof UpdateSignatureSchema.infer

export const CrcSchema = type('number.integer >= 1 & number.integer <= 4294967295').configure({
  ref: 'Crc',
})

export type Crc = typeof CrcSchema.infer

export const PackageVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
  .configure({ ref: 'PackageVersion' })

export type PackageVersion = typeof PackageVersionSchema.infer

export const ModelSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .configure({ ref: 'Model' })

export type Model = typeof ModelSchema.infer

export const StationSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .configure({ ref: 'Station' })

export type Station = typeof StationSchema.infer

export const LoRaWANGatewayVersionSchema = type({
  'PackageVersion?': type(PackageVersionSchema).and(
    type('unknown').describe('The version of the wireless gateway firmware.'),
  ),
  'Model?': type(ModelSchema).and(
    type('unknown').describe('The model number of the wireless gateway.'),
  ),
  'Station?': type(StationSchema).and(
    type('unknown').describe('The basic station version of the wireless gateway.'),
  ),
})
  .describe('LoRaWANGatewayVersion object.')
  .configure({ ref: 'LoRaWANGatewayVersion' })

export type LoRaWANGatewayVersion = typeof LoRaWANGatewayVersionSchema.infer

export const LoRaWANUpdateGatewayTaskCreateSchema = type({
  'UpdateSignature?': type(UpdateSignatureSchema).and(
    type('unknown').describe('The signature used to verify the update firmware.'),
  ),
  'SigKeyCrc?': type(CrcSchema).and(
    type('unknown').describe('The CRC of the signature private key to check.'),
  ),
  'CurrentVersion?': type(LoRaWANGatewayVersionSchema).and(
    type('unknown').describe('The version of the gateways that should receive the update.'),
  ),
  'UpdateVersion?': type(LoRaWANGatewayVersionSchema).and(
    type('unknown').describe('The firmware version to update the gateway to.'),
  ),
})
  .describe('LoRaWANUpdateGatewayTaskCreate object.')
  .configure({ ref: 'LoRaWANUpdateGatewayTaskCreate' })

export type LoRaWANUpdateGatewayTaskCreate = typeof LoRaWANUpdateGatewayTaskCreateSchema.infer

export const DeleteDestinationResponseSchema = type({}).configure({
  ref: 'DeleteDestinationResponse',
})

export type DeleteDestinationResponse = typeof DeleteDestinationResponseSchema.infer

export const DeleteDeviceProfileResponseSchema = type({}).configure({
  ref: 'DeleteDeviceProfileResponse',
})

export type DeleteDeviceProfileResponse = typeof DeleteDeviceProfileResponseSchema.infer

export const DeleteFuotaTaskResponseSchema = type({}).configure({ ref: 'DeleteFuotaTaskResponse' })

export type DeleteFuotaTaskResponse = typeof DeleteFuotaTaskResponseSchema.infer

export const DeleteMulticastGroupResponseSchema = type({}).configure({
  ref: 'DeleteMulticastGroupResponse',
})

export type DeleteMulticastGroupResponse = typeof DeleteMulticastGroupResponseSchema.infer

export const DeleteNetworkAnalyzerConfigurationResponseSchema = type({}).configure({
  ref: 'DeleteNetworkAnalyzerConfigurationResponse',
})

export type DeleteNetworkAnalyzerConfigurationResponse =
  typeof DeleteNetworkAnalyzerConfigurationResponseSchema.infer

export const DeleteQueuedMessagesResponseSchema = type({}).configure({
  ref: 'DeleteQueuedMessagesResponse',
})

export type DeleteQueuedMessagesResponse = typeof DeleteQueuedMessagesResponseSchema.infer

export const DeleteServiceProfileResponseSchema = type({}).configure({
  ref: 'DeleteServiceProfileResponse',
})

export type DeleteServiceProfileResponse = typeof DeleteServiceProfileResponseSchema.infer

export const DeleteWirelessDeviceResponseSchema = type({}).configure({
  ref: 'DeleteWirelessDeviceResponse',
})

export type DeleteWirelessDeviceResponse = typeof DeleteWirelessDeviceResponseSchema.infer

export const DeleteWirelessDeviceImportTaskResponseSchema = type({}).configure({
  ref: 'DeleteWirelessDeviceImportTaskResponse',
})

export type DeleteWirelessDeviceImportTaskResponse =
  typeof DeleteWirelessDeviceImportTaskResponseSchema.infer

export const DeleteWirelessGatewayResponseSchema = type({}).configure({
  ref: 'DeleteWirelessGatewayResponse',
})

export type DeleteWirelessGatewayResponse = typeof DeleteWirelessGatewayResponseSchema.infer

export const DeleteWirelessGatewayTaskResponseSchema = type({}).configure({
  ref: 'DeleteWirelessGatewayTaskResponse',
})

export type DeleteWirelessGatewayTaskResponse = typeof DeleteWirelessGatewayTaskResponseSchema.infer

export const DeleteWirelessGatewayTaskDefinitionResponseSchema = type({}).configure({
  ref: 'DeleteWirelessGatewayTaskDefinitionResponse',
})

export type DeleteWirelessGatewayTaskDefinitionResponse =
  typeof DeleteWirelessGatewayTaskDefinitionResponseSchema.infer

export const DeregisterWirelessDeviceResponseSchema = type({}).configure({
  ref: 'DeregisterWirelessDeviceResponse',
})

export type DeregisterWirelessDeviceResponse = typeof DeregisterWirelessDeviceResponseSchema.infer

export const DisassociateAwsAccountFromPartnerAccountResponseSchema = type({}).configure({
  ref: 'DisassociateAwsAccountFromPartnerAccountResponse',
})

export type DisassociateAwsAccountFromPartnerAccountResponse =
  typeof DisassociateAwsAccountFromPartnerAccountResponseSchema.infer

export const DisassociateMulticastGroupFromFuotaTaskResponseSchema = type({}).configure({
  ref: 'DisassociateMulticastGroupFromFuotaTaskResponse',
})

export type DisassociateMulticastGroupFromFuotaTaskResponse =
  typeof DisassociateMulticastGroupFromFuotaTaskResponseSchema.infer

export const DisassociateWirelessDeviceFromFuotaTaskResponseSchema = type({}).configure({
  ref: 'DisassociateWirelessDeviceFromFuotaTaskResponse',
})

export type DisassociateWirelessDeviceFromFuotaTaskResponse =
  typeof DisassociateWirelessDeviceFromFuotaTaskResponseSchema.infer

export const DisassociateWirelessDeviceFromMulticastGroupResponseSchema = type({}).configure({
  ref: 'DisassociateWirelessDeviceFromMulticastGroupResponse',
})

export type DisassociateWirelessDeviceFromMulticastGroupResponse =
  typeof DisassociateWirelessDeviceFromMulticastGroupResponseSchema.infer

export const DisassociateWirelessDeviceFromThingResponseSchema = type({}).configure({
  ref: 'DisassociateWirelessDeviceFromThingResponse',
})

export type DisassociateWirelessDeviceFromThingResponse =
  typeof DisassociateWirelessDeviceFromThingResponseSchema.infer

export const DisassociateWirelessGatewayFromCertificateResponseSchema = type({}).configure({
  ref: 'DisassociateWirelessGatewayFromCertificateResponse',
})

export type DisassociateWirelessGatewayFromCertificateResponse =
  typeof DisassociateWirelessGatewayFromCertificateResponseSchema.infer

export const DisassociateWirelessGatewayFromThingResponseSchema = type({}).configure({
  ref: 'DisassociateWirelessGatewayFromThingResponse',
})

export type DisassociateWirelessGatewayFromThingResponse =
  typeof DisassociateWirelessGatewayFromThingResponseSchema.infer

export const ExpressionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'Expression' })

export type Expression = typeof ExpressionSchema.infer

export const ExpressionTypeSchema = type("'RuleName' | 'MqttTopic'").configure({
  ref: 'ExpressionType',
})

export type ExpressionType = typeof ExpressionTypeSchema.infer

export const DescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe('The description of the new resource.')
  .configure({ ref: 'Description' })

export type Description = typeof DescriptionSchema.infer

export const RoleArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'RoleArn' })

export type RoleArn = typeof RoleArnSchema.infer

export const GetDestinationResponseSchema = type({
  'Arn?': type(DestinationArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the resource.'),
  ),
  'Name?': type(DestinationNameSchema).and(type('unknown').describe('The name of the resource.')),
  'Expression?': type(ExpressionSchema).and(
    type('unknown').describe('The rule name or topic rule to send messages to.'),
  ),
  'ExpressionType?': type(ExpressionTypeSchema).and(
    type('unknown').describe('The type of value in <code>Expression</code>.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the resource.'),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe('The ARN of the IAM Role that authorizes the destination.'),
  ),
}).configure({ ref: 'GetDestinationResponse' })

export type GetDestinationResponse = typeof GetDestinationResponseSchema.infer

export const DeviceProfileNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'DeviceProfileName' })

export type DeviceProfileName = typeof DeviceProfileNameSchema.infer

export const LoRaWANDeviceProfileSchema = type({
  'SupportsClassB?': type(SupportsClassBSchema).and(
    type('unknown').describe('The SupportsClassB value.'),
  ),
  'ClassBTimeout?': type(ClassBTimeoutSchema).and(
    type('unknown').describe('The ClassBTimeout value.'),
  ),
  'PingSlotPeriod?': type(PingSlotPeriodSchema).and(
    type('unknown').describe('The PingSlotPeriod value.'),
  ),
  'PingSlotDr?': type(PingSlotDrSchema).and(type('unknown').describe('The PingSlotDR value.')),
  'PingSlotFreq?': type(PingSlotFreqSchema).and(
    type('unknown').describe('The PingSlotFreq value.'),
  ),
  'SupportsClassC?': type(SupportsClassCSchema).and(
    type('unknown').describe('The SupportsClassC value.'),
  ),
  'ClassCTimeout?': type(ClassCTimeoutSchema).and(
    type('unknown').describe('The ClassCTimeout value.'),
  ),
  'MacVersion?': type(MacVersionSchema).and(
    type('unknown').describe(
      'The MAC version (such as OTAA 1.1 or OTAA 1.0.3) to use with this device profile.',
    ),
  ),
  'RegParamsRevision?': type(RegParamsRevisionSchema).and(
    type('unknown').describe('The version of regional parameters.'),
  ),
  'RxDelay1?': type(RxDelay1Schema).and(type('unknown').describe('The RXDelay1 value.')),
  'RxDrOffset1?': type(RxDrOffset1Schema).and(type('unknown').describe('The RXDROffset1 value.')),
  'RxDataRate2?': type(RxDataRate2Schema).and(type('unknown').describe('The RXDataRate2 value.')),
  'RxFreq2?': type(RxFreq2Schema).and(type('unknown').describe('The RXFreq2 value.')),
  'FactoryPresetFreqsList?': type(FactoryPresetFreqsListSchema).and(
    type('unknown').describe('The list of values that make up the FactoryPresetFreqs value.'),
  ),
  'MaxEirp?': type(MaxEirpSchema).and(type('unknown').describe('The MaxEIRP value.')),
  'MaxDutyCycle?': type(MaxDutyCycleSchema).and(
    type('unknown').describe('The MaxDutyCycle value.'),
  ),
  'RfRegion?': type(RfRegionSchema).and(
    type('unknown').describe('The frequency band (RFRegion) value.'),
  ),
  'SupportsJoin?': type(SupportsJoinSchema).and(
    type('unknown').describe('The SupportsJoin value.'),
  ),
  'Supports32BitFCnt?': type(Supports32BitFCntSchema).and(
    type('unknown').describe('The Supports32BitFCnt value.'),
  ),
})
  .describe('LoRaWANDeviceProfile object.')
  .configure({ ref: 'LoRaWANDeviceProfile' })

export type LoRaWANDeviceProfile = typeof LoRaWANDeviceProfileSchema.infer

export const ApplicationServerPublicKeySchema = type('string')
  .and(/[a-fA-F0-9]{64}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .configure({ ref: 'ApplicationServerPublicKey' })

export type ApplicationServerPublicKey = typeof ApplicationServerPublicKeySchema.infer

export const QualificationStatusSchema = type('boolean').configure({ ref: 'QualificationStatus' })

export type QualificationStatus = typeof QualificationStatusSchema.infer

export const DakCertificateIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'DakCertificateId' })

export type DakCertificateId = typeof DakCertificateIdSchema.infer

export const MaxAllowedSignatureSchema = type('number.integer').configure({
  ref: 'MaxAllowedSignature',
})

export type MaxAllowedSignature = typeof MaxAllowedSignatureSchema.infer

export const FactorySupportSchema = type('boolean').configure({ ref: 'FactorySupport' })

export type FactorySupport = typeof FactorySupportSchema.infer

export const ApIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'ApId' })

export type ApId = typeof ApIdSchema.infer

export const DeviceTypeIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'DeviceTypeId' })

export type DeviceTypeId = typeof DeviceTypeIdSchema.infer

export const DakCertificateMetadataSchema = type({
  CertificateId: type(DakCertificateIdSchema).and(
    type('unknown').describe('The certificate ID for the DAK.'),
  ),
  'MaxAllowedSignature?': type(MaxAllowedSignatureSchema).and(
    type('unknown').describe(
      "The maximum number of signatures that the DAK can sign. A value of <code>-1</code> indicates that there's no device limit.",
    ),
  ),
  'FactorySupport?': type(FactorySupportSchema).and(
    type('unknown').describe('Whether factory support has been enabled.'),
  ),
  'ApId?': type(ApIdSchema).and(
    type('unknown').describe(
      "The advertised product ID (APID) that's used for pre-production and production applications.",
    ),
  ),
  'DeviceTypeId?': type(DeviceTypeIdSchema).and(
    type('unknown').describe("The device type ID that's used for prototyping applications."),
  ),
})
  .describe('The device attestation key (DAK) information.')
  .configure({ ref: 'DakCertificateMetadata' })

export type DakCertificateMetadata = typeof DakCertificateMetadataSchema.infer

export const DakCertificateMetadataListSchema = type(DakCertificateMetadataSchema)
  .array()
  .configure({ ref: 'DakCertificateMetadataList' })

export type DakCertificateMetadataList = typeof DakCertificateMetadataListSchema.infer

export const SidewalkGetDeviceProfileSchema = type({
  'ApplicationServerPublicKey?': type(ApplicationServerPublicKeySchema).and(
    type('unknown').describe('The Sidewalk application server public key.'),
  ),
  'QualificationStatus?': type(QualificationStatusSchema).and(
    type('unknown').describe(
      'Gets information about the certification status of a Sidewalk device profile.',
    ),
  ),
  'DakCertificateMetadata?': type(DakCertificateMetadataListSchema).and(
    type('unknown').describe('The DAK certificate information of the Sidewalk device profile.'),
  ),
})
  .describe('Gets information about a Sidewalk device profile.')
  .configure({ ref: 'SidewalkGetDeviceProfile' })

export type SidewalkGetDeviceProfile = typeof SidewalkGetDeviceProfileSchema.infer

export const GetDeviceProfileResponseSchema = type({
  'Arn?': type(DeviceProfileArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the resource.'),
  ),
  'Name?': type(DeviceProfileNameSchema).and(type('unknown').describe('The name of the resource.')),
  'Id?': type(DeviceProfileIdSchema).and(type('unknown').describe('The ID of the device profile.')),
  'LoRaWAN?': type(LoRaWANDeviceProfileSchema).and(
    type('unknown').describe('Information about the device profile.'),
  ),
  'Sidewalk?': type(SidewalkGetDeviceProfileSchema).and(
    type('unknown').describe('Information about the Sidewalk parameters in the device profile.'),
  ),
}).configure({ ref: 'GetDeviceProfileResponse' })

export type GetDeviceProfileResponse = typeof GetDeviceProfileResponseSchema.infer

export const EventNotificationTopicStatusSchema = type("'Enabled' | 'Disabled'").configure({
  ref: 'EventNotificationTopicStatus',
})

export type EventNotificationTopicStatus = typeof EventNotificationTopicStatusSchema.infer

export const SidewalkResourceTypeEventConfigurationSchema = type({
  'WirelessDeviceEventTopic?': type(EventNotificationTopicStatusSchema).and(
    type('unknown').describe(
      'Denotes whether the wireless device join event topic is enabled or disabled.',
    ),
  ),
})
  .describe('Sidewalk resource type event configuration object for enabling or disabling topic.')
  .configure({ ref: 'SidewalkResourceTypeEventConfiguration' })

export type SidewalkResourceTypeEventConfiguration =
  typeof SidewalkResourceTypeEventConfigurationSchema.infer

export const DeviceRegistrationStateResourceTypeEventConfigurationSchema = type({
  'Sidewalk?': type(SidewalkResourceTypeEventConfigurationSchema).and(
    type('unknown').describe(
      'Device registration resource type state event configuration object for enabling or disabling Sidewalk related event topics.',
    ),
  ),
})
  .describe(
    'Device registration state resource type event configuration object for enabling or disabling topic.',
  )
  .configure({ ref: 'DeviceRegistrationStateResourceTypeEventConfiguration' })

export type DeviceRegistrationStateResourceTypeEventConfiguration =
  typeof DeviceRegistrationStateResourceTypeEventConfigurationSchema.infer

export const ProximityResourceTypeEventConfigurationSchema = type({
  'Sidewalk?': type(SidewalkResourceTypeEventConfigurationSchema).and(
    type('unknown').describe(
      'Proximity resource type event configuration object for enabling and disabling wireless device topic.',
    ),
  ),
})
  .describe('Proximity resource type event configuration object for enabling or disabling topic.')
  .configure({ ref: 'ProximityResourceTypeEventConfiguration' })

export type ProximityResourceTypeEventConfiguration =
  typeof ProximityResourceTypeEventConfigurationSchema.infer

export const LoRaWANJoinResourceTypeEventConfigurationSchema = type({
  'WirelessDeviceEventTopic?': type(EventNotificationTopicStatusSchema).and(
    type('unknown').describe(
      'Denotes whether the wireless device join event topic is enabled or disabled.',
    ),
  ),
})
  .describe('Object for LoRaWAN join resource type event configuration.')
  .configure({ ref: 'LoRaWANJoinResourceTypeEventConfiguration' })

export type LoRaWANJoinResourceTypeEventConfiguration =
  typeof LoRaWANJoinResourceTypeEventConfigurationSchema.infer

export const JoinResourceTypeEventConfigurationSchema = type({
  'LoRaWAN?': type(LoRaWANJoinResourceTypeEventConfigurationSchema).and(
    type('unknown').describe(
      'Join resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
    ),
  ),
})
  .describe('Join resource type event configuration object for enabling or disabling topic.')
  .configure({ ref: 'JoinResourceTypeEventConfiguration' })

export type JoinResourceTypeEventConfiguration =
  typeof JoinResourceTypeEventConfigurationSchema.infer

export const LoRaWANConnectionStatusResourceTypeEventConfigurationSchema = type({
  'WirelessGatewayEventTopic?': type(EventNotificationTopicStatusSchema).and(
    type('unknown').describe(
      'Denotes whether the wireless gateway connection status event topic is enabled or disabled.',
    ),
  ),
})
  .describe('Object for LoRaWAN connection status resource type event configuration.')
  .configure({ ref: 'LoRaWANConnectionStatusResourceTypeEventConfiguration' })

export type LoRaWANConnectionStatusResourceTypeEventConfiguration =
  typeof LoRaWANConnectionStatusResourceTypeEventConfigurationSchema.infer

export const ConnectionStatusResourceTypeEventConfigurationSchema = type({
  'LoRaWAN?': type(LoRaWANConnectionStatusResourceTypeEventConfigurationSchema).and(
    type('unknown').describe(
      'Connection status resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
    ),
  ),
})
  .describe(
    'Connection status resource type event configuration object for enabling or disabling topic.',
  )
  .configure({ ref: 'ConnectionStatusResourceTypeEventConfiguration' })

export type ConnectionStatusResourceTypeEventConfiguration =
  typeof ConnectionStatusResourceTypeEventConfigurationSchema.infer

export const MessageDeliveryStatusResourceTypeEventConfigurationSchema = type({
  'Sidewalk?': SidewalkResourceTypeEventConfigurationSchema,
})
  .describe(
    'Message delivery status resource type event configuration object for enabling or disabling relevant topic.',
  )
  .configure({ ref: 'MessageDeliveryStatusResourceTypeEventConfiguration' })

export type MessageDeliveryStatusResourceTypeEventConfiguration =
  typeof MessageDeliveryStatusResourceTypeEventConfigurationSchema.infer

export const GetEventConfigurationByResourceTypesResponseSchema = type({
  'DeviceRegistrationState?': type(DeviceRegistrationStateResourceTypeEventConfigurationSchema).and(
    type('unknown').describe(
      'Resource type event configuration for the device registration state event.',
    ),
  ),
  'Proximity?': type(ProximityResourceTypeEventConfigurationSchema).and(
    type('unknown').describe('Resource type event configuration for the proximity event.'),
  ),
  'Join?': type(JoinResourceTypeEventConfigurationSchema).and(
    type('unknown').describe('Resource type event configuration for the join event.'),
  ),
  'ConnectionStatus?': type(ConnectionStatusResourceTypeEventConfigurationSchema).and(
    type('unknown').describe('Resource type event configuration for the connection status event.'),
  ),
  'MessageDeliveryStatus?': type(MessageDeliveryStatusResourceTypeEventConfigurationSchema).and(
    type('unknown').describe(
      'Resource type event configuration object for the message delivery status event.',
    ),
  ),
}).configure({ ref: 'GetEventConfigurationByResourceTypesResponse' })

export type GetEventConfigurationByResourceTypesResponse =
  typeof GetEventConfigurationByResourceTypesResponseSchema.infer

export const FuotaTaskStatusSchema = type(
  "'Pending' | 'FuotaSession_Waiting' | 'In_FuotaSession' | 'FuotaDone' | 'Delete_Waiting'",
)
  .describe('The status of a FUOTA task.')
  .configure({ ref: 'FuotaTaskStatus' })

export type FuotaTaskStatus = typeof FuotaTaskStatusSchema.infer

export const FuotaTaskNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe('The name of a FUOTA task.')
  .configure({ ref: 'FuotaTaskName' })

export type FuotaTaskName = typeof FuotaTaskNameSchema.infer

export const StartTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe('Start time of a FUOTA task.')
  .configure({ ref: 'StartTime' })

export type StartTime = typeof StartTimeSchema.infer

export const LoRaWANFuotaTaskGetInfoSchema = type({
  'RfRegion?': RfRegionSchema,
  'StartTime?': StartTimeSchema,
})
  .describe('The LoRaWAN information returned from getting a FUOTA task.')
  .configure({ ref: 'LoRaWANFuotaTaskGetInfo' })

export type LoRaWANFuotaTaskGetInfo = typeof LoRaWANFuotaTaskGetInfoSchema.infer

export const FirmwareUpdateImageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .describe('The S3 URI points to a firmware update image that is to be used with a FUOTA task.')
  .configure({ ref: 'FirmwareUpdateImage' })

export type FirmwareUpdateImage = typeof FirmwareUpdateImageSchema.infer

export const FirmwareUpdateRoleSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe('The firmware update role that is to be used with a FUOTA task.')
  .configure({ ref: 'FirmwareUpdateRole' })

export type FirmwareUpdateRole = typeof FirmwareUpdateRoleSchema.infer

export const CreatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe('Created at timestamp for the resource.')
  .configure({ ref: 'CreatedAt' })

export type CreatedAt = typeof CreatedAtSchema.infer

export const RedundancyPercentSchema = type('number.integer >= 0 & number.integer <= 100')
  .describe(
    'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
  )
  .configure({ ref: 'RedundancyPercent' })

export type RedundancyPercent = typeof RedundancyPercentSchema.infer

export const FragmentSizeBytesSchema = type('number.integer >= 1')
  .describe(
    'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
  )
  .configure({ ref: 'FragmentSizeBytes' })

export type FragmentSizeBytes = typeof FragmentSizeBytesSchema.infer

export const FragmentIntervalMSSchema = type('number.integer >= 1')
  .describe(
    "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
  )
  .configure({ ref: 'FragmentIntervalMS' })

export type FragmentIntervalMS = typeof FragmentIntervalMSSchema.infer

export const GetFuotaTaskResponseSchema = type({
  'Arn?': FuotaTaskArnSchema,
  'Id?': FuotaTaskIdSchema,
  'Status?': FuotaTaskStatusSchema,
  'Name?': FuotaTaskNameSchema,
  'Description?': DescriptionSchema,
  'LoRaWAN?': LoRaWANFuotaTaskGetInfoSchema,
  'FirmwareUpdateImage?': FirmwareUpdateImageSchema,
  'FirmwareUpdateRole?': FirmwareUpdateRoleSchema,
  'CreatedAt?': CreatedAtSchema,
  'RedundancyPercent?': RedundancyPercentSchema,
  'FragmentSizeBytes?': FragmentSizeBytesSchema,
  'FragmentIntervalMS?': FragmentIntervalMSSchema,
}).configure({ ref: 'GetFuotaTaskResponse' })

export type GetFuotaTaskResponse = typeof GetFuotaTaskResponseSchema.infer

export const WirelessGatewayTypeSchema = type("'LoRaWAN'")
  .describe('The wireless gateway type.')
  .configure({ ref: 'WirelessGatewayType' })

export type WirelessGatewayType = typeof WirelessGatewayTypeSchema.infer

export const WirelessGatewayEventSchema = type("'CUPS_Request' | 'Certificate'")
  .describe('The event for a log message, if the log message is tied to a wireless gateway.')
  .configure({ ref: 'WirelessGatewayEvent' })

export type WirelessGatewayEvent = typeof WirelessGatewayEventSchema.infer

export const WirelessGatewayEventLogOptionSchema = type({
  Event: WirelessGatewayEventSchema,
  LogLevel: LogLevelSchema,
})
  .describe(
    '<p>The log options for a wireless gateway event and can be used to set log levels for a specific wireless gateway event.</p> <p>For a LoRaWAN gateway, possible events for a log message are <code>CUPS_Request</code> and <code>Certificate</code>.</p>',
  )
  .configure({ ref: 'WirelessGatewayEventLogOption' })

export type WirelessGatewayEventLogOption = typeof WirelessGatewayEventLogOptionSchema.infer

export const WirelessGatewayEventLogOptionListSchema = type(WirelessGatewayEventLogOptionSchema)
  .array()
  .describe('The list of wireless gateway event log options.')
  .configure({ ref: 'WirelessGatewayEventLogOptionList' })

export type WirelessGatewayEventLogOptionList = typeof WirelessGatewayEventLogOptionListSchema.infer

export const WirelessGatewayLogOptionSchema = type({
  Type: WirelessGatewayTypeSchema,
  LogLevel: LogLevelSchema,
  'Events?': WirelessGatewayEventLogOptionListSchema,
})
  .describe(
    'The log options for wireless gateways and can be used to set log levels for a specific type of wireless gateway.',
  )
  .configure({ ref: 'WirelessGatewayLogOption' })

export type WirelessGatewayLogOption = typeof WirelessGatewayLogOptionSchema.infer

export const WirelessGatewayLogOptionListSchema = type(WirelessGatewayLogOptionSchema)
  .array()
  .describe('The list of wireless gateway log options.')
  .configure({ ref: 'WirelessGatewayLogOptionList' })

export type WirelessGatewayLogOptionList = typeof WirelessGatewayLogOptionListSchema.infer

export const WirelessDeviceTypeSchema = type("'Sidewalk' | 'LoRaWAN'").configure({
  ref: 'WirelessDeviceType',
})

export type WirelessDeviceType = typeof WirelessDeviceTypeSchema.infer

export const WirelessDeviceEventSchema = type(
  "'Join' | 'Rejoin' | 'Uplink_Data' | 'Downlink_Data' | 'Registration'",
)
  .describe('The event for a log message, if the log message is tied to a wireless device.')
  .configure({ ref: 'WirelessDeviceEvent' })

export type WirelessDeviceEvent = typeof WirelessDeviceEventSchema.infer

export const WirelessDeviceEventLogOptionSchema = type({
  Event: WirelessDeviceEventSchema,
  LogLevel: LogLevelSchema,
})
  .describe(
    '<p>The log options for a wireless device event and can be used to set log levels for a specific wireless device event.</p> <p>For a LoRaWAN device, possible events for a log messsage are: <code>Join</code>, <code>Rejoin</code>, <code>Downlink_Data</code>, and <code>Uplink_Data</code>. For a Sidewalk device, possible events for a log message are <code>Registration</code>, <code>Downlink_Data</code>, and <code>Uplink_Data</code>.</p>',
  )
  .configure({ ref: 'WirelessDeviceEventLogOption' })

export type WirelessDeviceEventLogOption = typeof WirelessDeviceEventLogOptionSchema.infer

export const WirelessDeviceEventLogOptionListSchema = type(WirelessDeviceEventLogOptionSchema)
  .array()
  .describe('The list of wireless device event log options.')
  .configure({ ref: 'WirelessDeviceEventLogOptionList' })

export type WirelessDeviceEventLogOptionList = typeof WirelessDeviceEventLogOptionListSchema.infer

export const WirelessDeviceLogOptionSchema = type({
  Type: type(WirelessDeviceTypeSchema).and(type('unknown').describe('The wireless device type.')),
  LogLevel: LogLevelSchema,
  'Events?': WirelessDeviceEventLogOptionListSchema,
})
  .describe(
    'The log options for wireless devices and can be used to set log levels for a specific type of wireless device.',
  )
  .configure({ ref: 'WirelessDeviceLogOption' })

export type WirelessDeviceLogOption = typeof WirelessDeviceLogOptionSchema.infer

export const WirelessDeviceLogOptionListSchema = type(WirelessDeviceLogOptionSchema)
  .array()
  .describe('The list of wireless device log options.')
  .configure({ ref: 'WirelessDeviceLogOptionList' })

export type WirelessDeviceLogOptionList = typeof WirelessDeviceLogOptionListSchema.infer

export const GetLogLevelsByResourceTypesResponseSchema = type({
  'DefaultLogLevel?': LogLevelSchema,
  'WirelessGatewayLogOptions?': WirelessGatewayLogOptionListSchema,
  'WirelessDeviceLogOptions?': WirelessDeviceLogOptionListSchema,
}).configure({ ref: 'GetLogLevelsByResourceTypesResponse' })

export type GetLogLevelsByResourceTypesResponse =
  typeof GetLogLevelsByResourceTypesResponseSchema.infer

export const MulticastGroupNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe('The name of the multicast group.')
  .configure({ ref: 'MulticastGroupName' })

export type MulticastGroupName = typeof MulticastGroupNameSchema.infer

export const MulticastGroupStatusSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe('The status of the multicast group.')
  .configure({ ref: 'MulticastGroupStatus' })

export type MulticastGroupStatus = typeof MulticastGroupStatusSchema.infer

export const NumberOfDevicesRequestedSchema = type('number.integer')
  .describe('Number of devices that are requested to be associated with the multicast group.')
  .configure({ ref: 'NumberOfDevicesRequested' })

export type NumberOfDevicesRequested = typeof NumberOfDevicesRequestedSchema.infer

export const NumberOfDevicesInGroupSchema = type('number.integer')
  .describe('Number of devices that are associated to the multicast group.')
  .configure({ ref: 'NumberOfDevicesInGroup' })

export type NumberOfDevicesInGroup = typeof NumberOfDevicesInGroupSchema.infer

export const LoRaWANMulticastGetSchema = type({
  'RfRegion?': SupportedRfRegionSchema,
  'DlClass?': DlClassSchema,
  'NumberOfDevicesRequested?': NumberOfDevicesRequestedSchema,
  'NumberOfDevicesInGroup?': NumberOfDevicesInGroupSchema,
})
  .describe(
    'The LoRaWAN information that is to be returned from getting multicast group information.',
  )
  .configure({ ref: 'LoRaWANMulticastGet' })

export type LoRaWANMulticastGet = typeof LoRaWANMulticastGetSchema.infer

export const GetMulticastGroupResponseSchema = type({
  'Arn?': MulticastGroupArnSchema,
  'Id?': MulticastGroupIdSchema,
  'Name?': MulticastGroupNameSchema,
  'Description?': DescriptionSchema,
  'Status?': MulticastGroupStatusSchema,
  'LoRaWAN?': LoRaWANMulticastGetSchema,
  'CreatedAt?': CreatedAtSchema,
}).configure({ ref: 'GetMulticastGroupResponse' })

export type GetMulticastGroupResponse = typeof GetMulticastGroupResponseSchema.infer

export const DlDrSchema = type('number.integer >= 0 & number.integer <= 15')
  .describe('Downlink data rate.')
  .configure({ ref: 'DlDr' })

export type DlDr = typeof DlDrSchema.infer

export const DlFreqSchema = type('number.integer >= 100000000 & number.integer <= 1000000000')
  .describe('Downlink frequency.')
  .configure({ ref: 'DlFreq' })

export type DlFreq = typeof DlFreqSchema.infer

export const SessionStartTimeTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe('Timestamp of when the multicast group session is to start.')
  .configure({ ref: 'SessionStartTimeTimestamp' })

export type SessionStartTimeTimestamp = typeof SessionStartTimeTimestampSchema.infer

export const SessionTimeoutSchema = type('number.integer >= 60 & number.integer <= 172800')
  .describe('How long before a multicast group session is to timeout.')
  .configure({ ref: 'SessionTimeout' })

export type SessionTimeout = typeof SessionTimeoutSchema.infer

export const LoRaWANMulticastSessionSchema = type({
  'DlDr?': DlDrSchema,
  'DlFreq?': DlFreqSchema,
  'SessionStartTime?': SessionStartTimeTimestampSchema,
  'SessionTimeout?': SessionTimeoutSchema,
  'PingSlotPeriod?': type(PingSlotPeriodSchema).and(
    type('unknown').describe('The PingSlotPeriod value.'),
  ),
})
  .describe('The LoRaWAN information used with the multicast session.')
  .configure({ ref: 'LoRaWANMulticastSession' })

export type LoRaWANMulticastSession = typeof LoRaWANMulticastSessionSchema.infer

export const GetMulticastGroupSessionResponseSchema = type({
  'LoRaWAN?': LoRaWANMulticastSessionSchema,
}).configure({ ref: 'GetMulticastGroupSessionResponse' })

export type GetMulticastGroupSessionResponse = typeof GetMulticastGroupSessionResponseSchema.infer

export const TraceContentSchema = type({
  'WirelessDeviceFrameInfo?': WirelessDeviceFrameInfoSchema,
  'LogLevel?': LogLevelSchema,
})
  .describe('Trace content for your wireless gateway and wireless device resources.')
  .configure({ ref: 'TraceContent' })

export type TraceContent = typeof TraceContentSchema.infer

export const WirelessDeviceListSchema = type(type(WirelessDeviceIdSchema).array())
  .and(type('0 <= unknown[] <= 250'))
  .configure({ ref: 'WirelessDeviceList' })

export type WirelessDeviceList = typeof WirelessDeviceListSchema.infer

export const WirelessGatewayListSchema = type(WirelessGatewayIdSchema)
  .array()
  .configure({ ref: 'WirelessGatewayList' })

export type WirelessGatewayList = typeof WirelessGatewayListSchema.infer

export const GetNetworkAnalyzerConfigurationResponseSchema = type({
  'TraceContent?': TraceContentSchema,
  'WirelessDevices?': type(WirelessDeviceListSchema).and(
    type('unknown').describe(
      'List of wireless gateway resources that have been added to the network analyzer configuration.',
    ),
  ),
  'WirelessGateways?': type(WirelessGatewayListSchema).and(
    type('unknown').describe(
      'List of wireless gateway resources that have been added to the network analyzer configuration.',
    ),
  ),
  'Description?': DescriptionSchema,
  'Arn?': type(NetworkAnalyzerConfigurationArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the new resource.'),
  ),
  'Name?': NetworkAnalyzerConfigurationNameSchema,
}).configure({ ref: 'GetNetworkAnalyzerConfigurationResponse' })

export type GetNetworkAnalyzerConfigurationResponse =
  typeof GetNetworkAnalyzerConfigurationResponseSchema.infer

export const FingerprintSchema = type('string')
  .and(/[a-fA-F0-9]{64}/)
  .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'))
  .configure({ ref: 'Fingerprint' })

export type Fingerprint = typeof FingerprintSchema.infer

export const SidewalkAccountInfoWithFingerprintSchema = type({
  'AmazonId?': type(AmazonIdSchema).and(type('unknown').describe('The Sidewalk Amazon ID.')),
  'Fingerprint?': type(FingerprintSchema).and(
    type('unknown').describe('The fingerprint of the Sidewalk application server private key.'),
  ),
  'Arn?': type(PartnerAccountArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the resource.'),
  ),
})
  .describe('Information about a Sidewalk account.')
  .configure({ ref: 'SidewalkAccountInfoWithFingerprint' })

export type SidewalkAccountInfoWithFingerprint =
  typeof SidewalkAccountInfoWithFingerprintSchema.infer

export const AccountLinkedSchema = type('boolean').configure({ ref: 'AccountLinked' })

export type AccountLinked = typeof AccountLinkedSchema.infer

export const GetPartnerAccountResponseSchema = type({
  'Sidewalk?': type(SidewalkAccountInfoWithFingerprintSchema).and(
    type('unknown').describe('The Sidewalk account credentials.'),
  ),
  'AccountLinked?': type(AccountLinkedSchema).and(
    type('unknown').describe('Whether the partner account is linked to the AWS account.'),
  ),
}).configure({ ref: 'GetPartnerAccountResponse' })

export type GetPartnerAccountResponse = typeof GetPartnerAccountResponseSchema.infer

export const PositionCoordinateValueSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .configure({ ref: 'PositionCoordinateValue' })

export type PositionCoordinateValue = typeof PositionCoordinateValueSchema.infer

export const PositionCoordinateSchema = type(PositionCoordinateValueSchema)
  .array()
  .configure({ ref: 'PositionCoordinate' })

export type PositionCoordinate = typeof PositionCoordinateSchema.infer

export const HorizontalAccuracySchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .atLeast(0)
  .configure({ ref: 'HorizontalAccuracy' })

export type HorizontalAccuracy = typeof HorizontalAccuracySchema.infer

export const VerticalAccuracySchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .atLeast(0)
  .configure({ ref: 'VerticalAccuracy' })

export type VerticalAccuracy = typeof VerticalAccuracySchema.infer

export const AccuracySchema = type({
  'HorizontalAccuracy?': type(HorizontalAccuracySchema).and(
    type('unknown').describe(
      'The horizontal accuracy of the estimated position, which is the difference between the estimated location and the actual device location.',
    ),
  ),
  'VerticalAccuracy?': type(VerticalAccuracySchema).and(
    type('unknown').describe(
      'The vertical accuracy of the estimated position, which is the difference between the estimated altitude and actual device latitude in meters.',
    ),
  ),
})
  .describe(
    'The accuracy of the estimated position in meters. An empty value indicates that no position data is available. A value of ‘0.0’ value indicates that position data is available. This data corresponds to the position information that you specified instead of the position computed by solver.',
  )
  .configure({ ref: 'Accuracy' })

export type Accuracy = typeof AccuracySchema.infer

export const PositionSolverTypeSchema = type("'GNSS'").configure({ ref: 'PositionSolverType' })

export type PositionSolverType = typeof PositionSolverTypeSchema.infer

export const PositionSolverProviderSchema = type("'Semtech'").configure({
  ref: 'PositionSolverProvider',
})

export type PositionSolverProvider = typeof PositionSolverProviderSchema.infer

export const PositionSolverVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'PositionSolverVersion' })

export type PositionSolverVersion = typeof PositionSolverVersionSchema.infer

export const ISODateTimeStringSchema = type('string')
  .and(
    /^([\+-]?\d{4}(?!\d{2}\b))((-?)((0[1-9]|1[0-2])(\3([12]\d|0[1-9]|3[01]))?|W([0-4]\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\d|[12]\d{2}|3([0-5]\d|6[1-6])))([T\s]((([01]\d|2[0-3])((:?)[0-5]\d)?|24\:?00)([\.,]\d+(?!:))?)?(\17[0-5]\d([\.,]\d+)?)?([zZ]|([\+-])([01]\d|2[0-3]):?([0-5]\d)?)?)?)?$/,
  )
  .configure({ ref: 'ISODateTimeString' })

export type ISODateTimeString = typeof ISODateTimeStringSchema.infer

export const GetPositionResponseSchema = type({
  'Position?': type(PositionCoordinateSchema).and(
    type('unknown').describe('The position information of the resource.'),
  ),
  'Accuracy?': type(AccuracySchema).and(
    type('unknown').describe(
      'The accuracy of the estimated position in meters. An empty value indicates that no position data is available. A value of ‘0.0’ value indicates that position data is available. This data corresponds to the position information that you specified instead of the position computed by solver.',
    ),
  ),
  'SolverType?': type(PositionSolverTypeSchema).and(
    type('unknown').describe('The type of solver used to identify the position of the resource.'),
  ),
  'SolverProvider?': type(PositionSolverProviderSchema).and(
    type('unknown').describe('The vendor of the positioning solver.'),
  ),
  'SolverVersion?': type(PositionSolverVersionSchema).and(
    type('unknown').describe('The version of the positioning solver.'),
  ),
  'Timestamp?': type(ISODateTimeStringSchema).and(
    type('unknown').describe("The timestamp at which the device's position was determined."),
  ),
})
  .describe('This operation is no longer supported.')
  .configure({ ref: 'GetPositionResponse' })

export type GetPositionResponse = typeof GetPositionResponseSchema.infer

export const PositionConfigurationStatusSchema = type("'Enabled' | 'Disabled'").configure({
  ref: 'PositionConfigurationStatus',
})

export type PositionConfigurationStatus = typeof PositionConfigurationStatusSchema.infer

export const PositionConfigurationFecSchema = type("'ROSE' | 'NONE'").configure({
  ref: 'PositionConfigurationFec',
})

export type PositionConfigurationFec = typeof PositionConfigurationFecSchema.infer

export const SemtechGnssDetailSchema = type({
  'Provider?': type(PositionSolverProviderSchema).and(
    type('unknown').describe('The vendor of the solver object.'),
  ),
  'Type?': type(PositionSolverTypeSchema).and(
    type('unknown').describe('The type of positioning solver used.'),
  ),
  'Status?': type(PositionConfigurationStatusSchema).and(
    type('unknown').describe('The status indicating whether the solver is enabled.'),
  ),
  'Fec?': type(PositionConfigurationFecSchema).and(
    type('unknown').describe('Whether forward error correction is enabled.'),
  ),
})
  .describe('Details of the Semtech GNSS solver object.')
  .configure({ ref: 'SemtechGnssDetail' })

export type SemtechGnssDetail = typeof SemtechGnssDetailSchema.infer

export const PositionSolverDetailsSchema = type({
  'SemtechGnss?': type(SemtechGnssDetailSchema).and(
    type('unknown').describe('The Semtech GNSS solver object details.'),
  ),
})
  .describe('The wrapper for position solver details.')
  .configure({ ref: 'PositionSolverDetails' })

export type PositionSolverDetails = typeof PositionSolverDetailsSchema.infer

export const GetPositionConfigurationResponseSchema = type({
  'Solvers?': type(PositionSolverDetailsSchema).and(
    type('unknown').describe('The wrapper for the solver configuration details object.'),
  ),
  'Destination?': type(DestinationNameSchema).and(
    type('unknown').describe(
      "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
    ),
  ),
})
  .describe('This operation is no longer supported.')
  .configure({ ref: 'GetPositionConfigurationResponse' })

export type GetPositionConfigurationResponse = typeof GetPositionConfigurationResponseSchema.infer

export const GeoJsonPayloadSchema = type('string').configure({ ref: 'GeoJsonPayload' })

export type GeoJsonPayload = typeof GeoJsonPayloadSchema.infer

export const GetPositionEstimateResponseSchema = type({
  'GeoJsonPayload?': type(GeoJsonPayloadSchema).and(
    type('unknown').describe(
      'The position information of the resource, displayed as a JSON payload. The payload uses the GeoJSON format, which a format that\'s used to encode geographic data structures. For more information, see <a href="https://geojson.org/">GeoJSON</a>.',
    ),
  ),
}).configure({ ref: 'GetPositionEstimateResponse' })

export type GetPositionEstimateResponse = typeof GetPositionEstimateResponseSchema.infer

export const MacAddressSchema = type('string')
  .and(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/)
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 17 || ctx.mustBe('at most 17 characters'))
  .configure({ ref: 'MacAddress' })

export type MacAddress = typeof MacAddressSchema.infer

export const RSSSchema = type('number.integer >= -128 & number.integer <= 0').configure({
  ref: 'RSS',
})

export type RSS = typeof RSSSchema.infer

export const WiFiAccessPointSchema = type({
  MacAddress: type(MacAddressSchema).and(type('unknown').describe('Wi-Fi MAC Address.')),
  Rss: type(RSSSchema).and(
    type('unknown').describe('Received signal strength (dBm) of the WLAN measurement data.'),
  ),
})
  .describe('Wi-Fi access point.')
  .configure({ ref: 'WiFiAccessPoint' })

export type WiFiAccessPoint = typeof WiFiAccessPointSchema.infer

export const MCCSchema = type('number.integer >= 200 & number.integer <= 999').configure({
  ref: 'MCC',
})

export type MCC = typeof MCCSchema.infer

export const MNCSchema = type('number.integer >= 0 & number.integer <= 999').configure({
  ref: 'MNC',
})

export type MNC = typeof MNCSchema.infer

export const LACSchema = type('number.integer >= 1 & number.integer <= 65535').configure({
  ref: 'LAC',
})

export type LAC = typeof LACSchema.infer

export const GeranCidSchema = type('number.integer >= 0 & number.integer <= 65535').configure({
  ref: 'GeranCid',
})

export type GeranCid = typeof GeranCidSchema.infer

export const BSICSchema = type('number.integer >= 0 & number.integer <= 63').configure({
  ref: 'BSIC',
})

export type BSIC = typeof BSICSchema.infer

export const BCCHSchema = type('number.integer >= 0 & number.integer <= 1023').configure({
  ref: 'BCCH',
})

export type BCCH = typeof BCCHSchema.infer

export const GsmLocalIdSchema = type({
  Bsic: type(BSICSchema).and(type('unknown').describe('GSM base station identity code (BSIC).')),
  Bcch: type(BCCHSchema).and(type('unknown').describe('GSM broadcast control channel.')),
})
  .describe(
    'GSM local ID information, which corresponds to the local identification parameters of a GSM cell.',
  )
  .configure({ ref: 'GsmLocalId' })

export type GsmLocalId = typeof GsmLocalIdSchema.infer

export const GsmTimingAdvanceSchema = type('number.integer >= 0 & number.integer <= 63').configure({
  ref: 'GsmTimingAdvance',
})

export type GsmTimingAdvance = typeof GsmTimingAdvanceSchema.infer

export const RxLevelSchema = type('number.integer >= -110 & number.integer <= -25').configure({
  ref: 'RxLevel',
})

export type RxLevel = typeof RxLevelSchema.infer

export const GlobalIdentitySchema = type({
  Lac: type(LACSchema).and(type('unknown').describe('Location area code of the global identity.')),
  GeranCid: type(GeranCidSchema).and(
    type('unknown').describe('GERAN (GSM EDGE Radio Access Network) cell global identifier.'),
  ),
})
  .describe('Global identity information.')
  .configure({ ref: 'GlobalIdentity' })

export type GlobalIdentity = typeof GlobalIdentitySchema.infer

export const GsmNmrObjSchema = type({
  Bsic: type(BSICSchema).and(type('unknown').describe('GSM base station identity code (BSIC).')),
  Bcch: type(BCCHSchema).and(type('unknown').describe('GSM broadcast control channel.')),
  'RxLevel?': type(RxLevelSchema).and(
    type('unknown').describe(
      'Rx level, which is the received signal power, measured in dBm (decibel-milliwatts).',
    ),
  ),
  'GlobalIdentity?': type(GlobalIdentitySchema).and(
    type('unknown').describe('Global identity information of the GSM object.'),
  ),
})
  .describe('GSM object for network measurement reports.')
  .configure({ ref: 'GsmNmrObj' })

export type GsmNmrObj = typeof GsmNmrObjSchema.infer

export const GsmNmrListSchema = type(type(GsmNmrObjSchema).array())
  .and(type('1 <= unknown[] <= 32'))
  .configure({ ref: 'GsmNmrList' })

export type GsmNmrList = typeof GsmNmrListSchema.infer

export const GsmObjSchema = type({
  Mcc: type(MCCSchema).and(type('unknown').describe('Mobile Country Code.')),
  Mnc: type(MNCSchema).and(type('unknown').describe('Mobile Network Code.')),
  Lac: type(LACSchema).and(type('unknown').describe('Location area code.')),
  GeranCid: type(GeranCidSchema).and(
    type('unknown').describe('GERAN (GSM EDGE Radio Access Network) Cell Global Identifier.'),
  ),
  'GsmLocalId?': type(GsmLocalIdSchema).and(
    type('unknown').describe('GSM local identification (local ID) information.'),
  ),
  'GsmTimingAdvance?': type(GsmTimingAdvanceSchema).and(
    type('unknown').describe(
      'Timing advance value, which corresponds to the length of time a signal takes to reach the base station from a mobile phone.',
    ),
  ),
  'RxLevel?': type(RxLevelSchema).and(
    type('unknown').describe(
      'Rx level, which is the received signal power, measured in dBm (decibel-milliwatts).',
    ),
  ),
  'GsmNmr?': type(GsmNmrListSchema).and(
    type('unknown').describe('GSM object for network measurement reports.'),
  ),
})
  .describe('GSM object.')
  .configure({ ref: 'GsmObj' })

export type GsmObj = typeof GsmObjSchema.infer

export const GsmListSchema = type(type(GsmObjSchema).array())
  .and(type('1 <= unknown[] <= 16'))
  .configure({ ref: 'GsmList' })

export type GsmList = typeof GsmListSchema.infer

export const UtranCidSchema = type('number.integer >= 0 & number.integer <= 268435455').configure({
  ref: 'UtranCid',
})

export type UtranCid = typeof UtranCidSchema.infer

export const UARFCNDLSchema = type('number.integer >= 0 & number.integer <= 16383').configure({
  ref: 'UARFCNDL',
})

export type UARFCNDL = typeof UARFCNDLSchema.infer

export const PSCSchema = type('number.integer >= 0 & number.integer <= 511').configure({
  ref: 'PSC',
})

export type PSC = typeof PSCSchema.infer

export const WcdmaLocalIdSchema = type({
  Uarfcndl: type(UARFCNDLSchema).and(
    type('unknown').describe('WCDMA UTRA Absolute RF Channel Number downlink.'),
  ),
  Psc: type(PSCSchema).and(type('unknown').describe('Primary Scrambling Code.')),
})
  .describe('WCDMA local identification (local ID) information.')
  .configure({ ref: 'WcdmaLocalId' })

export type WcdmaLocalId = typeof WcdmaLocalIdSchema.infer

export const RSCPSchema = type('number.integer >= -120 & number.integer <= -25').configure({
  ref: 'RSCP',
})

export type RSCP = typeof RSCPSchema.infer

export const PathLossSchema = type('number.integer >= 46 & number.integer <= 158').configure({
  ref: 'PathLoss',
})

export type PathLoss = typeof PathLossSchema.infer

export const WcdmaNmrObjSchema = type({
  Uarfcndl: type(UARFCNDLSchema).and(
    type('unknown').describe('WCDMA UTRA Absolute RF Channel Number downlink.'),
  ),
  Psc: type(PSCSchema).and(type('unknown').describe('Primary Scrambling Code.')),
  UtranCid: type(UtranCidSchema).and(
    type('unknown').describe(
      'UTRAN (UMTS Terrestrial Radio Access Network) Cell Global Identifier.',
    ),
  ),
  'Rscp?': type(RSCPSchema).and(
    type('unknown').describe('Received Signal Code Power (signal power) (dBm)'),
  ),
  'PathLoss?': type(PathLossSchema).and(
    type('unknown').describe(
      'Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as it propagates through space.',
    ),
  ),
})
  .describe('Network Measurement Reports.')
  .configure({ ref: 'WcdmaNmrObj' })

export type WcdmaNmrObj = typeof WcdmaNmrObjSchema.infer

export const WcdmaNmrListSchema = type(type(WcdmaNmrObjSchema).array())
  .and(type('1 <= unknown[] <= 32'))
  .configure({ ref: 'WcdmaNmrList' })

export type WcdmaNmrList = typeof WcdmaNmrListSchema.infer

export const WcdmaObjSchema = type({
  Mcc: type(MCCSchema).and(type('unknown').describe('Mobile Country Code.')),
  Mnc: type(MNCSchema).and(type('unknown').describe('Mobile Network Code.')),
  'Lac?': type(LACSchema).and(type('unknown').describe('Location Area Code.')),
  UtranCid: type(UtranCidSchema).and(
    type('unknown').describe(
      'UTRAN (UMTS Terrestrial Radio Access Network) Cell Global Identifier.',
    ),
  ),
  'WcdmaLocalId?': type(WcdmaLocalIdSchema).and(
    type('unknown').describe('WCDMA local ID information.'),
  ),
  'Rscp?': type(RSCPSchema).and(
    type('unknown').describe('Received Signal Code Power (signal power) (dBm).'),
  ),
  'PathLoss?': type(PathLossSchema).and(
    type('unknown').describe(
      'Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as it propagates through space.',
    ),
  ),
  'WcdmaNmr?': type(WcdmaNmrListSchema).and(
    type('unknown').describe('WCDMA object for network measurement reports.'),
  ),
})
  .describe('WCDMA.')
  .configure({ ref: 'WcdmaObj' })

export type WcdmaObj = typeof WcdmaObjSchema.infer

export const WcdmaListSchema = type(type(WcdmaObjSchema).array())
  .and(type('1 <= unknown[] <= 16'))
  .configure({ ref: 'WcdmaList' })

export type WcdmaList = typeof WcdmaListSchema.infer

export const UARFCNSchema = type('number.integer >= 0 & number.integer <= 16383').configure({
  ref: 'UARFCN',
})

export type UARFCN = typeof UARFCNSchema.infer

export const CellParamsSchema = type('number.integer >= 0 & number.integer <= 127').configure({
  ref: 'CellParams',
})

export type CellParams = typeof CellParamsSchema.infer

export const TdscdmaLocalIdSchema = type({
  Uarfcn: type(UARFCNSchema).and(
    type('unknown').describe(
      'TD-SCDMA UTRA (Universal Terrestrial Radio Access Network) absolute RF channel number (UARFCN).',
    ),
  ),
  CellParams: type(CellParamsSchema).and(type('unknown').describe('Cell parameters for TD-SCDMA.')),
})
  .describe('TD-SCDMA local identification (local Id) information.')
  .configure({ ref: 'TdscdmaLocalId' })

export type TdscdmaLocalId = typeof TdscdmaLocalIdSchema.infer

export const TdscdmaTimingAdvanceSchema = type(
  'number.integer >= 0 & number.integer <= 1530',
).configure({ ref: 'TdscdmaTimingAdvance' })

export type TdscdmaTimingAdvance = typeof TdscdmaTimingAdvanceSchema.infer

export const TdscdmaNmrObjSchema = type({
  Uarfcn: type(UARFCNSchema).and(
    type('unknown').describe(
      'TD-SCDMA UTRA (Universal Terrestrial Radio Access Network) absolute RF channel number.',
    ),
  ),
  CellParams: type(CellParamsSchema).and(
    type('unknown').describe('Cell parameters for TD-SCDMA network measurement reports object.'),
  ),
  'UtranCid?': type(UtranCidSchema).and(
    type('unknown').describe(
      'UTRAN (UMTS Terrestrial Radio Access Network) cell global identifier.',
    ),
  ),
  'Rscp?': type(RSCPSchema).and(
    type('unknown').describe(
      'Code power of the received signal, measured in decibel-milliwatts (dBm).',
    ),
  ),
  'PathLoss?': type(PathLossSchema).and(
    type('unknown').describe(
      'Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as it propagates through space.',
    ),
  ),
})
  .describe('TD-SCDMA object for network measurement reports.')
  .configure({ ref: 'TdscdmaNmrObj' })

export type TdscdmaNmrObj = typeof TdscdmaNmrObjSchema.infer

export const TdscdmaNmrListSchema = type(type(TdscdmaNmrObjSchema).array())
  .and(type('1 <= unknown[] <= 32'))
  .configure({ ref: 'TdscdmaNmrList' })

export type TdscdmaNmrList = typeof TdscdmaNmrListSchema.infer

export const TdscdmaObjSchema = type({
  Mcc: type(MCCSchema).and(type('unknown').describe('Mobile Country Code.')),
  Mnc: type(MNCSchema).and(type('unknown').describe('Mobile Network Code.')),
  'Lac?': type(LACSchema).and(type('unknown').describe('Location Area Code.')),
  UtranCid: type(UtranCidSchema).and(
    type('unknown').describe(
      'UTRAN (UMTS Terrestrial Radio Access Network) Cell Global Identifier.',
    ),
  ),
  'TdscdmaLocalId?': type(TdscdmaLocalIdSchema).and(
    type('unknown').describe('TD-SCDMA local identification (local ID) information.'),
  ),
  'TdscdmaTimingAdvance?': type(TdscdmaTimingAdvanceSchema).and(
    type('unknown').describe('TD-SCDMA Timing advance.'),
  ),
  'Rscp?': type(RSCPSchema).and(
    type('unknown').describe(
      'Signal power of the received signal (Received Signal Code Power), measured in decibel-milliwatts (dBm).',
    ),
  ),
  'PathLoss?': type(PathLossSchema).and(
    type('unknown').describe(
      'Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as it propagates through space.',
    ),
  ),
  'TdscdmaNmr?': type(TdscdmaNmrListSchema).and(
    type('unknown').describe('TD-SCDMA object for network measurement reports.'),
  ),
})
  .describe('TD-SCDMA object.')
  .configure({ ref: 'TdscdmaObj' })

export type TdscdmaObj = typeof TdscdmaObjSchema.infer

export const TdscdmaListSchema = type(type(TdscdmaObjSchema).array())
  .and(type('1 <= unknown[] <= 16'))
  .configure({ ref: 'TdscdmaList' })

export type TdscdmaList = typeof TdscdmaListSchema.infer

export const EutranCidSchema = type('number.integer >= 0 & number.integer <= 268435455').configure({
  ref: 'EutranCid',
})

export type EutranCid = typeof EutranCidSchema.infer

export const TACSchema = type('number.integer >= 0 & number.integer <= 65535').configure({
  ref: 'TAC',
})

export type TAC = typeof TACSchema.infer

export const PCISchema = type('number.integer >= 0 & number.integer <= 503').configure({
  ref: 'PCI',
})

export type PCI = typeof PCISchema.infer

export const EARFCNSchema = type('number.integer >= 0 & number.integer <= 262143').configure({
  ref: 'EARFCN',
})

export type EARFCN = typeof EARFCNSchema.infer

export const LteLocalIdSchema = type({
  Pci: type(PCISchema).and(type('unknown').describe('Physical cell ID.')),
  Earfcn: type(EARFCNSchema).and(
    type('unknown').describe(
      'Evolved universal terrestrial radio access (E-UTRA) absolute radio frequency channel number (FCN).',
    ),
  ),
})
  .describe('LTE local identification (local ID) information.')
  .configure({ ref: 'LteLocalId' })

export type LteLocalId = typeof LteLocalIdSchema.infer

export const LteTimingAdvanceSchema = type(
  'number.integer >= 0 & number.integer <= 1282',
).configure({ ref: 'LteTimingAdvance' })

export type LteTimingAdvance = typeof LteTimingAdvanceSchema.infer

export const RSRPSchema = type('number.integer >= -140 & number.integer <= -44').configure({
  ref: 'RSRP',
})

export type RSRP = typeof RSRPSchema.infer

export const RSRQSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .atLeast(-19.5)
  .atMost(-3)
  .configure({ ref: 'RSRQ' })

export type RSRQ = typeof RSRQSchema.infer

export const NRCapableSchema = type('boolean').configure({ ref: 'NRCapable' })

export type NRCapable = typeof NRCapableSchema.infer

export const LteNmrObjSchema = type({
  Pci: type(PCISchema).and(type('unknown').describe('Physical cell ID.')),
  Earfcn: type(EARFCNSchema).and(
    type('unknown').describe(
      'E-UTRA (Evolved universal terrestrial Radio Access) absolute radio frequency channel Number (EARFCN).',
    ),
  ),
  EutranCid: type(EutranCidSchema).and(
    type('unknown').describe(
      'E-UTRAN (Evolved Universal Terrestrial Radio Access Network) cell global identifier (EUTRANCID).',
    ),
  ),
  'Rsrp?': type(RSRPSchema).and(
    type('unknown').describe(
      'Signal power of the reference signal received, measured in dBm (decibel-milliwatts).',
    ),
  ),
  'Rsrq?': type(RSRQSchema).and(
    type('unknown').describe(
      'Signal quality of the reference Signal received, measured in decibels (dB).',
    ),
  ),
})
  .describe('LTE object for network measurement reports.')
  .configure({ ref: 'LteNmrObj' })

export type LteNmrObj = typeof LteNmrObjSchema.infer

export const LteNmrListSchema = type(type(LteNmrObjSchema).array())
  .and(type('1 <= unknown[] <= 32'))
  .configure({ ref: 'LteNmrList' })

export type LteNmrList = typeof LteNmrListSchema.infer

export const LteObjSchema = type({
  Mcc: type(MCCSchema).and(type('unknown').describe('Mobile Country Code.')),
  Mnc: type(MNCSchema).and(type('unknown').describe('Mobile Network Code.')),
  EutranCid: type(EutranCidSchema).and(
    type('unknown').describe(
      'E-UTRAN (Evolved Universal Terrestrial Radio Access Network) Cell Global Identifier.',
    ),
  ),
  'Tac?': type(TACSchema).and(type('unknown').describe('LTE tracking area code.')),
  'LteLocalId?': type(LteLocalIdSchema).and(
    type('unknown').describe('LTE local identification (local ID) information.'),
  ),
  'LteTimingAdvance?': type(LteTimingAdvanceSchema).and(
    type('unknown').describe('LTE timing advance.'),
  ),
  'Rsrp?': type(RSRPSchema).and(
    type('unknown').describe(
      'Signal power of the reference signal received, measured in dBm (decibel-milliwatts).',
    ),
  ),
  'Rsrq?': type(RSRQSchema).and(
    type('unknown').describe(
      'Signal quality of the reference Signal received, measured in decibels (dB).',
    ),
  ),
  'NrCapable?': type(NRCapableSchema).and(
    type('unknown').describe(
      'Parameter that determines whether the LTE object is capable of supporting NR (new radio).',
    ),
  ),
  'LteNmr?': type(LteNmrListSchema).and(
    type('unknown').describe('LTE object for network measurement reports.'),
  ),
})
  .describe('LTE object.')
  .configure({ ref: 'LteObj' })

export type LteObj = typeof LteObjSchema.infer

export const LteListSchema = type(type(LteObjSchema).array())
  .and(type('1 <= unknown[] <= 16'))
  .configure({ ref: 'LteList' })

export type LteList = typeof LteListSchema.infer

export const SystemIdSchema = type('number.integer >= 1 & number.integer <= 32767').configure({
  ref: 'SystemId',
})

export type SystemId = typeof SystemIdSchema.infer

export const NetworkIdSchema = type('number.integer >= 0 & number.integer <= 65535').configure({
  ref: 'NetworkId',
})

export type NetworkId = typeof NetworkIdSchema.infer

export const BaseStationIdSchema = type('number.integer >= 0 & number.integer <= 65535').configure({
  ref: 'BaseStationId',
})

export type BaseStationId = typeof BaseStationIdSchema.infer

export const RegistrationZoneSchema = type(
  'number.integer >= 0 & number.integer <= 4095',
).configure({ ref: 'RegistrationZone' })

export type RegistrationZone = typeof RegistrationZoneSchema.infer

export const PnOffsetSchema = type('number.integer >= 0 & number.integer <= 511').configure({
  ref: 'PnOffset',
})

export type PnOffset = typeof PnOffsetSchema.infer

export const CdmaChannelSchema = type('number.integer >= 0 & number.integer <= 4095').configure({
  ref: 'CdmaChannel',
})

export type CdmaChannel = typeof CdmaChannelSchema.infer

export const CdmaLocalIdSchema = type({
  PnOffset: type(PnOffsetSchema).and(
    type('unknown').describe(
      'Pseudo-noise offset, which is a characteristic of the signal from a cell on a radio tower.',
    ),
  ),
  CdmaChannel: type(CdmaChannelSchema).and(type('unknown').describe('CDMA channel information.')),
})
  .describe(
    'CDMA local ID information, which corresponds to the local identification parameters of a CDMA cell.',
  )
  .configure({ ref: 'CdmaLocalId' })

export type CdmaLocalId = typeof CdmaLocalIdSchema.infer

export const PilotPowerSchema = type('number.integer >= -142 & number.integer <= -49').configure({
  ref: 'PilotPower',
})

export type PilotPower = typeof PilotPowerSchema.infer

export const BaseLatSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .atLeast(-90)
  .atMost(90)
  .configure({ ref: 'BaseLat' })

export type BaseLat = typeof BaseLatSchema.infer

export const BaseLngSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .atLeast(-180)
  .atMost(180)
  .configure({ ref: 'BaseLng' })

export type BaseLng = typeof BaseLngSchema.infer

export const CdmaNmrObjSchema = type({
  PnOffset: type(PnOffsetSchema).and(
    type('unknown').describe(
      'Pseudo-noise offset, which is a characteristic of the signal from a cell on a radio tower.',
    ),
  ),
  CdmaChannel: type(CdmaChannelSchema).and(type('unknown').describe('CDMA channel information.')),
  'PilotPower?': type(PilotPowerSchema).and(
    type('unknown').describe(
      'Transmit power level of the pilot signal, measured in dBm (decibel-milliwatts).',
    ),
  ),
  'BaseStationId?': type(BaseStationIdSchema).and(
    type('unknown').describe('CDMA base station ID (BSID).'),
  ),
})
  .describe('CDMA object for network measurement reports.')
  .configure({ ref: 'CdmaNmrObj' })

export type CdmaNmrObj = typeof CdmaNmrObjSchema.infer

export const CdmaNmrListSchema = type(type(CdmaNmrObjSchema).array())
  .and(type('1 <= unknown[] <= 32'))
  .configure({ ref: 'CdmaNmrList' })

export type CdmaNmrList = typeof CdmaNmrListSchema.infer

export const CdmaObjSchema = type({
  SystemId: type(SystemIdSchema).and(type('unknown').describe('CDMA system ID (SID).')),
  NetworkId: type(NetworkIdSchema).and(type('unknown').describe('CDMA network ID (NID).')),
  BaseStationId: type(BaseStationIdSchema).and(
    type('unknown').describe('CDMA base station ID (BSID).'),
  ),
  'RegistrationZone?': type(RegistrationZoneSchema).and(
    type('unknown').describe('CDMA registration zone (RZ).'),
  ),
  'CdmaLocalId?': type(CdmaLocalIdSchema).and(
    type('unknown').describe('CDMA local identification (local ID) parameters.'),
  ),
  'PilotPower?': type(PilotPowerSchema).and(
    type('unknown').describe(
      'Transmit power level of the pilot signal, measured in dBm (decibel-milliwatts).',
    ),
  ),
  'BaseLat?': type(BaseLatSchema).and(
    type('unknown').describe('CDMA base station latitude in degrees.'),
  ),
  'BaseLng?': type(BaseLngSchema).and(
    type('unknown').describe('CDMA base station longitude in degrees.'),
  ),
  'CdmaNmr?': type(CdmaNmrListSchema).and(
    type('unknown').describe('CDMA network measurement reports.'),
  ),
})
  .describe('CDMA (Code-division multiple access) object.')
  .configure({ ref: 'CdmaObj' })

export type CdmaObj = typeof CdmaObjSchema.infer

export const CdmaListSchema = type(type(CdmaObjSchema).array())
  .and(type('1 <= unknown[] <= 16'))
  .configure({ ref: 'CdmaList' })

export type CdmaList = typeof CdmaListSchema.infer

export const IPAddressSchema = type('string').configure({ ref: 'IPAddress' })

export type IPAddress = typeof IPAddressSchema.infer

export const GnssNavSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'GnssNav' })

export type GnssNav = typeof GnssNavSchema.infer

export const GPSTSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .configure({ ref: 'GPST' })

export type GPST = typeof GPSTSchema.infer

export const CaptureTimeAccuracySchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .configure({ ref: 'CaptureTimeAccuracy' })

export type CaptureTimeAccuracy = typeof CaptureTimeAccuracySchema.infer

export const CoordinateSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .configure({ ref: 'Coordinate' })

export type Coordinate = typeof CoordinateSchema.infer

export const AssistPositionSchema = type(type(CoordinateSchema).array())
  .and(type('unknown[] == 2'))
  .configure({ ref: 'AssistPosition' })

export type AssistPosition = typeof AssistPositionSchema.infer

export const Use2DSolverSchema = type('boolean').configure({ ref: 'Use2DSolver' })

export type Use2DSolver = typeof Use2DSolverSchema.infer

export const SidewalkEventNotificationConfigurationsSchema = type({
  'AmazonIdEventTopic?': type(EventNotificationTopicStatusSchema).and(
    type('unknown').describe('Denotes whether the Amazon ID event topic is enabled or disabled.'),
  ),
})
  .describe(
    ' <code>SidewalkEventNotificationConfigurations</code> object, which is the event configuration object for Sidewalk-related event topics.',
  )
  .configure({ ref: 'SidewalkEventNotificationConfigurations' })

export type SidewalkEventNotificationConfigurations =
  typeof SidewalkEventNotificationConfigurationsSchema.infer

export const DeviceRegistrationStateEventConfigurationSchema = type({
  'Sidewalk?': type(SidewalkEventNotificationConfigurationsSchema).and(
    type('unknown').describe(
      'Device registration state event configuration object for enabling or disabling Sidewalk related event topics.',
    ),
  ),
  'WirelessDeviceIdEventTopic?': type(EventNotificationTopicStatusSchema).and(
    type('unknown').describe(
      'Denotes whether the wireless device ID device registration state event topic is enabled or disabled.',
    ),
  ),
})
  .describe(
    'Device registration state event configuration object for enabling and disabling relevant topics.',
  )
  .configure({ ref: 'DeviceRegistrationStateEventConfiguration' })

export type DeviceRegistrationStateEventConfiguration =
  typeof DeviceRegistrationStateEventConfigurationSchema.infer

export const ProximityEventConfigurationSchema = type({
  'Sidewalk?': type(SidewalkEventNotificationConfigurationsSchema).and(
    type('unknown').describe(
      'Proximity event configuration object for enabling or disabling Sidewalk related event topics.',
    ),
  ),
  'WirelessDeviceIdEventTopic?': type(EventNotificationTopicStatusSchema).and(
    type('unknown').describe(
      'Denotes whether the wireless device ID proximity event topic is enabled or disabled.',
    ),
  ),
})
  .describe('Proximity event configuration object for enabling and disabling relevant topics.')
  .configure({ ref: 'ProximityEventConfiguration' })

export type ProximityEventConfiguration = typeof ProximityEventConfigurationSchema.infer

export const LoRaWANJoinEventNotificationConfigurationsSchema = type({
  'DevEuiEventTopic?': type(EventNotificationTopicStatusSchema).and(
    type('unknown').describe(
      'Denotes whether the Dev EUI join event topic is enabled or disabled.',
    ),
  ),
})
  .describe('Object for LoRaWAN join resource type event configuration.')
  .configure({ ref: 'LoRaWANJoinEventNotificationConfigurations' })

export type LoRaWANJoinEventNotificationConfigurations =
  typeof LoRaWANJoinEventNotificationConfigurationsSchema.infer

export const JoinEventConfigurationSchema = type({
  'LoRaWAN?': type(LoRaWANJoinEventNotificationConfigurationsSchema).and(
    type('unknown').describe(
      'Join event configuration object for enabling or disabling LoRaWAN related event topics.',
    ),
  ),
  'WirelessDeviceIdEventTopic?': type(EventNotificationTopicStatusSchema).and(
    type('unknown').describe(
      'Denotes whether the wireless device ID join event topic is enabled or disabled.',
    ),
  ),
})
  .describe('Join event configuration object for enabling or disabling topic.')
  .configure({ ref: 'JoinEventConfiguration' })

export type JoinEventConfiguration = typeof JoinEventConfigurationSchema.infer

export const LoRaWANConnectionStatusEventNotificationConfigurationsSchema = type({
  'GatewayEuiEventTopic?': type(EventNotificationTopicStatusSchema).and(
    type('unknown').describe(
      'Denotes whether the gateway EUI connection status event topic is enabled or disabled.',
    ),
  ),
})
  .describe('Object for LoRaWAN connection status resource type event configuration.')
  .configure({ ref: 'LoRaWANConnectionStatusEventNotificationConfigurations' })

export type LoRaWANConnectionStatusEventNotificationConfigurations =
  typeof LoRaWANConnectionStatusEventNotificationConfigurationsSchema.infer

export const ConnectionStatusEventConfigurationSchema = type({
  'LoRaWAN?': type(LoRaWANConnectionStatusEventNotificationConfigurationsSchema).and(
    type('unknown').describe(
      'Connection status event configuration object for enabling or disabling LoRaWAN related event topics.',
    ),
  ),
  'WirelessGatewayIdEventTopic?': type(EventNotificationTopicStatusSchema).and(
    type('unknown').describe(
      'Denotes whether the wireless gateway ID connection status event topic is enabled or disabled.',
    ),
  ),
})
  .describe('Connection status event configuration object for enabling or disabling topic.')
  .configure({ ref: 'ConnectionStatusEventConfiguration' })

export type ConnectionStatusEventConfiguration =
  typeof ConnectionStatusEventConfigurationSchema.infer

export const MessageDeliveryStatusEventConfigurationSchema = type({
  'Sidewalk?': SidewalkEventNotificationConfigurationsSchema,
  'WirelessDeviceIdEventTopic?': type(EventNotificationTopicStatusSchema).and(
    type('unknown').describe(
      'Denotes whether the wireless device ID message delivery status event topic is enabled or disabled.',
    ),
  ),
})
  .describe(
    'Message delivery status event configuration object for enabling and disabling relevant topics.',
  )
  .configure({ ref: 'MessageDeliveryStatusEventConfiguration' })

export type MessageDeliveryStatusEventConfiguration =
  typeof MessageDeliveryStatusEventConfigurationSchema.infer

export const GetResourceEventConfigurationResponseSchema = type({
  'DeviceRegistrationState?': type(DeviceRegistrationStateEventConfigurationSchema).and(
    type('unknown').describe('Event configuration for the device registration state event.'),
  ),
  'Proximity?': type(ProximityEventConfigurationSchema).and(
    type('unknown').describe('Event configuration for the proximity event.'),
  ),
  'Join?': type(JoinEventConfigurationSchema).and(
    type('unknown').describe('Event configuration for the join event.'),
  ),
  'ConnectionStatus?': type(ConnectionStatusEventConfigurationSchema).and(
    type('unknown').describe('Event configuration for the connection status event.'),
  ),
  'MessageDeliveryStatus?': type(MessageDeliveryStatusEventConfigurationSchema).and(
    type('unknown').describe('Event configuration for the message delivery status event.'),
  ),
}).configure({ ref: 'GetResourceEventConfigurationResponse' })

export type GetResourceEventConfigurationResponse =
  typeof GetResourceEventConfigurationResponseSchema.infer

export const GetResourceLogLevelResponseSchema = type({ 'LogLevel?': LogLevelSchema }).configure({
  ref: 'GetResourceLogLevelResponse',
})

export type GetResourceLogLevelResponse = typeof GetResourceLogLevelResponseSchema.infer

export const GetResourcePositionResponseSchema = type({
  'GeoJsonPayload?': type(GeoJsonPayloadSchema).and(
    type('unknown').describe(
      'The position information of the resource, displayed as a JSON payload. The payload uses the GeoJSON format, which a format that\'s used to encode geographic data structures. For more information, see <a href="https://geojson.org/">GeoJSON</a>.',
    ),
  ),
}).configure({ ref: 'GetResourcePositionResponse' })

export type GetResourcePositionResponse = typeof GetResourcePositionResponseSchema.infer

export const WirelessGatewayServiceTypeSchema = type("'CUPS' | 'LNS'").configure({
  ref: 'WirelessGatewayServiceType',
})

export type WirelessGatewayServiceType = typeof WirelessGatewayServiceTypeSchema.infer

export const EndPointSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'EndPoint' })

export type EndPoint = typeof EndPointSchema.infer

export const CertificatePEMSchema = type('string')
  .and(/[^-A-Za-z0-9\+\/=]\|=[^=]\|=\{3,\}$\{1,4096\}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .configure({ ref: 'CertificatePEM' })

export type CertificatePEM = typeof CertificatePEMSchema.infer

export const GetServiceEndpointResponseSchema = type({
  'ServiceType?': type(WirelessGatewayServiceTypeSchema).and(
    type('unknown').describe("The endpoint's service type."),
  ),
  'ServiceEndpoint?': type(EndPointSchema).and(
    type('unknown').describe('The service endpoint value.'),
  ),
  'ServerTrust?': type(CertificatePEMSchema).and(
    type('unknown').describe('The Root CA of the server trust certificate.'),
  ),
}).configure({ ref: 'GetServiceEndpointResponse' })

export type GetServiceEndpointResponse = typeof GetServiceEndpointResponseSchema.infer

export const ServiceProfileNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'ServiceProfileName' })

export type ServiceProfileName = typeof ServiceProfileNameSchema.infer

export const UlRateSchema = type('number.integer >= 0 & number.integer <= 2147483647').configure({
  ref: 'UlRate',
})

export type UlRate = typeof UlRateSchema.infer

export const UlBucketSizeSchema = type(
  'number.integer >= 0 & number.integer <= 2147483647',
).configure({ ref: 'UlBucketSize' })

export type UlBucketSize = typeof UlBucketSizeSchema.infer

export const UlRatePolicySchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'UlRatePolicy' })

export type UlRatePolicy = typeof UlRatePolicySchema.infer

export const DlRateSchema = type('number.integer >= 0 & number.integer <= 2147483647').configure({
  ref: 'DlRate',
})

export type DlRate = typeof DlRateSchema.infer

export const DlBucketSizeSchema = type(
  'number.integer >= 0 & number.integer <= 2147483647',
).configure({ ref: 'DlBucketSize' })

export type DlBucketSize = typeof DlBucketSizeSchema.infer

export const DlRatePolicySchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'DlRatePolicy' })

export type DlRatePolicy = typeof DlRatePolicySchema.infer

export const DevStatusReqFreqSchema = type(
  'number.integer >= 0 & number.integer <= 2147483647',
).configure({ ref: 'DevStatusReqFreq' })

export type DevStatusReqFreq = typeof DevStatusReqFreqSchema.infer

export const ReportDevStatusBatterySchema = type('boolean').configure({
  ref: 'ReportDevStatusBattery',
})

export type ReportDevStatusBattery = typeof ReportDevStatusBatterySchema.infer

export const ReportDevStatusMarginSchema = type('boolean').configure({
  ref: 'ReportDevStatusMargin',
})

export type ReportDevStatusMargin = typeof ReportDevStatusMarginSchema.infer

export const DrMinSchema = type('number.integer >= 0 & number.integer <= 15').configure({
  ref: 'DrMin',
})

export type DrMin = typeof DrMinSchema.infer

export const DrMaxSchema = type('number.integer >= 0 & number.integer <= 15').configure({
  ref: 'DrMax',
})

export type DrMax = typeof DrMaxSchema.infer

export const ChannelMaskSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'ChannelMask' })

export type ChannelMask = typeof ChannelMaskSchema.infer

export const HrAllowedSchema = type('boolean').configure({ ref: 'HrAllowed' })

export type HrAllowed = typeof HrAllowedSchema.infer

export const NwkGeoLocSchema = type('boolean').configure({ ref: 'NwkGeoLoc' })

export type NwkGeoLoc = typeof NwkGeoLocSchema.infer

export const TargetPerSchema = type('number.integer >= 0 & number.integer <= 100').configure({
  ref: 'TargetPer',
})

export type TargetPer = typeof TargetPerSchema.infer

export const MinGwDiversitySchema = type('number.integer >= 1 & number.integer <= 100').configure({
  ref: 'MinGwDiversity',
})

export type MinGwDiversity = typeof MinGwDiversitySchema.infer

export const LoRaWANGetServiceProfileInfoSchema = type({
  'UlRate?': type(UlRateSchema).and(type('unknown').describe('The ULRate value.')),
  'UlBucketSize?': type(UlBucketSizeSchema).and(
    type('unknown').describe('The ULBucketSize value.'),
  ),
  'UlRatePolicy?': type(UlRatePolicySchema).and(
    type('unknown').describe('The ULRatePolicy value.'),
  ),
  'DlRate?': type(DlRateSchema).and(type('unknown').describe('The DLRate value.')),
  'DlBucketSize?': type(DlBucketSizeSchema).and(
    type('unknown').describe('The DLBucketSize value.'),
  ),
  'DlRatePolicy?': type(DlRatePolicySchema).and(
    type('unknown').describe('The DLRatePolicy value.'),
  ),
  'AddGwMetadata?': type(AddGwMetadataSchema).and(
    type('unknown').describe('The AddGWMetaData value.'),
  ),
  'DevStatusReqFreq?': type(DevStatusReqFreqSchema).and(
    type('unknown').describe('The DevStatusReqFreq value.'),
  ),
  'ReportDevStatusBattery?': type(ReportDevStatusBatterySchema).and(
    type('unknown').describe('The ReportDevStatusBattery value.'),
  ),
  'ReportDevStatusMargin?': type(ReportDevStatusMarginSchema).and(
    type('unknown').describe('The ReportDevStatusMargin value.'),
  ),
  'DrMin?': type(DrMinSchema).and(type('unknown').describe('The DRMin value.')),
  'DrMax?': type(DrMaxSchema).and(type('unknown').describe('The DRMax value.')),
  'ChannelMask?': type(ChannelMaskSchema).and(type('unknown').describe('The ChannelMask value.')),
  'PrAllowed?': type(PrAllowedSchema).and(
    type('unknown').describe(
      'The PRAllowed value that describes whether passive roaming is allowed.',
    ),
  ),
  'HrAllowed?': type(HrAllowedSchema).and(
    type('unknown').describe(
      'The HRAllowed value that describes whether handover roaming is allowed.',
    ),
  ),
  'RaAllowed?': type(RaAllowedSchema).and(
    type('unknown').describe(
      'The RAAllowed value that describes whether roaming activation is allowed.',
    ),
  ),
  'NwkGeoLoc?': type(NwkGeoLocSchema).and(type('unknown').describe('The NwkGeoLoc value.')),
  'TargetPer?': type(TargetPerSchema).and(type('unknown').describe('The TargetPER value.')),
  'MinGwDiversity?': type(MinGwDiversitySchema).and(
    type('unknown').describe('The MinGwDiversity value.'),
  ),
})
  .describe('LoRaWANGetServiceProfileInfo object.')
  .configure({ ref: 'LoRaWANGetServiceProfileInfo' })

export type LoRaWANGetServiceProfileInfo = typeof LoRaWANGetServiceProfileInfoSchema.infer

export const GetServiceProfileResponseSchema = type({
  'Arn?': type(ServiceProfileArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the resource.'),
  ),
  'Name?': type(ServiceProfileNameSchema).and(
    type('unknown').describe('The name of the resource.'),
  ),
  'Id?': type(ServiceProfileIdSchema).and(
    type('unknown').describe('The ID of the service profile.'),
  ),
  'LoRaWAN?': type(LoRaWANGetServiceProfileInfoSchema).and(
    type('unknown').describe('Information about the service profile.'),
  ),
}).configure({ ref: 'GetServiceProfileResponse' })

export type GetServiceProfileResponse = typeof GetServiceProfileResponseSchema.infer

export const WirelessDeviceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'WirelessDeviceName' })

export type WirelessDeviceName = typeof WirelessDeviceNameSchema.infer

export const ThingNameSchema = type('string').configure({ ref: 'ThingName' })

export type ThingName = typeof ThingNameSchema.infer

export const ThingArnSchema = type('string').configure({ ref: 'ThingArn' })

export type ThingArn = typeof ThingArnSchema.infer

export const LoRaWANDeviceSchema = type({
  'DevEui?': type(DevEuiSchema).and(type('unknown').describe('The DevEUI value.')),
  'DeviceProfileId?': type(DeviceProfileIdSchema).and(
    type('unknown').describe('The ID of the device profile for the new wireless device.'),
  ),
  'ServiceProfileId?': type(ServiceProfileIdSchema).and(
    type('unknown').describe('The ID of the service profile.'),
  ),
  'OtaaV1_1?': type(OtaaV11Schema).and(
    type('unknown').describe('OTAA device object for v1.1 for create APIs'),
  ),
  'OtaaV1_0_x?': type(OtaaV10XSchema).and(
    type('unknown').describe('OTAA device object for create APIs for v1.0.x'),
  ),
  'AbpV1_1?': type(AbpV11Schema).and(
    type('unknown').describe('ABP device object for create APIs for v1.1'),
  ),
  'AbpV1_0_x?': type(AbpV10XSchema).and(type('unknown').describe('LoRaWAN object for create APIs')),
  'FPorts?': FPortsSchema,
})
  .describe('LoRaWAN object for create functions.')
  .configure({ ref: 'LoRaWANDevice' })

export type LoRaWANDevice = typeof LoRaWANDeviceSchema.infer

export const SidewalkIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe('The sidewalk device identification.')
  .configure({ ref: 'SidewalkId' })

export type SidewalkId = typeof SidewalkIdSchema.infer

export const SidewalkManufacturingSnSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'SidewalkManufacturingSn' })

export type SidewalkManufacturingSn = typeof SidewalkManufacturingSnSchema.infer

export const SigningAlgSchema = type("'Ed25519' | 'P256r1'")
  .describe('The certificate chain algorithm provided by sidewalk.')
  .configure({ ref: 'SigningAlg' })

export type SigningAlg = typeof SigningAlgSchema.infer

export const CertificateValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe('Certificate value.')
  .configure({ ref: 'CertificateValue' })

export type CertificateValue = typeof CertificateValueSchema.infer

export const CertificateListSchema = type({
  SigningAlg: type(SigningAlgSchema).and(
    type('unknown').describe('The certificate chain algorithm provided by sidewalk.'),
  ),
  Value: type(CertificateValueSchema).and(
    type('unknown').describe('The value of the chosen sidewalk certificate.'),
  ),
})
  .describe('List of sidewalk certificates.')
  .configure({ ref: 'CertificateList' })

export type CertificateList = typeof CertificateListSchema.infer

export const DeviceCertificateListSchema = type(CertificateListSchema)
  .array()
  .describe('List of device certificate chain.')
  .configure({ ref: 'DeviceCertificateList' })

export type DeviceCertificateList = typeof DeviceCertificateListSchema.infer

export const PrivateKeysListSchema = type(CertificateListSchema)
  .array()
  .configure({ ref: 'PrivateKeysList' })

export type PrivateKeysList = typeof PrivateKeysListSchema.infer

export const WirelessDeviceSidewalkStatusSchema = type(
  "'PROVISIONED' | 'REGISTERED' | 'ACTIVATED' | 'UNKNOWN'",
).configure({ ref: 'WirelessDeviceSidewalkStatus' })

export type WirelessDeviceSidewalkStatus = typeof WirelessDeviceSidewalkStatusSchema.infer

export const SidewalkDeviceSchema = type({
  'AmazonId?': AmazonIdSchema,
  'SidewalkId?': type(SidewalkIdSchema).and(
    type('unknown').describe('The sidewalk device identification.'),
  ),
  'SidewalkManufacturingSn?': type(SidewalkManufacturingSnSchema).and(
    type('unknown').describe('The Sidewalk manufacturing series number.'),
  ),
  'DeviceCertificates?': type(DeviceCertificateListSchema).and(
    type('unknown').describe('The sidewalk device certificates for Ed25519 and P256r1.'),
  ),
  'PrivateKeys?': type(PrivateKeysListSchema).and(
    type('unknown').describe(
      'The Sidewalk device private keys that will be used for onboarding the device.',
    ),
  ),
  'DeviceProfileId?': type(DeviceProfileIdSchema).and(
    type('unknown').describe('The ID of the Sidewalk device profile.'),
  ),
  'CertificateId?': type(DakCertificateIdSchema).and(
    type('unknown').describe('The ID of the Sidewalk device profile.'),
  ),
  'Status?': type(WirelessDeviceSidewalkStatusSchema).and(
    type('unknown').describe('The Sidewalk device status, such as provisioned or registered.'),
  ),
})
  .describe('Sidewalk device object.')
  .configure({ ref: 'SidewalkDevice' })

export type SidewalkDevice = typeof SidewalkDeviceSchema.infer

export const PositioningConfigStatusSchema = type("'Enabled' | 'Disabled'").configure({
  ref: 'PositioningConfigStatus',
})

export type PositioningConfigStatus = typeof PositioningConfigStatusSchema.infer

export const GetWirelessDeviceResponseSchema = type({
  'Type?': type(WirelessDeviceTypeSchema).and(
    type('unknown').describe('The wireless device type.'),
  ),
  'Name?': type(WirelessDeviceNameSchema).and(
    type('unknown').describe('The name of the resource.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the resource.'),
  ),
  'DestinationName?': type(DestinationNameSchema).and(
    type('unknown').describe('The name of the destination to which the device is assigned.'),
  ),
  'Id?': type(WirelessDeviceIdSchema).and(
    type('unknown').describe('The ID of the wireless device.'),
  ),
  'Arn?': type(WirelessDeviceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the resource.'),
  ),
  'ThingName?': type(ThingNameSchema).and(
    type('unknown').describe(
      "The name of the thing associated with the wireless device. The value is empty if a thing isn't associated with the device.",
    ),
  ),
  'ThingArn?': type(ThingArnSchema).and(
    type('unknown').describe('The ARN of the thing associated with the wireless device.'),
  ),
  'LoRaWAN?': type(LoRaWANDeviceSchema).and(
    type('unknown').describe('Information about the wireless device.'),
  ),
  'Sidewalk?': type(SidewalkDeviceSchema).and(type('unknown').describe('Sidewalk device object.')),
  'Positioning?': type(PositioningConfigStatusSchema).and(
    type('unknown').describe(
      'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
    ),
  ),
}).configure({ ref: 'GetWirelessDeviceResponse' })

export type GetWirelessDeviceResponse = typeof GetWirelessDeviceResponseSchema.infer

export const ImportTaskIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'ImportTaskId' })

export type ImportTaskId = typeof ImportTaskIdSchema.infer

export const ImportTaskArnSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ImportTaskArn' })

export type ImportTaskArn = typeof ImportTaskArnSchema.infer

export const DeviceCreationFileSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'DeviceCreationFile' })

export type DeviceCreationFile = typeof DeviceCreationFileSchema.infer

export const DeviceCreationFileListSchema = type(DeviceCreationFileSchema)
  .array()
  .configure({ ref: 'DeviceCreationFileList' })

export type DeviceCreationFileList = typeof DeviceCreationFileListSchema.infer

export const RoleSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'Role' })

export type Role = typeof RoleSchema.infer

export const SidewalkGetStartImportInfoSchema = type({
  'DeviceCreationFileList?': type(DeviceCreationFileListSchema).and(
    type('unknown').describe('List of Sidewalk devices that are added to the import task.'),
  ),
  'Role?': type(RoleSchema).and(
    type('unknown').describe(
      'The IAM role that allows AWS IoT Wireless to access the CSV file in the S3 bucket.',
    ),
  ),
})
  .describe('Sidewalk-related information for devices in an import task that are being onboarded.')
  .configure({ ref: 'SidewalkGetStartImportInfo' })

export type SidewalkGetStartImportInfo = typeof SidewalkGetStartImportInfoSchema.infer

export const CreationTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'CreationTime' })

export type CreationTime = typeof CreationTimeSchema.infer

export const ImportTaskStatusSchema = type(
  "'INITIALIZING' | 'INITIALIZED' | 'PENDING' | 'COMPLETE' | 'FAILED' | 'DELETING'",
).configure({ ref: 'ImportTaskStatus' })

export type ImportTaskStatus = typeof ImportTaskStatusSchema.infer

export const StatusReasonSchema = type('string').configure({ ref: 'StatusReason' })

export type StatusReason = typeof StatusReasonSchema.infer

export const ImportedWirelessDeviceCountSchema = type('number.integer').configure({
  ref: 'ImportedWirelessDeviceCount',
})

export type ImportedWirelessDeviceCount = typeof ImportedWirelessDeviceCountSchema.infer

export const GetWirelessDeviceImportTaskResponseSchema = type({
  'Id?': type(ImportTaskIdSchema).and(
    type('unknown').describe(
      'The identifier of the import task for which information is retrieved.',
    ),
  ),
  'Arn?': type(ImportTaskArnSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the import task.'),
  ),
  'DestinationName?': type(DestinationNameSchema).and(
    type('unknown').describe(
      "The name of the destination that's assigned to the wireless devices in the import task.",
    ),
  ),
  'Sidewalk?': type(SidewalkGetStartImportInfoSchema).and(
    type('unknown').describe('The Sidewalk-related information about an import task.'),
  ),
  'CreationTime?': type(CreationTimeSchema).and(
    type('unknown').describe('The time at which the import task was created.'),
  ),
  'Status?': type(ImportTaskStatusSchema).and(type('unknown').describe('The import task status.')),
  'StatusReason?': type(StatusReasonSchema).and(
    type('unknown').describe(
      'The reason for the provided status information, such as a validation error that causes the import task to fail.',
    ),
  ),
  'InitializedImportedDeviceCount?': type(ImportedWirelessDeviceCountSchema).and(
    type('unknown').describe(
      'The number of devices in the import task that are waiting for the control log to start processing.',
    ),
  ),
  'PendingImportedDeviceCount?': type(ImportedWirelessDeviceCountSchema).and(
    type('unknown').describe(
      'The number of devices in the import task that are waiting in the import task queue to be onboarded.',
    ),
  ),
  'OnboardedImportedDeviceCount?': type(ImportedWirelessDeviceCountSchema).and(
    type('unknown').describe(
      'The number of devices in the import task that have been onboarded to the import task.',
    ),
  ),
  'FailedImportedDeviceCount?': type(ImportedWirelessDeviceCountSchema).and(
    type('unknown').describe(
      'The number of devices in the import task that failed to onboard to the import task.',
    ),
  ),
}).configure({ ref: 'GetWirelessDeviceImportTaskResponse' })

export type GetWirelessDeviceImportTaskResponse =
  typeof GetWirelessDeviceImportTaskResponseSchema.infer

export const IntegerSchema = type('number.integer').configure({ ref: 'Integer' })

export type Integer = typeof IntegerSchema.infer

export const DoubleSchema = type('number').configure({ ref: 'Double' })

export type Double = typeof DoubleSchema.infer

export const LoRaWANGatewayMetadataSchema = type({
  'GatewayEui?': type(GatewayEuiSchema).and(type('unknown').describe("The gateway's EUI value.")),
  'Snr?': type(DoubleSchema).and(type('unknown').describe('The SNR value.')),
  'Rssi?': type(DoubleSchema).and(type('unknown').describe('The RSSI value.')),
})
  .describe('LoRaWAN gateway metatdata.')
  .configure({ ref: 'LoRaWANGatewayMetadata' })

export type LoRaWANGatewayMetadata = typeof LoRaWANGatewayMetadataSchema.infer

export const LoRaWANGatewayMetadataListSchema = type(LoRaWANGatewayMetadataSchema)
  .array()
  .configure({ ref: 'LoRaWANGatewayMetadataList' })

export type LoRaWANGatewayMetadataList = typeof LoRaWANGatewayMetadataListSchema.infer

export const LoRaWANDeviceMetadataSchema = type({
  'DevEui?': type(DevEuiSchema).and(type('unknown').describe('The DevEUI value.')),
  'FPort?': type(IntegerSchema).and(type('unknown').describe('The FPort value.')),
  'DataRate?': type(IntegerSchema).and(type('unknown').describe('The DataRate value.')),
  'Frequency?': type(IntegerSchema).and(
    type('unknown').describe("The device's channel frequency in Hz."),
  ),
  'Timestamp?': type(ISODateTimeStringSchema).and(
    type('unknown').describe('The date and time of the metadata.'),
  ),
  'Gateways?': type(LoRaWANGatewayMetadataListSchema).and(
    type('unknown').describe('Information about the gateways accessed by the device.'),
  ),
})
  .describe('LoRaWAN device metatdata.')
  .configure({ ref: 'LoRaWANDeviceMetadata' })

export type LoRaWANDeviceMetadata = typeof LoRaWANDeviceMetadataSchema.infer

export const BatteryLevelSchema = type("'normal' | 'low' | 'critical'")
  .describe('Sidewalk device battery level.')
  .configure({ ref: 'BatteryLevel' })

export type BatteryLevel = typeof BatteryLevelSchema.infer

export const EventSchema = type("'discovered' | 'lost' | 'ack' | 'nack' | 'passthrough'")
  .describe('Sidewalk device status notification.')
  .configure({ ref: 'Event' })

export type Event = typeof EventSchema.infer

export const DeviceStateSchema = type(
  "'Provisioned' | 'RegisteredNotSeen' | 'RegisteredReachable' | 'RegisteredUnreachable'",
)
  .describe('Device state defines the device status of sidewalk device.')
  .configure({ ref: 'DeviceState' })

export type DeviceState = typeof DeviceStateSchema.infer

export const SidewalkDeviceMetadataSchema = type({
  'Rssi?': type(IntegerSchema).and(type('unknown').describe('The RSSI value.')),
  'BatteryLevel?': type(BatteryLevelSchema).and(
    type('unknown').describe('Sidewalk device battery level.'),
  ),
  'Event?': type(EventSchema).and(type('unknown').describe('Sidewalk device status notification.')),
  'DeviceState?': type(DeviceStateSchema).and(
    type('unknown').describe('Device state defines the device status of sidewalk device.'),
  ),
})
  .describe('MetaData for Sidewalk device.')
  .configure({ ref: 'SidewalkDeviceMetadata' })

export type SidewalkDeviceMetadata = typeof SidewalkDeviceMetadataSchema.infer

export const GetWirelessDeviceStatisticsResponseSchema = type({
  'WirelessDeviceId?': type(WirelessDeviceIdSchema).and(
    type('unknown').describe('The ID of the wireless device.'),
  ),
  'LastUplinkReceivedAt?': type(ISODateTimeStringSchema).and(
    type('unknown').describe('The date and time when the most recent uplink was received.'),
  ),
  'LoRaWAN?': type(LoRaWANDeviceMetadataSchema).and(
    type('unknown').describe("Information about the wireless device's operations."),
  ),
  'Sidewalk?': type(SidewalkDeviceMetadataSchema).and(
    type('unknown').describe('MetaData for Sidewalk device.'),
  ),
}).configure({ ref: 'GetWirelessDeviceStatisticsResponse' })

export type GetWirelessDeviceStatisticsResponse =
  typeof GetWirelessDeviceStatisticsResponseSchema.infer

export const WirelessGatewayNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'WirelessGatewayName' })

export type WirelessGatewayName = typeof WirelessGatewayNameSchema.infer

export const LoRaWANGatewaySchema = type({
  'GatewayEui?': type(GatewayEuiSchema).and(type('unknown').describe("The gateway's EUI value.")),
  'RfRegion?': type(RfRegionSchema).and(
    type('unknown').describe('The frequency band (RFRegion) value.'),
  ),
  'JoinEuiFilters?': JoinEuiFiltersSchema,
  'NetIdFilters?': NetIdFiltersSchema,
  'SubBands?': SubBandsSchema,
  'Beaconing?': type(BeaconingSchema).and(
    type('unknown').describe(
      'Beaconing object information, which consists of the data rate and frequency parameters.',
    ),
  ),
  'MaxEirp?': type(GatewayMaxEirpSchema).and(type('unknown').describe('The MaxEIRP value.')),
})
  .describe('LoRaWANGateway object.')
  .configure({ ref: 'LoRaWANGateway' })

export type LoRaWANGateway = typeof LoRaWANGatewaySchema.infer

export const GetWirelessGatewayResponseSchema = type({
  'Name?': type(WirelessGatewayNameSchema).and(
    type('unknown').describe('The name of the resource.'),
  ),
  'Id?': type(WirelessGatewayIdSchema).and(
    type('unknown').describe('The ID of the wireless gateway.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the resource.'),
  ),
  'LoRaWAN?': type(LoRaWANGatewaySchema).and(
    type('unknown').describe('Information about the wireless gateway.'),
  ),
  'Arn?': type(WirelessGatewayArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the resource.'),
  ),
  'ThingName?': type(ThingNameSchema).and(
    type('unknown').describe(
      "The name of the thing associated with the wireless gateway. The value is empty if a thing isn't associated with the gateway.",
    ),
  ),
  'ThingArn?': type(ThingArnSchema).and(
    type('unknown').describe('The ARN of the thing associated with the wireless gateway.'),
  ),
}).configure({ ref: 'GetWirelessGatewayResponse' })

export type GetWirelessGatewayResponse = typeof GetWirelessGatewayResponseSchema.infer

export const GetWirelessGatewayCertificateResponseSchema = type({
  'IotCertificateId?': type(IotCertificateIdSchema).and(
    type('unknown').describe('The ID of the certificate associated with the wireless gateway.'),
  ),
  'LoRaWANNetworkServerCertificateId?': type(IotCertificateIdSchema).and(
    type('unknown').describe(
      'The ID of the certificate that is associated with the wireless gateway and used for the LoRaWANNetworkServer endpoint.',
    ),
  ),
}).configure({ ref: 'GetWirelessGatewayCertificateResponse' })

export type GetWirelessGatewayCertificateResponse =
  typeof GetWirelessGatewayCertificateResponseSchema.infer

export const LoRaWANGatewayCurrentVersionSchema = type({
  'CurrentVersion?': type(LoRaWANGatewayVersionSchema).and(
    type('unknown').describe('The version of the gateways that should receive the update.'),
  ),
})
  .describe('LoRaWANGatewayCurrentVersion object.')
  .configure({ ref: 'LoRaWANGatewayCurrentVersion' })

export type LoRaWANGatewayCurrentVersion = typeof LoRaWANGatewayCurrentVersionSchema.infer

export const GetWirelessGatewayFirmwareInformationResponseSchema = type({
  'LoRaWAN?': type(LoRaWANGatewayCurrentVersionSchema).and(
    type('unknown').describe("Information about the wireless gateway's firmware."),
  ),
}).configure({ ref: 'GetWirelessGatewayFirmwareInformationResponse' })

export type GetWirelessGatewayFirmwareInformationResponse =
  typeof GetWirelessGatewayFirmwareInformationResponseSchema.infer

export const ConnectionStatusSchema = type("'Connected' | 'Disconnected'").configure({
  ref: 'ConnectionStatus',
})

export type ConnectionStatus = typeof ConnectionStatusSchema.infer

export const GetWirelessGatewayStatisticsResponseSchema = type({
  'WirelessGatewayId?': type(WirelessGatewayIdSchema).and(
    type('unknown').describe('The ID of the wireless gateway.'),
  ),
  'LastUplinkReceivedAt?': type(ISODateTimeStringSchema).and(
    type('unknown').describe('The date and time when the most recent uplink was received.'),
  ),
  'ConnectionStatus?': type(ConnectionStatusSchema).and(
    type('unknown').describe('The connection status of the wireless gateway.'),
  ),
}).configure({ ref: 'GetWirelessGatewayStatisticsResponse' })

export type GetWirelessGatewayStatisticsResponse =
  typeof GetWirelessGatewayStatisticsResponseSchema.infer

export const GetWirelessGatewayTaskResponseSchema = type({
  'WirelessGatewayId?': type(WirelessGatewayIdSchema).and(
    type('unknown').describe('The ID of the wireless gateway.'),
  ),
  'WirelessGatewayTaskDefinitionId?': type(WirelessGatewayTaskDefinitionIdSchema).and(
    type('unknown').describe('The ID of the WirelessGatewayTask.'),
  ),
  'LastUplinkReceivedAt?': type(ISODateTimeStringSchema).and(
    type('unknown').describe('The date and time when the most recent uplink was received.'),
  ),
  'TaskCreatedAt?': type(ISODateTimeStringSchema).and(
    type('unknown').describe('The date and time when the task was created.'),
  ),
  'Status?': type(WirelessGatewayTaskStatusSchema).and(
    type('unknown').describe('The status of the request.'),
  ),
}).configure({ ref: 'GetWirelessGatewayTaskResponse' })

export type GetWirelessGatewayTaskResponse = typeof GetWirelessGatewayTaskResponseSchema.infer

export const AutoCreateTasksSchema = type('boolean').configure({ ref: 'AutoCreateTasks' })

export type AutoCreateTasks = typeof AutoCreateTasksSchema.infer

export const WirelessGatewayTaskNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'WirelessGatewayTaskName' })

export type WirelessGatewayTaskName = typeof WirelessGatewayTaskNameSchema.infer

export const UpdateWirelessGatewayTaskCreateSchema = type({
  'UpdateDataSource?': type(UpdateDataSourceSchema).and(
    type('unknown').describe('The link to the S3 bucket.'),
  ),
  'UpdateDataRole?': type(UpdateDataSourceSchema).and(
    type('unknown').describe('The IAM role used to read data from the S3 bucket.'),
  ),
  'LoRaWAN?': type(LoRaWANUpdateGatewayTaskCreateSchema).and(
    type('unknown').describe('The properties that relate to the LoRaWAN wireless gateway.'),
  ),
})
  .describe('UpdateWirelessGatewayTaskCreate object.')
  .configure({ ref: 'UpdateWirelessGatewayTaskCreate' })

export type UpdateWirelessGatewayTaskCreate = typeof UpdateWirelessGatewayTaskCreateSchema.infer

export const GetWirelessGatewayTaskDefinitionResponseSchema = type({
  'AutoCreateTasks?': type(AutoCreateTasksSchema).and(
    type('unknown').describe(
      'Whether to automatically create tasks using this task definition for all gateways with the specified current version. If <code>false</code>, the task must me created by calling <code>CreateWirelessGatewayTask</code>.',
    ),
  ),
  'Name?': type(WirelessGatewayTaskNameSchema).and(
    type('unknown').describe('The name of the resource.'),
  ),
  'Update?': type(UpdateWirelessGatewayTaskCreateSchema).and(
    type('unknown').describe('Information about the gateways to update.'),
  ),
  'Arn?': type(WirelessGatewayTaskDefinitionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the resource.'),
  ),
}).configure({ ref: 'GetWirelessGatewayTaskDefinitionResponse' })

export type GetWirelessGatewayTaskDefinitionResponse =
  typeof GetWirelessGatewayTaskDefinitionResponseSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const DestinationsSchema = type({
  'Arn?': type(DestinationArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the resource.'),
  ),
  'Name?': type(DestinationNameSchema).and(type('unknown').describe('The name of the resource.')),
  'ExpressionType?': type(ExpressionTypeSchema).and(
    type('unknown').describe('The type of value in <code>Expression</code>.'),
  ),
  'Expression?': type(ExpressionSchema).and(
    type('unknown').describe('The rule name or topic rule to send messages to.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the resource.'),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe('The ARN of the IAM Role that authorizes the destination.'),
  ),
})
  .describe('Describes a destination.')
  .configure({ ref: 'Destinations' })

export type Destinations = typeof DestinationsSchema.infer

export const DestinationListSchema = type(DestinationsSchema)
  .array()
  .configure({ ref: 'DestinationList' })

export type DestinationList = typeof DestinationListSchema.infer

export const ListDestinationsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
  'DestinationList?': type(DestinationListSchema).and(
    type('unknown').describe('The list of destinations.'),
  ),
}).configure({ ref: 'ListDestinationsResponse' })

export type ListDestinationsResponse = typeof ListDestinationsResponseSchema.infer

export const DeviceProfileSchema = type({
  'Arn?': type(DeviceProfileArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the resource.'),
  ),
  'Name?': type(DeviceProfileNameSchema).and(type('unknown').describe('The name of the resource.')),
  'Id?': type(DeviceProfileIdSchema).and(type('unknown').describe('The ID of the device profile.')),
})
  .describe('Describes a device profile.')
  .configure({ ref: 'DeviceProfile' })

export type DeviceProfile = typeof DeviceProfileSchema.infer

export const DeviceProfileListSchema = type(DeviceProfileSchema)
  .array()
  .configure({ ref: 'DeviceProfileList' })

export type DeviceProfileList = typeof DeviceProfileListSchema.infer

export const ListDeviceProfilesResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
  'DeviceProfileList?': type(DeviceProfileListSchema).and(
    type('unknown').describe('The list of device profiles.'),
  ),
}).configure({ ref: 'ListDeviceProfilesResponse' })

export type ListDeviceProfilesResponse = typeof ListDeviceProfilesResponseSchema.infer

export const OnboardStatusSchema = type(
  "'INITIALIZED' | 'PENDING' | 'ONBOARDED' | 'FAILED'",
).configure({ ref: 'OnboardStatus' })

export type OnboardStatus = typeof OnboardStatusSchema.infer

export const OnboardStatusReasonSchema = type('string').configure({ ref: 'OnboardStatusReason' })

export type OnboardStatusReason = typeof OnboardStatusReasonSchema.infer

export const LastUpdateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'LastUpdateTime' })

export type LastUpdateTime = typeof LastUpdateTimeSchema.infer

export const ImportedSidewalkDeviceSchema = type({
  'SidewalkManufacturingSn?': type(SidewalkManufacturingSnSchema).and(
    type('unknown').describe(
      'The Sidewalk manufacturing serial number (SMSN) of the Sidewalk device.',
    ),
  ),
  'OnboardingStatus?': type(OnboardStatusSchema).and(
    type('unknown').describe('The onboarding status of the Sidewalk device in the import task.'),
  ),
  'OnboardingStatusReason?': type(OnboardStatusReasonSchema).and(
    type('unknown').describe(
      'The reason for the onboarding status information for the Sidewalk device.',
    ),
  ),
  'LastUpdateTime?': type(LastUpdateTimeSchema).and(
    type('unknown').describe('The time at which the status information was last updated.'),
  ),
})
  .describe('Information about a Sidewalk device that has been added to an import task.')
  .configure({ ref: 'ImportedSidewalkDevice' })

export type ImportedSidewalkDevice = typeof ImportedSidewalkDeviceSchema.infer

export const ImportedWirelessDeviceSchema = type({
  'Sidewalk?': type(ImportedSidewalkDeviceSchema).and(
    type('unknown').describe(
      'The Sidewalk-related information about a device that has been added to an import task.',
    ),
  ),
})
  .describe('Information about a wireless device that has been added to an import task.')
  .configure({ ref: 'ImportedWirelessDevice' })

export type ImportedWirelessDevice = typeof ImportedWirelessDeviceSchema.infer

export const ImportedWirelessDeviceListSchema = type(ImportedWirelessDeviceSchema)
  .array()
  .configure({ ref: 'ImportedWirelessDeviceList' })

export type ImportedWirelessDeviceList = typeof ImportedWirelessDeviceListSchema.infer

export const ListDevicesForWirelessDeviceImportTaskResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <code>null</code> if there are no additional results.',
    ),
  ),
  'DestinationName?': type(DestinationNameSchema).and(
    type('unknown').describe(
      'The name of the Sidewalk destination that describes the IoT rule to route messages received from devices in an import task that are onboarded to AWS IoT Wireless.',
    ),
  ),
  'ImportedWirelessDeviceList?': type(ImportedWirelessDeviceListSchema).and(
    type('unknown').describe(
      'List of wireless devices in an import task and their onboarding status.',
    ),
  ),
}).configure({ ref: 'ListDevicesForWirelessDeviceImportTaskResponse' })

export type ListDevicesForWirelessDeviceImportTaskResponse =
  typeof ListDevicesForWirelessDeviceImportTaskResponseSchema.infer

export const IdentifierSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'Identifier' })

export type Identifier = typeof IdentifierSchema.infer

export const IdentifierTypeSchema = type(
  "'PartnerAccountId' | 'DevEui' | 'GatewayEui' | 'WirelessDeviceId' | 'WirelessGatewayId'",
).configure({ ref: 'IdentifierType' })

export type IdentifierType = typeof IdentifierTypeSchema.infer

export const EventNotificationPartnerTypeSchema = type("'Sidewalk'").configure({
  ref: 'EventNotificationPartnerType',
})

export type EventNotificationPartnerType = typeof EventNotificationPartnerTypeSchema.infer

export const EventNotificationItemConfigurationsSchema = type({
  'DeviceRegistrationState?': type(DeviceRegistrationStateEventConfigurationSchema).and(
    type('unknown').describe(
      'Device registration state event configuration for an event configuration item.',
    ),
  ),
  'Proximity?': type(ProximityEventConfigurationSchema).and(
    type('unknown').describe('Proximity event configuration for an event configuration item.'),
  ),
  'Join?': type(JoinEventConfigurationSchema).and(
    type('unknown').describe('Join event configuration for an event configuration item.'),
  ),
  'ConnectionStatus?': type(ConnectionStatusEventConfigurationSchema).and(
    type('unknown').describe(
      'Connection status event configuration for an event configuration item.',
    ),
  ),
  'MessageDeliveryStatus?': type(MessageDeliveryStatusEventConfigurationSchema).and(
    type('unknown').describe(
      'Message delivery status event configuration for an event configuration item.',
    ),
  ),
})
  .describe('Object of all event configurations and the status of the event topics.')
  .configure({ ref: 'EventNotificationItemConfigurations' })

export type EventNotificationItemConfigurations =
  typeof EventNotificationItemConfigurationsSchema.infer

export const EventConfigurationItemSchema = type({
  'Identifier?': type(IdentifierSchema).and(
    type('unknown').describe('Resource identifier opted in for event messaging.'),
  ),
  'IdentifierType?': type(IdentifierTypeSchema).and(
    type('unknown').describe(
      'Identifier type of the particular resource identifier for event configuration.',
    ),
  ),
  'PartnerType?': type(EventNotificationPartnerTypeSchema).and(
    type('unknown').describe(
      'Partner type of the resource if the identifier type is PartnerAccountId.',
    ),
  ),
  'Events?': EventNotificationItemConfigurationsSchema,
})
  .describe('Event configuration object for a single resource.')
  .configure({ ref: 'EventConfigurationItem' })

export type EventConfigurationItem = typeof EventConfigurationItemSchema.infer

export const EventConfigurationsListSchema = type(EventConfigurationItemSchema)
  .array()
  .configure({ ref: 'EventConfigurationsList' })

export type EventConfigurationsList = typeof EventConfigurationsListSchema.infer

export const ListEventConfigurationsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
    ),
  ),
  'EventConfigurationsList?': type(EventConfigurationsListSchema).and(
    type('unknown').describe('Event configurations of all events for a single resource.'),
  ),
}).configure({ ref: 'ListEventConfigurationsResponse' })

export type ListEventConfigurationsResponse = typeof ListEventConfigurationsResponseSchema.infer

export const FuotaTaskSchema = type({
  'Id?': FuotaTaskIdSchema,
  'Arn?': FuotaTaskArnSchema,
  'Name?': FuotaTaskNameSchema,
})
  .describe('A FUOTA task.')
  .configure({ ref: 'FuotaTask' })

export type FuotaTask = typeof FuotaTaskSchema.infer

export const FuotaTaskListSchema = type(FuotaTaskSchema)
  .array()
  .describe('Lists the FUOTA tasks registered to your AWS account.')
  .configure({ ref: 'FuotaTaskList' })

export type FuotaTaskList = typeof FuotaTaskListSchema.infer

export const ListFuotaTasksResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
    ),
  ),
  'FuotaTaskList?': FuotaTaskListSchema,
}).configure({ ref: 'ListFuotaTasksResponse' })

export type ListFuotaTasksResponse = typeof ListFuotaTasksResponseSchema.infer

export const MulticastGroupSchema = type({
  'Id?': MulticastGroupIdSchema,
  'Arn?': MulticastGroupArnSchema,
  'Name?': MulticastGroupNameSchema,
})
  .describe('A multicast group.')
  .configure({ ref: 'MulticastGroup' })

export type MulticastGroup = typeof MulticastGroupSchema.infer

export const MulticastGroupListSchema = type(MulticastGroupSchema)
  .array()
  .describe('List of multicast groups.')
  .configure({ ref: 'MulticastGroupList' })

export type MulticastGroupList = typeof MulticastGroupListSchema.infer

export const ListMulticastGroupsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
    ),
  ),
  'MulticastGroupList?': MulticastGroupListSchema,
}).configure({ ref: 'ListMulticastGroupsResponse' })

export type ListMulticastGroupsResponse = typeof ListMulticastGroupsResponseSchema.infer

export const MulticastGroupByFuotaTaskSchema = type({ 'Id?': MulticastGroupIdSchema })
  .describe('A multicast group that is associated with a FUOTA task.')
  .configure({ ref: 'MulticastGroupByFuotaTask' })

export type MulticastGroupByFuotaTask = typeof MulticastGroupByFuotaTaskSchema.infer

export const MulticastGroupListByFuotaTaskSchema = type(MulticastGroupByFuotaTaskSchema)
  .array()
  .describe('List of multicast groups associated with a FUOTA task.')
  .configure({ ref: 'MulticastGroupListByFuotaTask' })

export type MulticastGroupListByFuotaTask = typeof MulticastGroupListByFuotaTaskSchema.infer

export const ListMulticastGroupsByFuotaTaskResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
    ),
  ),
  'MulticastGroupList?': MulticastGroupListByFuotaTaskSchema,
}).configure({ ref: 'ListMulticastGroupsByFuotaTaskResponse' })

export type ListMulticastGroupsByFuotaTaskResponse =
  typeof ListMulticastGroupsByFuotaTaskResponseSchema.infer

export const NetworkAnalyzerConfigurationsSchema = type({
  'Arn?': type(NetworkAnalyzerConfigurationArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the new resource.'),
  ),
  'Name?': NetworkAnalyzerConfigurationNameSchema,
})
  .describe('Network analyzer configurations.')
  .configure({ ref: 'NetworkAnalyzerConfigurations' })

export type NetworkAnalyzerConfigurations = typeof NetworkAnalyzerConfigurationsSchema.infer

export const NetworkAnalyzerConfigurationListSchema = type(NetworkAnalyzerConfigurationsSchema)
  .array()
  .configure({ ref: 'NetworkAnalyzerConfigurationList' })

export type NetworkAnalyzerConfigurationList = typeof NetworkAnalyzerConfigurationListSchema.infer

export const ListNetworkAnalyzerConfigurationsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
  'NetworkAnalyzerConfigurationList?': type(NetworkAnalyzerConfigurationListSchema).and(
    type('unknown').describe('The list of network analyzer configurations.'),
  ),
}).configure({ ref: 'ListNetworkAnalyzerConfigurationsResponse' })

export type ListNetworkAnalyzerConfigurationsResponse =
  typeof ListNetworkAnalyzerConfigurationsResponseSchema.infer

export const SidewalkAccountListSchema = type(SidewalkAccountInfoWithFingerprintSchema)
  .array()
  .configure({ ref: 'SidewalkAccountList' })

export type SidewalkAccountList = typeof SidewalkAccountListSchema.infer

export const ListPartnerAccountsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
  'Sidewalk?': type(SidewalkAccountListSchema).and(
    type('unknown').describe('The Sidewalk account credentials.'),
  ),
}).configure({ ref: 'ListPartnerAccountsResponse' })

export type ListPartnerAccountsResponse = typeof ListPartnerAccountsResponseSchema.infer

export const PositionResourceIdentifierSchema = type('string')
  .and(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
  .configure({ ref: 'PositionResourceIdentifier' })

export type PositionResourceIdentifier = typeof PositionResourceIdentifierSchema.infer

export const PositionResourceTypeSchema = type("'WirelessDevice' | 'WirelessGateway'").configure({
  ref: 'PositionResourceType',
})

export type PositionResourceType = typeof PositionResourceTypeSchema.infer

export const PositionConfigurationItemSchema = type({
  'ResourceIdentifier?': type(PositionResourceIdentifierSchema).and(
    type('unknown').describe('Resource identifier for the position configuration.'),
  ),
  'ResourceType?': type(PositionResourceTypeSchema).and(
    type('unknown').describe('Resource type of the resource for the position configuration.'),
  ),
  'Solvers?': type(PositionSolverDetailsSchema).and(
    type('unknown').describe(
      'The details of the positioning solver object used to compute the location.',
    ),
  ),
  'Destination?': type(DestinationNameSchema).and(
    type('unknown').describe(
      "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
    ),
  ),
})
  .describe('The wrapper for a position configuration.')
  .configure({ ref: 'PositionConfigurationItem' })

export type PositionConfigurationItem = typeof PositionConfigurationItemSchema.infer

export const PositionConfigurationListSchema = type(PositionConfigurationItemSchema)
  .array()
  .configure({ ref: 'PositionConfigurationList' })

export type PositionConfigurationList = typeof PositionConfigurationListSchema.infer

export const ListPositionConfigurationsResponseSchema = type({
  'PositionConfigurationList?': type(PositionConfigurationListSchema).and(
    type('unknown').describe('A list of position configurations.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
})
  .describe('This operation is no longer supported.')
  .configure({ ref: 'ListPositionConfigurationsResponse' })

export type ListPositionConfigurationsResponse =
  typeof ListPositionConfigurationsResponseSchema.infer

export const MessageIdSchema = type('string').configure({ ref: 'MessageId' })

export type MessageId = typeof MessageIdSchema.infer

export const TransmitModeSchema = type('number.integer >= 0 & number.integer <= 1').configure({
  ref: 'TransmitMode',
})

export type TransmitMode = typeof TransmitModeSchema.infer

export const DownlinkModeSchema = type(
  "'SEQUENTIAL' | 'CONCURRENT' | 'USING_UPLINK_GATEWAY'",
).configure({ ref: 'DownlinkMode' })

export type DownlinkMode = typeof DownlinkModeSchema.infer

export const DownlinkFrequencySchema = type(
  'number.integer >= 100000000 & number.integer <= 1000000000',
).configure({ ref: 'DownlinkFrequency' })

export type DownlinkFrequency = typeof DownlinkFrequencySchema.infer

export const GatewayListItemSchema = type({
  GatewayId: type(WirelessGatewayIdSchema).and(
    type('unknown').describe(
      'The ID of the wireless gateways that you want to add to the list of gateways when sending downlink messages.',
    ),
  ),
  DownlinkFrequency: type(DownlinkFrequencySchema).and(
    type('unknown').describe(
      'The frequency to use for the gateways when sending a downlink message to the wireless device.',
    ),
  ),
})
  .describe(
    'Gateway list item object that specifies the frequency and list of gateways for which the downlink message should be sent.',
  )
  .configure({ ref: 'GatewayListItem' })

export type GatewayListItem = typeof GatewayListItemSchema.infer

export const GatewayListSchema = type(GatewayListItemSchema)
  .array()
  .configure({ ref: 'GatewayList' })

export type GatewayList = typeof GatewayListSchema.infer

export const TransmissionIntervalSchema = type(
  'number.integer >= 1 & number.integer <= 604800',
).configure({ ref: 'TransmissionInterval' })

export type TransmissionInterval = typeof TransmissionIntervalSchema.infer

export const ParticipatingGatewaysSchema = type({
  DownlinkMode: type(DownlinkModeSchema).and(
    type('unknown').describe(
      'Indicates whether to send the downlink message in sequential mode or concurrent mode, or to use only the chosen gateways from the previous uplink message transmission.',
    ),
  ),
  GatewayList: type(GatewayListSchema).and(
    type('unknown').describe(
      'The list of gateways that you want to use for sending the downlink data traffic.',
    ),
  ),
  TransmissionInterval: type(TransmissionIntervalSchema).and(
    type('unknown').describe(
      'The duration of time for which AWS IoT Core for LoRaWAN will wait before transmitting the payload to the next gateway.',
    ),
  ),
})
  .describe(
    'Specify the list of gateways to which you want to send downlink data traffic when the wireless device is running in class B or class C mode.',
  )
  .configure({ ref: 'ParticipatingGateways' })

export type ParticipatingGateways = typeof ParticipatingGatewaysSchema.infer

export const LoRaWANSendDataToDeviceSchema = type({
  'FPort?': FPortSchema,
  'ParticipatingGateways?': type(ParticipatingGatewaysSchema).and(
    type('unknown').describe(
      'Choose the gateways that you want to use for the downlink data traffic when the wireless device is running in class B or class C mode.',
    ),
  ),
})
  .describe('LoRaWAN router info.')
  .configure({ ref: 'LoRaWANSendDataToDevice' })

export type LoRaWANSendDataToDevice = typeof LoRaWANSendDataToDeviceSchema.infer

export const DownlinkQueueMessageSchema = type({
  'MessageId?': type(MessageIdSchema).and(
    type('unknown').describe(
      ' The message ID assigned by IoT Wireless to each downlink message, which helps identify the message.',
    ),
  ),
  'TransmitMode?': type(TransmitModeSchema).and(
    type('unknown').describe(
      'The transmit mode to use for sending data to the wireless device. This can be <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
    ),
  ),
  'ReceivedAt?': type(ISODateTimeStringSchema).and(
    type('unknown').describe('The time at which Iot Wireless received the downlink message.'),
  ),
  'LoRaWAN?': LoRaWANSendDataToDeviceSchema,
})
  .describe('The message in the downlink queue.')
  .configure({ ref: 'DownlinkQueueMessage' })

export type DownlinkQueueMessage = typeof DownlinkQueueMessageSchema.infer

export const DownlinkQueueMessagesListSchema = type(DownlinkQueueMessageSchema)
  .array()
  .configure({ ref: 'DownlinkQueueMessagesList' })

export type DownlinkQueueMessagesList = typeof DownlinkQueueMessagesListSchema.infer

export const ListQueuedMessagesResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
    ),
  ),
  'DownlinkQueueMessagesList?': type(DownlinkQueueMessagesListSchema).and(
    type('unknown').describe('The messages in the downlink queue.'),
  ),
}).configure({ ref: 'ListQueuedMessagesResponse' })

export type ListQueuedMessagesResponse = typeof ListQueuedMessagesResponseSchema.infer

export const ServiceProfileSchema = type({
  'Arn?': type(ServiceProfileArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the resource.'),
  ),
  'Name?': type(ServiceProfileNameSchema).and(
    type('unknown').describe('The name of the resource.'),
  ),
  'Id?': type(ServiceProfileIdSchema).and(
    type('unknown').describe('The ID of the service profile.'),
  ),
})
  .describe('Information about a service profile.')
  .configure({ ref: 'ServiceProfile' })

export type ServiceProfile = typeof ServiceProfileSchema.infer

export const ServiceProfileListSchema = type(ServiceProfileSchema)
  .array()
  .configure({ ref: 'ServiceProfileList' })

export type ServiceProfileList = typeof ServiceProfileListSchema.infer

export const ListServiceProfilesResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
  'ServiceProfileList?': type(ServiceProfileListSchema).and(
    type('unknown').describe('The list of service profiles.'),
  ),
}).configure({ ref: 'ListServiceProfilesResponse' })

export type ListServiceProfilesResponse = typeof ListServiceProfilesResponseSchema.infer

export const TagListSchema = type(type(TagSchema).array())
  .and(type('0 <= unknown[] <= 200'))
  .describe(
    'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
  )
  .configure({ ref: 'TagList' })

export type TagList = typeof TagListSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tags to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const WirelessDeviceImportTaskSchema = type({
  'Id?': type(ImportTaskIdSchema).and(
    type('unknown').describe('The ID of the wireless device import task.'),
  ),
  'Arn?': type(ImportTaskArnSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the wireless device import task.'),
  ),
  'DestinationName?': type(DestinationNameSchema).and(
    type('unknown').describe(
      'The name of the Sidewalk destination that that describes the IoT rule to route messages from the device in the import task that will be onboarded to AWS IoT Wireless',
    ),
  ),
  'Sidewalk?': type(SidewalkGetStartImportInfoSchema).and(
    type('unknown').describe(
      'The Sidewalk-related information of the wireless device import task.',
    ),
  ),
  'CreationTime?': type(CreationTimeSchema).and(
    type('unknown').describe('The time at which the import task was created.'),
  ),
  'Status?': type(ImportTaskStatusSchema).and(
    type('unknown').describe('The status information of the wireless device import task.'),
  ),
  'StatusReason?': type(StatusReasonSchema).and(
    type('unknown').describe(
      'The reason that provides additional information about the import task status.',
    ),
  ),
  'InitializedImportedDeviceCount?': type(ImportedWirelessDeviceCountSchema).and(
    type('unknown').describe(
      'The summary information of count of wireless devices that are waiting for the control log to be added to an import task.',
    ),
  ),
  'PendingImportedDeviceCount?': type(ImportedWirelessDeviceCountSchema).and(
    type('unknown').describe(
      'The summary information of count of wireless devices in an import task that are waiting in the queue to be onboarded.',
    ),
  ),
  'OnboardedImportedDeviceCount?': type(ImportedWirelessDeviceCountSchema).and(
    type('unknown').describe(
      'The summary information of count of wireless devices in an import task that have been onboarded to the import task.',
    ),
  ),
  'FailedImportedDeviceCount?': type(ImportedWirelessDeviceCountSchema).and(
    type('unknown').describe(
      'The summary information of count of wireless devices in an import task that failed to onboarded to the import task.',
    ),
  ),
})
  .describe('Information about an import task for wireless devices.')
  .configure({ ref: 'WirelessDeviceImportTask' })

export type WirelessDeviceImportTask = typeof WirelessDeviceImportTaskSchema.infer

export const WirelessDeviceImportTaskListSchema = type(WirelessDeviceImportTaskSchema)
  .array()
  .configure({ ref: 'WirelessDeviceImportTaskList' })

export type WirelessDeviceImportTaskList = typeof WirelessDeviceImportTaskListSchema.infer

export const ListWirelessDeviceImportTasksResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <code>null</code> if there are no additional results.',
    ),
  ),
  'WirelessDeviceImportTaskList?': type(WirelessDeviceImportTaskListSchema).and(
    type('unknown').describe(
      'List of import tasks and summary information of onboarding status of devices in each import task.',
    ),
  ),
}).configure({ ref: 'ListWirelessDeviceImportTasksResponse' })

export type ListWirelessDeviceImportTasksResponse =
  typeof ListWirelessDeviceImportTasksResponseSchema.infer

export const LoRaWANListDeviceSchema = type({
  'DevEui?': type(DevEuiSchema).and(type('unknown').describe('The DevEUI value.')),
})
  .describe('LoRaWAN object for list functions.')
  .configure({ ref: 'LoRaWANListDevice' })

export type LoRaWANListDevice = typeof LoRaWANListDeviceSchema.infer

export const SidewalkListDeviceSchema = type({
  'AmazonId?': type(AmazonIdSchema).and(type('unknown').describe('The Sidewalk Amazon ID.')),
  'SidewalkId?': type(SidewalkIdSchema).and(
    type('unknown').describe('The sidewalk device identification.'),
  ),
  'SidewalkManufacturingSn?': type(SidewalkManufacturingSnSchema).and(
    type('unknown').describe('The Sidewalk manufacturing series number.'),
  ),
  'DeviceCertificates?': type(DeviceCertificateListSchema).and(
    type('unknown').describe('The sidewalk device certificates for Ed25519 and P256r1.'),
  ),
  'DeviceProfileId?': type(DeviceProfileIdSchema).and(
    type('unknown').describe('Sidewalk object used by list functions.'),
  ),
  'Status?': type(WirelessDeviceSidewalkStatusSchema).and(
    type('unknown').describe(
      'The status of the Sidewalk devices, such as provisioned or registered.',
    ),
  ),
})
  .describe('Sidewalk object used by list functions.')
  .configure({ ref: 'SidewalkListDevice' })

export type SidewalkListDevice = typeof SidewalkListDeviceSchema.infer

export const FuotaDeviceStatusSchema = type(
  "'Initial' | 'Package_Not_Supported' | 'FragAlgo_unsupported' | 'Not_enough_memory' | 'FragIndex_unsupported' | 'Wrong_descriptor' | 'SessionCnt_replay' | 'MissingFrag' | 'MemoryError' | 'MICError' | 'Successful'",
)
  .describe('The status of a wireless device in a FUOTA task.')
  .configure({ ref: 'FuotaDeviceStatus' })

export type FuotaDeviceStatus = typeof FuotaDeviceStatusSchema.infer

export const MulticastDeviceStatusSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'MulticastDeviceStatus' })

export type MulticastDeviceStatus = typeof MulticastDeviceStatusSchema.infer

export const McGroupIdSchema = type('number.integer >= 1 & number.integer <= 256')
  .describe('Id of the multicast group.')
  .configure({ ref: 'McGroupId' })

export type McGroupId = typeof McGroupIdSchema.infer

export const WirelessDeviceStatisticsSchema = type({
  'Arn?': type(WirelessDeviceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the resource.'),
  ),
  'Id?': type(WirelessDeviceIdSchema).and(
    type('unknown').describe('The ID of the wireless device reporting the data.'),
  ),
  'Type?': type(WirelessDeviceTypeSchema).and(
    type('unknown').describe('The wireless device type.'),
  ),
  'Name?': type(WirelessDeviceNameSchema).and(
    type('unknown').describe('The name of the resource.'),
  ),
  'DestinationName?': type(DestinationNameSchema).and(
    type('unknown').describe('The name of the destination to which the device is assigned.'),
  ),
  'LastUplinkReceivedAt?': type(ISODateTimeStringSchema).and(
    type('unknown').describe('The date and time when the most recent uplink was received.'),
  ),
  'LoRaWAN?': type(LoRaWANListDeviceSchema).and(type('unknown').describe('LoRaWAN device info.')),
  'Sidewalk?': type(SidewalkListDeviceSchema).and(
    type('unknown').describe('The Sidewalk account credentials.'),
  ),
  'FuotaDeviceStatus?': FuotaDeviceStatusSchema,
  'MulticastDeviceStatus?': type(MulticastDeviceStatusSchema).and(
    type('unknown').describe('The status of the wireless device in the multicast group.'),
  ),
  'McGroupId?': McGroupIdSchema,
})
  .describe("Information about a wireless device's operation.")
  .configure({ ref: 'WirelessDeviceStatistics' })

export type WirelessDeviceStatistics = typeof WirelessDeviceStatisticsSchema.infer

export const WirelessDeviceStatisticsListSchema = type(WirelessDeviceStatisticsSchema)
  .array()
  .configure({ ref: 'WirelessDeviceStatisticsList' })

export type WirelessDeviceStatisticsList = typeof WirelessDeviceStatisticsListSchema.infer

export const ListWirelessDevicesResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
  'WirelessDeviceList?': type(WirelessDeviceStatisticsListSchema).and(
    type('unknown').describe('The ID of the wireless device.'),
  ),
}).configure({ ref: 'ListWirelessDevicesResponse' })

export type ListWirelessDevicesResponse = typeof ListWirelessDevicesResponseSchema.infer

export const LoRaWANUpdateGatewayTaskEntrySchema = type({
  'CurrentVersion?': type(LoRaWANGatewayVersionSchema).and(
    type('unknown').describe('The version of the gateways that should receive the update.'),
  ),
  'UpdateVersion?': type(LoRaWANGatewayVersionSchema).and(
    type('unknown').describe('The firmware version to update the gateway to.'),
  ),
})
  .describe('LoRaWANUpdateGatewayTaskEntry object.')
  .configure({ ref: 'LoRaWANUpdateGatewayTaskEntry' })

export type LoRaWANUpdateGatewayTaskEntry = typeof LoRaWANUpdateGatewayTaskEntrySchema.infer

export const UpdateWirelessGatewayTaskEntrySchema = type({
  'Id?': type(WirelessGatewayTaskDefinitionIdSchema).and(
    type('unknown').describe('The ID of the new wireless gateway task entry.'),
  ),
  'LoRaWAN?': type(LoRaWANUpdateGatewayTaskEntrySchema).and(
    type('unknown').describe('The properties that relate to the LoRaWAN wireless gateway.'),
  ),
  'Arn?': type(WirelessGatewayTaskDefinitionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the resource.'),
  ),
})
  .describe('UpdateWirelessGatewayTaskEntry object.')
  .configure({ ref: 'UpdateWirelessGatewayTaskEntry' })

export type UpdateWirelessGatewayTaskEntry = typeof UpdateWirelessGatewayTaskEntrySchema.infer

export const WirelessGatewayTaskDefinitionListSchema = type(UpdateWirelessGatewayTaskEntrySchema)
  .array()
  .configure({ ref: 'WirelessGatewayTaskDefinitionList' })

export type WirelessGatewayTaskDefinitionList = typeof WirelessGatewayTaskDefinitionListSchema.infer

export const ListWirelessGatewayTaskDefinitionsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
  'TaskDefinitions?': type(WirelessGatewayTaskDefinitionListSchema).and(
    type('unknown').describe('The list of task definitions.'),
  ),
}).configure({ ref: 'ListWirelessGatewayTaskDefinitionsResponse' })

export type ListWirelessGatewayTaskDefinitionsResponse =
  typeof ListWirelessGatewayTaskDefinitionsResponseSchema.infer

export const WirelessGatewayStatisticsSchema = type({
  'Arn?': type(WirelessGatewayArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the resource.'),
  ),
  'Id?': type(WirelessGatewayIdSchema).and(
    type('unknown').describe('The ID of the wireless gateway reporting the data.'),
  ),
  'Name?': type(WirelessGatewayNameSchema).and(
    type('unknown').describe('The name of the resource.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the resource.'),
  ),
  'LoRaWAN?': type(LoRaWANGatewaySchema).and(type('unknown').describe('LoRaWAN gateway info.')),
  'LastUplinkReceivedAt?': type(ISODateTimeStringSchema).and(
    type('unknown').describe('The date and time when the most recent uplink was received.'),
  ),
})
  .describe("Information about a wireless gateway's operation.")
  .configure({ ref: 'WirelessGatewayStatistics' })

export type WirelessGatewayStatistics = typeof WirelessGatewayStatisticsSchema.infer

export const WirelessGatewayStatisticsListSchema = type(WirelessGatewayStatisticsSchema)
  .array()
  .configure({ ref: 'WirelessGatewayStatisticsList' })

export type WirelessGatewayStatisticsList = typeof WirelessGatewayStatisticsListSchema.infer

export const ListWirelessGatewaysResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
  'WirelessGatewayList?': type(WirelessGatewayStatisticsListSchema).and(
    type('unknown').describe('The ID of the wireless gateway.'),
  ),
}).configure({ ref: 'ListWirelessGatewaysResponse' })

export type ListWirelessGatewaysResponse = typeof ListWirelessGatewaysResponseSchema.infer

export const PutPositionConfigurationResponseSchema = type({})
  .describe('This operation is no longer supported.')
  .configure({ ref: 'PutPositionConfigurationResponse' })

export type PutPositionConfigurationResponse = typeof PutPositionConfigurationResponseSchema.infer

export const SemtechGnssConfigurationSchema = type({
  Status: type(PositionConfigurationStatusSchema).and(
    type('unknown').describe('The status indicating whether the solver is enabled.'),
  ),
  Fec: type(PositionConfigurationFecSchema).and(
    type('unknown').describe('Whether forward error correction is enabled.'),
  ),
})
  .describe('Information about the Semtech GNSS solver configuration.')
  .configure({ ref: 'SemtechGnssConfiguration' })

export type SemtechGnssConfiguration = typeof SemtechGnssConfigurationSchema.infer

export const PutResourceLogLevelResponseSchema = type({}).configure({
  ref: 'PutResourceLogLevelResponse',
})

export type PutResourceLogLevelResponse = typeof PutResourceLogLevelResponseSchema.infer

export const ResetAllResourceLogLevelsResponseSchema = type({}).configure({
  ref: 'ResetAllResourceLogLevelsResponse',
})

export type ResetAllResourceLogLevelsResponse = typeof ResetAllResourceLogLevelsResponseSchema.infer

export const ResetResourceLogLevelResponseSchema = type({}).configure({
  ref: 'ResetResourceLogLevelResponse',
})

export type ResetResourceLogLevelResponse = typeof ResetResourceLogLevelResponseSchema.infer

export const MulticastGroupMessageIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe('ID of a multicast group message.')
  .configure({ ref: 'MulticastGroupMessageId' })

export type MulticastGroupMessageId = typeof MulticastGroupMessageIdSchema.infer

export const SendDataToMulticastGroupResponseSchema = type({
  'MessageId?': MulticastGroupMessageIdSchema,
}).configure({ ref: 'SendDataToMulticastGroupResponse' })

export type SendDataToMulticastGroupResponse = typeof SendDataToMulticastGroupResponseSchema.infer

export const LoRaWANMulticastMetadataSchema = type({ 'FPort?': FPortSchema })
  .describe('The metadata information of the LoRaWAN multicast group.')
  .configure({ ref: 'LoRaWANMulticastMetadata' })

export type LoRaWANMulticastMetadata = typeof LoRaWANMulticastMetadataSchema.infer

export const SendDataToWirelessDeviceResponseSchema = type({
  'MessageId?': type(MessageIdSchema).and(
    type('unknown').describe('The ID of the message sent to the wireless device.'),
  ),
}).configure({ ref: 'SendDataToWirelessDeviceResponse' })

export type SendDataToWirelessDeviceResponse = typeof SendDataToWirelessDeviceResponseSchema.infer

export const SeqSchema = type('number.integer >= 0 & number.integer <= 16383').configure({
  ref: 'Seq',
})

export type Seq = typeof SeqSchema.infer

export const MessageTypeSchema = type(
  "'CUSTOM_COMMAND_ID_NOTIFY' | 'CUSTOM_COMMAND_ID_GET' | 'CUSTOM_COMMAND_ID_SET' | 'CUSTOM_COMMAND_ID_RESP'",
)
  .describe('Sidewalk device message type. Default value is <code>CUSTOM_COMMAND_ID_NOTIFY</code>.')
  .configure({ ref: 'MessageType' })

export type MessageType = typeof MessageTypeSchema.infer

export const AckModeRetryDurationSecsSchema = type(
  'number.integer >= 0 & number.integer <= 604800',
).configure({ ref: 'AckModeRetryDurationSecs' })

export type AckModeRetryDurationSecs = typeof AckModeRetryDurationSecsSchema.infer

export const SidewalkSendDataToDeviceSchema = type({
  'Seq?': type(SeqSchema).and(type('unknown').describe('The sequence number.')),
  'MessageType?': MessageTypeSchema,
  'AckModeRetryDurationSecs?': type(AckModeRetryDurationSecsSchema).and(
    type('unknown').describe('The duration of time in seconds to retry sending the ACK.'),
  ),
})
  .describe('Information about a Sidewalk router.')
  .configure({ ref: 'SidewalkSendDataToDevice' })

export type SidewalkSendDataToDevice = typeof SidewalkSendDataToDeviceSchema.infer

export const StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema = type({}).configure({
  ref: 'StartBulkAssociateWirelessDeviceWithMulticastGroupResponse',
})

export type StartBulkAssociateWirelessDeviceWithMulticastGroupResponse =
  typeof StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema.infer

export const StartBulkDisassociateWirelessDeviceFromMulticastGroupResponseSchema = type(
  {},
).configure({ ref: 'StartBulkDisassociateWirelessDeviceFromMulticastGroupResponse' })

export type StartBulkDisassociateWirelessDeviceFromMulticastGroupResponse =
  typeof StartBulkDisassociateWirelessDeviceFromMulticastGroupResponseSchema.infer

export const StartFuotaTaskResponseSchema = type({}).configure({ ref: 'StartFuotaTaskResponse' })

export type StartFuotaTaskResponse = typeof StartFuotaTaskResponseSchema.infer

export const StartMulticastGroupSessionResponseSchema = type({}).configure({
  ref: 'StartMulticastGroupSessionResponse',
})

export type StartMulticastGroupSessionResponse =
  typeof StartMulticastGroupSessionResponseSchema.infer

export const StartSingleWirelessDeviceImportTaskResponseSchema = type({
  'Id?': type(ImportTaskIdSchema).and(type('unknown').describe('The import task ID.')),
  'Arn?': type(ImportTaskArnSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the import task.'),
  ),
}).configure({ ref: 'StartSingleWirelessDeviceImportTaskResponse' })

export type StartSingleWirelessDeviceImportTaskResponse =
  typeof StartSingleWirelessDeviceImportTaskResponseSchema.infer

export const StartWirelessDeviceImportTaskResponseSchema = type({
  'Id?': type(ImportTaskIdSchema).and(type('unknown').describe('The import task ID.')),
  'Arn?': type(ImportTaskArnSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the import task.'),
  ),
}).configure({ ref: 'StartWirelessDeviceImportTaskResponse' })

export type StartWirelessDeviceImportTaskResponse =
  typeof StartWirelessDeviceImportTaskResponseSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TooManyTagsExceptionSchema = type('unknown').configure({ ref: 'TooManyTagsException' })

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const ResultSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'Result' })

export type Result = typeof ResultSchema.infer

export const TestWirelessDeviceResponseSchema = type({
  'Result?': type(ResultSchema).and(type('unknown').describe('The result returned by the test.')),
}).configure({ ref: 'TestWirelessDeviceResponse' })

export type TestWirelessDeviceResponse = typeof TestWirelessDeviceResponseSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const UpdateDestinationResponseSchema = type({}).configure({
  ref: 'UpdateDestinationResponse',
})

export type UpdateDestinationResponse = typeof UpdateDestinationResponseSchema.infer

export const UpdateEventConfigurationByResourceTypesResponseSchema = type({}).configure({
  ref: 'UpdateEventConfigurationByResourceTypesResponse',
})

export type UpdateEventConfigurationByResourceTypesResponse =
  typeof UpdateEventConfigurationByResourceTypesResponseSchema.infer

export const UpdateFuotaTaskResponseSchema = type({}).configure({ ref: 'UpdateFuotaTaskResponse' })

export type UpdateFuotaTaskResponse = typeof UpdateFuotaTaskResponseSchema.infer

export const UpdateLogLevelsByResourceTypesResponseSchema = type({}).configure({
  ref: 'UpdateLogLevelsByResourceTypesResponse',
})

export type UpdateLogLevelsByResourceTypesResponse =
  typeof UpdateLogLevelsByResourceTypesResponseSchema.infer

export const UpdateMulticastGroupResponseSchema = type({}).configure({
  ref: 'UpdateMulticastGroupResponse',
})

export type UpdateMulticastGroupResponse = typeof UpdateMulticastGroupResponseSchema.infer

export const UpdateNetworkAnalyzerConfigurationResponseSchema = type({}).configure({
  ref: 'UpdateNetworkAnalyzerConfigurationResponse',
})

export type UpdateNetworkAnalyzerConfigurationResponse =
  typeof UpdateNetworkAnalyzerConfigurationResponseSchema.infer

export const UpdatePartnerAccountResponseSchema = type({}).configure({
  ref: 'UpdatePartnerAccountResponse',
})

export type UpdatePartnerAccountResponse = typeof UpdatePartnerAccountResponseSchema.infer

export const UpdatePositionResponseSchema = type({})
  .describe('This operation is no longer supported.')
  .configure({ ref: 'UpdatePositionResponse' })

export type UpdatePositionResponse = typeof UpdatePositionResponseSchema.infer

export const UpdateResourceEventConfigurationResponseSchema = type({}).configure({
  ref: 'UpdateResourceEventConfigurationResponse',
})

export type UpdateResourceEventConfigurationResponse =
  typeof UpdateResourceEventConfigurationResponseSchema.infer

export const UpdateResourcePositionResponseSchema = type({}).configure({
  ref: 'UpdateResourcePositionResponse',
})

export type UpdateResourcePositionResponse = typeof UpdateResourcePositionResponseSchema.infer

export const UpdateWirelessDeviceResponseSchema = type({}).configure({
  ref: 'UpdateWirelessDeviceResponse',
})

export type UpdateWirelessDeviceResponse = typeof UpdateWirelessDeviceResponseSchema.infer

export const UpdateAbpV11Schema = type({
  'FCntStart?': type(FCntStartSchema).and(type('unknown').describe('The FCnt init value.')),
})
  .describe('ABP device object for LoRaWAN specification v1.1')
  .configure({ ref: 'UpdateAbpV1_1' })

export type UpdateAbpV11 = typeof UpdateAbpV11Schema.infer

export const UpdateAbpV10XSchema = type({
  'FCntStart?': type(FCntStartSchema).and(type('unknown').describe('The FCnt init value.')),
})
  .describe('ABP device object for LoRaWAN specification v1.0.x')
  .configure({ ref: 'UpdateAbpV1_0_x' })

export type UpdateAbpV10X = typeof UpdateAbpV10XSchema.infer

export const UpdateFPortsSchema = type({
  'Positioning?': type(PositioningSchema).and(
    type('unknown').describe('Positioning FPorts for the ClockSync, Stream, and GNSS functions.'),
  ),
  'Applications?': type(ApplicationsSchema).and(
    type('unknown').describe(
      'LoRaWAN application, which can be used for geolocation by activating positioning.',
    ),
  ),
})
  .describe('Object for updating the FPorts information.')
  .configure({ ref: 'UpdateFPorts' })

export type UpdateFPorts = typeof UpdateFPortsSchema.infer

export const UpdateWirelessDeviceImportTaskResponseSchema = type({}).configure({
  ref: 'UpdateWirelessDeviceImportTaskResponse',
})

export type UpdateWirelessDeviceImportTaskResponse =
  typeof UpdateWirelessDeviceImportTaskResponseSchema.infer

export const UpdateWirelessGatewayResponseSchema = type({}).configure({
  ref: 'UpdateWirelessGatewayResponse',
})

export type UpdateWirelessGatewayResponse = typeof UpdateWirelessGatewayResponseSchema.infer

export const AmazonResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))
  .configure({ ref: 'AmazonResourceName' })

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const ClientRequestTokenSchema = type('string')
  .and(/^[a-zA-Z0-9-_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe(
    'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
  )
  .configure({ ref: 'ClientRequestToken' })

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const AssociateAwsAccountWithPartnerAccountRequestSchema = type({
  Sidewalk: type(SidewalkAccountInfoSchema).and(
    type('unknown').describe('The Sidewalk account credentials.'),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tags to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
    ),
  ),
}).configure({ ref: 'AssociateAwsAccountWithPartnerAccountRequest' })

export type AssociateAwsAccountWithPartnerAccountRequest =
  typeof AssociateAwsAccountWithPartnerAccountRequestSchema.infer

export const AssociateMulticastGroupWithFuotaTaskRequestSchema = type({
  MulticastGroupId: MulticastGroupIdSchema,
}).configure({ ref: 'AssociateMulticastGroupWithFuotaTaskRequest' })

export type AssociateMulticastGroupWithFuotaTaskRequest =
  typeof AssociateMulticastGroupWithFuotaTaskRequestSchema.infer

export const AssociateWirelessDeviceWithFuotaTaskRequestSchema = type({
  WirelessDeviceId: WirelessDeviceIdSchema,
}).configure({ ref: 'AssociateWirelessDeviceWithFuotaTaskRequest' })

export type AssociateWirelessDeviceWithFuotaTaskRequest =
  typeof AssociateWirelessDeviceWithFuotaTaskRequestSchema.infer

export const AssociateWirelessDeviceWithMulticastGroupRequestSchema = type({
  WirelessDeviceId: WirelessDeviceIdSchema,
}).configure({ ref: 'AssociateWirelessDeviceWithMulticastGroupRequest' })

export type AssociateWirelessDeviceWithMulticastGroupRequest =
  typeof AssociateWirelessDeviceWithMulticastGroupRequestSchema.infer

export const AssociateWirelessDeviceWithThingRequestSchema = type({
  ThingArn: type(ThingArnSchema).and(
    type('unknown').describe('The ARN of the thing to associate with the wireless device.'),
  ),
}).configure({ ref: 'AssociateWirelessDeviceWithThingRequest' })

export type AssociateWirelessDeviceWithThingRequest =
  typeof AssociateWirelessDeviceWithThingRequestSchema.infer

export const AssociateWirelessGatewayWithCertificateRequestSchema = type({
  IotCertificateId: type(IotCertificateIdSchema).and(
    type('unknown').describe('The ID of the certificate to associate with the wireless gateway.'),
  ),
}).configure({ ref: 'AssociateWirelessGatewayWithCertificateRequest' })

export type AssociateWirelessGatewayWithCertificateRequest =
  typeof AssociateWirelessGatewayWithCertificateRequestSchema.infer

export const AssociateWirelessGatewayWithThingRequestSchema = type({
  ThingArn: type(ThingArnSchema).and(
    type('unknown').describe('The ARN of the thing to associate with the wireless gateway.'),
  ),
}).configure({ ref: 'AssociateWirelessGatewayWithThingRequest' })

export type AssociateWirelessGatewayWithThingRequest =
  typeof AssociateWirelessGatewayWithThingRequestSchema.infer

export const CancelMulticastGroupSessionRequestSchema = type({}).configure({
  ref: 'CancelMulticastGroupSessionRequest',
})

export type CancelMulticastGroupSessionRequest =
  typeof CancelMulticastGroupSessionRequestSchema.infer

export const CellTowersSchema = type({
  'Gsm?': type(GsmListSchema).and(type('unknown').describe('GSM object information.')),
  'Wcdma?': type(WcdmaListSchema).and(type('unknown').describe('WCDMA object information.')),
  'Tdscdma?': type(TdscdmaListSchema).and(type('unknown').describe('TD-SCDMA object information.')),
  'Lte?': type(LteListSchema).and(type('unknown').describe('LTE object information.')),
  'Cdma?': type(CdmaListSchema).and(type('unknown').describe('CDMA object information.')),
})
  .describe('The cell towers that were used to perform the measurements.')
  .configure({ ref: 'CellTowers' })

export type CellTowers = typeof CellTowersSchema.infer

export const CreateDestinationRequestSchema = type({
  Name: type(DestinationNameSchema).and(type('unknown').describe('The name of the new resource.')),
  ExpressionType: type(ExpressionTypeSchema).and(
    type('unknown').describe('The type of value in <code>Expression</code>.'),
  ),
  Expression: type(ExpressionSchema).and(
    type('unknown').describe('The rule name or topic rule to send messages to.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the new resource.'),
  ),
  RoleArn: type(RoleArnSchema).and(
    type('unknown').describe('The ARN of the IAM Role that authorizes the destination.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tags to attach to the new destination. Tags are metadata that you can use to manage a resource.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
    ),
  ),
}).configure({ ref: 'CreateDestinationRequest' })

export type CreateDestinationRequest = typeof CreateDestinationRequestSchema.infer

export const SidewalkCreateDeviceProfileSchema = type({})
  .describe('Sidewalk object for creating a device profile.')
  .configure({ ref: 'SidewalkCreateDeviceProfile' })

export type SidewalkCreateDeviceProfile = typeof SidewalkCreateDeviceProfileSchema.infer

export const CreateDeviceProfileRequestSchema = type({
  'Name?': type(DeviceProfileNameSchema).and(
    type('unknown').describe('The name of the new resource.'),
  ),
  'LoRaWAN?': type(LoRaWANDeviceProfileSchema).and(
    type('unknown').describe('The device profile information to use to create the device profile.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tags to attach to the new device profile. Tags are metadata that you can use to manage a resource.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
    ),
  ),
  'Sidewalk?': type(SidewalkCreateDeviceProfileSchema).and(
    type('unknown').describe(
      'The Sidewalk-related information for creating the Sidewalk device profile.',
    ),
  ),
}).configure({ ref: 'CreateDeviceProfileRequest' })

export type CreateDeviceProfileRequest = typeof CreateDeviceProfileRequestSchema.infer

export const LoRaWANFuotaTaskSchema = type({ 'RfRegion?': SupportedRfRegionSchema })
  .describe('The LoRaWAN information used with a FUOTA task.')
  .configure({ ref: 'LoRaWANFuotaTask' })

export type LoRaWANFuotaTask = typeof LoRaWANFuotaTaskSchema.infer

export const CreateFuotaTaskRequestSchema = type({
  'Name?': FuotaTaskNameSchema,
  'Description?': DescriptionSchema,
  'ClientRequestToken?': ClientRequestTokenSchema,
  'LoRaWAN?': LoRaWANFuotaTaskSchema,
  FirmwareUpdateImage: FirmwareUpdateImageSchema,
  FirmwareUpdateRole: FirmwareUpdateRoleSchema,
  'Tags?': TagListSchema,
  'RedundancyPercent?': RedundancyPercentSchema,
  'FragmentSizeBytes?': FragmentSizeBytesSchema,
  'FragmentIntervalMS?': FragmentIntervalMSSchema,
}).configure({ ref: 'CreateFuotaTaskRequest' })

export type CreateFuotaTaskRequest = typeof CreateFuotaTaskRequestSchema.infer

export const LoRaWANMulticastSchema = type({
  'RfRegion?': SupportedRfRegionSchema,
  'DlClass?': DlClassSchema,
})
  .describe('The LoRaWAN information that is to be used with the multicast group.')
  .configure({ ref: 'LoRaWANMulticast' })

export type LoRaWANMulticast = typeof LoRaWANMulticastSchema.infer

export const CreateMulticastGroupRequestSchema = type({
  'Name?': MulticastGroupNameSchema,
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the multicast group.'),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
    ),
  ),
  LoRaWAN: LoRaWANMulticastSchema,
  'Tags?': TagListSchema,
}).configure({ ref: 'CreateMulticastGroupRequest' })

export type CreateMulticastGroupRequest = typeof CreateMulticastGroupRequestSchema.infer

export const CreateNetworkAnalyzerConfigurationRequestSchema = type({
  Name: NetworkAnalyzerConfigurationNameSchema,
  'TraceContent?': TraceContentSchema,
  'WirelessDevices?': type(WirelessDeviceListSchema).and(
    type('unknown').describe(
      'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
    ),
  ),
  'WirelessGateways?': type(WirelessGatewayListSchema).and(
    type('unknown').describe(
      'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
    ),
  ),
  'Description?': DescriptionSchema,
  'Tags?': TagListSchema,
  'ClientRequestToken?': ClientRequestTokenSchema,
}).configure({ ref: 'CreateNetworkAnalyzerConfigurationRequest' })

export type CreateNetworkAnalyzerConfigurationRequest =
  typeof CreateNetworkAnalyzerConfigurationRequestSchema.infer

export const LoRaWANServiceProfileSchema = type({
  'AddGwMetadata?': type(AddGwMetadataSchema).and(
    type('unknown').describe('The AddGWMetaData value.'),
  ),
  'DrMin?': type(DrMinBoxSchema).and(type('unknown').describe('The DrMin value.')),
  'DrMax?': type(DrMaxBoxSchema).and(type('unknown').describe('The DrMax value.')),
  'PrAllowed?': type(PrAllowedSchema).and(
    type('unknown').describe(
      'The PRAllowed value that describes whether passive roaming is allowed.',
    ),
  ),
  'RaAllowed?': type(RaAllowedSchema).and(
    type('unknown').describe(
      'The RAAllowed value that describes whether roaming activation is allowed.',
    ),
  ),
})
  .describe('LoRaWANServiceProfile object.')
  .configure({ ref: 'LoRaWANServiceProfile' })

export type LoRaWANServiceProfile = typeof LoRaWANServiceProfileSchema.infer

export const CreateServiceProfileRequestSchema = type({
  'Name?': type(ServiceProfileNameSchema).and(
    type('unknown').describe('The name of the new resource.'),
  ),
  'LoRaWAN?': type(LoRaWANServiceProfileSchema).and(
    type('unknown').describe(
      'The service profile information to use to create the service profile.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tags to attach to the new service profile. Tags are metadata that you can use to manage a resource.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
    ),
  ),
}).configure({ ref: 'CreateServiceProfileRequest' })

export type CreateServiceProfileRequest = typeof CreateServiceProfileRequestSchema.infer

export const SidewalkCreateWirelessDeviceSchema = type({
  'DeviceProfileId?': type(DeviceProfileIdSchema).and(
    type('unknown').describe('The ID of the Sidewalk device profile.'),
  ),
})
  .describe('Sidewalk object for creating a wireless device.')
  .configure({ ref: 'SidewalkCreateWirelessDevice' })

export type SidewalkCreateWirelessDevice = typeof SidewalkCreateWirelessDeviceSchema.infer

export const CreateWirelessDeviceRequestSchema = type({
  Type: type(WirelessDeviceTypeSchema).and(type('unknown').describe('The wireless device type.')),
  'Name?': type(WirelessDeviceNameSchema).and(
    type('unknown').describe('The name of the new resource.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the new resource.'),
  ),
  DestinationName: type(DestinationNameSchema).and(
    type('unknown').describe('The name of the destination to assign to the new wireless device.'),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
    ),
  ),
  'LoRaWAN?': type(LoRaWANDeviceSchema).and(
    type('unknown').describe(
      'The device configuration information to use to create the wireless device.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tags to attach to the new wireless device. Tags are metadata that you can use to manage a resource.',
    ),
  ),
  'Positioning?': type(PositioningConfigStatusSchema).and(
    type('unknown').describe(
      'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
    ),
  ),
  'Sidewalk?': type(SidewalkCreateWirelessDeviceSchema).and(
    type('unknown').describe(
      'The device configuration information to use to create the Sidewalk device.',
    ),
  ),
}).configure({ ref: 'CreateWirelessDeviceRequest' })

export type CreateWirelessDeviceRequest = typeof CreateWirelessDeviceRequestSchema.infer

export const CreateWirelessGatewayRequestSchema = type({
  'Name?': type(WirelessGatewayNameSchema).and(
    type('unknown').describe('The name of the new resource.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the new resource.'),
  ),
  LoRaWAN: type(LoRaWANGatewaySchema).and(
    type('unknown').describe(
      'The gateway configuration information to use to create the wireless gateway.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tags to attach to the new wireless gateway. Tags are metadata that you can use to manage a resource.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
    ),
  ),
}).configure({ ref: 'CreateWirelessGatewayRequest' })

export type CreateWirelessGatewayRequest = typeof CreateWirelessGatewayRequestSchema.infer

export const CreateWirelessGatewayTaskDefinitionRequestSchema = type({
  AutoCreateTasks: type(AutoCreateTasksSchema).and(
    type('unknown').describe(
      'Whether to automatically create tasks using this task definition for all gateways with the specified current version. If <code>false</code>, the task must me created by calling <code>CreateWirelessGatewayTask</code>.',
    ),
  ),
  'Name?': type(WirelessGatewayTaskNameSchema).and(
    type('unknown').describe('The name of the new resource.'),
  ),
  'Update?': type(UpdateWirelessGatewayTaskCreateSchema).and(
    type('unknown').describe('Information about the gateways to update.'),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tags to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
    ),
  ),
}).configure({ ref: 'CreateWirelessGatewayTaskDefinitionRequest' })

export type CreateWirelessGatewayTaskDefinitionRequest =
  typeof CreateWirelessGatewayTaskDefinitionRequestSchema.infer

export const CreateWirelessGatewayTaskRequestSchema = type({
  WirelessGatewayTaskDefinitionId: type(WirelessGatewayTaskDefinitionIdSchema).and(
    type('unknown').describe('The ID of the WirelessGatewayTaskDefinition.'),
  ),
}).configure({ ref: 'CreateWirelessGatewayTaskRequest' })

export type CreateWirelessGatewayTaskRequest = typeof CreateWirelessGatewayTaskRequestSchema.infer

export const CreationDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'CreationDate' })

export type CreationDate = typeof CreationDateSchema.infer

export const DeleteDestinationRequestSchema = type({}).configure({
  ref: 'DeleteDestinationRequest',
})

export type DeleteDestinationRequest = typeof DeleteDestinationRequestSchema.infer

export const DeleteDeviceProfileRequestSchema = type({}).configure({
  ref: 'DeleteDeviceProfileRequest',
})

export type DeleteDeviceProfileRequest = typeof DeleteDeviceProfileRequestSchema.infer

export const DeleteFuotaTaskRequestSchema = type({}).configure({ ref: 'DeleteFuotaTaskRequest' })

export type DeleteFuotaTaskRequest = typeof DeleteFuotaTaskRequestSchema.infer

export const DeleteMulticastGroupRequestSchema = type({}).configure({
  ref: 'DeleteMulticastGroupRequest',
})

export type DeleteMulticastGroupRequest = typeof DeleteMulticastGroupRequestSchema.infer

export const DeleteNetworkAnalyzerConfigurationRequestSchema = type({}).configure({
  ref: 'DeleteNetworkAnalyzerConfigurationRequest',
})

export type DeleteNetworkAnalyzerConfigurationRequest =
  typeof DeleteNetworkAnalyzerConfigurationRequestSchema.infer

export const DeleteQueuedMessagesRequestSchema = type({}).configure({
  ref: 'DeleteQueuedMessagesRequest',
})

export type DeleteQueuedMessagesRequest = typeof DeleteQueuedMessagesRequestSchema.infer

export const DeleteServiceProfileRequestSchema = type({}).configure({
  ref: 'DeleteServiceProfileRequest',
})

export type DeleteServiceProfileRequest = typeof DeleteServiceProfileRequestSchema.infer

export const DeleteWirelessDeviceImportTaskRequestSchema = type({}).configure({
  ref: 'DeleteWirelessDeviceImportTaskRequest',
})

export type DeleteWirelessDeviceImportTaskRequest =
  typeof DeleteWirelessDeviceImportTaskRequestSchema.infer

export const DeleteWirelessDeviceRequestSchema = type({}).configure({
  ref: 'DeleteWirelessDeviceRequest',
})

export type DeleteWirelessDeviceRequest = typeof DeleteWirelessDeviceRequestSchema.infer

export const DeleteWirelessGatewayRequestSchema = type({}).configure({
  ref: 'DeleteWirelessGatewayRequest',
})

export type DeleteWirelessGatewayRequest = typeof DeleteWirelessGatewayRequestSchema.infer

export const DeleteWirelessGatewayTaskDefinitionRequestSchema = type({}).configure({
  ref: 'DeleteWirelessGatewayTaskDefinitionRequest',
})

export type DeleteWirelessGatewayTaskDefinitionRequest =
  typeof DeleteWirelessGatewayTaskDefinitionRequestSchema.infer

export const DeleteWirelessGatewayTaskRequestSchema = type({}).configure({
  ref: 'DeleteWirelessGatewayTaskRequest',
})

export type DeleteWirelessGatewayTaskRequest = typeof DeleteWirelessGatewayTaskRequestSchema.infer

export const DeregisterWirelessDeviceRequestSchema = type({}).configure({
  ref: 'DeregisterWirelessDeviceRequest',
})

export type DeregisterWirelessDeviceRequest = typeof DeregisterWirelessDeviceRequestSchema.infer

export const DeviceNameSchema = type('string').configure({ ref: 'DeviceName' })

export type DeviceName = typeof DeviceNameSchema.infer

export const DeviceProfileTypeSchema = type("'Sidewalk' | 'LoRaWAN'").configure({
  ref: 'DeviceProfileType',
})

export type DeviceProfileType = typeof DeviceProfileTypeSchema.infer

export const PartnerAccountIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'PartnerAccountId' })

export type PartnerAccountId = typeof PartnerAccountIdSchema.infer

export const PartnerTypeSchema = type("'Sidewalk'").configure({ ref: 'PartnerType' })

export type PartnerType = typeof PartnerTypeSchema.infer

export const DisassociateAwsAccountFromPartnerAccountRequestSchema = type({}).configure({
  ref: 'DisassociateAwsAccountFromPartnerAccountRequest',
})

export type DisassociateAwsAccountFromPartnerAccountRequest =
  typeof DisassociateAwsAccountFromPartnerAccountRequestSchema.infer

export const DisassociateMulticastGroupFromFuotaTaskRequestSchema = type({}).configure({
  ref: 'DisassociateMulticastGroupFromFuotaTaskRequest',
})

export type DisassociateMulticastGroupFromFuotaTaskRequest =
  typeof DisassociateMulticastGroupFromFuotaTaskRequestSchema.infer

export const DisassociateWirelessDeviceFromFuotaTaskRequestSchema = type({}).configure({
  ref: 'DisassociateWirelessDeviceFromFuotaTaskRequest',
})

export type DisassociateWirelessDeviceFromFuotaTaskRequest =
  typeof DisassociateWirelessDeviceFromFuotaTaskRequestSchema.infer

export const DisassociateWirelessDeviceFromMulticastGroupRequestSchema = type({}).configure({
  ref: 'DisassociateWirelessDeviceFromMulticastGroupRequest',
})

export type DisassociateWirelessDeviceFromMulticastGroupRequest =
  typeof DisassociateWirelessDeviceFromMulticastGroupRequestSchema.infer

export const DisassociateWirelessDeviceFromThingRequestSchema = type({}).configure({
  ref: 'DisassociateWirelessDeviceFromThingRequest',
})

export type DisassociateWirelessDeviceFromThingRequest =
  typeof DisassociateWirelessDeviceFromThingRequestSchema.infer

export const DisassociateWirelessGatewayFromCertificateRequestSchema = type({}).configure({
  ref: 'DisassociateWirelessGatewayFromCertificateRequest',
})

export type DisassociateWirelessGatewayFromCertificateRequest =
  typeof DisassociateWirelessGatewayFromCertificateRequestSchema.infer

export const DisassociateWirelessGatewayFromThingRequestSchema = type({}).configure({
  ref: 'DisassociateWirelessGatewayFromThingRequest',
})

export type DisassociateWirelessGatewayFromThingRequest =
  typeof DisassociateWirelessGatewayFromThingRequestSchema.infer

export const EventNotificationResourceTypeSchema = type(
  "'SidewalkAccount' | 'WirelessDevice' | 'WirelessGateway'",
).configure({ ref: 'EventNotificationResourceType' })

export type EventNotificationResourceType = typeof EventNotificationResourceTypeSchema.infer

export const GetDestinationRequestSchema = type({}).configure({ ref: 'GetDestinationRequest' })

export type GetDestinationRequest = typeof GetDestinationRequestSchema.infer

export const GetDeviceProfileRequestSchema = type({}).configure({ ref: 'GetDeviceProfileRequest' })

export type GetDeviceProfileRequest = typeof GetDeviceProfileRequestSchema.infer

export const GetEventConfigurationByResourceTypesRequestSchema = type({}).configure({
  ref: 'GetEventConfigurationByResourceTypesRequest',
})

export type GetEventConfigurationByResourceTypesRequest =
  typeof GetEventConfigurationByResourceTypesRequestSchema.infer

export const GetFuotaTaskRequestSchema = type({}).configure({ ref: 'GetFuotaTaskRequest' })

export type GetFuotaTaskRequest = typeof GetFuotaTaskRequestSchema.infer

export const GetLogLevelsByResourceTypesRequestSchema = type({}).configure({
  ref: 'GetLogLevelsByResourceTypesRequest',
})

export type GetLogLevelsByResourceTypesRequest =
  typeof GetLogLevelsByResourceTypesRequestSchema.infer

export const GetMulticastGroupRequestSchema = type({}).configure({
  ref: 'GetMulticastGroupRequest',
})

export type GetMulticastGroupRequest = typeof GetMulticastGroupRequestSchema.infer

export const GetMulticastGroupSessionRequestSchema = type({}).configure({
  ref: 'GetMulticastGroupSessionRequest',
})

export type GetMulticastGroupSessionRequest = typeof GetMulticastGroupSessionRequestSchema.infer

export const GetNetworkAnalyzerConfigurationRequestSchema = type({}).configure({
  ref: 'GetNetworkAnalyzerConfigurationRequest',
})

export type GetNetworkAnalyzerConfigurationRequest =
  typeof GetNetworkAnalyzerConfigurationRequestSchema.infer

export const GetPartnerAccountRequestSchema = type({}).configure({
  ref: 'GetPartnerAccountRequest',
})

export type GetPartnerAccountRequest = typeof GetPartnerAccountRequestSchema.infer

export const GetPositionConfigurationRequestSchema = type({})
  .describe('This operation is no longer supported.')
  .configure({ ref: 'GetPositionConfigurationRequest' })

export type GetPositionConfigurationRequest = typeof GetPositionConfigurationRequestSchema.infer

export const WiFiAccessPointsSchema = type(WiFiAccessPointSchema)
  .array()
  .configure({ ref: 'WiFiAccessPoints' })

export type WiFiAccessPoints = typeof WiFiAccessPointsSchema.infer

export const IpSchema = type({
  IpAddress: type(IPAddressSchema).and(type('unknown').describe('IP address information.')),
})
  .describe('IP address used for resolving device location.')
  .configure({ ref: 'Ip' })

export type Ip = typeof IpSchema.infer

export const GnssSchema = type({
  Payload: type(GnssNavSchema).and(
    type('unknown').describe(
      'Payload that contains the GNSS scan result, or NAV message, in hexadecimal notation.',
    ),
  ),
  'CaptureTime?': type(GPSTSchema).and(
    type('unknown').describe(
      'Optional parameter that gives an estimate of the time when the GNSS scan information is taken, in seconds GPS time (GPST). If capture time is not specified, the local server time is used.',
    ),
  ),
  'CaptureTimeAccuracy?': type(CaptureTimeAccuracySchema).and(
    type('unknown').describe(
      'Optional value that gives the capture time estimate accuracy, in seconds. If capture time accuracy is not specified, default value of 300 is used.',
    ),
  ),
  'AssistPosition?': type(AssistPositionSchema).and(
    type('unknown').describe(
      'Optional assistance position information, specified using latitude and longitude values in degrees. The coordinates are inside the WGS84 reference frame.',
    ),
  ),
  'AssistAltitude?': type(CoordinateSchema).and(
    type('unknown').describe(
      'Optional assistance altitude, which is the altitude of the device at capture time, specified in meters above the WGS84 reference ellipsoid.',
    ),
  ),
  'Use2DSolver?': type(Use2DSolverSchema).and(
    type('unknown').describe(
      'Optional parameter that forces 2D solve, which modifies the positioning algorithm to a 2D solution problem. When this parameter is specified, the assistance altitude should have an accuracy of at least 10 meters.',
    ),
  ),
})
  .describe('Global navigation satellite system (GNSS) object used for positioning.')
  .configure({ ref: 'Gnss' })

export type Gnss = typeof GnssSchema.infer

export const GetPositionEstimateRequestSchema = type({
  'WiFiAccessPoints?': type(WiFiAccessPointsSchema).and(
    type('unknown').describe(
      "Retrieves an estimated device position by resolving WLAN measurement data. The position is resolved using HERE's Wi-Fi based solver.",
    ),
  ),
  'CellTowers?': type(CellTowersSchema).and(
    type('unknown').describe(
      "Retrieves an estimated device position by resolving measurement data from cellular radio towers. The position is resolved using HERE's cellular-based solver.",
    ),
  ),
  'Ip?': type(IpSchema).and(
    type('unknown').describe(
      "Retrieves an estimated device position by resolving the IP address information from the device. The position is resolved using MaxMind's IP-based solver.",
    ),
  ),
  'Gnss?': type(GnssSchema).and(
    type('unknown').describe(
      'Retrieves an estimated device position by resolving the global navigation satellite system (GNSS) scan data. The position is resolved using the GNSS solver powered by LoRa Cloud.',
    ),
  ),
  'Timestamp?': type(CreationDateSchema).and(
    type('unknown').describe(
      'Optional information that specifies the time when the position information will be resolved. It uses the Unix timestamp format. If not specified, the time at which the request was received will be used.',
    ),
  ),
}).configure({ ref: 'GetPositionEstimateRequest' })

export type GetPositionEstimateRequest = typeof GetPositionEstimateRequestSchema.infer

export const GetPositionRequestSchema = type({})
  .describe('This operation is no longer supported.')
  .configure({ ref: 'GetPositionRequest' })

export type GetPositionRequest = typeof GetPositionRequestSchema.infer

export const GetResourceEventConfigurationRequestSchema = type({}).configure({
  ref: 'GetResourceEventConfigurationRequest',
})

export type GetResourceEventConfigurationRequest =
  typeof GetResourceEventConfigurationRequestSchema.infer

export const ResourceIdentifierSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe(
    'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
  )
  .configure({ ref: 'ResourceIdentifier' })

export type ResourceIdentifier = typeof ResourceIdentifierSchema.infer

export const ResourceTypeSchema = type('string').configure({ ref: 'ResourceType' })

export type ResourceType = typeof ResourceTypeSchema.infer

export const GetResourceLogLevelRequestSchema = type({}).configure({
  ref: 'GetResourceLogLevelRequest',
})

export type GetResourceLogLevelRequest = typeof GetResourceLogLevelRequestSchema.infer

export const GetResourcePositionRequestSchema = type({}).configure({
  ref: 'GetResourcePositionRequest',
})

export type GetResourcePositionRequest = typeof GetResourcePositionRequestSchema.infer

export const GetServiceEndpointRequestSchema = type({}).configure({
  ref: 'GetServiceEndpointRequest',
})

export type GetServiceEndpointRequest = typeof GetServiceEndpointRequestSchema.infer

export const GetServiceProfileRequestSchema = type({}).configure({
  ref: 'GetServiceProfileRequest',
})

export type GetServiceProfileRequest = typeof GetServiceProfileRequestSchema.infer

export const GetWirelessDeviceImportTaskRequestSchema = type({}).configure({
  ref: 'GetWirelessDeviceImportTaskRequest',
})

export type GetWirelessDeviceImportTaskRequest =
  typeof GetWirelessDeviceImportTaskRequestSchema.infer

export const WirelessDeviceIdTypeSchema = type(
  "'WirelessDeviceId' | 'DevEui' | 'ThingName' | 'SidewalkManufacturingSn'",
).configure({ ref: 'WirelessDeviceIdType' })

export type WirelessDeviceIdType = typeof WirelessDeviceIdTypeSchema.infer

export const GetWirelessDeviceRequestSchema = type({}).configure({
  ref: 'GetWirelessDeviceRequest',
})

export type GetWirelessDeviceRequest = typeof GetWirelessDeviceRequestSchema.infer

export const GetWirelessDeviceStatisticsRequestSchema = type({}).configure({
  ref: 'GetWirelessDeviceStatisticsRequest',
})

export type GetWirelessDeviceStatisticsRequest =
  typeof GetWirelessDeviceStatisticsRequestSchema.infer

export const GetWirelessGatewayCertificateRequestSchema = type({}).configure({
  ref: 'GetWirelessGatewayCertificateRequest',
})

export type GetWirelessGatewayCertificateRequest =
  typeof GetWirelessGatewayCertificateRequestSchema.infer

export const GetWirelessGatewayFirmwareInformationRequestSchema = type({}).configure({
  ref: 'GetWirelessGatewayFirmwareInformationRequest',
})

export type GetWirelessGatewayFirmwareInformationRequest =
  typeof GetWirelessGatewayFirmwareInformationRequestSchema.infer

export const WirelessGatewayIdTypeSchema = type(
  "'GatewayEui' | 'WirelessGatewayId' | 'ThingName'",
).configure({ ref: 'WirelessGatewayIdType' })

export type WirelessGatewayIdType = typeof WirelessGatewayIdTypeSchema.infer

export const GetWirelessGatewayRequestSchema = type({}).configure({
  ref: 'GetWirelessGatewayRequest',
})

export type GetWirelessGatewayRequest = typeof GetWirelessGatewayRequestSchema.infer

export const GetWirelessGatewayStatisticsRequestSchema = type({}).configure({
  ref: 'GetWirelessGatewayStatisticsRequest',
})

export type GetWirelessGatewayStatisticsRequest =
  typeof GetWirelessGatewayStatisticsRequestSchema.infer

export const GetWirelessGatewayTaskDefinitionRequestSchema = type({}).configure({
  ref: 'GetWirelessGatewayTaskDefinitionRequest',
})

export type GetWirelessGatewayTaskDefinitionRequest =
  typeof GetWirelessGatewayTaskDefinitionRequestSchema.infer

export const GetWirelessGatewayTaskRequestSchema = type({}).configure({
  ref: 'GetWirelessGatewayTaskRequest',
})

export type GetWirelessGatewayTaskRequest = typeof GetWirelessGatewayTaskRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 0 & number.integer <= 250')
  .describe('The maximum number of results to return in this operation.')
  .configure({ ref: 'MaxResults' })

export type MaxResults = typeof MaxResultsSchema.infer

export const ListDestinationsRequestSchema = type({}).configure({ ref: 'ListDestinationsRequest' })

export type ListDestinationsRequest = typeof ListDestinationsRequestSchema.infer

export const ListDeviceProfilesRequestSchema = type({}).configure({
  ref: 'ListDeviceProfilesRequest',
})

export type ListDeviceProfilesRequest = typeof ListDeviceProfilesRequestSchema.infer

export const ListDevicesForWirelessDeviceImportTaskRequestSchema = type({}).configure({
  ref: 'ListDevicesForWirelessDeviceImportTaskRequest',
})

export type ListDevicesForWirelessDeviceImportTaskRequest =
  typeof ListDevicesForWirelessDeviceImportTaskRequestSchema.infer

export const ListEventConfigurationsRequestSchema = type({}).configure({
  ref: 'ListEventConfigurationsRequest',
})

export type ListEventConfigurationsRequest = typeof ListEventConfigurationsRequestSchema.infer

export const ListFuotaTasksRequestSchema = type({}).configure({ ref: 'ListFuotaTasksRequest' })

export type ListFuotaTasksRequest = typeof ListFuotaTasksRequestSchema.infer

export const ListMulticastGroupsByFuotaTaskRequestSchema = type({}).configure({
  ref: 'ListMulticastGroupsByFuotaTaskRequest',
})

export type ListMulticastGroupsByFuotaTaskRequest =
  typeof ListMulticastGroupsByFuotaTaskRequestSchema.infer

export const ListMulticastGroupsRequestSchema = type({}).configure({
  ref: 'ListMulticastGroupsRequest',
})

export type ListMulticastGroupsRequest = typeof ListMulticastGroupsRequestSchema.infer

export const ListNetworkAnalyzerConfigurationsRequestSchema = type({}).configure({
  ref: 'ListNetworkAnalyzerConfigurationsRequest',
})

export type ListNetworkAnalyzerConfigurationsRequest =
  typeof ListNetworkAnalyzerConfigurationsRequestSchema.infer

export const ListPartnerAccountsRequestSchema = type({}).configure({
  ref: 'ListPartnerAccountsRequest',
})

export type ListPartnerAccountsRequest = typeof ListPartnerAccountsRequestSchema.infer

export const ListPositionConfigurationsRequestSchema = type({})
  .describe('This operation is no longer supported.')
  .configure({ ref: 'ListPositionConfigurationsRequest' })

export type ListPositionConfigurationsRequest = typeof ListPositionConfigurationsRequestSchema.infer

export const ListQueuedMessagesRequestSchema = type({}).configure({
  ref: 'ListQueuedMessagesRequest',
})

export type ListQueuedMessagesRequest = typeof ListQueuedMessagesRequestSchema.infer

export const ListServiceProfilesRequestSchema = type({}).configure({
  ref: 'ListServiceProfilesRequest',
})

export type ListServiceProfilesRequest = typeof ListServiceProfilesRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ListWirelessDeviceImportTasksRequestSchema = type({}).configure({
  ref: 'ListWirelessDeviceImportTasksRequest',
})

export type ListWirelessDeviceImportTasksRequest =
  typeof ListWirelessDeviceImportTasksRequestSchema.infer

export const ListWirelessDevicesRequestSchema = type({}).configure({
  ref: 'ListWirelessDevicesRequest',
})

export type ListWirelessDevicesRequest = typeof ListWirelessDevicesRequestSchema.infer

export const WirelessGatewayTaskDefinitionTypeSchema = type("'UPDATE'").configure({
  ref: 'WirelessGatewayTaskDefinitionType',
})

export type WirelessGatewayTaskDefinitionType = typeof WirelessGatewayTaskDefinitionTypeSchema.infer

export const ListWirelessGatewayTaskDefinitionsRequestSchema = type({}).configure({
  ref: 'ListWirelessGatewayTaskDefinitionsRequest',
})

export type ListWirelessGatewayTaskDefinitionsRequest =
  typeof ListWirelessGatewayTaskDefinitionsRequestSchema.infer

export const ListWirelessGatewaysRequestSchema = type({}).configure({
  ref: 'ListWirelessGatewaysRequest',
})

export type ListWirelessGatewaysRequest = typeof ListWirelessGatewaysRequestSchema.infer

export const LoRaWANStartFuotaTaskSchema = type({ 'StartTime?': StartTimeSchema })
  .describe('The LoRaWAN information used to start a FUOTA task.')
  .configure({ ref: 'LoRaWANStartFuotaTask' })

export type LoRaWANStartFuotaTask = typeof LoRaWANStartFuotaTaskSchema.infer

export const LoRaWANUpdateDeviceSchema = type({
  'DeviceProfileId?': type(DeviceProfileIdSchema).and(
    type('unknown').describe('The ID of the device profile for the wireless device.'),
  ),
  'ServiceProfileId?': type(ServiceProfileIdSchema).and(
    type('unknown').describe('The ID of the service profile.'),
  ),
  'AbpV1_1?': type(UpdateAbpV11Schema).and(
    type('unknown').describe('ABP device object for update APIs for v1.1'),
  ),
  'AbpV1_0_x?': type(UpdateAbpV10XSchema).and(
    type('unknown').describe('ABP device object for update APIs for v1.0.x'),
  ),
  'FPorts?': type(UpdateFPortsSchema).and(
    type('unknown').describe('FPorts object for the positioning information of the device.'),
  ),
})
  .describe('LoRaWAN object for update functions.')
  .configure({ ref: 'LoRaWANUpdateDevice' })

export type LoRaWANUpdateDevice = typeof LoRaWANUpdateDeviceSchema.infer

export const MulticastWirelessMetadataSchema = type({ 'LoRaWAN?': LoRaWANMulticastMetadataSchema })
  .describe('Wireless metadata that is to be sent to multicast group.')
  .configure({ ref: 'MulticastWirelessMetadata' })

export type MulticastWirelessMetadata = typeof MulticastWirelessMetadataSchema.infer

export const PayloadDataSchema = type('string')
  .and(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe('The binary to be sent to the end device, encoded in base64.')
  .configure({ ref: 'PayloadData' })

export type PayloadData = typeof PayloadDataSchema.infer

export const PositionSolverConfigurationsSchema = type({
  'SemtechGnss?': type(SemtechGnssConfigurationSchema).and(
    type('unknown').describe('The Semtech GNSS solver configuration object.'),
  ),
})
  .describe('The wrapper for position solver configurations.')
  .configure({ ref: 'PositionSolverConfigurations' })

export type PositionSolverConfigurations = typeof PositionSolverConfigurationsSchema.infer

export const PutPositionConfigurationRequestSchema = type({
  'Solvers?': type(PositionSolverConfigurationsSchema).and(
    type('unknown').describe(
      'The positioning solvers used to update the position configuration of the resource.',
    ),
  ),
  'Destination?': type(DestinationNameSchema).and(
    type('unknown').describe(
      "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
    ),
  ),
})
  .describe('This operation is no longer supported.')
  .configure({ ref: 'PutPositionConfigurationRequest' })

export type PutPositionConfigurationRequest = typeof PutPositionConfigurationRequestSchema.infer

export const PutResourceLogLevelRequestSchema = type({ LogLevel: LogLevelSchema }).configure({
  ref: 'PutResourceLogLevelRequest',
})

export type PutResourceLogLevelRequest = typeof PutResourceLogLevelRequestSchema.infer

export const QueryStringSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .describe(
    'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
  )
  .configure({ ref: 'QueryString' })

export type QueryString = typeof QueryStringSchema.infer

export const ResetAllResourceLogLevelsRequestSchema = type({}).configure({
  ref: 'ResetAllResourceLogLevelsRequest',
})

export type ResetAllResourceLogLevelsRequest = typeof ResetAllResourceLogLevelsRequestSchema.infer

export const ResetResourceLogLevelRequestSchema = type({}).configure({
  ref: 'ResetResourceLogLevelRequest',
})

export type ResetResourceLogLevelRequest = typeof ResetResourceLogLevelRequestSchema.infer

export const SendDataToMulticastGroupRequestSchema = type({
  PayloadData: PayloadDataSchema,
  WirelessMetadata: MulticastWirelessMetadataSchema,
}).configure({ ref: 'SendDataToMulticastGroupRequest' })

export type SendDataToMulticastGroupRequest = typeof SendDataToMulticastGroupRequestSchema.infer

export const WirelessMetadataSchema = type({
  'LoRaWAN?': type(LoRaWANSendDataToDeviceSchema).and(
    type('unknown').describe('LoRaWAN device info.'),
  ),
  'Sidewalk?': type(SidewalkSendDataToDeviceSchema).and(
    type('unknown').describe('The Sidewalk account credentials.'),
  ),
})
  .describe('WirelessMetadata object.')
  .configure({ ref: 'WirelessMetadata' })

export type WirelessMetadata = typeof WirelessMetadataSchema.infer

export const SendDataToWirelessDeviceRequestSchema = type({
  TransmitMode: type(TransmitModeSchema).and(
    type('unknown').describe(
      'The transmit mode to use to send data to the wireless device. Can be: <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
    ),
  ),
  PayloadData: PayloadDataSchema,
  'WirelessMetadata?': type(WirelessMetadataSchema).and(
    type('unknown').describe('Metadata about the message request.'),
  ),
}).configure({ ref: 'SendDataToWirelessDeviceRequest' })

export type SendDataToWirelessDeviceRequest = typeof SendDataToWirelessDeviceRequestSchema.infer

export const SidewalkSingleStartImportInfoSchema = type({
  'SidewalkManufacturingSn?': type(SidewalkManufacturingSnSchema).and(
    type('unknown').describe(
      'The Sidewalk manufacturing serial number (SMSN) of the device added to the import task.',
    ),
  ),
})
  .describe('Information about an import task created for an individual Sidewalk device.')
  .configure({ ref: 'SidewalkSingleStartImportInfo' })

export type SidewalkSingleStartImportInfo = typeof SidewalkSingleStartImportInfoSchema.infer

export const SidewalkStartImportInfoSchema = type({
  'DeviceCreationFile?': type(DeviceCreationFileSchema).and(
    type('unknown').describe(
      "The CSV file contained in an S3 bucket that's used for adding devices to an import task.",
    ),
  ),
  'Role?': type(RoleSchema).and(
    type('unknown').describe(
      'The IAM role that allows AWS IoT Wireless to access the CSV file in the S3 bucket.',
    ),
  ),
})
  .describe('Information about an import task created for bulk provisioning.')
  .configure({ ref: 'SidewalkStartImportInfo' })

export type SidewalkStartImportInfo = typeof SidewalkStartImportInfoSchema.infer

export const SidewalkUpdateAccountSchema = type({
  'AppServerPrivateKey?': type(AppServerPrivateKeySchema).and(
    type('unknown').describe('The new Sidewalk application server private key.'),
  ),
})
  .describe('Sidewalk update.')
  .configure({ ref: 'SidewalkUpdateAccount' })

export type SidewalkUpdateAccount = typeof SidewalkUpdateAccountSchema.infer

export const SidewalkUpdateImportInfoSchema = type({
  'DeviceCreationFile?': type(DeviceCreationFileSchema).and(
    type('unknown').describe(
      "The CSV file contained in an S3 bucket that's used for appending devices to an existing import task.",
    ),
  ),
})
  .describe('Sidewalk object information for updating an import task.')
  .configure({ ref: 'SidewalkUpdateImportInfo' })

export type SidewalkUpdateImportInfo = typeof SidewalkUpdateImportInfoSchema.infer

export const StartBulkAssociateWirelessDeviceWithMulticastGroupRequestSchema = type({
  'QueryString?': QueryStringSchema,
  'Tags?': TagListSchema,
}).configure({ ref: 'StartBulkAssociateWirelessDeviceWithMulticastGroupRequest' })

export type StartBulkAssociateWirelessDeviceWithMulticastGroupRequest =
  typeof StartBulkAssociateWirelessDeviceWithMulticastGroupRequestSchema.infer

export const StartBulkDisassociateWirelessDeviceFromMulticastGroupRequestSchema = type({
  'QueryString?': QueryStringSchema,
  'Tags?': TagListSchema,
}).configure({ ref: 'StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest' })

export type StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest =
  typeof StartBulkDisassociateWirelessDeviceFromMulticastGroupRequestSchema.infer

export const StartFuotaTaskRequestSchema = type({
  'LoRaWAN?': LoRaWANStartFuotaTaskSchema,
}).configure({ ref: 'StartFuotaTaskRequest' })

export type StartFuotaTaskRequest = typeof StartFuotaTaskRequestSchema.infer

export const StartMulticastGroupSessionRequestSchema = type({
  LoRaWAN: LoRaWANMulticastSessionSchema,
}).configure({ ref: 'StartMulticastGroupSessionRequest' })

export type StartMulticastGroupSessionRequest = typeof StartMulticastGroupSessionRequestSchema.infer

export const StartSingleWirelessDeviceImportTaskRequestSchema = type({
  DestinationName: type(DestinationNameSchema).and(
    type('unknown').describe(
      'The name of the Sidewalk destination that describes the IoT rule to route messages from the device in the import task that will be onboarded to AWS IoT Wireless.',
    ),
  ),
  'ClientRequestToken?': ClientRequestTokenSchema,
  'DeviceName?': type(DeviceNameSchema).and(
    type('unknown').describe(
      'The name of the wireless device for which an import task is being started.',
    ),
  ),
  'Tags?': TagListSchema,
  Sidewalk: type(SidewalkSingleStartImportInfoSchema).and(
    type('unknown').describe(
      'The Sidewalk-related parameters for importing a single wireless device.',
    ),
  ),
}).configure({ ref: 'StartSingleWirelessDeviceImportTaskRequest' })

export type StartSingleWirelessDeviceImportTaskRequest =
  typeof StartSingleWirelessDeviceImportTaskRequestSchema.infer

export const StartWirelessDeviceImportTaskRequestSchema = type({
  DestinationName: type(DestinationNameSchema).and(
    type('unknown').describe(
      'The name of the Sidewalk destination that describes the IoT rule to route messages from the devices in the import task that are onboarded to AWS IoT Wireless.',
    ),
  ),
  'ClientRequestToken?': ClientRequestTokenSchema,
  'Tags?': TagListSchema,
  Sidewalk: type(SidewalkStartImportInfoSchema).and(
    type('unknown').describe(
      'The Sidewalk-related parameters for importing wireless devices that need to be provisioned in bulk.',
    ),
  ),
}).configure({ ref: 'StartWirelessDeviceImportTaskRequest' })

export type StartWirelessDeviceImportTaskRequest =
  typeof StartWirelessDeviceImportTaskRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array())
  .and(type('0 <= unknown[] <= 200'))
  .configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'Adds to or modifies the tags of the given resource. Tags are metadata that you can use to manage a resource.',
    ),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const TestWirelessDeviceRequestSchema = type({}).configure({
  ref: 'TestWirelessDeviceRequest',
})

export type TestWirelessDeviceRequest = typeof TestWirelessDeviceRequestSchema.infer

export const UntagResourceRequestSchema = type({}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateDestinationRequestSchema = type({
  'ExpressionType?': type(ExpressionTypeSchema).and(
    type('unknown').describe('The type of value in <code>Expression</code>.'),
  ),
  'Expression?': type(ExpressionSchema).and(
    type('unknown').describe('The new rule name or topic rule to send messages to.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A new description of the resource.'),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe('The ARN of the IAM Role that authorizes the destination.'),
  ),
}).configure({ ref: 'UpdateDestinationRequest' })

export type UpdateDestinationRequest = typeof UpdateDestinationRequestSchema.infer

export const UpdateEventConfigurationByResourceTypesRequestSchema = type({
  'DeviceRegistrationState?': type(DeviceRegistrationStateResourceTypeEventConfigurationSchema).and(
    type('unknown').describe(
      'Device registration state resource type event configuration object for enabling and disabling wireless gateway topic.',
    ),
  ),
  'Proximity?': type(ProximityResourceTypeEventConfigurationSchema).and(
    type('unknown').describe(
      'Proximity resource type event configuration object for enabling and disabling wireless gateway topic.',
    ),
  ),
  'Join?': type(JoinResourceTypeEventConfigurationSchema).and(
    type('unknown').describe(
      'Join resource type event configuration object for enabling and disabling wireless device topic.',
    ),
  ),
  'ConnectionStatus?': type(ConnectionStatusResourceTypeEventConfigurationSchema).and(
    type('unknown').describe(
      'Connection status resource type event configuration object for enabling and disabling wireless gateway topic.',
    ),
  ),
  'MessageDeliveryStatus?': type(MessageDeliveryStatusResourceTypeEventConfigurationSchema).and(
    type('unknown').describe(
      'Message delivery status resource type event configuration object for enabling and disabling wireless device topic.',
    ),
  ),
}).configure({ ref: 'UpdateEventConfigurationByResourceTypesRequest' })

export type UpdateEventConfigurationByResourceTypesRequest =
  typeof UpdateEventConfigurationByResourceTypesRequestSchema.infer

export const UpdateFuotaTaskRequestSchema = type({
  'Name?': FuotaTaskNameSchema,
  'Description?': DescriptionSchema,
  'LoRaWAN?': LoRaWANFuotaTaskSchema,
  'FirmwareUpdateImage?': FirmwareUpdateImageSchema,
  'FirmwareUpdateRole?': FirmwareUpdateRoleSchema,
  'RedundancyPercent?': RedundancyPercentSchema,
  'FragmentSizeBytes?': FragmentSizeBytesSchema,
  'FragmentIntervalMS?': FragmentIntervalMSSchema,
}).configure({ ref: 'UpdateFuotaTaskRequest' })

export type UpdateFuotaTaskRequest = typeof UpdateFuotaTaskRequestSchema.infer

export const UpdateLogLevelsByResourceTypesRequestSchema = type({
  'DefaultLogLevel?': LogLevelSchema,
  'WirelessDeviceLogOptions?': WirelessDeviceLogOptionListSchema,
  'WirelessGatewayLogOptions?': WirelessGatewayLogOptionListSchema,
}).configure({ ref: 'UpdateLogLevelsByResourceTypesRequest' })

export type UpdateLogLevelsByResourceTypesRequest =
  typeof UpdateLogLevelsByResourceTypesRequestSchema.infer

export const UpdateMulticastGroupRequestSchema = type({
  'Name?': MulticastGroupNameSchema,
  'Description?': DescriptionSchema,
  'LoRaWAN?': LoRaWANMulticastSchema,
}).configure({ ref: 'UpdateMulticastGroupRequest' })

export type UpdateMulticastGroupRequest = typeof UpdateMulticastGroupRequestSchema.infer

export const UpdateNetworkAnalyzerConfigurationRequestSchema = type({
  'TraceContent?': TraceContentSchema,
  'WirelessDevicesToAdd?': type(WirelessDeviceListSchema).and(
    type('unknown').describe(
      'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
    ),
  ),
  'WirelessDevicesToRemove?': type(WirelessDeviceListSchema).and(
    type('unknown').describe(
      'Wireless device resources to remove from the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resources to remove in the input array.',
    ),
  ),
  'WirelessGatewaysToAdd?': type(WirelessGatewayListSchema).and(
    type('unknown').describe(
      'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
    ),
  ),
  'WirelessGatewaysToRemove?': type(WirelessGatewayListSchema).and(
    type('unknown').describe(
      'Wireless gateway resources to remove from the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resources to remove in the input array.',
    ),
  ),
  'Description?': DescriptionSchema,
}).configure({ ref: 'UpdateNetworkAnalyzerConfigurationRequest' })

export type UpdateNetworkAnalyzerConfigurationRequest =
  typeof UpdateNetworkAnalyzerConfigurationRequestSchema.infer

export const UpdatePartnerAccountRequestSchema = type({
  Sidewalk: type(SidewalkUpdateAccountSchema).and(
    type('unknown').describe('The Sidewalk account credentials.'),
  ),
}).configure({ ref: 'UpdatePartnerAccountRequest' })

export type UpdatePartnerAccountRequest = typeof UpdatePartnerAccountRequestSchema.infer

export const UpdatePositionRequestSchema = type({
  Position: type(PositionCoordinateSchema).and(
    type('unknown').describe('The position information of the resource.'),
  ),
})
  .describe('This operation is no longer supported.')
  .configure({ ref: 'UpdatePositionRequest' })

export type UpdatePositionRequest = typeof UpdatePositionRequestSchema.infer

export const UpdateResourceEventConfigurationRequestSchema = type({
  'DeviceRegistrationState?': type(DeviceRegistrationStateEventConfigurationSchema).and(
    type('unknown').describe('Event configuration for the device registration state event.'),
  ),
  'Proximity?': type(ProximityEventConfigurationSchema).and(
    type('unknown').describe('Event configuration for the proximity event.'),
  ),
  'Join?': type(JoinEventConfigurationSchema).and(
    type('unknown').describe('Event configuration for the join event.'),
  ),
  'ConnectionStatus?': type(ConnectionStatusEventConfigurationSchema).and(
    type('unknown').describe('Event configuration for the connection status event.'),
  ),
  'MessageDeliveryStatus?': type(MessageDeliveryStatusEventConfigurationSchema).and(
    type('unknown').describe('Event configuration for the message delivery status event.'),
  ),
}).configure({ ref: 'UpdateResourceEventConfigurationRequest' })

export type UpdateResourceEventConfigurationRequest =
  typeof UpdateResourceEventConfigurationRequestSchema.infer

export const UpdateResourcePositionRequestSchema = type({
  'GeoJsonPayload?': type(GeoJsonPayloadSchema).and(
    type('unknown').describe(
      'The position information of the resource, displayed as a JSON payload. The payload uses the GeoJSON format, which a format that\'s used to encode geographic data structures. For more information, see <a href="https://geojson.org/">GeoJSON</a>.',
    ),
  ),
}).configure({ ref: 'UpdateResourcePositionRequest' })

export type UpdateResourcePositionRequest = typeof UpdateResourcePositionRequestSchema.infer

export const UpdateWirelessDeviceImportTaskRequestSchema = type({
  Sidewalk: type(SidewalkUpdateImportInfoSchema).and(
    type('unknown').describe('The Sidewalk-related parameters of the import task to be updated.'),
  ),
}).configure({ ref: 'UpdateWirelessDeviceImportTaskRequest' })

export type UpdateWirelessDeviceImportTaskRequest =
  typeof UpdateWirelessDeviceImportTaskRequestSchema.infer

export const UpdateWirelessDeviceRequestSchema = type({
  'DestinationName?': type(DestinationNameSchema).and(
    type('unknown').describe('The name of the new destination for the device.'),
  ),
  'Name?': type(WirelessDeviceNameSchema).and(
    type('unknown').describe('The new name of the resource.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A new description of the resource.'),
  ),
  'LoRaWAN?': type(LoRaWANUpdateDeviceSchema).and(
    type('unknown').describe("The updated wireless device's configuration."),
  ),
  'Positioning?': type(PositioningConfigStatusSchema).and(
    type('unknown').describe(
      'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
    ),
  ),
}).configure({ ref: 'UpdateWirelessDeviceRequest' })

export type UpdateWirelessDeviceRequest = typeof UpdateWirelessDeviceRequestSchema.infer

export const UpdateWirelessGatewayRequestSchema = type({
  'Name?': type(WirelessGatewayNameSchema).and(
    type('unknown').describe('The new name of the resource.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A new description of the resource.'),
  ),
  'JoinEuiFilters?': JoinEuiFiltersSchema,
  'NetIdFilters?': NetIdFiltersSchema,
  'MaxEirp?': type(GatewayMaxEirpSchema).and(type('unknown').describe('The MaxEIRP value.')),
}).configure({ ref: 'UpdateWirelessGatewayRequest' })

export type UpdateWirelessGatewayRequest = typeof UpdateWirelessGatewayRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
