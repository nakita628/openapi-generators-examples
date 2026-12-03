import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AmazonIdSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(2048)), v.description('The Sidewalk Amazon ID.')),
  v.metadata({ ref: 'AmazonId' }),
)

export type AmazonId = v.InferOutput<typeof AmazonIdSchema>

export const AppServerPrivateKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-fA-F0-9]{64}/), v.minCodePoints(1), v.maxCodePoints(4096)),
  v.metadata({ ref: 'AppServerPrivateKey' }),
)

export type AppServerPrivateKey = v.InferOutput<typeof AppServerPrivateKeySchema>

export const SidewalkAccountInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AmazonId: v.intersect([
          AmazonIdSchema,
          v.pipe(v.any(), v.description('The Sidewalk Amazon ID.')),
        ]),
        AppServerPrivateKey: v.intersect([
          AppServerPrivateKeySchema,
          v.pipe(v.any(), v.description('The Sidewalk application server private key.')),
        ]),
      }),
    ),
    v.description('Information about a Sidewalk account.'),
  ),
  v.metadata({ ref: 'SidewalkAccountInfo' }),
)

export type SidewalkAccountInfo = v.InferOutput<typeof SidewalkAccountInfoSchema>

export const PartnerAccountArnSchema = v.pipe(v.string(), v.metadata({ ref: 'PartnerAccountArn' }))

export type PartnerAccountArn = v.InferOutput<typeof PartnerAccountArnSchema>

export const AssociateAwsAccountWithPartnerAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      Sidewalk: v.intersect([
        SidewalkAccountInfoSchema,
        v.pipe(v.any(), v.description('The Sidewalk account credentials.')),
      ]),
      Arn: v.intersect([
        PartnerAccountArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name of the resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateAwsAccountWithPartnerAccountResponse' }),
)

export type AssociateAwsAccountWithPartnerAccountResponse = v.InferOutput<
  typeof AssociateAwsAccountWithPartnerAccountResponseSchema
>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description("The tag's key value."))]),
      Value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description("The tag's value."))]),
    }),
    v.description('A simple label consisting of a customer-defined key-value pair'),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const AssociateMulticastGroupWithFuotaTaskResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateMulticastGroupWithFuotaTaskResponse' }),
)

export type AssociateMulticastGroupWithFuotaTaskResponse = v.InferOutput<
  typeof AssociateMulticastGroupWithFuotaTaskResponseSchema
>

export const AssociateWirelessDeviceWithFuotaTaskResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateWirelessDeviceWithFuotaTaskResponse' }),
)

export type AssociateWirelessDeviceWithFuotaTaskResponse = v.InferOutput<
  typeof AssociateWirelessDeviceWithFuotaTaskResponseSchema
>

export const AssociateWirelessDeviceWithMulticastGroupResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateWirelessDeviceWithMulticastGroupResponse' }),
)

export type AssociateWirelessDeviceWithMulticastGroupResponse = v.InferOutput<
  typeof AssociateWirelessDeviceWithMulticastGroupResponseSchema
>

export const AssociateWirelessDeviceWithThingResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateWirelessDeviceWithThingResponse' }),
)

export type AssociateWirelessDeviceWithThingResponse = v.InferOutput<
  typeof AssociateWirelessDeviceWithThingResponseSchema
>

export const IotCertificateIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
  v.metadata({ ref: 'IotCertificateId' }),
)

export type IotCertificateId = v.InferOutput<typeof IotCertificateIdSchema>

export const AssociateWirelessGatewayWithCertificateResponseSchema = v.pipe(
  v.partial(
    v.object({
      IotCertificateId: v.intersect([
        IotCertificateIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the certificate associated with the wireless gateway.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateWirelessGatewayWithCertificateResponse' }),
)

export type AssociateWirelessGatewayWithCertificateResponse = v.InferOutput<
  typeof AssociateWirelessGatewayWithCertificateResponseSchema
>

export const AssociateWirelessGatewayWithThingResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateWirelessGatewayWithThingResponse' }),
)

export type AssociateWirelessGatewayWithThingResponse = v.InferOutput<
  typeof AssociateWirelessGatewayWithThingResponseSchema
>

export const CancelMulticastGroupSessionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CancelMulticastGroupSessionResponse' }),
)

export type CancelMulticastGroupSessionResponse = v.InferOutput<
  typeof CancelMulticastGroupSessionResponseSchema
>

export const DestinationArnSchema = v.pipe(v.string(), v.metadata({ ref: 'DestinationArn' }))

export type DestinationArn = v.InferOutput<typeof DestinationArnSchema>

export const DestinationNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
  v.metadata({ ref: 'DestinationName' }),
)

export type DestinationName = v.InferOutput<typeof DestinationNameSchema>

export const CreateDestinationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        DestinationArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name of the new resource.')),
      ]),
      Name: v.intersect([
        DestinationNameSchema,
        v.pipe(v.any(), v.description('The name of the new resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDestinationResponse' }),
)

export type CreateDestinationResponse = v.InferOutput<typeof CreateDestinationResponseSchema>

export const DeviceProfileArnSchema = v.pipe(v.string(), v.metadata({ ref: 'DeviceProfileArn' }))

export type DeviceProfileArn = v.InferOutput<typeof DeviceProfileArnSchema>

export const DeviceProfileIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'DeviceProfileId' }),
)

export type DeviceProfileId = v.InferOutput<typeof DeviceProfileIdSchema>

export const CreateDeviceProfileResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        DeviceProfileArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name of the new resource.')),
      ]),
      Id: v.intersect([
        DeviceProfileIdSchema,
        v.pipe(v.any(), v.description('The ID of the new device profile.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDeviceProfileResponse' }),
)

export type CreateDeviceProfileResponse = v.InferOutput<typeof CreateDeviceProfileResponseSchema>

export const SupportsClassBSchema = v.pipe(v.boolean(), v.metadata({ ref: 'SupportsClassB' }))

export type SupportsClassB = v.InferOutput<typeof SupportsClassBSchema>

export const ClassBTimeoutSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
  v.metadata({ ref: 'ClassBTimeout' }),
)

export type ClassBTimeout = v.InferOutput<typeof ClassBTimeoutSchema>

export const PingSlotPeriodSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(32), v.maxValue(4096)),
  v.metadata({ ref: 'PingSlotPeriod' }),
)

export type PingSlotPeriod = v.InferOutput<typeof PingSlotPeriodSchema>

export const PingSlotDrSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(15)),
  v.metadata({ ref: 'PingSlotDr' }),
)

export type PingSlotDr = v.InferOutput<typeof PingSlotDrSchema>

export const PingSlotFreqSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1000000), v.maxValue(16700000)),
  v.metadata({ ref: 'PingSlotFreq' }),
)

export type PingSlotFreq = v.InferOutput<typeof PingSlotFreqSchema>

export const SupportsClassCSchema = v.pipe(v.boolean(), v.metadata({ ref: 'SupportsClassC' }))

export type SupportsClassC = v.InferOutput<typeof SupportsClassCSchema>

export const ClassCTimeoutSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
  v.metadata({ ref: 'ClassCTimeout' }),
)

export type ClassCTimeout = v.InferOutput<typeof ClassCTimeoutSchema>

export const MacVersionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(64)),
  v.metadata({ ref: 'MacVersion' }),
)

export type MacVersion = v.InferOutput<typeof MacVersionSchema>

export const RegParamsRevisionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(64)),
  v.metadata({ ref: 'RegParamsRevision' }),
)

export type RegParamsRevision = v.InferOutput<typeof RegParamsRevisionSchema>

export const RxDelay1Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(15)),
  v.metadata({ ref: 'RxDelay1' }),
)

export type RxDelay1 = v.InferOutput<typeof RxDelay1Schema>

export const RxDrOffset1Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(7)),
  v.metadata({ ref: 'RxDrOffset1' }),
)

export type RxDrOffset1 = v.InferOutput<typeof RxDrOffset1Schema>

export const RxDataRate2Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(15)),
  v.metadata({ ref: 'RxDataRate2' }),
)

export type RxDataRate2 = v.InferOutput<typeof RxDataRate2Schema>

export const RxFreq2Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1000000), v.maxValue(16700000)),
  v.metadata({ ref: 'RxFreq2' }),
)

export type RxFreq2 = v.InferOutput<typeof RxFreq2Schema>

export const PresetFreqSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1000000), v.maxValue(16700000)),
  v.metadata({ ref: 'PresetFreq' }),
)

export type PresetFreq = v.InferOutput<typeof PresetFreqSchema>

export const FactoryPresetFreqsListSchema = v.pipe(
  v.pipe(v.array(PresetFreqSchema), v.minLength(0), v.maxLength(20)),
  v.metadata({ ref: 'FactoryPresetFreqsList' }),
)

export type FactoryPresetFreqsList = v.InferOutput<typeof FactoryPresetFreqsListSchema>

export const MaxEirpSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(15)),
  v.metadata({ ref: 'MaxEirp' }),
)

export type MaxEirp = v.InferOutput<typeof MaxEirpSchema>

export const MaxDutyCycleSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
  v.metadata({ ref: 'MaxDutyCycle' }),
)

export type MaxDutyCycle = v.InferOutput<typeof MaxDutyCycleSchema>

export const RfRegionSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(64)),
    v.description('The frequency band (RFRegion) value.'),
  ),
  v.metadata({ ref: 'RfRegion' }),
)

export type RfRegion = v.InferOutput<typeof RfRegionSchema>

export const SupportsJoinSchema = v.pipe(v.boolean(), v.metadata({ ref: 'SupportsJoin' }))

export type SupportsJoin = v.InferOutput<typeof SupportsJoinSchema>

export const Supports32BitFCntSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Supports32BitFCnt' }))

export type Supports32BitFCnt = v.InferOutput<typeof Supports32BitFCntSchema>

export const FuotaTaskArnSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description('The arn of a FUOTA task.')),
  v.metadata({ ref: 'FuotaTaskArn' }),
)

export type FuotaTaskArn = v.InferOutput<typeof FuotaTaskArnSchema>

export const FuotaTaskIdSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('The ID of a FUOTA task.')),
  v.metadata({ ref: 'FuotaTaskId' }),
)

export type FuotaTaskId = v.InferOutput<typeof FuotaTaskIdSchema>

export const CreateFuotaTaskResponseSchema = v.pipe(
  v.partial(v.object({ Arn: FuotaTaskArnSchema, Id: FuotaTaskIdSchema })),
  v.metadata({ ref: 'CreateFuotaTaskResponse' }),
)

export type CreateFuotaTaskResponse = v.InferOutput<typeof CreateFuotaTaskResponseSchema>

export const SupportedRfRegionSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Supported RfRegions'),
  ),
  v.metadata({ ref: 'SupportedRfRegion' }),
)

export type SupportedRfRegion = v.InferOutput<typeof SupportedRfRegionSchema>

export const MulticastGroupArnSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(128)),
    v.description('The arn of the multicast group.'),
  ),
  v.metadata({ ref: 'MulticastGroupArn' }),
)

export type MulticastGroupArn = v.InferOutput<typeof MulticastGroupArnSchema>

export const MulticastGroupIdSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('The ID of the multicast group.')),
  v.metadata({ ref: 'MulticastGroupId' }),
)

export type MulticastGroupId = v.InferOutput<typeof MulticastGroupIdSchema>

export const CreateMulticastGroupResponseSchema = v.pipe(
  v.partial(v.object({ Arn: MulticastGroupArnSchema, Id: MulticastGroupIdSchema })),
  v.metadata({ ref: 'CreateMulticastGroupResponse' }),
)

export type CreateMulticastGroupResponse = v.InferOutput<typeof CreateMulticastGroupResponseSchema>

export const DlClassSchema = v.pipe(
  v.pipe(
    v.picklist(['ClassB', 'ClassC']),
    v.description('DlClass for LoRaWAM, valid values are ClassB and ClassC.'),
  ),
  v.metadata({ ref: 'DlClass' }),
)

export type DlClass = v.InferOutput<typeof DlClassSchema>

export const NetworkAnalyzerConfigurationArnSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1124)),
  v.metadata({ ref: 'NetworkAnalyzerConfigurationArn' }),
)

export type NetworkAnalyzerConfigurationArn = v.InferOutput<
  typeof NetworkAnalyzerConfigurationArnSchema
>

export const NetworkAnalyzerConfigurationNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
    v.description('Name of the network analyzer configuration.'),
  ),
  v.metadata({ ref: 'NetworkAnalyzerConfigurationName' }),
)

export type NetworkAnalyzerConfigurationName = v.InferOutput<
  typeof NetworkAnalyzerConfigurationNameSchema
>

export const CreateNetworkAnalyzerConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        NetworkAnalyzerConfigurationArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name of the new resource.')),
      ]),
      Name: NetworkAnalyzerConfigurationNameSchema,
    }),
  ),
  v.metadata({ ref: 'CreateNetworkAnalyzerConfigurationResponse' }),
)

export type CreateNetworkAnalyzerConfigurationResponse = v.InferOutput<
  typeof CreateNetworkAnalyzerConfigurationResponseSchema
>

export const WirelessDeviceFrameInfoSchema = v.pipe(
  v.pipe(
    v.picklist(['ENABLED', 'DISABLED']),
    v.description(
      ' <code>FrameInfo</code> of your wireless device resources for the trace content. Use FrameInfo to debug the communication between your LoRaWAN end devices and the network server.',
    ),
  ),
  v.metadata({ ref: 'WirelessDeviceFrameInfo' }),
)

export type WirelessDeviceFrameInfo = v.InferOutput<typeof WirelessDeviceFrameInfoSchema>

export const LogLevelSchema = v.pipe(
  v.pipe(
    v.picklist(['INFO', 'ERROR', 'DISABLED']),
    v.description(
      'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
    ),
  ),
  v.metadata({ ref: 'LogLevel' }),
)

export type LogLevel = v.InferOutput<typeof LogLevelSchema>

export const WirelessDeviceIdSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('The ID of the wireless device.')),
  v.metadata({ ref: 'WirelessDeviceId' }),
)

export type WirelessDeviceId = v.InferOutput<typeof WirelessDeviceIdSchema>

export const WirelessGatewayIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'WirelessGatewayId' }),
)

export type WirelessGatewayId = v.InferOutput<typeof WirelessGatewayIdSchema>

export const ServiceProfileArnSchema = v.pipe(v.string(), v.metadata({ ref: 'ServiceProfileArn' }))

export type ServiceProfileArn = v.InferOutput<typeof ServiceProfileArnSchema>

export const ServiceProfileIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'ServiceProfileId' }),
)

export type ServiceProfileId = v.InferOutput<typeof ServiceProfileIdSchema>

export const CreateServiceProfileResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ServiceProfileArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name of the new resource.')),
      ]),
      Id: v.intersect([
        ServiceProfileIdSchema,
        v.pipe(v.any(), v.description('The ID of the new service profile.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateServiceProfileResponse' }),
)

export type CreateServiceProfileResponse = v.InferOutput<typeof CreateServiceProfileResponseSchema>

export const AddGwMetadataSchema = v.pipe(v.boolean(), v.metadata({ ref: 'AddGwMetadata' }))

export type AddGwMetadata = v.InferOutput<typeof AddGwMetadataSchema>

export const DrMinBoxSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(15)),
  v.metadata({ ref: 'DrMinBox' }),
)

export type DrMinBox = v.InferOutput<typeof DrMinBoxSchema>

export const DrMaxBoxSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(15)),
  v.metadata({ ref: 'DrMaxBox' }),
)

export type DrMaxBox = v.InferOutput<typeof DrMaxBoxSchema>

export const PrAllowedSchema = v.pipe(v.boolean(), v.metadata({ ref: 'PrAllowed' }))

export type PrAllowed = v.InferOutput<typeof PrAllowedSchema>

export const RaAllowedSchema = v.pipe(v.boolean(), v.metadata({ ref: 'RaAllowed' }))

export type RaAllowed = v.InferOutput<typeof RaAllowedSchema>

export const WirelessDeviceArnSchema = v.pipe(v.string(), v.metadata({ ref: 'WirelessDeviceArn' }))

export type WirelessDeviceArn = v.InferOutput<typeof WirelessDeviceArnSchema>

export const CreateWirelessDeviceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        WirelessDeviceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name of the new resource.')),
      ]),
      Id: v.intersect([
        WirelessDeviceIdSchema,
        v.pipe(v.any(), v.description('The ID of the new wireless device.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateWirelessDeviceResponse' }),
)

export type CreateWirelessDeviceResponse = v.InferOutput<typeof CreateWirelessDeviceResponseSchema>

export const DevEuiSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-fA-F0-9]{16}/)),
  v.metadata({ ref: 'DevEui' }),
)

export type DevEui = v.InferOutput<typeof DevEuiSchema>

export const AppKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-fA-F0-9]{32}/)),
  v.metadata({ ref: 'AppKey' }),
)

export type AppKey = v.InferOutput<typeof AppKeySchema>

export const NwkKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-fA-F0-9]{32}/)),
  v.metadata({ ref: 'NwkKey' }),
)

export type NwkKey = v.InferOutput<typeof NwkKeySchema>

export const JoinEuiSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-fA-F0-9]{16}/)),
  v.metadata({ ref: 'JoinEui' }),
)

export type JoinEui = v.InferOutput<typeof JoinEuiSchema>

export const OtaaV11Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AppKey: v.intersect([AppKeySchema, v.pipe(v.any(), v.description('The AppKey value.'))]),
        NwkKey: v.intersect([NwkKeySchema, v.pipe(v.any(), v.description('The NwkKey value.'))]),
        JoinEui: v.intersect([JoinEuiSchema, v.pipe(v.any(), v.description('The JoinEUI value.'))]),
      }),
    ),
    v.description('OTAA device object for v1.1'),
  ),
  v.metadata({ ref: 'OtaaV1_1' }),
)

export type OtaaV11 = v.InferOutput<typeof OtaaV11Schema>

export const AppEuiSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-fA-F0-9]{16}/)),
  v.metadata({ ref: 'AppEui' }),
)

export type AppEui = v.InferOutput<typeof AppEuiSchema>

export const GenAppKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-fA-F0-9]{32}/)),
  v.metadata({ ref: 'GenAppKey' }),
)

export type GenAppKey = v.InferOutput<typeof GenAppKeySchema>

export const OtaaV10XSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AppKey: v.intersect([AppKeySchema, v.pipe(v.any(), v.description('The AppKey value.'))]),
        AppEui: v.intersect([AppEuiSchema, v.pipe(v.any(), v.description('The AppEUI value.'))]),
        GenAppKey: v.intersect([
          GenAppKeySchema,
          v.pipe(v.any(), v.description('The GenAppKey value.')),
        ]),
      }),
    ),
    v.description('OTAA device object for v1.0.x'),
  ),
  v.metadata({ ref: 'OtaaV1_0_x' }),
)

export type OtaaV10X = v.InferOutput<typeof OtaaV10XSchema>

export const DevAddrSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-fA-F0-9]{8}/)),
  v.metadata({ ref: 'DevAddr' }),
)

export type DevAddr = v.InferOutput<typeof DevAddrSchema>

export const FNwkSIntKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-fA-F0-9]{32}/)),
  v.metadata({ ref: 'FNwkSIntKey' }),
)

export type FNwkSIntKey = v.InferOutput<typeof FNwkSIntKeySchema>

export const SNwkSIntKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-fA-F0-9]{32}/)),
  v.metadata({ ref: 'SNwkSIntKey' }),
)

export type SNwkSIntKey = v.InferOutput<typeof SNwkSIntKeySchema>

export const NwkSEncKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-fA-F0-9]{32}/)),
  v.metadata({ ref: 'NwkSEncKey' }),
)

export type NwkSEncKey = v.InferOutput<typeof NwkSEncKeySchema>

export const AppSKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-fA-F0-9]{32}/)),
  v.metadata({ ref: 'AppSKey' }),
)

export type AppSKey = v.InferOutput<typeof AppSKeySchema>

export const SessionKeysAbpV11Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FNwkSIntKey: v.intersect([
          FNwkSIntKeySchema,
          v.pipe(v.any(), v.description('The FNwkSIntKey value.')),
        ]),
        SNwkSIntKey: v.intersect([
          SNwkSIntKeySchema,
          v.pipe(v.any(), v.description('The SNwkSIntKey value.')),
        ]),
        NwkSEncKey: v.intersect([
          NwkSEncKeySchema,
          v.pipe(v.any(), v.description('The NwkSEncKey value.')),
        ]),
        AppSKey: v.intersect([AppSKeySchema, v.pipe(v.any(), v.description('The AppSKey value.'))]),
      }),
    ),
    v.description('Session keys for ABP v1.1'),
  ),
  v.metadata({ ref: 'SessionKeysAbpV1_1' }),
)

export type SessionKeysAbpV11 = v.InferOutput<typeof SessionKeysAbpV11Schema>

export const FCntStartSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
    v.description('The FCnt init value.'),
  ),
  v.metadata({ ref: 'FCntStart' }),
)

export type FCntStart = v.InferOutput<typeof FCntStartSchema>

export const AbpV11Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DevAddr: v.intersect([DevAddrSchema, v.pipe(v.any(), v.description('The DevAddr value.'))]),
        SessionKeys: v.intersect([
          SessionKeysAbpV11Schema,
          v.pipe(v.any(), v.description('Session keys for ABP v1.1')),
        ]),
        FCntStart: v.intersect([
          FCntStartSchema,
          v.pipe(v.any(), v.description('The FCnt init value.')),
        ]),
      }),
    ),
    v.description('ABP device object for LoRaWAN specification v1.1'),
  ),
  v.metadata({ ref: 'AbpV1_1' }),
)

export type AbpV11 = v.InferOutput<typeof AbpV11Schema>

export const NwkSKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-fA-F0-9]{32}/)),
  v.metadata({ ref: 'NwkSKey' }),
)

export type NwkSKey = v.InferOutput<typeof NwkSKeySchema>

export const SessionKeysAbpV10XSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        NwkSKey: v.intersect([NwkSKeySchema, v.pipe(v.any(), v.description('The NwkSKey value.'))]),
        AppSKey: v.intersect([AppSKeySchema, v.pipe(v.any(), v.description('The AppSKey value.'))]),
      }),
    ),
    v.description('Session keys for ABP v1.1'),
  ),
  v.metadata({ ref: 'SessionKeysAbpV1_0_x' }),
)

export type SessionKeysAbpV10X = v.InferOutput<typeof SessionKeysAbpV10XSchema>

export const AbpV10XSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DevAddr: v.intersect([DevAddrSchema, v.pipe(v.any(), v.description('The DevAddr value.'))]),
        SessionKeys: v.intersect([
          SessionKeysAbpV10XSchema,
          v.pipe(v.any(), v.description('Session keys for ABP v1.0.x')),
        ]),
        FCntStart: v.intersect([
          FCntStartSchema,
          v.pipe(v.any(), v.description('The FCnt init value.')),
        ]),
      }),
    ),
    v.description('ABP device object for LoRaWAN specification v1.0.x'),
  ),
  v.metadata({ ref: 'AbpV1_0_x' }),
)

export type AbpV10X = v.InferOutput<typeof AbpV10XSchema>

export const FPortSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(223)),
    v.description('The Fport value.'),
  ),
  v.metadata({ ref: 'FPort' }),
)

export type FPort = v.InferOutput<typeof FPortSchema>

export const PositioningSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ ClockSync: FPortSchema, Stream: FPortSchema, Gnss: FPortSchema })),
    v.description('The FPorts for the position information.'),
  ),
  v.metadata({ ref: 'Positioning' }),
)

export type Positioning = v.InferOutput<typeof PositioningSchema>

export const ApplicationConfigTypeSchema = v.pipe(
  v.literal('SemtechGeolocation'),
  v.metadata({ ref: 'ApplicationConfigType' }),
)

export type ApplicationConfigType = v.InferOutput<typeof ApplicationConfigTypeSchema>

export const ApplicationConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FPort: FPortSchema,
        Type: v.intersect([
          ApplicationConfigTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Application type, which can be specified to obtain real-time position information of your LoRaWAN device.',
            ),
          ),
        ]),
        DestinationName: v.intersect([
          DestinationNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "The name of the position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
            ),
          ),
        ]),
      }),
    ),
    v.description('LoRaWAN application configuration, which can be used to perform geolocation.'),
  ),
  v.metadata({ ref: 'ApplicationConfig' }),
)

export type ApplicationConfig = v.InferOutput<typeof ApplicationConfigSchema>

export const ApplicationsSchema = v.pipe(
  v.array(ApplicationConfigSchema),
  v.metadata({ ref: 'Applications' }),
)

export type Applications = v.InferOutput<typeof ApplicationsSchema>

export const FPortsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Fuota: FPortSchema,
        Multicast: FPortSchema,
        ClockSync: FPortSchema,
        Positioning: v.intersect([
          PositioningSchema,
          v.pipe(
            v.any(),
            v.description(
              'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
            ),
          ),
        ]),
        Applications: v.intersect([
          ApplicationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Optional LoRaWAN application information, which can be used for geolocation.',
            ),
          ),
        ]),
      }),
    ),
    v.description('List of FPort assigned for different LoRaWAN application packages to use'),
  ),
  v.metadata({ ref: 'FPorts' }),
)

export type FPorts = v.InferOutput<typeof FPortsSchema>

export const WirelessGatewayArnSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'WirelessGatewayArn' }),
)

export type WirelessGatewayArn = v.InferOutput<typeof WirelessGatewayArnSchema>

export const CreateWirelessGatewayResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        WirelessGatewayArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name of the new resource.')),
      ]),
      Id: v.intersect([
        WirelessDeviceIdSchema,
        v.pipe(v.any(), v.description('The ID of the new wireless gateway.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateWirelessGatewayResponse' }),
)

export type CreateWirelessGatewayResponse = v.InferOutput<
  typeof CreateWirelessGatewayResponseSchema
>

export const GatewayEuiSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(([0-9A-Fa-f]{2}-){7}|([0-9A-Fa-f]{2}:){7}|([0-9A-Fa-f]{2}\s){7}|([0-9A-Fa-f]{2}){7})([0-9A-Fa-f]{2})$/,
    ),
  ),
  v.metadata({ ref: 'GatewayEui' }),
)

export type GatewayEui = v.InferOutput<typeof GatewayEuiSchema>

export const JoinEuiRangeSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(JoinEuiSchema), v.length(2)),
    v.description(
      'A pair of join EUI describing a range [BegEui, EndEui], both ends are inclusive.',
    ),
  ),
  v.metadata({ ref: 'JoinEuiRange' }),
)

export type JoinEuiRange = v.InferOutput<typeof JoinEuiRangeSchema>

export const JoinEuiFiltersSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(JoinEuiRangeSchema), v.minLength(0), v.maxLength(3)),
    v.description('A list of JoinEuiRange used by LoRa gateways to filter LoRa frames.'),
  ),
  v.metadata({ ref: 'JoinEuiFilters' }),
)

export type JoinEuiFilters = v.InferOutput<typeof JoinEuiFiltersSchema>

export const NetIdSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.regex(/[a-fA-F0-9]{6}/)), v.description('LoRaWAN network ID.')),
  v.metadata({ ref: 'NetId' }),
)

export type NetId = v.InferOutput<typeof NetIdSchema>

export const NetIdFiltersSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(NetIdSchema), v.minLength(0), v.maxLength(10)),
    v.description(
      'A list of NetId values that are used by LoRa gateways to filter the uplink frames.',
    ),
  ),
  v.metadata({ ref: 'NetIdFilters' }),
)

export type NetIdFilters = v.InferOutput<typeof NetIdFiltersSchema>

export const SubBandSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(8)),
    v.description('A subset of supported frequency channels in a certain RFRegion.'),
  ),
  v.metadata({ ref: 'SubBand' }),
)

export type SubBand = v.InferOutput<typeof SubBandSchema>

export const SubBandsSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(SubBandSchema), v.minLength(0), v.maxLength(8)),
    v.description('A list of integer indicating which sub bands are supported by LoRa gateway.'),
  ),
  v.metadata({ ref: 'SubBands' }),
)

export type SubBands = v.InferOutput<typeof SubBandsSchema>

export const BeaconingDataRateSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(15)),
  v.metadata({ ref: 'BeaconingDataRate' }),
)

export type BeaconingDataRate = v.InferOutput<typeof BeaconingDataRateSchema>

export const BeaconingFrequencySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(100000000), v.maxValue(1000000000)),
  v.metadata({ ref: 'BeaconingFrequency' }),
)

export type BeaconingFrequency = v.InferOutput<typeof BeaconingFrequencySchema>

export const BeaconingFrequenciesSchema = v.pipe(
  v.pipe(v.array(BeaconingFrequencySchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'BeaconingFrequencies' }),
)

export type BeaconingFrequencies = v.InferOutput<typeof BeaconingFrequenciesSchema>

export const BeaconingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DataRate: v.intersect([
          BeaconingDataRateSchema,
          v.pipe(
            v.any(),
            v.description('The data rate for gateways that are sending the beacons.'),
          ),
        ]),
        Frequencies: v.intersect([
          BeaconingFrequenciesSchema,
          v.pipe(
            v.any(),
            v.description('The frequency list for the gateways to send the beacons.'),
          ),
        ]),
      }),
    ),
    v.description('Beaconing parameters for configuring the wireless gateways.'),
  ),
  v.metadata({ ref: 'Beaconing' }),
)

export type Beaconing = v.InferOutput<typeof BeaconingSchema>

export const GatewayMaxEirpSchema = v.pipe(
  v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
    v.minValue(0),
    v.maxValue(30),
  ),
  v.metadata({ ref: 'GatewayMaxEirp' }),
)

export type GatewayMaxEirp = v.InferOutput<typeof GatewayMaxEirpSchema>

export const WirelessGatewayTaskDefinitionIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
    v.maxCodePoints(36),
  ),
  v.metadata({ ref: 'WirelessGatewayTaskDefinitionId' }),
)

export type WirelessGatewayTaskDefinitionId = v.InferOutput<
  typeof WirelessGatewayTaskDefinitionIdSchema
>

export const WirelessGatewayTaskStatusSchema = v.pipe(
  v.picklist(['PENDING', 'IN_PROGRESS', 'FIRST_RETRY', 'SECOND_RETRY', 'COMPLETED', 'FAILED']),
  v.metadata({ ref: 'WirelessGatewayTaskStatus' }),
)

export type WirelessGatewayTaskStatus = v.InferOutput<typeof WirelessGatewayTaskStatusSchema>

export const CreateWirelessGatewayTaskResponseSchema = v.pipe(
  v.partial(
    v.object({
      WirelessGatewayTaskDefinitionId: v.intersect([
        WirelessGatewayTaskDefinitionIdSchema,
        v.pipe(v.any(), v.description('The ID of the WirelessGatewayTaskDefinition.')),
      ]),
      Status: v.intersect([
        WirelessGatewayTaskStatusSchema,
        v.pipe(v.any(), v.description('The status of the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateWirelessGatewayTaskResponse' }),
)

export type CreateWirelessGatewayTaskResponse = v.InferOutput<
  typeof CreateWirelessGatewayTaskResponseSchema
>

export const WirelessGatewayTaskDefinitionArnSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'WirelessGatewayTaskDefinitionArn' }),
)

export type WirelessGatewayTaskDefinitionArn = v.InferOutput<
  typeof WirelessGatewayTaskDefinitionArnSchema
>

export const CreateWirelessGatewayTaskDefinitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        WirelessGatewayTaskDefinitionIdSchema,
        v.pipe(v.any(), v.description('The ID of the new wireless gateway task definition.')),
      ]),
      Arn: v.intersect([
        WirelessGatewayTaskDefinitionArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name of the resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateWirelessGatewayTaskDefinitionResponse' }),
)

export type CreateWirelessGatewayTaskDefinitionResponse = v.InferOutput<
  typeof CreateWirelessGatewayTaskDefinitionResponseSchema
>

export const UpdateDataSourceSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
  v.metadata({ ref: 'UpdateDataSource' }),
)

