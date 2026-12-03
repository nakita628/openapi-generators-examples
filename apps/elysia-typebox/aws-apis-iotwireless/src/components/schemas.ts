import { t } from 'elysia'

export const AmazonIdSchema = t.String({ maxLength: 2048, description: 'The Sidewalk Amazon ID.' })

export const AppServerPrivateKeySchema = t.String({
  pattern: '[a-fA-F0-9]{64}',
  minLength: 1,
  maxLength: 4096,
})

export const SidewalkAccountInfoSchema = t.Object(
  {
    AmazonId: t.Optional(t.Intersect([AmazonIdSchema, t.Unknown()])),
    AppServerPrivateKey: t.Optional(t.Intersect([AppServerPrivateKeySchema, t.Unknown()])),
  },
  { description: 'Information about a Sidewalk account.' },
)

export const PartnerAccountArnSchema = t.String()

export const AssociateAwsAccountWithPartnerAccountResponseSchema = t.Object({
  Sidewalk: t.Optional(t.Intersect([SidewalkAccountInfoSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([PartnerAccountArnSchema, t.Unknown()])),
})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  { description: 'A simple label consisting of a customer-defined key-value pair' },
)

export const ValidationExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const AssociateMulticastGroupWithFuotaTaskResponseSchema = t.Object({})

export const AssociateWirelessDeviceWithFuotaTaskResponseSchema = t.Object({})

export const AssociateWirelessDeviceWithMulticastGroupResponseSchema = t.Object({})

export const AssociateWirelessDeviceWithThingResponseSchema = t.Object({})

export const IotCertificateIdSchema = t.String({ minLength: 1, maxLength: 4096 })

export const AssociateWirelessGatewayWithCertificateResponseSchema = t.Object({
  IotCertificateId: t.Optional(t.Intersect([IotCertificateIdSchema, t.Unknown()])),
})

export const AssociateWirelessGatewayWithThingResponseSchema = t.Object({})

export const CancelMulticastGroupSessionResponseSchema = t.Object({})

export const DestinationArnSchema = t.String()

export const DestinationNameSchema = t.String({ pattern: '[a-zA-Z0-9-_]+', maxLength: 128 })

export const CreateDestinationResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([DestinationArnSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([DestinationNameSchema, t.Unknown()])),
})

export const DeviceProfileArnSchema = t.String()

export const DeviceProfileIdSchema = t.String({ maxLength: 256 })

export const CreateDeviceProfileResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([DeviceProfileArnSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([DeviceProfileIdSchema, t.Unknown()])),
})

export const SupportsClassBSchema = t.Boolean()

export const ClassBTimeoutSchema = t.Integer({ minimum: 0, maximum: 1000 })

export const PingSlotPeriodSchema = t.Integer({ minimum: 32, maximum: 4096 })

export const PingSlotDrSchema = t.Integer({ minimum: 0, maximum: 15 })

export const PingSlotFreqSchema = t.Integer({ minimum: 1000000, maximum: 16700000 })

export const SupportsClassCSchema = t.Boolean()

export const ClassCTimeoutSchema = t.Integer({ minimum: 0, maximum: 1000 })

export const MacVersionSchema = t.String({ maxLength: 64 })

export const RegParamsRevisionSchema = t.String({ maxLength: 64 })

export const RxDelay1Schema = t.Integer({ minimum: 0, maximum: 15 })

export const RxDrOffset1Schema = t.Integer({ minimum: 0, maximum: 7 })

export const RxDataRate2Schema = t.Integer({ minimum: 0, maximum: 15 })

export const RxFreq2Schema = t.Integer({ minimum: 1000000, maximum: 16700000 })

export const PresetFreqSchema = t.Integer({ minimum: 1000000, maximum: 16700000 })

export const FactoryPresetFreqsListSchema = t.Array(PresetFreqSchema, { minItems: 0, maxItems: 20 })

export const MaxEirpSchema = t.Integer({ minimum: 0, maximum: 15 })

export const MaxDutyCycleSchema = t.Integer({ minimum: 0, maximum: 100 })

export const RfRegionSchema = t.String({
  maxLength: 64,
  description: 'The frequency band (RFRegion) value.',
})

export const SupportsJoinSchema = t.Boolean()

export const Supports32BitFCntSchema = t.Boolean()

export const FuotaTaskArnSchema = t.String({
  maxLength: 128,
  description: 'The arn of a FUOTA task.',
})

export const FuotaTaskIdSchema = t.String({
  maxLength: 256,
  description: 'The ID of a FUOTA task.',
})

export const CreateFuotaTaskResponseSchema = t.Object({
  Arn: t.Optional(FuotaTaskArnSchema),
  Id: t.Optional(FuotaTaskIdSchema),
})

export const SupportedRfRegionSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Supported RfRegions', default: undefined },
)

export const MulticastGroupArnSchema = t.String({
  maxLength: 128,
  description: 'The arn of the multicast group.',
})

export const MulticastGroupIdSchema = t.String({
  maxLength: 256,
  description: 'The ID of the multicast group.',
})

export const CreateMulticastGroupResponseSchema = t.Object({
  Arn: t.Optional(MulticastGroupArnSchema),
  Id: t.Optional(MulticastGroupIdSchema),
})

export const DlClassSchema = t.UnionEnum(['ClassB', 'ClassC'], {
  description: 'DlClass for LoRaWAM, valid values are ClassB and ClassC.',
  default: undefined,
})

export const NetworkAnalyzerConfigurationArnSchema = t.String({ maxLength: 1124 })

export const NetworkAnalyzerConfigurationNameSchema = t.String({
  pattern: '[a-zA-Z0-9-_]+',
  minLength: 1,
  maxLength: 1024,
  description: 'Name of the network analyzer configuration.',
})

export const CreateNetworkAnalyzerConfigurationResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([NetworkAnalyzerConfigurationArnSchema, t.Unknown()])),
  Name: t.Optional(NetworkAnalyzerConfigurationNameSchema),
})

export const WirelessDeviceFrameInfoSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  description:
    ' <code>FrameInfo</code> of your wireless device resources for the trace content. Use FrameInfo to debug the communication between your LoRaWAN end devices and the network server.',
  default: undefined,
})

export const LogLevelSchema = t.UnionEnum(['INFO', 'ERROR', 'DISABLED'], {
  description:
    'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
  default: undefined,
})

export const WirelessDeviceIdSchema = t.String({
  maxLength: 256,
  description: 'The ID of the wireless device.',
})

export const WirelessGatewayIdSchema = t.String({ maxLength: 256 })

export const ServiceProfileArnSchema = t.String()

export const ServiceProfileIdSchema = t.String({ maxLength: 256 })

export const CreateServiceProfileResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ServiceProfileArnSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([ServiceProfileIdSchema, t.Unknown()])),
})

export const AddGwMetadataSchema = t.Boolean()

export const DrMinBoxSchema = t.Integer({ minimum: 0, maximum: 15 })

export const DrMaxBoxSchema = t.Integer({ minimum: 0, maximum: 15 })

export const PrAllowedSchema = t.Boolean()

export const RaAllowedSchema = t.Boolean()

export const WirelessDeviceArnSchema = t.String()

export const CreateWirelessDeviceResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([WirelessDeviceArnSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([WirelessDeviceIdSchema, t.Unknown()])),
})

export const DevEuiSchema = t.String({ pattern: '[a-fA-F0-9]{16}' })

export const AppKeySchema = t.String({ pattern: '[a-fA-F0-9]{32}' })

export const NwkKeySchema = t.String({ pattern: '[a-fA-F0-9]{32}' })

export const JoinEuiSchema = t.String({ pattern: '[a-fA-F0-9]{16}' })

export const OtaaV11Schema = t.Object(
  {
    AppKey: t.Optional(t.Intersect([AppKeySchema, t.Unknown()])),
    NwkKey: t.Optional(t.Intersect([NwkKeySchema, t.Unknown()])),
    JoinEui: t.Optional(t.Intersect([JoinEuiSchema, t.Unknown()])),
  },
  { description: 'OTAA device object for v1.1' },
)

export const AppEuiSchema = t.String({ pattern: '[a-fA-F0-9]{16}' })

export const GenAppKeySchema = t.String({ pattern: '[a-fA-F0-9]{32}' })

export const OtaaV10XSchema = t.Object(
  {
    AppKey: t.Optional(t.Intersect([AppKeySchema, t.Unknown()])),
    AppEui: t.Optional(t.Intersect([AppEuiSchema, t.Unknown()])),
    GenAppKey: t.Optional(t.Intersect([GenAppKeySchema, t.Unknown()])),
  },
  { description: 'OTAA device object for v1.0.x' },
)

export const DevAddrSchema = t.String({ pattern: '[a-fA-F0-9]{8}' })

export const FNwkSIntKeySchema = t.String({ pattern: '[a-fA-F0-9]{32}' })

export const SNwkSIntKeySchema = t.String({ pattern: '[a-fA-F0-9]{32}' })

export const NwkSEncKeySchema = t.String({ pattern: '[a-fA-F0-9]{32}' })

export const AppSKeySchema = t.String({ pattern: '[a-fA-F0-9]{32}' })

export const SessionKeysAbpV11Schema = t.Object(
  {
    FNwkSIntKey: t.Optional(t.Intersect([FNwkSIntKeySchema, t.Unknown()])),
    SNwkSIntKey: t.Optional(t.Intersect([SNwkSIntKeySchema, t.Unknown()])),
    NwkSEncKey: t.Optional(t.Intersect([NwkSEncKeySchema, t.Unknown()])),
    AppSKey: t.Optional(t.Intersect([AppSKeySchema, t.Unknown()])),
  },
  { description: 'Session keys for ABP v1.1' },
)

export const FCntStartSchema = t.Integer({
  minimum: 0,
  maximum: 65535,
  description: 'The FCnt init value.',
})

export const AbpV11Schema = t.Object(
  {
    DevAddr: t.Optional(t.Intersect([DevAddrSchema, t.Unknown()])),
    SessionKeys: t.Optional(t.Intersect([SessionKeysAbpV11Schema, t.Unknown()])),
    FCntStart: t.Optional(t.Intersect([FCntStartSchema, t.Unknown()])),
  },
  { description: 'ABP device object for LoRaWAN specification v1.1' },
)

export const NwkSKeySchema = t.String({ pattern: '[a-fA-F0-9]{32}' })

export const SessionKeysAbpV10XSchema = t.Object(
  {
    NwkSKey: t.Optional(t.Intersect([NwkSKeySchema, t.Unknown()])),
    AppSKey: t.Optional(t.Intersect([AppSKeySchema, t.Unknown()])),
  },
  { description: 'Session keys for ABP v1.1' },
)

export const AbpV10XSchema = t.Object(
  {
    DevAddr: t.Optional(t.Intersect([DevAddrSchema, t.Unknown()])),
    SessionKeys: t.Optional(t.Intersect([SessionKeysAbpV10XSchema, t.Unknown()])),
    FCntStart: t.Optional(t.Intersect([FCntStartSchema, t.Unknown()])),
  },
  { description: 'ABP device object for LoRaWAN specification v1.0.x' },
)

export const FPortSchema = t.Integer({ minimum: 1, maximum: 223, description: 'The Fport value.' })

export const PositioningSchema = t.Object(
  {
    ClockSync: t.Optional(FPortSchema),
    Stream: t.Optional(FPortSchema),
    Gnss: t.Optional(FPortSchema),
  },
  { description: 'The FPorts for the position information.' },
)

export const ApplicationConfigTypeSchema = t.Literal('SemtechGeolocation')

export const ApplicationConfigSchema = t.Object(
  {
    FPort: t.Optional(FPortSchema),
    Type: t.Optional(t.Intersect([ApplicationConfigTypeSchema, t.Unknown()])),
    DestinationName: t.Optional(t.Intersect([DestinationNameSchema, t.Unknown()])),
  },
  { description: 'LoRaWAN application configuration, which can be used to perform geolocation.' },
)

export const ApplicationsSchema = t.Array(ApplicationConfigSchema)

export const FPortsSchema = t.Object(
  {
    Fuota: t.Optional(FPortSchema),
    Multicast: t.Optional(FPortSchema),
    ClockSync: t.Optional(FPortSchema),
    Positioning: t.Optional(t.Intersect([PositioningSchema, t.Unknown()])),
    Applications: t.Optional(t.Intersect([ApplicationsSchema, t.Unknown()])),
  },
  { description: 'List of FPort assigned for different LoRaWAN application packages to use' },
)

export const WirelessGatewayArnSchema = t.String()

export const CreateWirelessGatewayResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([WirelessGatewayArnSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([WirelessDeviceIdSchema, t.Unknown()])),
})

export const GatewayEuiSchema = t.String({
  pattern:
    '^(([0-9A-Fa-f]{2}-){7}|([0-9A-Fa-f]{2}:){7}|([0-9A-Fa-f]{2}\\s){7}|([0-9A-Fa-f]{2}){7})([0-9A-Fa-f]{2})$',
})

export const JoinEuiRangeSchema = t.Array(JoinEuiSchema, {
  minItems: 2,
  maxItems: 2,
  description: 'A pair of join EUI describing a range [BegEui, EndEui], both ends are inclusive.',
})

export const JoinEuiFiltersSchema = t.Array(JoinEuiRangeSchema, {
  minItems: 0,
  maxItems: 3,
  description: 'A list of JoinEuiRange used by LoRa gateways to filter LoRa frames.',
})

export const NetIdSchema = t.String({
  pattern: '[a-fA-F0-9]{6}',
  description: 'LoRaWAN network ID.',
})

export const NetIdFiltersSchema = t.Array(NetIdSchema, {
  minItems: 0,
  maxItems: 10,
  description: 'A list of NetId values that are used by LoRa gateways to filter the uplink frames.',
})

export const SubBandSchema = t.Integer({
  minimum: 1,
  maximum: 8,
  description: 'A subset of supported frequency channels in a certain RFRegion.',
})

export const SubBandsSchema = t.Array(SubBandSchema, {
  minItems: 0,
  maxItems: 8,
  description: 'A list of integer indicating which sub bands are supported by LoRa gateway.',
})

export const BeaconingDataRateSchema = t.Integer({ minimum: 0, maximum: 15 })

export const BeaconingFrequencySchema = t.Integer({ minimum: 100000000, maximum: 1000000000 })

export const BeaconingFrequenciesSchema = t.Array(BeaconingFrequencySchema, {
  minItems: 0,
  maxItems: 10,
})

export const BeaconingSchema = t.Object(
  {
    DataRate: t.Optional(t.Intersect([BeaconingDataRateSchema, t.Unknown()])),
    Frequencies: t.Optional(t.Intersect([BeaconingFrequenciesSchema, t.Unknown()])),
  },
  { description: 'Beaconing parameters for configuring the wireless gateways.' },
)

export const GatewayMaxEirpSchema = t.Number({ format: 'float', minimum: 0, maximum: 30 })

export const WirelessGatewayTaskDefinitionIdSchema = t.String({
  pattern: '[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}',
  maxLength: 36,
})

export const WirelessGatewayTaskStatusSchema = t.UnionEnum(
  ['PENDING', 'IN_PROGRESS', 'FIRST_RETRY', 'SECOND_RETRY', 'COMPLETED', 'FAILED'],
  { default: undefined },
)

export const CreateWirelessGatewayTaskResponseSchema = t.Object({
  WirelessGatewayTaskDefinitionId: t.Optional(
    t.Intersect([WirelessGatewayTaskDefinitionIdSchema, t.Unknown()]),
  ),
  Status: t.Optional(t.Intersect([WirelessGatewayTaskStatusSchema, t.Unknown()])),
})

export const WirelessGatewayTaskDefinitionArnSchema = t.String()

export const CreateWirelessGatewayTaskDefinitionResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([WirelessGatewayTaskDefinitionIdSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([WirelessGatewayTaskDefinitionArnSchema, t.Unknown()])),
})

export const UpdateDataSourceSchema = t.String({ minLength: 1, maxLength: 4096 })

export const UpdateSignatureSchema = t.String({ minLength: 1, maxLength: 4096 })

export const CrcSchema = t.Integer({ minimum: 1, maximum: 4294967295 })

export const PackageVersionSchema = t.String({ minLength: 1, maxLength: 32 })

export const ModelSchema = t.String({ minLength: 1, maxLength: 4096 })

