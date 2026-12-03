import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AmazonIdSchema = Type.String({
  ref: 'AmazonId',
  maxLength: 2048,
  description: 'The Sidewalk Amazon ID.',
})

export type AmazonId = Static<typeof AmazonIdSchema>

export const AppServerPrivateKeySchema = Type.String({
  ref: 'AppServerPrivateKey',
  pattern: '[a-fA-F0-9]{64}',
  minLength: 1,
  maxLength: 4096,
})

export type AppServerPrivateKey = Static<typeof AppServerPrivateKeySchema>

export const SidewalkAccountInfoSchema = Type.Object(
  {
    AmazonId: Type.Optional(
      Type.Intersect([AmazonIdSchema, Type.Any({ description: 'The Sidewalk Amazon ID.' })]),
    ),
    AppServerPrivateKey: Type.Optional(
      Type.Intersect([
        AppServerPrivateKeySchema,
        Type.Any({ description: 'The Sidewalk application server private key.' }),
      ]),
    ),
  },
  { ref: 'SidewalkAccountInfo', description: 'Information about a Sidewalk account.' },
)

export type SidewalkAccountInfo = Static<typeof SidewalkAccountInfoSchema>

export const PartnerAccountArnSchema = Type.String({ ref: 'PartnerAccountArn' })

export type PartnerAccountArn = Static<typeof PartnerAccountArnSchema>

export const AssociateAwsAccountWithPartnerAccountResponseSchema = Type.Object(
  {
    Sidewalk: Type.Optional(
      Type.Intersect([
        SidewalkAccountInfoSchema,
        Type.Any({ description: 'The Sidewalk account credentials.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        PartnerAccountArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the resource.' }),
      ]),
    ),
  },
  { ref: 'AssociateAwsAccountWithPartnerAccountResponse' },
)

export type AssociateAwsAccountWithPartnerAccountResponse = Static<
  typeof AssociateAwsAccountWithPartnerAccountResponseSchema
>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([TagKeySchema, Type.Any({ description: "The tag's key value." })]),
    Value: Type.Intersect([TagValueSchema, Type.Any({ description: "The tag's value." })]),
  },
  { ref: 'Tag', description: 'A simple label consisting of a customer-defined key-value pair' },
)

export type Tag = Static<typeof TagSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const AssociateMulticastGroupWithFuotaTaskResponseSchema = Type.Object(
  {},
  { ref: 'AssociateMulticastGroupWithFuotaTaskResponse' },
)

export type AssociateMulticastGroupWithFuotaTaskResponse = Static<
  typeof AssociateMulticastGroupWithFuotaTaskResponseSchema
>

export const AssociateWirelessDeviceWithFuotaTaskResponseSchema = Type.Object(
  {},
  { ref: 'AssociateWirelessDeviceWithFuotaTaskResponse' },
)

export type AssociateWirelessDeviceWithFuotaTaskResponse = Static<
  typeof AssociateWirelessDeviceWithFuotaTaskResponseSchema
>

export const AssociateWirelessDeviceWithMulticastGroupResponseSchema = Type.Object(
  {},
  { ref: 'AssociateWirelessDeviceWithMulticastGroupResponse' },
)

export type AssociateWirelessDeviceWithMulticastGroupResponse = Static<
  typeof AssociateWirelessDeviceWithMulticastGroupResponseSchema
>

export const AssociateWirelessDeviceWithThingResponseSchema = Type.Object(
  {},
  { ref: 'AssociateWirelessDeviceWithThingResponse' },
)

export type AssociateWirelessDeviceWithThingResponse = Static<
  typeof AssociateWirelessDeviceWithThingResponseSchema
>

export const IotCertificateIdSchema = Type.String({
  ref: 'IotCertificateId',
  minLength: 1,
  maxLength: 4096,
})

export type IotCertificateId = Static<typeof IotCertificateIdSchema>

export const AssociateWirelessGatewayWithCertificateResponseSchema = Type.Object(
  {
    IotCertificateId: Type.Optional(
      Type.Intersect([
        IotCertificateIdSchema,
        Type.Any({
          description: 'The ID of the certificate associated with the wireless gateway.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateWirelessGatewayWithCertificateResponse' },
)

export type AssociateWirelessGatewayWithCertificateResponse = Static<
  typeof AssociateWirelessGatewayWithCertificateResponseSchema
>

export const AssociateWirelessGatewayWithThingResponseSchema = Type.Object(
  {},
  { ref: 'AssociateWirelessGatewayWithThingResponse' },
)

export type AssociateWirelessGatewayWithThingResponse = Static<
  typeof AssociateWirelessGatewayWithThingResponseSchema
>

export const CancelMulticastGroupSessionResponseSchema = Type.Object(
  {},
  { ref: 'CancelMulticastGroupSessionResponse' },
)

export type CancelMulticastGroupSessionResponse = Static<
  typeof CancelMulticastGroupSessionResponseSchema
>

export const DestinationArnSchema = Type.String({ ref: 'DestinationArn' })

export type DestinationArn = Static<typeof DestinationArnSchema>

export const DestinationNameSchema = Type.String({
  ref: 'DestinationName',
  pattern: '[a-zA-Z0-9-_]+',
  maxLength: 128,
})

export type DestinationName = Static<typeof DestinationNameSchema>

export const CreateDestinationResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        DestinationArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the new resource.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        DestinationNameSchema,
        Type.Any({ description: 'The name of the new resource.' }),
      ]),
    ),
  },
  { ref: 'CreateDestinationResponse' },
)

export type CreateDestinationResponse = Static<typeof CreateDestinationResponseSchema>

export const DeviceProfileArnSchema = Type.String({ ref: 'DeviceProfileArn' })

export type DeviceProfileArn = Static<typeof DeviceProfileArnSchema>

export const DeviceProfileIdSchema = Type.String({ ref: 'DeviceProfileId', maxLength: 256 })

export type DeviceProfileId = Static<typeof DeviceProfileIdSchema>

export const CreateDeviceProfileResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        DeviceProfileArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the new resource.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        DeviceProfileIdSchema,
        Type.Any({ description: 'The ID of the new device profile.' }),
      ]),
    ),
  },
  { ref: 'CreateDeviceProfileResponse' },
)

export type CreateDeviceProfileResponse = Static<typeof CreateDeviceProfileResponseSchema>

export const SupportsClassBSchema = Type.Boolean({ ref: 'SupportsClassB' })

export type SupportsClassB = Static<typeof SupportsClassBSchema>

export const ClassBTimeoutSchema = Type.Integer({ ref: 'ClassBTimeout', minimum: 0, maximum: 1000 })

export type ClassBTimeout = Static<typeof ClassBTimeoutSchema>

export const PingSlotPeriodSchema = Type.Integer({
  ref: 'PingSlotPeriod',
  minimum: 32,
  maximum: 4096,
})

export type PingSlotPeriod = Static<typeof PingSlotPeriodSchema>

export const PingSlotDrSchema = Type.Integer({ ref: 'PingSlotDr', minimum: 0, maximum: 15 })

export type PingSlotDr = Static<typeof PingSlotDrSchema>

export const PingSlotFreqSchema = Type.Integer({
  ref: 'PingSlotFreq',
  minimum: 1000000,
  maximum: 16700000,
})

export type PingSlotFreq = Static<typeof PingSlotFreqSchema>

export const SupportsClassCSchema = Type.Boolean({ ref: 'SupportsClassC' })

export type SupportsClassC = Static<typeof SupportsClassCSchema>

export const ClassCTimeoutSchema = Type.Integer({ ref: 'ClassCTimeout', minimum: 0, maximum: 1000 })

export type ClassCTimeout = Static<typeof ClassCTimeoutSchema>

export const MacVersionSchema = Type.String({ ref: 'MacVersion', maxLength: 64 })

export type MacVersion = Static<typeof MacVersionSchema>

export const RegParamsRevisionSchema = Type.String({ ref: 'RegParamsRevision', maxLength: 64 })

export type RegParamsRevision = Static<typeof RegParamsRevisionSchema>

export const RxDelay1Schema = Type.Integer({ ref: 'RxDelay1', minimum: 0, maximum: 15 })

export type RxDelay1 = Static<typeof RxDelay1Schema>

export const RxDrOffset1Schema = Type.Integer({ ref: 'RxDrOffset1', minimum: 0, maximum: 7 })

export type RxDrOffset1 = Static<typeof RxDrOffset1Schema>

export const RxDataRate2Schema = Type.Integer({ ref: 'RxDataRate2', minimum: 0, maximum: 15 })

export type RxDataRate2 = Static<typeof RxDataRate2Schema>

export const RxFreq2Schema = Type.Integer({ ref: 'RxFreq2', minimum: 1000000, maximum: 16700000 })

export type RxFreq2 = Static<typeof RxFreq2Schema>

export const PresetFreqSchema = Type.Integer({
  ref: 'PresetFreq',
  minimum: 1000000,
  maximum: 16700000,
})

export type PresetFreq = Static<typeof PresetFreqSchema>

export const FactoryPresetFreqsListSchema = Type.Array(PresetFreqSchema, {
  ref: 'FactoryPresetFreqsList',
  minItems: 0,
  maxItems: 20,
})

export type FactoryPresetFreqsList = Static<typeof FactoryPresetFreqsListSchema>

export const MaxEirpSchema = Type.Integer({ ref: 'MaxEirp', minimum: 0, maximum: 15 })

export type MaxEirp = Static<typeof MaxEirpSchema>

export const MaxDutyCycleSchema = Type.Integer({ ref: 'MaxDutyCycle', minimum: 0, maximum: 100 })

export type MaxDutyCycle = Static<typeof MaxDutyCycleSchema>

export const RfRegionSchema = Type.String({
  ref: 'RfRegion',
  maxLength: 64,
  description: 'The frequency band (RFRegion) value.',
})

export type RfRegion = Static<typeof RfRegionSchema>

export const SupportsJoinSchema = Type.Boolean({ ref: 'SupportsJoin' })

export type SupportsJoin = Static<typeof SupportsJoinSchema>

export const Supports32BitFCntSchema = Type.Boolean({ ref: 'Supports32BitFCnt' })

export type Supports32BitFCnt = Static<typeof Supports32BitFCntSchema>

export const FuotaTaskArnSchema = Type.String({
  ref: 'FuotaTaskArn',
  maxLength: 128,
  description: 'The arn of a FUOTA task.',
})

export type FuotaTaskArn = Static<typeof FuotaTaskArnSchema>

export const FuotaTaskIdSchema = Type.String({
  ref: 'FuotaTaskId',
  maxLength: 256,
  description: 'The ID of a FUOTA task.',
})

export type FuotaTaskId = Static<typeof FuotaTaskIdSchema>

export const CreateFuotaTaskResponseSchema = Type.Object(
  { Arn: Type.Optional(FuotaTaskArnSchema), Id: Type.Optional(FuotaTaskIdSchema) },
  { ref: 'CreateFuotaTaskResponse' },
)

export type CreateFuotaTaskResponse = Static<typeof CreateFuotaTaskResponseSchema>

export const SupportedRfRegionSchema = Type.Union(
  [
    Type.Literal('EU868'),
    Type.Literal('US915'),
    Type.Literal('AU915'),
    Type.Literal('AS923-1'),
    Type.Literal('AS923-2'),
    Type.Literal('AS923-3'),
    Type.Literal('AS923-4'),
    Type.Literal('EU433'),
    Type.Literal('CN470'),
    Type.Literal('CN779'),
    Type.Literal('RU864'),
    Type.Literal('KR920'),
    Type.Literal('IN865'),
  ],
  { ref: 'SupportedRfRegion', description: 'Supported RfRegions' },
)

export type SupportedRfRegion = Static<typeof SupportedRfRegionSchema>

export const MulticastGroupArnSchema = Type.String({
  ref: 'MulticastGroupArn',
  maxLength: 128,
  description: 'The arn of the multicast group.',
})

export type MulticastGroupArn = Static<typeof MulticastGroupArnSchema>

export const MulticastGroupIdSchema = Type.String({
  ref: 'MulticastGroupId',
  maxLength: 256,
  description: 'The ID of the multicast group.',
})

export type MulticastGroupId = Static<typeof MulticastGroupIdSchema>

export const CreateMulticastGroupResponseSchema = Type.Object(
  { Arn: Type.Optional(MulticastGroupArnSchema), Id: Type.Optional(MulticastGroupIdSchema) },
  { ref: 'CreateMulticastGroupResponse' },
)

export type CreateMulticastGroupResponse = Static<typeof CreateMulticastGroupResponseSchema>

export const DlClassSchema = Type.Union([Type.Literal('ClassB'), Type.Literal('ClassC')], {
  ref: 'DlClass',
  description: 'DlClass for LoRaWAM, valid values are ClassB and ClassC.',
})

export type DlClass = Static<typeof DlClassSchema>

export const NetworkAnalyzerConfigurationArnSchema = Type.String({
  ref: 'NetworkAnalyzerConfigurationArn',
  maxLength: 1124,
})

export type NetworkAnalyzerConfigurationArn = Static<typeof NetworkAnalyzerConfigurationArnSchema>

export const NetworkAnalyzerConfigurationNameSchema = Type.String({
  ref: 'NetworkAnalyzerConfigurationName',
  pattern: '[a-zA-Z0-9-_]+',
  minLength: 1,
  maxLength: 1024,
  description: 'Name of the network analyzer configuration.',
})

export type NetworkAnalyzerConfigurationName = Static<typeof NetworkAnalyzerConfigurationNameSchema>

export const CreateNetworkAnalyzerConfigurationResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        NetworkAnalyzerConfigurationArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the new resource.' }),
      ]),
    ),
    Name: Type.Optional(NetworkAnalyzerConfigurationNameSchema),
  },
  { ref: 'CreateNetworkAnalyzerConfigurationResponse' },
)

export type CreateNetworkAnalyzerConfigurationResponse = Static<
  typeof CreateNetworkAnalyzerConfigurationResponseSchema
>

export const WirelessDeviceFrameInfoSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  {
    ref: 'WirelessDeviceFrameInfo',
    description:
      ' <code>FrameInfo</code> of your wireless device resources for the trace content. Use FrameInfo to debug the communication between your LoRaWAN end devices and the network server.',
  },
)

export type WirelessDeviceFrameInfo = Static<typeof WirelessDeviceFrameInfoSchema>

export const LogLevelSchema = Type.Union(
  [Type.Literal('INFO'), Type.Literal('ERROR'), Type.Literal('DISABLED')],
  {
    ref: 'LogLevel',
    description:
      'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
  },
)

export type LogLevel = Static<typeof LogLevelSchema>

export const WirelessDeviceIdSchema = Type.String({
  ref: 'WirelessDeviceId',
  maxLength: 256,
  description: 'The ID of the wireless device.',
})

export type WirelessDeviceId = Static<typeof WirelessDeviceIdSchema>

export const WirelessGatewayIdSchema = Type.String({ ref: 'WirelessGatewayId', maxLength: 256 })

export type WirelessGatewayId = Static<typeof WirelessGatewayIdSchema>

export const ServiceProfileArnSchema = Type.String({ ref: 'ServiceProfileArn' })

export type ServiceProfileArn = Static<typeof ServiceProfileArnSchema>

export const ServiceProfileIdSchema = Type.String({ ref: 'ServiceProfileId', maxLength: 256 })

export type ServiceProfileId = Static<typeof ServiceProfileIdSchema>

export const CreateServiceProfileResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ServiceProfileArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the new resource.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        ServiceProfileIdSchema,
        Type.Any({ description: 'The ID of the new service profile.' }),
      ]),
    ),
  },
  { ref: 'CreateServiceProfileResponse' },
)

export type CreateServiceProfileResponse = Static<typeof CreateServiceProfileResponseSchema>

export const AddGwMetadataSchema = Type.Boolean({ ref: 'AddGwMetadata' })

export type AddGwMetadata = Static<typeof AddGwMetadataSchema>

export const DrMinBoxSchema = Type.Integer({ ref: 'DrMinBox', minimum: 0, maximum: 15 })

export type DrMinBox = Static<typeof DrMinBoxSchema>

export const DrMaxBoxSchema = Type.Integer({ ref: 'DrMaxBox', minimum: 0, maximum: 15 })

export type DrMaxBox = Static<typeof DrMaxBoxSchema>

export const PrAllowedSchema = Type.Boolean({ ref: 'PrAllowed' })

export type PrAllowed = Static<typeof PrAllowedSchema>

export const RaAllowedSchema = Type.Boolean({ ref: 'RaAllowed' })

export type RaAllowed = Static<typeof RaAllowedSchema>

export const WirelessDeviceArnSchema = Type.String({ ref: 'WirelessDeviceArn' })

export type WirelessDeviceArn = Static<typeof WirelessDeviceArnSchema>

export const CreateWirelessDeviceResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        WirelessDeviceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the new resource.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        WirelessDeviceIdSchema,
        Type.Any({ description: 'The ID of the new wireless device.' }),
      ]),
    ),
  },
  { ref: 'CreateWirelessDeviceResponse' },
)

export type CreateWirelessDeviceResponse = Static<typeof CreateWirelessDeviceResponseSchema>

export const DevEuiSchema = Type.String({ ref: 'DevEui', pattern: '[a-fA-F0-9]{16}' })

export type DevEui = Static<typeof DevEuiSchema>

export const AppKeySchema = Type.String({ ref: 'AppKey', pattern: '[a-fA-F0-9]{32}' })

export type AppKey = Static<typeof AppKeySchema>

export const NwkKeySchema = Type.String({ ref: 'NwkKey', pattern: '[a-fA-F0-9]{32}' })

export type NwkKey = Static<typeof NwkKeySchema>

export const JoinEuiSchema = Type.String({ ref: 'JoinEui', pattern: '[a-fA-F0-9]{16}' })

export type JoinEui = Static<typeof JoinEuiSchema>

export const OtaaV11Schema = Type.Object(
  {
    AppKey: Type.Optional(
      Type.Intersect([AppKeySchema, Type.Any({ description: 'The AppKey value.' })]),
    ),
    NwkKey: Type.Optional(
      Type.Intersect([NwkKeySchema, Type.Any({ description: 'The NwkKey value.' })]),
    ),
    JoinEui: Type.Optional(
      Type.Intersect([JoinEuiSchema, Type.Any({ description: 'The JoinEUI value.' })]),
    ),
  },
  { ref: 'OtaaV1_1', description: 'OTAA device object for v1.1' },
)

export type OtaaV11 = Static<typeof OtaaV11Schema>

export const AppEuiSchema = Type.String({ ref: 'AppEui', pattern: '[a-fA-F0-9]{16}' })

export type AppEui = Static<typeof AppEuiSchema>

export const GenAppKeySchema = Type.String({ ref: 'GenAppKey', pattern: '[a-fA-F0-9]{32}' })

export type GenAppKey = Static<typeof GenAppKeySchema>

export const OtaaV10XSchema = Type.Object(
  {
    AppKey: Type.Optional(
      Type.Intersect([AppKeySchema, Type.Any({ description: 'The AppKey value.' })]),
    ),
    AppEui: Type.Optional(
      Type.Intersect([AppEuiSchema, Type.Any({ description: 'The AppEUI value.' })]),
    ),
    GenAppKey: Type.Optional(
      Type.Intersect([GenAppKeySchema, Type.Any({ description: 'The GenAppKey value.' })]),
    ),
  },
  { ref: 'OtaaV1_0_x', description: 'OTAA device object for v1.0.x' },
)

export type OtaaV10X = Static<typeof OtaaV10XSchema>

export const DevAddrSchema = Type.String({ ref: 'DevAddr', pattern: '[a-fA-F0-9]{8}' })

export type DevAddr = Static<typeof DevAddrSchema>

export const FNwkSIntKeySchema = Type.String({ ref: 'FNwkSIntKey', pattern: '[a-fA-F0-9]{32}' })

export type FNwkSIntKey = Static<typeof FNwkSIntKeySchema>

export const SNwkSIntKeySchema = Type.String({ ref: 'SNwkSIntKey', pattern: '[a-fA-F0-9]{32}' })

export type SNwkSIntKey = Static<typeof SNwkSIntKeySchema>

export const NwkSEncKeySchema = Type.String({ ref: 'NwkSEncKey', pattern: '[a-fA-F0-9]{32}' })

export type NwkSEncKey = Static<typeof NwkSEncKeySchema>

export const AppSKeySchema = Type.String({ ref: 'AppSKey', pattern: '[a-fA-F0-9]{32}' })

export type AppSKey = Static<typeof AppSKeySchema>

export const SessionKeysAbpV11Schema = Type.Object(
  {
    FNwkSIntKey: Type.Optional(
      Type.Intersect([FNwkSIntKeySchema, Type.Any({ description: 'The FNwkSIntKey value.' })]),
    ),
    SNwkSIntKey: Type.Optional(
      Type.Intersect([SNwkSIntKeySchema, Type.Any({ description: 'The SNwkSIntKey value.' })]),
    ),
    NwkSEncKey: Type.Optional(
      Type.Intersect([NwkSEncKeySchema, Type.Any({ description: 'The NwkSEncKey value.' })]),
    ),
    AppSKey: Type.Optional(
      Type.Intersect([AppSKeySchema, Type.Any({ description: 'The AppSKey value.' })]),
    ),
  },
  { ref: 'SessionKeysAbpV1_1', description: 'Session keys for ABP v1.1' },
)

export type SessionKeysAbpV11 = Static<typeof SessionKeysAbpV11Schema>

export const FCntStartSchema = Type.Integer({
  ref: 'FCntStart',
  minimum: 0,
  maximum: 65535,
  description: 'The FCnt init value.',
})

export type FCntStart = Static<typeof FCntStartSchema>

export const AbpV11Schema = Type.Object(
  {
    DevAddr: Type.Optional(
      Type.Intersect([DevAddrSchema, Type.Any({ description: 'The DevAddr value.' })]),
    ),
    SessionKeys: Type.Optional(
      Type.Intersect([
        SessionKeysAbpV11Schema,
        Type.Any({ description: 'Session keys for ABP v1.1' }),
      ]),
    ),
    FCntStart: Type.Optional(
      Type.Intersect([FCntStartSchema, Type.Any({ description: 'The FCnt init value.' })]),
    ),
  },
  { ref: 'AbpV1_1', description: 'ABP device object for LoRaWAN specification v1.1' },
)

export type AbpV11 = Static<typeof AbpV11Schema>

export const NwkSKeySchema = Type.String({ ref: 'NwkSKey', pattern: '[a-fA-F0-9]{32}' })

export type NwkSKey = Static<typeof NwkSKeySchema>

export const SessionKeysAbpV10XSchema = Type.Object(
  {
    NwkSKey: Type.Optional(
      Type.Intersect([NwkSKeySchema, Type.Any({ description: 'The NwkSKey value.' })]),
    ),
    AppSKey: Type.Optional(
      Type.Intersect([AppSKeySchema, Type.Any({ description: 'The AppSKey value.' })]),
    ),
  },
  { ref: 'SessionKeysAbpV1_0_x', description: 'Session keys for ABP v1.1' },
)

export type SessionKeysAbpV10X = Static<typeof SessionKeysAbpV10XSchema>

export const AbpV10XSchema = Type.Object(
  {
    DevAddr: Type.Optional(
      Type.Intersect([DevAddrSchema, Type.Any({ description: 'The DevAddr value.' })]),
    ),
    SessionKeys: Type.Optional(
      Type.Intersect([
        SessionKeysAbpV10XSchema,
        Type.Any({ description: 'Session keys for ABP v1.0.x' }),
      ]),
    ),
    FCntStart: Type.Optional(
      Type.Intersect([FCntStartSchema, Type.Any({ description: 'The FCnt init value.' })]),
    ),
  },
  { ref: 'AbpV1_0_x', description: 'ABP device object for LoRaWAN specification v1.0.x' },
)

export type AbpV10X = Static<typeof AbpV10XSchema>

export const FPortSchema = Type.Integer({
  ref: 'FPort',
  minimum: 1,
  maximum: 223,
  description: 'The Fport value.',
})

export type FPort = Static<typeof FPortSchema>

export const PositioningSchema = Type.Object(
  {
    ClockSync: Type.Optional(FPortSchema),
    Stream: Type.Optional(FPortSchema),
    Gnss: Type.Optional(FPortSchema),
  },
  { ref: 'Positioning', description: 'The FPorts for the position information.' },
)

export type Positioning = Static<typeof PositioningSchema>

export const ApplicationConfigTypeSchema = Type.Literal('SemtechGeolocation', {
  ref: 'ApplicationConfigType',
})

export type ApplicationConfigType = Static<typeof ApplicationConfigTypeSchema>

export const ApplicationConfigSchema = Type.Object(
  {
    FPort: Type.Optional(FPortSchema),
    Type: Type.Optional(
      Type.Intersect([
        ApplicationConfigTypeSchema,
        Type.Any({
          description:
            'Application type, which can be specified to obtain real-time position information of your LoRaWAN device.',
        }),
      ]),
    ),
    DestinationName: Type.Optional(
      Type.Intersect([
        DestinationNameSchema,
        Type.Any({
          description:
            "The name of the position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
        }),
      ]),
    ),
  },
  {
    ref: 'ApplicationConfig',
    description: 'LoRaWAN application configuration, which can be used to perform geolocation.',
  },
)

export type ApplicationConfig = Static<typeof ApplicationConfigSchema>

export const ApplicationsSchema = Type.Array(ApplicationConfigSchema, { ref: 'Applications' })

export type Applications = Static<typeof ApplicationsSchema>

export const FPortsSchema = Type.Object(
  {
    Fuota: Type.Optional(FPortSchema),
    Multicast: Type.Optional(FPortSchema),
    ClockSync: Type.Optional(FPortSchema),
    Positioning: Type.Optional(
      Type.Intersect([
        PositioningSchema,
        Type.Any({
          description:
            'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
        }),
      ]),
    ),
    Applications: Type.Optional(
      Type.Intersect([
        ApplicationsSchema,
        Type.Any({
          description:
            'Optional LoRaWAN application information, which can be used for geolocation.',
        }),
      ]),
    ),
  },
  {
    ref: 'FPorts',
    description: 'List of FPort assigned for different LoRaWAN application packages to use',
  },
)

export type FPorts = Static<typeof FPortsSchema>

export const WirelessGatewayArnSchema = Type.String({ ref: 'WirelessGatewayArn' })

export type WirelessGatewayArn = Static<typeof WirelessGatewayArnSchema>

export const CreateWirelessGatewayResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        WirelessGatewayArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the new resource.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        WirelessDeviceIdSchema,
        Type.Any({ description: 'The ID of the new wireless gateway.' }),
      ]),
    ),
  },
  { ref: 'CreateWirelessGatewayResponse' },
)

export type CreateWirelessGatewayResponse = Static<typeof CreateWirelessGatewayResponseSchema>

export const GatewayEuiSchema = Type.String({
  ref: 'GatewayEui',
  pattern:
    '^(([0-9A-Fa-f]{2}-){7}|([0-9A-Fa-f]{2}:){7}|([0-9A-Fa-f]{2}\\s){7}|([0-9A-Fa-f]{2}){7})([0-9A-Fa-f]{2})$',
})

export type GatewayEui = Static<typeof GatewayEuiSchema>

export const JoinEuiRangeSchema = Type.Array(JoinEuiSchema, {
  ref: 'JoinEuiRange',
  minItems: 2,
  maxItems: 2,
  description: 'A pair of join EUI describing a range [BegEui, EndEui], both ends are inclusive.',
})

export type JoinEuiRange = Static<typeof JoinEuiRangeSchema>

export const JoinEuiFiltersSchema = Type.Array(JoinEuiRangeSchema, {
  ref: 'JoinEuiFilters',
  minItems: 0,
  maxItems: 3,
  description: 'A list of JoinEuiRange used by LoRa gateways to filter LoRa frames.',
})

export type JoinEuiFilters = Static<typeof JoinEuiFiltersSchema>

export const NetIdSchema = Type.String({
  ref: 'NetId',
  pattern: '[a-fA-F0-9]{6}',
  description: 'LoRaWAN network ID.',
})

export type NetId = Static<typeof NetIdSchema>

export const NetIdFiltersSchema = Type.Array(NetIdSchema, {
  ref: 'NetIdFilters',
  minItems: 0,
  maxItems: 10,
  description: 'A list of NetId values that are used by LoRa gateways to filter the uplink frames.',
})

export type NetIdFilters = Static<typeof NetIdFiltersSchema>

export const SubBandSchema = Type.Integer({
  ref: 'SubBand',
  minimum: 1,
  maximum: 8,
  description: 'A subset of supported frequency channels in a certain RFRegion.',
})

export type SubBand = Static<typeof SubBandSchema>

export const SubBandsSchema = Type.Array(SubBandSchema, {
  ref: 'SubBands',
  minItems: 0,
  maxItems: 8,
  description: 'A list of integer indicating which sub bands are supported by LoRa gateway.',
})

export type SubBands = Static<typeof SubBandsSchema>

export const BeaconingDataRateSchema = Type.Integer({
  ref: 'BeaconingDataRate',
  minimum: 0,
  maximum: 15,
})

export type BeaconingDataRate = Static<typeof BeaconingDataRateSchema>

export const BeaconingFrequencySchema = Type.Integer({
  ref: 'BeaconingFrequency',
  minimum: 100000000,
  maximum: 1000000000,
})

export type BeaconingFrequency = Static<typeof BeaconingFrequencySchema>

export const BeaconingFrequenciesSchema = Type.Array(BeaconingFrequencySchema, {
  ref: 'BeaconingFrequencies',
  minItems: 0,
  maxItems: 10,
})

export type BeaconingFrequencies = Static<typeof BeaconingFrequenciesSchema>

export const BeaconingSchema = Type.Object(
  {
    DataRate: Type.Optional(
      Type.Intersect([
        BeaconingDataRateSchema,
        Type.Any({ description: 'The data rate for gateways that are sending the beacons.' }),
      ]),
    ),
    Frequencies: Type.Optional(
      Type.Intersect([
        BeaconingFrequenciesSchema,
        Type.Any({ description: 'The frequency list for the gateways to send the beacons.' }),
      ]),
    ),
  },
  { ref: 'Beaconing', description: 'Beaconing parameters for configuring the wireless gateways.' },
)

export type Beaconing = Static<typeof BeaconingSchema>

export const GatewayMaxEirpSchema = Type.Number({ ref: 'GatewayMaxEirp', minimum: 0, maximum: 30 })

export type GatewayMaxEirp = Static<typeof GatewayMaxEirpSchema>

export const WirelessGatewayTaskDefinitionIdSchema = Type.String({
  ref: 'WirelessGatewayTaskDefinitionId',
  pattern: '[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}',
  maxLength: 36,
})

export type WirelessGatewayTaskDefinitionId = Static<typeof WirelessGatewayTaskDefinitionIdSchema>

export const WirelessGatewayTaskStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('FIRST_RETRY'),
    Type.Literal('SECOND_RETRY'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'WirelessGatewayTaskStatus' },
)

export type WirelessGatewayTaskStatus = Static<typeof WirelessGatewayTaskStatusSchema>

export const CreateWirelessGatewayTaskResponseSchema = Type.Object(
  {
    WirelessGatewayTaskDefinitionId: Type.Optional(
      Type.Intersect([
        WirelessGatewayTaskDefinitionIdSchema,
        Type.Any({ description: 'The ID of the WirelessGatewayTaskDefinition.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        WirelessGatewayTaskStatusSchema,
        Type.Any({ description: 'The status of the request.' }),
      ]),
    ),
  },
  { ref: 'CreateWirelessGatewayTaskResponse' },
)

export type CreateWirelessGatewayTaskResponse = Static<
  typeof CreateWirelessGatewayTaskResponseSchema
>

export const WirelessGatewayTaskDefinitionArnSchema = Type.String({
  ref: 'WirelessGatewayTaskDefinitionArn',
})

export type WirelessGatewayTaskDefinitionArn = Static<typeof WirelessGatewayTaskDefinitionArnSchema>

export const CreateWirelessGatewayTaskDefinitionResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        WirelessGatewayTaskDefinitionIdSchema,
        Type.Any({ description: 'The ID of the new wireless gateway task definition.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        WirelessGatewayTaskDefinitionArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the resource.' }),
      ]),
    ),
  },
  { ref: 'CreateWirelessGatewayTaskDefinitionResponse' },
)

export type CreateWirelessGatewayTaskDefinitionResponse = Static<
  typeof CreateWirelessGatewayTaskDefinitionResponseSchema
>

export const UpdateDataSourceSchema = Type.String({
  ref: 'UpdateDataSource',
  minLength: 1,
  maxLength: 4096,
})

export type UpdateDataSource = Static<typeof UpdateDataSourceSchema>