export type UpdateDataSource = v.InferOutput<typeof UpdateDataSourceSchema>

export const UpdateSignatureSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
  v.metadata({ ref: 'UpdateSignature' }),
)

export type UpdateSignature = v.InferOutput<typeof UpdateSignatureSchema>

export const CrcSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295)),
  v.metadata({ ref: 'Crc' }),
)

export type Crc = v.InferOutput<typeof CrcSchema>

export const PackageVersionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
  v.metadata({ ref: 'PackageVersion' }),
)

export type PackageVersion = v.InferOutput<typeof PackageVersionSchema>

export const ModelSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
  v.metadata({ ref: 'Model' }),
)

export type Model = v.InferOutput<typeof ModelSchema>

export const StationSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
  v.metadata({ ref: 'Station' }),
)

export type Station = v.InferOutput<typeof StationSchema>

export const LoRaWANGatewayVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PackageVersion: v.intersect([
          PackageVersionSchema,
          v.pipe(v.any(), v.description('The version of the wireless gateway firmware.')),
        ]),
        Model: v.intersect([
          ModelSchema,
          v.pipe(v.any(), v.description('The model number of the wireless gateway.')),
        ]),
        Station: v.intersect([
          StationSchema,
          v.pipe(v.any(), v.description('The basic station version of the wireless gateway.')),
        ]),
      }),
    ),
    v.description('LoRaWANGatewayVersion object.'),
  ),
  v.metadata({ ref: 'LoRaWANGatewayVersion' }),
)

export type LoRaWANGatewayVersion = v.InferOutput<typeof LoRaWANGatewayVersionSchema>

export const LoRaWANUpdateGatewayTaskCreateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UpdateSignature: v.intersect([
          UpdateSignatureSchema,
          v.pipe(v.any(), v.description('The signature used to verify the update firmware.')),
        ]),
        SigKeyCrc: v.intersect([
          CrcSchema,
          v.pipe(v.any(), v.description('The CRC of the signature private key to check.')),
        ]),
        CurrentVersion: v.intersect([
          LoRaWANGatewayVersionSchema,
          v.pipe(
            v.any(),
            v.description('The version of the gateways that should receive the update.'),
          ),
        ]),
        UpdateVersion: v.intersect([
          LoRaWANGatewayVersionSchema,
          v.pipe(v.any(), v.description('The firmware version to update the gateway to.')),
        ]),
      }),
    ),
    v.description('LoRaWANUpdateGatewayTaskCreate object.'),
  ),
  v.metadata({ ref: 'LoRaWANUpdateGatewayTaskCreate' }),
)

export type LoRaWANUpdateGatewayTaskCreate = v.InferOutput<
  typeof LoRaWANUpdateGatewayTaskCreateSchema
>

export const DeleteDestinationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDestinationResponse' }),
)

export type DeleteDestinationResponse = v.InferOutput<typeof DeleteDestinationResponseSchema>

export const DeleteDeviceProfileResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDeviceProfileResponse' }),
)

export type DeleteDeviceProfileResponse = v.InferOutput<typeof DeleteDeviceProfileResponseSchema>

export const DeleteFuotaTaskResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteFuotaTaskResponse' }),
)

export type DeleteFuotaTaskResponse = v.InferOutput<typeof DeleteFuotaTaskResponseSchema>

export const DeleteMulticastGroupResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteMulticastGroupResponse' }),
)

export type DeleteMulticastGroupResponse = v.InferOutput<typeof DeleteMulticastGroupResponseSchema>

export const DeleteNetworkAnalyzerConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteNetworkAnalyzerConfigurationResponse' }),
)

export type DeleteNetworkAnalyzerConfigurationResponse = v.InferOutput<
  typeof DeleteNetworkAnalyzerConfigurationResponseSchema
>

export const DeleteQueuedMessagesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteQueuedMessagesResponse' }),
)

export type DeleteQueuedMessagesResponse = v.InferOutput<typeof DeleteQueuedMessagesResponseSchema>

export const DeleteServiceProfileResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteServiceProfileResponse' }),
)

export type DeleteServiceProfileResponse = v.InferOutput<typeof DeleteServiceProfileResponseSchema>

export const DeleteWirelessDeviceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteWirelessDeviceResponse' }),
)

export type DeleteWirelessDeviceResponse = v.InferOutput<typeof DeleteWirelessDeviceResponseSchema>

export const DeleteWirelessDeviceImportTaskResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteWirelessDeviceImportTaskResponse' }),
)

export type DeleteWirelessDeviceImportTaskResponse = v.InferOutput<
  typeof DeleteWirelessDeviceImportTaskResponseSchema
>

export const DeleteWirelessGatewayResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteWirelessGatewayResponse' }),
)

export type DeleteWirelessGatewayResponse = v.InferOutput<
  typeof DeleteWirelessGatewayResponseSchema
>

export const DeleteWirelessGatewayTaskResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteWirelessGatewayTaskResponse' }),
)

export type DeleteWirelessGatewayTaskResponse = v.InferOutput<
  typeof DeleteWirelessGatewayTaskResponseSchema
>

export const DeleteWirelessGatewayTaskDefinitionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteWirelessGatewayTaskDefinitionResponse' }),
)

export type DeleteWirelessGatewayTaskDefinitionResponse = v.InferOutput<
  typeof DeleteWirelessGatewayTaskDefinitionResponseSchema
>

export const DeregisterWirelessDeviceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeregisterWirelessDeviceResponse' }),
)

export type DeregisterWirelessDeviceResponse = v.InferOutput<
  typeof DeregisterWirelessDeviceResponseSchema
>

export const DisassociateAwsAccountFromPartnerAccountResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateAwsAccountFromPartnerAccountResponse' }),
)

export type DisassociateAwsAccountFromPartnerAccountResponse = v.InferOutput<
  typeof DisassociateAwsAccountFromPartnerAccountResponseSchema
>

export const DisassociateMulticastGroupFromFuotaTaskResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateMulticastGroupFromFuotaTaskResponse' }),
)

export type DisassociateMulticastGroupFromFuotaTaskResponse = v.InferOutput<
  typeof DisassociateMulticastGroupFromFuotaTaskResponseSchema
>

export const DisassociateWirelessDeviceFromFuotaTaskResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateWirelessDeviceFromFuotaTaskResponse' }),
)

export type DisassociateWirelessDeviceFromFuotaTaskResponse = v.InferOutput<
  typeof DisassociateWirelessDeviceFromFuotaTaskResponseSchema
>

export const DisassociateWirelessDeviceFromMulticastGroupResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateWirelessDeviceFromMulticastGroupResponse' }),
)

export type DisassociateWirelessDeviceFromMulticastGroupResponse = v.InferOutput<
  typeof DisassociateWirelessDeviceFromMulticastGroupResponseSchema
>

export const DisassociateWirelessDeviceFromThingResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateWirelessDeviceFromThingResponse' }),
)

export type DisassociateWirelessDeviceFromThingResponse = v.InferOutput<
  typeof DisassociateWirelessDeviceFromThingResponseSchema
>

export const DisassociateWirelessGatewayFromCertificateResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateWirelessGatewayFromCertificateResponse' }),
)

export type DisassociateWirelessGatewayFromCertificateResponse = v.InferOutput<
  typeof DisassociateWirelessGatewayFromCertificateResponseSchema
>

export const DisassociateWirelessGatewayFromThingResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateWirelessGatewayFromThingResponse' }),
)

export type DisassociateWirelessGatewayFromThingResponse = v.InferOutput<
  typeof DisassociateWirelessGatewayFromThingResponseSchema
>

export const ExpressionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2048)),
  v.metadata({ ref: 'Expression' }),
)

export type Expression = v.InferOutput<typeof ExpressionSchema>

export const ExpressionTypeSchema = v.pipe(
  v.picklist(['RuleName', 'MqttTopic']),
  v.metadata({ ref: 'ExpressionType' }),
)

export type ExpressionType = v.InferOutput<typeof ExpressionTypeSchema>

export const DescriptionSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(2048)),
    v.description('The description of the new resource.'),
  ),
  v.metadata({ ref: 'Description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const RoleArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
  v.metadata({ ref: 'RoleArn' }),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const GetDestinationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        DestinationArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name of the resource.')),
      ]),
      Name: v.intersect([
        DestinationNameSchema,
        v.pipe(v.any(), v.description('The name of the resource.')),
      ]),
      Expression: v.intersect([
        ExpressionSchema,
        v.pipe(v.any(), v.description('The rule name or topic rule to send messages to.')),
      ]),
      ExpressionType: v.intersect([
        ExpressionTypeSchema,
        v.pipe(v.any(), v.description('The type of value in <code>Expression</code>.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the resource.')),
      ]),
      RoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(v.any(), v.description('The ARN of the IAM Role that authorizes the destination.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDestinationResponse' }),
)

export type GetDestinationResponse = v.InferOutput<typeof GetDestinationResponseSchema>

export const DeviceProfileNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'DeviceProfileName' }),
)

export type DeviceProfileName = v.InferOutput<typeof DeviceProfileNameSchema>

export const LoRaWANDeviceProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SupportsClassB: v.intersect([
          SupportsClassBSchema,
          v.pipe(v.any(), v.description('The SupportsClassB value.')),
        ]),
        ClassBTimeout: v.intersect([
          ClassBTimeoutSchema,
          v.pipe(v.any(), v.description('The ClassBTimeout value.')),
        ]),
        PingSlotPeriod: v.intersect([
          PingSlotPeriodSchema,
          v.pipe(v.any(), v.description('The PingSlotPeriod value.')),
        ]),
        PingSlotDr: v.intersect([
          PingSlotDrSchema,
          v.pipe(v.any(), v.description('The PingSlotDR value.')),
        ]),
        PingSlotFreq: v.intersect([
          PingSlotFreqSchema,
          v.pipe(v.any(), v.description('The PingSlotFreq value.')),
        ]),
        SupportsClassC: v.intersect([
          SupportsClassCSchema,
          v.pipe(v.any(), v.description('The SupportsClassC value.')),
        ]),
        ClassCTimeout: v.intersect([
          ClassCTimeoutSchema,
          v.pipe(v.any(), v.description('The ClassCTimeout value.')),
        ]),
        MacVersion: v.intersect([
          MacVersionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The MAC version (such as OTAA 1.1 or OTAA 1.0.3) to use with this device profile.',
            ),
          ),
        ]),
        RegParamsRevision: v.intersect([
          RegParamsRevisionSchema,
          v.pipe(v.any(), v.description('The version of regional parameters.')),
        ]),
        RxDelay1: v.intersect([
          RxDelay1Schema,
          v.pipe(v.any(), v.description('The RXDelay1 value.')),
        ]),
        RxDrOffset1: v.intersect([
          RxDrOffset1Schema,
          v.pipe(v.any(), v.description('The RXDROffset1 value.')),
        ]),
        RxDataRate2: v.intersect([
          RxDataRate2Schema,
          v.pipe(v.any(), v.description('The RXDataRate2 value.')),
        ]),
        RxFreq2: v.intersect([RxFreq2Schema, v.pipe(v.any(), v.description('The RXFreq2 value.'))]),
        FactoryPresetFreqsList: v.intersect([
          FactoryPresetFreqsListSchema,
          v.pipe(
            v.any(),
            v.description('The list of values that make up the FactoryPresetFreqs value.'),
          ),
        ]),
        MaxEirp: v.intersect([MaxEirpSchema, v.pipe(v.any(), v.description('The MaxEIRP value.'))]),
        MaxDutyCycle: v.intersect([
          MaxDutyCycleSchema,
          v.pipe(v.any(), v.description('The MaxDutyCycle value.')),
        ]),
        RfRegion: v.intersect([
          RfRegionSchema,
          v.pipe(v.any(), v.description('The frequency band (RFRegion) value.')),
        ]),
        SupportsJoin: v.intersect([
          SupportsJoinSchema,
          v.pipe(v.any(), v.description('The SupportsJoin value.')),
        ]),
        Supports32BitFCnt: v.intersect([
          Supports32BitFCntSchema,
          v.pipe(v.any(), v.description('The Supports32BitFCnt value.')),
        ]),
      }),
    ),
    v.description('LoRaWANDeviceProfile object.'),
  ),
  v.metadata({ ref: 'LoRaWANDeviceProfile' }),
)

export type LoRaWANDeviceProfile = v.InferOutput<typeof LoRaWANDeviceProfileSchema>

export const ApplicationServerPublicKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-fA-F0-9]{64}/), v.minCodePoints(1), v.maxCodePoints(4096)),
  v.metadata({ ref: 'ApplicationServerPublicKey' }),
)

export type ApplicationServerPublicKey = v.InferOutput<typeof ApplicationServerPublicKeySchema>

export const QualificationStatusSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'QualificationStatus' }),
)

export type QualificationStatus = v.InferOutput<typeof QualificationStatusSchema>

export const DakCertificateIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'DakCertificateId' }),
)

export type DakCertificateId = v.InferOutput<typeof DakCertificateIdSchema>

export const MaxAllowedSignatureSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'MaxAllowedSignature' }),
)

export type MaxAllowedSignature = v.InferOutput<typeof MaxAllowedSignatureSchema>

export const FactorySupportSchema = v.pipe(v.boolean(), v.metadata({ ref: 'FactorySupport' }))

export type FactorySupport = v.InferOutput<typeof FactorySupportSchema>

export const ApIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'ApId' }),
)

export type ApId = v.InferOutput<typeof ApIdSchema>

export const DeviceTypeIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2048)),
  v.metadata({ ref: 'DeviceTypeId' }),
)

export type DeviceTypeId = v.InferOutput<typeof DeviceTypeIdSchema>

export const DakCertificateMetadataSchema = v.pipe(
  v.pipe(
    v.object({
      CertificateId: v.intersect([
        DakCertificateIdSchema,
        v.pipe(v.any(), v.description('The certificate ID for the DAK.')),
      ]),
      MaxAllowedSignature: v.optional(
        v.intersect([
          MaxAllowedSignatureSchema,
          v.pipe(
            v.any(),
            v.description(
              "The maximum number of signatures that the DAK can sign. A value of <code>-1</code> indicates that there's no device limit.",
            ),
          ),
        ]),
      ),
      FactorySupport: v.optional(
        v.intersect([
          FactorySupportSchema,
          v.pipe(v.any(), v.description('Whether factory support has been enabled.')),
        ]),
      ),
      ApId: v.optional(
        v.intersect([
          ApIdSchema,
          v.pipe(
            v.any(),
            v.description(
              "The advertised product ID (APID) that's used for pre-production and production applications.",
            ),
          ),
        ]),
      ),
      DeviceTypeId: v.optional(
        v.intersect([
          DeviceTypeIdSchema,
          v.pipe(
            v.any(),
            v.description("The device type ID that's used for prototyping applications."),
          ),
        ]),
      ),
    }),
    v.description('The device attestation key (DAK) information.'),
  ),
  v.metadata({ ref: 'DakCertificateMetadata' }),
)

export type DakCertificateMetadata = v.InferOutput<typeof DakCertificateMetadataSchema>

export const DakCertificateMetadataListSchema = v.pipe(
  v.array(DakCertificateMetadataSchema),
  v.metadata({ ref: 'DakCertificateMetadataList' }),
)

export type DakCertificateMetadataList = v.InferOutput<typeof DakCertificateMetadataListSchema>

export const SidewalkGetDeviceProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ApplicationServerPublicKey: v.intersect([
          ApplicationServerPublicKeySchema,
          v.pipe(v.any(), v.description('The Sidewalk application server public key.')),
        ]),
        QualificationStatus: v.intersect([
          QualificationStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Gets information about the certification status of a Sidewalk device profile.',
            ),
          ),
        ]),
        DakCertificateMetadata: v.intersect([
          DakCertificateMetadataListSchema,
          v.pipe(
            v.any(),
            v.description('The DAK certificate information of the Sidewalk device profile.'),
          ),
        ]),
      }),
    ),
    v.description('Gets information about a Sidewalk device profile.'),
  ),
  v.metadata({ ref: 'SidewalkGetDeviceProfile' }),
)

export type SidewalkGetDeviceProfile = v.InferOutput<typeof SidewalkGetDeviceProfileSchema>

export const GetDeviceProfileResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        DeviceProfileArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name of the resource.')),
      ]),
      Name: v.intersect([
        DeviceProfileNameSchema,
        v.pipe(v.any(), v.description('The name of the resource.')),
      ]),
      Id: v.intersect([
        DeviceProfileIdSchema,
        v.pipe(v.any(), v.description('The ID of the device profile.')),
      ]),
      LoRaWAN: v.intersect([
        LoRaWANDeviceProfileSchema,
        v.pipe(v.any(), v.description('Information about the device profile.')),
      ]),
      Sidewalk: v.intersect([
        SidewalkGetDeviceProfileSchema,
        v.pipe(
          v.any(),
          v.description('Information about the Sidewalk parameters in the device profile.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDeviceProfileResponse' }),
)

export type GetDeviceProfileResponse = v.InferOutput<typeof GetDeviceProfileResponseSchema>

export const EventNotificationTopicStatusSchema = v.pipe(
  v.picklist(['Enabled', 'Disabled']),
  v.metadata({ ref: 'EventNotificationTopicStatus' }),
)

export type EventNotificationTopicStatus = v.InferOutput<typeof EventNotificationTopicStatusSchema>

export const SidewalkResourceTypeEventConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WirelessDeviceEventTopic: v.intersect([
          EventNotificationTopicStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Denotes whether the wireless device join event topic is enabled or disabled.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Sidewalk resource type event configuration object for enabling or disabling topic.',
    ),
  ),
  v.metadata({ ref: 'SidewalkResourceTypeEventConfiguration' }),
)

export type SidewalkResourceTypeEventConfiguration = v.InferOutput<
  typeof SidewalkResourceTypeEventConfigurationSchema
>

export const DeviceRegistrationStateResourceTypeEventConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Sidewalk: v.intersect([
          SidewalkResourceTypeEventConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Device registration resource type state event configuration object for enabling or disabling Sidewalk related event topics.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Device registration state resource type event configuration object for enabling or disabling topic.',
    ),
  ),
  v.metadata({ ref: 'DeviceRegistrationStateResourceTypeEventConfiguration' }),
)

export type DeviceRegistrationStateResourceTypeEventConfiguration = v.InferOutput<
  typeof DeviceRegistrationStateResourceTypeEventConfigurationSchema
>

export const ProximityResourceTypeEventConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Sidewalk: v.intersect([
          SidewalkResourceTypeEventConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Proximity resource type event configuration object for enabling and disabling wireless device topic.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Proximity resource type event configuration object for enabling or disabling topic.',
    ),
  ),
  v.metadata({ ref: 'ProximityResourceTypeEventConfiguration' }),
)

export type ProximityResourceTypeEventConfiguration = v.InferOutput<
  typeof ProximityResourceTypeEventConfigurationSchema
>

export const LoRaWANJoinResourceTypeEventConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WirelessDeviceEventTopic: v.intersect([
          EventNotificationTopicStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Denotes whether the wireless device join event topic is enabled or disabled.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Object for LoRaWAN join resource type event configuration.'),
  ),
  v.metadata({ ref: 'LoRaWANJoinResourceTypeEventConfiguration' }),
)

export type LoRaWANJoinResourceTypeEventConfiguration = v.InferOutput<
  typeof LoRaWANJoinResourceTypeEventConfigurationSchema
>

export const JoinResourceTypeEventConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LoRaWAN: v.intersect([
          LoRaWANJoinResourceTypeEventConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Join resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Join resource type event configuration object for enabling or disabling topic.'),
  ),
  v.metadata({ ref: 'JoinResourceTypeEventConfiguration' }),
)

export type JoinResourceTypeEventConfiguration = v.InferOutput<
  typeof JoinResourceTypeEventConfigurationSchema
>

export const LoRaWANConnectionStatusResourceTypeEventConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WirelessGatewayEventTopic: v.intersect([
          EventNotificationTopicStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Denotes whether the wireless gateway connection status event topic is enabled or disabled.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Object for LoRaWAN connection status resource type event configuration.'),
  ),
  v.metadata({ ref: 'LoRaWANConnectionStatusResourceTypeEventConfiguration' }),
)

export type LoRaWANConnectionStatusResourceTypeEventConfiguration = v.InferOutput<
  typeof LoRaWANConnectionStatusResourceTypeEventConfigurationSchema
>

export const ConnectionStatusResourceTypeEventConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LoRaWAN: v.intersect([
          LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Connection status resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Connection status resource type event configuration object for enabling or disabling topic.',
    ),
  ),
  v.metadata({ ref: 'ConnectionStatusResourceTypeEventConfiguration' }),
)

export type ConnectionStatusResourceTypeEventConfiguration = v.InferOutput<
  typeof ConnectionStatusResourceTypeEventConfigurationSchema
>

export const MessageDeliveryStatusResourceTypeEventConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ Sidewalk: SidewalkResourceTypeEventConfigurationSchema })),
    v.description(
      'Message delivery status resource type event configuration object for enabling or disabling relevant topic.',
    ),
  ),
  v.metadata({ ref: 'MessageDeliveryStatusResourceTypeEventConfiguration' }),
)

export type MessageDeliveryStatusResourceTypeEventConfiguration = v.InferOutput<
  typeof MessageDeliveryStatusResourceTypeEventConfigurationSchema
>

export const GetEventConfigurationByResourceTypesResponseSchema = v.pipe(
  v.partial(
    v.object({
      DeviceRegistrationState: v.intersect([
        DeviceRegistrationStateResourceTypeEventConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Resource type event configuration for the device registration state event.',
          ),
        ),
      ]),
      Proximity: v.intersect([
        ProximityResourceTypeEventConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Resource type event configuration for the proximity event.'),
        ),
      ]),
      Join: v.intersect([
        JoinResourceTypeEventConfigurationSchema,
        v.pipe(v.any(), v.description('Resource type event configuration for the join event.')),
      ]),
      ConnectionStatus: v.intersect([
        ConnectionStatusResourceTypeEventConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Resource type event configuration for the connection status event.'),
        ),
      ]),
      MessageDeliveryStatus: v.intersect([
        MessageDeliveryStatusResourceTypeEventConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Resource type event configuration object for the message delivery status event.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetEventConfigurationByResourceTypesResponse' }),
)

export type GetEventConfigurationByResourceTypesResponse = v.InferOutput<
  typeof GetEventConfigurationByResourceTypesResponseSchema
>

export const FuotaTaskStatusSchema = v.pipe(
  v.pipe(
    v.picklist([
      'Pending',
      'FuotaSession_Waiting',
      'In_FuotaSession',
      'FuotaDone',
      'Delete_Waiting',
    ]),
    v.description('The status of a FUOTA task.'),
  ),
  v.metadata({ ref: 'FuotaTaskStatus' }),
)

export type FuotaTaskStatus = v.InferOutput<typeof FuotaTaskStatusSchema>

export const FuotaTaskNameSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('The name of a FUOTA task.')),
  v.metadata({ ref: 'FuotaTaskName' }),
)

export type FuotaTaskName = v.InferOutput<typeof FuotaTaskNameSchema>

export const StartTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Start time of a FUOTA task.'),
  ),
  v.metadata({ ref: 'StartTime' }),
)

export type StartTime = v.InferOutput<typeof StartTimeSchema>

export const LoRaWANFuotaTaskGetInfoSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ RfRegion: RfRegionSchema, StartTime: StartTimeSchema })),
    v.description('The LoRaWAN information returned from getting a FUOTA task.'),
  ),
  v.metadata({ ref: 'LoRaWANFuotaTaskGetInfo' }),
)

export type LoRaWANFuotaTaskGetInfo = v.InferOutput<typeof LoRaWANFuotaTaskGetInfoSchema>

export const FirmwareUpdateImageSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
    v.description(
      'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
    ),
  ),
  v.metadata({ ref: 'FirmwareUpdateImage' }),
)

export type FirmwareUpdateImage = v.InferOutput<typeof FirmwareUpdateImageSchema>

export const FirmwareUpdateRoleSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
    v.description('The firmware update role that is to be used with a FUOTA task.'),
  ),
  v.metadata({ ref: 'FirmwareUpdateRole' }),
)

export type FirmwareUpdateRole = v.InferOutput<typeof FirmwareUpdateRoleSchema>

export const CreatedAtSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Created at timestamp for the resource.'),
  ),
  v.metadata({ ref: 'CreatedAt' }),
)

export type CreatedAt = v.InferOutput<typeof CreatedAtSchema>

export const RedundancyPercentSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
    v.description(
      'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
    ),
  ),
  v.metadata({ ref: 'RedundancyPercent' }),
)

export type RedundancyPercent = v.InferOutput<typeof RedundancyPercentSchema>

export const FragmentSizeBytesSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1)),
    v.description(
      'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
    ),
  ),
  v.metadata({ ref: 'FragmentSizeBytes' }),
)

export type FragmentSizeBytes = v.InferOutput<typeof FragmentSizeBytesSchema>

export const FragmentIntervalMSSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1)),
    v.description(
      "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
    ),
  ),
  v.metadata({ ref: 'FragmentIntervalMS' }),
)

export type FragmentIntervalMS = v.InferOutput<typeof FragmentIntervalMSSchema>

export const GetFuotaTaskResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: FuotaTaskArnSchema,
      Id: FuotaTaskIdSchema,
      Status: FuotaTaskStatusSchema,
      Name: FuotaTaskNameSchema,
      Description: DescriptionSchema,
      LoRaWAN: LoRaWANFuotaTaskGetInfoSchema,
      FirmwareUpdateImage: FirmwareUpdateImageSchema,
      FirmwareUpdateRole: FirmwareUpdateRoleSchema,
      CreatedAt: CreatedAtSchema,
      RedundancyPercent: RedundancyPercentSchema,
      FragmentSizeBytes: FragmentSizeBytesSchema,
      FragmentIntervalMS: FragmentIntervalMSSchema,
    }),
  ),
  v.metadata({ ref: 'GetFuotaTaskResponse' }),
)

export type GetFuotaTaskResponse = v.InferOutput<typeof GetFuotaTaskResponseSchema>

export const WirelessGatewayTypeSchema = v.pipe(
  v.pipe(v.literal('LoRaWAN'), v.description('The wireless gateway type.')),
  v.metadata({ ref: 'WirelessGatewayType' }),
)

export type WirelessGatewayType = v.InferOutput<typeof WirelessGatewayTypeSchema>

export const WirelessGatewayEventSchema = v.pipe(
  v.pipe(
    v.picklist(['CUPS_Request', 'Certificate']),
    v.description('The event for a log message, if the log message is tied to a wireless gateway.'),
  ),
  v.metadata({ ref: 'WirelessGatewayEvent' }),
)

export type WirelessGatewayEvent = v.InferOutput<typeof WirelessGatewayEventSchema>

export const WirelessGatewayEventLogOptionSchema = v.pipe(
  v.pipe(
    v.object({ Event: WirelessGatewayEventSchema, LogLevel: LogLevelSchema }),
    v.description(
      '<p>The log options for a wireless gateway event and can be used to set log levels for a specific wireless gateway event.</p> <p>For a LoRaWAN gateway, possible events for a log message are <code>CUPS_Request</code> and <code>Certificate</code>.</p>',
    ),
  ),
  v.metadata({ ref: 'WirelessGatewayEventLogOption' }),
)

export type WirelessGatewayEventLogOption = v.InferOutput<
  typeof WirelessGatewayEventLogOptionSchema
>

export const WirelessGatewayEventLogOptionListSchema = v.pipe(
  v.pipe(
    v.array(WirelessGatewayEventLogOptionSchema),
    v.description('The list of wireless gateway event log options.'),
  ),
  v.metadata({ ref: 'WirelessGatewayEventLogOptionList' }),
)

export type WirelessGatewayEventLogOptionList = v.InferOutput<
  typeof WirelessGatewayEventLogOptionListSchema
>

export const WirelessGatewayLogOptionSchema = v.pipe(
  v.pipe(
    v.object({
      Type: WirelessGatewayTypeSchema,
      LogLevel: LogLevelSchema,
      Events: v.optional(WirelessGatewayEventLogOptionListSchema),
    }),
    v.description(
      'The log options for wireless gateways and can be used to set log levels for a specific type of wireless gateway.',
    ),
  ),
  v.metadata({ ref: 'WirelessGatewayLogOption' }),
)

export type WirelessGatewayLogOption = v.InferOutput<typeof WirelessGatewayLogOptionSchema>

export const WirelessGatewayLogOptionListSchema = v.pipe(
  v.pipe(
    v.array(WirelessGatewayLogOptionSchema),
    v.description('The list of wireless gateway log options.'),
  ),
  v.metadata({ ref: 'WirelessGatewayLogOptionList' }),
)

export type WirelessGatewayLogOptionList = v.InferOutput<typeof WirelessGatewayLogOptionListSchema>

export const WirelessDeviceTypeSchema = v.pipe(
  v.picklist(['Sidewalk', 'LoRaWAN']),
  v.metadata({ ref: 'WirelessDeviceType' }),
)

export type WirelessDeviceType = v.InferOutput<typeof WirelessDeviceTypeSchema>

export const WirelessDeviceEventSchema = v.pipe(
  v.pipe(
    v.picklist(['Join', 'Rejoin', 'Uplink_Data', 'Downlink_Data', 'Registration']),
    v.description('The event for a log message, if the log message is tied to a wireless device.'),
  ),
  v.metadata({ ref: 'WirelessDeviceEvent' }),
)

export type WirelessDeviceEvent = v.InferOutput<typeof WirelessDeviceEventSchema>

export const WirelessDeviceEventLogOptionSchema = v.pipe(
  v.pipe(
    v.object({ Event: WirelessDeviceEventSchema, LogLevel: LogLevelSchema }),
    v.description(
      '<p>The log options for a wireless device event and can be used to set log levels for a specific wireless device event.</p> <p>For a LoRaWAN device, possible events for a log messsage are: <code>Join</code>, <code>Rejoin</code>, <code>Downlink_Data</code>, and <code>Uplink_Data</code>. For a Sidewalk device, possible events for a log message are <code>Registration</code>, <code>Downlink_Data</code>, and <code>Uplink_Data</code>.</p>',
    ),
  ),
  v.metadata({ ref: 'WirelessDeviceEventLogOption' }),
)

export type WirelessDeviceEventLogOption = v.InferOutput<typeof WirelessDeviceEventLogOptionSchema>

export const WirelessDeviceEventLogOptionListSchema = v.pipe(
  v.pipe(
    v.array(WirelessDeviceEventLogOptionSchema),
    v.description('The list of wireless device event log options.'),
  ),
  v.metadata({ ref: 'WirelessDeviceEventLogOptionList' }),
)

export type WirelessDeviceEventLogOptionList = v.InferOutput<
  typeof WirelessDeviceEventLogOptionListSchema
>