export const StationSchema = t.String({ minLength: 1, maxLength: 4096 })

export const LoRaWANGatewayVersionSchema = t.Object(
  {
    PackageVersion: t.Optional(t.Intersect([PackageVersionSchema, t.Unknown()])),
    Model: t.Optional(t.Intersect([ModelSchema, t.Unknown()])),
    Station: t.Optional(t.Intersect([StationSchema, t.Unknown()])),
  },
  { description: 'LoRaWANGatewayVersion object.' },
)

export const LoRaWANUpdateGatewayTaskCreateSchema = t.Object(
  {
    UpdateSignature: t.Optional(t.Intersect([UpdateSignatureSchema, t.Unknown()])),
    SigKeyCrc: t.Optional(t.Intersect([CrcSchema, t.Unknown()])),
    CurrentVersion: t.Optional(t.Intersect([LoRaWANGatewayVersionSchema, t.Unknown()])),
    UpdateVersion: t.Optional(t.Intersect([LoRaWANGatewayVersionSchema, t.Unknown()])),
  },
  { description: 'LoRaWANUpdateGatewayTaskCreate object.' },
)

export const DeleteDestinationResponseSchema = t.Object({})

export const DeleteDeviceProfileResponseSchema = t.Object({})

export const DeleteFuotaTaskResponseSchema = t.Object({})

export const DeleteMulticastGroupResponseSchema = t.Object({})

export const DeleteNetworkAnalyzerConfigurationResponseSchema = t.Object({})

export const DeleteQueuedMessagesResponseSchema = t.Object({})

export const DeleteServiceProfileResponseSchema = t.Object({})

export const DeleteWirelessDeviceResponseSchema = t.Object({})

export const DeleteWirelessDeviceImportTaskResponseSchema = t.Object({})

export const DeleteWirelessGatewayResponseSchema = t.Object({})

export const DeleteWirelessGatewayTaskResponseSchema = t.Object({})

export const DeleteWirelessGatewayTaskDefinitionResponseSchema = t.Object({})

export const DeregisterWirelessDeviceResponseSchema = t.Object({})

export const DisassociateAwsAccountFromPartnerAccountResponseSchema = t.Object({})

export const DisassociateMulticastGroupFromFuotaTaskResponseSchema = t.Object({})

export const DisassociateWirelessDeviceFromFuotaTaskResponseSchema = t.Object({})

export const DisassociateWirelessDeviceFromMulticastGroupResponseSchema = t.Object({})

export const DisassociateWirelessDeviceFromThingResponseSchema = t.Object({})

export const DisassociateWirelessGatewayFromCertificateResponseSchema = t.Object({})

export const DisassociateWirelessGatewayFromThingResponseSchema = t.Object({})

export const ExpressionSchema = t.String({ maxLength: 2048 })

export const ExpressionTypeSchema = t.UnionEnum(['RuleName', 'MqttTopic'], { default: undefined })

export const DescriptionSchema = t.String({
  maxLength: 2048,
  description: 'The description of the new resource.',
})

export const RoleArnSchema = t.String({ minLength: 20, maxLength: 2048 })