export const UpdateSignatureSchema = Type.String({
  ref: 'UpdateSignature',
  minLength: 1,
  maxLength: 4096,
})

export type UpdateSignature = Static<typeof UpdateSignatureSchema>

export const CrcSchema = Type.Integer({ ref: 'Crc', minimum: 1, maximum: 4294967295 })

export type Crc = Static<typeof CrcSchema>

export const PackageVersionSchema = Type.String({
  ref: 'PackageVersion',
  minLength: 1,
  maxLength: 32,
})

export type PackageVersion = Static<typeof PackageVersionSchema>

export const ModelSchema = Type.String({ ref: 'Model', minLength: 1, maxLength: 4096 })

export type Model = Static<typeof ModelSchema>

export const StationSchema = Type.String({ ref: 'Station', minLength: 1, maxLength: 4096 })

export type Station = Static<typeof StationSchema>

export const LoRaWANGatewayVersionSchema = Type.Object(
  {
    PackageVersion: Type.Optional(
      Type.Intersect([
        PackageVersionSchema,
        Type.Any({ description: 'The version of the wireless gateway firmware.' }),
      ]),
    ),
    Model: Type.Optional(
      Type.Intersect([
        ModelSchema,
        Type.Any({ description: 'The model number of the wireless gateway.' }),
      ]),
    ),
    Station: Type.Optional(
      Type.Intersect([
        StationSchema,
        Type.Any({ description: 'The basic station version of the wireless gateway.' }),
      ]),
    ),
  },
  { ref: 'LoRaWANGatewayVersion', description: 'LoRaWANGatewayVersion object.' },
)

export type LoRaWANGatewayVersion = Static<typeof LoRaWANGatewayVersionSchema>

export const LoRaWANUpdateGatewayTaskCreateSchema = Type.Object(
  {
    UpdateSignature: Type.Optional(
      Type.Intersect([
        UpdateSignatureSchema,
        Type.Any({ description: 'The signature used to verify the update firmware.' }),
      ]),
    ),
    SigKeyCrc: Type.Optional(
      Type.Intersect([
        CrcSchema,
        Type.Any({ description: 'The CRC of the signature private key to check.' }),
      ]),
    ),
    CurrentVersion: Type.Optional(
      Type.Intersect([
        LoRaWANGatewayVersionSchema,
        Type.Any({ description: 'The version of the gateways that should receive the update.' }),
      ]),
    ),
    UpdateVersion: Type.Optional(
      Type.Intersect([
        LoRaWANGatewayVersionSchema,
        Type.Any({ description: 'The firmware version to update the gateway to.' }),
      ]),
    ),
  },
  { ref: 'LoRaWANUpdateGatewayTaskCreate', description: 'LoRaWANUpdateGatewayTaskCreate object.' },
)

export type LoRaWANUpdateGatewayTaskCreate = Static<typeof LoRaWANUpdateGatewayTaskCreateSchema>

export const DeleteDestinationResponseSchema = Type.Object({}, { ref: 'DeleteDestinationResponse' })

export type DeleteDestinationResponse = Static<typeof DeleteDestinationResponseSchema>

export const DeleteDeviceProfileResponseSchema = Type.Object(
  {},
  { ref: 'DeleteDeviceProfileResponse' },
)

export type DeleteDeviceProfileResponse = Static<typeof DeleteDeviceProfileResponseSchema>

export const DeleteFuotaTaskResponseSchema = Type.Object({}, { ref: 'DeleteFuotaTaskResponse' })

export type DeleteFuotaTaskResponse = Static<typeof DeleteFuotaTaskResponseSchema>

export const DeleteMulticastGroupResponseSchema = Type.Object(
  {},
  { ref: 'DeleteMulticastGroupResponse' },
)

export type DeleteMulticastGroupResponse = Static<typeof DeleteMulticastGroupResponseSchema>

export const DeleteNetworkAnalyzerConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'DeleteNetworkAnalyzerConfigurationResponse' },
)

export type DeleteNetworkAnalyzerConfigurationResponse = Static<
  typeof DeleteNetworkAnalyzerConfigurationResponseSchema
>

export const DeleteQueuedMessagesResponseSchema = Type.Object(
  {},
  { ref: 'DeleteQueuedMessagesResponse' },
)

export type DeleteQueuedMessagesResponse = Static<typeof DeleteQueuedMessagesResponseSchema>

export const DeleteServiceProfileResponseSchema = Type.Object(
  {},
  { ref: 'DeleteServiceProfileResponse' },
)

export type DeleteServiceProfileResponse = Static<typeof DeleteServiceProfileResponseSchema>

export const DeleteWirelessDeviceResponseSchema = Type.Object(
  {},
  { ref: 'DeleteWirelessDeviceResponse' },
)

export type DeleteWirelessDeviceResponse = Static<typeof DeleteWirelessDeviceResponseSchema>

export const DeleteWirelessDeviceImportTaskResponseSchema = Type.Object(
  {},
  { ref: 'DeleteWirelessDeviceImportTaskResponse' },
)

export type DeleteWirelessDeviceImportTaskResponse = Static<
  typeof DeleteWirelessDeviceImportTaskResponseSchema
>

export const DeleteWirelessGatewayResponseSchema = Type.Object(
  {},
  { ref: 'DeleteWirelessGatewayResponse' },
)

export type DeleteWirelessGatewayResponse = Static<typeof DeleteWirelessGatewayResponseSchema>

export const DeleteWirelessGatewayTaskResponseSchema = Type.Object(
  {},
  { ref: 'DeleteWirelessGatewayTaskResponse' },
)

export type DeleteWirelessGatewayTaskResponse = Static<
  typeof DeleteWirelessGatewayTaskResponseSchema
>

export const DeleteWirelessGatewayTaskDefinitionResponseSchema = Type.Object(
  {},
  { ref: 'DeleteWirelessGatewayTaskDefinitionResponse' },
)

export type DeleteWirelessGatewayTaskDefinitionResponse = Static<
  typeof DeleteWirelessGatewayTaskDefinitionResponseSchema
>

export const DeregisterWirelessDeviceResponseSchema = Type.Object(
  {},
  { ref: 'DeregisterWirelessDeviceResponse' },
)

export type DeregisterWirelessDeviceResponse = Static<typeof DeregisterWirelessDeviceResponseSchema>

export const DisassociateAwsAccountFromPartnerAccountResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateAwsAccountFromPartnerAccountResponse' },
)

export type DisassociateAwsAccountFromPartnerAccountResponse = Static<
  typeof DisassociateAwsAccountFromPartnerAccountResponseSchema
>

export const DisassociateMulticastGroupFromFuotaTaskResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateMulticastGroupFromFuotaTaskResponse' },
)

export type DisassociateMulticastGroupFromFuotaTaskResponse = Static<
  typeof DisassociateMulticastGroupFromFuotaTaskResponseSchema
>

export const DisassociateWirelessDeviceFromFuotaTaskResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateWirelessDeviceFromFuotaTaskResponse' },
)

export type DisassociateWirelessDeviceFromFuotaTaskResponse = Static<
  typeof DisassociateWirelessDeviceFromFuotaTaskResponseSchema
>

export const DisassociateWirelessDeviceFromMulticastGroupResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateWirelessDeviceFromMulticastGroupResponse' },
)

export type DisassociateWirelessDeviceFromMulticastGroupResponse = Static<
  typeof DisassociateWirelessDeviceFromMulticastGroupResponseSchema
>

export const DisassociateWirelessDeviceFromThingResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateWirelessDeviceFromThingResponse' },
)

export type DisassociateWirelessDeviceFromThingResponse = Static<
  typeof DisassociateWirelessDeviceFromThingResponseSchema
>

export const DisassociateWirelessGatewayFromCertificateResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateWirelessGatewayFromCertificateResponse' },
)

export type DisassociateWirelessGatewayFromCertificateResponse = Static<
  typeof DisassociateWirelessGatewayFromCertificateResponseSchema
>

export const DisassociateWirelessGatewayFromThingResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateWirelessGatewayFromThingResponse' },
)

export type DisassociateWirelessGatewayFromThingResponse = Static<
  typeof DisassociateWirelessGatewayFromThingResponseSchema
>

export const ExpressionSchema = Type.String({ ref: 'Expression', maxLength: 2048 })

export type Expression = Static<typeof ExpressionSchema>

export const ExpressionTypeSchema = Type.Union(
  [Type.Literal('RuleName'), Type.Literal('MqttTopic')],
  { ref: 'ExpressionType' },
)

export type ExpressionType = Static<typeof ExpressionTypeSchema>

export const DescriptionSchema = Type.String({
  ref: 'Description',
  maxLength: 2048,
  description: 'The description of the new resource.',
})

export type Description = Static<typeof DescriptionSchema>

export const RoleArnSchema = Type.String({ ref: 'RoleArn', minLength: 20, maxLength: 2048 })

export type RoleArn = Static<typeof RoleArnSchema>

export const GetDestinationResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        DestinationArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the resource.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        DestinationNameSchema,
        Type.Any({ description: 'The name of the resource.' }),
      ]),
    ),
    Expression: Type.Optional(
      Type.Intersect([
        ExpressionSchema,
        Type.Any({ description: 'The rule name or topic rule to send messages to.' }),
      ]),
    ),
    ExpressionType: Type.Optional(
      Type.Intersect([
        ExpressionTypeSchema,
        Type.Any({ description: 'The type of value in <code>Expression</code>.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the resource.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({ description: 'The ARN of the IAM Role that authorizes the destination.' }),
      ]),
    ),
  },
  { ref: 'GetDestinationResponse' },
)

export type GetDestinationResponse = Static<typeof GetDestinationResponseSchema>

export const DeviceProfileNameSchema = Type.String({ ref: 'DeviceProfileName', maxLength: 256 })

export type DeviceProfileName = Static<typeof DeviceProfileNameSchema>

export const LoRaWANDeviceProfileSchema = Type.Object(
  {
    SupportsClassB: Type.Optional(
      Type.Intersect([
        SupportsClassBSchema,
        Type.Any({ description: 'The SupportsClassB value.' }),
      ]),
    ),
    ClassBTimeout: Type.Optional(
      Type.Intersect([ClassBTimeoutSchema, Type.Any({ description: 'The ClassBTimeout value.' })]),
    ),
    PingSlotPeriod: Type.Optional(
      Type.Intersect([
        PingSlotPeriodSchema,
        Type.Any({ description: 'The PingSlotPeriod value.' }),
      ]),
    ),
    PingSlotDr: Type.Optional(
      Type.Intersect([PingSlotDrSchema, Type.Any({ description: 'The PingSlotDR value.' })]),
    ),
    PingSlotFreq: Type.Optional(
      Type.Intersect([PingSlotFreqSchema, Type.Any({ description: 'The PingSlotFreq value.' })]),
    ),
    SupportsClassC: Type.Optional(
      Type.Intersect([
        SupportsClassCSchema,
        Type.Any({ description: 'The SupportsClassC value.' }),
      ]),
    ),
    ClassCTimeout: Type.Optional(
      Type.Intersect([ClassCTimeoutSchema, Type.Any({ description: 'The ClassCTimeout value.' })]),
    ),
    MacVersion: Type.Optional(
      Type.Intersect([
        MacVersionSchema,
        Type.Any({
          description:
            'The MAC version (such as OTAA 1.1 or OTAA 1.0.3) to use with this device profile.',
        }),
      ]),
    ),
    RegParamsRevision: Type.Optional(
      Type.Intersect([
        RegParamsRevisionSchema,
        Type.Any({ description: 'The version of regional parameters.' }),
      ]),
    ),
    RxDelay1: Type.Optional(
      Type.Intersect([RxDelay1Schema, Type.Any({ description: 'The RXDelay1 value.' })]),
    ),
    RxDrOffset1: Type.Optional(
      Type.Intersect([RxDrOffset1Schema, Type.Any({ description: 'The RXDROffset1 value.' })]),
    ),
    RxDataRate2: Type.Optional(
      Type.Intersect([RxDataRate2Schema, Type.Any({ description: 'The RXDataRate2 value.' })]),
    ),
    RxFreq2: Type.Optional(
      Type.Intersect([RxFreq2Schema, Type.Any({ description: 'The RXFreq2 value.' })]),
    ),
    FactoryPresetFreqsList: Type.Optional(
      Type.Intersect([
        FactoryPresetFreqsListSchema,
        Type.Any({ description: 'The list of values that make up the FactoryPresetFreqs value.' }),
      ]),
    ),
    MaxEirp: Type.Optional(
      Type.Intersect([MaxEirpSchema, Type.Any({ description: 'The MaxEIRP value.' })]),
    ),
    MaxDutyCycle: Type.Optional(
      Type.Intersect([MaxDutyCycleSchema, Type.Any({ description: 'The MaxDutyCycle value.' })]),
    ),
    RfRegion: Type.Optional(
      Type.Intersect([
        RfRegionSchema,
        Type.Any({ description: 'The frequency band (RFRegion) value.' }),
      ]),
    ),
    SupportsJoin: Type.Optional(
      Type.Intersect([SupportsJoinSchema, Type.Any({ description: 'The SupportsJoin value.' })]),
    ),
    Supports32BitFCnt: Type.Optional(
      Type.Intersect([
        Supports32BitFCntSchema,
        Type.Any({ description: 'The Supports32BitFCnt value.' }),
      ]),
    ),
  },
  { ref: 'LoRaWANDeviceProfile', description: 'LoRaWANDeviceProfile object.' },
)

export type LoRaWANDeviceProfile = Static<typeof LoRaWANDeviceProfileSchema>

export const ApplicationServerPublicKeySchema = Type.String({
  ref: 'ApplicationServerPublicKey',
  pattern: '[a-fA-F0-9]{64}',
  minLength: 1,
  maxLength: 4096,
})

export type ApplicationServerPublicKey = Static<typeof ApplicationServerPublicKeySchema>

export const QualificationStatusSchema = Type.Boolean({ ref: 'QualificationStatus' })

export type QualificationStatus = Static<typeof QualificationStatusSchema>

export const DakCertificateIdSchema = Type.String({ ref: 'DakCertificateId', maxLength: 256 })

export type DakCertificateId = Static<typeof DakCertificateIdSchema>

export const MaxAllowedSignatureSchema = Type.Integer({ ref: 'MaxAllowedSignature' })

export type MaxAllowedSignature = Static<typeof MaxAllowedSignatureSchema>

export const FactorySupportSchema = Type.Boolean({ ref: 'FactorySupport' })

export type FactorySupport = Static<typeof FactorySupportSchema>

export const ApIdSchema = Type.String({ ref: 'ApId', maxLength: 256 })

export type ApId = Static<typeof ApIdSchema>

export const DeviceTypeIdSchema = Type.String({ ref: 'DeviceTypeId', maxLength: 2048 })

export type DeviceTypeId = Static<typeof DeviceTypeIdSchema>

export const DakCertificateMetadataSchema = Type.Object(
  {
    CertificateId: Type.Intersect([
      DakCertificateIdSchema,
      Type.Any({ description: 'The certificate ID for the DAK.' }),
    ]),
    MaxAllowedSignature: Type.Optional(
      Type.Intersect([
        MaxAllowedSignatureSchema,
        Type.Any({
          description:
            "The maximum number of signatures that the DAK can sign. A value of <code>-1</code> indicates that there's no device limit.",
        }),
      ]),
    ),
    FactorySupport: Type.Optional(
      Type.Intersect([
        FactorySupportSchema,
        Type.Any({ description: 'Whether factory support has been enabled.' }),
      ]),
    ),
    ApId: Type.Optional(
      Type.Intersect([
        ApIdSchema,
        Type.Any({
          description:
            "The advertised product ID (APID) that's used for pre-production and production applications.",
        }),
      ]),
    ),
    DeviceTypeId: Type.Optional(
      Type.Intersect([
        DeviceTypeIdSchema,
        Type.Any({ description: "The device type ID that's used for prototyping applications." }),
      ]),
    ),
  },
  { ref: 'DakCertificateMetadata', description: 'The device attestation key (DAK) information.' },
)

export type DakCertificateMetadata = Static<typeof DakCertificateMetadataSchema>

export const DakCertificateMetadataListSchema = Type.Array(DakCertificateMetadataSchema, {
  ref: 'DakCertificateMetadataList',
})

export type DakCertificateMetadataList = Static<typeof DakCertificateMetadataListSchema>

export const SidewalkGetDeviceProfileSchema = Type.Object(
  {
    ApplicationServerPublicKey: Type.Optional(
      Type.Intersect([
        ApplicationServerPublicKeySchema,
        Type.Any({ description: 'The Sidewalk application server public key.' }),
      ]),
    ),
    QualificationStatus: Type.Optional(
      Type.Intersect([
        QualificationStatusSchema,
        Type.Any({
          description:
            'Gets information about the certification status of a Sidewalk device profile.',
        }),
      ]),
    ),
    DakCertificateMetadata: Type.Optional(
      Type.Intersect([
        DakCertificateMetadataListSchema,
        Type.Any({
          description: 'The DAK certificate information of the Sidewalk device profile.',
        }),
      ]),
    ),
  },
  {
    ref: 'SidewalkGetDeviceProfile',
    description: 'Gets information about a Sidewalk device profile.',
  },
)

export type SidewalkGetDeviceProfile = Static<typeof SidewalkGetDeviceProfileSchema>

export const GetDeviceProfileResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        DeviceProfileArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the resource.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        DeviceProfileNameSchema,
        Type.Any({ description: 'The name of the resource.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        DeviceProfileIdSchema,
        Type.Any({ description: 'The ID of the device profile.' }),
      ]),
    ),
    LoRaWAN: Type.Optional(
      Type.Intersect([
        LoRaWANDeviceProfileSchema,
        Type.Any({ description: 'Information about the device profile.' }),
      ]),
    ),
    Sidewalk: Type.Optional(
      Type.Intersect([
        SidewalkGetDeviceProfileSchema,
        Type.Any({
          description: 'Information about the Sidewalk parameters in the device profile.',
        }),
      ]),
    ),
  },
  { ref: 'GetDeviceProfileResponse' },
)

export type GetDeviceProfileResponse = Static<typeof GetDeviceProfileResponseSchema>

export const EventNotificationTopicStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled')],
  { ref: 'EventNotificationTopicStatus' },
)

export type EventNotificationTopicStatus = Static<typeof EventNotificationTopicStatusSchema>