export const WirelessDeviceLogOptionSchema = v.pipe(
  v.pipe(
    v.object({
      Type: v.intersect([
        WirelessDeviceTypeSchema,
        v.pipe(v.any(), v.description('The wireless device type.')),
      ]),
      LogLevel: LogLevelSchema,
      Events: v.optional(WirelessDeviceEventLogOptionListSchema),
    }),
    v.description(
      'The log options for wireless devices and can be used to set log levels for a specific type of wireless device.',
    ),
  ),
  v.metadata({ ref: 'WirelessDeviceLogOption' }),
)

export type WirelessDeviceLogOption = v.InferOutput<typeof WirelessDeviceLogOptionSchema>

export const WirelessDeviceLogOptionListSchema = v.pipe(
  v.pipe(
    v.array(WirelessDeviceLogOptionSchema),
    v.description('The list of wireless device log options.'),
  ),
  v.metadata({ ref: 'WirelessDeviceLogOptionList' }),
)

export type WirelessDeviceLogOptionList = v.InferOutput<typeof WirelessDeviceLogOptionListSchema>

export const GetLogLevelsByResourceTypesResponseSchema = v.pipe(
  v.partial(
    v.object({
      DefaultLogLevel: LogLevelSchema,
      WirelessGatewayLogOptions: WirelessGatewayLogOptionListSchema,
      WirelessDeviceLogOptions: WirelessDeviceLogOptionListSchema,
    }),
  ),
  v.metadata({ ref: 'GetLogLevelsByResourceTypesResponse' }),
)

export type GetLogLevelsByResourceTypesResponse = v.InferOutput<
  typeof GetLogLevelsByResourceTypesResponseSchema
>

export const MulticastGroupNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(256)),
    v.description('The name of the multicast group.'),
  ),
  v.metadata({ ref: 'MulticastGroupName' }),
)

export type MulticastGroupName = v.InferOutput<typeof MulticastGroupNameSchema>

export const MulticastGroupStatusSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(256)),
    v.description('The status of the multicast group.'),
  ),
  v.metadata({ ref: 'MulticastGroupStatus' }),
)

export type MulticastGroupStatus = v.InferOutput<typeof MulticastGroupStatusSchema>

export const NumberOfDevicesRequestedSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Number of devices that are requested to be associated with the multicast group.',
    ),
  ),
  v.metadata({ ref: 'NumberOfDevicesRequested' }),
)

export type NumberOfDevicesRequested = v.InferOutput<typeof NumberOfDevicesRequestedSchema>

export const NumberOfDevicesInGroupSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of devices that are associated to the multicast group.'),
  ),
  v.metadata({ ref: 'NumberOfDevicesInGroup' }),
)

export type NumberOfDevicesInGroup = v.InferOutput<typeof NumberOfDevicesInGroupSchema>

export const LoRaWANMulticastGetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RfRegion: SupportedRfRegionSchema,
        DlClass: DlClassSchema,
        NumberOfDevicesRequested: NumberOfDevicesRequestedSchema,
        NumberOfDevicesInGroup: NumberOfDevicesInGroupSchema,
      }),
    ),
    v.description(
      'The LoRaWAN information that is to be returned from getting multicast group information.',
    ),
  ),
  v.metadata({ ref: 'LoRaWANMulticastGet' }),
)

export type LoRaWANMulticastGet = v.InferOutput<typeof LoRaWANMulticastGetSchema>

export const GetMulticastGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: MulticastGroupArnSchema,
      Id: MulticastGroupIdSchema,
      Name: MulticastGroupNameSchema,
      Description: DescriptionSchema,
      Status: MulticastGroupStatusSchema,
      LoRaWAN: LoRaWANMulticastGetSchema,
      CreatedAt: CreatedAtSchema,
    }),
  ),
  v.metadata({ ref: 'GetMulticastGroupResponse' }),
)

export type GetMulticastGroupResponse = v.InferOutput<typeof GetMulticastGroupResponseSchema>

export const DlDrSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(15)),
    v.description('Downlink data rate.'),
  ),
  v.metadata({ ref: 'DlDr' }),
)

export type DlDr = v.InferOutput<typeof DlDrSchema>

export const DlFreqSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(100000000), v.maxValue(1000000000)),
    v.description('Downlink frequency.'),
  ),
  v.metadata({ ref: 'DlFreq' }),
)

export type DlFreq = v.InferOutput<typeof DlFreqSchema>

export const SessionStartTimeTimestampSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Timestamp of when the multicast group session is to start.'),
  ),
  v.metadata({ ref: 'SessionStartTimeTimestamp' }),
)

export type SessionStartTimeTimestamp = v.InferOutput<typeof SessionStartTimeTimestampSchema>

export const SessionTimeoutSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(172800)),
    v.description('How long before a multicast group session is to timeout.'),
  ),
  v.metadata({ ref: 'SessionTimeout' }),
)

export type SessionTimeout = v.InferOutput<typeof SessionTimeoutSchema>

export const LoRaWANMulticastSessionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DlDr: DlDrSchema,
        DlFreq: DlFreqSchema,
        SessionStartTime: SessionStartTimeTimestampSchema,
        SessionTimeout: SessionTimeoutSchema,
        PingSlotPeriod: v.intersect([
          PingSlotPeriodSchema,
          v.pipe(v.any(), v.description('The PingSlotPeriod value.')),
        ]),
      }),
    ),
    v.description('The LoRaWAN information used with the multicast session.'),
  ),
  v.metadata({ ref: 'LoRaWANMulticastSession' }),
)

export type LoRaWANMulticastSession = v.InferOutput<typeof LoRaWANMulticastSessionSchema>

export const GetMulticastGroupSessionResponseSchema = v.pipe(
  v.partial(v.object({ LoRaWAN: LoRaWANMulticastSessionSchema })),
  v.metadata({ ref: 'GetMulticastGroupSessionResponse' }),
)

export type GetMulticastGroupSessionResponse = v.InferOutput<
  typeof GetMulticastGroupSessionResponseSchema
>

export const TraceContentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WirelessDeviceFrameInfo: WirelessDeviceFrameInfoSchema,
        LogLevel: LogLevelSchema,
      }),
    ),
    v.description('Trace content for your wireless gateway and wireless device resources.'),
  ),
  v.metadata({ ref: 'TraceContent' }),
)

export type TraceContent = v.InferOutput<typeof TraceContentSchema>

export const WirelessDeviceListSchema = v.pipe(
  v.pipe(v.array(WirelessDeviceIdSchema), v.minLength(0), v.maxLength(250)),
  v.metadata({ ref: 'WirelessDeviceList' }),
)

export type WirelessDeviceList = v.InferOutput<typeof WirelessDeviceListSchema>

export const WirelessGatewayListSchema = v.pipe(
  v.array(WirelessGatewayIdSchema),
  v.metadata({ ref: 'WirelessGatewayList' }),
)

export type WirelessGatewayList = v.InferOutput<typeof WirelessGatewayListSchema>

export const GetNetworkAnalyzerConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      TraceContent: TraceContentSchema,
      WirelessDevices: v.intersect([
        WirelessDeviceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of wireless gateway resources that have been added to the network analyzer configuration.',
          ),
        ),
      ]),
      WirelessGateways: v.intersect([
        WirelessGatewayListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of wireless gateway resources that have been added to the network analyzer configuration.',
          ),
        ),
      ]),
      Description: DescriptionSchema,
      Arn: v.intersect([
        NetworkAnalyzerConfigurationArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name of the new resource.')),
      ]),
      Name: NetworkAnalyzerConfigurationNameSchema,
    }),
  ),
  v.metadata({ ref: 'GetNetworkAnalyzerConfigurationResponse' }),
)

export type GetNetworkAnalyzerConfigurationResponse = v.InferOutput<
  typeof GetNetworkAnalyzerConfigurationResponseSchema
>

export const FingerprintSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-fA-F0-9]{64}/), v.codePoints(64)),
  v.metadata({ ref: 'Fingerprint' }),
)

export type Fingerprint = v.InferOutput<typeof FingerprintSchema>

export const SidewalkAccountInfoWithFingerprintSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AmazonId: v.intersect([
          AmazonIdSchema,
          v.pipe(v.any(), v.description('The Sidewalk Amazon ID.')),
        ]),
        Fingerprint: v.intersect([
          FingerprintSchema,
          v.pipe(
            v.any(),
            v.description('The fingerprint of the Sidewalk application server private key.'),
          ),
        ]),
        Arn: v.intersect([
          PartnerAccountArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name of the resource.')),
        ]),
      }),
    ),
    v.description('Information about a Sidewalk account.'),
  ),
  v.metadata({ ref: 'SidewalkAccountInfoWithFingerprint' }),
)

export type SidewalkAccountInfoWithFingerprint = v.InferOutput<
  typeof SidewalkAccountInfoWithFingerprintSchema
>

export const AccountLinkedSchema = v.pipe(v.boolean(), v.metadata({ ref: 'AccountLinked' }))

export type AccountLinked = v.InferOutput<typeof AccountLinkedSchema>

export const GetPartnerAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      Sidewalk: v.intersect([
        SidewalkAccountInfoWithFingerprintSchema,
        v.pipe(v.any(), v.description('The Sidewalk account credentials.')),
      ]),
      AccountLinked: v.intersect([
        AccountLinkedSchema,
        v.pipe(v.any(), v.description('Whether the partner account is linked to the AWS account.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetPartnerAccountResponse' }),
)

export type GetPartnerAccountResponse = v.InferOutput<typeof GetPartnerAccountResponseSchema>

export const PositionCoordinateValueSchema = v.pipe(
  v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  v.metadata({ ref: 'PositionCoordinateValue' }),
)

export type PositionCoordinateValue = v.InferOutput<typeof PositionCoordinateValueSchema>

export const PositionCoordinateSchema = v.pipe(
  v.array(PositionCoordinateValueSchema),
  v.metadata({ ref: 'PositionCoordinate' }),
)

export type PositionCoordinate = v.InferOutput<typeof PositionCoordinateSchema>

export const HorizontalAccuracySchema = v.pipe(
  v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
    v.minValue(0),
  ),
  v.metadata({ ref: 'HorizontalAccuracy' }),
)

export type HorizontalAccuracy = v.InferOutput<typeof HorizontalAccuracySchema>

export const VerticalAccuracySchema = v.pipe(
  v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
    v.minValue(0),
  ),
  v.metadata({ ref: 'VerticalAccuracy' }),
)

export type VerticalAccuracy = v.InferOutput<typeof VerticalAccuracySchema>

export const AccuracySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        HorizontalAccuracy: v.intersect([
          HorizontalAccuracySchema,
          v.pipe(
            v.any(),
            v.description(
              'The horizontal accuracy of the estimated position, which is the difference between the estimated location and the actual device location.',
            ),
          ),
        ]),
        VerticalAccuracy: v.intersect([
          VerticalAccuracySchema,
          v.pipe(
            v.any(),
            v.description(
              'The vertical accuracy of the estimated position, which is the difference between the estimated altitude and actual device latitude in meters.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The accuracy of the estimated position in meters. An empty value indicates that no position data is available. A value of ‘0.0’ value indicates that position data is available. This data corresponds to the position information that you specified instead of the position computed by solver.',
    ),
  ),
  v.metadata({ ref: 'Accuracy' }),
)

export type Accuracy = v.InferOutput<typeof AccuracySchema>

export const PositionSolverTypeSchema = v.pipe(
  v.literal('GNSS'),
  v.metadata({ ref: 'PositionSolverType' }),
)

export type PositionSolverType = v.InferOutput<typeof PositionSolverTypeSchema>

export const PositionSolverProviderSchema = v.pipe(
  v.literal('Semtech'),
  v.metadata({ ref: 'PositionSolverProvider' }),
)

export type PositionSolverProvider = v.InferOutput<typeof PositionSolverProviderSchema>

export const PositionSolverVersionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
  v.metadata({ ref: 'PositionSolverVersion' }),
)

export type PositionSolverVersion = v.InferOutput<typeof PositionSolverVersionSchema>

export const ISODateTimeStringSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([\+-]?\d{4}(?!\d{2}\b))((-?)((0[1-9]|1[0-2])(\3([12]\d|0[1-9]|3[01]))?|W([0-4]\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\d|[12]\d{2}|3([0-5]\d|6[1-6])))([T\s]((([01]\d|2[0-3])((:?)[0-5]\d)?|24\:?00)([\.,]\d+(?!:))?)?(\17[0-5]\d([\.,]\d+)?)?([zZ]|([\+-])([01]\d|2[0-3]):?([0-5]\d)?)?)?)?$/,
    ),
  ),
  v.metadata({ ref: 'ISODateTimeString' }),
)

export type ISODateTimeString = v.InferOutput<typeof ISODateTimeStringSchema>

export const GetPositionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Position: v.intersect([
          PositionCoordinateSchema,
          v.pipe(v.any(), v.description('The position information of the resource.')),
        ]),
        Accuracy: v.intersect([
          AccuracySchema,
          v.pipe(
            v.any(),
            v.description(
              'The accuracy of the estimated position in meters. An empty value indicates that no position data is available. A value of ‘0.0’ value indicates that position data is available. This data corresponds to the position information that you specified instead of the position computed by solver.',
            ),
          ),
        ]),
        SolverType: v.intersect([
          PositionSolverTypeSchema,
          v.pipe(
            v.any(),
            v.description('The type of solver used to identify the position of the resource.'),
          ),
        ]),
        SolverProvider: v.intersect([
          PositionSolverProviderSchema,
          v.pipe(v.any(), v.description('The vendor of the positioning solver.')),
        ]),
        SolverVersion: v.intersect([
          PositionSolverVersionSchema,
          v.pipe(v.any(), v.description('The version of the positioning solver.')),
        ]),
        Timestamp: v.intersect([
          ISODateTimeStringSchema,
          v.pipe(
            v.any(),
            v.description("The timestamp at which the device's position was determined."),
          ),
        ]),
      }),
    ),
    v.description('This operation is no longer supported.'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'GetPositionResponse' }),
)

export type GetPositionResponse = v.InferOutput<typeof GetPositionResponseSchema>

export const PositionConfigurationStatusSchema = v.pipe(
  v.picklist(['Enabled', 'Disabled']),
  v.metadata({ ref: 'PositionConfigurationStatus' }),
)

export type PositionConfigurationStatus = v.InferOutput<typeof PositionConfigurationStatusSchema>

export const PositionConfigurationFecSchema = v.pipe(
  v.picklist(['ROSE', 'NONE']),
  v.metadata({ ref: 'PositionConfigurationFec' }),
)

export type PositionConfigurationFec = v.InferOutput<typeof PositionConfigurationFecSchema>

export const SemtechGnssDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Provider: v.intersect([
          PositionSolverProviderSchema,
          v.pipe(v.any(), v.description('The vendor of the solver object.')),
        ]),
        Type: v.intersect([
          PositionSolverTypeSchema,
          v.pipe(v.any(), v.description('The type of positioning solver used.')),
        ]),
        Status: v.intersect([
          PositionConfigurationStatusSchema,
          v.pipe(v.any(), v.description('The status indicating whether the solver is enabled.')),
        ]),
        Fec: v.intersect([
          PositionConfigurationFecSchema,
          v.pipe(v.any(), v.description('Whether forward error correction is enabled.')),
        ]),
      }),
    ),
    v.description('Details of the Semtech GNSS solver object.'),
  ),
  v.metadata({ ref: 'SemtechGnssDetail' }),
)

export type SemtechGnssDetail = v.InferOutput<typeof SemtechGnssDetailSchema>

export const PositionSolverDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SemtechGnss: v.intersect([
          SemtechGnssDetailSchema,
          v.pipe(v.any(), v.description('The Semtech GNSS solver object details.')),
        ]),
      }),
    ),
    v.description('The wrapper for position solver details.'),
  ),
  v.metadata({ ref: 'PositionSolverDetails' }),
)

export type PositionSolverDetails = v.InferOutput<typeof PositionSolverDetailsSchema>

export const GetPositionConfigurationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Solvers: v.intersect([
          PositionSolverDetailsSchema,
          v.pipe(
            v.any(),
            v.description('The wrapper for the solver configuration details object.'),
          ),
        ]),
        Destination: v.intersect([
          DestinationNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
            ),
          ),
        ]),
      }),
    ),
    v.description('This operation is no longer supported.'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'GetPositionConfigurationResponse' }),
)

export type GetPositionConfigurationResponse = v.InferOutput<
  typeof GetPositionConfigurationResponseSchema
>

export const GeoJsonPayloadSchema = v.pipe(v.string(), v.metadata({ ref: 'GeoJsonPayload' }))

export type GeoJsonPayload = v.InferOutput<typeof GeoJsonPayloadSchema>

export const GetPositionEstimateResponseSchema = v.pipe(
  v.partial(
    v.object({
      GeoJsonPayload: v.intersect([
        GeoJsonPayloadSchema,
        v.pipe(
          v.any(),
          v.description(
            'The position information of the resource, displayed as a JSON payload. The payload uses the GeoJSON format, which a format that\'s used to encode geographic data structures. For more information, see <a href="https://geojson.org/">GeoJSON</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetPositionEstimateResponse' }),
)

export type GetPositionEstimateResponse = v.InferOutput<typeof GetPositionEstimateResponseSchema>

export const MacAddressSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/),
    v.minCodePoints(12),
    v.maxCodePoints(17),
  ),
  v.metadata({ ref: 'MacAddress' }),
)

export type MacAddress = v.InferOutput<typeof MacAddressSchema>

export const RSSSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-128), v.maxValue(0)),
  v.metadata({ ref: 'RSS' }),
)

export type RSS = v.InferOutput<typeof RSSSchema>

export const WiFiAccessPointSchema = v.pipe(
  v.pipe(
    v.object({
      MacAddress: v.intersect([
        MacAddressSchema,
        v.pipe(v.any(), v.description('Wi-Fi MAC Address.')),
      ]),
      Rss: v.intersect([
        RSSSchema,
        v.pipe(
          v.any(),
          v.description('Received signal strength (dBm) of the WLAN measurement data.'),
        ),
      ]),
    }),
    v.description('Wi-Fi access point.'),
  ),
  v.metadata({ ref: 'WiFiAccessPoint' }),
)

export type WiFiAccessPoint = v.InferOutput<typeof WiFiAccessPointSchema>

export const MCCSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(999)),
  v.metadata({ ref: 'MCC' }),
)

export type MCC = v.InferOutput<typeof MCCSchema>

export const MNCSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
  v.metadata({ ref: 'MNC' }),
)

export type MNC = v.InferOutput<typeof MNCSchema>

export const LACSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
  v.metadata({ ref: 'LAC' }),
)

export type LAC = v.InferOutput<typeof LACSchema>

export const GeranCidSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
  v.metadata({ ref: 'GeranCid' }),
)

export type GeranCid = v.InferOutput<typeof GeranCidSchema>

export const BSICSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(63)),
  v.metadata({ ref: 'BSIC' }),
)

export type BSIC = v.InferOutput<typeof BSICSchema>

export const BCCHSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1023)),
  v.metadata({ ref: 'BCCH' }),
)

export type BCCH = v.InferOutput<typeof BCCHSchema>

export const GsmLocalIdSchema = v.pipe(
  v.pipe(
    v.object({
      Bsic: v.intersect([
        BSICSchema,
        v.pipe(v.any(), v.description('GSM base station identity code (BSIC).')),
      ]),
      Bcch: v.intersect([
        BCCHSchema,
        v.pipe(v.any(), v.description('GSM broadcast control channel.')),
      ]),
    }),
    v.description(
      'GSM local ID information, which corresponds to the local identification parameters of a GSM cell.',
    ),
  ),
  v.metadata({ ref: 'GsmLocalId' }),
)

export type GsmLocalId = v.InferOutput<typeof GsmLocalIdSchema>

export const GsmTimingAdvanceSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(63)),
  v.metadata({ ref: 'GsmTimingAdvance' }),
)

export type GsmTimingAdvance = v.InferOutput<typeof GsmTimingAdvanceSchema>

export const RxLevelSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-110), v.maxValue(-25)),
  v.metadata({ ref: 'RxLevel' }),
)

export type RxLevel = v.InferOutput<typeof RxLevelSchema>

export const GlobalIdentitySchema = v.pipe(
  v.pipe(
    v.object({
      Lac: v.intersect([
        LACSchema,
        v.pipe(v.any(), v.description('Location area code of the global identity.')),
      ]),
      GeranCid: v.intersect([
        GeranCidSchema,
        v.pipe(
          v.any(),
          v.description('GERAN (GSM EDGE Radio Access Network) cell global identifier.'),
        ),
      ]),
    }),
    v.description('Global identity information.'),
  ),
  v.metadata({ ref: 'GlobalIdentity' }),
)

export type GlobalIdentity = v.InferOutput<typeof GlobalIdentitySchema>

export const GsmNmrObjSchema = v.pipe(
  v.pipe(
    v.object({
      Bsic: v.intersect([
        BSICSchema,
        v.pipe(v.any(), v.description('GSM base station identity code (BSIC).')),
      ]),
      Bcch: v.intersect([
        BCCHSchema,
        v.pipe(v.any(), v.description('GSM broadcast control channel.')),
      ]),
      RxLevel: v.optional(
        v.intersect([
          RxLevelSchema,
          v.pipe(
            v.any(),
            v.description(
              'Rx level, which is the received signal power, measured in dBm (decibel-milliwatts).',
            ),
          ),
        ]),
      ),
      GlobalIdentity: v.optional(
        v.intersect([
          GlobalIdentitySchema,
          v.pipe(v.any(), v.description('Global identity information of the GSM object.')),
        ]),
      ),
    }),
    v.description('GSM object for network measurement reports.'),
  ),
  v.metadata({ ref: 'GsmNmrObj' }),
)

export type GsmNmrObj = v.InferOutput<typeof GsmNmrObjSchema>

export const GsmNmrListSchema = v.pipe(
  v.pipe(v.array(GsmNmrObjSchema), v.minLength(1), v.maxLength(32)),
  v.metadata({ ref: 'GsmNmrList' }),
)

export type GsmNmrList = v.InferOutput<typeof GsmNmrListSchema>

export const GsmObjSchema = v.pipe(
  v.pipe(
    v.object({
      Mcc: v.intersect([MCCSchema, v.pipe(v.any(), v.description('Mobile Country Code.'))]),
      Mnc: v.intersect([MNCSchema, v.pipe(v.any(), v.description('Mobile Network Code.'))]),
      Lac: v.intersect([LACSchema, v.pipe(v.any(), v.description('Location area code.'))]),
      GeranCid: v.intersect([
        GeranCidSchema,
        v.pipe(
          v.any(),
          v.description('GERAN (GSM EDGE Radio Access Network) Cell Global Identifier.'),
        ),
      ]),
      GsmLocalId: v.optional(
        v.intersect([
          GsmLocalIdSchema,
          v.pipe(v.any(), v.description('GSM local identification (local ID) information.')),
        ]),
      ),
      GsmTimingAdvance: v.optional(
        v.intersect([
          GsmTimingAdvanceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Timing advance value, which corresponds to the length of time a signal takes to reach the base station from a mobile phone.',
            ),
          ),
        ]),
      ),
      RxLevel: v.optional(
        v.intersect([
          RxLevelSchema,
          v.pipe(
            v.any(),
            v.description(
              'Rx level, which is the received signal power, measured in dBm (decibel-milliwatts).',
            ),
          ),
        ]),
      ),
      GsmNmr: v.optional(
        v.intersect([
          GsmNmrListSchema,
          v.pipe(v.any(), v.description('GSM object for network measurement reports.')),
        ]),
      ),
    }),
    v.description('GSM object.'),
  ),
  v.metadata({ ref: 'GsmObj' }),
)

export type GsmObj = v.InferOutput<typeof GsmObjSchema>

export const GsmListSchema = v.pipe(
  v.pipe(v.array(GsmObjSchema), v.minLength(1), v.maxLength(16)),
  v.metadata({ ref: 'GsmList' }),
)

export type GsmList = v.InferOutput<typeof GsmListSchema>

export const UtranCidSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(268435455)),
  v.metadata({ ref: 'UtranCid' }),
)

export type UtranCid = v.InferOutput<typeof UtranCidSchema>

export const UARFCNDLSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(16383)),
  v.metadata({ ref: 'UARFCNDL' }),
)

export type UARFCNDL = v.InferOutput<typeof UARFCNDLSchema>

export const PSCSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(511)),
  v.metadata({ ref: 'PSC' }),
)

export type PSC = v.InferOutput<typeof PSCSchema>

export const WcdmaLocalIdSchema = v.pipe(
  v.pipe(
    v.object({
      Uarfcndl: v.intersect([
        UARFCNDLSchema,
        v.pipe(v.any(), v.description('WCDMA UTRA Absolute RF Channel Number downlink.')),
      ]),
      Psc: v.intersect([PSCSchema, v.pipe(v.any(), v.description('Primary Scrambling Code.'))]),
    }),
    v.description('WCDMA local identification (local ID) information.'),
  ),
  v.metadata({ ref: 'WcdmaLocalId' }),
)

export type WcdmaLocalId = v.InferOutput<typeof WcdmaLocalIdSchema>

export const RSCPSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-120), v.maxValue(-25)),
  v.metadata({ ref: 'RSCP' }),
)

export type RSCP = v.InferOutput<typeof RSCPSchema>

export const PathLossSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(46), v.maxValue(158)),
  v.metadata({ ref: 'PathLoss' }),
)

export type PathLoss = v.InferOutput<typeof PathLossSchema>

export const WcdmaNmrObjSchema = v.pipe(
  v.pipe(
    v.object({
      Uarfcndl: v.intersect([
        UARFCNDLSchema,
        v.pipe(v.any(), v.description('WCDMA UTRA Absolute RF Channel Number downlink.')),
      ]),
      Psc: v.intersect([PSCSchema, v.pipe(v.any(), v.description('Primary Scrambling Code.'))]),
      UtranCid: v.intersect([
        UtranCidSchema,
        v.pipe(
          v.any(),
          v.description('UTRAN (UMTS Terrestrial Radio Access Network) Cell Global Identifier.'),
        ),
      ]),
      Rscp: v.optional(
        v.intersect([
          RSCPSchema,
          v.pipe(v.any(), v.description('Received Signal Code Power (signal power) (dBm)')),
        ]),
      ),
      PathLoss: v.optional(
        v.intersect([
          PathLossSchema,
          v.pipe(
            v.any(),
            v.description(
              'Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as it propagates through space.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Network Measurement Reports.'),
  ),
  v.metadata({ ref: 'WcdmaNmrObj' }),
)

export type WcdmaNmrObj = v.InferOutput<typeof WcdmaNmrObjSchema>

export const WcdmaNmrListSchema = v.pipe(
  v.pipe(v.array(WcdmaNmrObjSchema), v.minLength(1), v.maxLength(32)),
  v.metadata({ ref: 'WcdmaNmrList' }),
)

export type WcdmaNmrList = v.InferOutput<typeof WcdmaNmrListSchema>

export const WcdmaObjSchema = v.pipe(
  v.pipe(
    v.object({
      Mcc: v.intersect([MCCSchema, v.pipe(v.any(), v.description('Mobile Country Code.'))]),
      Mnc: v.intersect([MNCSchema, v.pipe(v.any(), v.description('Mobile Network Code.'))]),
      Lac: v.optional(
        v.intersect([LACSchema, v.pipe(v.any(), v.description('Location Area Code.'))]),
      ),
      UtranCid: v.intersect([
        UtranCidSchema,
        v.pipe(
          v.any(),
          v.description('UTRAN (UMTS Terrestrial Radio Access Network) Cell Global Identifier.'),
        ),
      ]),
      WcdmaLocalId: v.optional(
        v.intersect([
          WcdmaLocalIdSchema,
          v.pipe(v.any(), v.description('WCDMA local ID information.')),
        ]),
      ),
      Rscp: v.optional(
        v.intersect([
          RSCPSchema,
          v.pipe(v.any(), v.description('Received Signal Code Power (signal power) (dBm).')),
        ]),
      ),
      PathLoss: v.optional(
        v.intersect([
          PathLossSchema,
          v.pipe(
            v.any(),
            v.description(
              'Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as it propagates through space.',
            ),
          ),
        ]),
      ),
      WcdmaNmr: v.optional(
        v.intersect([
          WcdmaNmrListSchema,
          v.pipe(v.any(), v.description('WCDMA object for network measurement reports.')),
        ]),
      ),
    }),
    v.description('WCDMA.'),
  ),
  v.metadata({ ref: 'WcdmaObj' }),
)

export type WcdmaObj = v.InferOutput<typeof WcdmaObjSchema>

export const WcdmaListSchema = v.pipe(
  v.pipe(v.array(WcdmaObjSchema), v.minLength(1), v.maxLength(16)),
  v.metadata({ ref: 'WcdmaList' }),
)

export type WcdmaList = v.InferOutput<typeof WcdmaListSchema>

export const UARFCNSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(16383)),
  v.metadata({ ref: 'UARFCN' }),
)

export type UARFCN = v.InferOutput<typeof UARFCNSchema>

export const CellParamsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(127)),
  v.metadata({ ref: 'CellParams' }),
)

export type CellParams = v.InferOutput<typeof CellParamsSchema>

export const TdscdmaLocalIdSchema = v.pipe(
  v.pipe(
    v.object({
      Uarfcn: v.intersect([
        UARFCNSchema,
        v.pipe(
          v.any(),
          v.description(
            'TD-SCDMA UTRA (Universal Terrestrial Radio Access Network) absolute RF channel number (UARFCN).',
          ),
        ),
      ]),
      CellParams: v.intersect([
        CellParamsSchema,
        v.pipe(v.any(), v.description('Cell parameters for TD-SCDMA.')),
      ]),
    }),
    v.description('TD-SCDMA local identification (local Id) information.'),
  ),
  v.metadata({ ref: 'TdscdmaLocalId' }),
)

export type TdscdmaLocalId = v.InferOutput<typeof TdscdmaLocalIdSchema>

export const TdscdmaTimingAdvanceSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1530)),
  v.metadata({ ref: 'TdscdmaTimingAdvance' }),
)

export type TdscdmaTimingAdvance = v.InferOutput<typeof TdscdmaTimingAdvanceSchema>

export const TdscdmaNmrObjSchema = v.pipe(
  v.pipe(
    v.object({
      Uarfcn: v.intersect([
        UARFCNSchema,
        v.pipe(
          v.any(),
          v.description(
            'TD-SCDMA UTRA (Universal Terrestrial Radio Access Network) absolute RF channel number.',
          ),
        ),
      ]),
      CellParams: v.intersect([
        CellParamsSchema,
        v.pipe(
          v.any(),
          v.description('Cell parameters for TD-SCDMA network measurement reports object.'),
        ),
      ]),
      UtranCid: v.optional(
        v.intersect([
          UtranCidSchema,
          v.pipe(
            v.any(),
            v.description('UTRAN (UMTS Terrestrial Radio Access Network) cell global identifier.'),
          ),
        ]),
      ),
      Rscp: v.optional(
        v.intersect([
          RSCPSchema,
          v.pipe(
            v.any(),
            v.description(
              'Code power of the received signal, measured in decibel-milliwatts (dBm).',
            ),
          ),
        ]),
      ),
      PathLoss: v.optional(
        v.intersect([
          PathLossSchema,
          v.pipe(
            v.any(),
            v.description(
              'Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as it propagates through space.',
            ),
          ),
        ]),
      ),
    }),
    v.description('TD-SCDMA object for network measurement reports.'),
  ),
  v.metadata({ ref: 'TdscdmaNmrObj' }),
)

export type TdscdmaNmrObj = v.InferOutput<typeof TdscdmaNmrObjSchema>