export const GetDestinationResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([DestinationArnSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([DestinationNameSchema, t.Unknown()])),
  Expression: t.Optional(t.Intersect([ExpressionSchema, t.Unknown()])),
  ExpressionType: t.Optional(t.Intersect([ExpressionTypeSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
})

export const DeviceProfileNameSchema = t.String({ maxLength: 256 })

export const LoRaWANDeviceProfileSchema = t.Object(
  {
    SupportsClassB: t.Optional(t.Intersect([SupportsClassBSchema, t.Unknown()])),
    ClassBTimeout: t.Optional(t.Intersect([ClassBTimeoutSchema, t.Unknown()])),
    PingSlotPeriod: t.Optional(t.Intersect([PingSlotPeriodSchema, t.Unknown()])),
    PingSlotDr: t.Optional(t.Intersect([PingSlotDrSchema, t.Unknown()])),
    PingSlotFreq: t.Optional(t.Intersect([PingSlotFreqSchema, t.Unknown()])),
    SupportsClassC: t.Optional(t.Intersect([SupportsClassCSchema, t.Unknown()])),
    ClassCTimeout: t.Optional(t.Intersect([ClassCTimeoutSchema, t.Unknown()])),
    MacVersion: t.Optional(t.Intersect([MacVersionSchema, t.Unknown()])),
    RegParamsRevision: t.Optional(t.Intersect([RegParamsRevisionSchema, t.Unknown()])),
    RxDelay1: t.Optional(t.Intersect([RxDelay1Schema, t.Unknown()])),
    RxDrOffset1: t.Optional(t.Intersect([RxDrOffset1Schema, t.Unknown()])),
    RxDataRate2: t.Optional(t.Intersect([RxDataRate2Schema, t.Unknown()])),
    RxFreq2: t.Optional(t.Intersect([RxFreq2Schema, t.Unknown()])),
    FactoryPresetFreqsList: t.Optional(t.Intersect([FactoryPresetFreqsListSchema, t.Unknown()])),
    MaxEirp: t.Optional(t.Intersect([MaxEirpSchema, t.Unknown()])),
    MaxDutyCycle: t.Optional(t.Intersect([MaxDutyCycleSchema, t.Unknown()])),
    RfRegion: t.Optional(t.Intersect([RfRegionSchema, t.Unknown()])),
    SupportsJoin: t.Optional(t.Intersect([SupportsJoinSchema, t.Unknown()])),
    Supports32BitFCnt: t.Optional(t.Intersect([Supports32BitFCntSchema, t.Unknown()])),
  },
  { description: 'LoRaWANDeviceProfile object.' },
)

export const ApplicationServerPublicKeySchema = t.String({
  pattern: '[a-fA-F0-9]{64}',
  minLength: 1,
  maxLength: 4096,
})

export const QualificationStatusSchema = t.Boolean()

export const DakCertificateIdSchema = t.String({ maxLength: 256 })

export const MaxAllowedSignatureSchema = t.Integer({ maximum: 9007199254740991 })

export const FactorySupportSchema = t.Boolean()

export const ApIdSchema = t.String({ maxLength: 256 })

export const DeviceTypeIdSchema = t.String({ maxLength: 2048 })

export const DakCertificateMetadataSchema = t.Object(
  {
    CertificateId: t.Intersect([DakCertificateIdSchema, t.Unknown()]),
    MaxAllowedSignature: t.Optional(t.Intersect([MaxAllowedSignatureSchema, t.Unknown()])),
    FactorySupport: t.Optional(t.Intersect([FactorySupportSchema, t.Unknown()])),
    ApId: t.Optional(t.Intersect([ApIdSchema, t.Unknown()])),
    DeviceTypeId: t.Optional(t.Intersect([DeviceTypeIdSchema, t.Unknown()])),
  },
  { description: 'The device attestation key (DAK) information.' },
)

export const DakCertificateMetadataListSchema = t.Array(DakCertificateMetadataSchema)

export const SidewalkGetDeviceProfileSchema = t.Object(
  {
    ApplicationServerPublicKey: t.Optional(
      t.Intersect([ApplicationServerPublicKeySchema, t.Unknown()]),
    ),
    QualificationStatus: t.Optional(t.Intersect([QualificationStatusSchema, t.Unknown()])),
    DakCertificateMetadata: t.Optional(
      t.Intersect([DakCertificateMetadataListSchema, t.Unknown()]),
    ),
  },
  { description: 'Gets information about a Sidewalk device profile.' },
)

export const GetDeviceProfileResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([DeviceProfileArnSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([DeviceProfileNameSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([DeviceProfileIdSchema, t.Unknown()])),
  LoRaWAN: t.Optional(t.Intersect([LoRaWANDeviceProfileSchema, t.Unknown()])),
  Sidewalk: t.Optional(t.Intersect([SidewalkGetDeviceProfileSchema, t.Unknown()])),
})

export const EventNotificationTopicStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], {
  default: undefined,
})

export const SidewalkResourceTypeEventConfigurationSchema = t.Object(
  {
    WirelessDeviceEventTopic: t.Optional(
      t.Intersect([EventNotificationTopicStatusSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Sidewalk resource type event configuration object for enabling or disabling topic.',
  },
)

export const DeviceRegistrationStateResourceTypeEventConfigurationSchema = t.Object(
  {
    Sidewalk: t.Optional(t.Intersect([SidewalkResourceTypeEventConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      'Device registration state resource type event configuration object for enabling or disabling topic.',
  },
)

export const ProximityResourceTypeEventConfigurationSchema = t.Object(
  {
    Sidewalk: t.Optional(t.Intersect([SidewalkResourceTypeEventConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      'Proximity resource type event configuration object for enabling or disabling topic.',
  },
)

export const LoRaWANJoinResourceTypeEventConfigurationSchema = t.Object(
  {
    WirelessDeviceEventTopic: t.Optional(
      t.Intersect([EventNotificationTopicStatusSchema, t.Unknown()]),
    ),
  },
  { description: 'Object for LoRaWAN join resource type event configuration.' },
)

export const JoinResourceTypeEventConfigurationSchema = t.Object(
  {
    LoRaWAN: t.Optional(
      t.Intersect([LoRaWANJoinResourceTypeEventConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Join resource type event configuration object for enabling or disabling topic.' },
)

export const LoRaWANConnectionStatusResourceTypeEventConfigurationSchema = t.Object(
  {
    WirelessGatewayEventTopic: t.Optional(
      t.Intersect([EventNotificationTopicStatusSchema, t.Unknown()]),
    ),
  },
  { description: 'Object for LoRaWAN connection status resource type event configuration.' },
)

export const ConnectionStatusResourceTypeEventConfigurationSchema = t.Object(
  {
    LoRaWAN: t.Optional(
      t.Intersect([LoRaWANConnectionStatusResourceTypeEventConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Connection status resource type event configuration object for enabling or disabling topic.',
  },
)

export const MessageDeliveryStatusResourceTypeEventConfigurationSchema = t.Object(
  { Sidewalk: t.Optional(SidewalkResourceTypeEventConfigurationSchema) },
  {
    description:
      'Message delivery status resource type event configuration object for enabling or disabling relevant topic.',
  },
)

export const GetEventConfigurationByResourceTypesResponseSchema = t.Object({
  DeviceRegistrationState: t.Optional(
    t.Intersect([DeviceRegistrationStateResourceTypeEventConfigurationSchema, t.Unknown()]),
  ),
  Proximity: t.Optional(t.Intersect([ProximityResourceTypeEventConfigurationSchema, t.Unknown()])),
  Join: t.Optional(t.Intersect([JoinResourceTypeEventConfigurationSchema, t.Unknown()])),
  ConnectionStatus: t.Optional(
    t.Intersect([ConnectionStatusResourceTypeEventConfigurationSchema, t.Unknown()]),
  ),
  MessageDeliveryStatus: t.Optional(
    t.Intersect([MessageDeliveryStatusResourceTypeEventConfigurationSchema, t.Unknown()]),
  ),
})

export const FuotaTaskStatusSchema = t.UnionEnum(
  ['Pending', 'FuotaSession_Waiting', 'In_FuotaSession', 'FuotaDone', 'Delete_Waiting'],
  { description: 'The status of a FUOTA task.', default: undefined },
)

export const FuotaTaskNameSchema = t.String({
  maxLength: 256,
  description: 'The name of a FUOTA task.',
})

export const StartTimeSchema = t.Date({ description: 'Start time of a FUOTA task.' })

export const LoRaWANFuotaTaskGetInfoSchema = t.Object(
  { RfRegion: t.Optional(RfRegionSchema), StartTime: t.Optional(StartTimeSchema) },
  { description: 'The LoRaWAN information returned from getting a FUOTA task.' },
)

export const FirmwareUpdateImageSchema = t.String({
  minLength: 1,
  maxLength: 4096,
  description: 'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
})

export const FirmwareUpdateRoleSchema = t.String({
  minLength: 1,
  maxLength: 2048,
  description: 'The firmware update role that is to be used with a FUOTA task.',
})

export const CreatedAtSchema = t.Date({ description: 'Created at timestamp for the resource.' })

export const RedundancyPercentSchema = t.Integer({
  minimum: 0,
  maximum: 100,
  description:
    'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
})

export const FragmentSizeBytesSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
  description:
    'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
})

export const FragmentIntervalMSSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
  description:
    "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
})

export const GetFuotaTaskResponseSchema = t.Object({
  Arn: t.Optional(FuotaTaskArnSchema),
  Id: t.Optional(FuotaTaskIdSchema),
  Status: t.Optional(FuotaTaskStatusSchema),
  Name: t.Optional(FuotaTaskNameSchema),
  Description: t.Optional(DescriptionSchema),
  LoRaWAN: t.Optional(LoRaWANFuotaTaskGetInfoSchema),
  FirmwareUpdateImage: t.Optional(FirmwareUpdateImageSchema),
  FirmwareUpdateRole: t.Optional(FirmwareUpdateRoleSchema),
  CreatedAt: t.Optional(CreatedAtSchema),
  RedundancyPercent: t.Optional(RedundancyPercentSchema),
  FragmentSizeBytes: t.Optional(FragmentSizeBytesSchema),
  FragmentIntervalMS: t.Optional(FragmentIntervalMSSchema),
})

export const WirelessGatewayTypeSchema = t.Literal('LoRaWAN', {
  description: 'The wireless gateway type.',
})

export const WirelessGatewayEventSchema = t.UnionEnum(['CUPS_Request', 'Certificate'], {
  description: 'The event for a log message, if the log message is tied to a wireless gateway.',
  default: undefined,
})

export const WirelessGatewayEventLogOptionSchema = t.Object(
  { Event: WirelessGatewayEventSchema, LogLevel: LogLevelSchema },
  {
    description:
      '<p>The log options for a wireless gateway event and can be used to set log levels for a specific wireless gateway event.</p> <p>For a LoRaWAN gateway, possible events for a log message are <code>CUPS_Request</code> and <code>Certificate</code>.</p>',
  },
)

export const WirelessGatewayEventLogOptionListSchema = t.Array(
  WirelessGatewayEventLogOptionSchema,
  { description: 'The list of wireless gateway event log options.' },
)

export const WirelessGatewayLogOptionSchema = t.Object(
  {
    Type: WirelessGatewayTypeSchema,
    LogLevel: LogLevelSchema,
    Events: t.Optional(WirelessGatewayEventLogOptionListSchema),
  },
  {
    description:
      'The log options for wireless gateways and can be used to set log levels for a specific type of wireless gateway.',
  },
)

export const WirelessGatewayLogOptionListSchema = t.Array(WirelessGatewayLogOptionSchema, {
  description: 'The list of wireless gateway log options.',
})

export const WirelessDeviceTypeSchema = t.UnionEnum(['Sidewalk', 'LoRaWAN'], { default: undefined })

export const WirelessDeviceEventSchema = t.UnionEnum(
  ['Join', 'Rejoin', 'Uplink_Data', 'Downlink_Data', 'Registration'],
  {
    description: 'The event for a log message, if the log message is tied to a wireless device.',
    default: undefined,
  },
)

export const WirelessDeviceEventLogOptionSchema = t.Object(
  { Event: WirelessDeviceEventSchema, LogLevel: LogLevelSchema },
  {
    description:
      '<p>The log options for a wireless device event and can be used to set log levels for a specific wireless device event.</p> <p>For a LoRaWAN device, possible events for a log messsage are: <code>Join</code>, <code>Rejoin</code>, <code>Downlink_Data</code>, and <code>Uplink_Data</code>. For a Sidewalk device, possible events for a log message are <code>Registration</code>, <code>Downlink_Data</code>, and <code>Uplink_Data</code>.</p>',
  },
)

export const WirelessDeviceEventLogOptionListSchema = t.Array(WirelessDeviceEventLogOptionSchema, {
  description: 'The list of wireless device event log options.',
})

export const WirelessDeviceLogOptionSchema = t.Object(
  {
    Type: t.Intersect([WirelessDeviceTypeSchema, t.Unknown()]),
    LogLevel: LogLevelSchema,
    Events: t.Optional(WirelessDeviceEventLogOptionListSchema),
  },
  {
    description:
      'The log options for wireless devices and can be used to set log levels for a specific type of wireless device.',
  },
)

export const WirelessDeviceLogOptionListSchema = t.Array(WirelessDeviceLogOptionSchema, {
  description: 'The list of wireless device log options.',
})

export const GetLogLevelsByResourceTypesResponseSchema = t.Object({
  DefaultLogLevel: t.Optional(LogLevelSchema),
  WirelessGatewayLogOptions: t.Optional(WirelessGatewayLogOptionListSchema),
  WirelessDeviceLogOptions: t.Optional(WirelessDeviceLogOptionListSchema),
})

export const MulticastGroupNameSchema = t.String({
  maxLength: 256,
  description: 'The name of the multicast group.',
})

export const MulticastGroupStatusSchema = t.String({
  maxLength: 256,
  description: 'The status of the multicast group.',
})

export const NumberOfDevicesRequestedSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'Number of devices that are requested to be associated with the multicast group.',
})

export const NumberOfDevicesInGroupSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'Number of devices that are associated to the multicast group.',
})

export const LoRaWANMulticastGetSchema = t.Object(
  {
    RfRegion: t.Optional(SupportedRfRegionSchema),
    DlClass: t.Optional(DlClassSchema),
    NumberOfDevicesRequested: t.Optional(NumberOfDevicesRequestedSchema),
    NumberOfDevicesInGroup: t.Optional(NumberOfDevicesInGroupSchema),
  },
  {
    description:
      'The LoRaWAN information that is to be returned from getting multicast group information.',
  },
)

export const GetMulticastGroupResponseSchema = t.Object({
  Arn: t.Optional(MulticastGroupArnSchema),
  Id: t.Optional(MulticastGroupIdSchema),
  Name: t.Optional(MulticastGroupNameSchema),
  Description: t.Optional(DescriptionSchema),
  Status: t.Optional(MulticastGroupStatusSchema),
  LoRaWAN: t.Optional(LoRaWANMulticastGetSchema),
  CreatedAt: t.Optional(CreatedAtSchema),
})

export const DlDrSchema = t.Integer({ minimum: 0, maximum: 15, description: 'Downlink data rate.' })

export const DlFreqSchema = t.Integer({
  minimum: 100000000,
  maximum: 1000000000,
  description: 'Downlink frequency.',
})

export const SessionStartTimeTimestampSchema = t.Date({
  description: 'Timestamp of when the multicast group session is to start.',
})

export const SessionTimeoutSchema = t.Integer({
  minimum: 60,
  maximum: 172800,
  description: 'How long before a multicast group session is to timeout.',
})

export const LoRaWANMulticastSessionSchema = t.Object(
  {
    DlDr: t.Optional(DlDrSchema),
    DlFreq: t.Optional(DlFreqSchema),
    SessionStartTime: t.Optional(SessionStartTimeTimestampSchema),
    SessionTimeout: t.Optional(SessionTimeoutSchema),
    PingSlotPeriod: t.Optional(t.Intersect([PingSlotPeriodSchema, t.Unknown()])),
  },
  { description: 'The LoRaWAN information used with the multicast session.' },
)

export const GetMulticastGroupSessionResponseSchema = t.Object({
  LoRaWAN: t.Optional(LoRaWANMulticastSessionSchema),
})

export const TraceContentSchema = t.Object(
  {
    WirelessDeviceFrameInfo: t.Optional(WirelessDeviceFrameInfoSchema),
    LogLevel: t.Optional(LogLevelSchema),
  },
  { description: 'Trace content for your wireless gateway and wireless device resources.' },
)

export const WirelessDeviceListSchema = t.Array(WirelessDeviceIdSchema, {
  minItems: 0,
  maxItems: 250,
})

export const WirelessGatewayListSchema = t.Array(WirelessGatewayIdSchema)

export const GetNetworkAnalyzerConfigurationResponseSchema = t.Object({
  TraceContent: t.Optional(TraceContentSchema),
  WirelessDevices: t.Optional(t.Intersect([WirelessDeviceListSchema, t.Unknown()])),
  WirelessGateways: t.Optional(t.Intersect([WirelessGatewayListSchema, t.Unknown()])),
  Description: t.Optional(DescriptionSchema),
  Arn: t.Optional(t.Intersect([NetworkAnalyzerConfigurationArnSchema, t.Unknown()])),
  Name: t.Optional(NetworkAnalyzerConfigurationNameSchema),
})

export const FingerprintSchema = t.String({
  pattern: '[a-fA-F0-9]{64}',
  minLength: 64,
  maxLength: 64,
})

export const SidewalkAccountInfoWithFingerprintSchema = t.Object(
  {
    AmazonId: t.Optional(t.Intersect([AmazonIdSchema, t.Unknown()])),
    Fingerprint: t.Optional(t.Intersect([FingerprintSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([PartnerAccountArnSchema, t.Unknown()])),
  },
  { description: 'Information about a Sidewalk account.' },
)

export const AccountLinkedSchema = t.Boolean()

export const GetPartnerAccountResponseSchema = t.Object({
  Sidewalk: t.Optional(t.Intersect([SidewalkAccountInfoWithFingerprintSchema, t.Unknown()])),
  AccountLinked: t.Optional(t.Intersect([AccountLinkedSchema, t.Unknown()])),
})

export const PositionCoordinateValueSchema = t.Number({ format: 'float' })

export const PositionCoordinateSchema = t.Array(PositionCoordinateValueSchema)

export const HorizontalAccuracySchema = t.Number({ format: 'float', minimum: 0 })

export const VerticalAccuracySchema = t.Number({ format: 'float', minimum: 0 })

export const AccuracySchema = t.Object(
  {
    HorizontalAccuracy: t.Optional(t.Intersect([HorizontalAccuracySchema, t.Unknown()])),
    VerticalAccuracy: t.Optional(t.Intersect([VerticalAccuracySchema, t.Unknown()])),
  },
  {
    description:
      'The accuracy of the estimated position in meters. An empty value indicates that no position data is available. A value of ‘0.0’ value indicates that position data is available. This data corresponds to the position information that you specified instead of the position computed by solver.',
  },
)

export const PositionSolverTypeSchema = t.Literal('GNSS')

export const PositionSolverProviderSchema = t.Literal('Semtech')

export const PositionSolverVersionSchema = t.String({ minLength: 0, maxLength: 50 })

export const ISODateTimeStringSchema = t.String({
  pattern:
    '^([\\+-]?\\d{4}(?!\\d{2}\\b))((-?)((0[1-9]|1[0-2])(\\3([12]\\d|0[1-9]|3[01]))?|W([0-4]\\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\\d|[12]\\d{2}|3([0-5]\\d|6[1-6])))([T\\s]((([01]\\d|2[0-3])((:?)[0-5]\\d)?|24\\:?00)([\\.,]\\d+(?!:))?)?(\\17[0-5]\\d([\\.,]\\d+)?)?([zZ]|([\\+-])([01]\\d|2[0-3]):?([0-5]\\d)?)?)?)?$',
})

export const GetPositionResponseSchema = t.Object(
  {
    Position: t.Optional(t.Intersect([PositionCoordinateSchema, t.Unknown()])),
    Accuracy: t.Optional(t.Intersect([AccuracySchema, t.Unknown()])),
    SolverType: t.Optional(t.Intersect([PositionSolverTypeSchema, t.Unknown()])),
    SolverProvider: t.Optional(t.Intersect([PositionSolverProviderSchema, t.Unknown()])),
    SolverVersion: t.Optional(t.Intersect([PositionSolverVersionSchema, t.Unknown()])),
    Timestamp: t.Optional(t.Intersect([ISODateTimeStringSchema, t.Unknown()])),
  },
  { description: 'This operation is no longer supported.', deprecated: true },
)

export const PositionConfigurationStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], {
  default: undefined,
})

export const PositionConfigurationFecSchema = t.UnionEnum(['ROSE', 'NONE'], { default: undefined })

export const SemtechGnssDetailSchema = t.Object(
  {
    Provider: t.Optional(t.Intersect([PositionSolverProviderSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([PositionSolverTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([PositionConfigurationStatusSchema, t.Unknown()])),
    Fec: t.Optional(t.Intersect([PositionConfigurationFecSchema, t.Unknown()])),
  },
  { description: 'Details of the Semtech GNSS solver object.' },
)

export const PositionSolverDetailsSchema = t.Object(
  { SemtechGnss: t.Optional(t.Intersect([SemtechGnssDetailSchema, t.Unknown()])) },
  { description: 'The wrapper for position solver details.' },
)

export const GetPositionConfigurationResponseSchema = t.Object(
  {
    Solvers: t.Optional(t.Intersect([PositionSolverDetailsSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([DestinationNameSchema, t.Unknown()])),
  },
  { description: 'This operation is no longer supported.', deprecated: true },
)

export const GeoJsonPayloadSchema = t.String()

export const GetPositionEstimateResponseSchema = t.Object({
  GeoJsonPayload: t.Optional(t.Intersect([GeoJsonPayloadSchema, t.Unknown()])),
})

export const MacAddressSchema = t.String({
  pattern: '^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$',
  minLength: 12,
  maxLength: 17,
})

export const RSSSchema = t.Integer({ minimum: -128, maximum: 0 })

export const WiFiAccessPointSchema = t.Object(
  {
    MacAddress: t.Intersect([MacAddressSchema, t.Unknown()]),
    Rss: t.Intersect([RSSSchema, t.Unknown()]),
  },
  { description: 'Wi-Fi access point.' },
)

export const MCCSchema = t.Integer({ minimum: 200, maximum: 999 })

export const MNCSchema = t.Integer({ minimum: 0, maximum: 999 })

export const LACSchema = t.Integer({ minimum: 1, maximum: 65535 })

export const GeranCidSchema = t.Integer({ minimum: 0, maximum: 65535 })

export const BSICSchema = t.Integer({ minimum: 0, maximum: 63 })

export const BCCHSchema = t.Integer({ minimum: 0, maximum: 1023 })

export const GsmLocalIdSchema = t.Object(
  { Bsic: t.Intersect([BSICSchema, t.Unknown()]), Bcch: t.Intersect([BCCHSchema, t.Unknown()]) },
  {
    description:
      'GSM local ID information, which corresponds to the local identification parameters of a GSM cell.',
  },
)

export const GsmTimingAdvanceSchema = t.Integer({ minimum: 0, maximum: 63 })

export const RxLevelSchema = t.Integer({ minimum: -110, maximum: -25 })

export const GlobalIdentitySchema = t.Object(
  {
    Lac: t.Intersect([LACSchema, t.Unknown()]),
    GeranCid: t.Intersect([GeranCidSchema, t.Unknown()]),
  },
  { description: 'Global identity information.' },
)

export const GsmNmrObjSchema = t.Object(
  {
    Bsic: t.Intersect([BSICSchema, t.Unknown()]),
    Bcch: t.Intersect([BCCHSchema, t.Unknown()]),
    RxLevel: t.Optional(t.Intersect([RxLevelSchema, t.Unknown()])),
    GlobalIdentity: t.Optional(t.Intersect([GlobalIdentitySchema, t.Unknown()])),
  },
  { description: 'GSM object for network measurement reports.' },
)

export const GsmNmrListSchema = t.Array(GsmNmrObjSchema, { minItems: 1, maxItems: 32 })

export const GsmObjSchema = t.Object(
  {
    Mcc: t.Intersect([MCCSchema, t.Unknown()]),
    Mnc: t.Intersect([MNCSchema, t.Unknown()]),
    Lac: t.Intersect([LACSchema, t.Unknown()]),
    GeranCid: t.Intersect([GeranCidSchema, t.Unknown()]),
    GsmLocalId: t.Optional(t.Intersect([GsmLocalIdSchema, t.Unknown()])),
    GsmTimingAdvance: t.Optional(t.Intersect([GsmTimingAdvanceSchema, t.Unknown()])),
    RxLevel: t.Optional(t.Intersect([RxLevelSchema, t.Unknown()])),
    GsmNmr: t.Optional(t.Intersect([GsmNmrListSchema, t.Unknown()])),
  },
  { description: 'GSM object.' },
)

export const GsmListSchema = t.Array(GsmObjSchema, { minItems: 1, maxItems: 16 })

export const UtranCidSchema = t.Integer({ minimum: 0, maximum: 268435455 })

export const UARFCNDLSchema = t.Integer({ minimum: 0, maximum: 16383 })

export const PSCSchema = t.Integer({ minimum: 0, maximum: 511 })

export const WcdmaLocalIdSchema = t.Object(
  {
    Uarfcndl: t.Intersect([UARFCNDLSchema, t.Unknown()]),
    Psc: t.Intersect([PSCSchema, t.Unknown()]),
  },
  { description: 'WCDMA local identification (local ID) information.' },
)

export const RSCPSchema = t.Integer({ minimum: -120, maximum: -25 })

export const PathLossSchema = t.Integer({ minimum: 46, maximum: 158 })

export const WcdmaNmrObjSchema = t.Object(
  {
    Uarfcndl: t.Intersect([UARFCNDLSchema, t.Unknown()]),
    Psc: t.Intersect([PSCSchema, t.Unknown()]),
    UtranCid: t.Intersect([UtranCidSchema, t.Unknown()]),
    Rscp: t.Optional(t.Intersect([RSCPSchema, t.Unknown()])),
    PathLoss: t.Optional(t.Intersect([PathLossSchema, t.Unknown()])),
  },
  { description: 'Network Measurement Reports.' },
)

export const WcdmaNmrListSchema = t.Array(WcdmaNmrObjSchema, { minItems: 1, maxItems: 32 })

export const WcdmaObjSchema = t.Object(
  {
    Mcc: t.Intersect([MCCSchema, t.Unknown()]),
    Mnc: t.Intersect([MNCSchema, t.Unknown()]),
    Lac: t.Optional(t.Intersect([LACSchema, t.Unknown()])),
    UtranCid: t.Intersect([UtranCidSchema, t.Unknown()]),
    WcdmaLocalId: t.Optional(t.Intersect([WcdmaLocalIdSchema, t.Unknown()])),
    Rscp: t.Optional(t.Intersect([RSCPSchema, t.Unknown()])),
    PathLoss: t.Optional(t.Intersect([PathLossSchema, t.Unknown()])),
    WcdmaNmr: t.Optional(t.Intersect([WcdmaNmrListSchema, t.Unknown()])),
  },
  { description: 'WCDMA.' },
)

export const WcdmaListSchema = t.Array(WcdmaObjSchema, { minItems: 1, maxItems: 16 })

export const UARFCNSchema = t.Integer({ minimum: 0, maximum: 16383 })

export const CellParamsSchema = t.Integer({ minimum: 0, maximum: 127 })

export const TdscdmaLocalIdSchema = t.Object(
  {
    Uarfcn: t.Intersect([UARFCNSchema, t.Unknown()]),
    CellParams: t.Intersect([CellParamsSchema, t.Unknown()]),
  },
  { description: 'TD-SCDMA local identification (local Id) information.' },
)

export const TdscdmaTimingAdvanceSchema = t.Integer({ minimum: 0, maximum: 1530 })

export const TdscdmaNmrObjSchema = t.Object(
  {
    Uarfcn: t.Intersect([UARFCNSchema, t.Unknown()]),
    CellParams: t.Intersect([CellParamsSchema, t.Unknown()]),
    UtranCid: t.Optional(t.Intersect([UtranCidSchema, t.Unknown()])),
    Rscp: t.Optional(t.Intersect([RSCPSchema, t.Unknown()])),
    PathLoss: t.Optional(t.Intersect([PathLossSchema, t.Unknown()])),
  },
  { description: 'TD-SCDMA object for network measurement reports.' },
)

export const TdscdmaNmrListSchema = t.Array(TdscdmaNmrObjSchema, { minItems: 1, maxItems: 32 })

export const TdscdmaObjSchema = t.Object(
  {
    Mcc: t.Intersect([MCCSchema, t.Unknown()]),
    Mnc: t.Intersect([MNCSchema, t.Unknown()]),
    Lac: t.Optional(t.Intersect([LACSchema, t.Unknown()])),
    UtranCid: t.Intersect([UtranCidSchema, t.Unknown()]),
    TdscdmaLocalId: t.Optional(t.Intersect([TdscdmaLocalIdSchema, t.Unknown()])),
    TdscdmaTimingAdvance: t.Optional(t.Intersect([TdscdmaTimingAdvanceSchema, t.Unknown()])),
    Rscp: t.Optional(t.Intersect([RSCPSchema, t.Unknown()])),
    PathLoss: t.Optional(t.Intersect([PathLossSchema, t.Unknown()])),
    TdscdmaNmr: t.Optional(t.Intersect([TdscdmaNmrListSchema, t.Unknown()])),
  },
  { description: 'TD-SCDMA object.' },
)

export const TdscdmaListSchema = t.Array(TdscdmaObjSchema, { minItems: 1, maxItems: 16 })

export const EutranCidSchema = t.Integer({ minimum: 0, maximum: 268435455 })

export const TACSchema = t.Integer({ minimum: 0, maximum: 65535 })

export const PCISchema = t.Integer({ minimum: 0, maximum: 503 })

export const EARFCNSchema = t.Integer({ minimum: 0, maximum: 262143 })

export const LteLocalIdSchema = t.Object(
  { Pci: t.Intersect([PCISchema, t.Unknown()]), Earfcn: t.Intersect([EARFCNSchema, t.Unknown()]) },
  { description: 'LTE local identification (local ID) information.' },
)

export const LteTimingAdvanceSchema = t.Integer({ minimum: 0, maximum: 1282 })

export const RSRPSchema = t.Integer({ minimum: -140, maximum: -44 })

export const RSRQSchema = t.Number({ format: 'float', minimum: -19.5, maximum: -3 })

export const NRCapableSchema = t.Boolean()

export const LteNmrObjSchema = t.Object(
  {
    Pci: t.Intersect([PCISchema, t.Unknown()]),
    Earfcn: t.Intersect([EARFCNSchema, t.Unknown()]),
    EutranCid: t.Intersect([EutranCidSchema, t.Unknown()]),
    Rsrp: t.Optional(t.Intersect([RSRPSchema, t.Unknown()])),
    Rsrq: t.Optional(t.Intersect([RSRQSchema, t.Unknown()])),
  },
  { description: 'LTE object for network measurement reports.' },
)

export const LteNmrListSchema = t.Array(LteNmrObjSchema, { minItems: 1, maxItems: 32 })

export const LteObjSchema = t.Object(
  {
    Mcc: t.Intersect([MCCSchema, t.Unknown()]),
    Mnc: t.Intersect([MNCSchema, t.Unknown()]),
    EutranCid: t.Intersect([EutranCidSchema, t.Unknown()]),
    Tac: t.Optional(t.Intersect([TACSchema, t.Unknown()])),
    LteLocalId: t.Optional(t.Intersect([LteLocalIdSchema, t.Unknown()])),
    LteTimingAdvance: t.Optional(t.Intersect([LteTimingAdvanceSchema, t.Unknown()])),
    Rsrp: t.Optional(t.Intersect([RSRPSchema, t.Unknown()])),
    Rsrq: t.Optional(t.Intersect([RSRQSchema, t.Unknown()])),
    NrCapable: t.Optional(t.Intersect([NRCapableSchema, t.Unknown()])),
    LteNmr: t.Optional(t.Intersect([LteNmrListSchema, t.Unknown()])),
  },
  { description: 'LTE object.' },
)

export const LteListSchema = t.Array(LteObjSchema, { minItems: 1, maxItems: 16 })

export const SystemIdSchema = t.Integer({ minimum: 1, maximum: 32767 })

export const NetworkIdSchema = t.Integer({ minimum: 0, maximum: 65535 })

export const BaseStationIdSchema = t.Integer({ minimum: 0, maximum: 65535 })

export const RegistrationZoneSchema = t.Integer({ minimum: 0, maximum: 4095 })

export const PnOffsetSchema = t.Integer({ minimum: 0, maximum: 511 })

export const CdmaChannelSchema = t.Integer({ minimum: 0, maximum: 4095 })

export const CdmaLocalIdSchema = t.Object(
  {
    PnOffset: t.Intersect([PnOffsetSchema, t.Unknown()]),
    CdmaChannel: t.Intersect([CdmaChannelSchema, t.Unknown()]),
  },
  {
    description:
      'CDMA local ID information, which corresponds to the local identification parameters of a CDMA cell.',
  },
)

export const PilotPowerSchema = t.Integer({ minimum: -142, maximum: -49 })

export const BaseLatSchema = t.Number({ format: 'float', minimum: -90, maximum: 90 })

export const BaseLngSchema = t.Number({ format: 'float', minimum: -180, maximum: 180 })

export const CdmaNmrObjSchema = t.Object(
  {
    PnOffset: t.Intersect([PnOffsetSchema, t.Unknown()]),
    CdmaChannel: t.Intersect([CdmaChannelSchema, t.Unknown()]),
    PilotPower: t.Optional(t.Intersect([PilotPowerSchema, t.Unknown()])),
    BaseStationId: t.Optional(t.Intersect([BaseStationIdSchema, t.Unknown()])),
  },
  { description: 'CDMA object for network measurement reports.' },
)

export const CdmaNmrListSchema = t.Array(CdmaNmrObjSchema, { minItems: 1, maxItems: 32 })

export const CdmaObjSchema = t.Object(
  {
    SystemId: t.Intersect([SystemIdSchema, t.Unknown()]),
    NetworkId: t.Intersect([NetworkIdSchema, t.Unknown()]),
    BaseStationId: t.Intersect([BaseStationIdSchema, t.Unknown()]),
    RegistrationZone: t.Optional(t.Intersect([RegistrationZoneSchema, t.Unknown()])),
    CdmaLocalId: t.Optional(t.Intersect([CdmaLocalIdSchema, t.Unknown()])),
    PilotPower: t.Optional(t.Intersect([PilotPowerSchema, t.Unknown()])),
    BaseLat: t.Optional(t.Intersect([BaseLatSchema, t.Unknown()])),
    BaseLng: t.Optional(t.Intersect([BaseLngSchema, t.Unknown()])),
    CdmaNmr: t.Optional(t.Intersect([CdmaNmrListSchema, t.Unknown()])),
  },
  { description: 'CDMA (Code-division multiple access) object.' },
)

export const CdmaListSchema = t.Array(CdmaObjSchema, { minItems: 1, maxItems: 16 })

export const IPAddressSchema = t.String()

export const GnssNavSchema = t.String({ maxLength: 2048 })

export const GPSTSchema = t.Number({ format: 'float' })

export const CaptureTimeAccuracySchema = t.Number({ format: 'float' })

export const CoordinateSchema = t.Number({ format: 'float' })

export const AssistPositionSchema = t.Array(CoordinateSchema, { minItems: 2, maxItems: 2 })

export const Use2DSolverSchema = t.Boolean()

export const SidewalkEventNotificationConfigurationsSchema = t.Object(
  {
    AmazonIdEventTopic: t.Optional(t.Intersect([EventNotificationTopicStatusSchema, t.Unknown()])),
  },
  {
    description:
      ' <code>SidewalkEventNotificationConfigurations</code> object, which is the event configuration object for Sidewalk-related event topics.',
  },
)

export const DeviceRegistrationStateEventConfigurationSchema = t.Object(
  {
    Sidewalk: t.Optional(t.Intersect([SidewalkEventNotificationConfigurationsSchema, t.Unknown()])),
    WirelessDeviceIdEventTopic: t.Optional(
      t.Intersect([EventNotificationTopicStatusSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Device registration state event configuration object for enabling and disabling relevant topics.',
  },
)

export const ProximityEventConfigurationSchema = t.Object(
  {
    Sidewalk: t.Optional(t.Intersect([SidewalkEventNotificationConfigurationsSchema, t.Unknown()])),
    WirelessDeviceIdEventTopic: t.Optional(
      t.Intersect([EventNotificationTopicStatusSchema, t.Unknown()]),
    ),
  },
  {
    description: 'Proximity event configuration object for enabling and disabling relevant topics.',
  },
)

export const LoRaWANJoinEventNotificationConfigurationsSchema = t.Object(
  { DevEuiEventTopic: t.Optional(t.Intersect([EventNotificationTopicStatusSchema, t.Unknown()])) },
  { description: 'Object for LoRaWAN join resource type event configuration.' },
)

export const JoinEventConfigurationSchema = t.Object(
  {
    LoRaWAN: t.Optional(
      t.Intersect([LoRaWANJoinEventNotificationConfigurationsSchema, t.Unknown()]),
    ),
    WirelessDeviceIdEventTopic: t.Optional(
      t.Intersect([EventNotificationTopicStatusSchema, t.Unknown()]),
    ),
  },
  { description: 'Join event configuration object for enabling or disabling topic.' },
)

export const LoRaWANConnectionStatusEventNotificationConfigurationsSchema = t.Object(
  {
    GatewayEuiEventTopic: t.Optional(
      t.Intersect([EventNotificationTopicStatusSchema, t.Unknown()]),
    ),
  },
  { description: 'Object for LoRaWAN connection status resource type event configuration.' },
)

export const ConnectionStatusEventConfigurationSchema = t.Object(
  {
    LoRaWAN: t.Optional(
      t.Intersect([LoRaWANConnectionStatusEventNotificationConfigurationsSchema, t.Unknown()]),
    ),
    WirelessGatewayIdEventTopic: t.Optional(
      t.Intersect([EventNotificationTopicStatusSchema, t.Unknown()]),
    ),
  },
  { description: 'Connection status event configuration object for enabling or disabling topic.' },
)

export const MessageDeliveryStatusEventConfigurationSchema = t.Object(
  {
    Sidewalk: t.Optional(SidewalkEventNotificationConfigurationsSchema),
    WirelessDeviceIdEventTopic: t.Optional(
      t.Intersect([EventNotificationTopicStatusSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Message delivery status event configuration object for enabling and disabling relevant topics.',
  },
)

export const GetResourceEventConfigurationResponseSchema = t.Object({
  DeviceRegistrationState: t.Optional(
    t.Intersect([DeviceRegistrationStateEventConfigurationSchema, t.Unknown()]),
  ),
  Proximity: t.Optional(t.Intersect([ProximityEventConfigurationSchema, t.Unknown()])),
  Join: t.Optional(t.Intersect([JoinEventConfigurationSchema, t.Unknown()])),
  ConnectionStatus: t.Optional(
    t.Intersect([ConnectionStatusEventConfigurationSchema, t.Unknown()]),
  ),
  MessageDeliveryStatus: t.Optional(
    t.Intersect([MessageDeliveryStatusEventConfigurationSchema, t.Unknown()]),
  ),
})

export const GetResourceLogLevelResponseSchema = t.Object({ LogLevel: t.Optional(LogLevelSchema) })

export const GetResourcePositionResponseSchema = t.Object({
  GeoJsonPayload: t.Optional(t.Intersect([GeoJsonPayloadSchema, t.Unknown()])),
})

export const WirelessGatewayServiceTypeSchema = t.UnionEnum(['CUPS', 'LNS'], { default: undefined })

export const EndPointSchema = t.String({ minLength: 1, maxLength: 256 })

export const CertificatePEMSchema = t.String({
  pattern: '[^-A-Za-z0-9\\+/=]\\|=[^=]\\|=\\{3,\\}$\\{1,4096\\}',
  minLength: 1,
  maxLength: 4096,
})

export const GetServiceEndpointResponseSchema = t.Object({
  ServiceType: t.Optional(t.Intersect([WirelessGatewayServiceTypeSchema, t.Unknown()])),
  ServiceEndpoint: t.Optional(t.Intersect([EndPointSchema, t.Unknown()])),
  ServerTrust: t.Optional(t.Intersect([CertificatePEMSchema, t.Unknown()])),
})

export const ServiceProfileNameSchema = t.String({ maxLength: 256 })

export const UlRateSchema = t.Integer({ minimum: 0, maximum: 2147483647 })

export const UlBucketSizeSchema = t.Integer({ minimum: 0, maximum: 2147483647 })

export const UlRatePolicySchema = t.String({ maxLength: 256 })

export const DlRateSchema = t.Integer({ minimum: 0, maximum: 2147483647 })

export const DlBucketSizeSchema = t.Integer({ minimum: 0, maximum: 2147483647 })

export const DlRatePolicySchema = t.String({ maxLength: 256 })

export const DevStatusReqFreqSchema = t.Integer({ minimum: 0, maximum: 2147483647 })

export const ReportDevStatusBatterySchema = t.Boolean()

export const ReportDevStatusMarginSchema = t.Boolean()

export const DrMinSchema = t.Integer({ minimum: 0, maximum: 15 })

export const DrMaxSchema = t.Integer({ minimum: 0, maximum: 15 })

export const ChannelMaskSchema = t.String({ maxLength: 2048 })

export const HrAllowedSchema = t.Boolean()

export const NwkGeoLocSchema = t.Boolean()

export const TargetPerSchema = t.Integer({ minimum: 0, maximum: 100 })

export const MinGwDiversitySchema = t.Integer({ minimum: 1, maximum: 100 })

export const LoRaWANGetServiceProfileInfoSchema = t.Object(
  {
    UlRate: t.Optional(t.Intersect([UlRateSchema, t.Unknown()])),
    UlBucketSize: t.Optional(t.Intersect([UlBucketSizeSchema, t.Unknown()])),
    UlRatePolicy: t.Optional(t.Intersect([UlRatePolicySchema, t.Unknown()])),
    DlRate: t.Optional(t.Intersect([DlRateSchema, t.Unknown()])),
    DlBucketSize: t.Optional(t.Intersect([DlBucketSizeSchema, t.Unknown()])),
    DlRatePolicy: t.Optional(t.Intersect([DlRatePolicySchema, t.Unknown()])),
    AddGwMetadata: t.Optional(t.Intersect([AddGwMetadataSchema, t.Unknown()])),
    DevStatusReqFreq: t.Optional(t.Intersect([DevStatusReqFreqSchema, t.Unknown()])),
    ReportDevStatusBattery: t.Optional(t.Intersect([ReportDevStatusBatterySchema, t.Unknown()])),
    ReportDevStatusMargin: t.Optional(t.Intersect([ReportDevStatusMarginSchema, t.Unknown()])),
    DrMin: t.Optional(t.Intersect([DrMinSchema, t.Unknown()])),
    DrMax: t.Optional(t.Intersect([DrMaxSchema, t.Unknown()])),
    ChannelMask: t.Optional(t.Intersect([ChannelMaskSchema, t.Unknown()])),
    PrAllowed: t.Optional(t.Intersect([PrAllowedSchema, t.Unknown()])),
    HrAllowed: t.Optional(t.Intersect([HrAllowedSchema, t.Unknown()])),
    RaAllowed: t.Optional(t.Intersect([RaAllowedSchema, t.Unknown()])),
    NwkGeoLoc: t.Optional(t.Intersect([NwkGeoLocSchema, t.Unknown()])),
    TargetPer: t.Optional(t.Intersect([TargetPerSchema, t.Unknown()])),
    MinGwDiversity: t.Optional(t.Intersect([MinGwDiversitySchema, t.Unknown()])),
  },
  { description: 'LoRaWANGetServiceProfileInfo object.' },
)

export const GetServiceProfileResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ServiceProfileArnSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([ServiceProfileNameSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([ServiceProfileIdSchema, t.Unknown()])),
  LoRaWAN: t.Optional(t.Intersect([LoRaWANGetServiceProfileInfoSchema, t.Unknown()])),
})

export const WirelessDeviceNameSchema = t.String({ maxLength: 256 })

export const ThingNameSchema = t.String()

export const ThingArnSchema = t.String()

export const LoRaWANDeviceSchema = t.Object(
  {
    DevEui: t.Optional(t.Intersect([DevEuiSchema, t.Unknown()])),
    DeviceProfileId: t.Optional(t.Intersect([DeviceProfileIdSchema, t.Unknown()])),
    ServiceProfileId: t.Optional(t.Intersect([ServiceProfileIdSchema, t.Unknown()])),
    OtaaV1_1: t.Optional(t.Intersect([OtaaV11Schema, t.Unknown()])),
    OtaaV1_0_x: t.Optional(t.Intersect([OtaaV10XSchema, t.Unknown()])),
    AbpV1_1: t.Optional(t.Intersect([AbpV11Schema, t.Unknown()])),
    AbpV1_0_x: t.Optional(t.Intersect([AbpV10XSchema, t.Unknown()])),
    FPorts: t.Optional(FPortsSchema),
  },
  { description: 'LoRaWAN object for create functions.' },
)

export const SidewalkIdSchema = t.String({
  maxLength: 256,
  description: 'The sidewalk device identification.',
})

export const SidewalkManufacturingSnSchema = t.String({ maxLength: 64 })

export const SigningAlgSchema = t.UnionEnum(['Ed25519', 'P256r1'], {
  description: 'The certificate chain algorithm provided by sidewalk.',
  default: undefined,
})

export const CertificateValueSchema = t.String({
  minLength: 0,
  maxLength: 2048,
  description: 'Certificate value.',
})

export const CertificateListSchema = t.Object(
  {
    SigningAlg: t.Intersect([SigningAlgSchema, t.Unknown()]),
    Value: t.Intersect([CertificateValueSchema, t.Unknown()]),
  },
  { description: 'List of sidewalk certificates.' },
)

export const DeviceCertificateListSchema = t.Array(CertificateListSchema, {
  description: 'List of device certificate chain.',
})

export const PrivateKeysListSchema = t.Array(CertificateListSchema)

export const WirelessDeviceSidewalkStatusSchema = t.UnionEnum(
  ['PROVISIONED', 'REGISTERED', 'ACTIVATED', 'UNKNOWN'],
  { default: undefined },
)

export const SidewalkDeviceSchema = t.Object(
  {
    AmazonId: t.Optional(AmazonIdSchema),
    SidewalkId: t.Optional(t.Intersect([SidewalkIdSchema, t.Unknown()])),
    SidewalkManufacturingSn: t.Optional(t.Intersect([SidewalkManufacturingSnSchema, t.Unknown()])),
    DeviceCertificates: t.Optional(t.Intersect([DeviceCertificateListSchema, t.Unknown()])),
    PrivateKeys: t.Optional(t.Intersect([PrivateKeysListSchema, t.Unknown()])),
    DeviceProfileId: t.Optional(t.Intersect([DeviceProfileIdSchema, t.Unknown()])),
    CertificateId: t.Optional(t.Intersect([DakCertificateIdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([WirelessDeviceSidewalkStatusSchema, t.Unknown()])),
  },
  { description: 'Sidewalk device object.' },
)

export const PositioningConfigStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], {
  default: undefined,
})

export const GetWirelessDeviceResponseSchema = t.Object({
  Type: t.Optional(t.Intersect([WirelessDeviceTypeSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([WirelessDeviceNameSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  DestinationName: t.Optional(t.Intersect([DestinationNameSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([WirelessDeviceIdSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([WirelessDeviceArnSchema, t.Unknown()])),
  ThingName: t.Optional(t.Intersect([ThingNameSchema, t.Unknown()])),
  ThingArn: t.Optional(t.Intersect([ThingArnSchema, t.Unknown()])),
  LoRaWAN: t.Optional(t.Intersect([LoRaWANDeviceSchema, t.Unknown()])),
  Sidewalk: t.Optional(t.Intersect([SidewalkDeviceSchema, t.Unknown()])),
  Positioning: t.Optional(t.Intersect([PositioningConfigStatusSchema, t.Unknown()])),
})

export const ImportTaskIdSchema = t.String({ maxLength: 256 })

export const ImportTaskArnSchema = t.String({ maxLength: 128 })

export const DeviceCreationFileSchema = t.String({ maxLength: 1024 })

export const DeviceCreationFileListSchema = t.Array(DeviceCreationFileSchema)

export const RoleSchema = t.String({ maxLength: 2048 })

export const SidewalkGetStartImportInfoSchema = t.Object(
  {
    DeviceCreationFileList: t.Optional(t.Intersect([DeviceCreationFileListSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
  },
  {
    description:
      'Sidewalk-related information for devices in an import task that are being onboarded.',
  },
)

export const CreationTimeSchema = t.Date()

export const ImportTaskStatusSchema = t.UnionEnum(
  ['INITIALIZING', 'INITIALIZED', 'PENDING', 'COMPLETE', 'FAILED', 'DELETING'],
  { default: undefined },
)

export const StatusReasonSchema = t.String()

export const ImportedWirelessDeviceCountSchema = t.Integer({ maximum: 9007199254740991 })

export const GetWirelessDeviceImportTaskResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([ImportTaskIdSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ImportTaskArnSchema, t.Unknown()])),
  DestinationName: t.Optional(t.Intersect([DestinationNameSchema, t.Unknown()])),
  Sidewalk: t.Optional(t.Intersect([SidewalkGetStartImportInfoSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([ImportTaskStatusSchema, t.Unknown()])),
  StatusReason: t.Optional(t.Intersect([StatusReasonSchema, t.Unknown()])),
  InitializedImportedDeviceCount: t.Optional(
    t.Intersect([ImportedWirelessDeviceCountSchema, t.Unknown()]),
  ),
  PendingImportedDeviceCount: t.Optional(
    t.Intersect([ImportedWirelessDeviceCountSchema, t.Unknown()]),
  ),
  OnboardedImportedDeviceCount: t.Optional(
    t.Intersect([ImportedWirelessDeviceCountSchema, t.Unknown()]),
  ),
  FailedImportedDeviceCount: t.Optional(
    t.Intersect([ImportedWirelessDeviceCountSchema, t.Unknown()]),
  ),
})

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const DoubleSchema = t.Number({ format: 'double' })

export const LoRaWANGatewayMetadataSchema = t.Object(
  {
    GatewayEui: t.Optional(t.Intersect([GatewayEuiSchema, t.Unknown()])),
    Snr: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Rssi: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'LoRaWAN gateway metatdata.' },
)

export const LoRaWANGatewayMetadataListSchema = t.Array(LoRaWANGatewayMetadataSchema)

export const LoRaWANDeviceMetadataSchema = t.Object(
  {
    DevEui: t.Optional(t.Intersect([DevEuiSchema, t.Unknown()])),
    FPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DataRate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Frequency: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Timestamp: t.Optional(t.Intersect([ISODateTimeStringSchema, t.Unknown()])),
    Gateways: t.Optional(t.Intersect([LoRaWANGatewayMetadataListSchema, t.Unknown()])),
  },
  { description: 'LoRaWAN device metatdata.' },
)

export const BatteryLevelSchema = t.UnionEnum(['normal', 'low', 'critical'], {
  description: 'Sidewalk device battery level.',
  default: undefined,
})

export const EventSchema = t.UnionEnum(['discovered', 'lost', 'ack', 'nack', 'passthrough'], {
  description: 'Sidewalk device status notification.',
  default: undefined,
})

export const DeviceStateSchema = t.UnionEnum(
  ['Provisioned', 'RegisteredNotSeen', 'RegisteredReachable', 'RegisteredUnreachable'],
  { description: 'Device state defines the device status of sidewalk device.', default: undefined },
)

export const SidewalkDeviceMetadataSchema = t.Object(
  {
    Rssi: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    BatteryLevel: t.Optional(t.Intersect([BatteryLevelSchema, t.Unknown()])),
    Event: t.Optional(t.Intersect([EventSchema, t.Unknown()])),
    DeviceState: t.Optional(t.Intersect([DeviceStateSchema, t.Unknown()])),
  },
  { description: 'MetaData for Sidewalk device.' },
)

export const GetWirelessDeviceStatisticsResponseSchema = t.Object({
  WirelessDeviceId: t.Optional(t.Intersect([WirelessDeviceIdSchema, t.Unknown()])),
  LastUplinkReceivedAt: t.Optional(t.Intersect([ISODateTimeStringSchema, t.Unknown()])),
  LoRaWAN: t.Optional(t.Intersect([LoRaWANDeviceMetadataSchema, t.Unknown()])),
  Sidewalk: t.Optional(t.Intersect([SidewalkDeviceMetadataSchema, t.Unknown()])),
})

export const WirelessGatewayNameSchema = t.String({ maxLength: 256 })

export const LoRaWANGatewaySchema = t.Object(
  {
    GatewayEui: t.Optional(t.Intersect([GatewayEuiSchema, t.Unknown()])),
    RfRegion: t.Optional(t.Intersect([RfRegionSchema, t.Unknown()])),
    JoinEuiFilters: t.Optional(JoinEuiFiltersSchema),
    NetIdFilters: t.Optional(NetIdFiltersSchema),
    SubBands: t.Optional(SubBandsSchema),
    Beaconing: t.Optional(t.Intersect([BeaconingSchema, t.Unknown()])),
    MaxEirp: t.Optional(t.Intersect([GatewayMaxEirpSchema, t.Unknown()])),
  },
  { description: 'LoRaWANGateway object.' },
)

export const GetWirelessGatewayResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([WirelessGatewayNameSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([WirelessGatewayIdSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  LoRaWAN: t.Optional(t.Intersect([LoRaWANGatewaySchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([WirelessGatewayArnSchema, t.Unknown()])),
  ThingName: t.Optional(t.Intersect([ThingNameSchema, t.Unknown()])),
  ThingArn: t.Optional(t.Intersect([ThingArnSchema, t.Unknown()])),
})

export const GetWirelessGatewayCertificateResponseSchema = t.Object({
  IotCertificateId: t.Optional(t.Intersect([IotCertificateIdSchema, t.Unknown()])),
  LoRaWANNetworkServerCertificateId: t.Optional(t.Intersect([IotCertificateIdSchema, t.Unknown()])),
})

export const LoRaWANGatewayCurrentVersionSchema = t.Object(
  { CurrentVersion: t.Optional(t.Intersect([LoRaWANGatewayVersionSchema, t.Unknown()])) },
  { description: 'LoRaWANGatewayCurrentVersion object.' },
)

export const GetWirelessGatewayFirmwareInformationResponseSchema = t.Object({
  LoRaWAN: t.Optional(t.Intersect([LoRaWANGatewayCurrentVersionSchema, t.Unknown()])),
})

export const ConnectionStatusSchema = t.UnionEnum(['Connected', 'Disconnected'], {
  default: undefined,
})

export const GetWirelessGatewayStatisticsResponseSchema = t.Object({
  WirelessGatewayId: t.Optional(t.Intersect([WirelessGatewayIdSchema, t.Unknown()])),
  LastUplinkReceivedAt: t.Optional(t.Intersect([ISODateTimeStringSchema, t.Unknown()])),
  ConnectionStatus: t.Optional(t.Intersect([ConnectionStatusSchema, t.Unknown()])),
})

export const GetWirelessGatewayTaskResponseSchema = t.Object({
  WirelessGatewayId: t.Optional(t.Intersect([WirelessGatewayIdSchema, t.Unknown()])),
  WirelessGatewayTaskDefinitionId: t.Optional(
    t.Intersect([WirelessGatewayTaskDefinitionIdSchema, t.Unknown()]),
  ),
  LastUplinkReceivedAt: t.Optional(t.Intersect([ISODateTimeStringSchema, t.Unknown()])),
  TaskCreatedAt: t.Optional(t.Intersect([ISODateTimeStringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([WirelessGatewayTaskStatusSchema, t.Unknown()])),
})

export const AutoCreateTasksSchema = t.Boolean()

export const WirelessGatewayTaskNameSchema = t.String({ minLength: 1, maxLength: 2048 })

export const UpdateWirelessGatewayTaskCreateSchema = t.Object(
  {
    UpdateDataSource: t.Optional(t.Intersect([UpdateDataSourceSchema, t.Unknown()])),
    UpdateDataRole: t.Optional(t.Intersect([UpdateDataSourceSchema, t.Unknown()])),
    LoRaWAN: t.Optional(t.Intersect([LoRaWANUpdateGatewayTaskCreateSchema, t.Unknown()])),
  },
  { description: 'UpdateWirelessGatewayTaskCreate object.' },
)

export const GetWirelessGatewayTaskDefinitionResponseSchema = t.Object({
  AutoCreateTasks: t.Optional(t.Intersect([AutoCreateTasksSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([WirelessGatewayTaskNameSchema, t.Unknown()])),
  Update: t.Optional(t.Intersect([UpdateWirelessGatewayTaskCreateSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([WirelessGatewayTaskDefinitionArnSchema, t.Unknown()])),
})

export const NextTokenSchema = t.String({ maxLength: 4096 })

export const DestinationsSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([DestinationArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([DestinationNameSchema, t.Unknown()])),
    ExpressionType: t.Optional(t.Intersect([ExpressionTypeSchema, t.Unknown()])),
    Expression: t.Optional(t.Intersect([ExpressionSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  { description: 'Describes a destination.' },
)

export const DestinationListSchema = t.Array(DestinationsSchema)

export const ListDestinationsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  DestinationList: t.Optional(t.Intersect([DestinationListSchema, t.Unknown()])),
})

export const DeviceProfileSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([DeviceProfileArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([DeviceProfileNameSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([DeviceProfileIdSchema, t.Unknown()])),
  },
  { description: 'Describes a device profile.' },
)

export const DeviceProfileListSchema = t.Array(DeviceProfileSchema)

export const ListDeviceProfilesResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  DeviceProfileList: t.Optional(t.Intersect([DeviceProfileListSchema, t.Unknown()])),
})

export const OnboardStatusSchema = t.UnionEnum(['INITIALIZED', 'PENDING', 'ONBOARDED', 'FAILED'], {
  default: undefined,
})

export const OnboardStatusReasonSchema = t.String()

export const LastUpdateTimeSchema = t.Date()

export const ImportedSidewalkDeviceSchema = t.Object(
  {
    SidewalkManufacturingSn: t.Optional(t.Intersect([SidewalkManufacturingSnSchema, t.Unknown()])),
    OnboardingStatus: t.Optional(t.Intersect([OnboardStatusSchema, t.Unknown()])),
    OnboardingStatusReason: t.Optional(t.Intersect([OnboardStatusReasonSchema, t.Unknown()])),
    LastUpdateTime: t.Optional(t.Intersect([LastUpdateTimeSchema, t.Unknown()])),
  },
  { description: 'Information about a Sidewalk device that has been added to an import task.' },
)

export const ImportedWirelessDeviceSchema = t.Object(
  { Sidewalk: t.Optional(t.Intersect([ImportedSidewalkDeviceSchema, t.Unknown()])) },
  { description: 'Information about a wireless device that has been added to an import task.' },
)

export const ImportedWirelessDeviceListSchema = t.Array(ImportedWirelessDeviceSchema)

export const ListDevicesForWirelessDeviceImportTaskResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  DestinationName: t.Optional(t.Intersect([DestinationNameSchema, t.Unknown()])),
  ImportedWirelessDeviceList: t.Optional(
    t.Intersect([ImportedWirelessDeviceListSchema, t.Unknown()]),
  ),
})

export const IdentifierSchema = t.String({ maxLength: 256 })

export const IdentifierTypeSchema = t.UnionEnum(
  ['PartnerAccountId', 'DevEui', 'GatewayEui', 'WirelessDeviceId', 'WirelessGatewayId'],
  { default: undefined },
)

export const EventNotificationPartnerTypeSchema = t.Literal('Sidewalk')

export const EventNotificationItemConfigurationsSchema = t.Object(
  {
    DeviceRegistrationState: t.Optional(
      t.Intersect([DeviceRegistrationStateEventConfigurationSchema, t.Unknown()]),
    ),
    Proximity: t.Optional(t.Intersect([ProximityEventConfigurationSchema, t.Unknown()])),
    Join: t.Optional(t.Intersect([JoinEventConfigurationSchema, t.Unknown()])),
    ConnectionStatus: t.Optional(
      t.Intersect([ConnectionStatusEventConfigurationSchema, t.Unknown()]),
    ),
    MessageDeliveryStatus: t.Optional(
      t.Intersect([MessageDeliveryStatusEventConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Object of all event configurations and the status of the event topics.' },
)

export const EventConfigurationItemSchema = t.Object(
  {
    Identifier: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    IdentifierType: t.Optional(t.Intersect([IdentifierTypeSchema, t.Unknown()])),
    PartnerType: t.Optional(t.Intersect([EventNotificationPartnerTypeSchema, t.Unknown()])),
    Events: t.Optional(EventNotificationItemConfigurationsSchema),
  },
  { description: 'Event configuration object for a single resource.' },
)

export const EventConfigurationsListSchema = t.Array(EventConfigurationItemSchema)

export const ListEventConfigurationsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  EventConfigurationsList: t.Optional(t.Intersect([EventConfigurationsListSchema, t.Unknown()])),
})

export const FuotaTaskSchema = t.Object(
  {
    Id: t.Optional(FuotaTaskIdSchema),
    Arn: t.Optional(FuotaTaskArnSchema),
    Name: t.Optional(FuotaTaskNameSchema),
  },
  { description: 'A FUOTA task.' },
)

export const FuotaTaskListSchema = t.Array(FuotaTaskSchema, {
  description: 'Lists the FUOTA tasks registered to your AWS account.',
})

export const ListFuotaTasksResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  FuotaTaskList: t.Optional(FuotaTaskListSchema),
})

export const MulticastGroupSchema = t.Object(
  {
    Id: t.Optional(MulticastGroupIdSchema),
    Arn: t.Optional(MulticastGroupArnSchema),
    Name: t.Optional(MulticastGroupNameSchema),
  },
  { description: 'A multicast group.' },
)

export const MulticastGroupListSchema = t.Array(MulticastGroupSchema, {
  description: 'List of multicast groups.',
})

export const ListMulticastGroupsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  MulticastGroupList: t.Optional(MulticastGroupListSchema),
})

export const MulticastGroupByFuotaTaskSchema = t.Object(
  { Id: t.Optional(MulticastGroupIdSchema) },
  { description: 'A multicast group that is associated with a FUOTA task.' },
)

export const MulticastGroupListByFuotaTaskSchema = t.Array(MulticastGroupByFuotaTaskSchema, {
  description: 'List of multicast groups associated with a FUOTA task.',
})

export const ListMulticastGroupsByFuotaTaskResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  MulticastGroupList: t.Optional(MulticastGroupListByFuotaTaskSchema),
})

export const NetworkAnalyzerConfigurationsSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([NetworkAnalyzerConfigurationArnSchema, t.Unknown()])),
    Name: t.Optional(NetworkAnalyzerConfigurationNameSchema),
  },
  { description: 'Network analyzer configurations.' },
)

export const NetworkAnalyzerConfigurationListSchema = t.Array(NetworkAnalyzerConfigurationsSchema)

export const ListNetworkAnalyzerConfigurationsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  NetworkAnalyzerConfigurationList: t.Optional(
    t.Intersect([NetworkAnalyzerConfigurationListSchema, t.Unknown()]),
  ),
})

export const SidewalkAccountListSchema = t.Array(SidewalkAccountInfoWithFingerprintSchema)

export const ListPartnerAccountsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  Sidewalk: t.Optional(t.Intersect([SidewalkAccountListSchema, t.Unknown()])),
})

export const PositionResourceIdentifierSchema = t.String({
  pattern: '[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}',
})

export const PositionResourceTypeSchema = t.UnionEnum(['WirelessDevice', 'WirelessGateway'], {
  default: undefined,
})

export const PositionConfigurationItemSchema = t.Object(
  {
    ResourceIdentifier: t.Optional(t.Intersect([PositionResourceIdentifierSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([PositionResourceTypeSchema, t.Unknown()])),
    Solvers: t.Optional(t.Intersect([PositionSolverDetailsSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([DestinationNameSchema, t.Unknown()])),
  },
  { description: 'The wrapper for a position configuration.' },
)

export const PositionConfigurationListSchema = t.Array(PositionConfigurationItemSchema)

export const ListPositionConfigurationsResponseSchema = t.Object(
  {
    PositionConfigurationList: t.Optional(
      t.Intersect([PositionConfigurationListSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'This operation is no longer supported.', deprecated: true },
)

export const MessageIdSchema = t.String()

export const TransmitModeSchema = t.Integer({ minimum: 0, maximum: 1 })

export const DownlinkModeSchema = t.UnionEnum(
  ['SEQUENTIAL', 'CONCURRENT', 'USING_UPLINK_GATEWAY'],
  { default: undefined },
)

export const DownlinkFrequencySchema = t.Integer({ minimum: 100000000, maximum: 1000000000 })

export const GatewayListItemSchema = t.Object(
  {
    GatewayId: t.Intersect([WirelessGatewayIdSchema, t.Unknown()]),
    DownlinkFrequency: t.Intersect([DownlinkFrequencySchema, t.Unknown()]),
  },
  {
    description:
      'Gateway list item object that specifies the frequency and list of gateways for which the downlink message should be sent.',
  },
)

export const GatewayListSchema = t.Array(GatewayListItemSchema)

export const TransmissionIntervalSchema = t.Integer({ minimum: 1, maximum: 604800 })

export const ParticipatingGatewaysSchema = t.Object(
  {
    DownlinkMode: t.Intersect([DownlinkModeSchema, t.Unknown()]),
    GatewayList: t.Intersect([GatewayListSchema, t.Unknown()]),
    TransmissionInterval: t.Intersect([TransmissionIntervalSchema, t.Unknown()]),
  },
  {
    description:
      'Specify the list of gateways to which you want to send downlink data traffic when the wireless device is running in class B or class C mode.',
  },
)

export const LoRaWANSendDataToDeviceSchema = t.Object(
  {
    FPort: t.Optional(FPortSchema),
    ParticipatingGateways: t.Optional(t.Intersect([ParticipatingGatewaysSchema, t.Unknown()])),
  },
  { description: 'LoRaWAN router info.' },
)

export const DownlinkQueueMessageSchema = t.Object(
  {
    MessageId: t.Optional(t.Intersect([MessageIdSchema, t.Unknown()])),
    TransmitMode: t.Optional(t.Intersect([TransmitModeSchema, t.Unknown()])),
    ReceivedAt: t.Optional(t.Intersect([ISODateTimeStringSchema, t.Unknown()])),
    LoRaWAN: t.Optional(LoRaWANSendDataToDeviceSchema),
  },
  { description: 'The message in the downlink queue.' },
)

export const DownlinkQueueMessagesListSchema = t.Array(DownlinkQueueMessageSchema)

export const ListQueuedMessagesResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  DownlinkQueueMessagesList: t.Optional(
    t.Intersect([DownlinkQueueMessagesListSchema, t.Unknown()]),
  ),
})

export const ServiceProfileSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ServiceProfileArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ServiceProfileNameSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([ServiceProfileIdSchema, t.Unknown()])),
  },
  { description: 'Information about a service profile.' },
)

export const ServiceProfileListSchema = t.Array(ServiceProfileSchema)

export const ListServiceProfilesResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  ServiceProfileList: t.Optional(t.Intersect([ServiceProfileListSchema, t.Unknown()])),
})

export const TagListSchema = t.Array(TagSchema, {
  minItems: 0,
  maxItems: 200,
  description:
    'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
})

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const WirelessDeviceImportTaskSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ImportTaskIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ImportTaskArnSchema, t.Unknown()])),
    DestinationName: t.Optional(t.Intersect([DestinationNameSchema, t.Unknown()])),
    Sidewalk: t.Optional(t.Intersect([SidewalkGetStartImportInfoSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ImportTaskStatusSchema, t.Unknown()])),
    StatusReason: t.Optional(t.Intersect([StatusReasonSchema, t.Unknown()])),
    InitializedImportedDeviceCount: t.Optional(
      t.Intersect([ImportedWirelessDeviceCountSchema, t.Unknown()]),
    ),
    PendingImportedDeviceCount: t.Optional(
      t.Intersect([ImportedWirelessDeviceCountSchema, t.Unknown()]),
    ),
    OnboardedImportedDeviceCount: t.Optional(
      t.Intersect([ImportedWirelessDeviceCountSchema, t.Unknown()]),
    ),
    FailedImportedDeviceCount: t.Optional(
      t.Intersect([ImportedWirelessDeviceCountSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about an import task for wireless devices.' },
)

export const WirelessDeviceImportTaskListSchema = t.Array(WirelessDeviceImportTaskSchema)

export const ListWirelessDeviceImportTasksResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  WirelessDeviceImportTaskList: t.Optional(
    t.Intersect([WirelessDeviceImportTaskListSchema, t.Unknown()]),
  ),
})

export const LoRaWANListDeviceSchema = t.Object(
  { DevEui: t.Optional(t.Intersect([DevEuiSchema, t.Unknown()])) },
  { description: 'LoRaWAN object for list functions.' },
)

export const SidewalkListDeviceSchema = t.Object(
  {
    AmazonId: t.Optional(t.Intersect([AmazonIdSchema, t.Unknown()])),
    SidewalkId: t.Optional(t.Intersect([SidewalkIdSchema, t.Unknown()])),
    SidewalkManufacturingSn: t.Optional(t.Intersect([SidewalkManufacturingSnSchema, t.Unknown()])),
    DeviceCertificates: t.Optional(t.Intersect([DeviceCertificateListSchema, t.Unknown()])),
    DeviceProfileId: t.Optional(t.Intersect([DeviceProfileIdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([WirelessDeviceSidewalkStatusSchema, t.Unknown()])),
  },
  { description: 'Sidewalk object used by list functions.' },
)

export const FuotaDeviceStatusSchema = t.UnionEnum(
  [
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
  ],
  { description: 'The status of a wireless device in a FUOTA task.', default: undefined },
)

export const MulticastDeviceStatusSchema = t.String({ maxLength: 256 })

export const McGroupIdSchema = t.Integer({
  minimum: 1,
  maximum: 256,
  description: 'Id of the multicast group.',
})

export const WirelessDeviceStatisticsSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([WirelessDeviceArnSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([WirelessDeviceIdSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([WirelessDeviceTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([WirelessDeviceNameSchema, t.Unknown()])),
    DestinationName: t.Optional(t.Intersect([DestinationNameSchema, t.Unknown()])),
    LastUplinkReceivedAt: t.Optional(t.Intersect([ISODateTimeStringSchema, t.Unknown()])),
    LoRaWAN: t.Optional(t.Intersect([LoRaWANListDeviceSchema, t.Unknown()])),
    Sidewalk: t.Optional(t.Intersect([SidewalkListDeviceSchema, t.Unknown()])),
    FuotaDeviceStatus: t.Optional(FuotaDeviceStatusSchema),
    MulticastDeviceStatus: t.Optional(t.Intersect([MulticastDeviceStatusSchema, t.Unknown()])),
    McGroupId: t.Optional(McGroupIdSchema),
  },
  { description: "Information about a wireless device's operation." },
)

export const WirelessDeviceStatisticsListSchema = t.Array(WirelessDeviceStatisticsSchema)

export const ListWirelessDevicesResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  WirelessDeviceList: t.Optional(t.Intersect([WirelessDeviceStatisticsListSchema, t.Unknown()])),
})

export const LoRaWANUpdateGatewayTaskEntrySchema = t.Object(
  {
    CurrentVersion: t.Optional(t.Intersect([LoRaWANGatewayVersionSchema, t.Unknown()])),
    UpdateVersion: t.Optional(t.Intersect([LoRaWANGatewayVersionSchema, t.Unknown()])),
  },
  { description: 'LoRaWANUpdateGatewayTaskEntry object.' },
)

export const UpdateWirelessGatewayTaskEntrySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([WirelessGatewayTaskDefinitionIdSchema, t.Unknown()])),
    LoRaWAN: t.Optional(t.Intersect([LoRaWANUpdateGatewayTaskEntrySchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([WirelessGatewayTaskDefinitionArnSchema, t.Unknown()])),
  },
  { description: 'UpdateWirelessGatewayTaskEntry object.' },
)

export const WirelessGatewayTaskDefinitionListSchema = t.Array(UpdateWirelessGatewayTaskEntrySchema)

export const ListWirelessGatewayTaskDefinitionsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  TaskDefinitions: t.Optional(t.Intersect([WirelessGatewayTaskDefinitionListSchema, t.Unknown()])),
})

export const WirelessGatewayStatisticsSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([WirelessGatewayArnSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([WirelessGatewayIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([WirelessGatewayNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    LoRaWAN: t.Optional(t.Intersect([LoRaWANGatewaySchema, t.Unknown()])),
    LastUplinkReceivedAt: t.Optional(t.Intersect([ISODateTimeStringSchema, t.Unknown()])),
  },
  { description: "Information about a wireless gateway's operation." },
)

export const WirelessGatewayStatisticsListSchema = t.Array(WirelessGatewayStatisticsSchema)

export const ListWirelessGatewaysResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  WirelessGatewayList: t.Optional(t.Intersect([WirelessGatewayStatisticsListSchema, t.Unknown()])),
})

export const PutPositionConfigurationResponseSchema = t.Object(
  {},
  { description: 'This operation is no longer supported.', deprecated: true },
)

export const SemtechGnssConfigurationSchema = t.Object(
  {
    Status: t.Intersect([PositionConfigurationStatusSchema, t.Unknown()]),
    Fec: t.Intersect([PositionConfigurationFecSchema, t.Unknown()]),
  },
  { description: 'Information about the Semtech GNSS solver configuration.' },
)

export const PutResourceLogLevelResponseSchema = t.Object({})

export const ResetAllResourceLogLevelsResponseSchema = t.Object({})

export const ResetResourceLogLevelResponseSchema = t.Object({})

export const MulticastGroupMessageIdSchema = t.String({
  maxLength: 256,
  description: 'ID of a multicast group message.',
})

export const SendDataToMulticastGroupResponseSchema = t.Object({
  MessageId: t.Optional(MulticastGroupMessageIdSchema),
})

export const LoRaWANMulticastMetadataSchema = t.Object(
  { FPort: t.Optional(FPortSchema) },
  { description: 'The metadata information of the LoRaWAN multicast group.' },
)

export const SendDataToWirelessDeviceResponseSchema = t.Object({
  MessageId: t.Optional(t.Intersect([MessageIdSchema, t.Unknown()])),
})

export const SeqSchema = t.Integer({ minimum: 0, maximum: 16383 })

export const MessageTypeSchema = t.UnionEnum(
  [
    'CUSTOM_COMMAND_ID_NOTIFY',
    'CUSTOM_COMMAND_ID_GET',
    'CUSTOM_COMMAND_ID_SET',
    'CUSTOM_COMMAND_ID_RESP',
  ],
  {
    description:
      'Sidewalk device message type. Default value is <code>CUSTOM_COMMAND_ID_NOTIFY</code>.',
    default: undefined,
  },
)

export const AckModeRetryDurationSecsSchema = t.Integer({ minimum: 0, maximum: 604800 })

export const SidewalkSendDataToDeviceSchema = t.Object(
  {
    Seq: t.Optional(t.Intersect([SeqSchema, t.Unknown()])),
    MessageType: t.Optional(MessageTypeSchema),
    AckModeRetryDurationSecs: t.Optional(
      t.Intersect([AckModeRetryDurationSecsSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about a Sidewalk router.' },
)

export const StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema = t.Object({})

export const StartBulkDisassociateWirelessDeviceFromMulticastGroupResponseSchema = t.Object({})

export const StartFuotaTaskResponseSchema = t.Object({})

export const StartMulticastGroupSessionResponseSchema = t.Object({})

export const StartSingleWirelessDeviceImportTaskResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([ImportTaskIdSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ImportTaskArnSchema, t.Unknown()])),
})

export const StartWirelessDeviceImportTaskResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([ImportTaskIdSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ImportTaskArnSchema, t.Unknown()])),
})

export const TagResourceResponseSchema = t.Object({})

export const TooManyTagsExceptionSchema = t.Unknown()

export const ResultSchema = t.String({ maxLength: 2048 })

export const TestWirelessDeviceResponseSchema = t.Object({
  Result: t.Optional(t.Intersect([ResultSchema, t.Unknown()])),
})

export const UntagResourceResponseSchema = t.Object({})

export const UpdateDestinationResponseSchema = t.Object({})

export const UpdateEventConfigurationByResourceTypesResponseSchema = t.Object({})

export const UpdateFuotaTaskResponseSchema = t.Object({})

export const UpdateLogLevelsByResourceTypesResponseSchema = t.Object({})

export const UpdateMulticastGroupResponseSchema = t.Object({})

export const UpdateNetworkAnalyzerConfigurationResponseSchema = t.Object({})

export const UpdatePartnerAccountResponseSchema = t.Object({})

export const UpdatePositionResponseSchema = t.Object(
  {},
  { description: 'This operation is no longer supported.', deprecated: true },
)

export const UpdateResourceEventConfigurationResponseSchema = t.Object({})

export const UpdateResourcePositionResponseSchema = t.Object({})

export const UpdateWirelessDeviceResponseSchema = t.Object({})

export const UpdateAbpV11Schema = t.Object(
  { FCntStart: t.Optional(t.Intersect([FCntStartSchema, t.Unknown()])) },
  { description: 'ABP device object for LoRaWAN specification v1.1' },
)

export const UpdateAbpV10XSchema = t.Object(
  { FCntStart: t.Optional(t.Intersect([FCntStartSchema, t.Unknown()])) },
  { description: 'ABP device object for LoRaWAN specification v1.0.x' },
)

export const UpdateFPortsSchema = t.Object(
  {
    Positioning: t.Optional(t.Intersect([PositioningSchema, t.Unknown()])),
    Applications: t.Optional(t.Intersect([ApplicationsSchema, t.Unknown()])),
  },
  { description: 'Object for updating the FPorts information.' },
)

export const UpdateWirelessDeviceImportTaskResponseSchema = t.Object({})

export const UpdateWirelessGatewayResponseSchema = t.Object({})

export const AmazonResourceNameSchema = t.String({ minLength: 1, maxLength: 1011 })

export const ClientRequestTokenSchema = t.String({
  pattern: '^[a-zA-Z0-9-_]+$',
  minLength: 1,
  maxLength: 64,
  description:
    'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
})

export const AssociateAwsAccountWithPartnerAccountRequestSchema = t.Object(
  {
    Sidewalk: t.Intersect([SidewalkAccountInfoSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'AssociateAwsAccountWithPartnerAccountRequest' },
)

export const AssociateMulticastGroupWithFuotaTaskRequestSchema = t.Object(
  { MulticastGroupId: MulticastGroupIdSchema },
  { title: 'AssociateMulticastGroupWithFuotaTaskRequest' },
)

export const AssociateWirelessDeviceWithFuotaTaskRequestSchema = t.Object(
  { WirelessDeviceId: WirelessDeviceIdSchema },
  { title: 'AssociateWirelessDeviceWithFuotaTaskRequest' },
)

export const AssociateWirelessDeviceWithMulticastGroupRequestSchema = t.Object(
  { WirelessDeviceId: WirelessDeviceIdSchema },
  { title: 'AssociateWirelessDeviceWithMulticastGroupRequest' },
)

export const AssociateWirelessDeviceWithThingRequestSchema = t.Object(
  { ThingArn: t.Intersect([ThingArnSchema, t.Unknown()]) },
  { title: 'AssociateWirelessDeviceWithThingRequest' },
)

export const AssociateWirelessGatewayWithCertificateRequestSchema = t.Object(
  { IotCertificateId: t.Intersect([IotCertificateIdSchema, t.Unknown()]) },
  { title: 'AssociateWirelessGatewayWithCertificateRequest' },
)

export const AssociateWirelessGatewayWithThingRequestSchema = t.Object(
  { ThingArn: t.Intersect([ThingArnSchema, t.Unknown()]) },
  { title: 'AssociateWirelessGatewayWithThingRequest' },
)

export const CancelMulticastGroupSessionRequestSchema = t.Object(
  {},
  { title: 'CancelMulticastGroupSessionRequest' },
)

export const CellTowersSchema = t.Object(
  {
    Gsm: t.Optional(t.Intersect([GsmListSchema, t.Unknown()])),
    Wcdma: t.Optional(t.Intersect([WcdmaListSchema, t.Unknown()])),
    Tdscdma: t.Optional(t.Intersect([TdscdmaListSchema, t.Unknown()])),
    Lte: t.Optional(t.Intersect([LteListSchema, t.Unknown()])),
    Cdma: t.Optional(t.Intersect([CdmaListSchema, t.Unknown()])),
  },
  { description: 'The cell towers that were used to perform the measurements.' },
)

export const CreateDestinationRequestSchema = t.Object(
  {
    Name: t.Intersect([DestinationNameSchema, t.Unknown()]),
    ExpressionType: t.Intersect([ExpressionTypeSchema, t.Unknown()]),
    Expression: t.Intersect([ExpressionSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'CreateDestinationRequest' },
)

export const SidewalkCreateDeviceProfileSchema = t.Object(
  {},
  { description: 'Sidewalk object for creating a device profile.' },
)

export const CreateDeviceProfileRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([DeviceProfileNameSchema, t.Unknown()])),
    LoRaWAN: t.Optional(t.Intersect([LoRaWANDeviceProfileSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    Sidewalk: t.Optional(t.Intersect([SidewalkCreateDeviceProfileSchema, t.Unknown()])),
  },
  { title: 'CreateDeviceProfileRequest' },
)

export const LoRaWANFuotaTaskSchema = t.Object(
  { RfRegion: t.Optional(SupportedRfRegionSchema) },
  { description: 'The LoRaWAN information used with a FUOTA task.' },
)

export const CreateFuotaTaskRequestSchema = t.Object(
  {
    Name: t.Optional(FuotaTaskNameSchema),
    Description: t.Optional(DescriptionSchema),
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
    LoRaWAN: t.Optional(LoRaWANFuotaTaskSchema),
    FirmwareUpdateImage: FirmwareUpdateImageSchema,
    FirmwareUpdateRole: FirmwareUpdateRoleSchema,
    Tags: t.Optional(TagListSchema),
    RedundancyPercent: t.Optional(RedundancyPercentSchema),
    FragmentSizeBytes: t.Optional(FragmentSizeBytesSchema),
    FragmentIntervalMS: t.Optional(FragmentIntervalMSSchema),
  },
  { title: 'CreateFuotaTaskRequest' },
)

export const LoRaWANMulticastSchema = t.Object(
  { RfRegion: t.Optional(SupportedRfRegionSchema), DlClass: t.Optional(DlClassSchema) },
  { description: 'The LoRaWAN information that is to be used with the multicast group.' },
)

export const CreateMulticastGroupRequestSchema = t.Object(
  {
    Name: t.Optional(MulticastGroupNameSchema),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    LoRaWAN: LoRaWANMulticastSchema,
    Tags: t.Optional(TagListSchema),
  },
  { title: 'CreateMulticastGroupRequest' },
)

export const CreateNetworkAnalyzerConfigurationRequestSchema = t.Object(
  {
    Name: NetworkAnalyzerConfigurationNameSchema,
    TraceContent: t.Optional(TraceContentSchema),
    WirelessDevices: t.Optional(t.Intersect([WirelessDeviceListSchema, t.Unknown()])),
    WirelessGateways: t.Optional(t.Intersect([WirelessGatewayListSchema, t.Unknown()])),
    Description: t.Optional(DescriptionSchema),
    Tags: t.Optional(TagListSchema),
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
  },
  { title: 'CreateNetworkAnalyzerConfigurationRequest' },
)

export const LoRaWANServiceProfileSchema = t.Object(
  {
    AddGwMetadata: t.Optional(t.Intersect([AddGwMetadataSchema, t.Unknown()])),
    DrMin: t.Optional(t.Intersect([DrMinBoxSchema, t.Unknown()])),
    DrMax: t.Optional(t.Intersect([DrMaxBoxSchema, t.Unknown()])),
    PrAllowed: t.Optional(t.Intersect([PrAllowedSchema, t.Unknown()])),
    RaAllowed: t.Optional(t.Intersect([RaAllowedSchema, t.Unknown()])),
  },
  { description: 'LoRaWANServiceProfile object.' },
)

export const CreateServiceProfileRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ServiceProfileNameSchema, t.Unknown()])),
    LoRaWAN: t.Optional(t.Intersect([LoRaWANServiceProfileSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'CreateServiceProfileRequest' },
)

export const SidewalkCreateWirelessDeviceSchema = t.Object(
  { DeviceProfileId: t.Optional(t.Intersect([DeviceProfileIdSchema, t.Unknown()])) },
  { description: 'Sidewalk object for creating a wireless device.' },
)

export const CreateWirelessDeviceRequestSchema = t.Object(
  {
    Type: t.Intersect([WirelessDeviceTypeSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([WirelessDeviceNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    DestinationName: t.Intersect([DestinationNameSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    LoRaWAN: t.Optional(t.Intersect([LoRaWANDeviceSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    Positioning: t.Optional(t.Intersect([PositioningConfigStatusSchema, t.Unknown()])),
    Sidewalk: t.Optional(t.Intersect([SidewalkCreateWirelessDeviceSchema, t.Unknown()])),
  },
  { title: 'CreateWirelessDeviceRequest' },
)

export const CreateWirelessGatewayRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([WirelessGatewayNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    LoRaWAN: t.Intersect([LoRaWANGatewaySchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'CreateWirelessGatewayRequest' },
)

export const CreateWirelessGatewayTaskDefinitionRequestSchema = t.Object(
  {
    AutoCreateTasks: t.Intersect([AutoCreateTasksSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([WirelessGatewayTaskNameSchema, t.Unknown()])),
    Update: t.Optional(t.Intersect([UpdateWirelessGatewayTaskCreateSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateWirelessGatewayTaskDefinitionRequest' },
)

export const CreateWirelessGatewayTaskRequestSchema = t.Object(
  {
    WirelessGatewayTaskDefinitionId: t.Intersect([
      WirelessGatewayTaskDefinitionIdSchema,
      t.Unknown(),
    ]),
  },
  { title: 'CreateWirelessGatewayTaskRequest' },
)

export const CreationDateSchema = t.Date()

export const DeleteDestinationRequestSchema = t.Object({}, { title: 'DeleteDestinationRequest' })

export const DeleteDeviceProfileRequestSchema = t.Object(
  {},
  { title: 'DeleteDeviceProfileRequest' },
)

export const DeleteFuotaTaskRequestSchema = t.Object({}, { title: 'DeleteFuotaTaskRequest' })

export const DeleteMulticastGroupRequestSchema = t.Object(
  {},
  { title: 'DeleteMulticastGroupRequest' },
)

export const DeleteNetworkAnalyzerConfigurationRequestSchema = t.Object(
  {},
  { title: 'DeleteNetworkAnalyzerConfigurationRequest' },
)

export const DeleteQueuedMessagesRequestSchema = t.Object(
  {},
  { title: 'DeleteQueuedMessagesRequest' },
)

export const DeleteServiceProfileRequestSchema = t.Object(
  {},
  { title: 'DeleteServiceProfileRequest' },
)

export const DeleteWirelessDeviceImportTaskRequestSchema = t.Object(
  {},
  { title: 'DeleteWirelessDeviceImportTaskRequest' },
)

export const DeleteWirelessDeviceRequestSchema = t.Object(
  {},
  { title: 'DeleteWirelessDeviceRequest' },
)

export const DeleteWirelessGatewayRequestSchema = t.Object(
  {},
  { title: 'DeleteWirelessGatewayRequest' },
)

export const DeleteWirelessGatewayTaskDefinitionRequestSchema = t.Object(
  {},
  { title: 'DeleteWirelessGatewayTaskDefinitionRequest' },
)

export const DeleteWirelessGatewayTaskRequestSchema = t.Object(
  {},
  { title: 'DeleteWirelessGatewayTaskRequest' },
)

export const DeregisterWirelessDeviceRequestSchema = t.Object(
  {},
  { title: 'DeregisterWirelessDeviceRequest' },
)

export const DeviceNameSchema = t.String()

export const DeviceProfileTypeSchema = t.UnionEnum(['Sidewalk', 'LoRaWAN'], { default: undefined })

export const PartnerAccountIdSchema = t.String({ maxLength: 256 })

export const PartnerTypeSchema = t.Literal('Sidewalk')

export const DisassociateAwsAccountFromPartnerAccountRequestSchema = t.Object(
  {},
  { title: 'DisassociateAwsAccountFromPartnerAccountRequest' },
)

export const DisassociateMulticastGroupFromFuotaTaskRequestSchema = t.Object(
  {},
  { title: 'DisassociateMulticastGroupFromFuotaTaskRequest' },
)

export const DisassociateWirelessDeviceFromFuotaTaskRequestSchema = t.Object(
  {},
  { title: 'DisassociateWirelessDeviceFromFuotaTaskRequest' },
)

export const DisassociateWirelessDeviceFromMulticastGroupRequestSchema = t.Object(
  {},
  { title: 'DisassociateWirelessDeviceFromMulticastGroupRequest' },
)

export const DisassociateWirelessDeviceFromThingRequestSchema = t.Object(
  {},
  { title: 'DisassociateWirelessDeviceFromThingRequest' },
)

export const DisassociateWirelessGatewayFromCertificateRequestSchema = t.Object(
  {},
  { title: 'DisassociateWirelessGatewayFromCertificateRequest' },
)

export const DisassociateWirelessGatewayFromThingRequestSchema = t.Object(
  {},
  { title: 'DisassociateWirelessGatewayFromThingRequest' },
)

export const EventNotificationResourceTypeSchema = t.UnionEnum(
  ['SidewalkAccount', 'WirelessDevice', 'WirelessGateway'],
  { default: undefined },
)

export const GetDestinationRequestSchema = t.Object({}, { title: 'GetDestinationRequest' })

export const GetDeviceProfileRequestSchema = t.Object({}, { title: 'GetDeviceProfileRequest' })

export const GetEventConfigurationByResourceTypesRequestSchema = t.Object(
  {},
  { title: 'GetEventConfigurationByResourceTypesRequest' },
)

export const GetFuotaTaskRequestSchema = t.Object({}, { title: 'GetFuotaTaskRequest' })

export const GetLogLevelsByResourceTypesRequestSchema = t.Object(
  {},
  { title: 'GetLogLevelsByResourceTypesRequest' },
)

export const GetMulticastGroupRequestSchema = t.Object({}, { title: 'GetMulticastGroupRequest' })

export const GetMulticastGroupSessionRequestSchema = t.Object(
  {},
  { title: 'GetMulticastGroupSessionRequest' },
)

export const GetNetworkAnalyzerConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetNetworkAnalyzerConfigurationRequest' },
)

export const GetPartnerAccountRequestSchema = t.Object({}, { title: 'GetPartnerAccountRequest' })

export const GetPositionConfigurationRequestSchema = t.Object(
  {},
  {
    title: 'GetPositionConfigurationRequest',
    description: 'This operation is no longer supported.',
    deprecated: true,
  },
)

export const WiFiAccessPointsSchema = t.Array(WiFiAccessPointSchema)

export const IpSchema = t.Object(
  { IpAddress: t.Intersect([IPAddressSchema, t.Unknown()]) },
  { description: 'IP address used for resolving device location.' },
)

export const GnssSchema = t.Object(
  {
    Payload: t.Intersect([GnssNavSchema, t.Unknown()]),
    CaptureTime: t.Optional(t.Intersect([GPSTSchema, t.Unknown()])),
    CaptureTimeAccuracy: t.Optional(t.Intersect([CaptureTimeAccuracySchema, t.Unknown()])),
    AssistPosition: t.Optional(t.Intersect([AssistPositionSchema, t.Unknown()])),
    AssistAltitude: t.Optional(t.Intersect([CoordinateSchema, t.Unknown()])),
    Use2DSolver: t.Optional(t.Intersect([Use2DSolverSchema, t.Unknown()])),
  },
  { description: 'Global navigation satellite system (GNSS) object used for positioning.' },
)

export const GetPositionEstimateRequestSchema = t.Object(
  {
    WiFiAccessPoints: t.Optional(t.Intersect([WiFiAccessPointsSchema, t.Unknown()])),
    CellTowers: t.Optional(t.Intersect([CellTowersSchema, t.Unknown()])),
    Ip: t.Optional(t.Intersect([IpSchema, t.Unknown()])),
    Gnss: t.Optional(t.Intersect([GnssSchema, t.Unknown()])),
    Timestamp: t.Optional(t.Intersect([CreationDateSchema, t.Unknown()])),
  },
  { title: 'GetPositionEstimateRequest' },
)

export const GetPositionRequestSchema = t.Object(
  {},
  {
    title: 'GetPositionRequest',
    description: 'This operation is no longer supported.',
    deprecated: true,
  },
)

export const GetResourceEventConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetResourceEventConfigurationRequest' },
)

export const ResourceIdentifierSchema = t.String({
  maxLength: 256,
  description:
    'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
})

export const ResourceTypeSchema = t.String()

export const GetResourceLogLevelRequestSchema = t.Object(
  {},
  { title: 'GetResourceLogLevelRequest' },
)

export const GetResourcePositionRequestSchema = t.Object(
  {},
  { title: 'GetResourcePositionRequest' },
)

export const GetServiceEndpointRequestSchema = t.Object({}, { title: 'GetServiceEndpointRequest' })

export const GetServiceProfileRequestSchema = t.Object({}, { title: 'GetServiceProfileRequest' })

export const GetWirelessDeviceImportTaskRequestSchema = t.Object(
  {},
  { title: 'GetWirelessDeviceImportTaskRequest' },
)

export const WirelessDeviceIdTypeSchema = t.UnionEnum(
  ['WirelessDeviceId', 'DevEui', 'ThingName', 'SidewalkManufacturingSn'],
  { default: undefined },
)

export const GetWirelessDeviceRequestSchema = t.Object({}, { title: 'GetWirelessDeviceRequest' })

export const GetWirelessDeviceStatisticsRequestSchema = t.Object(
  {},
  { title: 'GetWirelessDeviceStatisticsRequest' },
)

export const GetWirelessGatewayCertificateRequestSchema = t.Object(
  {},
  { title: 'GetWirelessGatewayCertificateRequest' },
)

export const GetWirelessGatewayFirmwareInformationRequestSchema = t.Object(
  {},
  { title: 'GetWirelessGatewayFirmwareInformationRequest' },
)

export const WirelessGatewayIdTypeSchema = t.UnionEnum(
  ['GatewayEui', 'WirelessGatewayId', 'ThingName'],
  { default: undefined },
)

export const GetWirelessGatewayRequestSchema = t.Object({}, { title: 'GetWirelessGatewayRequest' })

export const GetWirelessGatewayStatisticsRequestSchema = t.Object(
  {},
  { title: 'GetWirelessGatewayStatisticsRequest' },
)

export const GetWirelessGatewayTaskDefinitionRequestSchema = t.Object(
  {},
  { title: 'GetWirelessGatewayTaskDefinitionRequest' },
)

export const GetWirelessGatewayTaskRequestSchema = t.Object(
  {},
  { title: 'GetWirelessGatewayTaskRequest' },
)

export const MaxResultsSchema = t.Integer({
  minimum: 0,
  maximum: 250,
  description: 'The maximum number of results to return in this operation.',
})

export const ListDestinationsRequestSchema = t.Object({}, { title: 'ListDestinationsRequest' })

export const ListDeviceProfilesRequestSchema = t.Object({}, { title: 'ListDeviceProfilesRequest' })

export const ListDevicesForWirelessDeviceImportTaskRequestSchema = t.Object(
  {},
  { title: 'ListDevicesForWirelessDeviceImportTaskRequest' },
)

export const ListEventConfigurationsRequestSchema = t.Object(
  {},
  { title: 'ListEventConfigurationsRequest' },
)

export const ListFuotaTasksRequestSchema = t.Object({}, { title: 'ListFuotaTasksRequest' })

export const ListMulticastGroupsByFuotaTaskRequestSchema = t.Object(
  {},
  { title: 'ListMulticastGroupsByFuotaTaskRequest' },
)

export const ListMulticastGroupsRequestSchema = t.Object(
  {},
  { title: 'ListMulticastGroupsRequest' },
)

export const ListNetworkAnalyzerConfigurationsRequestSchema = t.Object(
  {},
  { title: 'ListNetworkAnalyzerConfigurationsRequest' },
)

export const ListPartnerAccountsRequestSchema = t.Object(
  {},
  { title: 'ListPartnerAccountsRequest' },
)

export const ListPositionConfigurationsRequestSchema = t.Object(
  {},
  {
    title: 'ListPositionConfigurationsRequest',
    description: 'This operation is no longer supported.',
    deprecated: true,
  },
)

export const ListQueuedMessagesRequestSchema = t.Object({}, { title: 'ListQueuedMessagesRequest' })

export const ListServiceProfilesRequestSchema = t.Object(
  {},
  { title: 'ListServiceProfilesRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ListWirelessDeviceImportTasksRequestSchema = t.Object(
  {},
  { title: 'ListWirelessDeviceImportTasksRequest' },
)

export const ListWirelessDevicesRequestSchema = t.Object(
  {},
  { title: 'ListWirelessDevicesRequest' },
)

export const WirelessGatewayTaskDefinitionTypeSchema = t.Literal('UPDATE')

export const ListWirelessGatewayTaskDefinitionsRequestSchema = t.Object(
  {},
  { title: 'ListWirelessGatewayTaskDefinitionsRequest' },
)

export const ListWirelessGatewaysRequestSchema = t.Object(
  {},
  { title: 'ListWirelessGatewaysRequest' },
)

export const LoRaWANStartFuotaTaskSchema = t.Object(
  { StartTime: t.Optional(StartTimeSchema) },
  { description: 'The LoRaWAN information used to start a FUOTA task.' },
)

export const LoRaWANUpdateDeviceSchema = t.Object(
  {
    DeviceProfileId: t.Optional(t.Intersect([DeviceProfileIdSchema, t.Unknown()])),
    ServiceProfileId: t.Optional(t.Intersect([ServiceProfileIdSchema, t.Unknown()])),
    AbpV1_1: t.Optional(t.Intersect([UpdateAbpV11Schema, t.Unknown()])),
    AbpV1_0_x: t.Optional(t.Intersect([UpdateAbpV10XSchema, t.Unknown()])),
    FPorts: t.Optional(t.Intersect([UpdateFPortsSchema, t.Unknown()])),
  },
  { description: 'LoRaWAN object for update functions.' },
)

export const MulticastWirelessMetadataSchema = t.Object(
  { LoRaWAN: t.Optional(LoRaWANMulticastMetadataSchema) },
  { description: 'Wireless metadata that is to be sent to multicast group.' },
)

export const PayloadDataSchema = t.String({
  pattern: '^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$',
  maxLength: 2048,
  description: 'The binary to be sent to the end device, encoded in base64.',
})

export const PositionSolverConfigurationsSchema = t.Object(
  { SemtechGnss: t.Optional(t.Intersect([SemtechGnssConfigurationSchema, t.Unknown()])) },
  { description: 'The wrapper for position solver configurations.' },
)

export const PutPositionConfigurationRequestSchema = t.Object(
  {
    Solvers: t.Optional(t.Intersect([PositionSolverConfigurationsSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([DestinationNameSchema, t.Unknown()])),
  },
  {
    title: 'PutPositionConfigurationRequest',
    description: 'This operation is no longer supported.',
    deprecated: true,
  },
)

export const PutResourceLogLevelRequestSchema = t.Object(
  { LogLevel: LogLevelSchema },
  { title: 'PutResourceLogLevelRequest' },
)

export const QueryStringSchema = t.String({
  maxLength: 4096,
  description:
    'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
})

export const ResetAllResourceLogLevelsRequestSchema = t.Object(
  {},
  { title: 'ResetAllResourceLogLevelsRequest' },
)

export const ResetResourceLogLevelRequestSchema = t.Object(
  {},
  { title: 'ResetResourceLogLevelRequest' },
)

export const SendDataToMulticastGroupRequestSchema = t.Object(
  { PayloadData: PayloadDataSchema, WirelessMetadata: MulticastWirelessMetadataSchema },
  { title: 'SendDataToMulticastGroupRequest' },
)

export const WirelessMetadataSchema = t.Object(
  {
    LoRaWAN: t.Optional(t.Intersect([LoRaWANSendDataToDeviceSchema, t.Unknown()])),
    Sidewalk: t.Optional(t.Intersect([SidewalkSendDataToDeviceSchema, t.Unknown()])),
  },
  { description: 'WirelessMetadata object.' },
)

export const SendDataToWirelessDeviceRequestSchema = t.Object(
  {
    TransmitMode: t.Intersect([TransmitModeSchema, t.Unknown()]),
    PayloadData: PayloadDataSchema,
    WirelessMetadata: t.Optional(t.Intersect([WirelessMetadataSchema, t.Unknown()])),
  },
  { title: 'SendDataToWirelessDeviceRequest' },
)

export const SidewalkSingleStartImportInfoSchema = t.Object(
  {
    SidewalkManufacturingSn: t.Optional(t.Intersect([SidewalkManufacturingSnSchema, t.Unknown()])),
  },
  { description: 'Information about an import task created for an individual Sidewalk device.' },
)

export const SidewalkStartImportInfoSchema = t.Object(
  {
    DeviceCreationFile: t.Optional(t.Intersect([DeviceCreationFileSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
  },
  { description: 'Information about an import task created for bulk provisioning.' },
)

export const SidewalkUpdateAccountSchema = t.Object(
  { AppServerPrivateKey: t.Optional(t.Intersect([AppServerPrivateKeySchema, t.Unknown()])) },
  { description: 'Sidewalk update.' },
)

export const SidewalkUpdateImportInfoSchema = t.Object(
  { DeviceCreationFile: t.Optional(t.Intersect([DeviceCreationFileSchema, t.Unknown()])) },
  { description: 'Sidewalk object information for updating an import task.' },
)

export const StartBulkAssociateWirelessDeviceWithMulticastGroupRequestSchema = t.Object(
  { QueryString: t.Optional(QueryStringSchema), Tags: t.Optional(TagListSchema) },
  { title: 'StartBulkAssociateWirelessDeviceWithMulticastGroupRequest' },
)

export const StartBulkDisassociateWirelessDeviceFromMulticastGroupRequestSchema = t.Object(
  { QueryString: t.Optional(QueryStringSchema), Tags: t.Optional(TagListSchema) },
  { title: 'StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest' },
)

export const StartFuotaTaskRequestSchema = t.Object(
  { LoRaWAN: t.Optional(LoRaWANStartFuotaTaskSchema) },
  { title: 'StartFuotaTaskRequest' },
)

export const StartMulticastGroupSessionRequestSchema = t.Object(
  { LoRaWAN: LoRaWANMulticastSessionSchema },
  { title: 'StartMulticastGroupSessionRequest' },
)

export const StartSingleWirelessDeviceImportTaskRequestSchema = t.Object(
  {
    DestinationName: t.Intersect([DestinationNameSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
    DeviceName: t.Optional(t.Intersect([DeviceNameSchema, t.Unknown()])),
    Tags: t.Optional(TagListSchema),
    Sidewalk: t.Intersect([SidewalkSingleStartImportInfoSchema, t.Unknown()]),
  },
  { title: 'StartSingleWirelessDeviceImportTaskRequest' },
)

export const StartWirelessDeviceImportTaskRequestSchema = t.Object(
  {
    DestinationName: t.Intersect([DestinationNameSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
    Tags: t.Optional(TagListSchema),
    Sidewalk: t.Intersect([SidewalkStartImportInfoSchema, t.Unknown()]),
  },
  { title: 'StartWirelessDeviceImportTaskRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([TagListSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const TestWirelessDeviceRequestSchema = t.Object({}, { title: 'TestWirelessDeviceRequest' })

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateDestinationRequestSchema = t.Object(
  {
    ExpressionType: t.Optional(t.Intersect([ExpressionTypeSchema, t.Unknown()])),
    Expression: t.Optional(t.Intersect([ExpressionSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  { title: 'UpdateDestinationRequest' },
)

export const UpdateEventConfigurationByResourceTypesRequestSchema = t.Object(
  {
    DeviceRegistrationState: t.Optional(
      t.Intersect([DeviceRegistrationStateResourceTypeEventConfigurationSchema, t.Unknown()]),
    ),
    Proximity: t.Optional(
      t.Intersect([ProximityResourceTypeEventConfigurationSchema, t.Unknown()]),
    ),
    Join: t.Optional(t.Intersect([JoinResourceTypeEventConfigurationSchema, t.Unknown()])),
    ConnectionStatus: t.Optional(
      t.Intersect([ConnectionStatusResourceTypeEventConfigurationSchema, t.Unknown()]),
    ),
    MessageDeliveryStatus: t.Optional(
      t.Intersect([MessageDeliveryStatusResourceTypeEventConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateEventConfigurationByResourceTypesRequest' },
)

export const UpdateFuotaTaskRequestSchema = t.Object(
  {
    Name: t.Optional(FuotaTaskNameSchema),
    Description: t.Optional(DescriptionSchema),
    LoRaWAN: t.Optional(LoRaWANFuotaTaskSchema),
    FirmwareUpdateImage: t.Optional(FirmwareUpdateImageSchema),
    FirmwareUpdateRole: t.Optional(FirmwareUpdateRoleSchema),
    RedundancyPercent: t.Optional(RedundancyPercentSchema),
    FragmentSizeBytes: t.Optional(FragmentSizeBytesSchema),
    FragmentIntervalMS: t.Optional(FragmentIntervalMSSchema),
  },
  { title: 'UpdateFuotaTaskRequest' },
)

export const UpdateLogLevelsByResourceTypesRequestSchema = t.Object(
  {
    DefaultLogLevel: t.Optional(LogLevelSchema),
    WirelessDeviceLogOptions: t.Optional(WirelessDeviceLogOptionListSchema),
    WirelessGatewayLogOptions: t.Optional(WirelessGatewayLogOptionListSchema),
  },
  { title: 'UpdateLogLevelsByResourceTypesRequest' },
)

export const UpdateMulticastGroupRequestSchema = t.Object(
  {
    Name: t.Optional(MulticastGroupNameSchema),
    Description: t.Optional(DescriptionSchema),
    LoRaWAN: t.Optional(LoRaWANMulticastSchema),
  },
  { title: 'UpdateMulticastGroupRequest' },
)

export const UpdateNetworkAnalyzerConfigurationRequestSchema = t.Object(
  {
    TraceContent: t.Optional(TraceContentSchema),
    WirelessDevicesToAdd: t.Optional(t.Intersect([WirelessDeviceListSchema, t.Unknown()])),
    WirelessDevicesToRemove: t.Optional(t.Intersect([WirelessDeviceListSchema, t.Unknown()])),
    WirelessGatewaysToAdd: t.Optional(t.Intersect([WirelessGatewayListSchema, t.Unknown()])),
    WirelessGatewaysToRemove: t.Optional(t.Intersect([WirelessGatewayListSchema, t.Unknown()])),
    Description: t.Optional(DescriptionSchema),
  },
  { title: 'UpdateNetworkAnalyzerConfigurationRequest' },
)

export const UpdatePartnerAccountRequestSchema = t.Object(
  { Sidewalk: t.Intersect([SidewalkUpdateAccountSchema, t.Unknown()]) },
  { title: 'UpdatePartnerAccountRequest' },
)

export const UpdatePositionRequestSchema = t.Object(
  { Position: t.Intersect([PositionCoordinateSchema, t.Unknown()]) },
  {
    title: 'UpdatePositionRequest',
    description: 'This operation is no longer supported.',
    deprecated: true,
  },
)

export const UpdateResourceEventConfigurationRequestSchema = t.Object(
  {
    DeviceRegistrationState: t.Optional(
      t.Intersect([DeviceRegistrationStateEventConfigurationSchema, t.Unknown()]),
    ),
    Proximity: t.Optional(t.Intersect([ProximityEventConfigurationSchema, t.Unknown()])),
    Join: t.Optional(t.Intersect([JoinEventConfigurationSchema, t.Unknown()])),
    ConnectionStatus: t.Optional(
      t.Intersect([ConnectionStatusEventConfigurationSchema, t.Unknown()]),
    ),
    MessageDeliveryStatus: t.Optional(
      t.Intersect([MessageDeliveryStatusEventConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateResourceEventConfigurationRequest' },
)

export const UpdateResourcePositionRequestSchema = t.Object(
  { GeoJsonPayload: t.Optional(t.Intersect([GeoJsonPayloadSchema, t.Unknown()])) },
  { title: 'UpdateResourcePositionRequest' },
)

export const UpdateWirelessDeviceImportTaskRequestSchema = t.Object(
  { Sidewalk: t.Intersect([SidewalkUpdateImportInfoSchema, t.Unknown()]) },
  { title: 'UpdateWirelessDeviceImportTaskRequest' },
)

export const UpdateWirelessDeviceRequestSchema = t.Object(
  {
    DestinationName: t.Optional(t.Intersect([DestinationNameSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([WirelessDeviceNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    LoRaWAN: t.Optional(t.Intersect([LoRaWANUpdateDeviceSchema, t.Unknown()])),
    Positioning: t.Optional(t.Intersect([PositioningConfigStatusSchema, t.Unknown()])),
  },
  { title: 'UpdateWirelessDeviceRequest' },
)

export const UpdateWirelessGatewayRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([WirelessGatewayNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    JoinEuiFilters: t.Optional(JoinEuiFiltersSchema),
    NetIdFilters: t.Optional(NetIdFiltersSchema),
    MaxEirp: t.Optional(t.Intersect([GatewayMaxEirpSchema, t.Unknown()])),
  },
  { title: 'UpdateWirelessGatewayRequest' },
)