export const SidewalkResourceTypeEventConfigurationSchema = Type.Object(
  {
    WirelessDeviceEventTopic: Type.Optional(
      Type.Intersect([
        EventNotificationTopicStatusSchema,
        Type.Any({
          description:
            'Denotes whether the wireless device join event topic is enabled or disabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'SidewalkResourceTypeEventConfiguration',
    description:
      'Sidewalk resource type event configuration object for enabling or disabling topic.',
  },
)

export type SidewalkResourceTypeEventConfiguration = Static<
  typeof SidewalkResourceTypeEventConfigurationSchema
>

export const DeviceRegistrationStateResourceTypeEventConfigurationSchema = Type.Object(
  {
    Sidewalk: Type.Optional(
      Type.Intersect([
        SidewalkResourceTypeEventConfigurationSchema,
        Type.Any({
          description:
            'Device registration resource type state event configuration object for enabling or disabling Sidewalk related event topics.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeviceRegistrationStateResourceTypeEventConfiguration',
    description:
      'Device registration state resource type event configuration object for enabling or disabling topic.',
  },
)

export type DeviceRegistrationStateResourceTypeEventConfiguration = Static<
  typeof DeviceRegistrationStateResourceTypeEventConfigurationSchema
>

export const ProximityResourceTypeEventConfigurationSchema = Type.Object(
  {
    Sidewalk: Type.Optional(
      Type.Intersect([
        SidewalkResourceTypeEventConfigurationSchema,
        Type.Any({
          description:
            'Proximity resource type event configuration object for enabling and disabling wireless device topic.',
        }),
      ]),
    ),
  },
  {
    ref: 'ProximityResourceTypeEventConfiguration',
    description:
      'Proximity resource type event configuration object for enabling or disabling topic.',
  },
)

export type ProximityResourceTypeEventConfiguration = Static<
  typeof ProximityResourceTypeEventConfigurationSchema
>

export const LoRaWANJoinResourceTypeEventConfigurationSchema = Type.Object(
  {
    WirelessDeviceEventTopic: Type.Optional(
      Type.Intersect([
        EventNotificationTopicStatusSchema,
        Type.Any({
          description:
            'Denotes whether the wireless device join event topic is enabled or disabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'LoRaWANJoinResourceTypeEventConfiguration',
    description: 'Object for LoRaWAN join resource type event configuration.',
  },
)

export type LoRaWANJoinResourceTypeEventConfiguration = Static<
  typeof LoRaWANJoinResourceTypeEventConfigurationSchema
>

export const JoinResourceTypeEventConfigurationSchema = Type.Object(
  {
    LoRaWAN: Type.Optional(
      Type.Intersect([
        LoRaWANJoinResourceTypeEventConfigurationSchema,
        Type.Any({
          description:
            'Join resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
        }),
      ]),
    ),
  },
  {
    ref: 'JoinResourceTypeEventConfiguration',
    description: 'Join resource type event configuration object for enabling or disabling topic.',
  },
)

export type JoinResourceTypeEventConfiguration = Static<
  typeof JoinResourceTypeEventConfigurationSchema
>

export const LoRaWANConnectionStatusResourceTypeEventConfigurationSchema = Type.Object(
  {
    WirelessGatewayEventTopic: Type.Optional(
      Type.Intersect([
        EventNotificationTopicStatusSchema,
        Type.Any({
          description:
            'Denotes whether the wireless gateway connection status event topic is enabled or disabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'LoRaWANConnectionStatusResourceTypeEventConfiguration',
    description: 'Object for LoRaWAN connection status resource type event configuration.',
  },
)

export type LoRaWANConnectionStatusResourceTypeEventConfiguration = Static<
  typeof LoRaWANConnectionStatusResourceTypeEventConfigurationSchema
>

export const ConnectionStatusResourceTypeEventConfigurationSchema = Type.Object(
  {
    LoRaWAN: Type.Optional(
      Type.Intersect([
        LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
        Type.Any({
          description:
            'Connection status resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectionStatusResourceTypeEventConfiguration',
    description:
      'Connection status resource type event configuration object for enabling or disabling topic.',
  },
)

export type ConnectionStatusResourceTypeEventConfiguration = Static<
  typeof ConnectionStatusResourceTypeEventConfigurationSchema
>

export const MessageDeliveryStatusResourceTypeEventConfigurationSchema = Type.Object(
  { Sidewalk: Type.Optional(SidewalkResourceTypeEventConfigurationSchema) },
  {
    ref: 'MessageDeliveryStatusResourceTypeEventConfiguration',
    description:
      'Message delivery status resource type event configuration object for enabling or disabling relevant topic.',
  },
)

export type MessageDeliveryStatusResourceTypeEventConfiguration = Static<
  typeof MessageDeliveryStatusResourceTypeEventConfigurationSchema
>

export const GetEventConfigurationByResourceTypesResponseSchema = Type.Object(
  {
    DeviceRegistrationState: Type.Optional(
      Type.Intersect([
        DeviceRegistrationStateResourceTypeEventConfigurationSchema,
        Type.Any({
          description: 'Resource type event configuration for the device registration state event.',
        }),
      ]),
    ),
    Proximity: Type.Optional(
      Type.Intersect([
        ProximityResourceTypeEventConfigurationSchema,
        Type.Any({ description: 'Resource type event configuration for the proximity event.' }),
      ]),
    ),
    Join: Type.Optional(
      Type.Intersect([
        JoinResourceTypeEventConfigurationSchema,
        Type.Any({ description: 'Resource type event configuration for the join event.' }),
      ]),
    ),
    ConnectionStatus: Type.Optional(
      Type.Intersect([
        ConnectionStatusResourceTypeEventConfigurationSchema,
        Type.Any({
          description: 'Resource type event configuration for the connection status event.',
        }),
      ]),
    ),
    MessageDeliveryStatus: Type.Optional(
      Type.Intersect([
        MessageDeliveryStatusResourceTypeEventConfigurationSchema,
        Type.Any({
          description:
            'Resource type event configuration object for the message delivery status event.',
        }),
      ]),
    ),
  },
  { ref: 'GetEventConfigurationByResourceTypesResponse' },
)

export type GetEventConfigurationByResourceTypesResponse = Static<
  typeof GetEventConfigurationByResourceTypesResponseSchema
>

export const FuotaTaskStatusSchema = Type.Union(
  [
    Type.Literal('Pending'),
    Type.Literal('FuotaSession_Waiting'),
    Type.Literal('In_FuotaSession'),
    Type.Literal('FuotaDone'),
    Type.Literal('Delete_Waiting'),
  ],
  { ref: 'FuotaTaskStatus', description: 'The status of a FUOTA task.' },
)

export type FuotaTaskStatus = Static<typeof FuotaTaskStatusSchema>

export const FuotaTaskNameSchema = Type.String({
  ref: 'FuotaTaskName',
  maxLength: 256,
  description: 'The name of a FUOTA task.',
})

export type FuotaTaskName = Static<typeof FuotaTaskNameSchema>

export const StartTimeSchema = Type.String({
  ref: 'StartTime',
  format: 'date-time',
  description: 'Start time of a FUOTA task.',
})

export type StartTime = Static<typeof StartTimeSchema>

export const LoRaWANFuotaTaskGetInfoSchema = Type.Object(
  { RfRegion: Type.Optional(RfRegionSchema), StartTime: Type.Optional(StartTimeSchema) },
  {
    ref: 'LoRaWANFuotaTaskGetInfo',
    description: 'The LoRaWAN information returned from getting a FUOTA task.',
  },
)

export type LoRaWANFuotaTaskGetInfo = Static<typeof LoRaWANFuotaTaskGetInfoSchema>

export const FirmwareUpdateImageSchema = Type.String({
  ref: 'FirmwareUpdateImage',
  minLength: 1,
  maxLength: 4096,
  description: 'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
})

export type FirmwareUpdateImage = Static<typeof FirmwareUpdateImageSchema>

export const FirmwareUpdateRoleSchema = Type.String({
  ref: 'FirmwareUpdateRole',
  minLength: 1,
  maxLength: 2048,
  description: 'The firmware update role that is to be used with a FUOTA task.',
})

export type FirmwareUpdateRole = Static<typeof FirmwareUpdateRoleSchema>

export const CreatedAtSchema = Type.String({
  ref: 'CreatedAt',
  format: 'date-time',
  description: 'Created at timestamp for the resource.',
})

export type CreatedAt = Static<typeof CreatedAtSchema>

export const RedundancyPercentSchema = Type.Integer({
  ref: 'RedundancyPercent',
  minimum: 0,
  maximum: 100,
  description:
    'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
})

export type RedundancyPercent = Static<typeof RedundancyPercentSchema>

export const FragmentSizeBytesSchema = Type.Integer({
  ref: 'FragmentSizeBytes',
  minimum: 1,
  description:
    'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
})

export type FragmentSizeBytes = Static<typeof FragmentSizeBytesSchema>

export const FragmentIntervalMSSchema = Type.Integer({
  ref: 'FragmentIntervalMS',
  minimum: 1,
  description:
    "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
})

export type FragmentIntervalMS = Static<typeof FragmentIntervalMSSchema>

export const GetFuotaTaskResponseSchema = Type.Object(
  {
    Arn: Type.Optional(FuotaTaskArnSchema),
    Id: Type.Optional(FuotaTaskIdSchema),
    Status: Type.Optional(FuotaTaskStatusSchema),
    Name: Type.Optional(FuotaTaskNameSchema),
    Description: Type.Optional(DescriptionSchema),
    LoRaWAN: Type.Optional(LoRaWANFuotaTaskGetInfoSchema),
    FirmwareUpdateImage: Type.Optional(FirmwareUpdateImageSchema),
    FirmwareUpdateRole: Type.Optional(FirmwareUpdateRoleSchema),
    CreatedAt: Type.Optional(CreatedAtSchema),
    RedundancyPercent: Type.Optional(RedundancyPercentSchema),
    FragmentSizeBytes: Type.Optional(FragmentSizeBytesSchema),
    FragmentIntervalMS: Type.Optional(FragmentIntervalMSSchema),
  },
  { ref: 'GetFuotaTaskResponse' },
)

export type GetFuotaTaskResponse = Static<typeof GetFuotaTaskResponseSchema>

export const WirelessGatewayTypeSchema = Type.Literal('LoRaWAN', {
  ref: 'WirelessGatewayType',
  description: 'The wireless gateway type.',
})

export type WirelessGatewayType = Static<typeof WirelessGatewayTypeSchema>

export const WirelessGatewayEventSchema = Type.Union(
  [Type.Literal('CUPS_Request'), Type.Literal('Certificate')],
  {
    ref: 'WirelessGatewayEvent',
    description: 'The event for a log message, if the log message is tied to a wireless gateway.',
  },
)

export type WirelessGatewayEvent = Static<typeof WirelessGatewayEventSchema>

export const WirelessGatewayEventLogOptionSchema = Type.Object(
  { Event: WirelessGatewayEventSchema, LogLevel: LogLevelSchema },
  {
    ref: 'WirelessGatewayEventLogOption',
    description:
      '<p>The log options for a wireless gateway event and can be used to set log levels for a specific wireless gateway event.</p> <p>For a LoRaWAN gateway, possible events for a log message are <code>CUPS_Request</code> and <code>Certificate</code>.</p>',
  },
)

export type WirelessGatewayEventLogOption = Static<typeof WirelessGatewayEventLogOptionSchema>

export const WirelessGatewayEventLogOptionListSchema = Type.Array(
  WirelessGatewayEventLogOptionSchema,
  {
    ref: 'WirelessGatewayEventLogOptionList',
    description: 'The list of wireless gateway event log options.',
  },
)

export type WirelessGatewayEventLogOptionList = Static<
  typeof WirelessGatewayEventLogOptionListSchema
>

export const WirelessGatewayLogOptionSchema = Type.Object(
  {
    Type: WirelessGatewayTypeSchema,
    LogLevel: LogLevelSchema,
    Events: Type.Optional(WirelessGatewayEventLogOptionListSchema),
  },
  {
    ref: 'WirelessGatewayLogOption',
    description:
      'The log options for wireless gateways and can be used to set log levels for a specific type of wireless gateway.',
  },
)

export type WirelessGatewayLogOption = Static<typeof WirelessGatewayLogOptionSchema>

export const WirelessGatewayLogOptionListSchema = Type.Array(WirelessGatewayLogOptionSchema, {
  ref: 'WirelessGatewayLogOptionList',
  description: 'The list of wireless gateway log options.',
})

export type WirelessGatewayLogOptionList = Static<typeof WirelessGatewayLogOptionListSchema>

export const WirelessDeviceTypeSchema = Type.Union(
  [Type.Literal('Sidewalk'), Type.Literal('LoRaWAN')],
  { ref: 'WirelessDeviceType' },
)

export type WirelessDeviceType = Static<typeof WirelessDeviceTypeSchema>

export const WirelessDeviceEventSchema = Type.Union(
  [
    Type.Literal('Join'),
    Type.Literal('Rejoin'),
    Type.Literal('Uplink_Data'),
    Type.Literal('Downlink_Data'),
    Type.Literal('Registration'),
  ],
  {
    ref: 'WirelessDeviceEvent',
    description: 'The event for a log message, if the log message is tied to a wireless device.',
  },
)

export type WirelessDeviceEvent = Static<typeof WirelessDeviceEventSchema>

export const WirelessDeviceEventLogOptionSchema = Type.Object(
  { Event: WirelessDeviceEventSchema, LogLevel: LogLevelSchema },
  {
    ref: 'WirelessDeviceEventLogOption',
    description:
      '<p>The log options for a wireless device event and can be used to set log levels for a specific wireless device event.</p> <p>For a LoRaWAN device, possible events for a log messsage are: <code>Join</code>, <code>Rejoin</code>, <code>Downlink_Data</code>, and <code>Uplink_Data</code>. For a Sidewalk device, possible events for a log message are <code>Registration</code>, <code>Downlink_Data</code>, and <code>Uplink_Data</code>.</p>',
  },
)

export type WirelessDeviceEventLogOption = Static<typeof WirelessDeviceEventLogOptionSchema>

export const WirelessDeviceEventLogOptionListSchema = Type.Array(
  WirelessDeviceEventLogOptionSchema,
  {
    ref: 'WirelessDeviceEventLogOptionList',
    description: 'The list of wireless device event log options.',
  },
)

export type WirelessDeviceEventLogOptionList = Static<typeof WirelessDeviceEventLogOptionListSchema>

export const WirelessDeviceLogOptionSchema = Type.Object(
  {
    Type: Type.Intersect([
      WirelessDeviceTypeSchema,
      Type.Any({ description: 'The wireless device type.' }),
    ]),
    LogLevel: LogLevelSchema,
    Events: Type.Optional(WirelessDeviceEventLogOptionListSchema),
  },
  {
    ref: 'WirelessDeviceLogOption',
    description:
      'The log options for wireless devices and can be used to set log levels for a specific type of wireless device.',
  },
)

export type WirelessDeviceLogOption = Static<typeof WirelessDeviceLogOptionSchema>

export const WirelessDeviceLogOptionListSchema = Type.Array(WirelessDeviceLogOptionSchema, {
  ref: 'WirelessDeviceLogOptionList',
  description: 'The list of wireless device log options.',
})

export type WirelessDeviceLogOptionList = Static<typeof WirelessDeviceLogOptionListSchema>

export const GetLogLevelsByResourceTypesResponseSchema = Type.Object(
  {
    DefaultLogLevel: Type.Optional(LogLevelSchema),
    WirelessGatewayLogOptions: Type.Optional(WirelessGatewayLogOptionListSchema),
    WirelessDeviceLogOptions: Type.Optional(WirelessDeviceLogOptionListSchema),
  },
  { ref: 'GetLogLevelsByResourceTypesResponse' },
)

export type GetLogLevelsByResourceTypesResponse = Static<
  typeof GetLogLevelsByResourceTypesResponseSchema
>

export const MulticastGroupNameSchema = Type.String({
  ref: 'MulticastGroupName',
  maxLength: 256,
  description: 'The name of the multicast group.',
})

export type MulticastGroupName = Static<typeof MulticastGroupNameSchema>

export const MulticastGroupStatusSchema = Type.String({
  ref: 'MulticastGroupStatus',
  maxLength: 256,
  description: 'The status of the multicast group.',
})

export type MulticastGroupStatus = Static<typeof MulticastGroupStatusSchema>

export const NumberOfDevicesRequestedSchema = Type.Integer({
  ref: 'NumberOfDevicesRequested',
  description: 'Number of devices that are requested to be associated with the multicast group.',
})

export type NumberOfDevicesRequested = Static<typeof NumberOfDevicesRequestedSchema>

export const NumberOfDevicesInGroupSchema = Type.Integer({
  ref: 'NumberOfDevicesInGroup',
  description: 'Number of devices that are associated to the multicast group.',
})

export type NumberOfDevicesInGroup = Static<typeof NumberOfDevicesInGroupSchema>

export const LoRaWANMulticastGetSchema = Type.Object(
  {
    RfRegion: Type.Optional(SupportedRfRegionSchema),
    DlClass: Type.Optional(DlClassSchema),
    NumberOfDevicesRequested: Type.Optional(NumberOfDevicesRequestedSchema),
    NumberOfDevicesInGroup: Type.Optional(NumberOfDevicesInGroupSchema),
  },
  {
    ref: 'LoRaWANMulticastGet',
    description:
      'The LoRaWAN information that is to be returned from getting multicast group information.',
  },
)

export type LoRaWANMulticastGet = Static<typeof LoRaWANMulticastGetSchema>

export const GetMulticastGroupResponseSchema = Type.Object(
  {
    Arn: Type.Optional(MulticastGroupArnSchema),
    Id: Type.Optional(MulticastGroupIdSchema),
    Name: Type.Optional(MulticastGroupNameSchema),
    Description: Type.Optional(DescriptionSchema),
    Status: Type.Optional(MulticastGroupStatusSchema),
    LoRaWAN: Type.Optional(LoRaWANMulticastGetSchema),
    CreatedAt: Type.Optional(CreatedAtSchema),
  },
  { ref: 'GetMulticastGroupResponse' },
)

export type GetMulticastGroupResponse = Static<typeof GetMulticastGroupResponseSchema>

export const DlDrSchema = Type.Integer({
  ref: 'DlDr',
  minimum: 0,
  maximum: 15,
  description: 'Downlink data rate.',
})

export type DlDr = Static<typeof DlDrSchema>

export const DlFreqSchema = Type.Integer({
  ref: 'DlFreq',
  minimum: 100000000,
  maximum: 1000000000,
  description: 'Downlink frequency.',
})

export type DlFreq = Static<typeof DlFreqSchema>

export const SessionStartTimeTimestampSchema = Type.String({
  ref: 'SessionStartTimeTimestamp',
  format: 'date-time',
  description: 'Timestamp of when the multicast group session is to start.',
})

export type SessionStartTimeTimestamp = Static<typeof SessionStartTimeTimestampSchema>

export const SessionTimeoutSchema = Type.Integer({
  ref: 'SessionTimeout',
  minimum: 60,
  maximum: 172800,
  description: 'How long before a multicast group session is to timeout.',
})

export type SessionTimeout = Static<typeof SessionTimeoutSchema>

export const LoRaWANMulticastSessionSchema = Type.Object(
  {
    DlDr: Type.Optional(DlDrSchema),
    DlFreq: Type.Optional(DlFreqSchema),
    SessionStartTime: Type.Optional(SessionStartTimeTimestampSchema),
    SessionTimeout: Type.Optional(SessionTimeoutSchema),
    PingSlotPeriod: Type.Optional(
      Type.Intersect([
        PingSlotPeriodSchema,
        Type.Any({ description: 'The PingSlotPeriod value.' }),
      ]),
    ),
  },
  {
    ref: 'LoRaWANMulticastSession',
    description: 'The LoRaWAN information used with the multicast session.',
  },
)

export type LoRaWANMulticastSession = Static<typeof LoRaWANMulticastSessionSchema>

export const GetMulticastGroupSessionResponseSchema = Type.Object(
  { LoRaWAN: Type.Optional(LoRaWANMulticastSessionSchema) },
  { ref: 'GetMulticastGroupSessionResponse' },
)

export type GetMulticastGroupSessionResponse = Static<typeof GetMulticastGroupSessionResponseSchema>

export const TraceContentSchema = Type.Object(
  {
    WirelessDeviceFrameInfo: Type.Optional(WirelessDeviceFrameInfoSchema),
    LogLevel: Type.Optional(LogLevelSchema),
  },
  {
    ref: 'TraceContent',
    description: 'Trace content for your wireless gateway and wireless device resources.',
  },
)

export type TraceContent = Static<typeof TraceContentSchema>

export const WirelessDeviceListSchema = Type.Array(WirelessDeviceIdSchema, {
  ref: 'WirelessDeviceList',
  minItems: 0,
  maxItems: 250,
})

export type WirelessDeviceList = Static<typeof WirelessDeviceListSchema>

export const WirelessGatewayListSchema = Type.Array(WirelessGatewayIdSchema, {
  ref: 'WirelessGatewayList',
})

export type WirelessGatewayList = Static<typeof WirelessGatewayListSchema>

export const GetNetworkAnalyzerConfigurationResponseSchema = Type.Object(
  {
    TraceContent: Type.Optional(TraceContentSchema),
    WirelessDevices: Type.Optional(
      Type.Intersect([
        WirelessDeviceListSchema,
        Type.Any({
          description:
            'List of wireless gateway resources that have been added to the network analyzer configuration.',
        }),
      ]),
    ),
    WirelessGateways: Type.Optional(
      Type.Intersect([
        WirelessGatewayListSchema,
        Type.Any({
          description:
            'List of wireless gateway resources that have been added to the network analyzer configuration.',
        }),
      ]),
    ),
    Description: Type.Optional(DescriptionSchema),
    Arn: Type.Optional(
      Type.Intersect([
        NetworkAnalyzerConfigurationArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the new resource.' }),
      ]),
    ),
    Name: Type.Optional(NetworkAnalyzerConfigurationNameSchema),
  },
  { ref: 'GetNetworkAnalyzerConfigurationResponse' },
)

export type GetNetworkAnalyzerConfigurationResponse = Static<
  typeof GetNetworkAnalyzerConfigurationResponseSchema
>

export const FingerprintSchema = Type.String({
  ref: 'Fingerprint',
  pattern: '[a-fA-F0-9]{64}',
  minLength: 64,
  maxLength: 64,
})

export type Fingerprint = Static<typeof FingerprintSchema>

export const SidewalkAccountInfoWithFingerprintSchema = Type.Object(
  {
    AmazonId: Type.Optional(
      Type.Intersect([AmazonIdSchema, Type.Any({ description: 'The Sidewalk Amazon ID.' })]),
    ),
    Fingerprint: Type.Optional(
      Type.Intersect([
        FingerprintSchema,
        Type.Any({
          description: 'The fingerprint of the Sidewalk application server private key.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        PartnerAccountArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the resource.' }),
      ]),
    ),
  },
  {
    ref: 'SidewalkAccountInfoWithFingerprint',
    description: 'Information about a Sidewalk account.',
  },
)

export type SidewalkAccountInfoWithFingerprint = Static<
  typeof SidewalkAccountInfoWithFingerprintSchema
>

export const AccountLinkedSchema = Type.Boolean({ ref: 'AccountLinked' })

export type AccountLinked = Static<typeof AccountLinkedSchema>

export const GetPartnerAccountResponseSchema = Type.Object(
  {
    Sidewalk: Type.Optional(
      Type.Intersect([
        SidewalkAccountInfoWithFingerprintSchema,
        Type.Any({ description: 'The Sidewalk account credentials.' }),
      ]),
    ),
    AccountLinked: Type.Optional(
      Type.Intersect([
        AccountLinkedSchema,
        Type.Any({ description: 'Whether the partner account is linked to the AWS account.' }),
      ]),
    ),
  },
  { ref: 'GetPartnerAccountResponse' },
)

export type GetPartnerAccountResponse = Static<typeof GetPartnerAccountResponseSchema>

export const PositionCoordinateValueSchema = Type.Number({ ref: 'PositionCoordinateValue' })

export type PositionCoordinateValue = Static<typeof PositionCoordinateValueSchema>

export const PositionCoordinateSchema = Type.Array(PositionCoordinateValueSchema, {
  ref: 'PositionCoordinate',
})

export type PositionCoordinate = Static<typeof PositionCoordinateSchema>

export const HorizontalAccuracySchema = Type.Number({ ref: 'HorizontalAccuracy', minimum: 0 })

export type HorizontalAccuracy = Static<typeof HorizontalAccuracySchema>

export const VerticalAccuracySchema = Type.Number({ ref: 'VerticalAccuracy', minimum: 0 })

export type VerticalAccuracy = Static<typeof VerticalAccuracySchema>

export const AccuracySchema = Type.Object(
  {
    HorizontalAccuracy: Type.Optional(
      Type.Intersect([
        HorizontalAccuracySchema,
        Type.Any({
          description:
            'The horizontal accuracy of the estimated position, which is the difference between the estimated location and the actual device location.',
        }),
      ]),
    ),
    VerticalAccuracy: Type.Optional(
      Type.Intersect([
        VerticalAccuracySchema,
        Type.Any({
          description:
            'The vertical accuracy of the estimated position, which is the difference between the estimated altitude and actual device latitude in meters.',
        }),
      ]),
    ),
  },
  {
    ref: 'Accuracy',
    description:
      'The accuracy of the estimated position in meters. An empty value indicates that no position data is available. A value of ‘0.0’ value indicates that position data is available. This data corresponds to the position information that you specified instead of the position computed by solver.',
  },
)

export type Accuracy = Static<typeof AccuracySchema>

export const PositionSolverTypeSchema = Type.Literal('GNSS', { ref: 'PositionSolverType' })

export type PositionSolverType = Static<typeof PositionSolverTypeSchema>

export const PositionSolverProviderSchema = Type.Literal('Semtech', {
  ref: 'PositionSolverProvider',
})

export type PositionSolverProvider = Static<typeof PositionSolverProviderSchema>

export const PositionSolverVersionSchema = Type.String({
  ref: 'PositionSolverVersion',
  minLength: 0,
  maxLength: 50,
})

export type PositionSolverVersion = Static<typeof PositionSolverVersionSchema>

export const ISODateTimeStringSchema = Type.String({
  ref: 'ISODateTimeString',
  pattern:
    '^([\\+-]?\\d{4}(?!\\d{2}\\b))((-?)((0[1-9]|1[0-2])(\\3([12]\\d|0[1-9]|3[01]))?|W([0-4]\\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\\d|[12]\\d{2}|3([0-5]\\d|6[1-6])))([T\\s]((([01]\\d|2[0-3])((:?)[0-5]\\d)?|24\\:?00)([\\.,]\\d+(?!:))?)?(\\17[0-5]\\d([\\.,]\\d+)?)?([zZ]|([\\+-])([01]\\d|2[0-3]):?([0-5]\\d)?)?)?)?$',
})

export type ISODateTimeString = Static<typeof ISODateTimeStringSchema>

export const GetPositionResponseSchema = Type.Object(
  {
    Position: Type.Optional(
      Type.Intersect([
        PositionCoordinateSchema,
        Type.Any({ description: 'The position information of the resource.' }),
      ]),
    ),
    Accuracy: Type.Optional(
      Type.Intersect([
        AccuracySchema,
        Type.Any({
          description:
            'The accuracy of the estimated position in meters. An empty value indicates that no position data is available. A value of ‘0.0’ value indicates that position data is available. This data corresponds to the position information that you specified instead of the position computed by solver.',
        }),
      ]),
    ),
    SolverType: Type.Optional(
      Type.Intersect([
        PositionSolverTypeSchema,
        Type.Any({
          description: 'The type of solver used to identify the position of the resource.',
        }),
      ]),
    ),
    SolverProvider: Type.Optional(
      Type.Intersect([
        PositionSolverProviderSchema,
        Type.Any({ description: 'The vendor of the positioning solver.' }),
      ]),
    ),
    SolverVersion: Type.Optional(
      Type.Intersect([
        PositionSolverVersionSchema,
        Type.Any({ description: 'The version of the positioning solver.' }),
      ]),
    ),
    Timestamp: Type.Optional(
      Type.Intersect([
        ISODateTimeStringSchema,
        Type.Any({ description: "The timestamp at which the device's position was determined." }),
      ]),
    ),
  },
  {
    ref: 'GetPositionResponse',
    description: 'This operation is no longer supported.',
    deprecated: true,
  },
)

export type GetPositionResponse = Static<typeof GetPositionResponseSchema>

export const PositionConfigurationStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled')],
  { ref: 'PositionConfigurationStatus' },
)

export type PositionConfigurationStatus = Static<typeof PositionConfigurationStatusSchema>

export const PositionConfigurationFecSchema = Type.Union(
  [Type.Literal('ROSE'), Type.Literal('NONE')],
  { ref: 'PositionConfigurationFec' },
)

export type PositionConfigurationFec = Static<typeof PositionConfigurationFecSchema>

export const SemtechGnssDetailSchema = Type.Object(
  {
    Provider: Type.Optional(
      Type.Intersect([
        PositionSolverProviderSchema,
        Type.Any({ description: 'The vendor of the solver object.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        PositionSolverTypeSchema,
        Type.Any({ description: 'The type of positioning solver used.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        PositionConfigurationStatusSchema,
        Type.Any({ description: 'The status indicating whether the solver is enabled.' }),
      ]),
    ),
    Fec: Type.Optional(
      Type.Intersect([
        PositionConfigurationFecSchema,
        Type.Any({ description: 'Whether forward error correction is enabled.' }),
      ]),
    ),
  },
  { ref: 'SemtechGnssDetail', description: 'Details of the Semtech GNSS solver object.' },
)

export type SemtechGnssDetail = Static<typeof SemtechGnssDetailSchema>

export const PositionSolverDetailsSchema = Type.Object(
  {
    SemtechGnss: Type.Optional(
      Type.Intersect([
        SemtechGnssDetailSchema,
        Type.Any({ description: 'The Semtech GNSS solver object details.' }),
      ]),
    ),
  },
  { ref: 'PositionSolverDetails', description: 'The wrapper for position solver details.' },
)

export type PositionSolverDetails = Static<typeof PositionSolverDetailsSchema>

export const GetPositionConfigurationResponseSchema = Type.Object(
  {
    Solvers: Type.Optional(
      Type.Intersect([
        PositionSolverDetailsSchema,
        Type.Any({ description: 'The wrapper for the solver configuration details object.' }),
      ]),
    ),
    Destination: Type.Optional(
      Type.Intersect([
        DestinationNameSchema,
        Type.Any({
          description:
            "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
        }),
      ]),
    ),
  },
  {
    ref: 'GetPositionConfigurationResponse',
    description: 'This operation is no longer supported.',
    deprecated: true,
  },
)

export type GetPositionConfigurationResponse = Static<typeof GetPositionConfigurationResponseSchema>

export const GeoJsonPayloadSchema = Type.String({ ref: 'GeoJsonPayload' })

export type GeoJsonPayload = Static<typeof GeoJsonPayloadSchema>

export const GetPositionEstimateResponseSchema = Type.Object(
  {
    GeoJsonPayload: Type.Optional(
      Type.Intersect([
        GeoJsonPayloadSchema,
        Type.Any({
          description:
            'The position information of the resource, displayed as a JSON payload. The payload uses the GeoJSON format, which a format that\'s used to encode geographic data structures. For more information, see <a href="https://geojson.org/">GeoJSON</a>.',
        }),
      ]),
    ),
  },
  { ref: 'GetPositionEstimateResponse' },
)

export type GetPositionEstimateResponse = Static<typeof GetPositionEstimateResponseSchema>

export const MacAddressSchema = Type.String({
  ref: 'MacAddress',
  pattern: '^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$',
  minLength: 12,
  maxLength: 17,
})

export type MacAddress = Static<typeof MacAddressSchema>

export const RSSSchema = Type.Integer({ ref: 'RSS', minimum: -128, maximum: 0 })

export type RSS = Static<typeof RSSSchema>

export const WiFiAccessPointSchema = Type.Object(
  {
    MacAddress: Type.Intersect([MacAddressSchema, Type.Any({ description: 'Wi-Fi MAC Address.' })]),
    Rss: Type.Intersect([
      RSSSchema,
      Type.Any({ description: 'Received signal strength (dBm) of the WLAN measurement data.' }),
    ]),
  },
  { ref: 'WiFiAccessPoint', description: 'Wi-Fi access point.' },
)

export type WiFiAccessPoint = Static<typeof WiFiAccessPointSchema>

export const MCCSchema = Type.Integer({ ref: 'MCC', minimum: 200, maximum: 999 })

export type MCC = Static<typeof MCCSchema>

export const MNCSchema = Type.Integer({ ref: 'MNC', minimum: 0, maximum: 999 })

export type MNC = Static<typeof MNCSchema>

export const LACSchema = Type.Integer({ ref: 'LAC', minimum: 1, maximum: 65535 })

export type LAC = Static<typeof LACSchema>

export const GeranCidSchema = Type.Integer({ ref: 'GeranCid', minimum: 0, maximum: 65535 })

export type GeranCid = Static<typeof GeranCidSchema>

export const BSICSchema = Type.Integer({ ref: 'BSIC', minimum: 0, maximum: 63 })

export type BSIC = Static<typeof BSICSchema>

export const BCCHSchema = Type.Integer({ ref: 'BCCH', minimum: 0, maximum: 1023 })

export type BCCH = Static<typeof BCCHSchema>

export const GsmLocalIdSchema = Type.Object(
  {
    Bsic: Type.Intersect([
      BSICSchema,
      Type.Any({ description: 'GSM base station identity code (BSIC).' }),
    ]),
    Bcch: Type.Intersect([BCCHSchema, Type.Any({ description: 'GSM broadcast control channel.' })]),
  },
  {
    ref: 'GsmLocalId',
    description:
      'GSM local ID information, which corresponds to the local identification parameters of a GSM cell.',
  },
)

export type GsmLocalId = Static<typeof GsmLocalIdSchema>

export const GsmTimingAdvanceSchema = Type.Integer({
  ref: 'GsmTimingAdvance',
  minimum: 0,
  maximum: 63,
})

export type GsmTimingAdvance = Static<typeof GsmTimingAdvanceSchema>

export const RxLevelSchema = Type.Integer({ ref: 'RxLevel', minimum: -110, maximum: -25 })

export type RxLevel = Static<typeof RxLevelSchema>

export const GlobalIdentitySchema = Type.Object(
  {
    Lac: Type.Intersect([
      LACSchema,
      Type.Any({ description: 'Location area code of the global identity.' }),
    ]),
    GeranCid: Type.Intersect([
      GeranCidSchema,
      Type.Any({ description: 'GERAN (GSM EDGE Radio Access Network) cell global identifier.' }),
    ]),
  },
  { ref: 'GlobalIdentity', description: 'Global identity information.' },
)

export type GlobalIdentity = Static<typeof GlobalIdentitySchema>

export const GsmNmrObjSchema = Type.Object(
  {
    Bsic: Type.Intersect([
      BSICSchema,
      Type.Any({ description: 'GSM base station identity code (BSIC).' }),
    ]),
    Bcch: Type.Intersect([BCCHSchema, Type.Any({ description: 'GSM broadcast control channel.' })]),
    RxLevel: Type.Optional(
      Type.Intersect([
        RxLevelSchema,
        Type.Any({
          description:
            'Rx level, which is the received signal power, measured in dBm (decibel-milliwatts).',
        }),
      ]),
    ),
    GlobalIdentity: Type.Optional(
      Type.Intersect([
        GlobalIdentitySchema,
        Type.Any({ description: 'Global identity information of the GSM object.' }),
      ]),
    ),
  },
  { ref: 'GsmNmrObj', description: 'GSM object for network measurement reports.' },
)

export type GsmNmrObj = Static<typeof GsmNmrObjSchema>

export const GsmNmrListSchema = Type.Array(GsmNmrObjSchema, {
  ref: 'GsmNmrList',
  minItems: 1,
  maxItems: 32,
})

export type GsmNmrList = Static<typeof GsmNmrListSchema>

export const GsmObjSchema = Type.Object(
  {
    Mcc: Type.Intersect([MCCSchema, Type.Any({ description: 'Mobile Country Code.' })]),
    Mnc: Type.Intersect([MNCSchema, Type.Any({ description: 'Mobile Network Code.' })]),
    Lac: Type.Intersect([LACSchema, Type.Any({ description: 'Location area code.' })]),
    GeranCid: Type.Intersect([
      GeranCidSchema,
      Type.Any({ description: 'GERAN (GSM EDGE Radio Access Network) Cell Global Identifier.' }),
    ]),
    GsmLocalId: Type.Optional(
      Type.Intersect([
        GsmLocalIdSchema,
        Type.Any({ description: 'GSM local identification (local ID) information.' }),
      ]),
    ),
    GsmTimingAdvance: Type.Optional(
      Type.Intersect([
        GsmTimingAdvanceSchema,
        Type.Any({
          description:
            'Timing advance value, which corresponds to the length of time a signal takes to reach the base station from a mobile phone.',
        }),
      ]),
    ),
    RxLevel: Type.Optional(
      Type.Intersect([
        RxLevelSchema,
        Type.Any({
          description:
            'Rx level, which is the received signal power, measured in dBm (decibel-milliwatts).',
        }),
      ]),
    ),
    GsmNmr: Type.Optional(
      Type.Intersect([
        GsmNmrListSchema,
        Type.Any({ description: 'GSM object for network measurement reports.' }),
      ]),
    ),
  },
  { ref: 'GsmObj', description: 'GSM object.' },
)

export type GsmObj = Static<typeof GsmObjSchema>

export const GsmListSchema = Type.Array(GsmObjSchema, { ref: 'GsmList', minItems: 1, maxItems: 16 })

export type GsmList = Static<typeof GsmListSchema>

export const UtranCidSchema = Type.Integer({ ref: 'UtranCid', minimum: 0, maximum: 268435455 })

export type UtranCid = Static<typeof UtranCidSchema>

export const UARFCNDLSchema = Type.Integer({ ref: 'UARFCNDL', minimum: 0, maximum: 16383 })

export type UARFCNDL = Static<typeof UARFCNDLSchema>

export const PSCSchema = Type.Integer({ ref: 'PSC', minimum: 0, maximum: 511 })

export type PSC = Static<typeof PSCSchema>

export const WcdmaLocalIdSchema = Type.Object(
  {
    Uarfcndl: Type.Intersect([
      UARFCNDLSchema,
      Type.Any({ description: 'WCDMA UTRA Absolute RF Channel Number downlink.' }),
    ]),
    Psc: Type.Intersect([PSCSchema, Type.Any({ description: 'Primary Scrambling Code.' })]),
  },
  { ref: 'WcdmaLocalId', description: 'WCDMA local identification (local ID) information.' },
)

export type WcdmaLocalId = Static<typeof WcdmaLocalIdSchema>

export const RSCPSchema = Type.Integer({ ref: 'RSCP', minimum: -120, maximum: -25 })

export type RSCP = Static<typeof RSCPSchema>

export const PathLossSchema = Type.Integer({ ref: 'PathLoss', minimum: 46, maximum: 158 })

export type PathLoss = Static<typeof PathLossSchema>

export const WcdmaNmrObjSchema = Type.Object(
  {
    Uarfcndl: Type.Intersect([
      UARFCNDLSchema,
      Type.Any({ description: 'WCDMA UTRA Absolute RF Channel Number downlink.' }),
    ]),
    Psc: Type.Intersect([PSCSchema, Type.Any({ description: 'Primary Scrambling Code.' })]),
    UtranCid: Type.Intersect([
      UtranCidSchema,
      Type.Any({
        description: 'UTRAN (UMTS Terrestrial Radio Access Network) Cell Global Identifier.',
      }),
    ]),
    Rscp: Type.Optional(
      Type.Intersect([
        RSCPSchema,
        Type.Any({ description: 'Received Signal Code Power (signal power) (dBm)' }),
      ]),
    ),
    PathLoss: Type.Optional(
      Type.Intersect([
        PathLossSchema,
        Type.Any({
          description:
            'Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as it propagates through space.',
        }),
      ]),
    ),
  },
  { ref: 'WcdmaNmrObj', description: 'Network Measurement Reports.' },
)

export type WcdmaNmrObj = Static<typeof WcdmaNmrObjSchema>

export const WcdmaNmrListSchema = Type.Array(WcdmaNmrObjSchema, {
  ref: 'WcdmaNmrList',
  minItems: 1,
  maxItems: 32,
})

export type WcdmaNmrList = Static<typeof WcdmaNmrListSchema>

export const WcdmaObjSchema = Type.Object(
  {
    Mcc: Type.Intersect([MCCSchema, Type.Any({ description: 'Mobile Country Code.' })]),
    Mnc: Type.Intersect([MNCSchema, Type.Any({ description: 'Mobile Network Code.' })]),
    Lac: Type.Optional(
      Type.Intersect([LACSchema, Type.Any({ description: 'Location Area Code.' })]),
    ),
    UtranCid: Type.Intersect([
      UtranCidSchema,
      Type.Any({
        description: 'UTRAN (UMTS Terrestrial Radio Access Network) Cell Global Identifier.',
      }),
    ]),
    WcdmaLocalId: Type.Optional(
      Type.Intersect([
        WcdmaLocalIdSchema,
        Type.Any({ description: 'WCDMA local ID information.' }),
      ]),
    ),
    Rscp: Type.Optional(
      Type.Intersect([
        RSCPSchema,
        Type.Any({ description: 'Received Signal Code Power (signal power) (dBm).' }),
      ]),
    ),
    PathLoss: Type.Optional(
      Type.Intersect([
        PathLossSchema,
        Type.Any({
          description:
            'Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as it propagates through space.',
        }),
      ]),
    ),
    WcdmaNmr: Type.Optional(
      Type.Intersect([
        WcdmaNmrListSchema,
        Type.Any({ description: 'WCDMA object for network measurement reports.' }),
      ]),
    ),
  },
  { ref: 'WcdmaObj', description: 'WCDMA.' },
)

export type WcdmaObj = Static<typeof WcdmaObjSchema>

export const WcdmaListSchema = Type.Array(WcdmaObjSchema, {
  ref: 'WcdmaList',
  minItems: 1,
  maxItems: 16,
})

export type WcdmaList = Static<typeof WcdmaListSchema>

export const UARFCNSchema = Type.Integer({ ref: 'UARFCN', minimum: 0, maximum: 16383 })

export type UARFCN = Static<typeof UARFCNSchema>

export const CellParamsSchema = Type.Integer({ ref: 'CellParams', minimum: 0, maximum: 127 })

export type CellParams = Static<typeof CellParamsSchema>

export const TdscdmaLocalIdSchema = Type.Object(
  {
    Uarfcn: Type.Intersect([
      UARFCNSchema,
      Type.Any({
        description:
          'TD-SCDMA UTRA (Universal Terrestrial Radio Access Network) absolute RF channel number (UARFCN).',
      }),
    ]),
    CellParams: Type.Intersect([
      CellParamsSchema,
      Type.Any({ description: 'Cell parameters for TD-SCDMA.' }),
    ]),
  },
  { ref: 'TdscdmaLocalId', description: 'TD-SCDMA local identification (local Id) information.' },
)

export type TdscdmaLocalId = Static<typeof TdscdmaLocalIdSchema>

export const TdscdmaTimingAdvanceSchema = Type.Integer({
  ref: 'TdscdmaTimingAdvance',
  minimum: 0,
  maximum: 1530,
})

export type TdscdmaTimingAdvance = Static<typeof TdscdmaTimingAdvanceSchema>

export const TdscdmaNmrObjSchema = Type.Object(
  {
    Uarfcn: Type.Intersect([
      UARFCNSchema,
      Type.Any({
        description:
          'TD-SCDMA UTRA (Universal Terrestrial Radio Access Network) absolute RF channel number.',
      }),
    ]),
    CellParams: Type.Intersect([
      CellParamsSchema,
      Type.Any({ description: 'Cell parameters for TD-SCDMA network measurement reports object.' }),
    ]),
    UtranCid: Type.Optional(
      Type.Intersect([
        UtranCidSchema,
        Type.Any({
          description: 'UTRAN (UMTS Terrestrial Radio Access Network) cell global identifier.',
        }),
      ]),
    ),
    Rscp: Type.Optional(
      Type.Intersect([
        RSCPSchema,
        Type.Any({
          description: 'Code power of the received signal, measured in decibel-milliwatts (dBm).',
        }),
      ]),
    ),
    PathLoss: Type.Optional(
      Type.Intersect([
        PathLossSchema,
        Type.Any({
          description:
            'Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as it propagates through space.',
        }),
      ]),
    ),
  },
  { ref: 'TdscdmaNmrObj', description: 'TD-SCDMA object for network measurement reports.' },
)

export type TdscdmaNmrObj = Static<typeof TdscdmaNmrObjSchema>

export const TdscdmaNmrListSchema = Type.Array(TdscdmaNmrObjSchema, {
  ref: 'TdscdmaNmrList',
  minItems: 1,
  maxItems: 32,
})

export type TdscdmaNmrList = Static<typeof TdscdmaNmrListSchema>

export const TdscdmaObjSchema = Type.Object(
  {
    Mcc: Type.Intersect([MCCSchema, Type.Any({ description: 'Mobile Country Code.' })]),
    Mnc: Type.Intersect([MNCSchema, Type.Any({ description: 'Mobile Network Code.' })]),
    Lac: Type.Optional(
      Type.Intersect([LACSchema, Type.Any({ description: 'Location Area Code.' })]),
    ),
    UtranCid: Type.Intersect([
      UtranCidSchema,
      Type.Any({
        description: 'UTRAN (UMTS Terrestrial Radio Access Network) Cell Global Identifier.',
      }),
    ]),
    TdscdmaLocalId: Type.Optional(
      Type.Intersect([
        TdscdmaLocalIdSchema,
        Type.Any({ description: 'TD-SCDMA local identification (local ID) information.' }),
      ]),
    ),
    TdscdmaTimingAdvance: Type.Optional(
      Type.Intersect([
        TdscdmaTimingAdvanceSchema,
        Type.Any({ description: 'TD-SCDMA Timing advance.' }),
      ]),
    ),
    Rscp: Type.Optional(
      Type.Intersect([
        RSCPSchema,
        Type.Any({
          description:
            'Signal power of the received signal (Received Signal Code Power), measured in decibel-milliwatts (dBm).',
        }),
      ]),
    ),
    PathLoss: Type.Optional(
      Type.Intersect([
        PathLossSchema,
        Type.Any({
          description:
            'Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as it propagates through space.',
        }),
      ]),
    ),
    TdscdmaNmr: Type.Optional(
      Type.Intersect([
        TdscdmaNmrListSchema,
        Type.Any({ description: 'TD-SCDMA object for network measurement reports.' }),
      ]),
    ),
  },
  { ref: 'TdscdmaObj', description: 'TD-SCDMA object.' },
)

export type TdscdmaObj = Static<typeof TdscdmaObjSchema>

export const TdscdmaListSchema = Type.Array(TdscdmaObjSchema, {
  ref: 'TdscdmaList',
  minItems: 1,
  maxItems: 16,
})

export type TdscdmaList = Static<typeof TdscdmaListSchema>

export const EutranCidSchema = Type.Integer({ ref: 'EutranCid', minimum: 0, maximum: 268435455 })

export type EutranCid = Static<typeof EutranCidSchema>

export const TACSchema = Type.Integer({ ref: 'TAC', minimum: 0, maximum: 65535 })

export type TAC = Static<typeof TACSchema>

export const PCISchema = Type.Integer({ ref: 'PCI', minimum: 0, maximum: 503 })

export type PCI = Static<typeof PCISchema>

export const EARFCNSchema = Type.Integer({ ref: 'EARFCN', minimum: 0, maximum: 262143 })

export type EARFCN = Static<typeof EARFCNSchema>

export const LteLocalIdSchema = Type.Object(
  {
    Pci: Type.Intersect([PCISchema, Type.Any({ description: 'Physical cell ID.' })]),
    Earfcn: Type.Intersect([
      EARFCNSchema,
      Type.Any({
        description:
          'Evolved universal terrestrial radio access (E-UTRA) absolute radio frequency channel number (FCN).',
      }),
    ]),
  },
  { ref: 'LteLocalId', description: 'LTE local identification (local ID) information.' },
)

export type LteLocalId = Static<typeof LteLocalIdSchema>

export const LteTimingAdvanceSchema = Type.Integer({
  ref: 'LteTimingAdvance',
  minimum: 0,
  maximum: 1282,
})

export type LteTimingAdvance = Static<typeof LteTimingAdvanceSchema>

export const RSRPSchema = Type.Integer({ ref: 'RSRP', minimum: -140, maximum: -44 })

export type RSRP = Static<typeof RSRPSchema>

export const RSRQSchema = Type.Number({ ref: 'RSRQ', minimum: -19.5, maximum: -3 })

export type RSRQ = Static<typeof RSRQSchema>

export const NRCapableSchema = Type.Boolean({ ref: 'NRCapable' })

export type NRCapable = Static<typeof NRCapableSchema>

export const LteNmrObjSchema = Type.Object(
  {
    Pci: Type.Intersect([PCISchema, Type.Any({ description: 'Physical cell ID.' })]),
    Earfcn: Type.Intersect([
      EARFCNSchema,
      Type.Any({
        description:
          'E-UTRA (Evolved universal terrestrial Radio Access) absolute radio frequency channel Number (EARFCN).',
      }),
    ]),
    EutranCid: Type.Intersect([
      EutranCidSchema,
      Type.Any({
        description:
          'E-UTRAN (Evolved Universal Terrestrial Radio Access Network) cell global identifier (EUTRANCID).',
      }),
    ]),
    Rsrp: Type.Optional(
      Type.Intersect([
        RSRPSchema,
        Type.Any({
          description:
            'Signal power of the reference signal received, measured in dBm (decibel-milliwatts).',
        }),
      ]),
    ),
    Rsrq: Type.Optional(
      Type.Intersect([
        RSRQSchema,
        Type.Any({
          description:
            'Signal quality of the reference Signal received, measured in decibels (dB).',
        }),
      ]),
    ),
  },
  { ref: 'LteNmrObj', description: 'LTE object for network measurement reports.' },
)

export type LteNmrObj = Static<typeof LteNmrObjSchema>

export const LteNmrListSchema = Type.Array(LteNmrObjSchema, {
  ref: 'LteNmrList',
  minItems: 1,
  maxItems: 32,
})

export type LteNmrList = Static<typeof LteNmrListSchema>

export const LteObjSchema = Type.Object(
  {
    Mcc: Type.Intersect([MCCSchema, Type.Any({ description: 'Mobile Country Code.' })]),
    Mnc: Type.Intersect([MNCSchema, Type.Any({ description: 'Mobile Network Code.' })]),
    EutranCid: Type.Intersect([
      EutranCidSchema,
      Type.Any({
        description:
          'E-UTRAN (Evolved Universal Terrestrial Radio Access Network) Cell Global Identifier.',
      }),
    ]),
    Tac: Type.Optional(
      Type.Intersect([TACSchema, Type.Any({ description: 'LTE tracking area code.' })]),
    ),
    LteLocalId: Type.Optional(
      Type.Intersect([
        LteLocalIdSchema,
        Type.Any({ description: 'LTE local identification (local ID) information.' }),
      ]),
    ),
    LteTimingAdvance: Type.Optional(
      Type.Intersect([LteTimingAdvanceSchema, Type.Any({ description: 'LTE timing advance.' })]),
    ),
    Rsrp: Type.Optional(
      Type.Intersect([
        RSRPSchema,
        Type.Any({
          description:
            'Signal power of the reference signal received, measured in dBm (decibel-milliwatts).',
        }),
      ]),
    ),
    Rsrq: Type.Optional(
      Type.Intersect([
        RSRQSchema,
        Type.Any({
          description:
            'Signal quality of the reference Signal received, measured in decibels (dB).',
        }),
      ]),
    ),
    NrCapable: Type.Optional(
      Type.Intersect([
        NRCapableSchema,
        Type.Any({
          description:
            'Parameter that determines whether the LTE object is capable of supporting NR (new radio).',
        }),
      ]),
    ),
    LteNmr: Type.Optional(
      Type.Intersect([
        LteNmrListSchema,
        Type.Any({ description: 'LTE object for network measurement reports.' }),
      ]),
    ),
  },
  { ref: 'LteObj', description: 'LTE object.' },
)

export type LteObj = Static<typeof LteObjSchema>

export const LteListSchema = Type.Array(LteObjSchema, { ref: 'LteList', minItems: 1, maxItems: 16 })

export type LteList = Static<typeof LteListSchema>

export const SystemIdSchema = Type.Integer({ ref: 'SystemId', minimum: 1, maximum: 32767 })

export type SystemId = Static<typeof SystemIdSchema>

export const NetworkIdSchema = Type.Integer({ ref: 'NetworkId', minimum: 0, maximum: 65535 })

export type NetworkId = Static<typeof NetworkIdSchema>

export const BaseStationIdSchema = Type.Integer({
  ref: 'BaseStationId',
  minimum: 0,
  maximum: 65535,
})

export type BaseStationId = Static<typeof BaseStationIdSchema>

export const RegistrationZoneSchema = Type.Integer({
  ref: 'RegistrationZone',
  minimum: 0,
  maximum: 4095,
})

export type RegistrationZone = Static<typeof RegistrationZoneSchema>

export const PnOffsetSchema = Type.Integer({ ref: 'PnOffset', minimum: 0, maximum: 511 })

export type PnOffset = Static<typeof PnOffsetSchema>

export const CdmaChannelSchema = Type.Integer({ ref: 'CdmaChannel', minimum: 0, maximum: 4095 })

export type CdmaChannel = Static<typeof CdmaChannelSchema>

export const CdmaLocalIdSchema = Type.Object(
  {
    PnOffset: Type.Intersect([
      PnOffsetSchema,
      Type.Any({
        description:
          'Pseudo-noise offset, which is a characteristic of the signal from a cell on a radio tower.',
      }),
    ]),
    CdmaChannel: Type.Intersect([
      CdmaChannelSchema,
      Type.Any({ description: 'CDMA channel information.' }),
    ]),
  },
  {
    ref: 'CdmaLocalId',
    description:
      'CDMA local ID information, which corresponds to the local identification parameters of a CDMA cell.',
  },
)

export type CdmaLocalId = Static<typeof CdmaLocalIdSchema>

export const PilotPowerSchema = Type.Integer({ ref: 'PilotPower', minimum: -142, maximum: -49 })

export type PilotPower = Static<typeof PilotPowerSchema>

export const BaseLatSchema = Type.Number({ ref: 'BaseLat', minimum: -90, maximum: 90 })

export type BaseLat = Static<typeof BaseLatSchema>

export const BaseLngSchema = Type.Number({ ref: 'BaseLng', minimum: -180, maximum: 180 })

export type BaseLng = Static<typeof BaseLngSchema>

export const CdmaNmrObjSchema = Type.Object(
  {
    PnOffset: Type.Intersect([
      PnOffsetSchema,
      Type.Any({
        description:
          'Pseudo-noise offset, which is a characteristic of the signal from a cell on a radio tower.',
      }),
    ]),
    CdmaChannel: Type.Intersect([
      CdmaChannelSchema,
      Type.Any({ description: 'CDMA channel information.' }),
    ]),
    PilotPower: Type.Optional(
      Type.Intersect([
        PilotPowerSchema,
        Type.Any({
          description:
            'Transmit power level of the pilot signal, measured in dBm (decibel-milliwatts).',
        }),
      ]),
    ),
    BaseStationId: Type.Optional(
      Type.Intersect([
        BaseStationIdSchema,
        Type.Any({ description: 'CDMA base station ID (BSID).' }),
      ]),
    ),
  },
  { ref: 'CdmaNmrObj', description: 'CDMA object for network measurement reports.' },
)

export type CdmaNmrObj = Static<typeof CdmaNmrObjSchema>

export const CdmaNmrListSchema = Type.Array(CdmaNmrObjSchema, {
  ref: 'CdmaNmrList',
  minItems: 1,
  maxItems: 32,
})

export type CdmaNmrList = Static<typeof CdmaNmrListSchema>

export const CdmaObjSchema = Type.Object(
  {
    SystemId: Type.Intersect([SystemIdSchema, Type.Any({ description: 'CDMA system ID (SID).' })]),
    NetworkId: Type.Intersect([
      NetworkIdSchema,
      Type.Any({ description: 'CDMA network ID (NID).' }),
    ]),
    BaseStationId: Type.Intersect([
      BaseStationIdSchema,
      Type.Any({ description: 'CDMA base station ID (BSID).' }),
    ]),
    RegistrationZone: Type.Optional(
      Type.Intersect([
        RegistrationZoneSchema,
        Type.Any({ description: 'CDMA registration zone (RZ).' }),
      ]),
    ),
    CdmaLocalId: Type.Optional(
      Type.Intersect([
        CdmaLocalIdSchema,
        Type.Any({ description: 'CDMA local identification (local ID) parameters.' }),
      ]),
    ),
    PilotPower: Type.Optional(
      Type.Intersect([
        PilotPowerSchema,
        Type.Any({
          description:
            'Transmit power level of the pilot signal, measured in dBm (decibel-milliwatts).',
        }),
      ]),
    ),
    BaseLat: Type.Optional(
      Type.Intersect([
        BaseLatSchema,
        Type.Any({ description: 'CDMA base station latitude in degrees.' }),
      ]),
    ),
    BaseLng: Type.Optional(
      Type.Intersect([
        BaseLngSchema,
        Type.Any({ description: 'CDMA base station longitude in degrees.' }),
      ]),
    ),
    CdmaNmr: Type.Optional(
      Type.Intersect([
        CdmaNmrListSchema,
        Type.Any({ description: 'CDMA network measurement reports.' }),
      ]),
    ),
  },
  { ref: 'CdmaObj', description: 'CDMA (Code-division multiple access) object.' },
)

export type CdmaObj = Static<typeof CdmaObjSchema>

export const CdmaListSchema = Type.Array(CdmaObjSchema, {
  ref: 'CdmaList',
  minItems: 1,
  maxItems: 16,
})

export type CdmaList = Static<typeof CdmaListSchema>

export const IPAddressSchema = Type.String({ ref: 'IPAddress' })

export type IPAddress = Static<typeof IPAddressSchema>

export const GnssNavSchema = Type.String({ ref: 'GnssNav', maxLength: 2048 })

export type GnssNav = Static<typeof GnssNavSchema>

export const GPSTSchema = Type.Number({ ref: 'GPST' })

export type GPST = Static<typeof GPSTSchema>

export const CaptureTimeAccuracySchema = Type.Number({ ref: 'CaptureTimeAccuracy' })

export type CaptureTimeAccuracy = Static<typeof CaptureTimeAccuracySchema>

export const CoordinateSchema = Type.Number({ ref: 'Coordinate' })

export type Coordinate = Static<typeof CoordinateSchema>

export const AssistPositionSchema = Type.Array(CoordinateSchema, {
  ref: 'AssistPosition',
  minItems: 2,
  maxItems: 2,
})

export type AssistPosition = Static<typeof AssistPositionSchema>

export const Use2DSolverSchema = Type.Boolean({ ref: 'Use2DSolver' })

export type Use2DSolver = Static<typeof Use2DSolverSchema>

export const SidewalkEventNotificationConfigurationsSchema = Type.Object(
  {
    AmazonIdEventTopic: Type.Optional(
      Type.Intersect([
        EventNotificationTopicStatusSchema,
        Type.Any({
          description: 'Denotes whether the Amazon ID event topic is enabled or disabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'SidewalkEventNotificationConfigurations',
    description:
      ' <code>SidewalkEventNotificationConfigurations</code> object, which is the event configuration object for Sidewalk-related event topics.',
  },
)

export type SidewalkEventNotificationConfigurations = Static<
  typeof SidewalkEventNotificationConfigurationsSchema
>

export const DeviceRegistrationStateEventConfigurationSchema = Type.Object(
  {
    Sidewalk: Type.Optional(
      Type.Intersect([
        SidewalkEventNotificationConfigurationsSchema,
        Type.Any({
          description:
            'Device registration state event configuration object for enabling or disabling Sidewalk related event topics.',
        }),
      ]),
    ),
    WirelessDeviceIdEventTopic: Type.Optional(
      Type.Intersect([
        EventNotificationTopicStatusSchema,
        Type.Any({
          description:
            'Denotes whether the wireless device ID device registration state event topic is enabled or disabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeviceRegistrationStateEventConfiguration',
    description:
      'Device registration state event configuration object for enabling and disabling relevant topics.',
  },
)

export type DeviceRegistrationStateEventConfiguration = Static<
  typeof DeviceRegistrationStateEventConfigurationSchema
>

export const ProximityEventConfigurationSchema = Type.Object(
  {
    Sidewalk: Type.Optional(
      Type.Intersect([
        SidewalkEventNotificationConfigurationsSchema,
        Type.Any({
          description:
            'Proximity event configuration object for enabling or disabling Sidewalk related event topics.',
        }),
      ]),
    ),
    WirelessDeviceIdEventTopic: Type.Optional(
      Type.Intersect([
        EventNotificationTopicStatusSchema,
        Type.Any({
          description:
            'Denotes whether the wireless device ID proximity event topic is enabled or disabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'ProximityEventConfiguration',
    description: 'Proximity event configuration object for enabling and disabling relevant topics.',
  },
)

export type ProximityEventConfiguration = Static<typeof ProximityEventConfigurationSchema>

export const LoRaWANJoinEventNotificationConfigurationsSchema = Type.Object(
  {
    DevEuiEventTopic: Type.Optional(
      Type.Intersect([
        EventNotificationTopicStatusSchema,
        Type.Any({
          description: 'Denotes whether the Dev EUI join event topic is enabled or disabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'LoRaWANJoinEventNotificationConfigurations',
    description: 'Object for LoRaWAN join resource type event configuration.',
  },
)

export type LoRaWANJoinEventNotificationConfigurations = Static<
  typeof LoRaWANJoinEventNotificationConfigurationsSchema
>

export const JoinEventConfigurationSchema = Type.Object(
  {
    LoRaWAN: Type.Optional(
      Type.Intersect([
        LoRaWANJoinEventNotificationConfigurationsSchema,
        Type.Any({
          description:
            'Join event configuration object for enabling or disabling LoRaWAN related event topics.',
        }),
      ]),
    ),
    WirelessDeviceIdEventTopic: Type.Optional(
      Type.Intersect([
        EventNotificationTopicStatusSchema,
        Type.Any({
          description:
            'Denotes whether the wireless device ID join event topic is enabled or disabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'JoinEventConfiguration',
    description: 'Join event configuration object for enabling or disabling topic.',
  },
)

export type JoinEventConfiguration = Static<typeof JoinEventConfigurationSchema>

export const LoRaWANConnectionStatusEventNotificationConfigurationsSchema = Type.Object(
  {
    GatewayEuiEventTopic: Type.Optional(
      Type.Intersect([
        EventNotificationTopicStatusSchema,
        Type.Any({
          description:
            'Denotes whether the gateway EUI connection status event topic is enabled or disabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'LoRaWANConnectionStatusEventNotificationConfigurations',
    description: 'Object for LoRaWAN connection status resource type event configuration.',
  },
)

export type LoRaWANConnectionStatusEventNotificationConfigurations = Static<
  typeof LoRaWANConnectionStatusEventNotificationConfigurationsSchema
>

export const ConnectionStatusEventConfigurationSchema = Type.Object(
  {
    LoRaWAN: Type.Optional(
      Type.Intersect([
        LoRaWANConnectionStatusEventNotificationConfigurationsSchema,
        Type.Any({
          description:
            'Connection status event configuration object for enabling or disabling LoRaWAN related event topics.',
        }),
      ]),
    ),
    WirelessGatewayIdEventTopic: Type.Optional(
      Type.Intersect([
        EventNotificationTopicStatusSchema,
        Type.Any({
          description:
            'Denotes whether the wireless gateway ID connection status event topic is enabled or disabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectionStatusEventConfiguration',
    description: 'Connection status event configuration object for enabling or disabling topic.',
  },
)

export type ConnectionStatusEventConfiguration = Static<
  typeof ConnectionStatusEventConfigurationSchema
>

export const MessageDeliveryStatusEventConfigurationSchema = Type.Object(
  {
    Sidewalk: Type.Optional(SidewalkEventNotificationConfigurationsSchema),
    WirelessDeviceIdEventTopic: Type.Optional(
      Type.Intersect([
        EventNotificationTopicStatusSchema,
        Type.Any({
          description:
            'Denotes whether the wireless device ID message delivery status event topic is enabled or disabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'MessageDeliveryStatusEventConfiguration',
    description:
      'Message delivery status event configuration object for enabling and disabling relevant topics.',
  },
)

export type MessageDeliveryStatusEventConfiguration = Static<
  typeof MessageDeliveryStatusEventConfigurationSchema
>

export const GetResourceEventConfigurationResponseSchema = Type.Object(
  {
    DeviceRegistrationState: Type.Optional(
      Type.Intersect([
        DeviceRegistrationStateEventConfigurationSchema,
        Type.Any({ description: 'Event configuration for the device registration state event.' }),
      ]),
    ),
    Proximity: Type.Optional(
      Type.Intersect([
        ProximityEventConfigurationSchema,
        Type.Any({ description: 'Event configuration for the proximity event.' }),
      ]),
    ),
    Join: Type.Optional(
      Type.Intersect([
        JoinEventConfigurationSchema,
        Type.Any({ description: 'Event configuration for the join event.' }),
      ]),
    ),
    ConnectionStatus: Type.Optional(
      Type.Intersect([
        ConnectionStatusEventConfigurationSchema,
        Type.Any({ description: 'Event configuration for the connection status event.' }),
      ]),
    ),
    MessageDeliveryStatus: Type.Optional(
      Type.Intersect([
        MessageDeliveryStatusEventConfigurationSchema,
        Type.Any({ description: 'Event configuration for the message delivery status event.' }),
      ]),
    ),
  },
  { ref: 'GetResourceEventConfigurationResponse' },
)

export type GetResourceEventConfigurationResponse = Static<
  typeof GetResourceEventConfigurationResponseSchema
>

export const GetResourceLogLevelResponseSchema = Type.Object(
  { LogLevel: Type.Optional(LogLevelSchema) },
  { ref: 'GetResourceLogLevelResponse' },
)

export type GetResourceLogLevelResponse = Static<typeof GetResourceLogLevelResponseSchema>

export const GetResourcePositionResponseSchema = Type.Object(
  {
    GeoJsonPayload: Type.Optional(
      Type.Intersect([
        GeoJsonPayloadSchema,
        Type.Any({
          description:
            'The position information of the resource, displayed as a JSON payload. The payload uses the GeoJSON format, which a format that\'s used to encode geographic data structures. For more information, see <a href="https://geojson.org/">GeoJSON</a>.',
        }),
      ]),
    ),
  },
  { ref: 'GetResourcePositionResponse' },
)

export type GetResourcePositionResponse = Static<typeof GetResourcePositionResponseSchema>

export const WirelessGatewayServiceTypeSchema = Type.Union(
  [Type.Literal('CUPS'), Type.Literal('LNS')],
  { ref: 'WirelessGatewayServiceType' },
)

export type WirelessGatewayServiceType = Static<typeof WirelessGatewayServiceTypeSchema>

export const EndPointSchema = Type.String({ ref: 'EndPoint', minLength: 1, maxLength: 256 })

export type EndPoint = Static<typeof EndPointSchema>

export const CertificatePEMSchema = Type.String({
  ref: 'CertificatePEM',
  pattern: '[^-A-Za-z0-9\\+/=]\\|=[^=]\\|=\\{3,\\}$\\{1,4096\\}',
  minLength: 1,
  maxLength: 4096,
})

export type CertificatePEM = Static<typeof CertificatePEMSchema>

export const GetServiceEndpointResponseSchema = Type.Object(
  {
    ServiceType: Type.Optional(
      Type.Intersect([
        WirelessGatewayServiceTypeSchema,
        Type.Any({ description: "The endpoint's service type." }),
      ]),
    ),
    ServiceEndpoint: Type.Optional(
      Type.Intersect([EndPointSchema, Type.Any({ description: 'The service endpoint value.' })]),
    ),
    ServerTrust: Type.Optional(
      Type.Intersect([
        CertificatePEMSchema,
        Type.Any({ description: 'The Root CA of the server trust certificate.' }),
      ]),
    ),
  },
  { ref: 'GetServiceEndpointResponse' },
)

export type GetServiceEndpointResponse = Static<typeof GetServiceEndpointResponseSchema>

export const ServiceProfileNameSchema = Type.String({ ref: 'ServiceProfileName', maxLength: 256 })

export type ServiceProfileName = Static<typeof ServiceProfileNameSchema>

export const UlRateSchema = Type.Integer({ ref: 'UlRate', minimum: 0, maximum: 2147483647 })

export type UlRate = Static<typeof UlRateSchema>

export const UlBucketSizeSchema = Type.Integer({
  ref: 'UlBucketSize',
  minimum: 0,
  maximum: 2147483647,
})

export type UlBucketSize = Static<typeof UlBucketSizeSchema>

export const UlRatePolicySchema = Type.String({ ref: 'UlRatePolicy', maxLength: 256 })

export type UlRatePolicy = Static<typeof UlRatePolicySchema>

export const DlRateSchema = Type.Integer({ ref: 'DlRate', minimum: 0, maximum: 2147483647 })

export type DlRate = Static<typeof DlRateSchema>

export const DlBucketSizeSchema = Type.Integer({
  ref: 'DlBucketSize',
  minimum: 0,
  maximum: 2147483647,
})

export type DlBucketSize = Static<typeof DlBucketSizeSchema>

export const DlRatePolicySchema = Type.String({ ref: 'DlRatePolicy', maxLength: 256 })

export type DlRatePolicy = Static<typeof DlRatePolicySchema>

export const DevStatusReqFreqSchema = Type.Integer({
  ref: 'DevStatusReqFreq',
  minimum: 0,
  maximum: 2147483647,
})

export type DevStatusReqFreq = Static<typeof DevStatusReqFreqSchema>

export const ReportDevStatusBatterySchema = Type.Boolean({ ref: 'ReportDevStatusBattery' })

export type ReportDevStatusBattery = Static<typeof ReportDevStatusBatterySchema>

export const ReportDevStatusMarginSchema = Type.Boolean({ ref: 'ReportDevStatusMargin' })

export type ReportDevStatusMargin = Static<typeof ReportDevStatusMarginSchema>

export const DrMinSchema = Type.Integer({ ref: 'DrMin', minimum: 0, maximum: 15 })

export type DrMin = Static<typeof DrMinSchema>

export const DrMaxSchema = Type.Integer({ ref: 'DrMax', minimum: 0, maximum: 15 })

export type DrMax = Static<typeof DrMaxSchema>

export const ChannelMaskSchema = Type.String({ ref: 'ChannelMask', maxLength: 2048 })

export type ChannelMask = Static<typeof ChannelMaskSchema>

export const HrAllowedSchema = Type.Boolean({ ref: 'HrAllowed' })

export type HrAllowed = Static<typeof HrAllowedSchema>

export const NwkGeoLocSchema = Type.Boolean({ ref: 'NwkGeoLoc' })

export type NwkGeoLoc = Static<typeof NwkGeoLocSchema>

export const TargetPerSchema = Type.Integer({ ref: 'TargetPer', minimum: 0, maximum: 100 })

export type TargetPer = Static<typeof TargetPerSchema>

export const MinGwDiversitySchema = Type.Integer({
  ref: 'MinGwDiversity',
  minimum: 1,
  maximum: 100,
})

export type MinGwDiversity = Static<typeof MinGwDiversitySchema>

export const LoRaWANGetServiceProfileInfoSchema = Type.Object(
  {
    UlRate: Type.Optional(
      Type.Intersect([UlRateSchema, Type.Any({ description: 'The ULRate value.' })]),
    ),
    UlBucketSize: Type.Optional(
      Type.Intersect([UlBucketSizeSchema, Type.Any({ description: 'The ULBucketSize value.' })]),
    ),
    UlRatePolicy: Type.Optional(
      Type.Intersect([UlRatePolicySchema, Type.Any({ description: 'The ULRatePolicy value.' })]),
    ),
    DlRate: Type.Optional(
      Type.Intersect([DlRateSchema, Type.Any({ description: 'The DLRate value.' })]),
    ),
    DlBucketSize: Type.Optional(
      Type.Intersect([DlBucketSizeSchema, Type.Any({ description: 'The DLBucketSize value.' })]),
    ),
    DlRatePolicy: Type.Optional(
      Type.Intersect([DlRatePolicySchema, Type.Any({ description: 'The DLRatePolicy value.' })]),
    ),
    AddGwMetadata: Type.Optional(
      Type.Intersect([AddGwMetadataSchema, Type.Any({ description: 'The AddGWMetaData value.' })]),
    ),
    DevStatusReqFreq: Type.Optional(
      Type.Intersect([
        DevStatusReqFreqSchema,
        Type.Any({ description: 'The DevStatusReqFreq value.' }),
      ]),
    ),
    ReportDevStatusBattery: Type.Optional(
      Type.Intersect([
        ReportDevStatusBatterySchema,
        Type.Any({ description: 'The ReportDevStatusBattery value.' }),
      ]),
    ),
    ReportDevStatusMargin: Type.Optional(
      Type.Intersect([
        ReportDevStatusMarginSchema,
        Type.Any({ description: 'The ReportDevStatusMargin value.' }),
      ]),
    ),
    DrMin: Type.Optional(
      Type.Intersect([DrMinSchema, Type.Any({ description: 'The DRMin value.' })]),
    ),
    DrMax: Type.Optional(
      Type.Intersect([DrMaxSchema, Type.Any({ description: 'The DRMax value.' })]),
    ),
    ChannelMask: Type.Optional(
      Type.Intersect([ChannelMaskSchema, Type.Any({ description: 'The ChannelMask value.' })]),
    ),
    PrAllowed: Type.Optional(
      Type.Intersect([
        PrAllowedSchema,
        Type.Any({
          description: 'The PRAllowed value that describes whether passive roaming is allowed.',
        }),
      ]),
    ),
    HrAllowed: Type.Optional(
      Type.Intersect([
        HrAllowedSchema,
        Type.Any({
          description: 'The HRAllowed value that describes whether handover roaming is allowed.',
        }),
      ]),
    ),
    RaAllowed: Type.Optional(
      Type.Intersect([
        RaAllowedSchema,
        Type.Any({
          description: 'The RAAllowed value that describes whether roaming activation is allowed.',
        }),
      ]),
    ),
    NwkGeoLoc: Type.Optional(
      Type.Intersect([NwkGeoLocSchema, Type.Any({ description: 'The NwkGeoLoc value.' })]),
    ),
    TargetPer: Type.Optional(
      Type.Intersect([TargetPerSchema, Type.Any({ description: 'The TargetPER value.' })]),
    ),
    MinGwDiversity: Type.Optional(
      Type.Intersect([
        MinGwDiversitySchema,
        Type.Any({ description: 'The MinGwDiversity value.' }),
      ]),
    ),
  },
  { ref: 'LoRaWANGetServiceProfileInfo', description: 'LoRaWANGetServiceProfileInfo object.' },
)

export type LoRaWANGetServiceProfileInfo = Static<typeof LoRaWANGetServiceProfileInfoSchema>

export const GetServiceProfileResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ServiceProfileArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the resource.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ServiceProfileNameSchema,
        Type.Any({ description: 'The name of the resource.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        ServiceProfileIdSchema,
        Type.Any({ description: 'The ID of the service profile.' }),
      ]),
    ),
    LoRaWAN: Type.Optional(
      Type.Intersect([
        LoRaWANGetServiceProfileInfoSchema,
        Type.Any({ description: 'Information about the service profile.' }),
      ]),
    ),
  },
  { ref: 'GetServiceProfileResponse' },
)

export type GetServiceProfileResponse = Static<typeof GetServiceProfileResponseSchema>

export const WirelessDeviceNameSchema = Type.String({ ref: 'WirelessDeviceName', maxLength: 256 })

export type WirelessDeviceName = Static<typeof WirelessDeviceNameSchema>

export const ThingNameSchema = Type.String({ ref: 'ThingName' })

export type ThingName = Static<typeof ThingNameSchema>

export const ThingArnSchema = Type.String({ ref: 'ThingArn' })

export type ThingArn = Static<typeof ThingArnSchema>

export const LoRaWANDeviceSchema = Type.Object(
  {
    DevEui: Type.Optional(
      Type.Intersect([DevEuiSchema, Type.Any({ description: 'The DevEUI value.' })]),
    ),
    DeviceProfileId: Type.Optional(
      Type.Intersect([
        DeviceProfileIdSchema,
        Type.Any({ description: 'The ID of the device profile for the new wireless device.' }),
      ]),
    ),
    ServiceProfileId: Type.Optional(
      Type.Intersect([
        ServiceProfileIdSchema,
        Type.Any({ description: 'The ID of the service profile.' }),
      ]),
    ),
    OtaaV1_1: Type.Optional(
      Type.Intersect([
        OtaaV11Schema,
        Type.Any({ description: 'OTAA device object for v1.1 for create APIs' }),
      ]),
    ),
    OtaaV1_0_x: Type.Optional(
      Type.Intersect([
        OtaaV10XSchema,
        Type.Any({ description: 'OTAA device object for create APIs for v1.0.x' }),
      ]),
    ),
    AbpV1_1: Type.Optional(
      Type.Intersect([
        AbpV11Schema,
        Type.Any({ description: 'ABP device object for create APIs for v1.1' }),
      ]),
    ),
    AbpV1_0_x: Type.Optional(
      Type.Intersect([AbpV10XSchema, Type.Any({ description: 'LoRaWAN object for create APIs' })]),
    ),
    FPorts: Type.Optional(FPortsSchema),
  },
  { ref: 'LoRaWANDevice', description: 'LoRaWAN object for create functions.' },
)

export type LoRaWANDevice = Static<typeof LoRaWANDeviceSchema>

export const SidewalkIdSchema = Type.String({
  ref: 'SidewalkId',
  maxLength: 256,
  description: 'The sidewalk device identification.',
})

export type SidewalkId = Static<typeof SidewalkIdSchema>

export const SidewalkManufacturingSnSchema = Type.String({
  ref: 'SidewalkManufacturingSn',
  maxLength: 64,
})

export type SidewalkManufacturingSn = Static<typeof SidewalkManufacturingSnSchema>

export const SigningAlgSchema = Type.Union([Type.Literal('Ed25519'), Type.Literal('P256r1')], {
  ref: 'SigningAlg',
  description: 'The certificate chain algorithm provided by sidewalk.',
})

export type SigningAlg = Static<typeof SigningAlgSchema>

export const CertificateValueSchema = Type.String({
  ref: 'CertificateValue',
  minLength: 0,
  maxLength: 2048,
  description: 'Certificate value.',
})

export type CertificateValue = Static<typeof CertificateValueSchema>

export const CertificateListSchema = Type.Object(
  {
    SigningAlg: Type.Intersect([
      SigningAlgSchema,
      Type.Any({ description: 'The certificate chain algorithm provided by sidewalk.' }),
    ]),
    Value: Type.Intersect([
      CertificateValueSchema,
      Type.Any({ description: 'The value of the chosen sidewalk certificate.' }),
    ]),
  },
  { ref: 'CertificateList', description: 'List of sidewalk certificates.' },
)

export type CertificateList = Static<typeof CertificateListSchema>

export const DeviceCertificateListSchema = Type.Array(CertificateListSchema, {
  ref: 'DeviceCertificateList',
  description: 'List of device certificate chain.',
})

export type DeviceCertificateList = Static<typeof DeviceCertificateListSchema>

export const PrivateKeysListSchema = Type.Array(CertificateListSchema, { ref: 'PrivateKeysList' })

export type PrivateKeysList = Static<typeof PrivateKeysListSchema>

export const WirelessDeviceSidewalkStatusSchema = Type.Union(
  [
    Type.Literal('PROVISIONED'),
    Type.Literal('REGISTERED'),
    Type.Literal('ACTIVATED'),
    Type.Literal('UNKNOWN'),
  ],
  { ref: 'WirelessDeviceSidewalkStatus' },
)

export type WirelessDeviceSidewalkStatus = Static<typeof WirelessDeviceSidewalkStatusSchema>

export const SidewalkDeviceSchema = Type.Object(
  {
    AmazonId: Type.Optional(AmazonIdSchema),
    SidewalkId: Type.Optional(
      Type.Intersect([
        SidewalkIdSchema,
        Type.Any({ description: 'The sidewalk device identification.' }),
      ]),
    ),
    SidewalkManufacturingSn: Type.Optional(
      Type.Intersect([
        SidewalkManufacturingSnSchema,
        Type.Any({ description: 'The Sidewalk manufacturing series number.' }),
      ]),
    ),
    DeviceCertificates: Type.Optional(
      Type.Intersect([
        DeviceCertificateListSchema,
        Type.Any({ description: 'The sidewalk device certificates for Ed25519 and P256r1.' }),
      ]),
    ),
    PrivateKeys: Type.Optional(
      Type.Intersect([
        PrivateKeysListSchema,
        Type.Any({
          description:
            'The Sidewalk device private keys that will be used for onboarding the device.',
        }),
      ]),
    ),
    DeviceProfileId: Type.Optional(
      Type.Intersect([
        DeviceProfileIdSchema,
        Type.Any({ description: 'The ID of the Sidewalk device profile.' }),
      ]),
    ),
    CertificateId: Type.Optional(
      Type.Intersect([
        DakCertificateIdSchema,
        Type.Any({ description: 'The ID of the Sidewalk device profile.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        WirelessDeviceSidewalkStatusSchema,
        Type.Any({ description: 'The Sidewalk device status, such as provisioned or registered.' }),
      ]),
    ),
  },
  { ref: 'SidewalkDevice', description: 'Sidewalk device object.' },
)

export type SidewalkDevice = Static<typeof SidewalkDeviceSchema>

export const PositioningConfigStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled')],
  { ref: 'PositioningConfigStatus' },
)

export type PositioningConfigStatus = Static<typeof PositioningConfigStatusSchema>

export const GetWirelessDeviceResponseSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        WirelessDeviceTypeSchema,
        Type.Any({ description: 'The wireless device type.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        WirelessDeviceNameSchema,
        Type.Any({ description: 'The name of the resource.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the resource.' }),
      ]),
    ),
    DestinationName: Type.Optional(
      Type.Intersect([
        DestinationNameSchema,
        Type.Any({ description: 'The name of the destination to which the device is assigned.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        WirelessDeviceIdSchema,
        Type.Any({ description: 'The ID of the wireless device.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        WirelessDeviceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the resource.' }),
      ]),
    ),
    ThingName: Type.Optional(
      Type.Intersect([
        ThingNameSchema,
        Type.Any({
          description:
            "The name of the thing associated with the wireless device. The value is empty if a thing isn't associated with the device.",
        }),
      ]),
    ),
    ThingArn: Type.Optional(
      Type.Intersect([
        ThingArnSchema,
        Type.Any({ description: 'The ARN of the thing associated with the wireless device.' }),
      ]),
    ),
    LoRaWAN: Type.Optional(
      Type.Intersect([
        LoRaWANDeviceSchema,
        Type.Any({ description: 'Information about the wireless device.' }),
      ]),
    ),
    Sidewalk: Type.Optional(
      Type.Intersect([SidewalkDeviceSchema, Type.Any({ description: 'Sidewalk device object.' })]),
    ),
    Positioning: Type.Optional(
      Type.Intersect([
        PositioningConfigStatusSchema,
        Type.Any({
          description:
            'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
        }),
      ]),
    ),
  },
  { ref: 'GetWirelessDeviceResponse' },
)

export type GetWirelessDeviceResponse = Static<typeof GetWirelessDeviceResponseSchema>

export const ImportTaskIdSchema = Type.String({ ref: 'ImportTaskId', maxLength: 256 })

export type ImportTaskId = Static<typeof ImportTaskIdSchema>

export const ImportTaskArnSchema = Type.String({ ref: 'ImportTaskArn', maxLength: 128 })

export type ImportTaskArn = Static<typeof ImportTaskArnSchema>

export const DeviceCreationFileSchema = Type.String({ ref: 'DeviceCreationFile', maxLength: 1024 })

export type DeviceCreationFile = Static<typeof DeviceCreationFileSchema>

export const DeviceCreationFileListSchema = Type.Array(DeviceCreationFileSchema, {
  ref: 'DeviceCreationFileList',
})

export type DeviceCreationFileList = Static<typeof DeviceCreationFileListSchema>

export const RoleSchema = Type.String({ ref: 'Role', maxLength: 2048 })

export type Role = Static<typeof RoleSchema>

export const SidewalkGetStartImportInfoSchema = Type.Object(
  {
    DeviceCreationFileList: Type.Optional(
      Type.Intersect([
        DeviceCreationFileListSchema,
        Type.Any({ description: 'List of Sidewalk devices that are added to the import task.' }),
      ]),
    ),
    Role: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            'The IAM role that allows AWS IoT Wireless to access the CSV file in the S3 bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'SidewalkGetStartImportInfo',
    description:
      'Sidewalk-related information for devices in an import task that are being onboarded.',
  },
)

export type SidewalkGetStartImportInfo = Static<typeof SidewalkGetStartImportInfoSchema>

export const CreationTimeSchema = Type.String({ ref: 'CreationTime', format: 'date-time' })

export type CreationTime = Static<typeof CreationTimeSchema>

export const ImportTaskStatusSchema = Type.Union(
  [
    Type.Literal('INITIALIZING'),
    Type.Literal('INITIALIZED'),
    Type.Literal('PENDING'),
    Type.Literal('COMPLETE'),
    Type.Literal('FAILED'),
    Type.Literal('DELETING'),
  ],
  { ref: 'ImportTaskStatus' },
)

export type ImportTaskStatus = Static<typeof ImportTaskStatusSchema>

export const StatusReasonSchema = Type.String({ ref: 'StatusReason' })

export type StatusReason = Static<typeof StatusReasonSchema>

export const ImportedWirelessDeviceCountSchema = Type.Integer({
  ref: 'ImportedWirelessDeviceCount',
})

export type ImportedWirelessDeviceCount = Static<typeof ImportedWirelessDeviceCountSchema>

export const GetWirelessDeviceImportTaskResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ImportTaskIdSchema,
        Type.Any({
          description: 'The identifier of the import task for which information is retrieved.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ImportTaskArnSchema,
        Type.Any({ description: 'The ARN (Amazon Resource Name) of the import task.' }),
      ]),
    ),
    DestinationName: Type.Optional(
      Type.Intersect([
        DestinationNameSchema,
        Type.Any({
          description:
            "The name of the destination that's assigned to the wireless devices in the import task.",
        }),
      ]),
    ),
    Sidewalk: Type.Optional(
      Type.Intersect([
        SidewalkGetStartImportInfoSchema,
        Type.Any({ description: 'The Sidewalk-related information about an import task.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        CreationTimeSchema,
        Type.Any({ description: 'The time at which the import task was created.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ImportTaskStatusSchema,
        Type.Any({ description: 'The import task status.' }),
      ]),
    ),
    StatusReason: Type.Optional(
      Type.Intersect([
        StatusReasonSchema,
        Type.Any({
          description:
            'The reason for the provided status information, such as a validation error that causes the import task to fail.',
        }),
      ]),
    ),
    InitializedImportedDeviceCount: Type.Optional(
      Type.Intersect([
        ImportedWirelessDeviceCountSchema,
        Type.Any({
          description:
            'The number of devices in the import task that are waiting for the control log to start processing.',
        }),
      ]),
    ),
    PendingImportedDeviceCount: Type.Optional(
      Type.Intersect([
        ImportedWirelessDeviceCountSchema,
        Type.Any({
          description:
            'The number of devices in the import task that are waiting in the import task queue to be onboarded.',
        }),
      ]),
    ),
    OnboardedImportedDeviceCount: Type.Optional(
      Type.Intersect([
        ImportedWirelessDeviceCountSchema,
        Type.Any({
          description:
            'The number of devices in the import task that have been onboarded to the import task.',
        }),
      ]),
    ),
    FailedImportedDeviceCount: Type.Optional(
      Type.Intersect([
        ImportedWirelessDeviceCountSchema,
        Type.Any({
          description:
            'The number of devices in the import task that failed to onboard to the import task.',
        }),
      ]),
    ),
  },
  { ref: 'GetWirelessDeviceImportTaskResponse' },
)

export type GetWirelessDeviceImportTaskResponse = Static<
  typeof GetWirelessDeviceImportTaskResponseSchema
>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const LoRaWANGatewayMetadataSchema = Type.Object(
  {
    GatewayEui: Type.Optional(
      Type.Intersect([GatewayEuiSchema, Type.Any({ description: "The gateway's EUI value." })]),
    ),
    Snr: Type.Optional(Type.Intersect([DoubleSchema, Type.Any({ description: 'The SNR value.' })])),
    Rssi: Type.Optional(
      Type.Intersect([DoubleSchema, Type.Any({ description: 'The RSSI value.' })]),
    ),
  },
  { ref: 'LoRaWANGatewayMetadata', description: 'LoRaWAN gateway metatdata.' },
)

export type LoRaWANGatewayMetadata = Static<typeof LoRaWANGatewayMetadataSchema>

export const LoRaWANGatewayMetadataListSchema = Type.Array(LoRaWANGatewayMetadataSchema, {
  ref: 'LoRaWANGatewayMetadataList',
})

export type LoRaWANGatewayMetadataList = Static<typeof LoRaWANGatewayMetadataListSchema>

export const LoRaWANDeviceMetadataSchema = Type.Object(
  {
    DevEui: Type.Optional(
      Type.Intersect([DevEuiSchema, Type.Any({ description: 'The DevEUI value.' })]),
    ),
    FPort: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The FPort value.' })]),
    ),
    DataRate: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The DataRate value.' })]),
    ),
    Frequency: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: "The device's channel frequency in Hz." }),
      ]),
    ),
    Timestamp: Type.Optional(
      Type.Intersect([
        ISODateTimeStringSchema,
        Type.Any({ description: 'The date and time of the metadata.' }),
      ]),
    ),
    Gateways: Type.Optional(
      Type.Intersect([
        LoRaWANGatewayMetadataListSchema,
        Type.Any({ description: 'Information about the gateways accessed by the device.' }),
      ]),
    ),
  },
  { ref: 'LoRaWANDeviceMetadata', description: 'LoRaWAN device metatdata.' },
)

export type LoRaWANDeviceMetadata = Static<typeof LoRaWANDeviceMetadataSchema>

export const BatteryLevelSchema = Type.Union(
  [Type.Literal('normal'), Type.Literal('low'), Type.Literal('critical')],
  { ref: 'BatteryLevel', description: 'Sidewalk device battery level.' },
)

export type BatteryLevel = Static<typeof BatteryLevelSchema>

export const EventSchema = Type.Union(
  [
    Type.Literal('discovered'),
    Type.Literal('lost'),
    Type.Literal('ack'),
    Type.Literal('nack'),
    Type.Literal('passthrough'),
  ],
  { ref: 'Event', description: 'Sidewalk device status notification.' },
)

export type Event = Static<typeof EventSchema>

export const DeviceStateSchema = Type.Union(
  [
    Type.Literal('Provisioned'),
    Type.Literal('RegisteredNotSeen'),
    Type.Literal('RegisteredReachable'),
    Type.Literal('RegisteredUnreachable'),
  ],
  { ref: 'DeviceState', description: 'Device state defines the device status of sidewalk device.' },
)

export type DeviceState = Static<typeof DeviceStateSchema>

export const SidewalkDeviceMetadataSchema = Type.Object(
  {
    Rssi: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The RSSI value.' })]),
    ),
    BatteryLevel: Type.Optional(
      Type.Intersect([
        BatteryLevelSchema,
        Type.Any({ description: 'Sidewalk device battery level.' }),
      ]),
    ),
    Event: Type.Optional(
      Type.Intersect([
        EventSchema,
        Type.Any({ description: 'Sidewalk device status notification.' }),
      ]),
    ),
    DeviceState: Type.Optional(
      Type.Intersect([
        DeviceStateSchema,
        Type.Any({ description: 'Device state defines the device status of sidewalk device.' }),
      ]),
    ),
  },
  { ref: 'SidewalkDeviceMetadata', description: 'MetaData for Sidewalk device.' },
)

export type SidewalkDeviceMetadata = Static<typeof SidewalkDeviceMetadataSchema>

export const GetWirelessDeviceStatisticsResponseSchema = Type.Object(
  {
    WirelessDeviceId: Type.Optional(
      Type.Intersect([
        WirelessDeviceIdSchema,
        Type.Any({ description: 'The ID of the wireless device.' }),
      ]),
    ),
    LastUplinkReceivedAt: Type.Optional(
      Type.Intersect([
        ISODateTimeStringSchema,
        Type.Any({ description: 'The date and time when the most recent uplink was received.' }),
      ]),
    ),
    LoRaWAN: Type.Optional(
      Type.Intersect([
        LoRaWANDeviceMetadataSchema,
        Type.Any({ description: "Information about the wireless device's operations." }),
      ]),
    ),
    Sidewalk: Type.Optional(
      Type.Intersect([
        SidewalkDeviceMetadataSchema,
        Type.Any({ description: 'MetaData for Sidewalk device.' }),
      ]),
    ),
  },
  { ref: 'GetWirelessDeviceStatisticsResponse' },
)

export type GetWirelessDeviceStatisticsResponse = Static<
  typeof GetWirelessDeviceStatisticsResponseSchema
>

export const WirelessGatewayNameSchema = Type.String({ ref: 'WirelessGatewayName', maxLength: 256 })

export type WirelessGatewayName = Static<typeof WirelessGatewayNameSchema>

export const LoRaWANGatewaySchema = Type.Object(
  {
    GatewayEui: Type.Optional(
      Type.Intersect([GatewayEuiSchema, Type.Any({ description: "The gateway's EUI value." })]),
    ),
    RfRegion: Type.Optional(
      Type.Intersect([
        RfRegionSchema,
        Type.Any({ description: 'The frequency band (RFRegion) value.' }),
      ]),
    ),
    JoinEuiFilters: Type.Optional(JoinEuiFiltersSchema),
    NetIdFilters: Type.Optional(NetIdFiltersSchema),
    SubBands: Type.Optional(SubBandsSchema),
    Beaconing: Type.Optional(
      Type.Intersect([
        BeaconingSchema,
        Type.Any({
          description:
            'Beaconing object information, which consists of the data rate and frequency parameters.',
        }),
      ]),
    ),
    MaxEirp: Type.Optional(
      Type.Intersect([GatewayMaxEirpSchema, Type.Any({ description: 'The MaxEIRP value.' })]),
    ),
  },
  { ref: 'LoRaWANGateway', description: 'LoRaWANGateway object.' },
)

export type LoRaWANGateway = Static<typeof LoRaWANGatewaySchema>

export const GetWirelessGatewayResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        WirelessGatewayNameSchema,
        Type.Any({ description: 'The name of the resource.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        WirelessGatewayIdSchema,
        Type.Any({ description: 'The ID of the wireless gateway.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the resource.' }),
      ]),
    ),
    LoRaWAN: Type.Optional(
      Type.Intersect([
        LoRaWANGatewaySchema,
        Type.Any({ description: 'Information about the wireless gateway.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        WirelessGatewayArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the resource.' }),
      ]),
    ),
    ThingName: Type.Optional(
      Type.Intersect([
        ThingNameSchema,
        Type.Any({
          description:
            "The name of the thing associated with the wireless gateway. The value is empty if a thing isn't associated with the gateway.",
        }),
      ]),
    ),
    ThingArn: Type.Optional(
      Type.Intersect([
        ThingArnSchema,
        Type.Any({ description: 'The ARN of the thing associated with the wireless gateway.' }),
      ]),
    ),
  },
  { ref: 'GetWirelessGatewayResponse' },
)

export type GetWirelessGatewayResponse = Static<typeof GetWirelessGatewayResponseSchema>

export const GetWirelessGatewayCertificateResponseSchema = Type.Object(
  {
    IotCertificateId: Type.Optional(
      Type.Intersect([
        IotCertificateIdSchema,
        Type.Any({
          description: 'The ID of the certificate associated with the wireless gateway.',
        }),
      ]),
    ),
    LoRaWANNetworkServerCertificateId: Type.Optional(
      Type.Intersect([
        IotCertificateIdSchema,
        Type.Any({
          description:
            'The ID of the certificate that is associated with the wireless gateway and used for the LoRaWANNetworkServer endpoint.',
        }),
      ]),
    ),
  },
  { ref: 'GetWirelessGatewayCertificateResponse' },
)

export type GetWirelessGatewayCertificateResponse = Static<
  typeof GetWirelessGatewayCertificateResponseSchema
>

export const LoRaWANGatewayCurrentVersionSchema = Type.Object(
  {
    CurrentVersion: Type.Optional(
      Type.Intersect([
        LoRaWANGatewayVersionSchema,
        Type.Any({ description: 'The version of the gateways that should receive the update.' }),
      ]),
    ),
  },
  { ref: 'LoRaWANGatewayCurrentVersion', description: 'LoRaWANGatewayCurrentVersion object.' },
)

export type LoRaWANGatewayCurrentVersion = Static<typeof LoRaWANGatewayCurrentVersionSchema>

export const GetWirelessGatewayFirmwareInformationResponseSchema = Type.Object(
  {
    LoRaWAN: Type.Optional(
      Type.Intersect([
        LoRaWANGatewayCurrentVersionSchema,
        Type.Any({ description: "Information about the wireless gateway's firmware." }),
      ]),
    ),
  },
  { ref: 'GetWirelessGatewayFirmwareInformationResponse' },
)

export type GetWirelessGatewayFirmwareInformationResponse = Static<
  typeof GetWirelessGatewayFirmwareInformationResponseSchema
>

export const ConnectionStatusSchema = Type.Union(
  [Type.Literal('Connected'), Type.Literal('Disconnected')],
  { ref: 'ConnectionStatus' },
)

export type ConnectionStatus = Static<typeof ConnectionStatusSchema>

export const GetWirelessGatewayStatisticsResponseSchema = Type.Object(
  {
    WirelessGatewayId: Type.Optional(
      Type.Intersect([
        WirelessGatewayIdSchema,
        Type.Any({ description: 'The ID of the wireless gateway.' }),
      ]),
    ),
    LastUplinkReceivedAt: Type.Optional(
      Type.Intersect([
        ISODateTimeStringSchema,
        Type.Any({ description: 'The date and time when the most recent uplink was received.' }),
      ]),
    ),
    ConnectionStatus: Type.Optional(
      Type.Intersect([
        ConnectionStatusSchema,
        Type.Any({ description: 'The connection status of the wireless gateway.' }),
      ]),
    ),
  },
  { ref: 'GetWirelessGatewayStatisticsResponse' },
)

export type GetWirelessGatewayStatisticsResponse = Static<
  typeof GetWirelessGatewayStatisticsResponseSchema
>

export const GetWirelessGatewayTaskResponseSchema = Type.Object(
  {
    WirelessGatewayId: Type.Optional(
      Type.Intersect([
        WirelessGatewayIdSchema,
        Type.Any({ description: 'The ID of the wireless gateway.' }),
      ]),
    ),
    WirelessGatewayTaskDefinitionId: Type.Optional(
      Type.Intersect([
        WirelessGatewayTaskDefinitionIdSchema,
        Type.Any({ description: 'The ID of the WirelessGatewayTask.' }),
      ]),
    ),
    LastUplinkReceivedAt: Type.Optional(
      Type.Intersect([
        ISODateTimeStringSchema,
        Type.Any({ description: 'The date and time when the most recent uplink was received.' }),
      ]),
    ),
    TaskCreatedAt: Type.Optional(
      Type.Intersect([
        ISODateTimeStringSchema,
        Type.Any({ description: 'The date and time when the task was created.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        WirelessGatewayTaskStatusSchema,
        Type.Any({ description: 'The status of the request.' }),
      ]),
    ),
  },
  { ref: 'GetWirelessGatewayTaskResponse' },
)

export type GetWirelessGatewayTaskResponse = Static<typeof GetWirelessGatewayTaskResponseSchema>

export const AutoCreateTasksSchema = Type.Boolean({ ref: 'AutoCreateTasks' })

export type AutoCreateTasks = Static<typeof AutoCreateTasksSchema>

export const WirelessGatewayTaskNameSchema = Type.String({
  ref: 'WirelessGatewayTaskName',
  minLength: 1,
  maxLength: 2048,
})

export type WirelessGatewayTaskName = Static<typeof WirelessGatewayTaskNameSchema>

export const UpdateWirelessGatewayTaskCreateSchema = Type.Object(
  {
    UpdateDataSource: Type.Optional(
      Type.Intersect([
        UpdateDataSourceSchema,
        Type.Any({ description: 'The link to the S3 bucket.' }),
      ]),
    ),
    UpdateDataRole: Type.Optional(
      Type.Intersect([
        UpdateDataSourceSchema,
        Type.Any({ description: 'The IAM role used to read data from the S3 bucket.' }),
      ]),
    ),
    LoRaWAN: Type.Optional(
      Type.Intersect([
        LoRaWANUpdateGatewayTaskCreateSchema,
        Type.Any({ description: 'The properties that relate to the LoRaWAN wireless gateway.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateWirelessGatewayTaskCreate',
    description: 'UpdateWirelessGatewayTaskCreate object.',
  },
)

export type UpdateWirelessGatewayTaskCreate = Static<typeof UpdateWirelessGatewayTaskCreateSchema>

export const GetWirelessGatewayTaskDefinitionResponseSchema = Type.Object(
  {
    AutoCreateTasks: Type.Optional(
      Type.Intersect([
        AutoCreateTasksSchema,
        Type.Any({
          description:
            'Whether to automatically create tasks using this task definition for all gateways with the specified current version. If <code>false</code>, the task must me created by calling <code>CreateWirelessGatewayTask</code>.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        WirelessGatewayTaskNameSchema,
        Type.Any({ description: 'The name of the resource.' }),
      ]),
    ),
    Update: Type.Optional(
      Type.Intersect([
        UpdateWirelessGatewayTaskCreateSchema,
        Type.Any({ description: 'Information about the gateways to update.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        WirelessGatewayTaskDefinitionArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the resource.' }),
      ]),
    ),
  },
  { ref: 'GetWirelessGatewayTaskDefinitionResponse' },
)

export type GetWirelessGatewayTaskDefinitionResponse = Static<
  typeof GetWirelessGatewayTaskDefinitionResponseSchema
>

export const NextTokenSchema = Type.String({ ref: 'NextToken', maxLength: 4096 })

export type NextToken = Static<typeof NextTokenSchema>

export const DestinationsSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        DestinationArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the resource.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        DestinationNameSchema,
        Type.Any({ description: 'The name of the resource.' }),
      ]),
    ),
    ExpressionType: Type.Optional(
      Type.Intersect([
        ExpressionTypeSchema,
        Type.Any({ description: 'The type of value in <code>Expression</code>.' }),
      ]),
    ),
    Expression: Type.Optional(
      Type.Intersect([
        ExpressionSchema,
        Type.Any({ description: 'The rule name or topic rule to send messages to.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the resource.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({ description: 'The ARN of the IAM Role that authorizes the destination.' }),
      ]),
    ),
  },
  { ref: 'Destinations', description: 'Describes a destination.' },
)

export type Destinations = Static<typeof DestinationsSchema>

export const DestinationListSchema = Type.Array(DestinationsSchema, { ref: 'DestinationList' })

export type DestinationList = Static<typeof DestinationListSchema>

export const ListDestinationsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
    DestinationList: Type.Optional(
      Type.Intersect([
        DestinationListSchema,
        Type.Any({ description: 'The list of destinations.' }),
      ]),
    ),
  },
  { ref: 'ListDestinationsResponse' },
)

export type ListDestinationsResponse = Static<typeof ListDestinationsResponseSchema>

export const DeviceProfileSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        DeviceProfileArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the resource.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        DeviceProfileNameSchema,
        Type.Any({ description: 'The name of the resource.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        DeviceProfileIdSchema,
        Type.Any({ description: 'The ID of the device profile.' }),
      ]),
    ),
  },
  { ref: 'DeviceProfile', description: 'Describes a device profile.' },
)

export type DeviceProfile = Static<typeof DeviceProfileSchema>

export const DeviceProfileListSchema = Type.Array(DeviceProfileSchema, { ref: 'DeviceProfileList' })

export type DeviceProfileList = Static<typeof DeviceProfileListSchema>

export const ListDeviceProfilesResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
    DeviceProfileList: Type.Optional(
      Type.Intersect([
        DeviceProfileListSchema,
        Type.Any({ description: 'The list of device profiles.' }),
      ]),
    ),
  },
  { ref: 'ListDeviceProfilesResponse' },
)

export type ListDeviceProfilesResponse = Static<typeof ListDeviceProfilesResponseSchema>

export const OnboardStatusSchema = Type.Union(
  [
    Type.Literal('INITIALIZED'),
    Type.Literal('PENDING'),
    Type.Literal('ONBOARDED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'OnboardStatus' },
)

export type OnboardStatus = Static<typeof OnboardStatusSchema>

export const OnboardStatusReasonSchema = Type.String({ ref: 'OnboardStatusReason' })

export type OnboardStatusReason = Static<typeof OnboardStatusReasonSchema>

export const LastUpdateTimeSchema = Type.String({ ref: 'LastUpdateTime', format: 'date-time' })

export type LastUpdateTime = Static<typeof LastUpdateTimeSchema>

export const ImportedSidewalkDeviceSchema = Type.Object(
  {
    SidewalkManufacturingSn: Type.Optional(
      Type.Intersect([
        SidewalkManufacturingSnSchema,
        Type.Any({
          description: 'The Sidewalk manufacturing serial number (SMSN) of the Sidewalk device.',
        }),
      ]),
    ),
    OnboardingStatus: Type.Optional(
      Type.Intersect([
        OnboardStatusSchema,
        Type.Any({
          description: 'The onboarding status of the Sidewalk device in the import task.',
        }),
      ]),
    ),
    OnboardingStatusReason: Type.Optional(
      Type.Intersect([
        OnboardStatusReasonSchema,
        Type.Any({
          description: 'The reason for the onboarding status information for the Sidewalk device.',
        }),
      ]),
    ),
    LastUpdateTime: Type.Optional(
      Type.Intersect([
        LastUpdateTimeSchema,
        Type.Any({ description: 'The time at which the status information was last updated.' }),
      ]),
    ),
  },
  {
    ref: 'ImportedSidewalkDevice',
    description: 'Information about a Sidewalk device that has been added to an import task.',
  },
)

export type ImportedSidewalkDevice = Static<typeof ImportedSidewalkDeviceSchema>

export const ImportedWirelessDeviceSchema = Type.Object(
  {
    Sidewalk: Type.Optional(
      Type.Intersect([
        ImportedSidewalkDeviceSchema,
        Type.Any({
          description:
            'The Sidewalk-related information about a device that has been added to an import task.',
        }),
      ]),
    ),
  },
  {
    ref: 'ImportedWirelessDevice',
    description: 'Information about a wireless device that has been added to an import task.',
  },
)

export type ImportedWirelessDevice = Static<typeof ImportedWirelessDeviceSchema>

export const ImportedWirelessDeviceListSchema = Type.Array(ImportedWirelessDeviceSchema, {
  ref: 'ImportedWirelessDeviceList',
})

export type ImportedWirelessDeviceList = Static<typeof ImportedWirelessDeviceListSchema>

export const ListDevicesForWirelessDeviceImportTaskResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results, or <code>null</code> if there are no additional results.',
        }),
      ]),
    ),
    DestinationName: Type.Optional(
      Type.Intersect([
        DestinationNameSchema,
        Type.Any({
          description:
            'The name of the Sidewalk destination that describes the IoT rule to route messages received from devices in an import task that are onboarded to AWS IoT Wireless.',
        }),
      ]),
    ),
    ImportedWirelessDeviceList: Type.Optional(
      Type.Intersect([
        ImportedWirelessDeviceListSchema,
        Type.Any({
          description: 'List of wireless devices in an import task and their onboarding status.',
        }),
      ]),
    ),
  },
  { ref: 'ListDevicesForWirelessDeviceImportTaskResponse' },
)

export type ListDevicesForWirelessDeviceImportTaskResponse = Static<
  typeof ListDevicesForWirelessDeviceImportTaskResponseSchema
>

export const IdentifierSchema = Type.String({ ref: 'Identifier', maxLength: 256 })

export type Identifier = Static<typeof IdentifierSchema>

export const IdentifierTypeSchema = Type.Union(
  [
    Type.Literal('PartnerAccountId'),
    Type.Literal('DevEui'),
    Type.Literal('GatewayEui'),
    Type.Literal('WirelessDeviceId'),
    Type.Literal('WirelessGatewayId'),
  ],
  { ref: 'IdentifierType' },
)

export type IdentifierType = Static<typeof IdentifierTypeSchema>

export const EventNotificationPartnerTypeSchema = Type.Literal('Sidewalk', {
  ref: 'EventNotificationPartnerType',
})

export type EventNotificationPartnerType = Static<typeof EventNotificationPartnerTypeSchema>

export const EventNotificationItemConfigurationsSchema = Type.Object(
  {
    DeviceRegistrationState: Type.Optional(
      Type.Intersect([
        DeviceRegistrationStateEventConfigurationSchema,
        Type.Any({
          description:
            'Device registration state event configuration for an event configuration item.',
        }),
      ]),
    ),
    Proximity: Type.Optional(
      Type.Intersect([
        ProximityEventConfigurationSchema,
        Type.Any({ description: 'Proximity event configuration for an event configuration item.' }),
      ]),
    ),
    Join: Type.Optional(
      Type.Intersect([
        JoinEventConfigurationSchema,
        Type.Any({ description: 'Join event configuration for an event configuration item.' }),
      ]),
    ),
    ConnectionStatus: Type.Optional(
      Type.Intersect([
        ConnectionStatusEventConfigurationSchema,
        Type.Any({
          description: 'Connection status event configuration for an event configuration item.',
        }),
      ]),
    ),
    MessageDeliveryStatus: Type.Optional(
      Type.Intersect([
        MessageDeliveryStatusEventConfigurationSchema,
        Type.Any({
          description:
            'Message delivery status event configuration for an event configuration item.',
        }),
      ]),
    ),
  },
  {
    ref: 'EventNotificationItemConfigurations',
    description: 'Object of all event configurations and the status of the event topics.',
  },
)

export type EventNotificationItemConfigurations = Static<
  typeof EventNotificationItemConfigurationsSchema
>

export const EventConfigurationItemSchema = Type.Object(
  {
    Identifier: Type.Optional(
      Type.Intersect([
        IdentifierSchema,
        Type.Any({ description: 'Resource identifier opted in for event messaging.' }),
      ]),
    ),
    IdentifierType: Type.Optional(
      Type.Intersect([
        IdentifierTypeSchema,
        Type.Any({
          description:
            'Identifier type of the particular resource identifier for event configuration.',
        }),
      ]),
    ),
    PartnerType: Type.Optional(
      Type.Intersect([
        EventNotificationPartnerTypeSchema,
        Type.Any({
          description: 'Partner type of the resource if the identifier type is PartnerAccountId.',
        }),
      ]),
    ),
    Events: Type.Optional(EventNotificationItemConfigurationsSchema),
  },
  {
    ref: 'EventConfigurationItem',
    description: 'Event configuration object for a single resource.',
  },
)

export type EventConfigurationItem = Static<typeof EventConfigurationItemSchema>

export const EventConfigurationsListSchema = Type.Array(EventConfigurationItemSchema, {
  ref: 'EventConfigurationsList',
})

export type EventConfigurationsList = Static<typeof EventConfigurationsListSchema>

export const ListEventConfigurationsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
        }),
      ]),
    ),
    EventConfigurationsList: Type.Optional(
      Type.Intersect([
        EventConfigurationsListSchema,
        Type.Any({ description: 'Event configurations of all events for a single resource.' }),
      ]),
    ),
  },
  { ref: 'ListEventConfigurationsResponse' },
)

export type ListEventConfigurationsResponse = Static<typeof ListEventConfigurationsResponseSchema>

export const FuotaTaskSchema = Type.Object(
  {
    Id: Type.Optional(FuotaTaskIdSchema),
    Arn: Type.Optional(FuotaTaskArnSchema),
    Name: Type.Optional(FuotaTaskNameSchema),
  },
  { ref: 'FuotaTask', description: 'A FUOTA task.' },
)

export type FuotaTask = Static<typeof FuotaTaskSchema>

export const FuotaTaskListSchema = Type.Array(FuotaTaskSchema, {
  ref: 'FuotaTaskList',
  description: 'Lists the FUOTA tasks registered to your AWS account.',
})

export type FuotaTaskList = Static<typeof FuotaTaskListSchema>

export const ListFuotaTasksResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
        }),
      ]),
    ),
    FuotaTaskList: Type.Optional(FuotaTaskListSchema),
  },
  { ref: 'ListFuotaTasksResponse' },
)

export type ListFuotaTasksResponse = Static<typeof ListFuotaTasksResponseSchema>

export const MulticastGroupSchema = Type.Object(
  {
    Id: Type.Optional(MulticastGroupIdSchema),
    Arn: Type.Optional(MulticastGroupArnSchema),
    Name: Type.Optional(MulticastGroupNameSchema),
  },
  { ref: 'MulticastGroup', description: 'A multicast group.' },
)

export type MulticastGroup = Static<typeof MulticastGroupSchema>

export const MulticastGroupListSchema = Type.Array(MulticastGroupSchema, {
  ref: 'MulticastGroupList',
  description: 'List of multicast groups.',
})

export type MulticastGroupList = Static<typeof MulticastGroupListSchema>

export const ListMulticastGroupsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
        }),
      ]),
    ),
    MulticastGroupList: Type.Optional(MulticastGroupListSchema),
  },
  { ref: 'ListMulticastGroupsResponse' },
)

export type ListMulticastGroupsResponse = Static<typeof ListMulticastGroupsResponseSchema>

export const MulticastGroupByFuotaTaskSchema = Type.Object(
  { Id: Type.Optional(MulticastGroupIdSchema) },
  {
    ref: 'MulticastGroupByFuotaTask',
    description: 'A multicast group that is associated with a FUOTA task.',
  },
)

export type MulticastGroupByFuotaTask = Static<typeof MulticastGroupByFuotaTaskSchema>

export const MulticastGroupListByFuotaTaskSchema = Type.Array(MulticastGroupByFuotaTaskSchema, {
  ref: 'MulticastGroupListByFuotaTask',
  description: 'List of multicast groups associated with a FUOTA task.',
})

export type MulticastGroupListByFuotaTask = Static<typeof MulticastGroupListByFuotaTaskSchema>

export const ListMulticastGroupsByFuotaTaskResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
        }),
      ]),
    ),
    MulticastGroupList: Type.Optional(MulticastGroupListByFuotaTaskSchema),
  },
  { ref: 'ListMulticastGroupsByFuotaTaskResponse' },
)

export type ListMulticastGroupsByFuotaTaskResponse = Static<
  typeof ListMulticastGroupsByFuotaTaskResponseSchema
>

export const NetworkAnalyzerConfigurationsSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        NetworkAnalyzerConfigurationArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the new resource.' }),
      ]),
    ),
    Name: Type.Optional(NetworkAnalyzerConfigurationNameSchema),
  },
  { ref: 'NetworkAnalyzerConfigurations', description: 'Network analyzer configurations.' },
)

export type NetworkAnalyzerConfigurations = Static<typeof NetworkAnalyzerConfigurationsSchema>

export const NetworkAnalyzerConfigurationListSchema = Type.Array(
  NetworkAnalyzerConfigurationsSchema,
  { ref: 'NetworkAnalyzerConfigurationList' },
)

export type NetworkAnalyzerConfigurationList = Static<typeof NetworkAnalyzerConfigurationListSchema>

export const ListNetworkAnalyzerConfigurationsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
    NetworkAnalyzerConfigurationList: Type.Optional(
      Type.Intersect([
        NetworkAnalyzerConfigurationListSchema,
        Type.Any({ description: 'The list of network analyzer configurations.' }),
      ]),
    ),
  },
  { ref: 'ListNetworkAnalyzerConfigurationsResponse' },
)

export type ListNetworkAnalyzerConfigurationsResponse = Static<
  typeof ListNetworkAnalyzerConfigurationsResponseSchema
>

export const SidewalkAccountListSchema = Type.Array(SidewalkAccountInfoWithFingerprintSchema, {
  ref: 'SidewalkAccountList',
})

export type SidewalkAccountList = Static<typeof SidewalkAccountListSchema>

export const ListPartnerAccountsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
    Sidewalk: Type.Optional(
      Type.Intersect([
        SidewalkAccountListSchema,
        Type.Any({ description: 'The Sidewalk account credentials.' }),
      ]),
    ),
  },
  { ref: 'ListPartnerAccountsResponse' },
)

export type ListPartnerAccountsResponse = Static<typeof ListPartnerAccountsResponseSchema>

export const PositionResourceIdentifierSchema = Type.String({
  ref: 'PositionResourceIdentifier',
  pattern: '[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}',
})

export type PositionResourceIdentifier = Static<typeof PositionResourceIdentifierSchema>

export const PositionResourceTypeSchema = Type.Union(
  [Type.Literal('WirelessDevice'), Type.Literal('WirelessGateway')],
  { ref: 'PositionResourceType' },
)

export type PositionResourceType = Static<typeof PositionResourceTypeSchema>

export const PositionConfigurationItemSchema = Type.Object(
  {
    ResourceIdentifier: Type.Optional(
      Type.Intersect([
        PositionResourceIdentifierSchema,
        Type.Any({ description: 'Resource identifier for the position configuration.' }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        PositionResourceTypeSchema,
        Type.Any({ description: 'Resource type of the resource for the position configuration.' }),
      ]),
    ),
    Solvers: Type.Optional(
      Type.Intersect([
        PositionSolverDetailsSchema,
        Type.Any({
          description: 'The details of the positioning solver object used to compute the location.',
        }),
      ]),
    ),
    Destination: Type.Optional(
      Type.Intersect([
        DestinationNameSchema,
        Type.Any({
          description:
            "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
        }),
      ]),
    ),
  },
  { ref: 'PositionConfigurationItem', description: 'The wrapper for a position configuration.' },
)

export type PositionConfigurationItem = Static<typeof PositionConfigurationItemSchema>

export const PositionConfigurationListSchema = Type.Array(PositionConfigurationItemSchema, {
  ref: 'PositionConfigurationList',
})

export type PositionConfigurationList = Static<typeof PositionConfigurationListSchema>

export const ListPositionConfigurationsResponseSchema = Type.Object(
  {
    PositionConfigurationList: Type.Optional(
      Type.Intersect([
        PositionConfigurationListSchema,
        Type.Any({ description: 'A list of position configurations.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListPositionConfigurationsResponse',
    description: 'This operation is no longer supported.',
    deprecated: true,
  },
)

export type ListPositionConfigurationsResponse = Static<
  typeof ListPositionConfigurationsResponseSchema
>

export const MessageIdSchema = Type.String({ ref: 'MessageId' })

export type MessageId = Static<typeof MessageIdSchema>

export const TransmitModeSchema = Type.Integer({ ref: 'TransmitMode', minimum: 0, maximum: 1 })

export type TransmitMode = Static<typeof TransmitModeSchema>

export const DownlinkModeSchema = Type.Union(
  [Type.Literal('SEQUENTIAL'), Type.Literal('CONCURRENT'), Type.Literal('USING_UPLINK_GATEWAY')],
  { ref: 'DownlinkMode' },
)

export type DownlinkMode = Static<typeof DownlinkModeSchema>

export const DownlinkFrequencySchema = Type.Integer({
  ref: 'DownlinkFrequency',
  minimum: 100000000,
  maximum: 1000000000,
})

export type DownlinkFrequency = Static<typeof DownlinkFrequencySchema>

export const GatewayListItemSchema = Type.Object(
  {
    GatewayId: Type.Intersect([
      WirelessGatewayIdSchema,
      Type.Any({
        description:
          'The ID of the wireless gateways that you want to add to the list of gateways when sending downlink messages.',
      }),
    ]),
    DownlinkFrequency: Type.Intersect([
      DownlinkFrequencySchema,
      Type.Any({
        description:
          'The frequency to use for the gateways when sending a downlink message to the wireless device.',
      }),
    ]),
  },
  {
    ref: 'GatewayListItem',
    description:
      'Gateway list item object that specifies the frequency and list of gateways for which the downlink message should be sent.',
  },
)

export type GatewayListItem = Static<typeof GatewayListItemSchema>

export const GatewayListSchema = Type.Array(GatewayListItemSchema, { ref: 'GatewayList' })

export type GatewayList = Static<typeof GatewayListSchema>

export const TransmissionIntervalSchema = Type.Integer({
  ref: 'TransmissionInterval',
  minimum: 1,
  maximum: 604800,
})

export type TransmissionInterval = Static<typeof TransmissionIntervalSchema>

export const ParticipatingGatewaysSchema = Type.Object(
  {
    DownlinkMode: Type.Intersect([
      DownlinkModeSchema,
      Type.Any({
        description:
          'Indicates whether to send the downlink message in sequential mode or concurrent mode, or to use only the chosen gateways from the previous uplink message transmission.',
      }),
    ]),
    GatewayList: Type.Intersect([
      GatewayListSchema,
      Type.Any({
        description:
          'The list of gateways that you want to use for sending the downlink data traffic.',
      }),
    ]),
    TransmissionInterval: Type.Intersect([
      TransmissionIntervalSchema,
      Type.Any({
        description:
          'The duration of time for which AWS IoT Core for LoRaWAN will wait before transmitting the payload to the next gateway.',
      }),
    ]),
  },
  {
    ref: 'ParticipatingGateways',
    description:
      'Specify the list of gateways to which you want to send downlink data traffic when the wireless device is running in class B or class C mode.',
  },
)

export type ParticipatingGateways = Static<typeof ParticipatingGatewaysSchema>

export const LoRaWANSendDataToDeviceSchema = Type.Object(
  {
    FPort: Type.Optional(FPortSchema),
    ParticipatingGateways: Type.Optional(
      Type.Intersect([
        ParticipatingGatewaysSchema,
        Type.Any({
          description:
            'Choose the gateways that you want to use for the downlink data traffic when the wireless device is running in class B or class C mode.',
        }),
      ]),
    ),
  },
  { ref: 'LoRaWANSendDataToDevice', description: 'LoRaWAN router info.' },
)

export type LoRaWANSendDataToDevice = Static<typeof LoRaWANSendDataToDeviceSchema>

export const DownlinkQueueMessageSchema = Type.Object(
  {
    MessageId: Type.Optional(
      Type.Intersect([
        MessageIdSchema,
        Type.Any({
          description:
            ' The message ID assigned by IoT Wireless to each downlink message, which helps identify the message.',
        }),
      ]),
    ),
    TransmitMode: Type.Optional(
      Type.Intersect([
        TransmitModeSchema,
        Type.Any({
          description:
            'The transmit mode to use for sending data to the wireless device. This can be <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
        }),
      ]),
    ),
    ReceivedAt: Type.Optional(
      Type.Intersect([
        ISODateTimeStringSchema,
        Type.Any({ description: 'The time at which Iot Wireless received the downlink message.' }),
      ]),
    ),
    LoRaWAN: Type.Optional(LoRaWANSendDataToDeviceSchema),
  },
  { ref: 'DownlinkQueueMessage', description: 'The message in the downlink queue.' },
)

export type DownlinkQueueMessage = Static<typeof DownlinkQueueMessageSchema>

export const DownlinkQueueMessagesListSchema = Type.Array(DownlinkQueueMessageSchema, {
  ref: 'DownlinkQueueMessagesList',
})

export type DownlinkQueueMessagesList = Static<typeof DownlinkQueueMessagesListSchema>

export const ListQueuedMessagesResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
        }),
      ]),
    ),
    DownlinkQueueMessagesList: Type.Optional(
      Type.Intersect([
        DownlinkQueueMessagesListSchema,
        Type.Any({ description: 'The messages in the downlink queue.' }),
      ]),
    ),
  },
  { ref: 'ListQueuedMessagesResponse' },
)

export type ListQueuedMessagesResponse = Static<typeof ListQueuedMessagesResponseSchema>

export const ServiceProfileSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ServiceProfileArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the resource.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ServiceProfileNameSchema,
        Type.Any({ description: 'The name of the resource.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        ServiceProfileIdSchema,
        Type.Any({ description: 'The ID of the service profile.' }),
      ]),
    ),
  },
  { ref: 'ServiceProfile', description: 'Information about a service profile.' },
)

export type ServiceProfile = Static<typeof ServiceProfileSchema>

export const ServiceProfileListSchema = Type.Array(ServiceProfileSchema, {
  ref: 'ServiceProfileList',
})

export type ServiceProfileList = Static<typeof ServiceProfileListSchema>

export const ListServiceProfilesResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
    ServiceProfileList: Type.Optional(
      Type.Intersect([
        ServiceProfileListSchema,
        Type.Any({ description: 'The list of service profiles.' }),
      ]),
    ),
  },
  { ref: 'ListServiceProfilesResponse' },
)

export type ListServiceProfilesResponse = Static<typeof ListServiceProfilesResponseSchema>

export const TagListSchema = Type.Array(TagSchema, {
  ref: 'TagList',
  minItems: 0,
  maxItems: 200,
  description:
    'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
})

export type TagList = Static<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tags to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const WirelessDeviceImportTaskSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ImportTaskIdSchema,
        Type.Any({ description: 'The ID of the wireless device import task.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ImportTaskArnSchema,
        Type.Any({
          description: 'The ARN (Amazon Resource Name) of the wireless device import task.',
        }),
      ]),
    ),
    DestinationName: Type.Optional(
      Type.Intersect([
        DestinationNameSchema,
        Type.Any({
          description:
            'The name of the Sidewalk destination that that describes the IoT rule to route messages from the device in the import task that will be onboarded to AWS IoT Wireless',
        }),
      ]),
    ),
    Sidewalk: Type.Optional(
      Type.Intersect([
        SidewalkGetStartImportInfoSchema,
        Type.Any({
          description: 'The Sidewalk-related information of the wireless device import task.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        CreationTimeSchema,
        Type.Any({ description: 'The time at which the import task was created.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ImportTaskStatusSchema,
        Type.Any({ description: 'The status information of the wireless device import task.' }),
      ]),
    ),
    StatusReason: Type.Optional(
      Type.Intersect([
        StatusReasonSchema,
        Type.Any({
          description:
            'The reason that provides additional information about the import task status.',
        }),
      ]),
    ),
    InitializedImportedDeviceCount: Type.Optional(
      Type.Intersect([
        ImportedWirelessDeviceCountSchema,
        Type.Any({
          description:
            'The summary information of count of wireless devices that are waiting for the control log to be added to an import task.',
        }),
      ]),
    ),
    PendingImportedDeviceCount: Type.Optional(
      Type.Intersect([
        ImportedWirelessDeviceCountSchema,
        Type.Any({
          description:
            'The summary information of count of wireless devices in an import task that are waiting in the queue to be onboarded.',
        }),
      ]),
    ),
    OnboardedImportedDeviceCount: Type.Optional(
      Type.Intersect([
        ImportedWirelessDeviceCountSchema,
        Type.Any({
          description:
            'The summary information of count of wireless devices in an import task that have been onboarded to the import task.',
        }),
      ]),
    ),
    FailedImportedDeviceCount: Type.Optional(
      Type.Intersect([
        ImportedWirelessDeviceCountSchema,
        Type.Any({
          description:
            'The summary information of count of wireless devices in an import task that failed to onboarded to the import task.',
        }),
      ]),
    ),
  },
  {
    ref: 'WirelessDeviceImportTask',
    description: 'Information about an import task for wireless devices.',
  },
)

export type WirelessDeviceImportTask = Static<typeof WirelessDeviceImportTaskSchema>

export const WirelessDeviceImportTaskListSchema = Type.Array(WirelessDeviceImportTaskSchema, {
  ref: 'WirelessDeviceImportTaskList',
})

export type WirelessDeviceImportTaskList = Static<typeof WirelessDeviceImportTaskListSchema>

export const ListWirelessDeviceImportTasksResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results, or <code>null</code> if there are no additional results.',
        }),
      ]),
    ),
    WirelessDeviceImportTaskList: Type.Optional(
      Type.Intersect([
        WirelessDeviceImportTaskListSchema,
        Type.Any({
          description:
            'List of import tasks and summary information of onboarding status of devices in each import task.',
        }),
      ]),
    ),
  },
  { ref: 'ListWirelessDeviceImportTasksResponse' },
)