export const TdscdmaNmrListSchema = v.pipe(
  v.pipe(v.array(TdscdmaNmrObjSchema), v.minLength(1), v.maxLength(32)),
  v.metadata({ ref: 'TdscdmaNmrList' }),
)

export type TdscdmaNmrList = v.InferOutput<typeof TdscdmaNmrListSchema>

export const TdscdmaObjSchema = v.pipe(
  v.pipe(
    v.object({
      Mcc: v.intersect([MCCSchema, v.pipe(v.any(), v.description('Mobile Country Code.'))]),
      Mnc: v.intersect([MNCSchema, v.pipe(v.any(), v.description('Mobile Network Code.'))]),
      Lac: v.optional(
        v.intersect([LACSchema, v.pipe(v.any(), v.description('Location Area Code.'))]),
      ),
      UtranCid: v.intersect([
        UtranCidSchema,
        v.pipe(
          v.any(),
          v.description('UTRAN (UMTS Terrestrial Radio Access Network) Cell Global Identifier.'),
        ),
      ]),
      TdscdmaLocalId: v.optional(
        v.intersect([
          TdscdmaLocalIdSchema,
          v.pipe(v.any(), v.description('TD-SCDMA local identification (local ID) information.')),
        ]),
      ),
      TdscdmaTimingAdvance: v.optional(
        v.intersect([
          TdscdmaTimingAdvanceSchema,
          v.pipe(v.any(), v.description('TD-SCDMA Timing advance.')),
        ]),
      ),
      Rscp: v.optional(
        v.intersect([
          RSCPSchema,
          v.pipe(
            v.any(),
            v.description(
              'Signal power of the received signal (Received Signal Code Power), measured in decibel-milliwatts (dBm).',
            ),
          ),
        ]),
      ),
      PathLoss: v.optional(
        v.intersect([
          PathLossSchema,
          v.pipe(
            v.any(),
            v.description(
              'Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as it propagates through space.',
            ),
          ),
        ]),
      ),
      TdscdmaNmr: v.optional(
        v.intersect([
          TdscdmaNmrListSchema,
          v.pipe(v.any(), v.description('TD-SCDMA object for network measurement reports.')),
        ]),
      ),
    }),
    v.description('TD-SCDMA object.'),
  ),
  v.metadata({ ref: 'TdscdmaObj' }),
)

export type TdscdmaObj = v.InferOutput<typeof TdscdmaObjSchema>

export const TdscdmaListSchema = v.pipe(
  v.pipe(v.array(TdscdmaObjSchema), v.minLength(1), v.maxLength(16)),
  v.metadata({ ref: 'TdscdmaList' }),
)

export type TdscdmaList = v.InferOutput<typeof TdscdmaListSchema>

export const EutranCidSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(268435455)),
  v.metadata({ ref: 'EutranCid' }),
)

export type EutranCid = v.InferOutput<typeof EutranCidSchema>

export const TACSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
  v.metadata({ ref: 'TAC' }),
)

export type TAC = v.InferOutput<typeof TACSchema>

export const PCISchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(503)),
  v.metadata({ ref: 'PCI' }),
)

export type PCI = v.InferOutput<typeof PCISchema>

export const EARFCNSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(262143)),
  v.metadata({ ref: 'EARFCN' }),
)

export type EARFCN = v.InferOutput<typeof EARFCNSchema>

export const LteLocalIdSchema = v.pipe(
  v.pipe(
    v.object({
      Pci: v.intersect([PCISchema, v.pipe(v.any(), v.description('Physical cell ID.'))]),
      Earfcn: v.intersect([
        EARFCNSchema,
        v.pipe(
          v.any(),
          v.description(
            'Evolved universal terrestrial radio access (E-UTRA) absolute radio frequency channel number (FCN).',
          ),
        ),
      ]),
    }),
    v.description('LTE local identification (local ID) information.'),
  ),
  v.metadata({ ref: 'LteLocalId' }),
)

export type LteLocalId = v.InferOutput<typeof LteLocalIdSchema>

export const LteTimingAdvanceSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1282)),
  v.metadata({ ref: 'LteTimingAdvance' }),
)

export type LteTimingAdvance = v.InferOutput<typeof LteTimingAdvanceSchema>

export const RSRPSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-140), v.maxValue(-44)),
  v.metadata({ ref: 'RSRP' }),
)

export type RSRP = v.InferOutput<typeof RSRPSchema>

export const RSRQSchema = v.pipe(
  v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
    v.minValue(-19.5),
    v.maxValue(-3),
  ),
  v.metadata({ ref: 'RSRQ' }),
)

export type RSRQ = v.InferOutput<typeof RSRQSchema>

export const NRCapableSchema = v.pipe(v.boolean(), v.metadata({ ref: 'NRCapable' }))

export type NRCapable = v.InferOutput<typeof NRCapableSchema>

export const LteNmrObjSchema = v.pipe(
  v.pipe(
    v.object({
      Pci: v.intersect([PCISchema, v.pipe(v.any(), v.description('Physical cell ID.'))]),
      Earfcn: v.intersect([
        EARFCNSchema,
        v.pipe(
          v.any(),
          v.description(
            'E-UTRA (Evolved universal terrestrial Radio Access) absolute radio frequency channel Number (EARFCN).',
          ),
        ),
      ]),
      EutranCid: v.intersect([
        EutranCidSchema,
        v.pipe(
          v.any(),
          v.description(
            'E-UTRAN (Evolved Universal Terrestrial Radio Access Network) cell global identifier (EUTRANCID).',
          ),
        ),
      ]),
      Rsrp: v.optional(
        v.intersect([
          RSRPSchema,
          v.pipe(
            v.any(),
            v.description(
              'Signal power of the reference signal received, measured in dBm (decibel-milliwatts).',
            ),
          ),
        ]),
      ),
      Rsrq: v.optional(
        v.intersect([
          RSRQSchema,
          v.pipe(
            v.any(),
            v.description(
              'Signal quality of the reference Signal received, measured in decibels (dB).',
            ),
          ),
        ]),
      ),
    }),
    v.description('LTE object for network measurement reports.'),
  ),
  v.metadata({ ref: 'LteNmrObj' }),
)

export type LteNmrObj = v.InferOutput<typeof LteNmrObjSchema>

export const LteNmrListSchema = v.pipe(
  v.pipe(v.array(LteNmrObjSchema), v.minLength(1), v.maxLength(32)),
  v.metadata({ ref: 'LteNmrList' }),
)

export type LteNmrList = v.InferOutput<typeof LteNmrListSchema>

export const LteObjSchema = v.pipe(
  v.pipe(
    v.object({
      Mcc: v.intersect([MCCSchema, v.pipe(v.any(), v.description('Mobile Country Code.'))]),
      Mnc: v.intersect([MNCSchema, v.pipe(v.any(), v.description('Mobile Network Code.'))]),
      EutranCid: v.intersect([
        EutranCidSchema,
        v.pipe(
          v.any(),
          v.description(
            'E-UTRAN (Evolved Universal Terrestrial Radio Access Network) Cell Global Identifier.',
          ),
        ),
      ]),
      Tac: v.optional(
        v.intersect([TACSchema, v.pipe(v.any(), v.description('LTE tracking area code.'))]),
      ),
      LteLocalId: v.optional(
        v.intersect([
          LteLocalIdSchema,
          v.pipe(v.any(), v.description('LTE local identification (local ID) information.')),
        ]),
      ),
      LteTimingAdvance: v.optional(
        v.intersect([
          LteTimingAdvanceSchema,
          v.pipe(v.any(), v.description('LTE timing advance.')),
        ]),
      ),
      Rsrp: v.optional(
        v.intersect([
          RSRPSchema,
          v.pipe(
            v.any(),
            v.description(
              'Signal power of the reference signal received, measured in dBm (decibel-milliwatts).',
            ),
          ),
        ]),
      ),
      Rsrq: v.optional(
        v.intersect([
          RSRQSchema,
          v.pipe(
            v.any(),
            v.description(
              'Signal quality of the reference Signal received, measured in decibels (dB).',
            ),
          ),
        ]),
      ),
      NrCapable: v.optional(
        v.intersect([
          NRCapableSchema,
          v.pipe(
            v.any(),
            v.description(
              'Parameter that determines whether the LTE object is capable of supporting NR (new radio).',
            ),
          ),
        ]),
      ),
      LteNmr: v.optional(
        v.intersect([
          LteNmrListSchema,
          v.pipe(v.any(), v.description('LTE object for network measurement reports.')),
        ]),
      ),
    }),
    v.description('LTE object.'),
  ),
  v.metadata({ ref: 'LteObj' }),
)

export type LteObj = v.InferOutput<typeof LteObjSchema>

export const LteListSchema = v.pipe(
  v.pipe(v.array(LteObjSchema), v.minLength(1), v.maxLength(16)),
  v.metadata({ ref: 'LteList' }),
)

export type LteList = v.InferOutput<typeof LteListSchema>

export const SystemIdSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767)),
  v.metadata({ ref: 'SystemId' }),
)

export type SystemId = v.InferOutput<typeof SystemIdSchema>

export const NetworkIdSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
  v.metadata({ ref: 'NetworkId' }),
)

export type NetworkId = v.InferOutput<typeof NetworkIdSchema>

export const BaseStationIdSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
  v.metadata({ ref: 'BaseStationId' }),
)

export type BaseStationId = v.InferOutput<typeof BaseStationIdSchema>

export const RegistrationZoneSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4095)),
  v.metadata({ ref: 'RegistrationZone' }),
)

export type RegistrationZone = v.InferOutput<typeof RegistrationZoneSchema>

export const PnOffsetSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(511)),
  v.metadata({ ref: 'PnOffset' }),
)

export type PnOffset = v.InferOutput<typeof PnOffsetSchema>

export const CdmaChannelSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4095)),
  v.metadata({ ref: 'CdmaChannel' }),
)

export type CdmaChannel = v.InferOutput<typeof CdmaChannelSchema>

export const CdmaLocalIdSchema = v.pipe(
  v.pipe(
    v.object({
      PnOffset: v.intersect([
        PnOffsetSchema,
        v.pipe(
          v.any(),
          v.description(
            'Pseudo-noise offset, which is a characteristic of the signal from a cell on a radio tower.',
          ),
        ),
      ]),
      CdmaChannel: v.intersect([
        CdmaChannelSchema,
        v.pipe(v.any(), v.description('CDMA channel information.')),
      ]),
    }),
    v.description(
      'CDMA local ID information, which corresponds to the local identification parameters of a CDMA cell.',
    ),
  ),
  v.metadata({ ref: 'CdmaLocalId' }),
)

export type CdmaLocalId = v.InferOutput<typeof CdmaLocalIdSchema>

export const PilotPowerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-142), v.maxValue(-49)),
  v.metadata({ ref: 'PilotPower' }),
)

export type PilotPower = v.InferOutput<typeof PilotPowerSchema>

export const BaseLatSchema = v.pipe(
  v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
    v.minValue(-90),
    v.maxValue(90),
  ),
  v.metadata({ ref: 'BaseLat' }),
)

export type BaseLat = v.InferOutput<typeof BaseLatSchema>

export const BaseLngSchema = v.pipe(
  v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
    v.minValue(-180),
    v.maxValue(180),
  ),
  v.metadata({ ref: 'BaseLng' }),
)

export type BaseLng = v.InferOutput<typeof BaseLngSchema>

export const CdmaNmrObjSchema = v.pipe(
  v.pipe(
    v.object({
      PnOffset: v.intersect([
        PnOffsetSchema,
        v.pipe(
          v.any(),
          v.description(
            'Pseudo-noise offset, which is a characteristic of the signal from a cell on a radio tower.',
          ),
        ),
      ]),
      CdmaChannel: v.intersect([
        CdmaChannelSchema,
        v.pipe(v.any(), v.description('CDMA channel information.')),
      ]),
      PilotPower: v.optional(
        v.intersect([
          PilotPowerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Transmit power level of the pilot signal, measured in dBm (decibel-milliwatts).',
            ),
          ),
        ]),
      ),
      BaseStationId: v.optional(
        v.intersect([
          BaseStationIdSchema,
          v.pipe(v.any(), v.description('CDMA base station ID (BSID).')),
        ]),
      ),
    }),
    v.description('CDMA object for network measurement reports.'),
  ),
  v.metadata({ ref: 'CdmaNmrObj' }),
)

export type CdmaNmrObj = v.InferOutput<typeof CdmaNmrObjSchema>

export const CdmaNmrListSchema = v.pipe(
  v.pipe(v.array(CdmaNmrObjSchema), v.minLength(1), v.maxLength(32)),
  v.metadata({ ref: 'CdmaNmrList' }),
)

export type CdmaNmrList = v.InferOutput<typeof CdmaNmrListSchema>

export const CdmaObjSchema = v.pipe(
  v.pipe(
    v.object({
      SystemId: v.intersect([
        SystemIdSchema,
        v.pipe(v.any(), v.description('CDMA system ID (SID).')),
      ]),
      NetworkId: v.intersect([
        NetworkIdSchema,
        v.pipe(v.any(), v.description('CDMA network ID (NID).')),
      ]),
      BaseStationId: v.intersect([
        BaseStationIdSchema,
        v.pipe(v.any(), v.description('CDMA base station ID (BSID).')),
      ]),
      RegistrationZone: v.optional(
        v.intersect([
          RegistrationZoneSchema,
          v.pipe(v.any(), v.description('CDMA registration zone (RZ).')),
        ]),
      ),
      CdmaLocalId: v.optional(
        v.intersect([
          CdmaLocalIdSchema,
          v.pipe(v.any(), v.description('CDMA local identification (local ID) parameters.')),
        ]),
      ),
      PilotPower: v.optional(
        v.intersect([
          PilotPowerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Transmit power level of the pilot signal, measured in dBm (decibel-milliwatts).',
            ),
          ),
        ]),
      ),
      BaseLat: v.optional(
        v.intersect([
          BaseLatSchema,
          v.pipe(v.any(), v.description('CDMA base station latitude in degrees.')),
        ]),
      ),
      BaseLng: v.optional(
        v.intersect([
          BaseLngSchema,
          v.pipe(v.any(), v.description('CDMA base station longitude in degrees.')),
        ]),
      ),
      CdmaNmr: v.optional(
        v.intersect([
          CdmaNmrListSchema,
          v.pipe(v.any(), v.description('CDMA network measurement reports.')),
        ]),
      ),
    }),
    v.description('CDMA (Code-division multiple access) object.'),
  ),
  v.metadata({ ref: 'CdmaObj' }),
)

export type CdmaObj = v.InferOutput<typeof CdmaObjSchema>

export const CdmaListSchema = v.pipe(
  v.pipe(v.array(CdmaObjSchema), v.minLength(1), v.maxLength(16)),
  v.metadata({ ref: 'CdmaList' }),
)

export type CdmaList = v.InferOutput<typeof CdmaListSchema>

export const IPAddressSchema = v.pipe(v.string(), v.metadata({ ref: 'IPAddress' }))

export type IPAddress = v.InferOutput<typeof IPAddressSchema>

export const GnssNavSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2048)),
  v.metadata({ ref: 'GnssNav' }),
)

export type GnssNav = v.InferOutput<typeof GnssNavSchema>

export const GPSTSchema = v.pipe(
  v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  v.metadata({ ref: 'GPST' }),
)

export type GPST = v.InferOutput<typeof GPSTSchema>

export const CaptureTimeAccuracySchema = v.pipe(
  v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  v.metadata({ ref: 'CaptureTimeAccuracy' }),
)

export type CaptureTimeAccuracy = v.InferOutput<typeof CaptureTimeAccuracySchema>

export const CoordinateSchema = v.pipe(
  v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  v.metadata({ ref: 'Coordinate' }),
)

export type Coordinate = v.InferOutput<typeof CoordinateSchema>

export const AssistPositionSchema = v.pipe(
  v.pipe(v.array(CoordinateSchema), v.length(2)),
  v.metadata({ ref: 'AssistPosition' }),
)

export type AssistPosition = v.InferOutput<typeof AssistPositionSchema>

export const Use2DSolverSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Use2DSolver' }))

export type Use2DSolver = v.InferOutput<typeof Use2DSolverSchema>

export const SidewalkEventNotificationConfigurationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AmazonIdEventTopic: v.intersect([
          EventNotificationTopicStatusSchema,
          v.pipe(
            v.any(),
            v.description('Denotes whether the Amazon ID event topic is enabled or disabled.'),
          ),
        ]),
      }),
    ),
    v.description(
      ' <code>SidewalkEventNotificationConfigurations</code> object, which is the event configuration object for Sidewalk-related event topics.',
    ),
  ),
  v.metadata({ ref: 'SidewalkEventNotificationConfigurations' }),
)

export type SidewalkEventNotificationConfigurations = v.InferOutput<
  typeof SidewalkEventNotificationConfigurationsSchema
>

export const DeviceRegistrationStateEventConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Sidewalk: v.intersect([
          SidewalkEventNotificationConfigurationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Device registration state event configuration object for enabling or disabling Sidewalk related event topics.',
            ),
          ),
        ]),
        WirelessDeviceIdEventTopic: v.intersect([
          EventNotificationTopicStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Denotes whether the wireless device ID device registration state event topic is enabled or disabled.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Device registration state event configuration object for enabling and disabling relevant topics.',
    ),
  ),
  v.metadata({ ref: 'DeviceRegistrationStateEventConfiguration' }),
)

export type DeviceRegistrationStateEventConfiguration = v.InferOutput<
  typeof DeviceRegistrationStateEventConfigurationSchema
>

export const ProximityEventConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Sidewalk: v.intersect([
          SidewalkEventNotificationConfigurationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Proximity event configuration object for enabling or disabling Sidewalk related event topics.',
            ),
          ),
        ]),
        WirelessDeviceIdEventTopic: v.intersect([
          EventNotificationTopicStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Denotes whether the wireless device ID proximity event topic is enabled or disabled.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Proximity event configuration object for enabling and disabling relevant topics.',
    ),
  ),
  v.metadata({ ref: 'ProximityEventConfiguration' }),
)

export type ProximityEventConfiguration = v.InferOutput<typeof ProximityEventConfigurationSchema>

export const LoRaWANJoinEventNotificationConfigurationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DevEuiEventTopic: v.intersect([
          EventNotificationTopicStatusSchema,
          v.pipe(
            v.any(),
            v.description('Denotes whether the Dev EUI join event topic is enabled or disabled.'),
          ),
        ]),
      }),
    ),
    v.description('Object for LoRaWAN join resource type event configuration.'),
  ),
  v.metadata({ ref: 'LoRaWANJoinEventNotificationConfigurations' }),
)

export type LoRaWANJoinEventNotificationConfigurations = v.InferOutput<
  typeof LoRaWANJoinEventNotificationConfigurationsSchema
>

export const JoinEventConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LoRaWAN: v.intersect([
          LoRaWANJoinEventNotificationConfigurationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Join event configuration object for enabling or disabling LoRaWAN related event topics.',
            ),
          ),
        ]),
        WirelessDeviceIdEventTopic: v.intersect([
          EventNotificationTopicStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Denotes whether the wireless device ID join event topic is enabled or disabled.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Join event configuration object for enabling or disabling topic.'),
  ),
  v.metadata({ ref: 'JoinEventConfiguration' }),
)

export type JoinEventConfiguration = v.InferOutput<typeof JoinEventConfigurationSchema>

export const LoRaWANConnectionStatusEventNotificationConfigurationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GatewayEuiEventTopic: v.intersect([
          EventNotificationTopicStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Denotes whether the gateway EUI connection status event topic is enabled or disabled.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Object for LoRaWAN connection status resource type event configuration.'),
  ),
  v.metadata({ ref: 'LoRaWANConnectionStatusEventNotificationConfigurations' }),
)

export type LoRaWANConnectionStatusEventNotificationConfigurations = v.InferOutput<
  typeof LoRaWANConnectionStatusEventNotificationConfigurationsSchema
>

export const ConnectionStatusEventConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LoRaWAN: v.intersect([
          LoRaWANConnectionStatusEventNotificationConfigurationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Connection status event configuration object for enabling or disabling LoRaWAN related event topics.',
            ),
          ),
        ]),
        WirelessGatewayIdEventTopic: v.intersect([
          EventNotificationTopicStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Denotes whether the wireless gateway ID connection status event topic is enabled or disabled.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Connection status event configuration object for enabling or disabling topic.'),
  ),
  v.metadata({ ref: 'ConnectionStatusEventConfiguration' }),
)

export type ConnectionStatusEventConfiguration = v.InferOutput<
  typeof ConnectionStatusEventConfigurationSchema
>

export const MessageDeliveryStatusEventConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Sidewalk: SidewalkEventNotificationConfigurationsSchema,
        WirelessDeviceIdEventTopic: v.intersect([
          EventNotificationTopicStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Denotes whether the wireless device ID message delivery status event topic is enabled or disabled.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Message delivery status event configuration object for enabling and disabling relevant topics.',
    ),
  ),
  v.metadata({ ref: 'MessageDeliveryStatusEventConfiguration' }),
)

export type MessageDeliveryStatusEventConfiguration = v.InferOutput<
  typeof MessageDeliveryStatusEventConfigurationSchema
>

export const GetResourceEventConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      DeviceRegistrationState: v.intersect([
        DeviceRegistrationStateEventConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Event configuration for the device registration state event.'),
        ),
      ]),
      Proximity: v.intersect([
        ProximityEventConfigurationSchema,
        v.pipe(v.any(), v.description('Event configuration for the proximity event.')),
      ]),
      Join: v.intersect([
        JoinEventConfigurationSchema,
        v.pipe(v.any(), v.description('Event configuration for the join event.')),
      ]),
      ConnectionStatus: v.intersect([
        ConnectionStatusEventConfigurationSchema,
        v.pipe(v.any(), v.description('Event configuration for the connection status event.')),
      ]),
      MessageDeliveryStatus: v.intersect([
        MessageDeliveryStatusEventConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Event configuration for the message delivery status event.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetResourceEventConfigurationResponse' }),
)

export type GetResourceEventConfigurationResponse = v.InferOutput<
  typeof GetResourceEventConfigurationResponseSchema
>

export const GetResourceLogLevelResponseSchema = v.pipe(
  v.partial(v.object({ LogLevel: LogLevelSchema })),
  v.metadata({ ref: 'GetResourceLogLevelResponse' }),
)

export type GetResourceLogLevelResponse = v.InferOutput<typeof GetResourceLogLevelResponseSchema>

export const GetResourcePositionResponseSchema = v.pipe(
  v.partial(
    v.object({
      GeoJsonPayload: v.intersect([
        GeoJsonPayloadSchema,
        v.pipe(
          v.any(),
          v.description(
            'The position information of the resource, displayed as a JSON payload. The payload uses the GeoJSON format, which a format that\'s used to encode geographic data structures. For more information, see <a href="https://geojson.org/">GeoJSON</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetResourcePositionResponse' }),
)

export type GetResourcePositionResponse = v.InferOutput<typeof GetResourcePositionResponseSchema>

export const WirelessGatewayServiceTypeSchema = v.pipe(
  v.picklist(['CUPS', 'LNS']),
  v.metadata({ ref: 'WirelessGatewayServiceType' }),
)

export type WirelessGatewayServiceType = v.InferOutput<typeof WirelessGatewayServiceTypeSchema>

export const EndPointSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'EndPoint' }),
)

export type EndPoint = v.InferOutput<typeof EndPointSchema>

export const CertificatePEMSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[^-A-Za-z0-9\+\/=]\|=[^=]\|=\{3,\}$\{1,4096\}/),
    v.minCodePoints(1),
    v.maxCodePoints(4096),
  ),
  v.metadata({ ref: 'CertificatePEM' }),
)

export type CertificatePEM = v.InferOutput<typeof CertificatePEMSchema>

export const GetServiceEndpointResponseSchema = v.pipe(
  v.partial(
    v.object({
      ServiceType: v.intersect([
        WirelessGatewayServiceTypeSchema,
        v.pipe(v.any(), v.description("The endpoint's service type.")),
      ]),
      ServiceEndpoint: v.intersect([
        EndPointSchema,
        v.pipe(v.any(), v.description('The service endpoint value.')),
      ]),
      ServerTrust: v.intersect([
        CertificatePEMSchema,
        v.pipe(v.any(), v.description('The Root CA of the server trust certificate.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetServiceEndpointResponse' }),
)

export type GetServiceEndpointResponse = v.InferOutput<typeof GetServiceEndpointResponseSchema>

export const ServiceProfileNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'ServiceProfileName' }),
)

export type ServiceProfileName = v.InferOutput<typeof ServiceProfileNameSchema>

export const UlRateSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  v.metadata({ ref: 'UlRate' }),
)

export type UlRate = v.InferOutput<typeof UlRateSchema>

export const UlBucketSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  v.metadata({ ref: 'UlBucketSize' }),
)

export type UlBucketSize = v.InferOutput<typeof UlBucketSizeSchema>

export const UlRatePolicySchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'UlRatePolicy' }),
)

export type UlRatePolicy = v.InferOutput<typeof UlRatePolicySchema>

export const DlRateSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  v.metadata({ ref: 'DlRate' }),
)

export type DlRate = v.InferOutput<typeof DlRateSchema>

export const DlBucketSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  v.metadata({ ref: 'DlBucketSize' }),
)

export type DlBucketSize = v.InferOutput<typeof DlBucketSizeSchema>

export const DlRatePolicySchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'DlRatePolicy' }),
)

export type DlRatePolicy = v.InferOutput<typeof DlRatePolicySchema>

export const DevStatusReqFreqSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  v.metadata({ ref: 'DevStatusReqFreq' }),
)

export type DevStatusReqFreq = v.InferOutput<typeof DevStatusReqFreqSchema>

export const ReportDevStatusBatterySchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'ReportDevStatusBattery' }),
)

export type ReportDevStatusBattery = v.InferOutput<typeof ReportDevStatusBatterySchema>

export const ReportDevStatusMarginSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'ReportDevStatusMargin' }),
)

export type ReportDevStatusMargin = v.InferOutput<typeof ReportDevStatusMarginSchema>

export const DrMinSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(15)),
  v.metadata({ ref: 'DrMin' }),
)

export type DrMin = v.InferOutput<typeof DrMinSchema>

export const DrMaxSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(15)),
  v.metadata({ ref: 'DrMax' }),
)

export type DrMax = v.InferOutput<typeof DrMaxSchema>

export const ChannelMaskSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2048)),
  v.metadata({ ref: 'ChannelMask' }),
)

export type ChannelMask = v.InferOutput<typeof ChannelMaskSchema>

export const HrAllowedSchema = v.pipe(v.boolean(), v.metadata({ ref: 'HrAllowed' }))

export type HrAllowed = v.InferOutput<typeof HrAllowedSchema>

export const NwkGeoLocSchema = v.pipe(v.boolean(), v.metadata({ ref: 'NwkGeoLoc' }))

export type NwkGeoLoc = v.InferOutput<typeof NwkGeoLocSchema>

export const TargetPerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
  v.metadata({ ref: 'TargetPer' }),
)

export type TargetPer = v.InferOutput<typeof TargetPerSchema>

export const MinGwDiversitySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MinGwDiversity' }),
)

export type MinGwDiversity = v.InferOutput<typeof MinGwDiversitySchema>

export const LoRaWANGetServiceProfileInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UlRate: v.intersect([UlRateSchema, v.pipe(v.any(), v.description('The ULRate value.'))]),
        UlBucketSize: v.intersect([
          UlBucketSizeSchema,
          v.pipe(v.any(), v.description('The ULBucketSize value.')),
        ]),
        UlRatePolicy: v.intersect([
          UlRatePolicySchema,
          v.pipe(v.any(), v.description('The ULRatePolicy value.')),
        ]),
        DlRate: v.intersect([DlRateSchema, v.pipe(v.any(), v.description('The DLRate value.'))]),
        DlBucketSize: v.intersect([
          DlBucketSizeSchema,
          v.pipe(v.any(), v.description('The DLBucketSize value.')),
        ]),
        DlRatePolicy: v.intersect([
          DlRatePolicySchema,
          v.pipe(v.any(), v.description('The DLRatePolicy value.')),
        ]),
        AddGwMetadata: v.intersect([
          AddGwMetadataSchema,
          v.pipe(v.any(), v.description('The AddGWMetaData value.')),
        ]),
        DevStatusReqFreq: v.intersect([
          DevStatusReqFreqSchema,
          v.pipe(v.any(), v.description('The DevStatusReqFreq value.')),
        ]),
        ReportDevStatusBattery: v.intersect([
          ReportDevStatusBatterySchema,
          v.pipe(v.any(), v.description('The ReportDevStatusBattery value.')),
        ]),
        ReportDevStatusMargin: v.intersect([
          ReportDevStatusMarginSchema,
          v.pipe(v.any(), v.description('The ReportDevStatusMargin value.')),
        ]),
        DrMin: v.intersect([DrMinSchema, v.pipe(v.any(), v.description('The DRMin value.'))]),
        DrMax: v.intersect([DrMaxSchema, v.pipe(v.any(), v.description('The DRMax value.'))]),
        ChannelMask: v.intersect([
          ChannelMaskSchema,
          v.pipe(v.any(), v.description('The ChannelMask value.')),
        ]),
        PrAllowed: v.intersect([
          PrAllowedSchema,
          v.pipe(
            v.any(),
            v.description('The PRAllowed value that describes whether passive roaming is allowed.'),
          ),
        ]),
        HrAllowed: v.intersect([
          HrAllowedSchema,
          v.pipe(
            v.any(),
            v.description(
              'The HRAllowed value that describes whether handover roaming is allowed.',
            ),
          ),
        ]),
        RaAllowed: v.intersect([
          RaAllowedSchema,
          v.pipe(
            v.any(),
            v.description(
              'The RAAllowed value that describes whether roaming activation is allowed.',
            ),
          ),
        ]),
        NwkGeoLoc: v.intersect([
          NwkGeoLocSchema,
          v.pipe(v.any(), v.description('The NwkGeoLoc value.')),
        ]),
        TargetPer: v.intersect([
          TargetPerSchema,
          v.pipe(v.any(), v.description('The TargetPER value.')),
        ]),
        MinGwDiversity: v.intersect([
          MinGwDiversitySchema,
          v.pipe(v.any(), v.description('The MinGwDiversity value.')),
        ]),
      }),
    ),
    v.description('LoRaWANGetServiceProfileInfo object.'),
  ),
  v.metadata({ ref: 'LoRaWANGetServiceProfileInfo' }),
)

export type LoRaWANGetServiceProfileInfo = v.InferOutput<typeof LoRaWANGetServiceProfileInfoSchema>

export const GetServiceProfileResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ServiceProfileArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name of the resource.')),
      ]),
      Name: v.intersect([
        ServiceProfileNameSchema,
        v.pipe(v.any(), v.description('The name of the resource.')),
      ]),
      Id: v.intersect([
        ServiceProfileIdSchema,
        v.pipe(v.any(), v.description('The ID of the service profile.')),
      ]),
      LoRaWAN: v.intersect([
        LoRaWANGetServiceProfileInfoSchema,
        v.pipe(v.any(), v.description('Information about the service profile.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetServiceProfileResponse' }),
)

export type GetServiceProfileResponse = v.InferOutput<typeof GetServiceProfileResponseSchema>

export const WirelessDeviceNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'WirelessDeviceName' }),
)

export type WirelessDeviceName = v.InferOutput<typeof WirelessDeviceNameSchema>

export const ThingNameSchema = v.pipe(v.string(), v.metadata({ ref: 'ThingName' }))

