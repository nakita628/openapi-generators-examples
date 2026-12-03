import { t } from 'elysia'

export const UuidSchema = t.String({
  pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
  minLength: 1,
  maxLength: 128,
})

export const ContactIdResponseSchema = t.Object(
  { contactId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])) },
  { description: '<p/>' },
)

export const InvalidParameterExceptionSchema = t.Unknown()

export const DependencyExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ConfigArnSchema = t.String()

export const StringSchema = t.String()

export const ConfigCapabilityTypeSchema = t.UnionEnum(
  [
    'antenna-downlink',
    'antenna-downlink-demod-decode',
    'antenna-uplink',
    'dataflow-endpoint',
    'tracking',
    'uplink-echo',
    's3-recording',
  ],
  { default: undefined },
)

export const ConfigIdResponseSchema = t.Object(
  {
    configArn: t.Optional(t.Intersect([ConfigArnSchema, t.Unknown()])),
    configId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    configType: t.Optional(t.Intersect([ConfigCapabilityTypeSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const BandwidthUnitsSchema = t.UnionEnum(['GHz', 'MHz', 'kHz'], { default: undefined })

export const DoubleSchema = t.Number({ format: 'double' })

export const FrequencyBandwidthSchema = t.Object(
  {
    units: t.Intersect([BandwidthUnitsSchema, t.Unknown()]),
    value: t.Intersect([DoubleSchema, t.Unknown()]),
  },
  { description: 'Object that describes the frequency bandwidth. ' },
)

export const FrequencyUnitsSchema = t.UnionEnum(['GHz', 'MHz', 'kHz'], { default: undefined })

export const FrequencySchema = t.Object(
  {
    units: t.Intersect([FrequencyUnitsSchema, t.Unknown()]),
    value: t.Intersect([DoubleSchema, t.Unknown()]),
  },
  { description: 'Object that describes the frequency.' },
)

export const PolarizationSchema = t.UnionEnum(['LEFT_HAND', 'NONE', 'RIGHT_HAND'], {
  default: undefined,
})

export const SpectrumConfigSchema = t.Object(
  {
    bandwidth: t.Intersect([FrequencyBandwidthSchema, t.Unknown()]),
    centerFrequency: t.Intersect([FrequencySchema, t.Unknown()]),
    polarization: t.Optional(t.Intersect([PolarizationSchema, t.Unknown()])),
  },
  { description: 'Object that describes a spectral <code>Config</code>.' },
)

export const AntennaDownlinkConfigSchema = t.Object(
  { spectrumConfig: t.Intersect([SpectrumConfigSchema, t.Unknown()]) },
  {
    description:
      'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
  },
)

export const JsonStringSchema = t.String({
  pattern: '^[{}\\[\\]:.,"0-9A-z\\-_\\s]{2,8192}$',
  minLength: 2,
  maxLength: 8192,
})

export const DecodeConfigSchema = t.Object(
  { unvalidatedJSON: t.Intersect([JsonStringSchema, t.Unknown()]) },
  { description: 'Information about the decode <code>Config</code>.' },
)

export const DemodulationConfigSchema = t.Object(
  { unvalidatedJSON: t.Intersect([JsonStringSchema, t.Unknown()]) },
  { description: 'Information about the demodulation <code>Config</code>.' },
)

export const AntennaDownlinkDemodDecodeConfigSchema = t.Object(
  {
    decodeConfig: t.Intersect([DecodeConfigSchema, t.Unknown()]),
    demodulationConfig: t.Intersect([DemodulationConfigSchema, t.Unknown()]),
    spectrumConfig: t.Intersect([SpectrumConfigSchema, t.Unknown()]),
  },
  {
    description:
      'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
  },
)

export const UplinkSpectrumConfigSchema = t.Object(
  {
    centerFrequency: t.Intersect([FrequencySchema, t.Unknown()]),
    polarization: t.Optional(t.Intersect([PolarizationSchema, t.Unknown()])),
  },
  { description: 'Information about the uplink spectral <code>Config</code>.' },
)

export const EirpUnitsSchema = t.Literal('dBW')

export const EirpSchema = t.Object(
  {
    units: t.Intersect([EirpUnitsSchema, t.Unknown()]),
    value: t.Intersect([DoubleSchema, t.Unknown()]),
  },
  { description: 'Object that represents EIRP.' },
)

export const BooleanSchema = t.Boolean()

export const AntennaUplinkConfigSchema = t.Object(
  {
    spectrumConfig: t.Intersect([UplinkSpectrumConfigSchema, t.Unknown()]),
    targetEirp: t.Intersect([EirpSchema, t.Unknown()]),
    transmitDisabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Information about the uplink <code>Config</code> of an antenna.' },
)

export const DataflowEndpointConfigSchema = t.Object(
  {
    dataflowEndpointName: t.Intersect([StringSchema, t.Unknown()]),
    dataflowEndpointRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about the dataflow endpoint <code>Config</code>.' },
)

export const BucketArnSchema = t.String()

export const S3KeyPrefixSchema = t.String({
  pattern:
    '^([a-zA-Z0-9_\\-=/]|\\{satellite_id\\}|\\{config\\-name}|\\{s3\\-config-id}|\\{year\\}|\\{month\\}|\\{day\\}){1,900}$',
  minLength: 1,
  maxLength: 900,
})

export const RoleArnSchema = t.String()

export const S3RecordingConfigSchema = t.Object(
  {
    bucketArn: t.Intersect([BucketArnSchema, t.Unknown()]),
    prefix: t.Optional(t.Intersect([S3KeyPrefixSchema, t.Unknown()])),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  },
  { description: 'Information about an S3 recording <code>Config</code>.' },
)

export const CriticalitySchema = t.UnionEnum(['PREFERRED', 'REMOVED', 'REQUIRED'], {
  default: undefined,
})

export const TrackingConfigSchema = t.Object(
  { autotrack: t.Intersect([CriticalitySchema, t.Unknown()]) },
  {
    description:
      'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile.',
  },
)

export const UplinkEchoConfigSchema = t.Object(
  {
    antennaUplinkConfigArn: t.Intersect([ConfigArnSchema, t.Unknown()]),
    enabled: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
  },
)

export const ResourceLimitExceededExceptionSchema = t.Unknown()

export const DataflowEndpointGroupIdResponseSchema = t.Object(
  { dataflowEndpointGroupId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])) },
  { description: '<p/>' },
)

export const AgentStatusSchema = t.UnionEnum(['SUCCESS', 'FAILED', 'ACTIVE', 'INACTIVE'], {
  default: undefined,
})

export const AuditResultsSchema = t.UnionEnum(['HEALTHY', 'UNHEALTHY'], { default: undefined })

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const SocketAddressSchema = t.Object(
  {
    name: t.Intersect([StringSchema, t.Unknown()]),
    port: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  { description: 'Information about the socket address.' },
)

export const ConnectionDetailsSchema = t.Object(
  {
    mtu: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    socketAddress: t.Intersect([SocketAddressSchema, t.Unknown()]),
  },
  { description: 'Egress address of AgentEndpoint with an optional mtu.' },
)

export const RangedConnectionDetailsMtuIntegerSchema = t.Integer({ minimum: 1400, maximum: 1500 })

export const IpV4AddressSchema = t.String({
  pattern: '^\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}$',
  minLength: 7,
  maxLength: 16,
})

export const IntegerRangeSchema = t.Object(
  {
    maximum: t.Intersect([IntegerSchema, t.Unknown()]),
    minimum: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  { description: 'An integer range that has a minimum and maximum value.' },
)

export const RangedSocketAddressSchema = t.Object(
  {
    name: t.Intersect([IpV4AddressSchema, t.Unknown()]),
    portRange: t.Intersect([IntegerRangeSchema, t.Unknown()]),
  },
  { description: 'A socket address with a port range.' },
)

export const RangedConnectionDetailsSchema = t.Object(
  {
    mtu: t.Optional(t.Intersect([RangedConnectionDetailsMtuIntegerSchema, t.Unknown()])),
    socketAddress: t.Intersect([RangedSocketAddressSchema, t.Unknown()]),
  },
  { description: 'Ingress address of AgentEndpoint with a port range and an optional mtu.' },
)

export const SafeNameSchema = t.String({
  pattern: '^[ a-zA-Z0-9_:-]{1,256}$',
  minLength: 1,
  maxLength: 256,
})

export const AwsGroundStationAgentEndpointSchema = t.Object(
  {
    agentStatus: t.Optional(t.Intersect([AgentStatusSchema, t.Unknown()])),
    auditResults: t.Optional(t.Intersect([AuditResultsSchema, t.Unknown()])),
    egressAddress: t.Intersect([ConnectionDetailsSchema, t.Unknown()]),
    ingressAddress: t.Intersect([RangedConnectionDetailsSchema, t.Unknown()]),
    name: t.Intersect([SafeNameSchema, t.Unknown()]),
  },
  { description: 'Information about AwsGroundStationAgentEndpoint.' },
)

export const DataflowEndpointMtuIntegerSchema = t.Integer({ minimum: 1400, maximum: 1500 })

export const EndpointStatusSchema = t.UnionEnum(
  ['created', 'creating', 'deleted', 'deleting', 'failed'],
  { default: undefined },
)

export const DataflowEndpointSchema = t.Object(
  {
    address: t.Optional(t.Intersect([SocketAddressSchema, t.Unknown()])),
    mtu: t.Optional(t.Intersect([DataflowEndpointMtuIntegerSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([SafeNameSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([EndpointStatusSchema, t.Unknown()])),
  },
  { description: 'Information about a dataflow endpoint.' },
)

export const CapabilityHealthReasonSchema = t.UnionEnum(
  [
    'NO_REGISTERED_AGENT',
    'INVALID_IP_OWNERSHIP',
    'NOT_AUTHORIZED_TO_CREATE_SLR',
    'UNVERIFIED_IP_OWNERSHIP',
    'INITIALIZING_DATAPLANE',
    'DATAPLANE_FAILURE',
    'HEALTHY',
  ],
  { default: undefined },
)

export const CapabilityHealthReasonListSchema = t.Array(CapabilityHealthReasonSchema, {
  minItems: 0,
  maxItems: 500,
})

export const CapabilityHealthSchema = t.UnionEnum(['UNHEALTHY', 'HEALTHY'], { default: undefined })

export const SecurityGroupIdListSchema = t.Array(StringSchema)

export const SubnetListSchema = t.Array(StringSchema)

export const SecurityDetailsSchema = t.Object(
  {
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    securityGroupIds: t.Intersect([SecurityGroupIdListSchema, t.Unknown()]),
    subnetIds: t.Intersect([SubnetListSchema, t.Unknown()]),
  },
  { description: 'Information about endpoints.' },
)

export const EndpointDetailsSchema = t.Object(
  {
    awsGroundStationAgentEndpoint: t.Optional(
      t.Intersect([AwsGroundStationAgentEndpointSchema, t.Unknown()]),
    ),
    endpoint: t.Optional(t.Intersect([DataflowEndpointSchema, t.Unknown()])),
    healthReasons: t.Optional(t.Intersect([CapabilityHealthReasonListSchema, t.Unknown()])),
    healthStatus: t.Optional(t.Intersect([CapabilityHealthSchema, t.Unknown()])),
    securityDetails: t.Optional(t.Intersect([SecurityDetailsSchema, t.Unknown()])),
  },
  { description: 'Information about the endpoint details.' },
)

export const EphemerisIdResponseSchema = t.Object({
  ephemerisId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
})

export const UnboundedStringSchema = t.String({ pattern: '^[\\s\\S]+$', minLength: 1 })

export const S3BucketNameSchema = t.String({
  pattern: '^[a-z0-9.-]{3,63}$',
  minLength: 3,
  maxLength: 63,
})

export const S3ObjectKeySchema = t.String({
  pattern: "^[a-zA-Z0-9!*'\\)\\(./_-]{1,1024}$",
  minLength: 1,
  maxLength: 1024,
})

export const S3VersionIdSchema = t.String({
  pattern: '^[\\s\\S]{1,1024}$',
  minLength: 1,
  maxLength: 1024,
})

export const S3ObjectSchema = t.Object(
  {
    bucket: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
    key: t.Optional(t.Intersect([S3ObjectKeySchema, t.Unknown()])),
    version: t.Optional(t.Intersect([S3VersionIdSchema, t.Unknown()])),
  },
  { description: 'Object stored in S3 containing ephemeris data.' },
)

export const OEMEphemerisSchema = t.Object(
  {
    oemData: t.Optional(t.Intersect([UnboundedStringSchema, t.Unknown()])),
    s3Object: t.Optional(t.Intersect([S3ObjectSchema, t.Unknown()])),
  },
  { description: 'Ephemeris data in Orbit Ephemeris Message (OEM) format.' },
)

export const TleLineOneSchema = t.String({
  pattern:
    '^1 [ 0-9]{5}[A-Z] [ 0-9]{5}[ A-Z]{3} [ 0-9]{5}[.][ 0-9]{8} (?:(?:[ 0+-][.][ 0-9]{8})|(?: [ +-][.][ 0-9]{7})) [ +-][ 0-9]{5}[+-][ 0-9] [ +-][ 0-9]{5}[+-][ 0-9] [ 0-9] [ 0-9]{4}[ 0-9]$',
  minLength: 69,
  maxLength: 69,
})

export const TleLineTwoSchema = t.String({
  pattern:
    '^2 [ 0-9]{5} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{7} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{2}[.][ 0-9]{13}[ 0-9]$',
  minLength: 69,
  maxLength: 69,
})

export const TimestampSchema = t.Date()

export const TimeRangeSchema = t.Object(
  {
    endTime: t.Intersect([TimestampSchema, t.Unknown()]),
    startTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'A time range with a start and end time.' },
)

export const TLEDataSchema = t.Object(
  {
    tleLine1: t.Intersect([TleLineOneSchema, t.Unknown()]),
    tleLine2: t.Intersect([TleLineTwoSchema, t.Unknown()]),
    validTimeRange: t.Intersect([TimeRangeSchema, t.Unknown()]),
  },
  { description: 'Two-line element set (TLE) data.' },
)

export const TLEDataListSchema = t.Array(TLEDataSchema, { minItems: 1, maxItems: 500 })

export const TLEEphemerisSchema = t.Object(
  {
    s3Object: t.Optional(t.Intersect([S3ObjectSchema, t.Unknown()])),
    tleData: t.Optional(t.Intersect([TLEDataListSchema, t.Unknown()])),
  },
  { description: 'Two-line element set (TLE) ephemeris.' },
)

export const MissionProfileIdResponseSchema = t.Object(
  { missionProfileId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])) },
  { description: '<p/>' },
)

export const DataflowEdgeSchema = t.Array(ConfigArnSchema, { minItems: 2, maxItems: 2 })

export const KeyAliasArnSchema = t.String({
  pattern:
    '^arn:aws[a-zA-Z-]{0,16}:kms:[a-z]{2}(-[a-z]{1,16}){1,3}-\\d{1}:\\d{12}:((alias/[a-zA-Z0-9:/_-]{1,256}))$',
  minLength: 1,
  maxLength: 512,
})

export const KeyArnSchema = t.String()

export const ContactStatusSchema = t.UnionEnum(
  [
    'AVAILABLE',
    'AWS_CANCELLED',
    'AWS_FAILED',
    'CANCELLED',
    'CANCELLING',
    'COMPLETED',
    'FAILED',
    'FAILED_TO_SCHEDULE',
    'PASS',
    'POSTPASS',
    'PREPASS',
    'SCHEDULED',
    'SCHEDULING',
  ],
  { default: undefined },
)

export const AntennaDemodDecodeDetailsSchema = t.Object(
  { outputNode: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Details about an antenna demod decode <code>Config</code> used in a contact.' },
)

export const S3RecordingDetailsSchema = t.Object(
  {
    bucketArn: t.Optional(t.Intersect([BucketArnSchema, t.Unknown()])),
    keyTemplate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Details about an S3 recording <code>Config</code> used in a contact.' },
)

export const ConfigDetailsSchema = t.Object(
  {
    antennaDemodDecodeDetails: t.Optional(
      t.Intersect([AntennaDemodDecodeDetailsSchema, t.Unknown()]),
    ),
    endpointDetails: t.Optional(EndpointDetailsSchema),
    s3RecordingDetails: t.Optional(t.Intersect([S3RecordingDetailsSchema, t.Unknown()])),
  },
  { description: 'Details for certain <code>Config</code> object types in a contact.' },
)

export const DestinationSchema = t.Object(
  {
    configDetails: t.Optional(t.Intersect([ConfigDetailsSchema, t.Unknown()])),
    configId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    configType: t.Optional(t.Intersect([ConfigCapabilityTypeSchema, t.Unknown()])),
    dataflowDestinationRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Dataflow details for the destination side.' },
)

export const SourceSchema = t.Object(
  {
    configDetails: t.Optional(t.Intersect([ConfigDetailsSchema, t.Unknown()])),
    configId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    configType: t.Optional(t.Intersect([ConfigCapabilityTypeSchema, t.Unknown()])),
    dataflowSourceRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Dataflow details for the source side.' },
)

export const DataflowDetailSchema = t.Object(
  {
    destination: t.Optional(DestinationSchema),
    errorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    source: t.Optional(SourceSchema),
  },
  { description: 'Information about a dataflow edge used in a contact.' },
)

export const DataflowListSchema = t.Array(DataflowDetailSchema)

export const AngleUnitsSchema = t.UnionEnum(['DEGREE_ANGLE', 'RADIAN'], { default: undefined })

export const ElevationSchema = t.Object(
  {
    unit: t.Intersect([AngleUnitsSchema, t.Unknown()]),
    value: t.Intersect([DoubleSchema, t.Unknown()]),
  },
  { description: 'Elevation angle of the satellite in the sky during a contact.' },
)

export const MissionProfileArnSchema = t.String()

export const SatelliteArnSchema = t.String()

export const TagsMapSchema = t.Record(t.String(), StringSchema)

export const DescribeContactResponseSchema = t.Object(
  {
    contactId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    contactStatus: t.Optional(t.Intersect([ContactStatusSchema, t.Unknown()])),
    dataflowList: t.Optional(t.Intersect([DataflowListSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    groundStation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maximumElevation: t.Optional(t.Intersect([ElevationSchema, t.Unknown()])),
    missionProfileArn: t.Optional(t.Intersect([MissionProfileArnSchema, t.Unknown()])),
    postPassEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    prePassStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    satelliteArn: t.Optional(t.Intersect([SatelliteArnSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const EphemerisInvalidReasonSchema = t.UnionEnum(
  [
    'METADATA_INVALID',
    'TIME_RANGE_INVALID',
    'TRAJECTORY_INVALID',
    'KMS_KEY_INVALID',
    'VALIDATION_ERROR',
  ],
  { default: undefined },
)

export const EphemerisPrioritySchema = t.Integer({ minimum: 0, maximum: 99999 })

export const EphemerisStatusSchema = t.UnionEnum(
  ['VALIDATING', 'INVALID', 'ERROR', 'ENABLED', 'DISABLED', 'EXPIRED'],
  { default: undefined },
)

export const EphemerisDescriptionSchema = t.Object(
  {
    ephemerisData: t.Optional(t.Intersect([UnboundedStringSchema, t.Unknown()])),
    sourceS3Object: t.Optional(t.Intersect([S3ObjectSchema, t.Unknown()])),
  },
  { description: 'Description of ephemeris.' },
)

export const EphemerisTypeDescriptionSchema = t.Object(
  { oem: t.Optional(EphemerisDescriptionSchema), tle: t.Optional(EphemerisDescriptionSchema) },
  { description: '<p/>' },
)

export const DescribeEphemerisResponseSchema = t.Object({
  creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ephemerisId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
  invalidReason: t.Optional(t.Intersect([EphemerisInvalidReasonSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([SafeNameSchema, t.Unknown()])),
  priority: t.Optional(t.Intersect([EphemerisPrioritySchema, t.Unknown()])),
  satelliteId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([EphemerisStatusSchema, t.Unknown()])),
  suppliedData: t.Optional(t.Intersect([EphemerisTypeDescriptionSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
})

export const GetAgentConfigurationResponseSchema = t.Object({
  agentId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
  taskingDocument: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ConfigTypeDataSchema = t.Object(
  {
    antennaDownlinkConfig: t.Optional(t.Intersect([AntennaDownlinkConfigSchema, t.Unknown()])),
    antennaDownlinkDemodDecodeConfig: t.Optional(
      t.Intersect([AntennaDownlinkDemodDecodeConfigSchema, t.Unknown()]),
    ),
    antennaUplinkConfig: t.Optional(t.Intersect([AntennaUplinkConfigSchema, t.Unknown()])),
    dataflowEndpointConfig: t.Optional(t.Intersect([DataflowEndpointConfigSchema, t.Unknown()])),
    s3RecordingConfig: t.Optional(t.Intersect([S3RecordingConfigSchema, t.Unknown()])),
    trackingConfig: t.Optional(t.Intersect([TrackingConfigSchema, t.Unknown()])),
    uplinkEchoConfig: t.Optional(t.Intersect([UplinkEchoConfigSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
  },
)

export const GetConfigResponseSchema = t.Object(
  {
    configArn: t.Intersect([ConfigArnSchema, t.Unknown()]),
    configData: t.Intersect([ConfigTypeDataSchema, t.Unknown()]),
    configId: t.Intersect([StringSchema, t.Unknown()]),
    configType: t.Optional(t.Intersect([ConfigCapabilityTypeSchema, t.Unknown()])),
    name: t.Intersect([StringSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const DataflowEndpointGroupDurationInSecondsSchema = t.Integer({
  minimum: 120,
  maximum: 480,
})

export const DataflowEndpointGroupArnSchema = t.String()

export const EndpointDetailsListSchema = t.Array(EndpointDetailsSchema, {
  minItems: 0,
  maxItems: 500,
})

export const GetDataflowEndpointGroupResponseSchema = t.Object(
  {
    contactPostPassDurationSeconds: t.Optional(
      t.Intersect([DataflowEndpointGroupDurationInSecondsSchema, t.Unknown()]),
    ),
    contactPrePassDurationSeconds: t.Optional(
      t.Intersect([DataflowEndpointGroupDurationInSecondsSchema, t.Unknown()]),
    ),
    dataflowEndpointGroupArn: t.Optional(
      t.Intersect([DataflowEndpointGroupArnSchema, t.Unknown()]),
    ),
    dataflowEndpointGroupId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    endpointsDetails: t.Optional(t.Intersect([EndpointDetailsListSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const GetMinuteUsageResponseSchema = t.Object(
  {
    estimatedMinutesRemaining: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    isReservedMinutesCustomer: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    totalReservedMinuteAllocation: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    totalScheduledMinutes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    upcomingMinutesScheduled: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const DurationInSecondsSchema = t.Integer({ minimum: 0, maximum: 21600 })

export const DataflowEdgeListSchema = t.Array(DataflowEdgeSchema, { minItems: 0, maxItems: 500 })

export const PositiveDurationInSecondsSchema = t.Integer({ minimum: 1, maximum: 21600 })

export const AWSRegionSchema = t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 128 })

export const KmsKeySchema = t.Object(
  {
    kmsAliasArn: t.Optional(t.Intersect([KeyAliasArnSchema, t.Unknown()])),
    kmsKeyArn: t.Optional(t.Intersect([KeyArnSchema, t.Unknown()])),
  },
  { description: 'AWS Key Management Service (KMS) Key.' },
)

export const GetMissionProfileResponseSchema = t.Object(
  {
    contactPostPassDurationSeconds: t.Optional(t.Intersect([DurationInSecondsSchema, t.Unknown()])),
    contactPrePassDurationSeconds: t.Optional(t.Intersect([DurationInSecondsSchema, t.Unknown()])),
    dataflowEdges: t.Optional(t.Intersect([DataflowEdgeListSchema, t.Unknown()])),
    minimumViableContactDurationSeconds: t.Optional(
      t.Intersect([PositiveDurationInSecondsSchema, t.Unknown()]),
    ),
    missionProfileArn: t.Optional(t.Intersect([MissionProfileArnSchema, t.Unknown()])),
    missionProfileId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([SafeNameSchema, t.Unknown()])),
    region: t.Optional(t.Intersect([AWSRegionSchema, t.Unknown()])),
    streamsKmsKey: t.Optional(t.Intersect([KmsKeySchema, t.Unknown()])),
    streamsKmsRole: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
    trackingConfigArn: t.Optional(t.Intersect([ConfigArnSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const EphemerisSourceSchema = t.UnionEnum(['CUSTOMER_PROVIDED', 'SPACE_TRACK'], {
  default: undefined,
})

export const EphemerisMetaDataSchema = t.Object(
  {
    ephemerisId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    epoch: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([SafeNameSchema, t.Unknown()])),
    source: t.Intersect([EphemerisSourceSchema, t.Unknown()]),
  },
  { description: 'Metadata describing a particular ephemeris.' },
)

export const GroundStationNameSchema = t.String({
  pattern: '^[ a-zA-Z0-9-._:=]{4,256}$',
  minLength: 4,
  maxLength: 500,
})

export const GroundStationIdListSchema = t.Array(GroundStationNameSchema, {
  minItems: 0,
  maxItems: 500,
})

export const NoradSatelliteIDSchema = t.Integer({ minimum: 0, maximum: 99999 })

export const GetSatelliteResponseSchema = t.Object(
  {
    currentEphemeris: t.Optional(t.Intersect([EphemerisMetaDataSchema, t.Unknown()])),
    groundStations: t.Optional(t.Intersect([GroundStationIdListSchema, t.Unknown()])),
    noradSatelliteID: t.Optional(t.Intersect([NoradSatelliteIDSchema, t.Unknown()])),
    satelliteArn: t.Optional(t.Intersect([SatelliteArnSchema, t.Unknown()])),
    satelliteId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const ConfigListItemSchema = t.Object(
  {
    configArn: t.Optional(t.Intersect([ConfigArnSchema, t.Unknown()])),
    configId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    configType: t.Optional(t.Intersect([ConfigCapabilityTypeSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An item in a list of <code>Config</code> objects.' },
)

export const ConfigListSchema = t.Array(ConfigListItemSchema)

export const PaginationTokenSchema = t.String({
  pattern: '^[A-Za-z0-9-/+_.=]+$',
  minLength: 3,
  maxLength: 1000,
})

export const ListConfigsResponseSchema = t.Object(
  {
    configList: t.Optional(t.Intersect([ConfigListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const ContactDataSchema = t.Object(
  {
    contactId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    contactStatus: t.Optional(t.Intersect([ContactStatusSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    groundStation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maximumElevation: t.Optional(t.Intersect([ElevationSchema, t.Unknown()])),
    missionProfileArn: t.Optional(t.Intersect([MissionProfileArnSchema, t.Unknown()])),
    postPassEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    prePassStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    satelliteArn: t.Optional(t.Intersect([SatelliteArnSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { description: 'Data describing a contact.' },
)

export const ContactListSchema = t.Array(ContactDataSchema)

export const ListContactsResponseSchema = t.Object(
  {
    contactList: t.Optional(t.Intersect([ContactListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const DataflowEndpointListItemSchema = t.Object(
  {
    dataflowEndpointGroupArn: t.Optional(
      t.Intersect([DataflowEndpointGroupArnSchema, t.Unknown()]),
    ),
    dataflowEndpointGroupId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
  },
  { description: 'Item in a list of <code>DataflowEndpoint</code> groups.' },
)

export const DataflowEndpointGroupListSchema = t.Array(DataflowEndpointListItemSchema)

export const ListDataflowEndpointGroupsResponseSchema = t.Object(
  {
    dataflowEndpointGroupList: t.Optional(
      t.Intersect([DataflowEndpointGroupListSchema, t.Unknown()]),
    ),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const EphemerisItemSchema = t.Object(
  {
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ephemerisId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([SafeNameSchema, t.Unknown()])),
    priority: t.Optional(t.Intersect([EphemerisPrioritySchema, t.Unknown()])),
    sourceS3Object: t.Optional(t.Intersect([S3ObjectSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([EphemerisStatusSchema, t.Unknown()])),
  },
  { description: 'Ephemeris item.' },
)

export const EphemeridesListSchema = t.Array(EphemerisItemSchema, { minItems: 1, maxItems: 500 })

export const ListEphemeridesResponseSchema = t.Object({
  ephemerides: t.Optional(t.Intersect([EphemeridesListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const GroundStationDataSchema = t.Object(
  {
    groundStationId: t.Optional(t.Intersect([GroundStationNameSchema, t.Unknown()])),
    groundStationName: t.Optional(t.Intersect([GroundStationNameSchema, t.Unknown()])),
    region: t.Optional(t.Intersect([AWSRegionSchema, t.Unknown()])),
  },
  { description: 'Information about the ground station data.' },
)

export const GroundStationListSchema = t.Array(GroundStationDataSchema)

export const ListGroundStationsResponseSchema = t.Object(
  {
    groundStationList: t.Optional(t.Intersect([GroundStationListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const MissionProfileListItemSchema = t.Object(
  {
    missionProfileArn: t.Optional(t.Intersect([MissionProfileArnSchema, t.Unknown()])),
    missionProfileId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([SafeNameSchema, t.Unknown()])),
    region: t.Optional(t.Intersect([AWSRegionSchema, t.Unknown()])),
  },
  { description: 'Item in a list of mission profiles.' },
)

export const MissionProfileListSchema = t.Array(MissionProfileListItemSchema)

export const ListMissionProfilesResponseSchema = t.Object(
  {
    missionProfileList: t.Optional(t.Intersect([MissionProfileListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const SatelliteListItemSchema = t.Object(
  {
    currentEphemeris: t.Optional(t.Intersect([EphemerisMetaDataSchema, t.Unknown()])),
    groundStations: t.Optional(t.Intersect([GroundStationIdListSchema, t.Unknown()])),
    noradSatelliteID: t.Optional(t.Intersect([NoradSatelliteIDSchema, t.Unknown()])),
    satelliteArn: t.Optional(t.Intersect([SatelliteArnSchema, t.Unknown()])),
    satelliteId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
  },
  { description: 'Item in a list of satellites.' },
)

export const SatelliteListSchema = t.Array(SatelliteListItemSchema)

export const ListSatellitesResponseSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    satellites: t.Optional(t.Intersect([SatelliteListSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const ListTagsForResourceResponseSchema = t.Object(
  { tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])) },
  { description: '<p/>' },
)

export const RegisterAgentResponseSchema = t.Object({
  agentId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
})

export const AgentCpuCoresListSchema = t.Array(IntegerSchema, { minItems: 0, maxItems: 256 })

export const VersionStringSchema = t.String({
  pattern: '^(0|[1-9]\\d*)(\\.(0|[1-9]\\d*))*$',
  minLength: 1,
  maxLength: 64,
})

export const ComponentTypeStringSchema = t.String({ pattern: '^[a-zA-Z0-9_]{1,64}$' })

export const VersionStringListSchema = t.Array(VersionStringSchema, { minItems: 1, maxItems: 20 })

export const ComponentVersionSchema = t.Object(
  {
    componentType: t.Intersect([ComponentTypeStringSchema, t.Unknown()]),
    versions: t.Intersect([VersionStringListSchema, t.Unknown()]),
  },
  { description: 'Version information for agent components.' },
)

export const ComponentVersionListSchema = t.Array(ComponentVersionSchema, {
  minItems: 1,
  maxItems: 20,
})

export const InstanceIdSchema = t.String({
  pattern: '^[a-z0-9-]{10,64}$',
  minLength: 10,
  maxLength: 64,
})

export const InstanceTypeSchema = t.String({
  pattern: '^[a-z0-9.-]{1,64}$',
  minLength: 1,
  maxLength: 64,
})

export const CapabilityArnSchema = t.String()

export const CapabilityArnListSchema = t.Array(CapabilityArnSchema, { minItems: 1, maxItems: 20 })

export const IpAddressListSchema = t.Array(IpV4AddressSchema, { minItems: 1, maxItems: 20 })

export const TagResourceResponseSchema = t.Object({}, { description: '<p/>' })

export const UntagResourceResponseSchema = t.Object({}, { description: '<p/>' })

export const UpdateAgentStatusResponseSchema = t.Object({
  agentId: t.Intersect([UuidSchema, t.Unknown()]),
})

export const SignatureMapSchema = t.Record(t.String(), BooleanSchema)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const ComponentStatusDataSchema = t.Object(
  {
    bytesReceived: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    bytesSent: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    capabilityArn: t.Intersect([CapabilityArnSchema, t.Unknown()]),
    componentType: t.Intersect([ComponentTypeStringSchema, t.Unknown()]),
    dataflowId: t.Intersect([UuidSchema, t.Unknown()]),
    packetsDropped: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    status: t.Intersect([AgentStatusSchema, t.Unknown()]),
  },
  { description: 'Data on the status of agent components.' },
)

export const AgentDetailsSchema = t.Object(
  {
    agentCpuCores: t.Optional(t.Intersect([AgentCpuCoresListSchema, t.Unknown()])),
    agentVersion: t.Intersect([VersionStringSchema, t.Unknown()]),
    componentVersions: t.Intersect([ComponentVersionListSchema, t.Unknown()]),
    instanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    instanceType: t.Intersect([InstanceTypeSchema, t.Unknown()]),
    reservedCpuCores: t.Optional(t.Intersect([AgentCpuCoresListSchema, t.Unknown()])),
  },
  { description: 'Detailed information about the agent.' },
)

export const AggregateStatusSchema = t.Object(
  {
    signatureMap: t.Optional(t.Intersect([SignatureMapSchema, t.Unknown()])),
    status: t.Intersect([AgentStatusSchema, t.Unknown()]),
  },
  { description: 'Aggregate status of Agent components.' },
)

export const AnyArnSchema = t.String({
  pattern: '^(arn:aws:)[\\s\\S]{0,1024}$',
  minLength: 5,
  maxLength: 1024,
})

export const CancelContactRequestSchema = t.Object(
  {},
  { title: 'CancelContactRequest', description: '<p/>' },
)

export const ComponentStatusListSchema = t.Array(ComponentStatusDataSchema, {
  minItems: 0,
  maxItems: 20,
})

export const CreateConfigRequestSchema = t.Object(
  {
    configData: t.Intersect([ConfigTypeDataSchema, t.Unknown()]),
    name: t.Intersect([SafeNameSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'CreateConfigRequest', description: '<p/>' },
)

export const CreateDataflowEndpointGroupRequestSchema = t.Object(
  {
    contactPostPassDurationSeconds: t.Optional(
      t.Intersect([DataflowEndpointGroupDurationInSecondsSchema, t.Unknown()]),
    ),
    contactPrePassDurationSeconds: t.Optional(
      t.Intersect([DataflowEndpointGroupDurationInSecondsSchema, t.Unknown()]),
    ),
    endpointDetails: t.Intersect([EndpointDetailsListSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'CreateDataflowEndpointGroupRequest', description: '<p/>' },
)

export const EphemerisDataSchema = t.Object(
  { oem: t.Optional(OEMEphemerisSchema), tle: t.Optional(TLEEphemerisSchema) },
  { description: 'Ephemeris data.' },
)

export const CustomerEphemerisPrioritySchema = t.Integer({ minimum: 1, maximum: 99999 })

export const CreateEphemerisRequestSchema = t.Object(
  {
    enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ephemeris: t.Optional(t.Intersect([EphemerisDataSchema, t.Unknown()])),
    expirationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    kmsKeyArn: t.Optional(t.Intersect([KeyArnSchema, t.Unknown()])),
    name: t.Intersect([SafeNameSchema, t.Unknown()]),
    priority: t.Optional(t.Intersect([CustomerEphemerisPrioritySchema, t.Unknown()])),
    satelliteId: t.Intersect([UuidSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'CreateEphemerisRequest' },
)

export const CreateMissionProfileRequestSchema = t.Object(
  {
    contactPostPassDurationSeconds: t.Optional(t.Intersect([DurationInSecondsSchema, t.Unknown()])),
    contactPrePassDurationSeconds: t.Optional(t.Intersect([DurationInSecondsSchema, t.Unknown()])),
    dataflowEdges: t.Intersect([DataflowEdgeListSchema, t.Unknown()]),
    minimumViableContactDurationSeconds: t.Intersect([
      PositiveDurationInSecondsSchema,
      t.Unknown(),
    ]),
    name: t.Intersect([SafeNameSchema, t.Unknown()]),
    streamsKmsKey: t.Optional(t.Intersect([KmsKeySchema, t.Unknown()])),
    streamsKmsRole: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
    trackingConfigArn: t.Intersect([ConfigArnSchema, t.Unknown()]),
  },
  { title: 'CreateMissionProfileRequest', description: '<p/>' },
)

export const DeleteConfigRequestSchema = t.Object(
  {},
  { title: 'DeleteConfigRequest', description: '<p/>' },
)

export const DeleteDataflowEndpointGroupRequestSchema = t.Object(
  {},
  { title: 'DeleteDataflowEndpointGroupRequest', description: '<p/>' },
)

export const DeleteEphemerisRequestSchema = t.Object({}, { title: 'DeleteEphemerisRequest' })

export const DeleteMissionProfileRequestSchema = t.Object(
  {},
  { title: 'DeleteMissionProfileRequest', description: '<p/>' },
)

export const DescribeContactRequestSchema = t.Object(
  {},
  { title: 'DescribeContactRequest', description: '<p/>' },
)

export const DescribeEphemerisRequestSchema = t.Object({}, { title: 'DescribeEphemerisRequest' })

export const DiscoveryDataSchema = t.Object(
  {
    capabilityArns: t.Intersect([CapabilityArnListSchema, t.Unknown()]),
    privateIpAddresses: t.Intersect([IpAddressListSchema, t.Unknown()]),
    publicIpAddresses: t.Intersect([IpAddressListSchema, t.Unknown()]),
  },
  { description: 'Data for agent discovery.' },
)

export const EphemerisStatusListSchema = t.Array(EphemerisStatusSchema, {
  minItems: 0,
  maxItems: 500,
})

export const GetAgentConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetAgentConfigurationRequest' },
)

export const GetConfigRequestSchema = t.Object(
  {},
  { title: 'GetConfigRequest', description: '<p/>' },
)

export const GetDataflowEndpointGroupRequestSchema = t.Object(
  {},
  { title: 'GetDataflowEndpointGroupRequest', description: '<p/>' },
)

export const MonthSchema = t.Integer({ minimum: 1, maximum: 12 })

export const YearSchema = t.Integer({ minimum: 2018, maximum: 3000 })

export const GetMinuteUsageRequestSchema = t.Object(
  { month: t.Intersect([MonthSchema, t.Unknown()]), year: t.Intersect([YearSchema, t.Unknown()]) },
  { title: 'GetMinuteUsageRequest', description: '<p/>' },
)

export const GetMissionProfileRequestSchema = t.Object(
  {},
  { title: 'GetMissionProfileRequest', description: '<p/>' },
)

export const GetSatelliteRequestSchema = t.Object(
  {},
  { title: 'GetSatelliteRequest', description: '<p/>' },
)

export const PaginationMaxResultsSchema = t.Integer({ minimum: 0, maximum: 100 })

export const ListConfigsRequestSchema = t.Object(
  {},
  { title: 'ListConfigsRequest', description: '<p/>' },
)

export const StatusListSchema = t.Array(ContactStatusSchema, { minItems: 0, maxItems: 500 })

export const ListContactsRequestSchema = t.Object(
  {
    endTime: t.Intersect([TimestampSchema, t.Unknown()]),
    groundStation: t.Optional(t.Intersect([GroundStationNameSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([PaginationMaxResultsSchema, t.Unknown()])),
    missionProfileArn: t.Optional(t.Intersect([MissionProfileArnSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    satelliteArn: t.Optional(t.Intersect([SatelliteArnSchema, t.Unknown()])),
    startTime: t.Intersect([TimestampSchema, t.Unknown()]),
    statusList: t.Intersect([StatusListSchema, t.Unknown()]),
  },
  { title: 'ListContactsRequest', description: '<p/>' },
)

export const ListDataflowEndpointGroupsRequestSchema = t.Object(
  {},
  { title: 'ListDataflowEndpointGroupsRequest', description: '<p/>' },
)

export const ListEphemeridesRequestSchema = t.Object(
  {
    endTime: t.Intersect([TimestampSchema, t.Unknown()]),
    satelliteId: t.Intersect([UuidSchema, t.Unknown()]),
    startTime: t.Intersect([TimestampSchema, t.Unknown()]),
    statusList: t.Optional(t.Intersect([EphemerisStatusListSchema, t.Unknown()])),
  },
  { title: 'ListEphemeridesRequest' },
)

export const ListGroundStationsRequestSchema = t.Object(
  {},
  { title: 'ListGroundStationsRequest', description: '<p/>' },
)

export const ListMissionProfilesRequestSchema = t.Object(
  {},
  { title: 'ListMissionProfilesRequest', description: '<p/>' },
)

export const ListSatellitesRequestSchema = t.Object(
  {},
  { title: 'ListSatellitesRequest', description: '<p/>' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest', description: '<p/>' },
)

export const RegisterAgentRequestSchema = t.Object(
  {
    agentDetails: t.Intersect([AgentDetailsSchema, t.Unknown()]),
    discoveryData: t.Intersect([DiscoveryDataSchema, t.Unknown()]),
  },
  { title: 'RegisterAgentRequest' },
)

export const ReserveContactRequestSchema = t.Object(
  {
    endTime: t.Intersect([TimestampSchema, t.Unknown()]),
    groundStation: t.Intersect([GroundStationNameSchema, t.Unknown()]),
    missionProfileArn: t.Intersect([MissionProfileArnSchema, t.Unknown()]),
    satelliteArn: t.Intersect([SatelliteArnSchema, t.Unknown()]),
    startTime: t.Intersect([TimestampSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'ReserveContactRequest', description: '<p/>' },
)

export const TagKeysSchema = t.Array(UnboundedStringSchema, { minItems: 0, maxItems: 500 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagsMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest', description: '<p/>' },
)

export const UntagResourceRequestSchema = t.Object(
  {},
  { title: 'UntagResourceRequest', description: '<p/>' },
)

export const UpdateAgentStatusRequestSchema = t.Object(
  {
    aggregateStatus: t.Intersect([AggregateStatusSchema, t.Unknown()]),
    componentStatuses: t.Intersect([ComponentStatusListSchema, t.Unknown()]),
    taskId: t.Intersect([UuidSchema, t.Unknown()]),
  },
  { title: 'UpdateAgentStatusRequest' },
)

export const UpdateConfigRequestSchema = t.Object(
  {
    configData: t.Intersect([ConfigTypeDataSchema, t.Unknown()]),
    name: t.Intersect([SafeNameSchema, t.Unknown()]),
  },
  { title: 'UpdateConfigRequest', description: '<p/>' },
)

export const UpdateEphemerisRequestSchema = t.Object(
  {
    enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    name: t.Optional(t.Intersect([SafeNameSchema, t.Unknown()])),
    priority: t.Optional(t.Intersect([EphemerisPrioritySchema, t.Unknown()])),
  },
  { title: 'UpdateEphemerisRequest' },
)

export const UpdateMissionProfileRequestSchema = t.Object(
  {
    contactPostPassDurationSeconds: t.Optional(t.Intersect([DurationInSecondsSchema, t.Unknown()])),
    contactPrePassDurationSeconds: t.Optional(t.Intersect([DurationInSecondsSchema, t.Unknown()])),
    dataflowEdges: t.Optional(t.Intersect([DataflowEdgeListSchema, t.Unknown()])),
    minimumViableContactDurationSeconds: t.Optional(
      t.Intersect([PositiveDurationInSecondsSchema, t.Unknown()]),
    ),
    name: t.Optional(t.Intersect([SafeNameSchema, t.Unknown()])),
    streamsKmsKey: t.Optional(t.Intersect([KmsKeySchema, t.Unknown()])),
    streamsKmsRole: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    trackingConfigArn: t.Optional(t.Intersect([ConfigArnSchema, t.Unknown()])),
  },
  { title: 'UpdateMissionProfileRequest', description: '<p/>' },
)