export type ListWirelessDeviceImportTasksResponse = Static<
  typeof ListWirelessDeviceImportTasksResponseSchema
>

export const LoRaWANListDeviceSchema = Type.Object(
  {
    DevEui: Type.Optional(
      Type.Intersect([DevEuiSchema, Type.Any({ description: 'The DevEUI value.' })]),
    ),
  },
  { ref: 'LoRaWANListDevice', description: 'LoRaWAN object for list functions.' },
)

export type LoRaWANListDevice = Static<typeof LoRaWANListDeviceSchema>

export const SidewalkListDeviceSchema = Type.Object(
  {
    AmazonId: Type.Optional(
      Type.Intersect([AmazonIdSchema, Type.Any({ description: 'The Sidewalk Amazon ID.' })]),
    ),
    SidewalkId: Type.Optional(
      Type.Intersect([
        SidewalkIdSchema,
        Type.Any({ description: 'The sidewalk device identification.' }),
      ]),
    ),
    SidewalkManufacturingSn: Type.Optional(
      Type.Intersect([
        SidewalkManufacturingSnSchema,
        Type.Any({ description: 'The Sidewalk manufacturing series number.' }),
      ]),
    ),
    DeviceCertificates: Type.Optional(
      Type.Intersect([
        DeviceCertificateListSchema,
        Type.Any({ description: 'The sidewalk device certificates for Ed25519 and P256r1.' }),
      ]),
    ),
    DeviceProfileId: Type.Optional(
      Type.Intersect([
        DeviceProfileIdSchema,
        Type.Any({ description: 'Sidewalk object used by list functions.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        WirelessDeviceSidewalkStatusSchema,
        Type.Any({
          description: 'The status of the Sidewalk devices, such as provisioned or registered.',
        }),
      ]),
    ),
  },
  { ref: 'SidewalkListDevice', description: 'Sidewalk object used by list functions.' },
)

export type SidewalkListDevice = Static<typeof SidewalkListDeviceSchema>

export const FuotaDeviceStatusSchema = Type.Union(
  [
    Type.Literal('Initial'),
    Type.Literal('Package_Not_Supported'),
    Type.Literal('FragAlgo_unsupported'),
    Type.Literal('Not_enough_memory'),
    Type.Literal('FragIndex_unsupported'),
    Type.Literal('Wrong_descriptor'),
    Type.Literal('SessionCnt_replay'),
    Type.Literal('MissingFrag'),
    Type.Literal('MemoryError'),
    Type.Literal('MICError'),
    Type.Literal('Successful'),
  ],
  { ref: 'FuotaDeviceStatus', description: 'The status of a wireless device in a FUOTA task.' },
)

export type FuotaDeviceStatus = Static<typeof FuotaDeviceStatusSchema>

export const MulticastDeviceStatusSchema = Type.String({
  ref: 'MulticastDeviceStatus',
  maxLength: 256,
})

export type MulticastDeviceStatus = Static<typeof MulticastDeviceStatusSchema>

export const McGroupIdSchema = Type.Integer({
  ref: 'McGroupId',
  minimum: 1,
  maximum: 256,
  description: 'Id of the multicast group.',
})

export type McGroupId = Static<typeof McGroupIdSchema>

export const WirelessDeviceStatisticsSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        WirelessDeviceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the resource.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        WirelessDeviceIdSchema,
        Type.Any({ description: 'The ID of the wireless device reporting the data.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        WirelessDeviceTypeSchema,
        Type.Any({ description: 'The wireless device type.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        WirelessDeviceNameSchema,
        Type.Any({ description: 'The name of the resource.' }),
      ]),
    ),
    DestinationName: Type.Optional(
      Type.Intersect([
        DestinationNameSchema,
        Type.Any({ description: 'The name of the destination to which the device is assigned.' }),
      ]),
    ),
    LastUplinkReceivedAt: Type.Optional(
      Type.Intersect([
        ISODateTimeStringSchema,
        Type.Any({ description: 'The date and time when the most recent uplink was received.' }),
      ]),
    ),
    LoRaWAN: Type.Optional(
      Type.Intersect([LoRaWANListDeviceSchema, Type.Any({ description: 'LoRaWAN device info.' })]),
    ),
    Sidewalk: Type.Optional(
      Type.Intersect([
        SidewalkListDeviceSchema,
        Type.Any({ description: 'The Sidewalk account credentials.' }),
      ]),
    ),
    FuotaDeviceStatus: Type.Optional(FuotaDeviceStatusSchema),
    MulticastDeviceStatus: Type.Optional(
      Type.Intersect([
        MulticastDeviceStatusSchema,
        Type.Any({ description: 'The status of the wireless device in the multicast group.' }),
      ]),
    ),
    McGroupId: Type.Optional(McGroupIdSchema),
  },
  {
    ref: 'WirelessDeviceStatistics',
    description: "Information about a wireless device's operation.",
  },
)

export type WirelessDeviceStatistics = Static<typeof WirelessDeviceStatisticsSchema>

export const WirelessDeviceStatisticsListSchema = Type.Array(WirelessDeviceStatisticsSchema, {
  ref: 'WirelessDeviceStatisticsList',
})

export type WirelessDeviceStatisticsList = Static<typeof WirelessDeviceStatisticsListSchema>

export const ListWirelessDevicesResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
    WirelessDeviceList: Type.Optional(
      Type.Intersect([
        WirelessDeviceStatisticsListSchema,
        Type.Any({ description: 'The ID of the wireless device.' }),
      ]),
    ),
  },
  { ref: 'ListWirelessDevicesResponse' },
)