export type ThingName = v.InferOutput<typeof ThingNameSchema>

export const ThingArnSchema = v.pipe(v.string(), v.metadata({ ref: 'ThingArn' }))

export type ThingArn = v.InferOutput<typeof ThingArnSchema>

export const LoRaWANDeviceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DevEui: v.intersect([DevEuiSchema, v.pipe(v.any(), v.description('The DevEUI value.'))]),
        DeviceProfileId: v.intersect([
          DeviceProfileIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the device profile for the new wireless device.'),
          ),
        ]),
        ServiceProfileId: v.intersect([
          ServiceProfileIdSchema,
          v.pipe(v.any(), v.description('The ID of the service profile.')),
        ]),
        OtaaV1_1: v.intersect([
          OtaaV11Schema,
          v.pipe(v.any(), v.description('OTAA device object for v1.1 for create APIs')),
        ]),
        OtaaV1_0_x: v.intersect([
          OtaaV10XSchema,
          v.pipe(v.any(), v.description('OTAA device object for create APIs for v1.0.x')),
        ]),
        AbpV1_1: v.intersect([
          AbpV11Schema,
          v.pipe(v.any(), v.description('ABP device object for create APIs for v1.1')),
        ]),
        AbpV1_0_x: v.intersect([
          AbpV10XSchema,
          v.pipe(v.any(), v.description('LoRaWAN object for create APIs')),
        ]),
        FPorts: FPortsSchema,
      }),
    ),
    v.description('LoRaWAN object for create functions.'),
  ),
  v.metadata({ ref: 'LoRaWANDevice' }),
)

export type LoRaWANDevice = v.InferOutput<typeof LoRaWANDeviceSchema>

export const SidewalkIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(256)),
    v.description('The sidewalk device identification.'),
  ),
  v.metadata({ ref: 'SidewalkId' }),
)

export type SidewalkId = v.InferOutput<typeof SidewalkIdSchema>

export const SidewalkManufacturingSnSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(64)),
  v.metadata({ ref: 'SidewalkManufacturingSn' }),
)

export type SidewalkManufacturingSn = v.InferOutput<typeof SidewalkManufacturingSnSchema>

export const SigningAlgSchema = v.pipe(
  v.pipe(
    v.picklist(['Ed25519', 'P256r1']),
    v.description('The certificate chain algorithm provided by sidewalk.'),
  ),
  v.metadata({ ref: 'SigningAlg' }),
)

export type SigningAlg = v.InferOutput<typeof SigningAlgSchema>

export const CertificateValueSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
    v.description('Certificate value.'),
  ),
  v.metadata({ ref: 'CertificateValue' }),
)

export type CertificateValue = v.InferOutput<typeof CertificateValueSchema>

export const CertificateListSchema = v.pipe(
  v.pipe(
    v.object({
      SigningAlg: v.intersect([
        SigningAlgSchema,
        v.pipe(v.any(), v.description('The certificate chain algorithm provided by sidewalk.')),
      ]),
      Value: v.intersect([
        CertificateValueSchema,
        v.pipe(v.any(), v.description('The value of the chosen sidewalk certificate.')),
      ]),
    }),
    v.description('List of sidewalk certificates.'),
  ),
  v.metadata({ ref: 'CertificateList' }),
)

export type CertificateList = v.InferOutput<typeof CertificateListSchema>

export const DeviceCertificateListSchema = v.pipe(
  v.pipe(v.array(CertificateListSchema), v.description('List of device certificate chain.')),
  v.metadata({ ref: 'DeviceCertificateList' }),
)

export type DeviceCertificateList = v.InferOutput<typeof DeviceCertificateListSchema>

export const PrivateKeysListSchema = v.pipe(
  v.array(CertificateListSchema),
  v.metadata({ ref: 'PrivateKeysList' }),
)

export type PrivateKeysList = v.InferOutput<typeof PrivateKeysListSchema>

export const WirelessDeviceSidewalkStatusSchema = v.pipe(
  v.picklist(['PROVISIONED', 'REGISTERED', 'ACTIVATED', 'UNKNOWN']),
  v.metadata({ ref: 'WirelessDeviceSidewalkStatus' }),
)

export type WirelessDeviceSidewalkStatus = v.InferOutput<typeof WirelessDeviceSidewalkStatusSchema>

export const SidewalkDeviceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AmazonId: AmazonIdSchema,
        SidewalkId: v.intersect([
          SidewalkIdSchema,
          v.pipe(v.any(), v.description('The sidewalk device identification.')),
        ]),
        SidewalkManufacturingSn: v.intersect([
          SidewalkManufacturingSnSchema,
          v.pipe(v.any(), v.description('The Sidewalk manufacturing series number.')),
        ]),
        DeviceCertificates: v.intersect([
          DeviceCertificateListSchema,
          v.pipe(
            v.any(),
            v.description('The sidewalk device certificates for Ed25519 and P256r1.'),
          ),
        ]),
        PrivateKeys: v.intersect([
          PrivateKeysListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Sidewalk device private keys that will be used for onboarding the device.',
            ),
          ),
        ]),
        DeviceProfileId: v.intersect([
          DeviceProfileIdSchema,
          v.pipe(v.any(), v.description('The ID of the Sidewalk device profile.')),
        ]),
        CertificateId: v.intersect([
          DakCertificateIdSchema,
          v.pipe(v.any(), v.description('The ID of the Sidewalk device profile.')),
        ]),
        Status: v.intersect([
          WirelessDeviceSidewalkStatusSchema,
          v.pipe(
            v.any(),
            v.description('The Sidewalk device status, such as provisioned or registered.'),
          ),
        ]),
      }),
    ),
    v.description('Sidewalk device object.'),
  ),
  v.metadata({ ref: 'SidewalkDevice' }),
)

export type SidewalkDevice = v.InferOutput<typeof SidewalkDeviceSchema>

export const PositioningConfigStatusSchema = v.pipe(
  v.picklist(['Enabled', 'Disabled']),
  v.metadata({ ref: 'PositioningConfigStatus' }),
)

export type PositioningConfigStatus = v.InferOutput<typeof PositioningConfigStatusSchema>

export const GetWirelessDeviceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        WirelessDeviceTypeSchema,
        v.pipe(v.any(), v.description('The wireless device type.')),
      ]),
      Name: v.intersect([
        WirelessDeviceNameSchema,
        v.pipe(v.any(), v.description('The name of the resource.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the resource.')),
      ]),
      DestinationName: v.intersect([
        DestinationNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the destination to which the device is assigned.'),
        ),
      ]),
      Id: v.intersect([
        WirelessDeviceIdSchema,
        v.pipe(v.any(), v.description('The ID of the wireless device.')),
      ]),
      Arn: v.intersect([
        WirelessDeviceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name of the resource.')),
      ]),
      ThingName: v.intersect([
        ThingNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the thing associated with the wireless device. The value is empty if a thing isn't associated with the device.",
          ),
        ),
      ]),
      ThingArn: v.intersect([
        ThingArnSchema,
        v.pipe(v.any(), v.description('The ARN of the thing associated with the wireless device.')),
      ]),
      LoRaWAN: v.intersect([
        LoRaWANDeviceSchema,
        v.pipe(v.any(), v.description('Information about the wireless device.')),
      ]),
      Sidewalk: v.intersect([
        SidewalkDeviceSchema,
        v.pipe(v.any(), v.description('Sidewalk device object.')),
      ]),
      Positioning: v.intersect([
        PositioningConfigStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetWirelessDeviceResponse' }),
)

export type GetWirelessDeviceResponse = v.InferOutput<typeof GetWirelessDeviceResponseSchema>

export const ImportTaskIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'ImportTaskId' }),
)

export type ImportTaskId = v.InferOutput<typeof ImportTaskIdSchema>

export const ImportTaskArnSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(128)),
  v.metadata({ ref: 'ImportTaskArn' }),
)

export type ImportTaskArn = v.InferOutput<typeof ImportTaskArnSchema>

export const DeviceCreationFileSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1024)),
  v.metadata({ ref: 'DeviceCreationFile' }),
)

export type DeviceCreationFile = v.InferOutput<typeof DeviceCreationFileSchema>

export const DeviceCreationFileListSchema = v.pipe(
  v.array(DeviceCreationFileSchema),
  v.metadata({ ref: 'DeviceCreationFileList' }),
)

export type DeviceCreationFileList = v.InferOutput<typeof DeviceCreationFileListSchema>

export const RoleSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2048)),
  v.metadata({ ref: 'Role' }),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const SidewalkGetStartImportInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DeviceCreationFileList: v.intersect([
          DeviceCreationFileListSchema,
          v.pipe(
            v.any(),
            v.description('List of Sidewalk devices that are added to the import task.'),
          ),
        ]),
        Role: v.intersect([
          RoleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The IAM role that allows AWS IoT Wireless to access the CSV file in the S3 bucket.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Sidewalk-related information for devices in an import task that are being onboarded.',
    ),
  ),
  v.metadata({ ref: 'SidewalkGetStartImportInfo' }),
)

export type SidewalkGetStartImportInfo = v.InferOutput<typeof SidewalkGetStartImportInfoSchema>

export const CreationTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'CreationTime' }),
)

export type CreationTime = v.InferOutput<typeof CreationTimeSchema>

export const ImportTaskStatusSchema = v.pipe(
  v.picklist(['INITIALIZING', 'INITIALIZED', 'PENDING', 'COMPLETE', 'FAILED', 'DELETING']),
  v.metadata({ ref: 'ImportTaskStatus' }),
)

export type ImportTaskStatus = v.InferOutput<typeof ImportTaskStatusSchema>

export const StatusReasonSchema = v.pipe(v.string(), v.metadata({ ref: 'StatusReason' }))

export type StatusReason = v.InferOutput<typeof StatusReasonSchema>

export const ImportedWirelessDeviceCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ImportedWirelessDeviceCount' }),
)

export type ImportedWirelessDeviceCount = v.InferOutput<typeof ImportedWirelessDeviceCountSchema>

export const GetWirelessDeviceImportTaskResponseSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ImportTaskIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the import task for which information is retrieved.'),
        ),
      ]),
      Arn: v.intersect([
        ImportTaskArnSchema,
        v.pipe(v.any(), v.description('The ARN (Amazon Resource Name) of the import task.')),
      ]),
      DestinationName: v.intersect([
        DestinationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the destination that's assigned to the wireless devices in the import task.",
          ),
        ),
      ]),
      Sidewalk: v.intersect([
        SidewalkGetStartImportInfoSchema,
        v.pipe(v.any(), v.description('The Sidewalk-related information about an import task.')),
      ]),
      CreationTime: v.intersect([
        CreationTimeSchema,
        v.pipe(v.any(), v.description('The time at which the import task was created.')),
      ]),
      Status: v.intersect([
        ImportTaskStatusSchema,
        v.pipe(v.any(), v.description('The import task status.')),
      ]),
      StatusReason: v.intersect([
        StatusReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reason for the provided status information, such as a validation error that causes the import task to fail.',
          ),
        ),
      ]),
      InitializedImportedDeviceCount: v.intersect([
        ImportedWirelessDeviceCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of devices in the import task that are waiting for the control log to start processing.',
          ),
        ),
      ]),
      PendingImportedDeviceCount: v.intersect([
        ImportedWirelessDeviceCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of devices in the import task that are waiting in the import task queue to be onboarded.',
          ),
        ),
      ]),
      OnboardedImportedDeviceCount: v.intersect([
        ImportedWirelessDeviceCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of devices in the import task that have been onboarded to the import task.',
          ),
        ),
      ]),
      FailedImportedDeviceCount: v.intersect([
        ImportedWirelessDeviceCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of devices in the import task that failed to onboard to the import task.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetWirelessDeviceImportTaskResponse' }),
)

export type GetWirelessDeviceImportTaskResponse = v.InferOutput<
  typeof GetWirelessDeviceImportTaskResponseSchema
>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const DoubleSchema = v.pipe(v.number(), v.metadata({ ref: 'Double' }))

export type Double = v.InferOutput<typeof DoubleSchema>

export const LoRaWANGatewayMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GatewayEui: v.intersect([
          GatewayEuiSchema,
          v.pipe(v.any(), v.description("The gateway's EUI value.")),
        ]),
        Snr: v.intersect([DoubleSchema, v.pipe(v.any(), v.description('The SNR value.'))]),
        Rssi: v.intersect([DoubleSchema, v.pipe(v.any(), v.description('The RSSI value.'))]),
      }),
    ),
    v.description('LoRaWAN gateway metatdata.'),
  ),
  v.metadata({ ref: 'LoRaWANGatewayMetadata' }),
)

export type LoRaWANGatewayMetadata = v.InferOutput<typeof LoRaWANGatewayMetadataSchema>

export const LoRaWANGatewayMetadataListSchema = v.pipe(
  v.array(LoRaWANGatewayMetadataSchema),
  v.metadata({ ref: 'LoRaWANGatewayMetadataList' }),
)

export type LoRaWANGatewayMetadataList = v.InferOutput<typeof LoRaWANGatewayMetadataListSchema>

export const LoRaWANDeviceMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DevEui: v.intersect([DevEuiSchema, v.pipe(v.any(), v.description('The DevEUI value.'))]),
        FPort: v.intersect([IntegerSchema, v.pipe(v.any(), v.description('The FPort value.'))]),
        DataRate: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The DataRate value.')),
        ]),
        Frequency: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description("The device's channel frequency in Hz.")),
        ]),
        Timestamp: v.intersect([
          ISODateTimeStringSchema,
          v.pipe(v.any(), v.description('The date and time of the metadata.')),
        ]),
        Gateways: v.intersect([
          LoRaWANGatewayMetadataListSchema,
          v.pipe(v.any(), v.description('Information about the gateways accessed by the device.')),
        ]),
      }),
    ),
    v.description('LoRaWAN device metatdata.'),
  ),
  v.metadata({ ref: 'LoRaWANDeviceMetadata' }),
)

export type LoRaWANDeviceMetadata = v.InferOutput<typeof LoRaWANDeviceMetadataSchema>

export const BatteryLevelSchema = v.pipe(
  v.pipe(
    v.picklist(['normal', 'low', 'critical']),
    v.description('Sidewalk device battery level.'),
  ),
  v.metadata({ ref: 'BatteryLevel' }),
)

export type BatteryLevel = v.InferOutput<typeof BatteryLevelSchema>

export const EventSchema = v.pipe(
  v.pipe(
    v.picklist(['discovered', 'lost', 'ack', 'nack', 'passthrough']),
    v.description('Sidewalk device status notification.'),
  ),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const DeviceStateSchema = v.pipe(
  v.pipe(
    v.picklist([
      'Provisioned',
      'RegisteredNotSeen',
      'RegisteredReachable',
      'RegisteredUnreachable',
    ]),
    v.description('Device state defines the device status of sidewalk device.'),
  ),
  v.metadata({ ref: 'DeviceState' }),
)

export type DeviceState = v.InferOutput<typeof DeviceStateSchema>

export const SidewalkDeviceMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Rssi: v.intersect([IntegerSchema, v.pipe(v.any(), v.description('The RSSI value.'))]),
        BatteryLevel: v.intersect([
          BatteryLevelSchema,
          v.pipe(v.any(), v.description('Sidewalk device battery level.')),
        ]),
        Event: v.intersect([
          EventSchema,
          v.pipe(v.any(), v.description('Sidewalk device status notification.')),
        ]),
        DeviceState: v.intersect([
          DeviceStateSchema,
          v.pipe(
            v.any(),
            v.description('Device state defines the device status of sidewalk device.'),
          ),
        ]),
      }),
    ),
    v.description('MetaData for Sidewalk device.'),
  ),
  v.metadata({ ref: 'SidewalkDeviceMetadata' }),
)

export type SidewalkDeviceMetadata = v.InferOutput<typeof SidewalkDeviceMetadataSchema>

export const GetWirelessDeviceStatisticsResponseSchema = v.pipe(
  v.partial(
    v.object({
      WirelessDeviceId: v.intersect([
        WirelessDeviceIdSchema,
        v.pipe(v.any(), v.description('The ID of the wireless device.')),
      ]),
      LastUplinkReceivedAt: v.intersect([
        ISODateTimeStringSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the most recent uplink was received.'),
        ),
      ]),
      LoRaWAN: v.intersect([
        LoRaWANDeviceMetadataSchema,
        v.pipe(v.any(), v.description("Information about the wireless device's operations.")),
      ]),
      Sidewalk: v.intersect([
        SidewalkDeviceMetadataSchema,
        v.pipe(v.any(), v.description('MetaData for Sidewalk device.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetWirelessDeviceStatisticsResponse' }),
)

export type GetWirelessDeviceStatisticsResponse = v.InferOutput<
  typeof GetWirelessDeviceStatisticsResponseSchema
>

export const WirelessGatewayNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'WirelessGatewayName' }),
)

export type WirelessGatewayName = v.InferOutput<typeof WirelessGatewayNameSchema>

export const LoRaWANGatewaySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GatewayEui: v.intersect([
          GatewayEuiSchema,
          v.pipe(v.any(), v.description("The gateway's EUI value.")),
        ]),
        RfRegion: v.intersect([
          RfRegionSchema,
          v.pipe(v.any(), v.description('The frequency band (RFRegion) value.')),
        ]),
        JoinEuiFilters: JoinEuiFiltersSchema,
        NetIdFilters: NetIdFiltersSchema,
        SubBands: SubBandsSchema,
        Beaconing: v.intersect([
          BeaconingSchema,
          v.pipe(
            v.any(),
            v.description(
              'Beaconing object information, which consists of the data rate and frequency parameters.',
            ),
          ),
        ]),
        MaxEirp: v.intersect([
          GatewayMaxEirpSchema,
          v.pipe(v.any(), v.description('The MaxEIRP value.')),
        ]),
      }),
    ),
    v.description('LoRaWANGateway object.'),
  ),
  v.metadata({ ref: 'LoRaWANGateway' }),
)

export type LoRaWANGateway = v.InferOutput<typeof LoRaWANGatewaySchema>

export const GetWirelessGatewayResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        WirelessGatewayNameSchema,
        v.pipe(v.any(), v.description('The name of the resource.')),
      ]),
      Id: v.intersect([
        WirelessGatewayIdSchema,
        v.pipe(v.any(), v.description('The ID of the wireless gateway.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the resource.')),
      ]),
      LoRaWAN: v.intersect([
        LoRaWANGatewaySchema,
        v.pipe(v.any(), v.description('Information about the wireless gateway.')),
      ]),
      Arn: v.intersect([
        WirelessGatewayArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name of the resource.')),
      ]),
      ThingName: v.intersect([
        ThingNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the thing associated with the wireless gateway. The value is empty if a thing isn't associated with the gateway.",
          ),
        ),
      ]),
      ThingArn: v.intersect([
        ThingArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the thing associated with the wireless gateway.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetWirelessGatewayResponse' }),
)

export type GetWirelessGatewayResponse = v.InferOutput<typeof GetWirelessGatewayResponseSchema>

export const GetWirelessGatewayCertificateResponseSchema = v.pipe(
  v.partial(
    v.object({
      IotCertificateId: v.intersect([
        IotCertificateIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the certificate associated with the wireless gateway.'),
        ),
      ]),
      LoRaWANNetworkServerCertificateId: v.intersect([
        IotCertificateIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the certificate that is associated with the wireless gateway and used for the LoRaWANNetworkServer endpoint.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetWirelessGatewayCertificateResponse' }),
)

export type GetWirelessGatewayCertificateResponse = v.InferOutput<
  typeof GetWirelessGatewayCertificateResponseSchema
>

export const LoRaWANGatewayCurrentVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CurrentVersion: v.intersect([
          LoRaWANGatewayVersionSchema,
          v.pipe(
            v.any(),
            v.description('The version of the gateways that should receive the update.'),
          ),
        ]),
      }),
    ),
    v.description('LoRaWANGatewayCurrentVersion object.'),
  ),
  v.metadata({ ref: 'LoRaWANGatewayCurrentVersion' }),
)

export type LoRaWANGatewayCurrentVersion = v.InferOutput<typeof LoRaWANGatewayCurrentVersionSchema>

export const GetWirelessGatewayFirmwareInformationResponseSchema = v.pipe(
  v.partial(
    v.object({
      LoRaWAN: v.intersect([
        LoRaWANGatewayCurrentVersionSchema,
        v.pipe(v.any(), v.description("Information about the wireless gateway's firmware.")),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetWirelessGatewayFirmwareInformationResponse' }),
)

export type GetWirelessGatewayFirmwareInformationResponse = v.InferOutput<
  typeof GetWirelessGatewayFirmwareInformationResponseSchema
>

export const ConnectionStatusSchema = v.pipe(
  v.picklist(['Connected', 'Disconnected']),
  v.metadata({ ref: 'ConnectionStatus' }),
)

export type ConnectionStatus = v.InferOutput<typeof ConnectionStatusSchema>

export const GetWirelessGatewayStatisticsResponseSchema = v.pipe(
  v.partial(
    v.object({
      WirelessGatewayId: v.intersect([
        WirelessGatewayIdSchema,
        v.pipe(v.any(), v.description('The ID of the wireless gateway.')),
      ]),
      LastUplinkReceivedAt: v.intersect([
        ISODateTimeStringSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the most recent uplink was received.'),
        ),
      ]),
      ConnectionStatus: v.intersect([
        ConnectionStatusSchema,
        v.pipe(v.any(), v.description('The connection status of the wireless gateway.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetWirelessGatewayStatisticsResponse' }),
)

export type GetWirelessGatewayStatisticsResponse = v.InferOutput<
  typeof GetWirelessGatewayStatisticsResponseSchema
>

export const GetWirelessGatewayTaskResponseSchema = v.pipe(
  v.partial(
    v.object({
      WirelessGatewayId: v.intersect([
        WirelessGatewayIdSchema,
        v.pipe(v.any(), v.description('The ID of the wireless gateway.')),
      ]),
      WirelessGatewayTaskDefinitionId: v.intersect([
        WirelessGatewayTaskDefinitionIdSchema,
        v.pipe(v.any(), v.description('The ID of the WirelessGatewayTask.')),
      ]),
      LastUplinkReceivedAt: v.intersect([
        ISODateTimeStringSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the most recent uplink was received.'),
        ),
      ]),
      TaskCreatedAt: v.intersect([
        ISODateTimeStringSchema,
        v.pipe(v.any(), v.description('The date and time when the task was created.')),
      ]),
      Status: v.intersect([
        WirelessGatewayTaskStatusSchema,
        v.pipe(v.any(), v.description('The status of the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetWirelessGatewayTaskResponse' }),
)

export type GetWirelessGatewayTaskResponse = v.InferOutput<
  typeof GetWirelessGatewayTaskResponseSchema
>

export const AutoCreateTasksSchema = v.pipe(v.boolean(), v.metadata({ ref: 'AutoCreateTasks' }))

export type AutoCreateTasks = v.InferOutput<typeof AutoCreateTasksSchema>

export const WirelessGatewayTaskNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'WirelessGatewayTaskName' }),
)

export type WirelessGatewayTaskName = v.InferOutput<typeof WirelessGatewayTaskNameSchema>

export const UpdateWirelessGatewayTaskCreateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UpdateDataSource: v.intersect([
          UpdateDataSourceSchema,
          v.pipe(v.any(), v.description('The link to the S3 bucket.')),
        ]),
        UpdateDataRole: v.intersect([
          UpdateDataSourceSchema,
          v.pipe(v.any(), v.description('The IAM role used to read data from the S3 bucket.')),
        ]),
        LoRaWAN: v.intersect([
          LoRaWANUpdateGatewayTaskCreateSchema,
          v.pipe(
            v.any(),
            v.description('The properties that relate to the LoRaWAN wireless gateway.'),
          ),
        ]),
      }),
    ),
    v.description('UpdateWirelessGatewayTaskCreate object.'),
  ),
  v.metadata({ ref: 'UpdateWirelessGatewayTaskCreate' }),
)

export type UpdateWirelessGatewayTaskCreate = v.InferOutput<
  typeof UpdateWirelessGatewayTaskCreateSchema
>

export const GetWirelessGatewayTaskDefinitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      AutoCreateTasks: v.intersect([
        AutoCreateTasksSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether to automatically create tasks using this task definition for all gateways with the specified current version. If <code>false</code>, the task must me created by calling <code>CreateWirelessGatewayTask</code>.',
          ),
        ),
      ]),
      Name: v.intersect([
        WirelessGatewayTaskNameSchema,
        v.pipe(v.any(), v.description('The name of the resource.')),
      ]),
      Update: v.intersect([
        UpdateWirelessGatewayTaskCreateSchema,
        v.pipe(v.any(), v.description('Information about the gateways to update.')),
      ]),
      Arn: v.intersect([
        WirelessGatewayTaskDefinitionArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name of the resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetWirelessGatewayTaskDefinitionResponse' }),
)

export type GetWirelessGatewayTaskDefinitionResponse = v.InferOutput<
  typeof GetWirelessGatewayTaskDefinitionResponseSchema
>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(4096)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DestinationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([
          DestinationArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name of the resource.')),
        ]),
        Name: v.intersect([
          DestinationNameSchema,
          v.pipe(v.any(), v.description('The name of the resource.')),
        ]),
        ExpressionType: v.intersect([
          ExpressionTypeSchema,
          v.pipe(v.any(), v.description('The type of value in <code>Expression</code>.')),
        ]),
        Expression: v.intersect([
          ExpressionSchema,
          v.pipe(v.any(), v.description('The rule name or topic rule to send messages to.')),
        ]),
        Description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the resource.')),
        ]),
        RoleArn: v.intersect([
          RoleArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the IAM Role that authorizes the destination.'),
          ),
        ]),
      }),
    ),
    v.description('Describes a destination.'),
  ),
  v.metadata({ ref: 'Destinations' }),
)

export type Destinations = v.InferOutput<typeof DestinationsSchema>

export const DestinationListSchema = v.pipe(
  v.array(DestinationsSchema),
  v.metadata({ ref: 'DestinationList' }),
)

export type DestinationList = v.InferOutput<typeof DestinationListSchema>

export const ListDestinationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
          ),
        ),
      ]),
      DestinationList: v.intersect([
        DestinationListSchema,
        v.pipe(v.any(), v.description('The list of destinations.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDestinationsResponse' }),
)

export type ListDestinationsResponse = v.InferOutput<typeof ListDestinationsResponseSchema>

export const DeviceProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([
          DeviceProfileArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name of the resource.')),
        ]),
        Name: v.intersect([
          DeviceProfileNameSchema,
          v.pipe(v.any(), v.description('The name of the resource.')),
        ]),
        Id: v.intersect([
          DeviceProfileIdSchema,
          v.pipe(v.any(), v.description('The ID of the device profile.')),
        ]),
      }),
    ),
    v.description('Describes a device profile.'),
  ),
  v.metadata({ ref: 'DeviceProfile' }),
)

export type DeviceProfile = v.InferOutput<typeof DeviceProfileSchema>

export const DeviceProfileListSchema = v.pipe(
  v.array(DeviceProfileSchema),
  v.metadata({ ref: 'DeviceProfileList' }),
)

export type DeviceProfileList = v.InferOutput<typeof DeviceProfileListSchema>

export const ListDeviceProfilesResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
          ),
        ),
      ]),
      DeviceProfileList: v.intersect([
        DeviceProfileListSchema,
        v.pipe(v.any(), v.description('The list of device profiles.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDeviceProfilesResponse' }),
)

export type ListDeviceProfilesResponse = v.InferOutput<typeof ListDeviceProfilesResponseSchema>

export const OnboardStatusSchema = v.pipe(
  v.picklist(['INITIALIZED', 'PENDING', 'ONBOARDED', 'FAILED']),
  v.metadata({ ref: 'OnboardStatus' }),
)

export type OnboardStatus = v.InferOutput<typeof OnboardStatusSchema>

export const OnboardStatusReasonSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'OnboardStatusReason' }),
)

export type OnboardStatusReason = v.InferOutput<typeof OnboardStatusReasonSchema>

export const LastUpdateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'LastUpdateTime' }),
)

export type LastUpdateTime = v.InferOutput<typeof LastUpdateTimeSchema>

export const ImportedSidewalkDeviceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SidewalkManufacturingSn: v.intersect([
          SidewalkManufacturingSnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Sidewalk manufacturing serial number (SMSN) of the Sidewalk device.',
            ),
          ),
        ]),
        OnboardingStatus: v.intersect([
          OnboardStatusSchema,
          v.pipe(
            v.any(),
            v.description('The onboarding status of the Sidewalk device in the import task.'),
          ),
        ]),
        OnboardingStatusReason: v.intersect([
          OnboardStatusReasonSchema,
          v.pipe(
            v.any(),
            v.description(
              'The reason for the onboarding status information for the Sidewalk device.',
            ),
          ),
        ]),
        LastUpdateTime: v.intersect([
          LastUpdateTimeSchema,
          v.pipe(
            v.any(),
            v.description('The time at which the status information was last updated.'),
          ),
        ]),
      }),
    ),
    v.description('Information about a Sidewalk device that has been added to an import task.'),
  ),
  v.metadata({ ref: 'ImportedSidewalkDevice' }),
)

export type ImportedSidewalkDevice = v.InferOutput<typeof ImportedSidewalkDeviceSchema>

export const ImportedWirelessDeviceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Sidewalk: v.intersect([
          ImportedSidewalkDeviceSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Sidewalk-related information about a device that has been added to an import task.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about a wireless device that has been added to an import task.'),
  ),
  v.metadata({ ref: 'ImportedWirelessDevice' }),
)

export type ImportedWirelessDevice = v.InferOutput<typeof ImportedWirelessDeviceSchema>

export const ImportedWirelessDeviceListSchema = v.pipe(
  v.array(ImportedWirelessDeviceSchema),
  v.metadata({ ref: 'ImportedWirelessDeviceList' }),
)

export type ImportedWirelessDeviceList = v.InferOutput<typeof ImportedWirelessDeviceListSchema>

export const ListDevicesForWirelessDeviceImportTaskResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to get the next set of results, or <code>null</code> if there are no additional results.',
          ),
        ),
      ]),
      DestinationName: v.intersect([
        DestinationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Sidewalk destination that describes the IoT rule to route messages received from devices in an import task that are onboarded to AWS IoT Wireless.',
          ),
        ),
      ]),
      ImportedWirelessDeviceList: v.intersect([
        ImportedWirelessDeviceListSchema,
        v.pipe(
          v.any(),
          v.description('List of wireless devices in an import task and their onboarding status.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDevicesForWirelessDeviceImportTaskResponse' }),
)

export type ListDevicesForWirelessDeviceImportTaskResponse = v.InferOutput<
  typeof ListDevicesForWirelessDeviceImportTaskResponseSchema
>

export const IdentifierSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'Identifier' }),
)

export type Identifier = v.InferOutput<typeof IdentifierSchema>

export const IdentifierTypeSchema = v.pipe(
  v.picklist(['PartnerAccountId', 'DevEui', 'GatewayEui', 'WirelessDeviceId', 'WirelessGatewayId']),
  v.metadata({ ref: 'IdentifierType' }),
)

export type IdentifierType = v.InferOutput<typeof IdentifierTypeSchema>

export const EventNotificationPartnerTypeSchema = v.pipe(
  v.literal('Sidewalk'),
  v.metadata({ ref: 'EventNotificationPartnerType' }),
)

export type EventNotificationPartnerType = v.InferOutput<typeof EventNotificationPartnerTypeSchema>

export const EventNotificationItemConfigurationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DeviceRegistrationState: v.intersect([
          DeviceRegistrationStateEventConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Device registration state event configuration for an event configuration item.',
            ),
          ),
        ]),
        Proximity: v.intersect([
          ProximityEventConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('Proximity event configuration for an event configuration item.'),
          ),
        ]),
        Join: v.intersect([
          JoinEventConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('Join event configuration for an event configuration item.'),
          ),
        ]),
        ConnectionStatus: v.intersect([
          ConnectionStatusEventConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('Connection status event configuration for an event configuration item.'),
          ),
        ]),
        MessageDeliveryStatus: v.intersect([
          MessageDeliveryStatusEventConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Message delivery status event configuration for an event configuration item.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Object of all event configurations and the status of the event topics.'),
  ),
  v.metadata({ ref: 'EventNotificationItemConfigurations' }),
)

export type EventNotificationItemConfigurations = v.InferOutput<
  typeof EventNotificationItemConfigurationsSchema
>

export const EventConfigurationItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Identifier: v.intersect([
          IdentifierSchema,
          v.pipe(v.any(), v.description('Resource identifier opted in for event messaging.')),
        ]),
        IdentifierType: v.intersect([
          IdentifierTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Identifier type of the particular resource identifier for event configuration.',
            ),
          ),
        ]),
        PartnerType: v.intersect([
          EventNotificationPartnerTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Partner type of the resource if the identifier type is PartnerAccountId.',
            ),
          ),
        ]),
        Events: EventNotificationItemConfigurationsSchema,
      }),
    ),
    v.description('Event configuration object for a single resource.'),
  ),
  v.metadata({ ref: 'EventConfigurationItem' }),
)

export type EventConfigurationItem = v.InferOutput<typeof EventConfigurationItemSchema>

export const EventConfigurationsListSchema = v.pipe(
  v.array(EventConfigurationItemSchema),
  v.metadata({ ref: 'EventConfigurationsList' }),
)

export type EventConfigurationsList = v.InferOutput<typeof EventConfigurationsListSchema>

export const ListEventConfigurationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
          ),
        ),
      ]),
      EventConfigurationsList: v.intersect([
        EventConfigurationsListSchema,
        v.pipe(v.any(), v.description('Event configurations of all events for a single resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListEventConfigurationsResponse' }),
)

export type ListEventConfigurationsResponse = v.InferOutput<
  typeof ListEventConfigurationsResponseSchema
>

export const FuotaTaskSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ Id: FuotaTaskIdSchema, Arn: FuotaTaskArnSchema, Name: FuotaTaskNameSchema }),
    ),
    v.description('A FUOTA task.'),
  ),
  v.metadata({ ref: 'FuotaTask' }),
)

export type FuotaTask = v.InferOutput<typeof FuotaTaskSchema>

export const FuotaTaskListSchema = v.pipe(
  v.pipe(
    v.array(FuotaTaskSchema),
    v.description('Lists the FUOTA tasks registered to your AWS account.'),
  ),
  v.metadata({ ref: 'FuotaTaskList' }),
)

export type FuotaTaskList = v.InferOutput<typeof FuotaTaskListSchema>

export const ListFuotaTasksResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
          ),
        ),
      ]),
      FuotaTaskList: FuotaTaskListSchema,
    }),
  ),
  v.metadata({ ref: 'ListFuotaTasksResponse' }),
)

export type ListFuotaTasksResponse = v.InferOutput<typeof ListFuotaTasksResponseSchema>

export const MulticastGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: MulticastGroupIdSchema,
        Arn: MulticastGroupArnSchema,
        Name: MulticastGroupNameSchema,
      }),
    ),
    v.description('A multicast group.'),
  ),
  v.metadata({ ref: 'MulticastGroup' }),
)

export type MulticastGroup = v.InferOutput<typeof MulticastGroupSchema>

export const MulticastGroupListSchema = v.pipe(
  v.pipe(v.array(MulticastGroupSchema), v.description('List of multicast groups.')),
  v.metadata({ ref: 'MulticastGroupList' }),
)

export type MulticastGroupList = v.InferOutput<typeof MulticastGroupListSchema>

export const ListMulticastGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
          ),
        ),
      ]),
      MulticastGroupList: MulticastGroupListSchema,
    }),
  ),
  v.metadata({ ref: 'ListMulticastGroupsResponse' }),
)

export type ListMulticastGroupsResponse = v.InferOutput<typeof ListMulticastGroupsResponseSchema>

export const MulticastGroupByFuotaTaskSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ Id: MulticastGroupIdSchema })),
    v.description('A multicast group that is associated with a FUOTA task.'),
  ),
  v.metadata({ ref: 'MulticastGroupByFuotaTask' }),
)

export type MulticastGroupByFuotaTask = v.InferOutput<typeof MulticastGroupByFuotaTaskSchema>

export const MulticastGroupListByFuotaTaskSchema = v.pipe(
  v.pipe(
    v.array(MulticastGroupByFuotaTaskSchema),
    v.description('List of multicast groups associated with a FUOTA task.'),
  ),
  v.metadata({ ref: 'MulticastGroupListByFuotaTask' }),
)

export type MulticastGroupListByFuotaTask = v.InferOutput<
  typeof MulticastGroupListByFuotaTaskSchema
>

export const ListMulticastGroupsByFuotaTaskResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
          ),
        ),
      ]),
      MulticastGroupList: MulticastGroupListByFuotaTaskSchema,
    }),
  ),
  v.metadata({ ref: 'ListMulticastGroupsByFuotaTaskResponse' }),
)

export type ListMulticastGroupsByFuotaTaskResponse = v.InferOutput<
  typeof ListMulticastGroupsByFuotaTaskResponseSchema
>

export const NetworkAnalyzerConfigurationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([
          NetworkAnalyzerConfigurationArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name of the new resource.')),
        ]),
        Name: NetworkAnalyzerConfigurationNameSchema,
      }),
    ),
    v.description('Network analyzer configurations.'),
  ),
  v.metadata({ ref: 'NetworkAnalyzerConfigurations' }),
)

export type NetworkAnalyzerConfigurations = v.InferOutput<
  typeof NetworkAnalyzerConfigurationsSchema
>

export const NetworkAnalyzerConfigurationListSchema = v.pipe(
  v.array(NetworkAnalyzerConfigurationsSchema),
  v.metadata({ ref: 'NetworkAnalyzerConfigurationList' }),
)

export type NetworkAnalyzerConfigurationList = v.InferOutput<
  typeof NetworkAnalyzerConfigurationListSchema
>

export const ListNetworkAnalyzerConfigurationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
          ),
        ),
      ]),
      NetworkAnalyzerConfigurationList: v.intersect([
        NetworkAnalyzerConfigurationListSchema,
        v.pipe(v.any(), v.description('The list of network analyzer configurations.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListNetworkAnalyzerConfigurationsResponse' }),
)

export type ListNetworkAnalyzerConfigurationsResponse = v.InferOutput<
  typeof ListNetworkAnalyzerConfigurationsResponseSchema
>

export const SidewalkAccountListSchema = v.pipe(
  v.array(SidewalkAccountInfoWithFingerprintSchema),
  v.metadata({ ref: 'SidewalkAccountList' }),
)

export type SidewalkAccountList = v.InferOutput<typeof SidewalkAccountListSchema>

export const ListPartnerAccountsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
          ),
        ),
      ]),
      Sidewalk: v.intersect([
        SidewalkAccountListSchema,
        v.pipe(v.any(), v.description('The Sidewalk account credentials.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPartnerAccountsResponse' }),
)

export type ListPartnerAccountsResponse = v.InferOutput<typeof ListPartnerAccountsResponseSchema>

export const PositionResourceIdentifierSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
  ),
  v.metadata({ ref: 'PositionResourceIdentifier' }),
)

export type PositionResourceIdentifier = v.InferOutput<typeof PositionResourceIdentifierSchema>

export const PositionResourceTypeSchema = v.pipe(
  v.picklist(['WirelessDevice', 'WirelessGateway']),
  v.metadata({ ref: 'PositionResourceType' }),
)

export type PositionResourceType = v.InferOutput<typeof PositionResourceTypeSchema>

export const PositionConfigurationItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceIdentifier: v.intersect([
          PositionResourceIdentifierSchema,
          v.pipe(v.any(), v.description('Resource identifier for the position configuration.')),
        ]),
        ResourceType: v.intersect([
          PositionResourceTypeSchema,
          v.pipe(
            v.any(),
            v.description('Resource type of the resource for the position configuration.'),
          ),
        ]),
        Solvers: v.intersect([
          PositionSolverDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The details of the positioning solver object used to compute the location.',
            ),
          ),
        ]),
        Destination: v.intersect([
          DestinationNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
            ),
          ),
        ]),
      }),
    ),
    v.description('The wrapper for a position configuration.'),
  ),
  v.metadata({ ref: 'PositionConfigurationItem' }),
)

export type PositionConfigurationItem = v.InferOutput<typeof PositionConfigurationItemSchema>

export const PositionConfigurationListSchema = v.pipe(
  v.array(PositionConfigurationItemSchema),
  v.metadata({ ref: 'PositionConfigurationList' }),
)

export type PositionConfigurationList = v.InferOutput<typeof PositionConfigurationListSchema>

export const ListPositionConfigurationsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PositionConfigurationList: v.intersect([
          PositionConfigurationListSchema,
          v.pipe(v.any(), v.description('A list of position configurations.')),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
            ),
          ),
        ]),
      }),
    ),
    v.description('This operation is no longer supported.'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'ListPositionConfigurationsResponse' }),
)

export type ListPositionConfigurationsResponse = v.InferOutput<
  typeof ListPositionConfigurationsResponseSchema
>

export const MessageIdSchema = v.pipe(v.string(), v.metadata({ ref: 'MessageId' }))

export type MessageId = v.InferOutput<typeof MessageIdSchema>

export const TransmitModeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1)),
  v.metadata({ ref: 'TransmitMode' }),
)

export type TransmitMode = v.InferOutput<typeof TransmitModeSchema>

export const DownlinkModeSchema = v.pipe(
  v.picklist(['SEQUENTIAL', 'CONCURRENT', 'USING_UPLINK_GATEWAY']),
  v.metadata({ ref: 'DownlinkMode' }),
)

export type DownlinkMode = v.InferOutput<typeof DownlinkModeSchema>

export const DownlinkFrequencySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(100000000), v.maxValue(1000000000)),
  v.metadata({ ref: 'DownlinkFrequency' }),
)

export type DownlinkFrequency = v.InferOutput<typeof DownlinkFrequencySchema>

export const GatewayListItemSchema = v.pipe(
  v.pipe(
    v.object({
      GatewayId: v.intersect([
        WirelessGatewayIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the wireless gateways that you want to add to the list of gateways when sending downlink messages.',
          ),
        ),
      ]),
      DownlinkFrequency: v.intersect([
        DownlinkFrequencySchema,
        v.pipe(
          v.any(),
          v.description(
            'The frequency to use for the gateways when sending a downlink message to the wireless device.',
          ),
        ),
      ]),
    }),
    v.description(
      'Gateway list item object that specifies the frequency and list of gateways for which the downlink message should be sent.',
    ),
  ),
  v.metadata({ ref: 'GatewayListItem' }),
)

export type GatewayListItem = v.InferOutput<typeof GatewayListItemSchema>

export const GatewayListSchema = v.pipe(
  v.array(GatewayListItemSchema),
  v.metadata({ ref: 'GatewayList' }),
)

export type GatewayList = v.InferOutput<typeof GatewayListSchema>

export const TransmissionIntervalSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(604800)),
  v.metadata({ ref: 'TransmissionInterval' }),
)

export type TransmissionInterval = v.InferOutput<typeof TransmissionIntervalSchema>

export const ParticipatingGatewaysSchema = v.pipe(
  v.pipe(
    v.object({
      DownlinkMode: v.intersect([
        DownlinkModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether to send the downlink message in sequential mode or concurrent mode, or to use only the chosen gateways from the previous uplink message transmission.',
          ),
        ),
      ]),
      GatewayList: v.intersect([
        GatewayListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of gateways that you want to use for sending the downlink data traffic.',
          ),
        ),
      ]),
      TransmissionInterval: v.intersect([
        TransmissionIntervalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The duration of time for which AWS IoT Core for LoRaWAN will wait before transmitting the payload to the next gateway.',
          ),
        ),
      ]),
    }),
    v.description(
      'Specify the list of gateways to which you want to send downlink data traffic when the wireless device is running in class B or class C mode.',
    ),
  ),
  v.metadata({ ref: 'ParticipatingGateways' }),
)

export type ParticipatingGateways = v.InferOutput<typeof ParticipatingGatewaysSchema>

export const LoRaWANSendDataToDeviceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FPort: FPortSchema,
        ParticipatingGateways: v.intersect([
          ParticipatingGatewaysSchema,
          v.pipe(
            v.any(),
            v.description(
              'Choose the gateways that you want to use for the downlink data traffic when the wireless device is running in class B or class C mode.',
            ),
          ),
        ]),
      }),
    ),
    v.description('LoRaWAN router info.'),
  ),
  v.metadata({ ref: 'LoRaWANSendDataToDevice' }),
)

export type LoRaWANSendDataToDevice = v.InferOutput<typeof LoRaWANSendDataToDeviceSchema>

export const DownlinkQueueMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MessageId: v.intersect([
          MessageIdSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The message ID assigned by IoT Wireless to each downlink message, which helps identify the message.',
            ),
          ),
        ]),
        TransmitMode: v.intersect([
          TransmitModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The transmit mode to use for sending data to the wireless device. This can be <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
            ),
          ),
        ]),
        ReceivedAt: v.intersect([
          ISODateTimeStringSchema,
          v.pipe(
            v.any(),
            v.description('The time at which Iot Wireless received the downlink message.'),
          ),
        ]),
        LoRaWAN: LoRaWANSendDataToDeviceSchema,
      }),
    ),
    v.description('The message in the downlink queue.'),
  ),
  v.metadata({ ref: 'DownlinkQueueMessage' }),
)

export type DownlinkQueueMessage = v.InferOutput<typeof DownlinkQueueMessageSchema>

export const DownlinkQueueMessagesListSchema = v.pipe(
  v.array(DownlinkQueueMessageSchema),
  v.metadata({ ref: 'DownlinkQueueMessagesList' }),
)

export type DownlinkQueueMessagesList = v.InferOutput<typeof DownlinkQueueMessagesListSchema>

export const ListQueuedMessagesResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
          ),
        ),
      ]),
      DownlinkQueueMessagesList: v.intersect([
        DownlinkQueueMessagesListSchema,
        v.pipe(v.any(), v.description('The messages in the downlink queue.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListQueuedMessagesResponse' }),
)

export type ListQueuedMessagesResponse = v.InferOutput<typeof ListQueuedMessagesResponseSchema>

export const ServiceProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([
          ServiceProfileArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name of the resource.')),
        ]),
        Name: v.intersect([
          ServiceProfileNameSchema,
          v.pipe(v.any(), v.description('The name of the resource.')),
        ]),
        Id: v.intersect([
          ServiceProfileIdSchema,
          v.pipe(v.any(), v.description('The ID of the service profile.')),
        ]),
      }),
    ),
    v.description('Information about a service profile.'),
  ),
  v.metadata({ ref: 'ServiceProfile' }),
)

export type ServiceProfile = v.InferOutput<typeof ServiceProfileSchema>

export const ServiceProfileListSchema = v.pipe(
  v.array(ServiceProfileSchema),
  v.metadata({ ref: 'ServiceProfileList' }),
)

export type ServiceProfileList = v.InferOutput<typeof ServiceProfileListSchema>

export const ListServiceProfilesResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
          ),
        ),
      ]),
      ServiceProfileList: v.intersect([
        ServiceProfileListSchema,
        v.pipe(v.any(), v.description('The list of service profiles.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListServiceProfilesResponse' }),
)

export type ListServiceProfilesResponse = v.InferOutput<typeof ListServiceProfilesResponseSchema>

export const TagListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
    v.description(
      'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
    ),
  ),
  v.metadata({ ref: 'TagList' }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const WirelessDeviceImportTaskSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ImportTaskIdSchema,
          v.pipe(v.any(), v.description('The ID of the wireless device import task.')),
        ]),
        Arn: v.intersect([
          ImportTaskArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN (Amazon Resource Name) of the wireless device import task.'),
          ),
        ]),
        DestinationName: v.intersect([
          DestinationNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the Sidewalk destination that that describes the IoT rule to route messages from the device in the import task that will be onboarded to AWS IoT Wireless',
            ),
          ),
        ]),
        Sidewalk: v.intersect([
          SidewalkGetStartImportInfoSchema,
          v.pipe(
            v.any(),
            v.description('The Sidewalk-related information of the wireless device import task.'),
          ),
        ]),
        CreationTime: v.intersect([
          CreationTimeSchema,
          v.pipe(v.any(), v.description('The time at which the import task was created.')),
        ]),
        Status: v.intersect([
          ImportTaskStatusSchema,
          v.pipe(
            v.any(),
            v.description('The status information of the wireless device import task.'),
          ),
        ]),
        StatusReason: v.intersect([
          StatusReasonSchema,
          v.pipe(
            v.any(),
            v.description(
              'The reason that provides additional information about the import task status.',
            ),
          ),
        ]),
        InitializedImportedDeviceCount: v.intersect([
          ImportedWirelessDeviceCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The summary information of count of wireless devices that are waiting for the control log to be added to an import task.',
            ),
          ),
        ]),
        PendingImportedDeviceCount: v.intersect([
          ImportedWirelessDeviceCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The summary information of count of wireless devices in an import task that are waiting in the queue to be onboarded.',
            ),
          ),
        ]),
        OnboardedImportedDeviceCount: v.intersect([
          ImportedWirelessDeviceCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The summary information of count of wireless devices in an import task that have been onboarded to the import task.',
            ),
          ),
        ]),
        FailedImportedDeviceCount: v.intersect([
          ImportedWirelessDeviceCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The summary information of count of wireless devices in an import task that failed to onboarded to the import task.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about an import task for wireless devices.'),
  ),
  v.metadata({ ref: 'WirelessDeviceImportTask' }),
)

export type WirelessDeviceImportTask = v.InferOutput<typeof WirelessDeviceImportTaskSchema>

export const WirelessDeviceImportTaskListSchema = v.pipe(
  v.array(WirelessDeviceImportTaskSchema),
  v.metadata({ ref: 'WirelessDeviceImportTaskList' }),
)

export type WirelessDeviceImportTaskList = v.InferOutput<typeof WirelessDeviceImportTaskListSchema>

export const ListWirelessDeviceImportTasksResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to get the next set of results, or <code>null</code> if there are no additional results.',
          ),
        ),
      ]),
      WirelessDeviceImportTaskList: v.intersect([
        WirelessDeviceImportTaskListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of import tasks and summary information of onboarding status of devices in each import task.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListWirelessDeviceImportTasksResponse' }),
)

export type ListWirelessDeviceImportTasksResponse = v.InferOutput<
  typeof ListWirelessDeviceImportTasksResponseSchema
>

export const LoRaWANListDeviceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DevEui: v.intersect([DevEuiSchema, v.pipe(v.any(), v.description('The DevEUI value.'))]),
      }),
    ),
    v.description('LoRaWAN object for list functions.'),
  ),
  v.metadata({ ref: 'LoRaWANListDevice' }),
)

export type LoRaWANListDevice = v.InferOutput<typeof LoRaWANListDeviceSchema>

export const SidewalkListDeviceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AmazonId: v.intersect([
          AmazonIdSchema,
          v.pipe(v.any(), v.description('The Sidewalk Amazon ID.')),
        ]),
        SidewalkId: v.intersect([
          SidewalkIdSchema,
          v.pipe(v.any(), v.description('The sidewalk device identification.')),
        ]),
        SidewalkManufacturingSn: v.intersect([
          SidewalkManufacturingSnSchema,
          v.pipe(v.any(), v.description('The Sidewalk manufacturing series number.')),
        ]),
        DeviceCertificates: v.intersect([
          DeviceCertificateListSchema,
          v.pipe(
            v.any(),
            v.description('The sidewalk device certificates for Ed25519 and P256r1.'),
          ),
        ]),
        DeviceProfileId: v.intersect([
          DeviceProfileIdSchema,
          v.pipe(v.any(), v.description('Sidewalk object used by list functions.')),
        ]),
        Status: v.intersect([
          WirelessDeviceSidewalkStatusSchema,
          v.pipe(
            v.any(),
            v.description('The status of the Sidewalk devices, such as provisioned or registered.'),
          ),
        ]),
      }),
    ),
    v.description('Sidewalk object used by list functions.'),
  ),
  v.metadata({ ref: 'SidewalkListDevice' }),
)

export type SidewalkListDevice = v.InferOutput<typeof SidewalkListDeviceSchema>

export const FuotaDeviceStatusSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The status of a wireless device in a FUOTA task.'),
  ),
  v.metadata({ ref: 'FuotaDeviceStatus' }),
)

export type FuotaDeviceStatus = v.InferOutput<typeof FuotaDeviceStatusSchema>

export const MulticastDeviceStatusSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'MulticastDeviceStatus' }),
)

export type MulticastDeviceStatus = v.InferOutput<typeof MulticastDeviceStatusSchema>

export const McGroupIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(256)),
    v.description('Id of the multicast group.'),
  ),
  v.metadata({ ref: 'McGroupId' }),
)

export type McGroupId = v.InferOutput<typeof McGroupIdSchema>

export const WirelessDeviceStatisticsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([
          WirelessDeviceArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name of the resource.')),
        ]),
        Id: v.intersect([
          WirelessDeviceIdSchema,
          v.pipe(v.any(), v.description('The ID of the wireless device reporting the data.')),
        ]),
        Type: v.intersect([
          WirelessDeviceTypeSchema,
          v.pipe(v.any(), v.description('The wireless device type.')),
        ]),
        Name: v.intersect([
          WirelessDeviceNameSchema,
          v.pipe(v.any(), v.description('The name of the resource.')),
        ]),
        DestinationName: v.intersect([
          DestinationNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the destination to which the device is assigned.'),
          ),
        ]),
        LastUplinkReceivedAt: v.intersect([
          ISODateTimeStringSchema,
          v.pipe(
            v.any(),
            v.description('The date and time when the most recent uplink was received.'),
          ),
        ]),
        LoRaWAN: v.intersect([
          LoRaWANListDeviceSchema,
          v.pipe(v.any(), v.description('LoRaWAN device info.')),
        ]),
        Sidewalk: v.intersect([
          SidewalkListDeviceSchema,
          v.pipe(v.any(), v.description('The Sidewalk account credentials.')),
        ]),
        FuotaDeviceStatus: FuotaDeviceStatusSchema,
        MulticastDeviceStatus: v.intersect([
          MulticastDeviceStatusSchema,
          v.pipe(
            v.any(),
            v.description('The status of the wireless device in the multicast group.'),
          ),
        ]),
        McGroupId: McGroupIdSchema,
      }),
    ),
    v.description("Information about a wireless device's operation."),
  ),
  v.metadata({ ref: 'WirelessDeviceStatistics' }),
)

export type WirelessDeviceStatistics = v.InferOutput<typeof WirelessDeviceStatisticsSchema>

export const WirelessDeviceStatisticsListSchema = v.pipe(
  v.array(WirelessDeviceStatisticsSchema),
  v.metadata({ ref: 'WirelessDeviceStatisticsList' }),
)

export type WirelessDeviceStatisticsList = v.InferOutput<typeof WirelessDeviceStatisticsListSchema>

export const ListWirelessDevicesResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
          ),
        ),
      ]),
      WirelessDeviceList: v.intersect([
        WirelessDeviceStatisticsListSchema,
        v.pipe(v.any(), v.description('The ID of the wireless device.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListWirelessDevicesResponse' }),
)

export type ListWirelessDevicesResponse = v.InferOutput<typeof ListWirelessDevicesResponseSchema>

export const LoRaWANUpdateGatewayTaskEntrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CurrentVersion: v.intersect([
          LoRaWANGatewayVersionSchema,
          v.pipe(
            v.any(),
            v.description('The version of the gateways that should receive the update.'),
          ),
        ]),
        UpdateVersion: v.intersect([
          LoRaWANGatewayVersionSchema,
          v.pipe(v.any(), v.description('The firmware version to update the gateway to.')),
        ]),
      }),
    ),
    v.description('LoRaWANUpdateGatewayTaskEntry object.'),
  ),
  v.metadata({ ref: 'LoRaWANUpdateGatewayTaskEntry' }),
)

export type LoRaWANUpdateGatewayTaskEntry = v.InferOutput<
  typeof LoRaWANUpdateGatewayTaskEntrySchema
>

export const UpdateWirelessGatewayTaskEntrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          WirelessGatewayTaskDefinitionIdSchema,
          v.pipe(v.any(), v.description('The ID of the new wireless gateway task entry.')),
        ]),
        LoRaWAN: v.intersect([
          LoRaWANUpdateGatewayTaskEntrySchema,
          v.pipe(
            v.any(),
            v.description('The properties that relate to the LoRaWAN wireless gateway.'),
          ),
        ]),
        Arn: v.intersect([
          WirelessGatewayTaskDefinitionArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name of the resource.')),
        ]),
      }),
    ),
    v.description('UpdateWirelessGatewayTaskEntry object.'),
  ),
  v.metadata({ ref: 'UpdateWirelessGatewayTaskEntry' }),
)

export type UpdateWirelessGatewayTaskEntry = v.InferOutput<
  typeof UpdateWirelessGatewayTaskEntrySchema
>

export const WirelessGatewayTaskDefinitionListSchema = v.pipe(
  v.array(UpdateWirelessGatewayTaskEntrySchema),
  v.metadata({ ref: 'WirelessGatewayTaskDefinitionList' }),
)

export type WirelessGatewayTaskDefinitionList = v.InferOutput<
  typeof WirelessGatewayTaskDefinitionListSchema
>

export const ListWirelessGatewayTaskDefinitionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
          ),
        ),
      ]),
      TaskDefinitions: v.intersect([
        WirelessGatewayTaskDefinitionListSchema,
        v.pipe(v.any(), v.description('The list of task definitions.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListWirelessGatewayTaskDefinitionsResponse' }),
)

export type ListWirelessGatewayTaskDefinitionsResponse = v.InferOutput<
  typeof ListWirelessGatewayTaskDefinitionsResponseSchema
>

export const WirelessGatewayStatisticsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([
          WirelessGatewayArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name of the resource.')),
        ]),
        Id: v.intersect([
          WirelessGatewayIdSchema,
          v.pipe(v.any(), v.description('The ID of the wireless gateway reporting the data.')),
        ]),
        Name: v.intersect([
          WirelessGatewayNameSchema,
          v.pipe(v.any(), v.description('The name of the resource.')),
        ]),
        Description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the resource.')),
        ]),
        LoRaWAN: v.intersect([
          LoRaWANGatewaySchema,
          v.pipe(v.any(), v.description('LoRaWAN gateway info.')),
        ]),
        LastUplinkReceivedAt: v.intersect([
          ISODateTimeStringSchema,
          v.pipe(
            v.any(),
            v.description('The date and time when the most recent uplink was received.'),
          ),
        ]),
      }),
    ),
    v.description("Information about a wireless gateway's operation."),
  ),
  v.metadata({ ref: 'WirelessGatewayStatistics' }),
)

export type WirelessGatewayStatistics = v.InferOutput<typeof WirelessGatewayStatisticsSchema>

export const WirelessGatewayStatisticsListSchema = v.pipe(
  v.array(WirelessGatewayStatisticsSchema),
  v.metadata({ ref: 'WirelessGatewayStatisticsList' }),
)

export type WirelessGatewayStatisticsList = v.InferOutput<
  typeof WirelessGatewayStatisticsListSchema
>

export const ListWirelessGatewaysResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
          ),
        ),
      ]),
      WirelessGatewayList: v.intersect([
        WirelessGatewayStatisticsListSchema,
        v.pipe(v.any(), v.description('The ID of the wireless gateway.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListWirelessGatewaysResponse' }),
)

export type ListWirelessGatewaysResponse = v.InferOutput<typeof ListWirelessGatewaysResponseSchema>

export const PutPositionConfigurationResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('This operation is no longer supported.'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'PutPositionConfigurationResponse' }),
)

export type PutPositionConfigurationResponse = v.InferOutput<
  typeof PutPositionConfigurationResponseSchema
>

export const SemtechGnssConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Status: v.intersect([
        PositionConfigurationStatusSchema,
        v.pipe(v.any(), v.description('The status indicating whether the solver is enabled.')),
      ]),
      Fec: v.intersect([
        PositionConfigurationFecSchema,
        v.pipe(v.any(), v.description('Whether forward error correction is enabled.')),
      ]),
    }),
    v.description('Information about the Semtech GNSS solver configuration.'),
  ),
  v.metadata({ ref: 'SemtechGnssConfiguration' }),
)

export type SemtechGnssConfiguration = v.InferOutput<typeof SemtechGnssConfigurationSchema>

export const PutResourceLogLevelResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutResourceLogLevelResponse' }),
)

export type PutResourceLogLevelResponse = v.InferOutput<typeof PutResourceLogLevelResponseSchema>

export const ResetAllResourceLogLevelsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ResetAllResourceLogLevelsResponse' }),
)

export type ResetAllResourceLogLevelsResponse = v.InferOutput<
  typeof ResetAllResourceLogLevelsResponseSchema
>

export const ResetResourceLogLevelResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ResetResourceLogLevelResponse' }),
)

export type ResetResourceLogLevelResponse = v.InferOutput<
  typeof ResetResourceLogLevelResponseSchema
>

export const MulticastGroupMessageIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(256)),
    v.description('ID of a multicast group message.'),
  ),
  v.metadata({ ref: 'MulticastGroupMessageId' }),
)

export type MulticastGroupMessageId = v.InferOutput<typeof MulticastGroupMessageIdSchema>

export const SendDataToMulticastGroupResponseSchema = v.pipe(
  v.partial(v.object({ MessageId: MulticastGroupMessageIdSchema })),
  v.metadata({ ref: 'SendDataToMulticastGroupResponse' }),
)

export type SendDataToMulticastGroupResponse = v.InferOutput<
  typeof SendDataToMulticastGroupResponseSchema
>

export const LoRaWANMulticastMetadataSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ FPort: FPortSchema })),
    v.description('The metadata information of the LoRaWAN multicast group.'),
  ),
  v.metadata({ ref: 'LoRaWANMulticastMetadata' }),
)

export type LoRaWANMulticastMetadata = v.InferOutput<typeof LoRaWANMulticastMetadataSchema>

export const SendDataToWirelessDeviceResponseSchema = v.pipe(
  v.partial(
    v.object({
      MessageId: v.intersect([
        MessageIdSchema,
        v.pipe(v.any(), v.description('The ID of the message sent to the wireless device.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'SendDataToWirelessDeviceResponse' }),
)

export type SendDataToWirelessDeviceResponse = v.InferOutput<
  typeof SendDataToWirelessDeviceResponseSchema
>

export const SeqSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(16383)),
  v.metadata({ ref: 'Seq' }),
)

export type Seq = v.InferOutput<typeof SeqSchema>

export const MessageTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'CUSTOM_COMMAND_ID_NOTIFY',
      'CUSTOM_COMMAND_ID_GET',
      'CUSTOM_COMMAND_ID_SET',
      'CUSTOM_COMMAND_ID_RESP',
    ]),
    v.description(
      'Sidewalk device message type. Default value is <code>CUSTOM_COMMAND_ID_NOTIFY</code>.',
    ),
  ),
  v.metadata({ ref: 'MessageType' }),
)

export type MessageType = v.InferOutput<typeof MessageTypeSchema>

export const AckModeRetryDurationSecsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(604800)),
  v.metadata({ ref: 'AckModeRetryDurationSecs' }),
)