export type ListWirelessDevicesResponse = Static<typeof ListWirelessDevicesResponseSchema>

export const LoRaWANUpdateGatewayTaskEntrySchema = Type.Object(
  {
    CurrentVersion: Type.Optional(
      Type.Intersect([
        LoRaWANGatewayVersionSchema,
        Type.Any({ description: 'The version of the gateways that should receive the update.' }),
      ]),
    ),
    UpdateVersion: Type.Optional(
      Type.Intersect([
        LoRaWANGatewayVersionSchema,
        Type.Any({ description: 'The firmware version to update the gateway to.' }),
      ]),
    ),
  },
  { ref: 'LoRaWANUpdateGatewayTaskEntry', description: 'LoRaWANUpdateGatewayTaskEntry object.' },
)

export type LoRaWANUpdateGatewayTaskEntry = Static<typeof LoRaWANUpdateGatewayTaskEntrySchema>

export const UpdateWirelessGatewayTaskEntrySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        WirelessGatewayTaskDefinitionIdSchema,
        Type.Any({ description: 'The ID of the new wireless gateway task entry.' }),
      ]),
    ),
    LoRaWAN: Type.Optional(
      Type.Intersect([
        LoRaWANUpdateGatewayTaskEntrySchema,
        Type.Any({ description: 'The properties that relate to the LoRaWAN wireless gateway.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        WirelessGatewayTaskDefinitionArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the resource.' }),
      ]),
    ),
  },
  { ref: 'UpdateWirelessGatewayTaskEntry', description: 'UpdateWirelessGatewayTaskEntry object.' },
)