export type AckModeRetryDurationSecs = v.InferOutput<typeof AckModeRetryDurationSecsSchema>

export const SidewalkSendDataToDeviceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Seq: v.intersect([SeqSchema, v.pipe(v.any(), v.description('The sequence number.'))]),
        MessageType: MessageTypeSchema,
        AckModeRetryDurationSecs: v.intersect([
          AckModeRetryDurationSecsSchema,
          v.pipe(
            v.any(),
            v.description('The duration of time in seconds to retry sending the ACK.'),
          ),
        ]),
      }),
    ),
    v.description('Information about a Sidewalk router.'),
  ),
  v.metadata({ ref: 'SidewalkSendDataToDevice' }),
)

export type SidewalkSendDataToDevice = v.InferOutput<typeof SidewalkSendDataToDeviceSchema>

export const StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StartBulkAssociateWirelessDeviceWithMulticastGroupResponse' }),
)

export type StartBulkAssociateWirelessDeviceWithMulticastGroupResponse = v.InferOutput<
  typeof StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema
>

export const StartBulkDisassociateWirelessDeviceFromMulticastGroupResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StartBulkDisassociateWirelessDeviceFromMulticastGroupResponse' }),
)

export type StartBulkDisassociateWirelessDeviceFromMulticastGroupResponse = v.InferOutput<
  typeof StartBulkDisassociateWirelessDeviceFromMulticastGroupResponseSchema
>

export const StartFuotaTaskResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StartFuotaTaskResponse' }),
)

export type StartFuotaTaskResponse = v.InferOutput<typeof StartFuotaTaskResponseSchema>

export const StartMulticastGroupSessionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StartMulticastGroupSessionResponse' }),
)

export type StartMulticastGroupSessionResponse = v.InferOutput<
  typeof StartMulticastGroupSessionResponseSchema
>

export const StartSingleWirelessDeviceImportTaskResponseSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([ImportTaskIdSchema, v.pipe(v.any(), v.description('The import task ID.'))]),
      Arn: v.intersect([
        ImportTaskArnSchema,
        v.pipe(v.any(), v.description('The ARN (Amazon Resource Name) of the import task.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartSingleWirelessDeviceImportTaskResponse' }),
)

export type StartSingleWirelessDeviceImportTaskResponse = v.InferOutput<
  typeof StartSingleWirelessDeviceImportTaskResponseSchema
>

export const StartWirelessDeviceImportTaskResponseSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([ImportTaskIdSchema, v.pipe(v.any(), v.description('The import task ID.'))]),
      Arn: v.intersect([
        ImportTaskArnSchema,
        v.pipe(v.any(), v.description('The ARN (Amazon Resource Name) of the import task.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartWirelessDeviceImportTaskResponse' }),
)

export type StartWirelessDeviceImportTaskResponse = v.InferOutput<
  typeof StartWirelessDeviceImportTaskResponseSchema
>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TooManyTagsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyTagsException' }),
)

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const ResultSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2048)),
  v.metadata({ ref: 'Result' }),
)

export type Result = v.InferOutput<typeof ResultSchema>

export const TestWirelessDeviceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Result: v.intersect([
        ResultSchema,
        v.pipe(v.any(), v.description('The result returned by the test.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'TestWirelessDeviceResponse' }),
)

export type TestWirelessDeviceResponse = v.InferOutput<typeof TestWirelessDeviceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const UpdateDestinationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateDestinationResponse' }),
)

export type UpdateDestinationResponse = v.InferOutput<typeof UpdateDestinationResponseSchema>

export const UpdateEventConfigurationByResourceTypesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateEventConfigurationByResourceTypesResponse' }),
)

export type UpdateEventConfigurationByResourceTypesResponse = v.InferOutput<
  typeof UpdateEventConfigurationByResourceTypesResponseSchema
>

export const UpdateFuotaTaskResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateFuotaTaskResponse' }),
)

export type UpdateFuotaTaskResponse = v.InferOutput<typeof UpdateFuotaTaskResponseSchema>

export const UpdateLogLevelsByResourceTypesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateLogLevelsByResourceTypesResponse' }),
)

export type UpdateLogLevelsByResourceTypesResponse = v.InferOutput<
  typeof UpdateLogLevelsByResourceTypesResponseSchema
>

export const UpdateMulticastGroupResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateMulticastGroupResponse' }),
)

export type UpdateMulticastGroupResponse = v.InferOutput<typeof UpdateMulticastGroupResponseSchema>

export const UpdateNetworkAnalyzerConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateNetworkAnalyzerConfigurationResponse' }),
)

export type UpdateNetworkAnalyzerConfigurationResponse = v.InferOutput<
  typeof UpdateNetworkAnalyzerConfigurationResponseSchema
>

export const UpdatePartnerAccountResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdatePartnerAccountResponse' }),
)

export type UpdatePartnerAccountResponse = v.InferOutput<typeof UpdatePartnerAccountResponseSchema>

export const UpdatePositionResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('This operation is no longer supported.'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'UpdatePositionResponse' }),
)

export type UpdatePositionResponse = v.InferOutput<typeof UpdatePositionResponseSchema>

export const UpdateResourceEventConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateResourceEventConfigurationResponse' }),
)

export type UpdateResourceEventConfigurationResponse = v.InferOutput<
  typeof UpdateResourceEventConfigurationResponseSchema
>

export const UpdateResourcePositionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateResourcePositionResponse' }),
)

export type UpdateResourcePositionResponse = v.InferOutput<
  typeof UpdateResourcePositionResponseSchema
>

export const UpdateWirelessDeviceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateWirelessDeviceResponse' }),
)

export type UpdateWirelessDeviceResponse = v.InferOutput<typeof UpdateWirelessDeviceResponseSchema>

export const UpdateAbpV11Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FCntStart: v.intersect([
          FCntStartSchema,
          v.pipe(v.any(), v.description('The FCnt init value.')),
        ]),
      }),
    ),
    v.description('ABP device object for LoRaWAN specification v1.1'),
  ),
  v.metadata({ ref: 'UpdateAbpV1_1' }),
)

export type UpdateAbpV11 = v.InferOutput<typeof UpdateAbpV11Schema>

export const UpdateAbpV10XSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FCntStart: v.intersect([
          FCntStartSchema,
          v.pipe(v.any(), v.description('The FCnt init value.')),
        ]),
      }),
    ),
    v.description('ABP device object for LoRaWAN specification v1.0.x'),
  ),
  v.metadata({ ref: 'UpdateAbpV1_0_x' }),
)

export type UpdateAbpV10X = v.InferOutput<typeof UpdateAbpV10XSchema>

export const UpdateFPortsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Positioning: v.intersect([
          PositioningSchema,
          v.pipe(
            v.any(),
            v.description('Positioning FPorts for the ClockSync, Stream, and GNSS functions.'),
          ),
        ]),
        Applications: v.intersect([
          ApplicationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'LoRaWAN application, which can be used for geolocation by activating positioning.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Object for updating the FPorts information.'),
  ),
  v.metadata({ ref: 'UpdateFPorts' }),
)

export type UpdateFPorts = v.InferOutput<typeof UpdateFPortsSchema>

export const UpdateWirelessDeviceImportTaskResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateWirelessDeviceImportTaskResponse' }),
)

export type UpdateWirelessDeviceImportTaskResponse = v.InferOutput<
  typeof UpdateWirelessDeviceImportTaskResponseSchema
>

export const UpdateWirelessGatewayResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateWirelessGatewayResponse' }),
)

export type UpdateWirelessGatewayResponse = v.InferOutput<
  typeof UpdateWirelessGatewayResponseSchema
>

export const AmazonResourceNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
  v.metadata({ ref: 'AmazonResourceName' }),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const ClientRequestTokenSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description(
      'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
    ),
  ),
  v.metadata({ ref: 'ClientRequestToken' }),
)

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const AssociateAwsAccountWithPartnerAccountRequestSchema = v.pipe(
  v.object({
    Sidewalk: v.intersect([
      SidewalkAccountInfoSchema,
      v.pipe(v.any(), v.description('The Sidewalk account credentials.')),
    ]),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'AssociateAwsAccountWithPartnerAccountRequest' }),
)

export type AssociateAwsAccountWithPartnerAccountRequest = v.InferOutput<
  typeof AssociateAwsAccountWithPartnerAccountRequestSchema
>

export const AssociateMulticastGroupWithFuotaTaskRequestSchema = v.pipe(
  v.object({ MulticastGroupId: MulticastGroupIdSchema }),
  v.metadata({ ref: 'AssociateMulticastGroupWithFuotaTaskRequest' }),
)

export type AssociateMulticastGroupWithFuotaTaskRequest = v.InferOutput<
  typeof AssociateMulticastGroupWithFuotaTaskRequestSchema
>

export const AssociateWirelessDeviceWithFuotaTaskRequestSchema = v.pipe(
  v.object({ WirelessDeviceId: WirelessDeviceIdSchema }),
  v.metadata({ ref: 'AssociateWirelessDeviceWithFuotaTaskRequest' }),
)

export type AssociateWirelessDeviceWithFuotaTaskRequest = v.InferOutput<
  typeof AssociateWirelessDeviceWithFuotaTaskRequestSchema
>

export const AssociateWirelessDeviceWithMulticastGroupRequestSchema = v.pipe(
  v.object({ WirelessDeviceId: WirelessDeviceIdSchema }),
  v.metadata({ ref: 'AssociateWirelessDeviceWithMulticastGroupRequest' }),
)

export type AssociateWirelessDeviceWithMulticastGroupRequest = v.InferOutput<
  typeof AssociateWirelessDeviceWithMulticastGroupRequestSchema
>

export const AssociateWirelessDeviceWithThingRequestSchema = v.pipe(
  v.object({
    ThingArn: v.intersect([
      ThingArnSchema,
      v.pipe(v.any(), v.description('The ARN of the thing to associate with the wireless device.')),
    ]),
  }),
  v.metadata({ ref: 'AssociateWirelessDeviceWithThingRequest' }),
)

export type AssociateWirelessDeviceWithThingRequest = v.InferOutput<
  typeof AssociateWirelessDeviceWithThingRequestSchema
>

export const AssociateWirelessGatewayWithCertificateRequestSchema = v.pipe(
  v.object({
    IotCertificateId: v.intersect([
      IotCertificateIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the certificate to associate with the wireless gateway.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'AssociateWirelessGatewayWithCertificateRequest' }),
)

export type AssociateWirelessGatewayWithCertificateRequest = v.InferOutput<
  typeof AssociateWirelessGatewayWithCertificateRequestSchema
>

export const AssociateWirelessGatewayWithThingRequestSchema = v.pipe(
  v.object({
    ThingArn: v.intersect([
      ThingArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the thing to associate with the wireless gateway.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'AssociateWirelessGatewayWithThingRequest' }),
)

export type AssociateWirelessGatewayWithThingRequest = v.InferOutput<
  typeof AssociateWirelessGatewayWithThingRequestSchema
>

export const CancelMulticastGroupSessionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CancelMulticastGroupSessionRequest' }),
)

export type CancelMulticastGroupSessionRequest = v.InferOutput<
  typeof CancelMulticastGroupSessionRequestSchema
>

export const CellTowersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Gsm: v.intersect([
          GsmListSchema,
          v.pipe(v.any(), v.description('GSM object information.')),
        ]),
        Wcdma: v.intersect([
          WcdmaListSchema,
          v.pipe(v.any(), v.description('WCDMA object information.')),
        ]),
        Tdscdma: v.intersect([
          TdscdmaListSchema,
          v.pipe(v.any(), v.description('TD-SCDMA object information.')),
        ]),
        Lte: v.intersect([
          LteListSchema,
          v.pipe(v.any(), v.description('LTE object information.')),
        ]),
        Cdma: v.intersect([
          CdmaListSchema,
          v.pipe(v.any(), v.description('CDMA object information.')),
        ]),
      }),
    ),
    v.description('The cell towers that were used to perform the measurements.'),
  ),
  v.metadata({ ref: 'CellTowers' }),
)

export type CellTowers = v.InferOutput<typeof CellTowersSchema>

export const CreateDestinationRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      DestinationNameSchema,
      v.pipe(v.any(), v.description('The name of the new resource.')),
    ]),
    ExpressionType: v.intersect([
      ExpressionTypeSchema,
      v.pipe(v.any(), v.description('The type of value in <code>Expression</code>.')),
    ]),
    Expression: v.intersect([
      ExpressionSchema,
      v.pipe(v.any(), v.description('The rule name or topic rule to send messages to.')),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the new resource.')),
      ]),
    ),
    RoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(v.any(), v.description('The ARN of the IAM Role that authorizes the destination.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags to attach to the new destination. Tags are metadata that you can use to manage a resource.',
          ),
        ),
      ]),
    ),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateDestinationRequest' }),
)

export type CreateDestinationRequest = v.InferOutput<typeof CreateDestinationRequestSchema>

export const SidewalkCreateDeviceProfileSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Sidewalk object for creating a device profile.')),
  v.metadata({ ref: 'SidewalkCreateDeviceProfile' }),
)

export type SidewalkCreateDeviceProfile = v.InferOutput<typeof SidewalkCreateDeviceProfileSchema>

export const CreateDeviceProfileRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        DeviceProfileNameSchema,
        v.pipe(v.any(), v.description('The name of the new resource.')),
      ]),
      LoRaWAN: v.intersect([
        LoRaWANDeviceProfileSchema,
        v.pipe(
          v.any(),
          v.description('The device profile information to use to create the device profile.'),
        ),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags to attach to the new device profile. Tags are metadata that you can use to manage a resource.',
          ),
        ),
      ]),
      ClientRequestToken: v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
          ),
        ),
      ]),
      Sidewalk: v.intersect([
        SidewalkCreateDeviceProfileSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Sidewalk-related information for creating the Sidewalk device profile.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDeviceProfileRequest' }),
)

export type CreateDeviceProfileRequest = v.InferOutput<typeof CreateDeviceProfileRequestSchema>

export const LoRaWANFuotaTaskSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ RfRegion: SupportedRfRegionSchema })),
    v.description('The LoRaWAN information used with a FUOTA task.'),
  ),
  v.metadata({ ref: 'LoRaWANFuotaTask' }),
)

export type LoRaWANFuotaTask = v.InferOutput<typeof LoRaWANFuotaTaskSchema>

export const CreateFuotaTaskRequestSchema = v.pipe(
  v.object({
    Name: v.optional(FuotaTaskNameSchema),
    Description: v.optional(DescriptionSchema),
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
    LoRaWAN: v.optional(LoRaWANFuotaTaskSchema),
    FirmwareUpdateImage: FirmwareUpdateImageSchema,
    FirmwareUpdateRole: FirmwareUpdateRoleSchema,
    Tags: v.optional(TagListSchema),
    RedundancyPercent: v.optional(RedundancyPercentSchema),
    FragmentSizeBytes: v.optional(FragmentSizeBytesSchema),
    FragmentIntervalMS: v.optional(FragmentIntervalMSSchema),
  }),
  v.metadata({ ref: 'CreateFuotaTaskRequest' }),
)

export type CreateFuotaTaskRequest = v.InferOutput<typeof CreateFuotaTaskRequestSchema>

export const LoRaWANMulticastSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ RfRegion: SupportedRfRegionSchema, DlClass: DlClassSchema })),
    v.description('The LoRaWAN information that is to be used with the multicast group.'),
  ),
  v.metadata({ ref: 'LoRaWANMulticast' }),
)

export type LoRaWANMulticast = v.InferOutput<typeof LoRaWANMulticastSchema>

export const CreateMulticastGroupRequestSchema = v.pipe(
  v.object({
    Name: v.optional(MulticastGroupNameSchema),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the multicast group.')),
      ]),
    ),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
          ),
        ),
      ]),
    ),
    LoRaWAN: LoRaWANMulticastSchema,
    Tags: v.optional(TagListSchema),
  }),
  v.metadata({ ref: 'CreateMulticastGroupRequest' }),
)

export type CreateMulticastGroupRequest = v.InferOutput<typeof CreateMulticastGroupRequestSchema>

export const CreateNetworkAnalyzerConfigurationRequestSchema = v.pipe(
  v.object({
    Name: NetworkAnalyzerConfigurationNameSchema,
    TraceContent: v.optional(TraceContentSchema),
    WirelessDevices: v.optional(
      v.intersect([
        WirelessDeviceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
          ),
        ),
      ]),
    ),
    WirelessGateways: v.optional(
      v.intersect([
        WirelessGatewayListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
          ),
        ),
      ]),
    ),
    Description: v.optional(DescriptionSchema),
    Tags: v.optional(TagListSchema),
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
  }),
  v.metadata({ ref: 'CreateNetworkAnalyzerConfigurationRequest' }),
)

export type CreateNetworkAnalyzerConfigurationRequest = v.InferOutput<
  typeof CreateNetworkAnalyzerConfigurationRequestSchema
>

export const LoRaWANServiceProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AddGwMetadata: v.intersect([
          AddGwMetadataSchema,
          v.pipe(v.any(), v.description('The AddGWMetaData value.')),
        ]),
        DrMin: v.intersect([DrMinBoxSchema, v.pipe(v.any(), v.description('The DrMin value.'))]),
        DrMax: v.intersect([DrMaxBoxSchema, v.pipe(v.any(), v.description('The DrMax value.'))]),
        PrAllowed: v.intersect([
          PrAllowedSchema,
          v.pipe(
            v.any(),
            v.description('The PRAllowed value that describes whether passive roaming is allowed.'),
          ),
        ]),
        RaAllowed: v.intersect([
          RaAllowedSchema,
          v.pipe(
            v.any(),
            v.description(
              'The RAAllowed value that describes whether roaming activation is allowed.',
            ),
          ),
        ]),
      }),
    ),
    v.description('LoRaWANServiceProfile object.'),
  ),
  v.metadata({ ref: 'LoRaWANServiceProfile' }),
)

export type LoRaWANServiceProfile = v.InferOutput<typeof LoRaWANServiceProfileSchema>

export const CreateServiceProfileRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ServiceProfileNameSchema,
        v.pipe(v.any(), v.description('The name of the new resource.')),
      ]),
      LoRaWAN: v.intersect([
        LoRaWANServiceProfileSchema,
        v.pipe(
          v.any(),
          v.description('The service profile information to use to create the service profile.'),
        ),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags to attach to the new service profile. Tags are metadata that you can use to manage a resource.',
          ),
        ),
      ]),
      ClientRequestToken: v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateServiceProfileRequest' }),
)

export type CreateServiceProfileRequest = v.InferOutput<typeof CreateServiceProfileRequestSchema>

export const SidewalkCreateWirelessDeviceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DeviceProfileId: v.intersect([
          DeviceProfileIdSchema,
          v.pipe(v.any(), v.description('The ID of the Sidewalk device profile.')),
        ]),
      }),
    ),
    v.description('Sidewalk object for creating a wireless device.'),
  ),
  v.metadata({ ref: 'SidewalkCreateWirelessDevice' }),
)

export type SidewalkCreateWirelessDevice = v.InferOutput<typeof SidewalkCreateWirelessDeviceSchema>

export const CreateWirelessDeviceRequestSchema = v.pipe(
  v.object({
    Type: v.intersect([
      WirelessDeviceTypeSchema,
      v.pipe(v.any(), v.description('The wireless device type.')),
    ]),
    Name: v.optional(
      v.intersect([
        WirelessDeviceNameSchema,
        v.pipe(v.any(), v.description('The name of the new resource.')),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the new resource.')),
      ]),
    ),
    DestinationName: v.intersect([
      DestinationNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the destination to assign to the new wireless device.'),
      ),
    ]),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
          ),
        ),
      ]),
    ),
    LoRaWAN: v.optional(
      v.intersect([
        LoRaWANDeviceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The device configuration information to use to create the wireless device.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags to attach to the new wireless device. Tags are metadata that you can use to manage a resource.',
          ),
        ),
      ]),
    ),
    Positioning: v.optional(
      v.intersect([
        PositioningConfigStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
          ),
        ),
      ]),
    ),
    Sidewalk: v.optional(
      v.intersect([
        SidewalkCreateWirelessDeviceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The device configuration information to use to create the Sidewalk device.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateWirelessDeviceRequest' }),
)

export type CreateWirelessDeviceRequest = v.InferOutput<typeof CreateWirelessDeviceRequestSchema>

export const CreateWirelessGatewayRequestSchema = v.pipe(
  v.object({
    Name: v.optional(
      v.intersect([
        WirelessGatewayNameSchema,
        v.pipe(v.any(), v.description('The name of the new resource.')),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the new resource.')),
      ]),
    ),
    LoRaWAN: v.intersect([
      LoRaWANGatewaySchema,
      v.pipe(
        v.any(),
        v.description(
          'The gateway configuration information to use to create the wireless gateway.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags to attach to the new wireless gateway. Tags are metadata that you can use to manage a resource.',
          ),
        ),
      ]),
    ),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateWirelessGatewayRequest' }),
)

export type CreateWirelessGatewayRequest = v.InferOutput<typeof CreateWirelessGatewayRequestSchema>

export const CreateWirelessGatewayTaskDefinitionRequestSchema = v.pipe(
  v.object({
    AutoCreateTasks: v.intersect([
      AutoCreateTasksSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether to automatically create tasks using this task definition for all gateways with the specified current version. If <code>false</code>, the task must me created by calling <code>CreateWirelessGatewayTask</code>.',
        ),
      ),
    ]),
    Name: v.optional(
      v.intersect([
        WirelessGatewayTaskNameSchema,
        v.pipe(v.any(), v.description('The name of the new resource.')),
      ]),
    ),
    Update: v.optional(
      v.intersect([
        UpdateWirelessGatewayTaskCreateSchema,
        v.pipe(v.any(), v.description('Information about the gateways to update.')),
      ]),
    ),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateWirelessGatewayTaskDefinitionRequest' }),
)

export type CreateWirelessGatewayTaskDefinitionRequest = v.InferOutput<
  typeof CreateWirelessGatewayTaskDefinitionRequestSchema
>

export const CreateWirelessGatewayTaskRequestSchema = v.pipe(
  v.object({
    WirelessGatewayTaskDefinitionId: v.intersect([
      WirelessGatewayTaskDefinitionIdSchema,
      v.pipe(v.any(), v.description('The ID of the WirelessGatewayTaskDefinition.')),
    ]),
  }),
  v.metadata({ ref: 'CreateWirelessGatewayTaskRequest' }),
)

export type CreateWirelessGatewayTaskRequest = v.InferOutput<
  typeof CreateWirelessGatewayTaskRequestSchema
>

export const CreationDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'CreationDate' }),
)

export type CreationDate = v.InferOutput<typeof CreationDateSchema>

export const DeleteDestinationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDestinationRequest' }),
)

export type DeleteDestinationRequest = v.InferOutput<typeof DeleteDestinationRequestSchema>

export const DeleteDeviceProfileRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDeviceProfileRequest' }),
)

export type DeleteDeviceProfileRequest = v.InferOutput<typeof DeleteDeviceProfileRequestSchema>

export const DeleteFuotaTaskRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteFuotaTaskRequest' }),
)

export type DeleteFuotaTaskRequest = v.InferOutput<typeof DeleteFuotaTaskRequestSchema>

export const DeleteMulticastGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteMulticastGroupRequest' }),
)

export type DeleteMulticastGroupRequest = v.InferOutput<typeof DeleteMulticastGroupRequestSchema>

export const DeleteNetworkAnalyzerConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteNetworkAnalyzerConfigurationRequest' }),
)

export type DeleteNetworkAnalyzerConfigurationRequest = v.InferOutput<
  typeof DeleteNetworkAnalyzerConfigurationRequestSchema
>

export const DeleteQueuedMessagesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteQueuedMessagesRequest' }),
)

export type DeleteQueuedMessagesRequest = v.InferOutput<typeof DeleteQueuedMessagesRequestSchema>

export const DeleteServiceProfileRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteServiceProfileRequest' }),
)

export type DeleteServiceProfileRequest = v.InferOutput<typeof DeleteServiceProfileRequestSchema>

export const DeleteWirelessDeviceImportTaskRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteWirelessDeviceImportTaskRequest' }),
)

export type DeleteWirelessDeviceImportTaskRequest = v.InferOutput<
  typeof DeleteWirelessDeviceImportTaskRequestSchema
>

export const DeleteWirelessDeviceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteWirelessDeviceRequest' }),
)

export type DeleteWirelessDeviceRequest = v.InferOutput<typeof DeleteWirelessDeviceRequestSchema>

export const DeleteWirelessGatewayRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteWirelessGatewayRequest' }),
)

export type DeleteWirelessGatewayRequest = v.InferOutput<typeof DeleteWirelessGatewayRequestSchema>

export const DeleteWirelessGatewayTaskDefinitionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteWirelessGatewayTaskDefinitionRequest' }),
)

export type DeleteWirelessGatewayTaskDefinitionRequest = v.InferOutput<
  typeof DeleteWirelessGatewayTaskDefinitionRequestSchema
>

export const DeleteWirelessGatewayTaskRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteWirelessGatewayTaskRequest' }),
)

export type DeleteWirelessGatewayTaskRequest = v.InferOutput<
  typeof DeleteWirelessGatewayTaskRequestSchema
>

export const DeregisterWirelessDeviceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeregisterWirelessDeviceRequest' }),
)

export type DeregisterWirelessDeviceRequest = v.InferOutput<
  typeof DeregisterWirelessDeviceRequestSchema
>

export const DeviceNameSchema = v.pipe(v.string(), v.metadata({ ref: 'DeviceName' }))

export type DeviceName = v.InferOutput<typeof DeviceNameSchema>

export const DeviceProfileTypeSchema = v.pipe(
  v.picklist(['Sidewalk', 'LoRaWAN']),
  v.metadata({ ref: 'DeviceProfileType' }),
)

export type DeviceProfileType = v.InferOutput<typeof DeviceProfileTypeSchema>

export const PartnerAccountIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'PartnerAccountId' }),
)

export type PartnerAccountId = v.InferOutput<typeof PartnerAccountIdSchema>

export const PartnerTypeSchema = v.pipe(v.literal('Sidewalk'), v.metadata({ ref: 'PartnerType' }))

export type PartnerType = v.InferOutput<typeof PartnerTypeSchema>

export const DisassociateAwsAccountFromPartnerAccountRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateAwsAccountFromPartnerAccountRequest' }),
)

export type DisassociateAwsAccountFromPartnerAccountRequest = v.InferOutput<
  typeof DisassociateAwsAccountFromPartnerAccountRequestSchema
>

export const DisassociateMulticastGroupFromFuotaTaskRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateMulticastGroupFromFuotaTaskRequest' }),
)

export type DisassociateMulticastGroupFromFuotaTaskRequest = v.InferOutput<
  typeof DisassociateMulticastGroupFromFuotaTaskRequestSchema
>

export const DisassociateWirelessDeviceFromFuotaTaskRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateWirelessDeviceFromFuotaTaskRequest' }),
)

export type DisassociateWirelessDeviceFromFuotaTaskRequest = v.InferOutput<
  typeof DisassociateWirelessDeviceFromFuotaTaskRequestSchema
>

export const DisassociateWirelessDeviceFromMulticastGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateWirelessDeviceFromMulticastGroupRequest' }),
)

export type DisassociateWirelessDeviceFromMulticastGroupRequest = v.InferOutput<
  typeof DisassociateWirelessDeviceFromMulticastGroupRequestSchema
>

export const DisassociateWirelessDeviceFromThingRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateWirelessDeviceFromThingRequest' }),
)

export type DisassociateWirelessDeviceFromThingRequest = v.InferOutput<
  typeof DisassociateWirelessDeviceFromThingRequestSchema
>

export const DisassociateWirelessGatewayFromCertificateRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateWirelessGatewayFromCertificateRequest' }),
)

export type DisassociateWirelessGatewayFromCertificateRequest = v.InferOutput<
  typeof DisassociateWirelessGatewayFromCertificateRequestSchema
>

export const DisassociateWirelessGatewayFromThingRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateWirelessGatewayFromThingRequest' }),
)

export type DisassociateWirelessGatewayFromThingRequest = v.InferOutput<
  typeof DisassociateWirelessGatewayFromThingRequestSchema
>

export const EventNotificationResourceTypeSchema = v.pipe(
  v.picklist(['SidewalkAccount', 'WirelessDevice', 'WirelessGateway']),
  v.metadata({ ref: 'EventNotificationResourceType' }),
)

export type EventNotificationResourceType = v.InferOutput<
  typeof EventNotificationResourceTypeSchema
>

export const GetDestinationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetDestinationRequest' }),
)

export type GetDestinationRequest = v.InferOutput<typeof GetDestinationRequestSchema>

export const GetDeviceProfileRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetDeviceProfileRequest' }),
)

export type GetDeviceProfileRequest = v.InferOutput<typeof GetDeviceProfileRequestSchema>

export const GetEventConfigurationByResourceTypesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetEventConfigurationByResourceTypesRequest' }),
)

export type GetEventConfigurationByResourceTypesRequest = v.InferOutput<
  typeof GetEventConfigurationByResourceTypesRequestSchema
>

export const GetFuotaTaskRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetFuotaTaskRequest' }),
)

export type GetFuotaTaskRequest = v.InferOutput<typeof GetFuotaTaskRequestSchema>

export const GetLogLevelsByResourceTypesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetLogLevelsByResourceTypesRequest' }),
)

export type GetLogLevelsByResourceTypesRequest = v.InferOutput<
  typeof GetLogLevelsByResourceTypesRequestSchema
>

export const GetMulticastGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetMulticastGroupRequest' }),
)

export type GetMulticastGroupRequest = v.InferOutput<typeof GetMulticastGroupRequestSchema>

export const GetMulticastGroupSessionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetMulticastGroupSessionRequest' }),
)

export type GetMulticastGroupSessionRequest = v.InferOutput<
  typeof GetMulticastGroupSessionRequestSchema
>

export const GetNetworkAnalyzerConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetNetworkAnalyzerConfigurationRequest' }),
)

export type GetNetworkAnalyzerConfigurationRequest = v.InferOutput<
  typeof GetNetworkAnalyzerConfigurationRequestSchema
>

export const GetPartnerAccountRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetPartnerAccountRequest' }),
)

export type GetPartnerAccountRequest = v.InferOutput<typeof GetPartnerAccountRequestSchema>

export const GetPositionConfigurationRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('This operation is no longer supported.'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'GetPositionConfigurationRequest' }),
)

export type GetPositionConfigurationRequest = v.InferOutput<
  typeof GetPositionConfigurationRequestSchema
>

export const WiFiAccessPointsSchema = v.pipe(
  v.array(WiFiAccessPointSchema),
  v.metadata({ ref: 'WiFiAccessPoints' }),
)

export type WiFiAccessPoints = v.InferOutput<typeof WiFiAccessPointsSchema>

export const IpSchema = v.pipe(
  v.pipe(
    v.object({
      IpAddress: v.intersect([
        IPAddressSchema,
        v.pipe(v.any(), v.description('IP address information.')),
      ]),
    }),
    v.description('IP address used for resolving device location.'),
  ),
  v.metadata({ ref: 'Ip' }),
)

export type Ip = v.InferOutput<typeof IpSchema>