export type UpdateWirelessGatewayTaskEntry = Static<typeof UpdateWirelessGatewayTaskEntrySchema>

export const WirelessGatewayTaskDefinitionListSchema = Type.Array(
  UpdateWirelessGatewayTaskEntrySchema,
  { ref: 'WirelessGatewayTaskDefinitionList' },
)

export type WirelessGatewayTaskDefinitionList = Static<
  typeof WirelessGatewayTaskDefinitionListSchema
>

export const ListWirelessGatewayTaskDefinitionsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
    TaskDefinitions: Type.Optional(
      Type.Intersect([
        WirelessGatewayTaskDefinitionListSchema,
        Type.Any({ description: 'The list of task definitions.' }),
      ]),
    ),
  },
  { ref: 'ListWirelessGatewayTaskDefinitionsResponse' },
)

export type ListWirelessGatewayTaskDefinitionsResponse = Static<
  typeof ListWirelessGatewayTaskDefinitionsResponseSchema
>

export const WirelessGatewayStatisticsSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        WirelessGatewayArnSchema,
        Type.Any({ description: 'The Amazon Resource Name of the resource.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        WirelessGatewayIdSchema,
        Type.Any({ description: 'The ID of the wireless gateway reporting the data.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        WirelessGatewayNameSchema,
        Type.Any({ description: 'The name of the resource.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the resource.' }),
      ]),
    ),
    LoRaWAN: Type.Optional(
      Type.Intersect([LoRaWANGatewaySchema, Type.Any({ description: 'LoRaWAN gateway info.' })]),
    ),
    LastUplinkReceivedAt: Type.Optional(
      Type.Intersect([
        ISODateTimeStringSchema,
        Type.Any({ description: 'The date and time when the most recent uplink was received.' }),
      ]),
    ),
  },
  {
    ref: 'WirelessGatewayStatistics',
    description: "Information about a wireless gateway's operation.",
  },
)

export type WirelessGatewayStatistics = Static<typeof WirelessGatewayStatisticsSchema>

export const WirelessGatewayStatisticsListSchema = Type.Array(WirelessGatewayStatisticsSchema, {
  ref: 'WirelessGatewayStatisticsList',
})

export type WirelessGatewayStatisticsList = Static<typeof WirelessGatewayStatisticsListSchema>

export const ListWirelessGatewaysResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
    WirelessGatewayList: Type.Optional(
      Type.Intersect([
        WirelessGatewayStatisticsListSchema,
        Type.Any({ description: 'The ID of the wireless gateway.' }),
      ]),
    ),
  },
  { ref: 'ListWirelessGatewaysResponse' },
)

export type ListWirelessGatewaysResponse = Static<typeof ListWirelessGatewaysResponseSchema>

export const PutPositionConfigurationResponseSchema = Type.Object(
  {},
  {
    ref: 'PutPositionConfigurationResponse',
    description: 'This operation is no longer supported.',
    deprecated: true,
  },
)

export type PutPositionConfigurationResponse = Static<typeof PutPositionConfigurationResponseSchema>

export const SemtechGnssConfigurationSchema = Type.Object(
  {
    Status: Type.Intersect([
      PositionConfigurationStatusSchema,
      Type.Any({ description: 'The status indicating whether the solver is enabled.' }),
    ]),
    Fec: Type.Intersect([
      PositionConfigurationFecSchema,
      Type.Any({ description: 'Whether forward error correction is enabled.' }),
    ]),
  },
  {
    ref: 'SemtechGnssConfiguration',
    description: 'Information about the Semtech GNSS solver configuration.',
  },
)

export type SemtechGnssConfiguration = Static<typeof SemtechGnssConfigurationSchema>

export const PutResourceLogLevelResponseSchema = Type.Object(
  {},
  { ref: 'PutResourceLogLevelResponse' },
)

export type PutResourceLogLevelResponse = Static<typeof PutResourceLogLevelResponseSchema>

export const ResetAllResourceLogLevelsResponseSchema = Type.Object(
  {},
  { ref: 'ResetAllResourceLogLevelsResponse' },
)

export type ResetAllResourceLogLevelsResponse = Static<
  typeof ResetAllResourceLogLevelsResponseSchema
>

export const ResetResourceLogLevelResponseSchema = Type.Object(
  {},
  { ref: 'ResetResourceLogLevelResponse' },
)

export type ResetResourceLogLevelResponse = Static<typeof ResetResourceLogLevelResponseSchema>

export const MulticastGroupMessageIdSchema = Type.String({
  ref: 'MulticastGroupMessageId',
  maxLength: 256,
  description: 'ID of a multicast group message.',
})

export type MulticastGroupMessageId = Static<typeof MulticastGroupMessageIdSchema>

export const SendDataToMulticastGroupResponseSchema = Type.Object(
  { MessageId: Type.Optional(MulticastGroupMessageIdSchema) },
  { ref: 'SendDataToMulticastGroupResponse' },
)

export type SendDataToMulticastGroupResponse = Static<typeof SendDataToMulticastGroupResponseSchema>

export const LoRaWANMulticastMetadataSchema = Type.Object(
  { FPort: Type.Optional(FPortSchema) },
  {
    ref: 'LoRaWANMulticastMetadata',
    description: 'The metadata information of the LoRaWAN multicast group.',
  },
)

export type LoRaWANMulticastMetadata = Static<typeof LoRaWANMulticastMetadataSchema>

export const SendDataToWirelessDeviceResponseSchema = Type.Object(
  {
    MessageId: Type.Optional(
      Type.Intersect([
        MessageIdSchema,
        Type.Any({ description: 'The ID of the message sent to the wireless device.' }),
      ]),
    ),
  },
  { ref: 'SendDataToWirelessDeviceResponse' },
)

export type SendDataToWirelessDeviceResponse = Static<typeof SendDataToWirelessDeviceResponseSchema>

export const SeqSchema = Type.Integer({ ref: 'Seq', minimum: 0, maximum: 16383 })

export type Seq = Static<typeof SeqSchema>

export const MessageTypeSchema = Type.Union(
  [
    Type.Literal('CUSTOM_COMMAND_ID_NOTIFY'),
    Type.Literal('CUSTOM_COMMAND_ID_GET'),
    Type.Literal('CUSTOM_COMMAND_ID_SET'),
    Type.Literal('CUSTOM_COMMAND_ID_RESP'),
  ],
  {
    ref: 'MessageType',
    description:
      'Sidewalk device message type. Default value is <code>CUSTOM_COMMAND_ID_NOTIFY</code>.',
  },
)

export type MessageType = Static<typeof MessageTypeSchema>

export const AckModeRetryDurationSecsSchema = Type.Integer({
  ref: 'AckModeRetryDurationSecs',
  minimum: 0,
  maximum: 604800,
})

export type AckModeRetryDurationSecs = Static<typeof AckModeRetryDurationSecsSchema>

export const SidewalkSendDataToDeviceSchema = Type.Object(
  {
    Seq: Type.Optional(
      Type.Intersect([SeqSchema, Type.Any({ description: 'The sequence number.' })]),
    ),
    MessageType: Type.Optional(MessageTypeSchema),
    AckModeRetryDurationSecs: Type.Optional(
      Type.Intersect([
        AckModeRetryDurationSecsSchema,
        Type.Any({ description: 'The duration of time in seconds to retry sending the ACK.' }),
      ]),
    ),
  },
  { ref: 'SidewalkSendDataToDevice', description: 'Information about a Sidewalk router.' },
)

export type SidewalkSendDataToDevice = Static<typeof SidewalkSendDataToDeviceSchema>

export const StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema = Type.Object(
  {},
  { ref: 'StartBulkAssociateWirelessDeviceWithMulticastGroupResponse' },
)

export type StartBulkAssociateWirelessDeviceWithMulticastGroupResponse = Static<
  typeof StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema
>

export const StartBulkDisassociateWirelessDeviceFromMulticastGroupResponseSchema = Type.Object(
  {},
  { ref: 'StartBulkDisassociateWirelessDeviceFromMulticastGroupResponse' },
)

export type StartBulkDisassociateWirelessDeviceFromMulticastGroupResponse = Static<
  typeof StartBulkDisassociateWirelessDeviceFromMulticastGroupResponseSchema
>

export const StartFuotaTaskResponseSchema = Type.Object({}, { ref: 'StartFuotaTaskResponse' })

export type StartFuotaTaskResponse = Static<typeof StartFuotaTaskResponseSchema>

export const StartMulticastGroupSessionResponseSchema = Type.Object(
  {},
  { ref: 'StartMulticastGroupSessionResponse' },
)

export type StartMulticastGroupSessionResponse = Static<
  typeof StartMulticastGroupSessionResponseSchema
>

export const StartSingleWirelessDeviceImportTaskResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([ImportTaskIdSchema, Type.Any({ description: 'The import task ID.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ImportTaskArnSchema,
        Type.Any({ description: 'The ARN (Amazon Resource Name) of the import task.' }),
      ]),
    ),
  },
  { ref: 'StartSingleWirelessDeviceImportTaskResponse' },
)

export type StartSingleWirelessDeviceImportTaskResponse = Static<
  typeof StartSingleWirelessDeviceImportTaskResponseSchema
>

export const StartWirelessDeviceImportTaskResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([ImportTaskIdSchema, Type.Any({ description: 'The import task ID.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ImportTaskArnSchema,
        Type.Any({ description: 'The ARN (Amazon Resource Name) of the import task.' }),
      ]),
    ),
  },
  { ref: 'StartWirelessDeviceImportTaskResponse' },
)

export type StartWirelessDeviceImportTaskResponse = Static<
  typeof StartWirelessDeviceImportTaskResponseSchema
>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const ResultSchema = Type.String({ ref: 'Result', maxLength: 2048 })

export type Result = Static<typeof ResultSchema>

export const TestWirelessDeviceResponseSchema = Type.Object(
  {
    Result: Type.Optional(
      Type.Intersect([ResultSchema, Type.Any({ description: 'The result returned by the test.' })]),
    ),
  },
  { ref: 'TestWirelessDeviceResponse' },
)

export type TestWirelessDeviceResponse = Static<typeof TestWirelessDeviceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const UpdateDestinationResponseSchema = Type.Object({}, { ref: 'UpdateDestinationResponse' })

export type UpdateDestinationResponse = Static<typeof UpdateDestinationResponseSchema>

export const UpdateEventConfigurationByResourceTypesResponseSchema = Type.Object(
  {},
  { ref: 'UpdateEventConfigurationByResourceTypesResponse' },
)

export type UpdateEventConfigurationByResourceTypesResponse = Static<
  typeof UpdateEventConfigurationByResourceTypesResponseSchema
>

export const UpdateFuotaTaskResponseSchema = Type.Object({}, { ref: 'UpdateFuotaTaskResponse' })

export type UpdateFuotaTaskResponse = Static<typeof UpdateFuotaTaskResponseSchema>

export const UpdateLogLevelsByResourceTypesResponseSchema = Type.Object(
  {},
  { ref: 'UpdateLogLevelsByResourceTypesResponse' },
)

export type UpdateLogLevelsByResourceTypesResponse = Static<
  typeof UpdateLogLevelsByResourceTypesResponseSchema
>

export const UpdateMulticastGroupResponseSchema = Type.Object(
  {},
  { ref: 'UpdateMulticastGroupResponse' },
)

export type UpdateMulticastGroupResponse = Static<typeof UpdateMulticastGroupResponseSchema>

export const UpdateNetworkAnalyzerConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'UpdateNetworkAnalyzerConfigurationResponse' },
)

export type UpdateNetworkAnalyzerConfigurationResponse = Static<
  typeof UpdateNetworkAnalyzerConfigurationResponseSchema
>

export const UpdatePartnerAccountResponseSchema = Type.Object(
  {},
  { ref: 'UpdatePartnerAccountResponse' },
)

export type UpdatePartnerAccountResponse = Static<typeof UpdatePartnerAccountResponseSchema>

export const UpdatePositionResponseSchema = Type.Object(
  {},
  {
    ref: 'UpdatePositionResponse',
    description: 'This operation is no longer supported.',
    deprecated: true,
  },
)

export type UpdatePositionResponse = Static<typeof UpdatePositionResponseSchema>

export const UpdateResourceEventConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'UpdateResourceEventConfigurationResponse' },
)

export type UpdateResourceEventConfigurationResponse = Static<
  typeof UpdateResourceEventConfigurationResponseSchema
>

export const UpdateResourcePositionResponseSchema = Type.Object(
  {},
  { ref: 'UpdateResourcePositionResponse' },
)

export type UpdateResourcePositionResponse = Static<typeof UpdateResourcePositionResponseSchema>

export const UpdateWirelessDeviceResponseSchema = Type.Object(
  {},
  { ref: 'UpdateWirelessDeviceResponse' },
)

export type UpdateWirelessDeviceResponse = Static<typeof UpdateWirelessDeviceResponseSchema>

export const UpdateAbpV11Schema = Type.Object(
  {
    FCntStart: Type.Optional(
      Type.Intersect([FCntStartSchema, Type.Any({ description: 'The FCnt init value.' })]),
    ),
  },
  { ref: 'UpdateAbpV1_1', description: 'ABP device object for LoRaWAN specification v1.1' },
)

export type UpdateAbpV11 = Static<typeof UpdateAbpV11Schema>

export const UpdateAbpV10XSchema = Type.Object(
  {
    FCntStart: Type.Optional(
      Type.Intersect([FCntStartSchema, Type.Any({ description: 'The FCnt init value.' })]),
    ),
  },
  { ref: 'UpdateAbpV1_0_x', description: 'ABP device object for LoRaWAN specification v1.0.x' },
)

export type UpdateAbpV10X = Static<typeof UpdateAbpV10XSchema>

export const UpdateFPortsSchema = Type.Object(
  {
    Positioning: Type.Optional(
      Type.Intersect([
        PositioningSchema,
        Type.Any({
          description: 'Positioning FPorts for the ClockSync, Stream, and GNSS functions.',
        }),
      ]),
    ),
    Applications: Type.Optional(
      Type.Intersect([
        ApplicationsSchema,
        Type.Any({
          description:
            'LoRaWAN application, which can be used for geolocation by activating positioning.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFPorts', description: 'Object for updating the FPorts information.' },
)

export type UpdateFPorts = Static<typeof UpdateFPortsSchema>

export const UpdateWirelessDeviceImportTaskResponseSchema = Type.Object(
  {},
  { ref: 'UpdateWirelessDeviceImportTaskResponse' },
)

export type UpdateWirelessDeviceImportTaskResponse = Static<
  typeof UpdateWirelessDeviceImportTaskResponseSchema
>

export const UpdateWirelessGatewayResponseSchema = Type.Object(
  {},
  { ref: 'UpdateWirelessGatewayResponse' },
)

export type UpdateWirelessGatewayResponse = Static<typeof UpdateWirelessGatewayResponseSchema>

export const AmazonResourceNameSchema = Type.String({
  ref: 'AmazonResourceName',
  minLength: 1,
  maxLength: 1011,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const ClientRequestTokenSchema = Type.String({
  ref: 'ClientRequestToken',
  pattern: '^[a-zA-Z0-9-_]+$',
  minLength: 1,
  maxLength: 64,
  description:
    'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const AssociateAwsAccountWithPartnerAccountRequestSchema = Type.Object(
  {
    Sidewalk: Type.Intersect([
      SidewalkAccountInfoSchema,
      Type.Any({ description: 'The Sidewalk account credentials.' }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tags to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateAwsAccountWithPartnerAccountRequest' },
)

export type AssociateAwsAccountWithPartnerAccountRequest = Static<
  typeof AssociateAwsAccountWithPartnerAccountRequestSchema
>

export const AssociateMulticastGroupWithFuotaTaskRequestSchema = Type.Object(
  { MulticastGroupId: MulticastGroupIdSchema },
  { ref: 'AssociateMulticastGroupWithFuotaTaskRequest' },
)

export type AssociateMulticastGroupWithFuotaTaskRequest = Static<
  typeof AssociateMulticastGroupWithFuotaTaskRequestSchema
>

export const AssociateWirelessDeviceWithFuotaTaskRequestSchema = Type.Object(
  { WirelessDeviceId: WirelessDeviceIdSchema },
  { ref: 'AssociateWirelessDeviceWithFuotaTaskRequest' },
)

export type AssociateWirelessDeviceWithFuotaTaskRequest = Static<
  typeof AssociateWirelessDeviceWithFuotaTaskRequestSchema
>

export const AssociateWirelessDeviceWithMulticastGroupRequestSchema = Type.Object(
  { WirelessDeviceId: WirelessDeviceIdSchema },
  { ref: 'AssociateWirelessDeviceWithMulticastGroupRequest' },
)

export type AssociateWirelessDeviceWithMulticastGroupRequest = Static<
  typeof AssociateWirelessDeviceWithMulticastGroupRequestSchema
>

export const AssociateWirelessDeviceWithThingRequestSchema = Type.Object(
  {
    ThingArn: Type.Intersect([
      ThingArnSchema,
      Type.Any({ description: 'The ARN of the thing to associate with the wireless device.' }),
    ]),
  },
  { ref: 'AssociateWirelessDeviceWithThingRequest' },
)

export type AssociateWirelessDeviceWithThingRequest = Static<
  typeof AssociateWirelessDeviceWithThingRequestSchema
>

export const AssociateWirelessGatewayWithCertificateRequestSchema = Type.Object(
  {
    IotCertificateId: Type.Intersect([
      IotCertificateIdSchema,
      Type.Any({
        description: 'The ID of the certificate to associate with the wireless gateway.',
      }),
    ]),
  },
  { ref: 'AssociateWirelessGatewayWithCertificateRequest' },
)

export type AssociateWirelessGatewayWithCertificateRequest = Static<
  typeof AssociateWirelessGatewayWithCertificateRequestSchema
>

export const AssociateWirelessGatewayWithThingRequestSchema = Type.Object(
  {
    ThingArn: Type.Intersect([
      ThingArnSchema,
      Type.Any({ description: 'The ARN of the thing to associate with the wireless gateway.' }),
    ]),
  },
  { ref: 'AssociateWirelessGatewayWithThingRequest' },
)

export type AssociateWirelessGatewayWithThingRequest = Static<
  typeof AssociateWirelessGatewayWithThingRequestSchema
>

export const CancelMulticastGroupSessionRequestSchema = Type.Object(
  {},
  { ref: 'CancelMulticastGroupSessionRequest' },
)

export type CancelMulticastGroupSessionRequest = Static<
  typeof CancelMulticastGroupSessionRequestSchema
>

export const CellTowersSchema = Type.Object(
  {
    Gsm: Type.Optional(
      Type.Intersect([GsmListSchema, Type.Any({ description: 'GSM object information.' })]),
    ),
    Wcdma: Type.Optional(
      Type.Intersect([WcdmaListSchema, Type.Any({ description: 'WCDMA object information.' })]),
    ),
    Tdscdma: Type.Optional(
      Type.Intersect([
        TdscdmaListSchema,
        Type.Any({ description: 'TD-SCDMA object information.' }),
      ]),
    ),
    Lte: Type.Optional(
      Type.Intersect([LteListSchema, Type.Any({ description: 'LTE object information.' })]),
    ),
    Cdma: Type.Optional(
      Type.Intersect([CdmaListSchema, Type.Any({ description: 'CDMA object information.' })]),
    ),
  },
  { ref: 'CellTowers', description: 'The cell towers that were used to perform the measurements.' },
)

export type CellTowers = Static<typeof CellTowersSchema>

export const CreateDestinationRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      DestinationNameSchema,
      Type.Any({ description: 'The name of the new resource.' }),
    ]),
    ExpressionType: Type.Intersect([
      ExpressionTypeSchema,
      Type.Any({ description: 'The type of value in <code>Expression</code>.' }),
    ]),
    Expression: Type.Intersect([
      ExpressionSchema,
      Type.Any({ description: 'The rule name or topic rule to send messages to.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the new resource.' }),
      ]),
    ),
    RoleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({ description: 'The ARN of the IAM Role that authorizes the destination.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tags to attach to the new destination. Tags are metadata that you can use to manage a resource.',
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateDestinationRequest' },
)

export type CreateDestinationRequest = Static<typeof CreateDestinationRequestSchema>

export const SidewalkCreateDeviceProfileSchema = Type.Object(
  {},
  {
    ref: 'SidewalkCreateDeviceProfile',
    description: 'Sidewalk object for creating a device profile.',
  },
)

export type SidewalkCreateDeviceProfile = Static<typeof SidewalkCreateDeviceProfileSchema>

export const CreateDeviceProfileRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        DeviceProfileNameSchema,
        Type.Any({ description: 'The name of the new resource.' }),
      ]),
    ),
    LoRaWAN: Type.Optional(
      Type.Intersect([
        LoRaWANDeviceProfileSchema,
        Type.Any({
          description: 'The device profile information to use to create the device profile.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tags to attach to the new device profile. Tags are metadata that you can use to manage a resource.',
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
        }),
      ]),
    ),
    Sidewalk: Type.Optional(
      Type.Intersect([
        SidewalkCreateDeviceProfileSchema,
        Type.Any({
          description: 'The Sidewalk-related information for creating the Sidewalk device profile.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDeviceProfileRequest' },
)

export type CreateDeviceProfileRequest = Static<typeof CreateDeviceProfileRequestSchema>

export const LoRaWANFuotaTaskSchema = Type.Object(
  { RfRegion: Type.Optional(SupportedRfRegionSchema) },
  { ref: 'LoRaWANFuotaTask', description: 'The LoRaWAN information used with a FUOTA task.' },
)

export type LoRaWANFuotaTask = Static<typeof LoRaWANFuotaTaskSchema>

export const CreateFuotaTaskRequestSchema = Type.Object(
  {
    Name: Type.Optional(FuotaTaskNameSchema),
    Description: Type.Optional(DescriptionSchema),
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
    LoRaWAN: Type.Optional(LoRaWANFuotaTaskSchema),
    FirmwareUpdateImage: FirmwareUpdateImageSchema,
    FirmwareUpdateRole: FirmwareUpdateRoleSchema,
    Tags: Type.Optional(TagListSchema),
    RedundancyPercent: Type.Optional(RedundancyPercentSchema),
    FragmentSizeBytes: Type.Optional(FragmentSizeBytesSchema),
    FragmentIntervalMS: Type.Optional(FragmentIntervalMSSchema),
  },
  { ref: 'CreateFuotaTaskRequest' },
)

export type CreateFuotaTaskRequest = Static<typeof CreateFuotaTaskRequestSchema>

export const LoRaWANMulticastSchema = Type.Object(
  { RfRegion: Type.Optional(SupportedRfRegionSchema), DlClass: Type.Optional(DlClassSchema) },
  {
    ref: 'LoRaWANMulticast',
    description: 'The LoRaWAN information that is to be used with the multicast group.',
  },
)

export type LoRaWANMulticast = Static<typeof LoRaWANMulticastSchema>

export const CreateMulticastGroupRequestSchema = Type.Object(
  {
    Name: Type.Optional(MulticastGroupNameSchema),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the multicast group.' }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
        }),
      ]),
    ),
    LoRaWAN: LoRaWANMulticastSchema,
    Tags: Type.Optional(TagListSchema),
  },
  { ref: 'CreateMulticastGroupRequest' },
)

export type CreateMulticastGroupRequest = Static<typeof CreateMulticastGroupRequestSchema>

export const CreateNetworkAnalyzerConfigurationRequestSchema = Type.Object(
  {
    Name: NetworkAnalyzerConfigurationNameSchema,
    TraceContent: Type.Optional(TraceContentSchema),
    WirelessDevices: Type.Optional(
      Type.Intersect([
        WirelessDeviceListSchema,
        Type.Any({
          description:
            'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
        }),
      ]),
    ),
    WirelessGateways: Type.Optional(
      Type.Intersect([
        WirelessGatewayListSchema,
        Type.Any({
          description:
            'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
        }),
      ]),
    ),
    Description: Type.Optional(DescriptionSchema),
    Tags: Type.Optional(TagListSchema),
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
  },
  { ref: 'CreateNetworkAnalyzerConfigurationRequest' },
)

export type CreateNetworkAnalyzerConfigurationRequest = Static<
  typeof CreateNetworkAnalyzerConfigurationRequestSchema
>

export const LoRaWANServiceProfileSchema = Type.Object(
  {
    AddGwMetadata: Type.Optional(
      Type.Intersect([AddGwMetadataSchema, Type.Any({ description: 'The AddGWMetaData value.' })]),
    ),
    DrMin: Type.Optional(
      Type.Intersect([DrMinBoxSchema, Type.Any({ description: 'The DrMin value.' })]),
    ),
    DrMax: Type.Optional(
      Type.Intersect([DrMaxBoxSchema, Type.Any({ description: 'The DrMax value.' })]),
    ),
    PrAllowed: Type.Optional(
      Type.Intersect([
        PrAllowedSchema,
        Type.Any({
          description: 'The PRAllowed value that describes whether passive roaming is allowed.',
        }),
      ]),
    ),
    RaAllowed: Type.Optional(
      Type.Intersect([
        RaAllowedSchema,
        Type.Any({
          description: 'The RAAllowed value that describes whether roaming activation is allowed.',
        }),
      ]),
    ),
  },
  { ref: 'LoRaWANServiceProfile', description: 'LoRaWANServiceProfile object.' },
)

export type LoRaWANServiceProfile = Static<typeof LoRaWANServiceProfileSchema>

export const CreateServiceProfileRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ServiceProfileNameSchema,
        Type.Any({ description: 'The name of the new resource.' }),
      ]),
    ),
    LoRaWAN: Type.Optional(
      Type.Intersect([
        LoRaWANServiceProfileSchema,
        Type.Any({
          description: 'The service profile information to use to create the service profile.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tags to attach to the new service profile. Tags are metadata that you can use to manage a resource.',
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateServiceProfileRequest' },
)

export type CreateServiceProfileRequest = Static<typeof CreateServiceProfileRequestSchema>

export const SidewalkCreateWirelessDeviceSchema = Type.Object(
  {
    DeviceProfileId: Type.Optional(
      Type.Intersect([
        DeviceProfileIdSchema,
        Type.Any({ description: 'The ID of the Sidewalk device profile.' }),
      ]),
    ),
  },
  {
    ref: 'SidewalkCreateWirelessDevice',
    description: 'Sidewalk object for creating a wireless device.',
  },
)

export type SidewalkCreateWirelessDevice = Static<typeof SidewalkCreateWirelessDeviceSchema>

export const CreateWirelessDeviceRequestSchema = Type.Object(
  {
    Type: Type.Intersect([
      WirelessDeviceTypeSchema,
      Type.Any({ description: 'The wireless device type.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        WirelessDeviceNameSchema,
        Type.Any({ description: 'The name of the new resource.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the new resource.' }),
      ]),
    ),
    DestinationName: Type.Intersect([
      DestinationNameSchema,
      Type.Any({
        description: 'The name of the destination to assign to the new wireless device.',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
        }),
      ]),
    ),
    LoRaWAN: Type.Optional(
      Type.Intersect([
        LoRaWANDeviceSchema,
        Type.Any({
          description: 'The device configuration information to use to create the wireless device.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tags to attach to the new wireless device. Tags are metadata that you can use to manage a resource.',
        }),
      ]),
    ),
    Positioning: Type.Optional(
      Type.Intersect([
        PositioningConfigStatusSchema,
        Type.Any({
          description:
            'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
        }),
      ]),
    ),
    Sidewalk: Type.Optional(
      Type.Intersect([
        SidewalkCreateWirelessDeviceSchema,
        Type.Any({
          description: 'The device configuration information to use to create the Sidewalk device.',
        }),
      ]),
    ),
  },
  { ref: 'CreateWirelessDeviceRequest' },
)

export type CreateWirelessDeviceRequest = Static<typeof CreateWirelessDeviceRequestSchema>

export const CreateWirelessGatewayRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        WirelessGatewayNameSchema,
        Type.Any({ description: 'The name of the new resource.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the new resource.' }),
      ]),
    ),
    LoRaWAN: Type.Intersect([
      LoRaWANGatewaySchema,
      Type.Any({
        description: 'The gateway configuration information to use to create the wireless gateway.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tags to attach to the new wireless gateway. Tags are metadata that you can use to manage a resource.',
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateWirelessGatewayRequest' },
)

export type CreateWirelessGatewayRequest = Static<typeof CreateWirelessGatewayRequestSchema>

export const CreateWirelessGatewayTaskDefinitionRequestSchema = Type.Object(
  {
    AutoCreateTasks: Type.Intersect([
      AutoCreateTasksSchema,
      Type.Any({
        description:
          'Whether to automatically create tasks using this task definition for all gateways with the specified current version. If <code>false</code>, the task must me created by calling <code>CreateWirelessGatewayTask</code>.',
      }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        WirelessGatewayTaskNameSchema,
        Type.Any({ description: 'The name of the new resource.' }),
      ]),
    ),
    Update: Type.Optional(
      Type.Intersect([
        UpdateWirelessGatewayTaskCreateSchema,
        Type.Any({ description: 'Information about the gateways to update.' }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tags to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        }),
      ]),
    ),
  },
  { ref: 'CreateWirelessGatewayTaskDefinitionRequest' },
)

export type CreateWirelessGatewayTaskDefinitionRequest = Static<
  typeof CreateWirelessGatewayTaskDefinitionRequestSchema
>

export const CreateWirelessGatewayTaskRequestSchema = Type.Object(
  {
    WirelessGatewayTaskDefinitionId: Type.Intersect([
      WirelessGatewayTaskDefinitionIdSchema,
      Type.Any({ description: 'The ID of the WirelessGatewayTaskDefinition.' }),
    ]),
  },
  { ref: 'CreateWirelessGatewayTaskRequest' },
)

export type CreateWirelessGatewayTaskRequest = Static<typeof CreateWirelessGatewayTaskRequestSchema>

export const CreationDateSchema = Type.String({ ref: 'CreationDate', format: 'date-time' })

export type CreationDate = Static<typeof CreationDateSchema>

export const DeleteDestinationRequestSchema = Type.Object({}, { ref: 'DeleteDestinationRequest' })

export type DeleteDestinationRequest = Static<typeof DeleteDestinationRequestSchema>

export const DeleteDeviceProfileRequestSchema = Type.Object(
  {},
  { ref: 'DeleteDeviceProfileRequest' },
)

export type DeleteDeviceProfileRequest = Static<typeof DeleteDeviceProfileRequestSchema>

export const DeleteFuotaTaskRequestSchema = Type.Object({}, { ref: 'DeleteFuotaTaskRequest' })

export type DeleteFuotaTaskRequest = Static<typeof DeleteFuotaTaskRequestSchema>

export const DeleteMulticastGroupRequestSchema = Type.Object(
  {},
  { ref: 'DeleteMulticastGroupRequest' },
)

export type DeleteMulticastGroupRequest = Static<typeof DeleteMulticastGroupRequestSchema>

export const DeleteNetworkAnalyzerConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteNetworkAnalyzerConfigurationRequest' },
)

export type DeleteNetworkAnalyzerConfigurationRequest = Static<
  typeof DeleteNetworkAnalyzerConfigurationRequestSchema
>

export const DeleteQueuedMessagesRequestSchema = Type.Object(
  {},
  { ref: 'DeleteQueuedMessagesRequest' },
)

export type DeleteQueuedMessagesRequest = Static<typeof DeleteQueuedMessagesRequestSchema>

export const DeleteServiceProfileRequestSchema = Type.Object(
  {},
  { ref: 'DeleteServiceProfileRequest' },
)

export type DeleteServiceProfileRequest = Static<typeof DeleteServiceProfileRequestSchema>

export const DeleteWirelessDeviceImportTaskRequestSchema = Type.Object(
  {},
  { ref: 'DeleteWirelessDeviceImportTaskRequest' },
)

export type DeleteWirelessDeviceImportTaskRequest = Static<
  typeof DeleteWirelessDeviceImportTaskRequestSchema
>

export const DeleteWirelessDeviceRequestSchema = Type.Object(
  {},
  { ref: 'DeleteWirelessDeviceRequest' },
)

export type DeleteWirelessDeviceRequest = Static<typeof DeleteWirelessDeviceRequestSchema>

export const DeleteWirelessGatewayRequestSchema = Type.Object(
  {},
  { ref: 'DeleteWirelessGatewayRequest' },
)

export type DeleteWirelessGatewayRequest = Static<typeof DeleteWirelessGatewayRequestSchema>

export const DeleteWirelessGatewayTaskDefinitionRequestSchema = Type.Object(
  {},
  { ref: 'DeleteWirelessGatewayTaskDefinitionRequest' },
)

export type DeleteWirelessGatewayTaskDefinitionRequest = Static<
  typeof DeleteWirelessGatewayTaskDefinitionRequestSchema
>

export const DeleteWirelessGatewayTaskRequestSchema = Type.Object(
  {},
  { ref: 'DeleteWirelessGatewayTaskRequest' },
)

export type DeleteWirelessGatewayTaskRequest = Static<typeof DeleteWirelessGatewayTaskRequestSchema>

export const DeregisterWirelessDeviceRequestSchema = Type.Object(
  {},
  { ref: 'DeregisterWirelessDeviceRequest' },
)

export type DeregisterWirelessDeviceRequest = Static<typeof DeregisterWirelessDeviceRequestSchema>

export const DeviceNameSchema = Type.String({ ref: 'DeviceName' })

export type DeviceName = Static<typeof DeviceNameSchema>

export const DeviceProfileTypeSchema = Type.Union(
  [Type.Literal('Sidewalk'), Type.Literal('LoRaWAN')],
  { ref: 'DeviceProfileType' },
)

export type DeviceProfileType = Static<typeof DeviceProfileTypeSchema>

export const PartnerAccountIdSchema = Type.String({ ref: 'PartnerAccountId', maxLength: 256 })

export type PartnerAccountId = Static<typeof PartnerAccountIdSchema>

export const PartnerTypeSchema = Type.Literal('Sidewalk', { ref: 'PartnerType' })

export type PartnerType = Static<typeof PartnerTypeSchema>

export const DisassociateAwsAccountFromPartnerAccountRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateAwsAccountFromPartnerAccountRequest' },
)

export type DisassociateAwsAccountFromPartnerAccountRequest = Static<
  typeof DisassociateAwsAccountFromPartnerAccountRequestSchema
>

export const DisassociateMulticastGroupFromFuotaTaskRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateMulticastGroupFromFuotaTaskRequest' },
)

export type DisassociateMulticastGroupFromFuotaTaskRequest = Static<
  typeof DisassociateMulticastGroupFromFuotaTaskRequestSchema
>

export const DisassociateWirelessDeviceFromFuotaTaskRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateWirelessDeviceFromFuotaTaskRequest' },
)

export type DisassociateWirelessDeviceFromFuotaTaskRequest = Static<
  typeof DisassociateWirelessDeviceFromFuotaTaskRequestSchema
>

export const DisassociateWirelessDeviceFromMulticastGroupRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateWirelessDeviceFromMulticastGroupRequest' },
)

export type DisassociateWirelessDeviceFromMulticastGroupRequest = Static<
  typeof DisassociateWirelessDeviceFromMulticastGroupRequestSchema
>

export const DisassociateWirelessDeviceFromThingRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateWirelessDeviceFromThingRequest' },
)

export type DisassociateWirelessDeviceFromThingRequest = Static<
  typeof DisassociateWirelessDeviceFromThingRequestSchema
>

export const DisassociateWirelessGatewayFromCertificateRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateWirelessGatewayFromCertificateRequest' },
)

export type DisassociateWirelessGatewayFromCertificateRequest = Static<
  typeof DisassociateWirelessGatewayFromCertificateRequestSchema
>

export const DisassociateWirelessGatewayFromThingRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateWirelessGatewayFromThingRequest' },
)

export type DisassociateWirelessGatewayFromThingRequest = Static<
  typeof DisassociateWirelessGatewayFromThingRequestSchema
>

export const EventNotificationResourceTypeSchema = Type.Union(
  [
    Type.Literal('SidewalkAccount'),
    Type.Literal('WirelessDevice'),
    Type.Literal('WirelessGateway'),
  ],
  { ref: 'EventNotificationResourceType' },
)

export type EventNotificationResourceType = Static<typeof EventNotificationResourceTypeSchema>

export const GetDestinationRequestSchema = Type.Object({}, { ref: 'GetDestinationRequest' })

export type GetDestinationRequest = Static<typeof GetDestinationRequestSchema>

export const GetDeviceProfileRequestSchema = Type.Object({}, { ref: 'GetDeviceProfileRequest' })

export type GetDeviceProfileRequest = Static<typeof GetDeviceProfileRequestSchema>

export const GetEventConfigurationByResourceTypesRequestSchema = Type.Object(
  {},
  { ref: 'GetEventConfigurationByResourceTypesRequest' },
)

export type GetEventConfigurationByResourceTypesRequest = Static<
  typeof GetEventConfigurationByResourceTypesRequestSchema
>

export const GetFuotaTaskRequestSchema = Type.Object({}, { ref: 'GetFuotaTaskRequest' })

export type GetFuotaTaskRequest = Static<typeof GetFuotaTaskRequestSchema>

export const GetLogLevelsByResourceTypesRequestSchema = Type.Object(
  {},
  { ref: 'GetLogLevelsByResourceTypesRequest' },
)

export type GetLogLevelsByResourceTypesRequest = Static<
  typeof GetLogLevelsByResourceTypesRequestSchema
>

export const GetMulticastGroupRequestSchema = Type.Object({}, { ref: 'GetMulticastGroupRequest' })

export type GetMulticastGroupRequest = Static<typeof GetMulticastGroupRequestSchema>

export const GetMulticastGroupSessionRequestSchema = Type.Object(
  {},
  { ref: 'GetMulticastGroupSessionRequest' },
)

export type GetMulticastGroupSessionRequest = Static<typeof GetMulticastGroupSessionRequestSchema>

export const GetNetworkAnalyzerConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetNetworkAnalyzerConfigurationRequest' },
)

export type GetNetworkAnalyzerConfigurationRequest = Static<
  typeof GetNetworkAnalyzerConfigurationRequestSchema
>

export const GetPartnerAccountRequestSchema = Type.Object({}, { ref: 'GetPartnerAccountRequest' })

export type GetPartnerAccountRequest = Static<typeof GetPartnerAccountRequestSchema>

export const GetPositionConfigurationRequestSchema = Type.Object(
  {},
  {
    ref: 'GetPositionConfigurationRequest',
    description: 'This operation is no longer supported.',
    deprecated: true,
  },
)

export type GetPositionConfigurationRequest = Static<typeof GetPositionConfigurationRequestSchema>

export const WiFiAccessPointsSchema = Type.Array(WiFiAccessPointSchema, { ref: 'WiFiAccessPoints' })

export type WiFiAccessPoints = Static<typeof WiFiAccessPointsSchema>

export const IpSchema = Type.Object(
  {
    IpAddress: Type.Intersect([
      IPAddressSchema,
      Type.Any({ description: 'IP address information.' }),
    ]),
  },
  { ref: 'Ip', description: 'IP address used for resolving device location.' },
)

export type Ip = Static<typeof IpSchema>

export const GnssSchema = Type.Object(
  {
    Payload: Type.Intersect([
      GnssNavSchema,
      Type.Any({
        description:
          'Payload that contains the GNSS scan result, or NAV message, in hexadecimal notation.',
      }),
    ]),
    CaptureTime: Type.Optional(
      Type.Intersect([
        GPSTSchema,
        Type.Any({
          description:
            'Optional parameter that gives an estimate of the time when the GNSS scan information is taken, in seconds GPS time (GPST). If capture time is not specified, the local server time is used.',
        }),
      ]),
    ),
    CaptureTimeAccuracy: Type.Optional(
      Type.Intersect([
        CaptureTimeAccuracySchema,
        Type.Any({
          description:
            'Optional value that gives the capture time estimate accuracy, in seconds. If capture time accuracy is not specified, default value of 300 is used.',
        }),
      ]),
    ),
    AssistPosition: Type.Optional(
      Type.Intersect([
        AssistPositionSchema,
        Type.Any({
          description:
            'Optional assistance position information, specified using latitude and longitude values in degrees. The coordinates are inside the WGS84 reference frame.',
        }),
      ]),
    ),
    AssistAltitude: Type.Optional(
      Type.Intersect([
        CoordinateSchema,
        Type.Any({
          description:
            'Optional assistance altitude, which is the altitude of the device at capture time, specified in meters above the WGS84 reference ellipsoid.',
        }),
      ]),
    ),
    Use2DSolver: Type.Optional(
      Type.Intersect([
        Use2DSolverSchema,
        Type.Any({
          description:
            'Optional parameter that forces 2D solve, which modifies the positioning algorithm to a 2D solution problem. When this parameter is specified, the assistance altitude should have an accuracy of at least 10 meters.',
        }),
      ]),
    ),
  },
  {
    ref: 'Gnss',
    description: 'Global navigation satellite system (GNSS) object used for positioning.',
  },
)

export type Gnss = Static<typeof GnssSchema>