export const GnssSchema = v.pipe(
  v.pipe(
    v.object({
      Payload: v.intersect([
        GnssNavSchema,
        v.pipe(
          v.any(),
          v.description(
            'Payload that contains the GNSS scan result, or NAV message, in hexadecimal notation.',
          ),
        ),
      ]),
      CaptureTime: v.optional(
        v.intersect([
          GPSTSchema,
          v.pipe(
            v.any(),
            v.description(
              'Optional parameter that gives an estimate of the time when the GNSS scan information is taken, in seconds GPS time (GPST). If capture time is not specified, the local server time is used.',
            ),
          ),
        ]),
      ),
      CaptureTimeAccuracy: v.optional(
        v.intersect([
          CaptureTimeAccuracySchema,
          v.pipe(
            v.any(),
            v.description(
              'Optional value that gives the capture time estimate accuracy, in seconds. If capture time accuracy is not specified, default value of 300 is used.',
            ),
          ),
        ]),
      ),
      AssistPosition: v.optional(
        v.intersect([
          AssistPositionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Optional assistance position information, specified using latitude and longitude values in degrees. The coordinates are inside the WGS84 reference frame.',
            ),
          ),
        ]),
      ),
      AssistAltitude: v.optional(
        v.intersect([
          CoordinateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Optional assistance altitude, which is the altitude of the device at capture time, specified in meters above the WGS84 reference ellipsoid.',
            ),
          ),
        ]),
      ),
      Use2DSolver: v.optional(
        v.intersect([
          Use2DSolverSchema,
          v.pipe(
            v.any(),
            v.description(
              'Optional parameter that forces 2D solve, which modifies the positioning algorithm to a 2D solution problem. When this parameter is specified, the assistance altitude should have an accuracy of at least 10 meters.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Global navigation satellite system (GNSS) object used for positioning.'),
  ),
  v.metadata({ ref: 'Gnss' }),
)

export type Gnss = v.InferOutput<typeof GnssSchema>

export const GetPositionEstimateRequestSchema = v.pipe(
  v.partial(
    v.object({
      WiFiAccessPoints: v.intersect([
        WiFiAccessPointsSchema,
        v.pipe(
          v.any(),
          v.description(
            "Retrieves an estimated device position by resolving WLAN measurement data. The position is resolved using HERE's Wi-Fi based solver.",
          ),
        ),
      ]),
      CellTowers: v.intersect([
        CellTowersSchema,
        v.pipe(
          v.any(),
          v.description(
            "Retrieves an estimated device position by resolving measurement data from cellular radio towers. The position is resolved using HERE's cellular-based solver.",
          ),
        ),
      ]),
      Ip: v.intersect([
        IpSchema,
        v.pipe(
          v.any(),
          v.description(
            "Retrieves an estimated device position by resolving the IP address information from the device. The position is resolved using MaxMind's IP-based solver.",
          ),
        ),
      ]),
      Gnss: v.intersect([
        GnssSchema,
        v.pipe(
          v.any(),
          v.description(
            'Retrieves an estimated device position by resolving the global navigation satellite system (GNSS) scan data. The position is resolved using the GNSS solver powered by LoRa Cloud.',
          ),
        ),
      ]),
      Timestamp: v.intersect([
        CreationDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional information that specifies the time when the position information will be resolved. It uses the Unix timestamp format. If not specified, the time at which the request was received will be used.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetPositionEstimateRequest' }),
)

export type GetPositionEstimateRequest = v.InferOutput<typeof GetPositionEstimateRequestSchema>

export const GetPositionRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('This operation is no longer supported.'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'GetPositionRequest' }),
)

export type GetPositionRequest = v.InferOutput<typeof GetPositionRequestSchema>

export const GetResourceEventConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetResourceEventConfigurationRequest' }),
)

export type GetResourceEventConfigurationRequest = v.InferOutput<
  typeof GetResourceEventConfigurationRequestSchema
>

export const ResourceIdentifierSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(256)),
    v.description(
      'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
    ),
  ),
  v.metadata({ ref: 'ResourceIdentifier' }),
)

export type ResourceIdentifier = v.InferOutput<typeof ResourceIdentifierSchema>

export const ResourceTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'ResourceType' }))

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const GetResourceLogLevelRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetResourceLogLevelRequest' }),
)

export type GetResourceLogLevelRequest = v.InferOutput<typeof GetResourceLogLevelRequestSchema>

export const GetResourcePositionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetResourcePositionRequest' }),
)

export type GetResourcePositionRequest = v.InferOutput<typeof GetResourcePositionRequestSchema>

export const GetServiceEndpointRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetServiceEndpointRequest' }),
)

export type GetServiceEndpointRequest = v.InferOutput<typeof GetServiceEndpointRequestSchema>

export const GetServiceProfileRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetServiceProfileRequest' }),
)

export type GetServiceProfileRequest = v.InferOutput<typeof GetServiceProfileRequestSchema>

export const GetWirelessDeviceImportTaskRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetWirelessDeviceImportTaskRequest' }),
)

export type GetWirelessDeviceImportTaskRequest = v.InferOutput<
  typeof GetWirelessDeviceImportTaskRequestSchema
>

export const WirelessDeviceIdTypeSchema = v.pipe(
  v.picklist(['WirelessDeviceId', 'DevEui', 'ThingName', 'SidewalkManufacturingSn']),
  v.metadata({ ref: 'WirelessDeviceIdType' }),
)

export type WirelessDeviceIdType = v.InferOutput<typeof WirelessDeviceIdTypeSchema>

export const GetWirelessDeviceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetWirelessDeviceRequest' }),
)

export type GetWirelessDeviceRequest = v.InferOutput<typeof GetWirelessDeviceRequestSchema>

export const GetWirelessDeviceStatisticsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetWirelessDeviceStatisticsRequest' }),
)

export type GetWirelessDeviceStatisticsRequest = v.InferOutput<
  typeof GetWirelessDeviceStatisticsRequestSchema
>

export const GetWirelessGatewayCertificateRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetWirelessGatewayCertificateRequest' }),
)

export type GetWirelessGatewayCertificateRequest = v.InferOutput<
  typeof GetWirelessGatewayCertificateRequestSchema
>

export const GetWirelessGatewayFirmwareInformationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetWirelessGatewayFirmwareInformationRequest' }),
)

export type GetWirelessGatewayFirmwareInformationRequest = v.InferOutput<
  typeof GetWirelessGatewayFirmwareInformationRequestSchema
>

export const WirelessGatewayIdTypeSchema = v.pipe(
  v.picklist(['GatewayEui', 'WirelessGatewayId', 'ThingName']),
  v.metadata({ ref: 'WirelessGatewayIdType' }),
)

export type WirelessGatewayIdType = v.InferOutput<typeof WirelessGatewayIdTypeSchema>

export const GetWirelessGatewayRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetWirelessGatewayRequest' }),
)

export type GetWirelessGatewayRequest = v.InferOutput<typeof GetWirelessGatewayRequestSchema>

export const GetWirelessGatewayStatisticsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetWirelessGatewayStatisticsRequest' }),
)

export type GetWirelessGatewayStatisticsRequest = v.InferOutput<
  typeof GetWirelessGatewayStatisticsRequestSchema
>

export const GetWirelessGatewayTaskDefinitionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetWirelessGatewayTaskDefinitionRequest' }),
)

export type GetWirelessGatewayTaskDefinitionRequest = v.InferOutput<
  typeof GetWirelessGatewayTaskDefinitionRequestSchema
>

export const GetWirelessGatewayTaskRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetWirelessGatewayTaskRequest' }),
)

export type GetWirelessGatewayTaskRequest = v.InferOutput<
  typeof GetWirelessGatewayTaskRequestSchema
>

export const MaxResultsSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(250)),
    v.description('The maximum number of results to return in this operation.'),
  ),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListDestinationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListDestinationsRequest' }),
)

export type ListDestinationsRequest = v.InferOutput<typeof ListDestinationsRequestSchema>

export const ListDeviceProfilesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListDeviceProfilesRequest' }),
)

export type ListDeviceProfilesRequest = v.InferOutput<typeof ListDeviceProfilesRequestSchema>

export const ListDevicesForWirelessDeviceImportTaskRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListDevicesForWirelessDeviceImportTaskRequest' }),
)

export type ListDevicesForWirelessDeviceImportTaskRequest = v.InferOutput<
  typeof ListDevicesForWirelessDeviceImportTaskRequestSchema
>

export const ListEventConfigurationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListEventConfigurationsRequest' }),
)

export type ListEventConfigurationsRequest = v.InferOutput<
  typeof ListEventConfigurationsRequestSchema
>

export const ListFuotaTasksRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListFuotaTasksRequest' }),
)

export type ListFuotaTasksRequest = v.InferOutput<typeof ListFuotaTasksRequestSchema>

export const ListMulticastGroupsByFuotaTaskRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListMulticastGroupsByFuotaTaskRequest' }),
)

export type ListMulticastGroupsByFuotaTaskRequest = v.InferOutput<
  typeof ListMulticastGroupsByFuotaTaskRequestSchema
>

export const ListMulticastGroupsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListMulticastGroupsRequest' }),
)

export type ListMulticastGroupsRequest = v.InferOutput<typeof ListMulticastGroupsRequestSchema>

export const ListNetworkAnalyzerConfigurationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListNetworkAnalyzerConfigurationsRequest' }),
)

export type ListNetworkAnalyzerConfigurationsRequest = v.InferOutput<
  typeof ListNetworkAnalyzerConfigurationsRequestSchema
>

export const ListPartnerAccountsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListPartnerAccountsRequest' }),
)

export type ListPartnerAccountsRequest = v.InferOutput<typeof ListPartnerAccountsRequestSchema>

export const ListPositionConfigurationsRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('This operation is no longer supported.'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'ListPositionConfigurationsRequest' }),
)

export type ListPositionConfigurationsRequest = v.InferOutput<
  typeof ListPositionConfigurationsRequestSchema
>

export const ListQueuedMessagesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListQueuedMessagesRequest' }),
)

export type ListQueuedMessagesRequest = v.InferOutput<typeof ListQueuedMessagesRequestSchema>

export const ListServiceProfilesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListServiceProfilesRequest' }),
)

export type ListServiceProfilesRequest = v.InferOutput<typeof ListServiceProfilesRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListWirelessDeviceImportTasksRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListWirelessDeviceImportTasksRequest' }),
)

export type ListWirelessDeviceImportTasksRequest = v.InferOutput<
  typeof ListWirelessDeviceImportTasksRequestSchema
>

export const ListWirelessDevicesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListWirelessDevicesRequest' }),
)

export type ListWirelessDevicesRequest = v.InferOutput<typeof ListWirelessDevicesRequestSchema>

export const WirelessGatewayTaskDefinitionTypeSchema = v.pipe(
  v.literal('UPDATE'),
  v.metadata({ ref: 'WirelessGatewayTaskDefinitionType' }),
)

export type WirelessGatewayTaskDefinitionType = v.InferOutput<
  typeof WirelessGatewayTaskDefinitionTypeSchema
>

export const ListWirelessGatewayTaskDefinitionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListWirelessGatewayTaskDefinitionsRequest' }),
)

export type ListWirelessGatewayTaskDefinitionsRequest = v.InferOutput<
  typeof ListWirelessGatewayTaskDefinitionsRequestSchema
>

export const ListWirelessGatewaysRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListWirelessGatewaysRequest' }),
)

export type ListWirelessGatewaysRequest = v.InferOutput<typeof ListWirelessGatewaysRequestSchema>

export const LoRaWANStartFuotaTaskSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ StartTime: StartTimeSchema })),
    v.description('The LoRaWAN information used to start a FUOTA task.'),
  ),
  v.metadata({ ref: 'LoRaWANStartFuotaTask' }),
)

export type LoRaWANStartFuotaTask = v.InferOutput<typeof LoRaWANStartFuotaTaskSchema>

export const LoRaWANUpdateDeviceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DeviceProfileId: v.intersect([
          DeviceProfileIdSchema,
          v.pipe(v.any(), v.description('The ID of the device profile for the wireless device.')),
        ]),
        ServiceProfileId: v.intersect([
          ServiceProfileIdSchema,
          v.pipe(v.any(), v.description('The ID of the service profile.')),
        ]),
        AbpV1_1: v.intersect([
          UpdateAbpV11Schema,
          v.pipe(v.any(), v.description('ABP device object for update APIs for v1.1')),
        ]),
        AbpV1_0_x: v.intersect([
          UpdateAbpV10XSchema,
          v.pipe(v.any(), v.description('ABP device object for update APIs for v1.0.x')),
        ]),
        FPorts: v.intersect([
          UpdateFPortsSchema,
          v.pipe(
            v.any(),
            v.description('FPorts object for the positioning information of the device.'),
          ),
        ]),
      }),
    ),
    v.description('LoRaWAN object for update functions.'),
  ),
  v.metadata({ ref: 'LoRaWANUpdateDevice' }),
)

export type LoRaWANUpdateDevice = v.InferOutput<typeof LoRaWANUpdateDeviceSchema>

export const MulticastWirelessMetadataSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ LoRaWAN: LoRaWANMulticastMetadataSchema })),
    v.description('Wireless metadata that is to be sent to multicast group.'),
  ),
  v.metadata({ ref: 'MulticastWirelessMetadata' }),
)

export type MulticastWirelessMetadata = v.InferOutput<typeof MulticastWirelessMetadataSchema>

export const PayloadDataSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
      v.maxCodePoints(2048),
    ),
    v.description('The binary to be sent to the end device, encoded in base64.'),
  ),
  v.metadata({ ref: 'PayloadData' }),
)

export type PayloadData = v.InferOutput<typeof PayloadDataSchema>

export const PositionSolverConfigurationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SemtechGnss: v.intersect([
          SemtechGnssConfigurationSchema,
          v.pipe(v.any(), v.description('The Semtech GNSS solver configuration object.')),
        ]),
      }),
    ),
    v.description('The wrapper for position solver configurations.'),
  ),
  v.metadata({ ref: 'PositionSolverConfigurations' }),
)

export type PositionSolverConfigurations = v.InferOutput<typeof PositionSolverConfigurationsSchema>

export const PutPositionConfigurationRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Solvers: v.intersect([
          PositionSolverConfigurationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The positioning solvers used to update the position configuration of the resource.',
            ),
          ),
        ]),
        Destination: v.intersect([
          DestinationNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
            ),
          ),
        ]),
      }),
    ),
    v.description('This operation is no longer supported.'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'PutPositionConfigurationRequest' }),
)

export type PutPositionConfigurationRequest = v.InferOutput<
  typeof PutPositionConfigurationRequestSchema
>

export const PutResourceLogLevelRequestSchema = v.pipe(
  v.object({ LogLevel: LogLevelSchema }),
  v.metadata({ ref: 'PutResourceLogLevelRequest' }),
)

export type PutResourceLogLevelRequest = v.InferOutput<typeof PutResourceLogLevelRequestSchema>

export const QueryStringSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(4096)),
    v.description(
      'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
    ),
  ),
  v.metadata({ ref: 'QueryString' }),
)

export type QueryString = v.InferOutput<typeof QueryStringSchema>

export const ResetAllResourceLogLevelsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ResetAllResourceLogLevelsRequest' }),
)

export type ResetAllResourceLogLevelsRequest = v.InferOutput<
  typeof ResetAllResourceLogLevelsRequestSchema
>

export const ResetResourceLogLevelRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ResetResourceLogLevelRequest' }),
)

export type ResetResourceLogLevelRequest = v.InferOutput<typeof ResetResourceLogLevelRequestSchema>

export const SendDataToMulticastGroupRequestSchema = v.pipe(
  v.object({ PayloadData: PayloadDataSchema, WirelessMetadata: MulticastWirelessMetadataSchema }),
  v.metadata({ ref: 'SendDataToMulticastGroupRequest' }),
)

export type SendDataToMulticastGroupRequest = v.InferOutput<
  typeof SendDataToMulticastGroupRequestSchema
>

export const WirelessMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LoRaWAN: v.intersect([
          LoRaWANSendDataToDeviceSchema,
          v.pipe(v.any(), v.description('LoRaWAN device info.')),
        ]),
        Sidewalk: v.intersect([
          SidewalkSendDataToDeviceSchema,
          v.pipe(v.any(), v.description('The Sidewalk account credentials.')),
        ]),
      }),
    ),
    v.description('WirelessMetadata object.'),
  ),
  v.metadata({ ref: 'WirelessMetadata' }),
)

export type WirelessMetadata = v.InferOutput<typeof WirelessMetadataSchema>

export const SendDataToWirelessDeviceRequestSchema = v.pipe(
  v.object({
    TransmitMode: v.intersect([
      TransmitModeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The transmit mode to use to send data to the wireless device. Can be: <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
        ),
      ),
    ]),
    PayloadData: PayloadDataSchema,
    WirelessMetadata: v.optional(
      v.intersect([
        WirelessMetadataSchema,
        v.pipe(v.any(), v.description('Metadata about the message request.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'SendDataToWirelessDeviceRequest' }),
)

export type SendDataToWirelessDeviceRequest = v.InferOutput<
  typeof SendDataToWirelessDeviceRequestSchema
>

export const SidewalkSingleStartImportInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SidewalkManufacturingSn: v.intersect([
          SidewalkManufacturingSnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Sidewalk manufacturing serial number (SMSN) of the device added to the import task.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about an import task created for an individual Sidewalk device.'),
  ),
  v.metadata({ ref: 'SidewalkSingleStartImportInfo' }),
)

export type SidewalkSingleStartImportInfo = v.InferOutput<
  typeof SidewalkSingleStartImportInfoSchema
>

export const SidewalkStartImportInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DeviceCreationFile: v.intersect([
          DeviceCreationFileSchema,
          v.pipe(
            v.any(),
            v.description(
              "The CSV file contained in an S3 bucket that's used for adding devices to an import task.",
            ),
          ),
        ]),
        Role: v.intersect([
          RoleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The IAM role that allows AWS IoT Wireless to access the CSV file in the S3 bucket.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about an import task created for bulk provisioning.'),
  ),
  v.metadata({ ref: 'SidewalkStartImportInfo' }),
)

export type SidewalkStartImportInfo = v.InferOutput<typeof SidewalkStartImportInfoSchema>

export const SidewalkUpdateAccountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AppServerPrivateKey: v.intersect([
          AppServerPrivateKeySchema,
          v.pipe(v.any(), v.description('The new Sidewalk application server private key.')),
        ]),
      }),
    ),
    v.description('Sidewalk update.'),
  ),
  v.metadata({ ref: 'SidewalkUpdateAccount' }),
)

export type SidewalkUpdateAccount = v.InferOutput<typeof SidewalkUpdateAccountSchema>

export const SidewalkUpdateImportInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DeviceCreationFile: v.intersect([
          DeviceCreationFileSchema,
          v.pipe(
            v.any(),
            v.description(
              "The CSV file contained in an S3 bucket that's used for appending devices to an existing import task.",
            ),
          ),
        ]),
      }),
    ),
    v.description('Sidewalk object information for updating an import task.'),
  ),
  v.metadata({ ref: 'SidewalkUpdateImportInfo' }),
)

export type SidewalkUpdateImportInfo = v.InferOutput<typeof SidewalkUpdateImportInfoSchema>

export const StartBulkAssociateWirelessDeviceWithMulticastGroupRequestSchema = v.pipe(
  v.partial(v.object({ QueryString: QueryStringSchema, Tags: TagListSchema })),
  v.metadata({ ref: 'StartBulkAssociateWirelessDeviceWithMulticastGroupRequest' }),
)

export type StartBulkAssociateWirelessDeviceWithMulticastGroupRequest = v.InferOutput<
  typeof StartBulkAssociateWirelessDeviceWithMulticastGroupRequestSchema
>

export const StartBulkDisassociateWirelessDeviceFromMulticastGroupRequestSchema = v.pipe(
  v.partial(v.object({ QueryString: QueryStringSchema, Tags: TagListSchema })),
  v.metadata({ ref: 'StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest' }),
)

export type StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest = v.InferOutput<
  typeof StartBulkDisassociateWirelessDeviceFromMulticastGroupRequestSchema
>

export const StartFuotaTaskRequestSchema = v.pipe(
  v.partial(v.object({ LoRaWAN: LoRaWANStartFuotaTaskSchema })),
  v.metadata({ ref: 'StartFuotaTaskRequest' }),
)

export type StartFuotaTaskRequest = v.InferOutput<typeof StartFuotaTaskRequestSchema>

export const StartMulticastGroupSessionRequestSchema = v.pipe(
  v.object({ LoRaWAN: LoRaWANMulticastSessionSchema }),
  v.metadata({ ref: 'StartMulticastGroupSessionRequest' }),
)

export type StartMulticastGroupSessionRequest = v.InferOutput<
  typeof StartMulticastGroupSessionRequestSchema
>

export const StartSingleWirelessDeviceImportTaskRequestSchema = v.pipe(
  v.object({
    DestinationName: v.intersect([
      DestinationNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the Sidewalk destination that describes the IoT rule to route messages from the device in the import task that will be onboarded to AWS IoT Wireless.',
        ),
      ),
    ]),
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
    DeviceName: v.optional(
      v.intersect([
        DeviceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the wireless device for which an import task is being started.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(TagListSchema),
    Sidewalk: v.intersect([
      SidewalkSingleStartImportInfoSchema,
      v.pipe(
        v.any(),
        v.description('The Sidewalk-related parameters for importing a single wireless device.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartSingleWirelessDeviceImportTaskRequest' }),
)

export type StartSingleWirelessDeviceImportTaskRequest = v.InferOutput<
  typeof StartSingleWirelessDeviceImportTaskRequestSchema
>

export const StartWirelessDeviceImportTaskRequestSchema = v.pipe(
  v.object({
    DestinationName: v.intersect([
      DestinationNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the Sidewalk destination that describes the IoT rule to route messages from the devices in the import task that are onboarded to AWS IoT Wireless.',
        ),
      ),
    ]),
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
    Tags: v.optional(TagListSchema),
    Sidewalk: v.intersect([
      SidewalkStartImportInfoSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Sidewalk-related parameters for importing wireless devices that need to be provisioned in bulk.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartWirelessDeviceImportTaskRequest' }),
)

export type StartWirelessDeviceImportTaskRequest = v.InferOutput<
  typeof StartWirelessDeviceImportTaskRequestSchema
>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Adds to or modifies the tags of the given resource. Tags are metadata that you can use to manage a resource.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const TestWirelessDeviceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TestWirelessDeviceRequest' }),
)

export type TestWirelessDeviceRequest = v.InferOutput<typeof TestWirelessDeviceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateDestinationRequestSchema = v.pipe(
  v.partial(
    v.object({
      ExpressionType: v.intersect([
        ExpressionTypeSchema,
        v.pipe(v.any(), v.description('The type of value in <code>Expression</code>.')),
      ]),
      Expression: v.intersect([
        ExpressionSchema,
        v.pipe(v.any(), v.description('The new rule name or topic rule to send messages to.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A new description of the resource.')),
      ]),
      RoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(v.any(), v.description('The ARN of the IAM Role that authorizes the destination.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateDestinationRequest' }),
)

export type UpdateDestinationRequest = v.InferOutput<typeof UpdateDestinationRequestSchema>

export const UpdateEventConfigurationByResourceTypesRequestSchema = v.pipe(
  v.partial(
    v.object({
      DeviceRegistrationState: v.intersect([
        DeviceRegistrationStateResourceTypeEventConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Device registration state resource type event configuration object for enabling and disabling wireless gateway topic.',
          ),
        ),
      ]),
      Proximity: v.intersect([
        ProximityResourceTypeEventConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Proximity resource type event configuration object for enabling and disabling wireless gateway topic.',
          ),
        ),
      ]),
      Join: v.intersect([
        JoinResourceTypeEventConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Join resource type event configuration object for enabling and disabling wireless device topic.',
          ),
        ),
      ]),
      ConnectionStatus: v.intersect([
        ConnectionStatusResourceTypeEventConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Connection status resource type event configuration object for enabling and disabling wireless gateway topic.',
          ),
        ),
      ]),
      MessageDeliveryStatus: v.intersect([
        MessageDeliveryStatusResourceTypeEventConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Message delivery status resource type event configuration object for enabling and disabling wireless device topic.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateEventConfigurationByResourceTypesRequest' }),
)

export type UpdateEventConfigurationByResourceTypesRequest = v.InferOutput<
  typeof UpdateEventConfigurationByResourceTypesRequestSchema
>

export const UpdateFuotaTaskRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: FuotaTaskNameSchema,
      Description: DescriptionSchema,
      LoRaWAN: LoRaWANFuotaTaskSchema,
      FirmwareUpdateImage: FirmwareUpdateImageSchema,
      FirmwareUpdateRole: FirmwareUpdateRoleSchema,
      RedundancyPercent: RedundancyPercentSchema,
      FragmentSizeBytes: FragmentSizeBytesSchema,
      FragmentIntervalMS: FragmentIntervalMSSchema,
    }),
  ),
  v.metadata({ ref: 'UpdateFuotaTaskRequest' }),
)

export type UpdateFuotaTaskRequest = v.InferOutput<typeof UpdateFuotaTaskRequestSchema>

export const UpdateLogLevelsByResourceTypesRequestSchema = v.pipe(
  v.partial(
    v.object({
      DefaultLogLevel: LogLevelSchema,
      WirelessDeviceLogOptions: WirelessDeviceLogOptionListSchema,
      WirelessGatewayLogOptions: WirelessGatewayLogOptionListSchema,
    }),
  ),
  v.metadata({ ref: 'UpdateLogLevelsByResourceTypesRequest' }),
)

export type UpdateLogLevelsByResourceTypesRequest = v.InferOutput<
  typeof UpdateLogLevelsByResourceTypesRequestSchema
>

export const UpdateMulticastGroupRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: MulticastGroupNameSchema,
      Description: DescriptionSchema,
      LoRaWAN: LoRaWANMulticastSchema,
    }),
  ),
  v.metadata({ ref: 'UpdateMulticastGroupRequest' }),
)

export type UpdateMulticastGroupRequest = v.InferOutput<typeof UpdateMulticastGroupRequestSchema>

export const UpdateNetworkAnalyzerConfigurationRequestSchema = v.pipe(
  v.partial(
    v.object({
      TraceContent: TraceContentSchema,
      WirelessDevicesToAdd: v.intersect([
        WirelessDeviceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
          ),
        ),
      ]),
      WirelessDevicesToRemove: v.intersect([
        WirelessDeviceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Wireless device resources to remove from the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resources to remove in the input array.',
          ),
        ),
      ]),
      WirelessGatewaysToAdd: v.intersect([
        WirelessGatewayListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
          ),
        ),
      ]),
      WirelessGatewaysToRemove: v.intersect([
        WirelessGatewayListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Wireless gateway resources to remove from the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resources to remove in the input array.',
          ),
        ),
      ]),
      Description: DescriptionSchema,
    }),
  ),
  v.metadata({ ref: 'UpdateNetworkAnalyzerConfigurationRequest' }),
)

export type UpdateNetworkAnalyzerConfigurationRequest = v.InferOutput<
  typeof UpdateNetworkAnalyzerConfigurationRequestSchema
>

export const UpdatePartnerAccountRequestSchema = v.pipe(
  v.object({
    Sidewalk: v.intersect([
      SidewalkUpdateAccountSchema,
      v.pipe(v.any(), v.description('The Sidewalk account credentials.')),
    ]),
  }),
  v.metadata({ ref: 'UpdatePartnerAccountRequest' }),
)

export type UpdatePartnerAccountRequest = v.InferOutput<typeof UpdatePartnerAccountRequestSchema>

export const UpdatePositionRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Position: v.intersect([
        PositionCoordinateSchema,
        v.pipe(v.any(), v.description('The position information of the resource.')),
      ]),
    }),
    v.description('This operation is no longer supported.'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'UpdatePositionRequest' }),
)

export type UpdatePositionRequest = v.InferOutput<typeof UpdatePositionRequestSchema>

export const UpdateResourceEventConfigurationRequestSchema = v.pipe(
  v.partial(
    v.object({
      DeviceRegistrationState: v.intersect([
        DeviceRegistrationStateEventConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Event configuration for the device registration state event.'),
        ),
      ]),
      Proximity: v.intersect([
        ProximityEventConfigurationSchema,
        v.pipe(v.any(), v.description('Event configuration for the proximity event.')),
      ]),
      Join: v.intersect([
        JoinEventConfigurationSchema,
        v.pipe(v.any(), v.description('Event configuration for the join event.')),
      ]),
      ConnectionStatus: v.intersect([
        ConnectionStatusEventConfigurationSchema,
        v.pipe(v.any(), v.description('Event configuration for the connection status event.')),
      ]),
      MessageDeliveryStatus: v.intersect([
        MessageDeliveryStatusEventConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Event configuration for the message delivery status event.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateResourceEventConfigurationRequest' }),
)

export type UpdateResourceEventConfigurationRequest = v.InferOutput<
  typeof UpdateResourceEventConfigurationRequestSchema
>

export const UpdateResourcePositionRequestSchema = v.pipe(
  v.partial(
    v.object({
      GeoJsonPayload: v.intersect([
        GeoJsonPayloadSchema,
        v.pipe(
          v.any(),
          v.description(
            'The position information of the resource, displayed as a JSON payload. The payload uses the GeoJSON format, which a format that\'s used to encode geographic data structures. For more information, see <a href="https://geojson.org/">GeoJSON</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateResourcePositionRequest' }),
)

export type UpdateResourcePositionRequest = v.InferOutput<
  typeof UpdateResourcePositionRequestSchema
>

export const UpdateWirelessDeviceImportTaskRequestSchema = v.pipe(
  v.object({
    Sidewalk: v.intersect([
      SidewalkUpdateImportInfoSchema,
      v.pipe(
        v.any(),
        v.description('The Sidewalk-related parameters of the import task to be updated.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateWirelessDeviceImportTaskRequest' }),
)

export type UpdateWirelessDeviceImportTaskRequest = v.InferOutput<
  typeof UpdateWirelessDeviceImportTaskRequestSchema
>

export const UpdateWirelessDeviceRequestSchema = v.pipe(
  v.partial(
    v.object({
      DestinationName: v.intersect([
        DestinationNameSchema,
        v.pipe(v.any(), v.description('The name of the new destination for the device.')),
      ]),
      Name: v.intersect([
        WirelessDeviceNameSchema,
        v.pipe(v.any(), v.description('The new name of the resource.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A new description of the resource.')),
      ]),
      LoRaWAN: v.intersect([
        LoRaWANUpdateDeviceSchema,
        v.pipe(v.any(), v.description("The updated wireless device's configuration.")),
      ]),
      Positioning: v.intersect([
        PositioningConfigStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateWirelessDeviceRequest' }),
)

export type UpdateWirelessDeviceRequest = v.InferOutput<typeof UpdateWirelessDeviceRequestSchema>

export const UpdateWirelessGatewayRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        WirelessGatewayNameSchema,
        v.pipe(v.any(), v.description('The new name of the resource.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A new description of the resource.')),
      ]),
      JoinEuiFilters: JoinEuiFiltersSchema,
      NetIdFilters: NetIdFiltersSchema,
      MaxEirp: v.intersect([
        GatewayMaxEirpSchema,
        v.pipe(v.any(), v.description('The MaxEIRP value.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateWirelessGatewayRequest' }),
)

export type UpdateWirelessGatewayRequest = v.InferOutput<typeof UpdateWirelessGatewayRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