export const GetPositionEstimateRequestSchema = Type.Object(
  {
    WiFiAccessPoints: Type.Optional(
      Type.Intersect([
        WiFiAccessPointsSchema,
        Type.Any({
          description:
            "Retrieves an estimated device position by resolving WLAN measurement data. The position is resolved using HERE's Wi-Fi based solver.",
        }),
      ]),
    ),
    CellTowers: Type.Optional(
      Type.Intersect([
        CellTowersSchema,
        Type.Any({
          description:
            "Retrieves an estimated device position by resolving measurement data from cellular radio towers. The position is resolved using HERE's cellular-based solver.",
        }),
      ]),
    ),
    Ip: Type.Optional(
      Type.Intersect([
        IpSchema,
        Type.Any({
          description:
            "Retrieves an estimated device position by resolving the IP address information from the device. The position is resolved using MaxMind's IP-based solver.",
        }),
      ]),
    ),
    Gnss: Type.Optional(
      Type.Intersect([
        GnssSchema,
        Type.Any({
          description:
            'Retrieves an estimated device position by resolving the global navigation satellite system (GNSS) scan data. The position is resolved using the GNSS solver powered by LoRa Cloud.',
        }),
      ]),
    ),
    Timestamp: Type.Optional(
      Type.Intersect([
        CreationDateSchema,
        Type.Any({
          description:
            'Optional information that specifies the time when the position information will be resolved. It uses the Unix timestamp format. If not specified, the time at which the request was received will be used.',
        }),
      ]),
    ),
  },
  { ref: 'GetPositionEstimateRequest' },
)

export type GetPositionEstimateRequest = Static<typeof GetPositionEstimateRequestSchema>

export const GetPositionRequestSchema = Type.Object(
  {},
  {
    ref: 'GetPositionRequest',
    description: 'This operation is no longer supported.',
    deprecated: true,
  },
)

export type GetPositionRequest = Static<typeof GetPositionRequestSchema>

export const GetResourceEventConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetResourceEventConfigurationRequest' },
)

export type GetResourceEventConfigurationRequest = Static<
  typeof GetResourceEventConfigurationRequestSchema
>

export const ResourceIdentifierSchema = Type.String({
  ref: 'ResourceIdentifier',
  maxLength: 256,
  description:
    'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
})

export type ResourceIdentifier = Static<typeof ResourceIdentifierSchema>

export const ResourceTypeSchema = Type.String({ ref: 'ResourceType' })

export type ResourceType = Static<typeof ResourceTypeSchema>

export const GetResourceLogLevelRequestSchema = Type.Object(
  {},
  { ref: 'GetResourceLogLevelRequest' },
)

export type GetResourceLogLevelRequest = Static<typeof GetResourceLogLevelRequestSchema>

export const GetResourcePositionRequestSchema = Type.Object(
  {},
  { ref: 'GetResourcePositionRequest' },
)

export type GetResourcePositionRequest = Static<typeof GetResourcePositionRequestSchema>

export const GetServiceEndpointRequestSchema = Type.Object({}, { ref: 'GetServiceEndpointRequest' })

export type GetServiceEndpointRequest = Static<typeof GetServiceEndpointRequestSchema>

export const GetServiceProfileRequestSchema = Type.Object({}, { ref: 'GetServiceProfileRequest' })

export type GetServiceProfileRequest = Static<typeof GetServiceProfileRequestSchema>

export const GetWirelessDeviceImportTaskRequestSchema = Type.Object(
  {},
  { ref: 'GetWirelessDeviceImportTaskRequest' },
)

export type GetWirelessDeviceImportTaskRequest = Static<
  typeof GetWirelessDeviceImportTaskRequestSchema
>

export const WirelessDeviceIdTypeSchema = Type.Union(
  [
    Type.Literal('WirelessDeviceId'),
    Type.Literal('DevEui'),
    Type.Literal('ThingName'),
    Type.Literal('SidewalkManufacturingSn'),
  ],
  { ref: 'WirelessDeviceIdType' },
)

export type WirelessDeviceIdType = Static<typeof WirelessDeviceIdTypeSchema>

export const GetWirelessDeviceRequestSchema = Type.Object({}, { ref: 'GetWirelessDeviceRequest' })

export type GetWirelessDeviceRequest = Static<typeof GetWirelessDeviceRequestSchema>

export const GetWirelessDeviceStatisticsRequestSchema = Type.Object(
  {},
  { ref: 'GetWirelessDeviceStatisticsRequest' },
)

export type GetWirelessDeviceStatisticsRequest = Static<
  typeof GetWirelessDeviceStatisticsRequestSchema
>

export const GetWirelessGatewayCertificateRequestSchema = Type.Object(
  {},
  { ref: 'GetWirelessGatewayCertificateRequest' },
)

export type GetWirelessGatewayCertificateRequest = Static<
  typeof GetWirelessGatewayCertificateRequestSchema
>

export const GetWirelessGatewayFirmwareInformationRequestSchema = Type.Object(
  {},
  { ref: 'GetWirelessGatewayFirmwareInformationRequest' },
)

export type GetWirelessGatewayFirmwareInformationRequest = Static<
  typeof GetWirelessGatewayFirmwareInformationRequestSchema
>

export const WirelessGatewayIdTypeSchema = Type.Union(
  [Type.Literal('GatewayEui'), Type.Literal('WirelessGatewayId'), Type.Literal('ThingName')],
  { ref: 'WirelessGatewayIdType' },
)

export type WirelessGatewayIdType = Static<typeof WirelessGatewayIdTypeSchema>

export const GetWirelessGatewayRequestSchema = Type.Object({}, { ref: 'GetWirelessGatewayRequest' })

export type GetWirelessGatewayRequest = Static<typeof GetWirelessGatewayRequestSchema>

export const GetWirelessGatewayStatisticsRequestSchema = Type.Object(
  {},
  { ref: 'GetWirelessGatewayStatisticsRequest' },
)

export type GetWirelessGatewayStatisticsRequest = Static<
  typeof GetWirelessGatewayStatisticsRequestSchema
>

export const GetWirelessGatewayTaskDefinitionRequestSchema = Type.Object(
  {},
  { ref: 'GetWirelessGatewayTaskDefinitionRequest' },
)

export type GetWirelessGatewayTaskDefinitionRequest = Static<
  typeof GetWirelessGatewayTaskDefinitionRequestSchema
>

export const GetWirelessGatewayTaskRequestSchema = Type.Object(
  {},
  { ref: 'GetWirelessGatewayTaskRequest' },
)

export type GetWirelessGatewayTaskRequest = Static<typeof GetWirelessGatewayTaskRequestSchema>

export const MaxResultsSchema = Type.Integer({
  ref: 'MaxResults',
  minimum: 0,
  maximum: 250,
  description: 'The maximum number of results to return in this operation.',
})

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListDestinationsRequestSchema = Type.Object({}, { ref: 'ListDestinationsRequest' })

export type ListDestinationsRequest = Static<typeof ListDestinationsRequestSchema>

export const ListDeviceProfilesRequestSchema = Type.Object({}, { ref: 'ListDeviceProfilesRequest' })

export type ListDeviceProfilesRequest = Static<typeof ListDeviceProfilesRequestSchema>

export const ListDevicesForWirelessDeviceImportTaskRequestSchema = Type.Object(
  {},
  { ref: 'ListDevicesForWirelessDeviceImportTaskRequest' },
)

export type ListDevicesForWirelessDeviceImportTaskRequest = Static<
  typeof ListDevicesForWirelessDeviceImportTaskRequestSchema
>

export const ListEventConfigurationsRequestSchema = Type.Object(
  {},
  { ref: 'ListEventConfigurationsRequest' },
)

export type ListEventConfigurationsRequest = Static<typeof ListEventConfigurationsRequestSchema>

export const ListFuotaTasksRequestSchema = Type.Object({}, { ref: 'ListFuotaTasksRequest' })

export type ListFuotaTasksRequest = Static<typeof ListFuotaTasksRequestSchema>

export const ListMulticastGroupsByFuotaTaskRequestSchema = Type.Object(
  {},
  { ref: 'ListMulticastGroupsByFuotaTaskRequest' },
)

export type ListMulticastGroupsByFuotaTaskRequest = Static<
  typeof ListMulticastGroupsByFuotaTaskRequestSchema
>

export const ListMulticastGroupsRequestSchema = Type.Object(
  {},
  { ref: 'ListMulticastGroupsRequest' },
)

export type ListMulticastGroupsRequest = Static<typeof ListMulticastGroupsRequestSchema>

export const ListNetworkAnalyzerConfigurationsRequestSchema = Type.Object(
  {},
  { ref: 'ListNetworkAnalyzerConfigurationsRequest' },
)

export type ListNetworkAnalyzerConfigurationsRequest = Static<
  typeof ListNetworkAnalyzerConfigurationsRequestSchema
>

export const ListPartnerAccountsRequestSchema = Type.Object(
  {},
  { ref: 'ListPartnerAccountsRequest' },
)

export type ListPartnerAccountsRequest = Static<typeof ListPartnerAccountsRequestSchema>

export const ListPositionConfigurationsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListPositionConfigurationsRequest',
    description: 'This operation is no longer supported.',
    deprecated: true,
  },
)

export type ListPositionConfigurationsRequest = Static<
  typeof ListPositionConfigurationsRequestSchema
>

export const ListQueuedMessagesRequestSchema = Type.Object({}, { ref: 'ListQueuedMessagesRequest' })

export type ListQueuedMessagesRequest = Static<typeof ListQueuedMessagesRequestSchema>

export const ListServiceProfilesRequestSchema = Type.Object(
  {},
  { ref: 'ListServiceProfilesRequest' },
)

export type ListServiceProfilesRequest = Static<typeof ListServiceProfilesRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListWirelessDeviceImportTasksRequestSchema = Type.Object(
  {},
  { ref: 'ListWirelessDeviceImportTasksRequest' },
)

export type ListWirelessDeviceImportTasksRequest = Static<
  typeof ListWirelessDeviceImportTasksRequestSchema
>

export const ListWirelessDevicesRequestSchema = Type.Object(
  {},
  { ref: 'ListWirelessDevicesRequest' },
)

export type ListWirelessDevicesRequest = Static<typeof ListWirelessDevicesRequestSchema>

export const WirelessGatewayTaskDefinitionTypeSchema = Type.Literal('UPDATE', {
  ref: 'WirelessGatewayTaskDefinitionType',
})

export type WirelessGatewayTaskDefinitionType = Static<
  typeof WirelessGatewayTaskDefinitionTypeSchema
>

export const ListWirelessGatewayTaskDefinitionsRequestSchema = Type.Object(
  {},
  { ref: 'ListWirelessGatewayTaskDefinitionsRequest' },
)

export type ListWirelessGatewayTaskDefinitionsRequest = Static<
  typeof ListWirelessGatewayTaskDefinitionsRequestSchema
>

export const ListWirelessGatewaysRequestSchema = Type.Object(
  {},
  { ref: 'ListWirelessGatewaysRequest' },
)

export type ListWirelessGatewaysRequest = Static<typeof ListWirelessGatewaysRequestSchema>

export const LoRaWANStartFuotaTaskSchema = Type.Object(
  { StartTime: Type.Optional(StartTimeSchema) },
  {
    ref: 'LoRaWANStartFuotaTask',
    description: 'The LoRaWAN information used to start a FUOTA task.',
  },
)

export type LoRaWANStartFuotaTask = Static<typeof LoRaWANStartFuotaTaskSchema>

export const LoRaWANUpdateDeviceSchema = Type.Object(
  {
    DeviceProfileId: Type.Optional(
      Type.Intersect([
        DeviceProfileIdSchema,
        Type.Any({ description: 'The ID of the device profile for the wireless device.' }),
      ]),
    ),
    ServiceProfileId: Type.Optional(
      Type.Intersect([
        ServiceProfileIdSchema,
        Type.Any({ description: 'The ID of the service profile.' }),
      ]),
    ),
    AbpV1_1: Type.Optional(
      Type.Intersect([
        UpdateAbpV11Schema,
        Type.Any({ description: 'ABP device object for update APIs for v1.1' }),
      ]),
    ),
    AbpV1_0_x: Type.Optional(
      Type.Intersect([
        UpdateAbpV10XSchema,
        Type.Any({ description: 'ABP device object for update APIs for v1.0.x' }),
      ]),
    ),
    FPorts: Type.Optional(
      Type.Intersect([
        UpdateFPortsSchema,
        Type.Any({ description: 'FPorts object for the positioning information of the device.' }),
      ]),
    ),
  },
  { ref: 'LoRaWANUpdateDevice', description: 'LoRaWAN object for update functions.' },
)

export type LoRaWANUpdateDevice = Static<typeof LoRaWANUpdateDeviceSchema>

export const MulticastWirelessMetadataSchema = Type.Object(
  { LoRaWAN: Type.Optional(LoRaWANMulticastMetadataSchema) },
  {
    ref: 'MulticastWirelessMetadata',
    description: 'Wireless metadata that is to be sent to multicast group.',
  },
)

export type MulticastWirelessMetadata = Static<typeof MulticastWirelessMetadataSchema>

export const PayloadDataSchema = Type.String({
  ref: 'PayloadData',
  pattern: '^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$',
  maxLength: 2048,
  description: 'The binary to be sent to the end device, encoded in base64.',
})

export type PayloadData = Static<typeof PayloadDataSchema>

export const PositionSolverConfigurationsSchema = Type.Object(
  {
    SemtechGnss: Type.Optional(
      Type.Intersect([
        SemtechGnssConfigurationSchema,
        Type.Any({ description: 'The Semtech GNSS solver configuration object.' }),
      ]),
    ),
  },
  {
    ref: 'PositionSolverConfigurations',
    description: 'The wrapper for position solver configurations.',
  },
)

export type PositionSolverConfigurations = Static<typeof PositionSolverConfigurationsSchema>

export const PutPositionConfigurationRequestSchema = Type.Object(
  {
    Solvers: Type.Optional(
      Type.Intersect([
        PositionSolverConfigurationsSchema,
        Type.Any({
          description:
            'The positioning solvers used to update the position configuration of the resource.',
        }),
      ]),
    ),
    Destination: Type.Optional(
      Type.Intersect([
        DestinationNameSchema,
        Type.Any({
          description:
            "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
        }),
      ]),
    ),
  },
  {
    ref: 'PutPositionConfigurationRequest',
    description: 'This operation is no longer supported.',
    deprecated: true,
  },
)

export type PutPositionConfigurationRequest = Static<typeof PutPositionConfigurationRequestSchema>

export const PutResourceLogLevelRequestSchema = Type.Object(
  { LogLevel: LogLevelSchema },
  { ref: 'PutResourceLogLevelRequest' },
)

export type PutResourceLogLevelRequest = Static<typeof PutResourceLogLevelRequestSchema>

export const QueryStringSchema = Type.String({
  ref: 'QueryString',
  maxLength: 4096,
  description:
    'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
})

export type QueryString = Static<typeof QueryStringSchema>

export const ResetAllResourceLogLevelsRequestSchema = Type.Object(
  {},
  { ref: 'ResetAllResourceLogLevelsRequest' },
)

export type ResetAllResourceLogLevelsRequest = Static<typeof ResetAllResourceLogLevelsRequestSchema>

export const ResetResourceLogLevelRequestSchema = Type.Object(
  {},
  { ref: 'ResetResourceLogLevelRequest' },
)

export type ResetResourceLogLevelRequest = Static<typeof ResetResourceLogLevelRequestSchema>

export const SendDataToMulticastGroupRequestSchema = Type.Object(
  { PayloadData: PayloadDataSchema, WirelessMetadata: MulticastWirelessMetadataSchema },
  { ref: 'SendDataToMulticastGroupRequest' },
)

export type SendDataToMulticastGroupRequest = Static<typeof SendDataToMulticastGroupRequestSchema>

export const WirelessMetadataSchema = Type.Object(
  {
    LoRaWAN: Type.Optional(
      Type.Intersect([
        LoRaWANSendDataToDeviceSchema,
        Type.Any({ description: 'LoRaWAN device info.' }),
      ]),
    ),
    Sidewalk: Type.Optional(
      Type.Intersect([
        SidewalkSendDataToDeviceSchema,
        Type.Any({ description: 'The Sidewalk account credentials.' }),
      ]),
    ),
  },
  { ref: 'WirelessMetadata', description: 'WirelessMetadata object.' },
)

export type WirelessMetadata = Static<typeof WirelessMetadataSchema>

export const SendDataToWirelessDeviceRequestSchema = Type.Object(
  {
    TransmitMode: Type.Intersect([
      TransmitModeSchema,
      Type.Any({
        description:
          'The transmit mode to use to send data to the wireless device. Can be: <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
      }),
    ]),
    PayloadData: PayloadDataSchema,
    WirelessMetadata: Type.Optional(
      Type.Intersect([
        WirelessMetadataSchema,
        Type.Any({ description: 'Metadata about the message request.' }),
      ]),
    ),
  },
  { ref: 'SendDataToWirelessDeviceRequest' },
)

export type SendDataToWirelessDeviceRequest = Static<typeof SendDataToWirelessDeviceRequestSchema>

export const SidewalkSingleStartImportInfoSchema = Type.Object(
  {
    SidewalkManufacturingSn: Type.Optional(
      Type.Intersect([
        SidewalkManufacturingSnSchema,
        Type.Any({
          description:
            'The Sidewalk manufacturing serial number (SMSN) of the device added to the import task.',
        }),
      ]),
    ),
  },
  {
    ref: 'SidewalkSingleStartImportInfo',
    description: 'Information about an import task created for an individual Sidewalk device.',
  },
)

export type SidewalkSingleStartImportInfo = Static<typeof SidewalkSingleStartImportInfoSchema>

export const SidewalkStartImportInfoSchema = Type.Object(
  {
    DeviceCreationFile: Type.Optional(
      Type.Intersect([
        DeviceCreationFileSchema,
        Type.Any({
          description:
            "The CSV file contained in an S3 bucket that's used for adding devices to an import task.",
        }),
      ]),
    ),
    Role: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            'The IAM role that allows AWS IoT Wireless to access the CSV file in the S3 bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'SidewalkStartImportInfo',
    description: 'Information about an import task created for bulk provisioning.',
  },
)

export type SidewalkStartImportInfo = Static<typeof SidewalkStartImportInfoSchema>

export const SidewalkUpdateAccountSchema = Type.Object(
  {
    AppServerPrivateKey: Type.Optional(
      Type.Intersect([
        AppServerPrivateKeySchema,
        Type.Any({ description: 'The new Sidewalk application server private key.' }),
      ]),
    ),
  },
  { ref: 'SidewalkUpdateAccount', description: 'Sidewalk update.' },
)

export type SidewalkUpdateAccount = Static<typeof SidewalkUpdateAccountSchema>

export const SidewalkUpdateImportInfoSchema = Type.Object(
  {
    DeviceCreationFile: Type.Optional(
      Type.Intersect([
        DeviceCreationFileSchema,
        Type.Any({
          description:
            "The CSV file contained in an S3 bucket that's used for appending devices to an existing import task.",
        }),
      ]),
    ),
  },
  {
    ref: 'SidewalkUpdateImportInfo',
    description: 'Sidewalk object information for updating an import task.',
  },
)

export type SidewalkUpdateImportInfo = Static<typeof SidewalkUpdateImportInfoSchema>

export const StartBulkAssociateWirelessDeviceWithMulticastGroupRequestSchema = Type.Object(
  { QueryString: Type.Optional(QueryStringSchema), Tags: Type.Optional(TagListSchema) },
  { ref: 'StartBulkAssociateWirelessDeviceWithMulticastGroupRequest' },
)

export type StartBulkAssociateWirelessDeviceWithMulticastGroupRequest = Static<
  typeof StartBulkAssociateWirelessDeviceWithMulticastGroupRequestSchema
>

export const StartBulkDisassociateWirelessDeviceFromMulticastGroupRequestSchema = Type.Object(
  { QueryString: Type.Optional(QueryStringSchema), Tags: Type.Optional(TagListSchema) },
  { ref: 'StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest' },
)

export type StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest = Static<
  typeof StartBulkDisassociateWirelessDeviceFromMulticastGroupRequestSchema
>

export const StartFuotaTaskRequestSchema = Type.Object(
  { LoRaWAN: Type.Optional(LoRaWANStartFuotaTaskSchema) },
  { ref: 'StartFuotaTaskRequest' },
)

export type StartFuotaTaskRequest = Static<typeof StartFuotaTaskRequestSchema>

export const StartMulticastGroupSessionRequestSchema = Type.Object(
  { LoRaWAN: LoRaWANMulticastSessionSchema },
  { ref: 'StartMulticastGroupSessionRequest' },
)

export type StartMulticastGroupSessionRequest = Static<
  typeof StartMulticastGroupSessionRequestSchema
>

export const StartSingleWirelessDeviceImportTaskRequestSchema = Type.Object(
  {
    DestinationName: Type.Intersect([
      DestinationNameSchema,
      Type.Any({
        description:
          'The name of the Sidewalk destination that describes the IoT rule to route messages from the device in the import task that will be onboarded to AWS IoT Wireless.',
      }),
    ]),
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
    DeviceName: Type.Optional(
      Type.Intersect([
        DeviceNameSchema,
        Type.Any({
          description: 'The name of the wireless device for which an import task is being started.',
        }),
      ]),
    ),
    Tags: Type.Optional(TagListSchema),
    Sidewalk: Type.Intersect([
      SidewalkSingleStartImportInfoSchema,
      Type.Any({
        description: 'The Sidewalk-related parameters for importing a single wireless device.',
      }),
    ]),
  },
  { ref: 'StartSingleWirelessDeviceImportTaskRequest' },
)

export type StartSingleWirelessDeviceImportTaskRequest = Static<
  typeof StartSingleWirelessDeviceImportTaskRequestSchema
>

export const StartWirelessDeviceImportTaskRequestSchema = Type.Object(
  {
    DestinationName: Type.Intersect([
      DestinationNameSchema,
      Type.Any({
        description:
          'The name of the Sidewalk destination that describes the IoT rule to route messages from the devices in the import task that are onboarded to AWS IoT Wireless.',
      }),
    ]),
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
    Tags: Type.Optional(TagListSchema),
    Sidewalk: Type.Intersect([
      SidewalkStartImportInfoSchema,
      Type.Any({
        description:
          'The Sidewalk-related parameters for importing wireless devices that need to be provisioned in bulk.',
      }),
    ]),
  },
  { ref: 'StartWirelessDeviceImportTaskRequest' },
)

export type StartWirelessDeviceImportTaskRequest = Static<
  typeof StartWirelessDeviceImportTaskRequestSchema
>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'Adds to or modifies the tags of the given resource. Tags are metadata that you can use to manage a resource.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TestWirelessDeviceRequestSchema = Type.Object({}, { ref: 'TestWirelessDeviceRequest' })

export type TestWirelessDeviceRequest = Static<typeof TestWirelessDeviceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateDestinationRequestSchema = Type.Object(
  {
    ExpressionType: Type.Optional(
      Type.Intersect([
        ExpressionTypeSchema,
        Type.Any({ description: 'The type of value in <code>Expression</code>.' }),
      ]),
    ),
    Expression: Type.Optional(
      Type.Intersect([
        ExpressionSchema,
        Type.Any({ description: 'The new rule name or topic rule to send messages to.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A new description of the resource.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({ description: 'The ARN of the IAM Role that authorizes the destination.' }),
      ]),
    ),
  },
  { ref: 'UpdateDestinationRequest' },
)

export type UpdateDestinationRequest = Static<typeof UpdateDestinationRequestSchema>

export const UpdateEventConfigurationByResourceTypesRequestSchema = Type.Object(
  {
    DeviceRegistrationState: Type.Optional(
      Type.Intersect([
        DeviceRegistrationStateResourceTypeEventConfigurationSchema,
        Type.Any({
          description:
            'Device registration state resource type event configuration object for enabling and disabling wireless gateway topic.',
        }),
      ]),
    ),
    Proximity: Type.Optional(
      Type.Intersect([
        ProximityResourceTypeEventConfigurationSchema,
        Type.Any({
          description:
            'Proximity resource type event configuration object for enabling and disabling wireless gateway topic.',
        }),
      ]),
    ),
    Join: Type.Optional(
      Type.Intersect([
        JoinResourceTypeEventConfigurationSchema,
        Type.Any({
          description:
            'Join resource type event configuration object for enabling and disabling wireless device topic.',
        }),
      ]),
    ),
    ConnectionStatus: Type.Optional(
      Type.Intersect([
        ConnectionStatusResourceTypeEventConfigurationSchema,
        Type.Any({
          description:
            'Connection status resource type event configuration object for enabling and disabling wireless gateway topic.',
        }),
      ]),
    ),
    MessageDeliveryStatus: Type.Optional(
      Type.Intersect([
        MessageDeliveryStatusResourceTypeEventConfigurationSchema,
        Type.Any({
          description:
            'Message delivery status resource type event configuration object for enabling and disabling wireless device topic.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateEventConfigurationByResourceTypesRequest' },
)

export type UpdateEventConfigurationByResourceTypesRequest = Static<
  typeof UpdateEventConfigurationByResourceTypesRequestSchema
>

export const UpdateFuotaTaskRequestSchema = Type.Object(
  {
    Name: Type.Optional(FuotaTaskNameSchema),
    Description: Type.Optional(DescriptionSchema),
    LoRaWAN: Type.Optional(LoRaWANFuotaTaskSchema),
    FirmwareUpdateImage: Type.Optional(FirmwareUpdateImageSchema),
    FirmwareUpdateRole: Type.Optional(FirmwareUpdateRoleSchema),
    RedundancyPercent: Type.Optional(RedundancyPercentSchema),
    FragmentSizeBytes: Type.Optional(FragmentSizeBytesSchema),
    FragmentIntervalMS: Type.Optional(FragmentIntervalMSSchema),
  },
  { ref: 'UpdateFuotaTaskRequest' },
)

export type UpdateFuotaTaskRequest = Static<typeof UpdateFuotaTaskRequestSchema>

export const UpdateLogLevelsByResourceTypesRequestSchema = Type.Object(
  {
    DefaultLogLevel: Type.Optional(LogLevelSchema),
    WirelessDeviceLogOptions: Type.Optional(WirelessDeviceLogOptionListSchema),
    WirelessGatewayLogOptions: Type.Optional(WirelessGatewayLogOptionListSchema),
  },
  { ref: 'UpdateLogLevelsByResourceTypesRequest' },
)

export type UpdateLogLevelsByResourceTypesRequest = Static<
  typeof UpdateLogLevelsByResourceTypesRequestSchema
>

export const UpdateMulticastGroupRequestSchema = Type.Object(
  {
    Name: Type.Optional(MulticastGroupNameSchema),
    Description: Type.Optional(DescriptionSchema),
    LoRaWAN: Type.Optional(LoRaWANMulticastSchema),
  },
  { ref: 'UpdateMulticastGroupRequest' },
)

export type UpdateMulticastGroupRequest = Static<typeof UpdateMulticastGroupRequestSchema>

export const UpdateNetworkAnalyzerConfigurationRequestSchema = Type.Object(
  {
    TraceContent: Type.Optional(TraceContentSchema),
    WirelessDevicesToAdd: Type.Optional(
      Type.Intersect([
        WirelessDeviceListSchema,
        Type.Any({
          description:
            'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
        }),
      ]),
    ),
    WirelessDevicesToRemove: Type.Optional(
      Type.Intersect([
        WirelessDeviceListSchema,
        Type.Any({
          description:
            'Wireless device resources to remove from the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resources to remove in the input array.',
        }),
      ]),
    ),
    WirelessGatewaysToAdd: Type.Optional(
      Type.Intersect([
        WirelessGatewayListSchema,
        Type.Any({
          description:
            'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
        }),
      ]),
    ),
    WirelessGatewaysToRemove: Type.Optional(
      Type.Intersect([
        WirelessGatewayListSchema,
        Type.Any({
          description:
            'Wireless gateway resources to remove from the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resources to remove in the input array.',
        }),
      ]),
    ),
    Description: Type.Optional(DescriptionSchema),
  },
  { ref: 'UpdateNetworkAnalyzerConfigurationRequest' },
)

export type UpdateNetworkAnalyzerConfigurationRequest = Static<
  typeof UpdateNetworkAnalyzerConfigurationRequestSchema
>

export const UpdatePartnerAccountRequestSchema = Type.Object(
  {
    Sidewalk: Type.Intersect([
      SidewalkUpdateAccountSchema,
      Type.Any({ description: 'The Sidewalk account credentials.' }),
    ]),
  },
  { ref: 'UpdatePartnerAccountRequest' },
)

export type UpdatePartnerAccountRequest = Static<typeof UpdatePartnerAccountRequestSchema>

export const UpdatePositionRequestSchema = Type.Object(
  {
    Position: Type.Intersect([
      PositionCoordinateSchema,
      Type.Any({ description: 'The position information of the resource.' }),
    ]),
  },
  {
    ref: 'UpdatePositionRequest',
    description: 'This operation is no longer supported.',
    deprecated: true,
  },
)

export type UpdatePositionRequest = Static<typeof UpdatePositionRequestSchema>

export const UpdateResourceEventConfigurationRequestSchema = Type.Object(
  {
    DeviceRegistrationState: Type.Optional(
      Type.Intersect([
        DeviceRegistrationStateEventConfigurationSchema,
        Type.Any({ description: 'Event configuration for the device registration state event.' }),
      ]),
    ),
    Proximity: Type.Optional(
      Type.Intersect([
        ProximityEventConfigurationSchema,
        Type.Any({ description: 'Event configuration for the proximity event.' }),
      ]),
    ),
    Join: Type.Optional(
      Type.Intersect([
        JoinEventConfigurationSchema,
        Type.Any({ description: 'Event configuration for the join event.' }),
      ]),
    ),
    ConnectionStatus: Type.Optional(
      Type.Intersect([
        ConnectionStatusEventConfigurationSchema,
        Type.Any({ description: 'Event configuration for the connection status event.' }),
      ]),
    ),
    MessageDeliveryStatus: Type.Optional(
      Type.Intersect([
        MessageDeliveryStatusEventConfigurationSchema,
        Type.Any({ description: 'Event configuration for the message delivery status event.' }),
      ]),
    ),
  },
  { ref: 'UpdateResourceEventConfigurationRequest' },
)

export type UpdateResourceEventConfigurationRequest = Static<
  typeof UpdateResourceEventConfigurationRequestSchema
>

export const UpdateResourcePositionRequestSchema = Type.Object(
  {
    GeoJsonPayload: Type.Optional(
      Type.Intersect([
        GeoJsonPayloadSchema,
        Type.Any({
          description:
            'The position information of the resource, displayed as a JSON payload. The payload uses the GeoJSON format, which a format that\'s used to encode geographic data structures. For more information, see <a href="https://geojson.org/">GeoJSON</a>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateResourcePositionRequest' },
)

export type UpdateResourcePositionRequest = Static<typeof UpdateResourcePositionRequestSchema>

export const UpdateWirelessDeviceImportTaskRequestSchema = Type.Object(
  {
    Sidewalk: Type.Intersect([
      SidewalkUpdateImportInfoSchema,
      Type.Any({
        description: 'The Sidewalk-related parameters of the import task to be updated.',
      }),
    ]),
  },
  { ref: 'UpdateWirelessDeviceImportTaskRequest' },
)

export type UpdateWirelessDeviceImportTaskRequest = Static<
  typeof UpdateWirelessDeviceImportTaskRequestSchema
>

export const UpdateWirelessDeviceRequestSchema = Type.Object(
  {
    DestinationName: Type.Optional(
      Type.Intersect([
        DestinationNameSchema,
        Type.Any({ description: 'The name of the new destination for the device.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        WirelessDeviceNameSchema,
        Type.Any({ description: 'The new name of the resource.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A new description of the resource.' }),
      ]),
    ),
    LoRaWAN: Type.Optional(
      Type.Intersect([
        LoRaWANUpdateDeviceSchema,
        Type.Any({ description: "The updated wireless device's configuration." }),
      ]),
    ),
    Positioning: Type.Optional(
      Type.Intersect([
        PositioningConfigStatusSchema,
        Type.Any({
          description:
            'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateWirelessDeviceRequest' },
)

export type UpdateWirelessDeviceRequest = Static<typeof UpdateWirelessDeviceRequestSchema>

export const UpdateWirelessGatewayRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        WirelessGatewayNameSchema,
        Type.Any({ description: 'The new name of the resource.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A new description of the resource.' }),
      ]),
    ),
    JoinEuiFilters: Type.Optional(JoinEuiFiltersSchema),
    NetIdFilters: Type.Optional(NetIdFiltersSchema),
    MaxEirp: Type.Optional(
      Type.Intersect([GatewayMaxEirpSchema, Type.Any({ description: 'The MaxEIRP value.' })]),
    ),
  },
  { ref: 'UpdateWirelessGatewayRequest' },
)

export type UpdateWirelessGatewayRequest = Static<typeof UpdateWirelessGatewayRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
