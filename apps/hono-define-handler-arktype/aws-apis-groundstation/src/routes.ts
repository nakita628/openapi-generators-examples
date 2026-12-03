import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const UuidSchema = type('string')
  .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type Uuid = typeof UuidSchema.infer

export const ContactIdResponseSchema = type({
  'contactId?': type(UuidSchema).and(type('unknown').describe('UUID of a contact.')),
}).describe('<p/>')

export type ContactIdResponse = typeof ContactIdResponseSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const DependencyExceptionSchema = type('unknown')

export type DependencyException = typeof DependencyExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ConfigArnSchema = type('string')

export type ConfigArn = typeof ConfigArnSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const ConfigCapabilityTypeSchema = type(
  "'antenna-downlink' | 'antenna-downlink-demod-decode' | 'antenna-uplink' | 'dataflow-endpoint' | 'tracking' | 'uplink-echo' | 's3-recording'",
)

export type ConfigCapabilityType = typeof ConfigCapabilityTypeSchema.infer

export const ConfigIdResponseSchema = type({
  'configArn?': type(ConfigArnSchema).and(
    type('unknown').describe('ARN of a <code>Config</code>.'),
  ),
  'configId?': type(StringSchema).and(type('unknown').describe('UUID of a <code>Config</code>.')),
  'configType?': type(ConfigCapabilityTypeSchema).and(
    type('unknown').describe('Type of a <code>Config</code>.'),
  ),
}).describe('<p/>')

export type ConfigIdResponse = typeof ConfigIdResponseSchema.infer

export const BandwidthUnitsSchema = type("'GHz' | 'MHz' | 'kHz'")

export type BandwidthUnits = typeof BandwidthUnitsSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const FrequencyBandwidthSchema = type({
  units: type(BandwidthUnitsSchema).and(type('unknown').describe('Frequency bandwidth units.')),
  value: type(DoubleSchema).and(
    type('unknown').describe(
      '<p>Frequency bandwidth value. AWS Ground Station currently has the following bandwidth limitations:</p> <ul> <li> <p>For <code>AntennaDownlinkDemodDecodeconfig</code>, valid values are between 125 kHz to 650 MHz.</p> </li> <li> <p>For <code>AntennaDownlinkconfig</code>, valid values are between 10 kHz to 54 MHz.</p> </li> <li> <p>For <code>AntennaUplinkConfig</code>, valid values are between 10 kHz to 54 MHz.</p> </li> </ul>',
    ),
  ),
}).describe('Object that describes the frequency bandwidth. ')

export type FrequencyBandwidth = typeof FrequencyBandwidthSchema.infer

export const FrequencyUnitsSchema = type("'GHz' | 'MHz' | 'kHz'")

export type FrequencyUnits = typeof FrequencyUnitsSchema.infer

export const FrequencySchema = type({
  units: type(FrequencyUnitsSchema).and(type('unknown').describe('Frequency units.')),
  value: type(DoubleSchema).and(
    type('unknown').describe(
      'Frequency value. Valid values are between 2200 to 2300 MHz and 7750 to 8400 MHz for downlink and 2025 to 2120 MHz for uplink.',
    ),
  ),
}).describe('Object that describes the frequency.')

export type Frequency = typeof FrequencySchema.infer

export const PolarizationSchema = type("'LEFT_HAND' | 'NONE' | 'RIGHT_HAND'")

export type Polarization = typeof PolarizationSchema.infer

export const SpectrumConfigSchema = type({
  bandwidth: type(FrequencyBandwidthSchema).and(
    type('unknown').describe(
      '<p>Bandwidth of a spectral <code>Config</code>. AWS Ground Station currently has the following bandwidth limitations:</p> <ul> <li> <p>For <code>AntennaDownlinkDemodDecodeconfig</code>, valid values are between 125 kHz to 650 MHz.</p> </li> <li> <p>For <code>AntennaDownlinkconfig</code> valid values are between 10 kHz to 54 MHz.</p> </li> <li> <p>For <code>AntennaUplinkConfig</code>, valid values are between 10 kHz to 54 MHz.</p> </li> </ul>',
    ),
  ),
  centerFrequency: type(FrequencySchema).and(
    type('unknown').describe(
      'Center frequency of a spectral <code>Config</code>. Valid values are between 2200 to 2300 MHz and 7750 to 8400 MHz for downlink and 2025 to 2120 MHz for uplink.',
    ),
  ),
  'polarization?': type(PolarizationSchema).and(
    type('unknown').describe(
      'Polarization of a spectral <code>Config</code>. Capturing both <code>"RIGHT_HAND"</code> and <code>"LEFT_HAND"</code> polarization requires two separate configs.',
    ),
  ),
}).describe('Object that describes a spectral <code>Config</code>.')

export type SpectrumConfig = typeof SpectrumConfigSchema.infer

export const AntennaDownlinkConfigSchema = type({
  spectrumConfig: type(SpectrumConfigSchema).and(
    type('unknown').describe('Object that describes a spectral <code>Config</code>.'),
  ),
}).describe(
  'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
)

export type AntennaDownlinkConfig = typeof AntennaDownlinkConfigSchema.infer

export const JsonStringSchema = type('string')
  .and(/^[{}\[\]:.,"0-9A-z\-_\s]{2,8192}$/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type JsonString = typeof JsonStringSchema.infer

export const DecodeConfigSchema = type({
  unvalidatedJSON: type(JsonStringSchema).and(
    type('unknown').describe('Unvalidated JSON of a decode <code>Config</code>.'),
  ),
}).describe('Information about the decode <code>Config</code>.')

export type DecodeConfig = typeof DecodeConfigSchema.infer

export const DemodulationConfigSchema = type({
  unvalidatedJSON: type(JsonStringSchema).and(
    type('unknown').describe('Unvalidated JSON of a demodulation <code>Config</code>.'),
  ),
}).describe('Information about the demodulation <code>Config</code>.')

export type DemodulationConfig = typeof DemodulationConfigSchema.infer

export const AntennaDownlinkDemodDecodeConfigSchema = type({
  decodeConfig: type(DecodeConfigSchema).and(
    type('unknown').describe('Information about the decode <code>Config</code>.'),
  ),
  demodulationConfig: type(DemodulationConfigSchema).and(
    type('unknown').describe('Information about the demodulation <code>Config</code>.'),
  ),
  spectrumConfig: type(SpectrumConfigSchema).and(
    type('unknown').describe('Information about the spectral <code>Config</code>.'),
  ),
}).describe(
  'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
)

export type AntennaDownlinkDemodDecodeConfig = typeof AntennaDownlinkDemodDecodeConfigSchema.infer

export const UplinkSpectrumConfigSchema = type({
  centerFrequency: type(FrequencySchema).and(
    type('unknown').describe(
      'Center frequency of an uplink spectral <code>Config</code>. Valid values are between 2025 to 2120 MHz.',
    ),
  ),
  'polarization?': type(PolarizationSchema).and(
    type('unknown').describe(
      'Polarization of an uplink spectral <code>Config</code>. Capturing both <code>"RIGHT_HAND"</code> and <code>"LEFT_HAND"</code> polarization requires two separate configs.',
    ),
  ),
}).describe('Information about the uplink spectral <code>Config</code>.')

export type UplinkSpectrumConfig = typeof UplinkSpectrumConfigSchema.infer

export const EirpUnitsSchema = type("'dBW'")

export type EirpUnits = typeof EirpUnitsSchema.infer

export const EirpSchema = type({
  units: type(EirpUnitsSchema).and(type('unknown').describe('Units of an EIRP.')),
  value: type(DoubleSchema).and(
    type('unknown').describe('Value of an EIRP. Valid values are between 20.0 to 50.0 dBW.'),
  ),
}).describe('Object that represents EIRP.')

export type Eirp = typeof EirpSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const AntennaUplinkConfigSchema = type({
  spectrumConfig: type(UplinkSpectrumConfigSchema).and(
    type('unknown').describe('Information about the uplink spectral <code>Config</code>.'),
  ),
  targetEirp: type(EirpSchema).and(type('unknown').describe('EIRP of the target.')),
  'transmitDisabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether or not uplink transmit is disabled.'),
  ),
}).describe('Information about the uplink <code>Config</code> of an antenna.')

export type AntennaUplinkConfig = typeof AntennaUplinkConfigSchema.infer

export const DataflowEndpointConfigSchema = type({
  dataflowEndpointName: type(StringSchema).and(
    type('unknown').describe('Name of a dataflow endpoint.'),
  ),
  'dataflowEndpointRegion?': type(StringSchema).and(
    type('unknown').describe('Region of a dataflow endpoint.'),
  ),
}).describe('Information about the dataflow endpoint <code>Config</code>.')

export type DataflowEndpointConfig = typeof DataflowEndpointConfigSchema.infer

export const BucketArnSchema = type('string')

export type BucketArn = typeof BucketArnSchema.infer

export const S3KeyPrefixSchema = type('string')
  .and(
    /^([a-zA-Z0-9_\-=\/]|\{satellite_id\}|\{config\-name}|\{s3\-config-id}|\{year\}|\{month\}|\{day\}){1,900}$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 900 || ctx.mustBe('at most 900 characters'))

export type S3KeyPrefix = typeof S3KeyPrefixSchema.infer

export const RoleArnSchema = type('string')

export type RoleArn = typeof RoleArnSchema.infer

export const S3RecordingConfigSchema = type({
  bucketArn: type(BucketArnSchema).and(type('unknown').describe('ARN of the bucket to record to.')),
  'prefix?': type(S3KeyPrefixSchema).and(
    type('unknown').describe('S3 Key prefix to prefice data files.'),
  ),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe('ARN of the role Ground Station assumes to write data to the bucket.'),
  ),
}).describe('Information about an S3 recording <code>Config</code>.')

export type S3RecordingConfig = typeof S3RecordingConfigSchema.infer

export const CriticalitySchema = type("'PREFERRED' | 'REMOVED' | 'REQUIRED'")

export type Criticality = typeof CriticalitySchema.infer

export const TrackingConfigSchema = type({
  autotrack: type(CriticalitySchema).and(
    type('unknown').describe('Current setting for autotrack.'),
  ),
}).describe(
  'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile.',
)

export type TrackingConfig = typeof TrackingConfigSchema.infer

export const UplinkEchoConfigSchema = type({
  antennaUplinkConfigArn: type(ConfigArnSchema).and(
    type('unknown').describe('ARN of an uplink <code>Config</code>.'),
  ),
  enabled: type(BooleanSchema).and(
    type('unknown').describe('Whether or not an uplink <code>Config</code> is enabled.'),
  ),
}).describe(
  '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
)

export type UplinkEchoConfig = typeof UplinkEchoConfigSchema.infer

export const ResourceLimitExceededExceptionSchema = type('unknown')

export type ResourceLimitExceededException = typeof ResourceLimitExceededExceptionSchema.infer

export const DataflowEndpointGroupIdResponseSchema = type({
  'dataflowEndpointGroupId?': type(UuidSchema).and(
    type('unknown').describe('UUID of a dataflow endpoint group.'),
  ),
}).describe('<p/>')

export type DataflowEndpointGroupIdResponse = typeof DataflowEndpointGroupIdResponseSchema.infer

export const AgentStatusSchema = type("'SUCCESS' | 'FAILED' | 'ACTIVE' | 'INACTIVE'")

export type AgentStatus = typeof AgentStatusSchema.infer

export const AuditResultsSchema = type("'HEALTHY' | 'UNHEALTHY'")

export type AuditResults = typeof AuditResultsSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const SocketAddressSchema = type({
  name: type(StringSchema).and(type('unknown').describe('Name of a socket address.')),
  port: type(IntegerSchema).and(type('unknown').describe('Port of a socket address.')),
}).describe('Information about the socket address.')

export type SocketAddress = typeof SocketAddressSchema.infer

export const ConnectionDetailsSchema = type({
  'mtu?': type(IntegerSchema).and(
    type('unknown').describe(
      'Maximum transmission unit (MTU) size in bytes of a dataflow endpoint.',
    ),
  ),
  socketAddress: type(SocketAddressSchema).and(type('unknown').describe('A socket address.')),
}).describe('Egress address of AgentEndpoint with an optional mtu.')

export type ConnectionDetails = typeof ConnectionDetailsSchema.infer

export const RangedConnectionDetailsMtuIntegerSchema = type(
  'number.integer >= 1400 & number.integer <= 1500',
)

export type RangedConnectionDetailsMtuInteger = typeof RangedConnectionDetailsMtuIntegerSchema.infer

export const IpV4AddressSchema = type('string')
  .and(/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/)
  .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))

export type IpV4Address = typeof IpV4AddressSchema.infer

export const IntegerRangeSchema = type({
  maximum: type(IntegerSchema).and(type('unknown').describe('A maximum value.')),
  minimum: type(IntegerSchema).and(type('unknown').describe('A minimum value.')),
}).describe('An integer range that has a minimum and maximum value.')

export type IntegerRange = typeof IntegerRangeSchema.infer

export const RangedSocketAddressSchema = type({
  name: type(IpV4AddressSchema).and(type('unknown').describe('IPv4 socket address.')),
  portRange: type(IntegerRangeSchema).and(
    type('unknown').describe('Port range of a socket address.'),
  ),
}).describe('A socket address with a port range.')

export type RangedSocketAddress = typeof RangedSocketAddressSchema.infer

export const RangedConnectionDetailsSchema = type({
  'mtu?': type(RangedConnectionDetailsMtuIntegerSchema).and(
    type('unknown').describe(
      'Maximum transmission unit (MTU) size in bytes of a dataflow endpoint.',
    ),
  ),
  socketAddress: type(RangedSocketAddressSchema).and(
    type('unknown').describe('A ranged socket address.'),
  ),
}).describe('Ingress address of AgentEndpoint with a port range and an optional mtu.')

export type RangedConnectionDetails = typeof RangedConnectionDetailsSchema.infer

export const SafeNameSchema = type('string')
  .and(/^[ a-zA-Z0-9_:-]{1,256}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type SafeName = typeof SafeNameSchema.infer

export const AwsGroundStationAgentEndpointSchema = type({
  'agentStatus?': type(AgentStatusSchema).and(
    type('unknown').describe('The status of AgentEndpoint.'),
  ),
  'auditResults?': type(AuditResultsSchema).and(
    type('unknown').describe('The results of the audit.'),
  ),
  egressAddress: type(ConnectionDetailsSchema).and(
    type('unknown').describe('The egress address of AgentEndpoint.'),
  ),
  ingressAddress: type(RangedConnectionDetailsSchema).and(
    type('unknown').describe('The ingress address of AgentEndpoint.'),
  ),
  name: type(SafeNameSchema).and(
    type('unknown').describe(
      'Name string associated with AgentEndpoint. Used as a human-readable identifier for AgentEndpoint.',
    ),
  ),
}).describe('Information about AwsGroundStationAgentEndpoint.')

export type AwsGroundStationAgentEndpoint = typeof AwsGroundStationAgentEndpointSchema.infer

export const DataflowEndpointMtuIntegerSchema = type(
  'number.integer >= 1400 & number.integer <= 1500',
)

export type DataflowEndpointMtuInteger = typeof DataflowEndpointMtuIntegerSchema.infer

export const EndpointStatusSchema = type(
  "'created' | 'creating' | 'deleted' | 'deleting' | 'failed'",
)

export type EndpointStatus = typeof EndpointStatusSchema.infer

export const DataflowEndpointSchema = type({
  'address?': type(SocketAddressSchema).and(
    type('unknown').describe('Socket address of a dataflow endpoint.'),
  ),
  'mtu?': type(DataflowEndpointMtuIntegerSchema).and(
    type('unknown').describe(
      'Maximum transmission unit (MTU) size in bytes of a dataflow endpoint.',
    ),
  ),
  'name?': type(SafeNameSchema).and(type('unknown').describe('Name of a dataflow endpoint.')),
  'status?': type(EndpointStatusSchema).and(
    type('unknown').describe('Status of a dataflow endpoint.'),
  ),
}).describe('Information about a dataflow endpoint.')

export type DataflowEndpoint = typeof DataflowEndpointSchema.infer

export const CapabilityHealthReasonSchema = type(
  "'NO_REGISTERED_AGENT' | 'INVALID_IP_OWNERSHIP' | 'NOT_AUTHORIZED_TO_CREATE_SLR' | 'UNVERIFIED_IP_OWNERSHIP' | 'INITIALIZING_DATAPLANE' | 'DATAPLANE_FAILURE' | 'HEALTHY'",
)

export type CapabilityHealthReason = typeof CapabilityHealthReasonSchema.infer

export const CapabilityHealthReasonListSchema = type(
  type(CapabilityHealthReasonSchema).array(),
).and(type('0 <= unknown[] <= 500'))

export type CapabilityHealthReasonList = typeof CapabilityHealthReasonListSchema.infer

export const CapabilityHealthSchema = type("'UNHEALTHY' | 'HEALTHY'")

export type CapabilityHealth = typeof CapabilityHealthSchema.infer

export const SecurityGroupIdListSchema = type(StringSchema).array()

export type SecurityGroupIdList = typeof SecurityGroupIdListSchema.infer

export const SubnetListSchema = type(StringSchema).array()

export type SubnetList = typeof SubnetListSchema.infer

export const SecurityDetailsSchema = type({
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe('ARN to a role needed for connecting streams to your instances. '),
  ),
  securityGroupIds: type(SecurityGroupIdListSchema).and(
    type('unknown').describe('The security groups to attach to the elastic network interfaces.'),
  ),
  subnetIds: type(SubnetListSchema).and(
    type('unknown').describe(
      'A list of subnets where AWS Ground Station places elastic network interfaces to send streams to your instances.',
    ),
  ),
}).describe('Information about endpoints.')

export type SecurityDetails = typeof SecurityDetailsSchema.infer

export const EndpointDetailsSchema = type({
  'awsGroundStationAgentEndpoint?': type(AwsGroundStationAgentEndpointSchema).and(
    type('unknown').describe('An agent endpoint.'),
  ),
  'endpoint?': type(DataflowEndpointSchema).and(type('unknown').describe('A dataflow endpoint.')),
  'healthReasons?': type(CapabilityHealthReasonListSchema).and(
    type('unknown').describe(
      'Health reasons for a dataflow endpoint. This field is ignored when calling <code>CreateDataflowEndpointGroup</code>.',
    ),
  ),
  'healthStatus?': type(CapabilityHealthSchema).and(
    type('unknown').describe(
      'A dataflow endpoint health status. This field is ignored when calling <code>CreateDataflowEndpointGroup</code>.',
    ),
  ),
  'securityDetails?': type(SecurityDetailsSchema).and(
    type('unknown').describe(
      'Endpoint security details including a list of subnets, a list of security groups and a role to connect streams to instances.',
    ),
  ),
}).describe('Information about the endpoint details.')

export type EndpointDetails = typeof EndpointDetailsSchema.infer

export const EphemerisIdResponseSchema = type({
  'ephemerisId?': type(UuidSchema).and(
    type('unknown').describe('The AWS Ground Station ephemeris ID.'),
  ),
})

export type EphemerisIdResponse = typeof EphemerisIdResponseSchema.infer

export const UnboundedStringSchema = type('string')
  .and(/^[\s\S]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type UnboundedString = typeof UnboundedStringSchema.infer

export const S3BucketNameSchema = type('string')
  .and(/^[a-z0-9.-]{3,63}$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3BucketName = typeof S3BucketNameSchema.infer

export const S3ObjectKeySchema = type('string')
  .and(/^[a-zA-Z0-9!*'\)\(.\/_-]{1,1024}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3ObjectKey = typeof S3ObjectKeySchema.infer

export const S3VersionIdSchema = type('string')
  .and(/^[\s\S]{1,1024}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3VersionId = typeof S3VersionIdSchema.infer

export const S3ObjectSchema = type({
  'bucket?': type(S3BucketNameSchema).and(type('unknown').describe('An Amazon S3 Bucket name.')),
  'key?': type(S3ObjectKeySchema).and(
    type('unknown').describe('An Amazon S3 key for the ephemeris.'),
  ),
  'version?': type(S3VersionIdSchema).and(
    type('unknown').describe('For versioned S3 objects, the version to use for the ephemeris.'),
  ),
}).describe('Object stored in S3 containing ephemeris data.')

export type S3Object = typeof S3ObjectSchema.infer

export const OEMEphemerisSchema = type({
  'oemData?': type(UnboundedStringSchema).and(
    type('unknown').describe(
      'The data for an OEM ephemeris, supplied directly in the request rather than through an S3 object.',
    ),
  ),
  's3Object?': type(S3ObjectSchema).and(
    type('unknown').describe('Identifies the S3 object to be used as the ephemeris.'),
  ),
}).describe('Ephemeris data in Orbit Ephemeris Message (OEM) format.')

export type OEMEphemeris = typeof OEMEphemerisSchema.infer

export const TleLineOneSchema = type('string')
  .and(
    /^1 [ 0-9]{5}[A-Z] [ 0-9]{5}[ A-Z]{3} [ 0-9]{5}[.][ 0-9]{8} (?:(?:[ 0+-][.][ 0-9]{8})|(?: [ +-][.][ 0-9]{7})) [ +-][ 0-9]{5}[+-][ 0-9] [ +-][ 0-9]{5}[+-][ 0-9] [ 0-9] [ 0-9]{4}[ 0-9]$/,
  )
  .narrow((data, ctx) => [...data].length === 69 || ctx.mustBe('exactly 69 characters'))

export type TleLineOne = typeof TleLineOneSchema.infer

export const TleLineTwoSchema = type('string')
  .and(
    /^2 [ 0-9]{5} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{7} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{2}[.][ 0-9]{13}[ 0-9]$/,
  )
  .narrow((data, ctx) => [...data].length === 69 || ctx.mustBe('exactly 69 characters'))

export type TleLineTwo = typeof TleLineTwoSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const TimeRangeSchema = type({
  endTime: type(TimestampSchema).and(
    type('unknown').describe('Time in UTC at which the time range ends.'),
  ),
  startTime: type(TimestampSchema).and(
    type('unknown').describe('Time in UTC at which the time range starts.'),
  ),
}).describe('A time range with a start and end time.')

export type TimeRange = typeof TimeRangeSchema.infer

export const TLEDataSchema = type({
  tleLine1: type(TleLineOneSchema).and(
    type('unknown').describe('First line of two-line element set (TLE) data.'),
  ),
  tleLine2: type(TleLineTwoSchema).and(
    type('unknown').describe('Second line of two-line element set (TLE) data.'),
  ),
  validTimeRange: type(TimeRangeSchema).and(
    type('unknown').describe(
      'The valid time range for the TLE. Gaps or overlap are not permitted.',
    ),
  ),
}).describe('Two-line element set (TLE) data.')

export type TLEData = typeof TLEDataSchema.infer

export const TLEDataListSchema = type(type(TLEDataSchema).array()).and(
  type('1 <= unknown[] <= 500'),
)

export type TLEDataList = typeof TLEDataListSchema.infer

export const TLEEphemerisSchema = type({
  's3Object?': type(S3ObjectSchema).and(
    type('unknown').describe('Identifies the S3 object to be used as the ephemeris.'),
  ),
  'tleData?': type(TLEDataListSchema).and(
    type('unknown').describe(
      'The data for a TLE ephemeris, supplied directly in the request rather than through an S3 object.',
    ),
  ),
}).describe('Two-line element set (TLE) ephemeris.')

export type TLEEphemeris = typeof TLEEphemerisSchema.infer

export const MissionProfileIdResponseSchema = type({
  'missionProfileId?': type(UuidSchema).and(type('unknown').describe('UUID of a mission profile.')),
}).describe('<p/>')

export type MissionProfileIdResponse = typeof MissionProfileIdResponseSchema.infer

export const DataflowEdgeSchema = type(type(ConfigArnSchema).array()).and(type('unknown[] == 2'))

export type DataflowEdge = typeof DataflowEdgeSchema.infer

export const KeyAliasArnSchema = type('string')
  .and(
    /^arn:aws[a-zA-Z-]{0,16}:kms:[a-z]{2}(-[a-z]{1,16}){1,3}-\d{1}:\d{12}:((alias\/[a-zA-Z0-9:\/_-]{1,256}))$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type KeyAliasArn = typeof KeyAliasArnSchema.infer

export const KeyArnSchema = type('string')

export type KeyArn = typeof KeyArnSchema.infer

export const ContactStatusSchema = type(
  "'AVAILABLE' | 'AWS_CANCELLED' | 'AWS_FAILED' | 'CANCELLED' | 'CANCELLING' | 'COMPLETED' | 'FAILED' | 'FAILED_TO_SCHEDULE' | 'PASS' | 'POSTPASS' | 'PREPASS' | 'SCHEDULED' | 'SCHEDULING'",
)

export type ContactStatus = typeof ContactStatusSchema.infer

export const AntennaDemodDecodeDetailsSchema = type({
  'outputNode?': type(StringSchema).and(
    type('unknown').describe('Name of an antenna demod decode output node used in a contact.'),
  ),
}).describe('Details about an antenna demod decode <code>Config</code> used in a contact.')

export type AntennaDemodDecodeDetails = typeof AntennaDemodDecodeDetailsSchema.infer

export const S3RecordingDetailsSchema = type({
  'bucketArn?': type(BucketArnSchema).and(type('unknown').describe('ARN of the bucket used.')),
  'keyTemplate?': type(StringSchema).and(
    type('unknown').describe('Key template used for the S3 Recording Configuration'),
  ),
}).describe('Details about an S3 recording <code>Config</code> used in a contact.')

export type S3RecordingDetails = typeof S3RecordingDetailsSchema.infer

export const ConfigDetailsSchema = type({
  'antennaDemodDecodeDetails?': type(AntennaDemodDecodeDetailsSchema).and(
    type('unknown').describe('Details for antenna demod decode <code>Config</code> in a contact.'),
  ),
  'endpointDetails?': EndpointDetailsSchema,
  's3RecordingDetails?': type(S3RecordingDetailsSchema).and(
    type('unknown').describe('Details for an S3 recording <code>Config</code> in a contact.'),
  ),
}).describe('Details for certain <code>Config</code> object types in a contact.')

export type ConfigDetails = typeof ConfigDetailsSchema.infer

export const DestinationSchema = type({
  'configDetails?': type(ConfigDetailsSchema).and(
    type('unknown').describe(
      'Additional details for a <code>Config</code>, if type is dataflow endpoint or antenna demod decode.',
    ),
  ),
  'configId?': type(UuidSchema).and(type('unknown').describe('UUID of a <code>Config</code>.')),
  'configType?': type(ConfigCapabilityTypeSchema).and(
    type('unknown').describe('Type of a <code>Config</code>.'),
  ),
  'dataflowDestinationRegion?': type(StringSchema).and(
    type('unknown').describe('Region of a dataflow destination.'),
  ),
}).describe('Dataflow details for the destination side.')

export type Destination = typeof DestinationSchema.infer

export const SourceSchema = type({
  'configDetails?': type(ConfigDetailsSchema).and(
    type('unknown').describe(
      'Additional details for a <code>Config</code>, if type is <code>dataflow-endpoint</code> or <code>antenna-downlink-demod-decode</code> ',
    ),
  ),
  'configId?': type(StringSchema).and(type('unknown').describe('UUID of a <code>Config</code>.')),
  'configType?': type(ConfigCapabilityTypeSchema).and(
    type('unknown').describe('Type of a <code>Config</code>.'),
  ),
  'dataflowSourceRegion?': type(StringSchema).and(
    type('unknown').describe('Region of a dataflow source.'),
  ),
}).describe('Dataflow details for the source side.')

export type Source = typeof SourceSchema.infer

export const DataflowDetailSchema = type({
  'destination?': DestinationSchema,
  'errorMessage?': type(StringSchema).and(
    type('unknown').describe('Error message for a dataflow.'),
  ),
  'source?': SourceSchema,
}).describe('Information about a dataflow edge used in a contact.')

export type DataflowDetail = typeof DataflowDetailSchema.infer

export const DataflowListSchema = type(DataflowDetailSchema).array()

export type DataflowList = typeof DataflowListSchema.infer

export const AngleUnitsSchema = type("'DEGREE_ANGLE' | 'RADIAN'")

export type AngleUnits = typeof AngleUnitsSchema.infer

export const ElevationSchema = type({
  unit: type(AngleUnitsSchema).and(type('unknown').describe('Elevation angle units.')),
  value: type(DoubleSchema).and(type('unknown').describe('Elevation angle value.')),
}).describe('Elevation angle of the satellite in the sky during a contact.')

export type Elevation = typeof ElevationSchema.infer

export const MissionProfileArnSchema = type('string')

export type MissionProfileArn = typeof MissionProfileArnSchema.infer

export const SatelliteArnSchema = type('string')

export type SatelliteArn = typeof SatelliteArnSchema.infer

export const TagsMapSchema = type({ '[string]': StringSchema })

export type TagsMap = typeof TagsMapSchema.infer

export const DescribeContactResponseSchema = type({
  'contactId?': type(UuidSchema).and(type('unknown').describe('UUID of a contact.')),
  'contactStatus?': type(ContactStatusSchema).and(type('unknown').describe('Status of a contact.')),
  'dataflowList?': type(DataflowListSchema).and(
    type('unknown').describe(
      'List describing source and destination details for each dataflow edge.',
    ),
  ),
  'endTime?': type(TimestampSchema).and(type('unknown').describe('End time of a contact in UTC.')),
  'errorMessage?': type(StringSchema).and(type('unknown').describe('Error message for a contact.')),
  'groundStation?': type(StringSchema).and(
    type('unknown').describe('Ground station for a contact.'),
  ),
  'maximumElevation?': type(ElevationSchema).and(
    type('unknown').describe('Maximum elevation angle of a contact.'),
  ),
  'missionProfileArn?': type(MissionProfileArnSchema).and(
    type('unknown').describe('ARN of a mission profile.'),
  ),
  'postPassEndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
    ),
  ),
  'prePassStartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
    ),
  ),
  'region?': type(StringSchema).and(type('unknown').describe('Region of a contact.')),
  'satelliteArn?': type(SatelliteArnSchema).and(type('unknown').describe('ARN of a satellite.')),
  'startTime?': type(TimestampSchema).and(
    type('unknown').describe('Start time of a contact in UTC.'),
  ),
  'tags?': type(TagsMapSchema).and(type('unknown').describe('Tags assigned to a contact.')),
}).describe('<p/>')

export type DescribeContactResponse = typeof DescribeContactResponseSchema.infer

export const EphemerisInvalidReasonSchema = type(
  "'METADATA_INVALID' | 'TIME_RANGE_INVALID' | 'TRAJECTORY_INVALID' | 'KMS_KEY_INVALID' | 'VALIDATION_ERROR'",
)

export type EphemerisInvalidReason = typeof EphemerisInvalidReasonSchema.infer

export const EphemerisPrioritySchema = type('number.integer >= 0 & number.integer <= 99999')

export type EphemerisPriority = typeof EphemerisPrioritySchema.infer

export const EphemerisStatusSchema = type(
  "'VALIDATING' | 'INVALID' | 'ERROR' | 'ENABLED' | 'DISABLED' | 'EXPIRED'",
)

export type EphemerisStatus = typeof EphemerisStatusSchema.infer

export const EphemerisDescriptionSchema = type({
  'ephemerisData?': type(UnboundedStringSchema).and(
    type('unknown').describe('Supplied ephemeris data.'),
  ),
  'sourceS3Object?': type(S3ObjectSchema).and(
    type('unknown').describe('Source S3 object used for the ephemeris.'),
  ),
}).describe('Description of ephemeris.')

export type EphemerisDescription = typeof EphemerisDescriptionSchema.infer

export const EphemerisTypeDescriptionSchema = type({
  'oem?': EphemerisDescriptionSchema,
  'tle?': EphemerisDescriptionSchema,
}).describe('<p/>')

export type EphemerisTypeDescription = typeof EphemerisTypeDescriptionSchema.infer

export const DescribeEphemerisResponseSchema = type({
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the ephemeris was uploaded in UTC.'),
  ),
  'enabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether or not the ephemeris is enabled.'),
  ),
  'ephemerisId?': type(UuidSchema).and(
    type('unknown').describe('The AWS Ground Station ephemeris ID.'),
  ),
  'invalidReason?': type(EphemerisInvalidReasonSchema).and(
    type('unknown').describe(
      'Reason that an ephemeris failed validation. Only provided for ephemerides with <code>INVALID</code> status.',
    ),
  ),
  'name?': type(SafeNameSchema).and(
    type('unknown').describe(
      'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
    ),
  ),
  'priority?': type(EphemerisPrioritySchema).and(
    type('unknown').describe(
      '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
    ),
  ),
  'satelliteId?': type(UuidSchema).and(
    type('unknown').describe('The AWS Ground Station satellite ID associated with ephemeris.'),
  ),
  'status?': type(EphemerisStatusSchema).and(
    type('unknown').describe('The status of the ephemeris.'),
  ),
  'suppliedData?': type(EphemerisTypeDescriptionSchema).and(
    type('unknown').describe('Supplied ephemeris data.'),
  ),
  'tags?': type(TagsMapSchema).and(type('unknown').describe('Tags assigned to an ephemeris.')),
})

export type DescribeEphemerisResponse = typeof DescribeEphemerisResponseSchema.infer

export const GetAgentConfigurationResponseSchema = type({
  'agentId?': type(UuidSchema).and(type('unknown').describe('UUID of agent.')),
  'taskingDocument?': type(StringSchema).and(
    type('unknown').describe('Tasking document for agent.'),
  ),
})

export type GetAgentConfigurationResponse = typeof GetAgentConfigurationResponseSchema.infer

export const ConfigTypeDataSchema = type({
  'antennaDownlinkConfig?': type(AntennaDownlinkConfigSchema).and(
    type('unknown').describe(
      'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
    ),
  ),
  'antennaDownlinkDemodDecodeConfig?': type(AntennaDownlinkDemodDecodeConfigSchema).and(
    type('unknown').describe(
      'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
    ),
  ),
  'antennaUplinkConfig?': type(AntennaUplinkConfigSchema).and(
    type('unknown').describe(
      'Information about how AWS Ground Station should conﬁgure an antenna for uplink during a contact.',
    ),
  ),
  'dataflowEndpointConfig?': type(DataflowEndpointConfigSchema).and(
    type('unknown').describe('Information about the dataflow endpoint <code>Config</code>.'),
  ),
  's3RecordingConfig?': type(S3RecordingConfigSchema).and(
    type('unknown').describe('Information about an S3 recording <code>Config</code>.'),
  ),
  'trackingConfig?': type(TrackingConfigSchema).and(
    type('unknown').describe(
      'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile. ',
    ),
  ),
  'uplinkEchoConfig?': type(UplinkEchoConfigSchema).and(
    type('unknown').describe(
      '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
    ),
  ),
}).describe(
  '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
)

export type ConfigTypeData = typeof ConfigTypeDataSchema.infer

export const GetConfigResponseSchema = type({
  configArn: type(ConfigArnSchema).and(type('unknown').describe('ARN of a <code>Config</code> ')),
  configData: type(ConfigTypeDataSchema).and(
    type('unknown').describe('Data elements in a <code>Config</code>.'),
  ),
  configId: type(StringSchema).and(type('unknown').describe('UUID of a <code>Config</code>.')),
  'configType?': type(ConfigCapabilityTypeSchema).and(
    type('unknown').describe('Type of a <code>Config</code>.'),
  ),
  name: type(StringSchema).and(type('unknown').describe('Name of a <code>Config</code>.')),
  'tags?': type(TagsMapSchema).and(
    type('unknown').describe('Tags assigned to a <code>Config</code>.'),
  ),
}).describe('<p/>')

export type GetConfigResponse = typeof GetConfigResponseSchema.infer

export const DataflowEndpointGroupDurationInSecondsSchema = type(
  'number.integer >= 120 & number.integer <= 480',
)

export type DataflowEndpointGroupDurationInSeconds =
  typeof DataflowEndpointGroupDurationInSecondsSchema.infer

export const DataflowEndpointGroupArnSchema = type('string')

export type DataflowEndpointGroupArn = typeof DataflowEndpointGroupArnSchema.infer

export const EndpointDetailsListSchema = type(type(EndpointDetailsSchema).array()).and(
  type('0 <= unknown[] <= 500'),
)

export type EndpointDetailsList = typeof EndpointDetailsListSchema.infer

export const GetDataflowEndpointGroupResponseSchema = type({
  'contactPostPassDurationSeconds?': type(DataflowEndpointGroupDurationInSecondsSchema).and(
    type('unknown').describe(
      'Amount of time, in seconds, after a contact ends that the Ground Station Dataflow Endpoint Group will be in a <code>POSTPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>POSTPASS</code> state.',
    ),
  ),
  'contactPrePassDurationSeconds?': type(DataflowEndpointGroupDurationInSecondsSchema).and(
    type('unknown').describe(
      'Amount of time, in seconds, before a contact starts that the Ground Station Dataflow Endpoint Group will be in a <code>PREPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>PREPASS</code> state.',
    ),
  ),
  'dataflowEndpointGroupArn?': type(DataflowEndpointGroupArnSchema).and(
    type('unknown').describe('ARN of a dataflow endpoint group.'),
  ),
  'dataflowEndpointGroupId?': type(UuidSchema).and(
    type('unknown').describe('UUID of a dataflow endpoint group.'),
  ),
  'endpointsDetails?': type(EndpointDetailsListSchema).and(
    type('unknown').describe('Details of a dataflow endpoint.'),
  ),
  'tags?': type(TagsMapSchema).and(
    type('unknown').describe('Tags assigned to a dataflow endpoint group.'),
  ),
}).describe('<p/>')

export type GetDataflowEndpointGroupResponse = typeof GetDataflowEndpointGroupResponseSchema.infer

export const GetMinuteUsageResponseSchema = type({
  'estimatedMinutesRemaining?': type(IntegerSchema).and(
    type('unknown').describe(
      'Estimated number of minutes remaining for an account, specific to the month being requested.',
    ),
  ),
  'isReservedMinutesCustomer?': type(BooleanSchema).and(
    type('unknown').describe(
      'Returns whether or not an account has signed up for the reserved minutes pricing plan, specific to the month being requested.',
    ),
  ),
  'totalReservedMinuteAllocation?': type(IntegerSchema).and(
    type('unknown').describe(
      'Total number of reserved minutes allocated, specific to the month being requested.',
    ),
  ),
  'totalScheduledMinutes?': type(IntegerSchema).and(
    type('unknown').describe(
      'Total scheduled minutes for an account, specific to the month being requested.',
    ),
  ),
  'upcomingMinutesScheduled?': type(IntegerSchema).and(
    type('unknown').describe(
      'Upcoming minutes scheduled for an account, specific to the month being requested.',
    ),
  ),
}).describe('<p/>')

export type GetMinuteUsageResponse = typeof GetMinuteUsageResponseSchema.infer

export const DurationInSecondsSchema = type('number.integer >= 0 & number.integer <= 21600')

export type DurationInSeconds = typeof DurationInSecondsSchema.infer

export const DataflowEdgeListSchema = type(type(DataflowEdgeSchema).array()).and(
  type('0 <= unknown[] <= 500'),
)

export type DataflowEdgeList = typeof DataflowEdgeListSchema.infer

export const PositiveDurationInSecondsSchema = type('number.integer >= 1 & number.integer <= 21600')

export type PositiveDurationInSeconds = typeof PositiveDurationInSecondsSchema.infer

export const AWSRegionSchema = type('string')
  .and(/^[\w-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type AWSRegion = typeof AWSRegionSchema.infer

export const KmsKeySchema = type({
  'kmsAliasArn?': type(KeyAliasArnSchema).and(type('unknown').describe('KMS Alias Arn.')),
  'kmsKeyArn?': type(KeyArnSchema).and(type('unknown').describe('KMS Key Arn.')),
}).describe('AWS Key Management Service (KMS) Key.')

export type KmsKey = typeof KmsKeySchema.infer

export const GetMissionProfileResponseSchema = type({
  'contactPostPassDurationSeconds?': type(DurationInSecondsSchema).and(
    type('unknown').describe(
      'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
    ),
  ),
  'contactPrePassDurationSeconds?': type(DurationInSecondsSchema).and(
    type('unknown').describe(
      'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
    ),
  ),
  'dataflowEdges?': type(DataflowEdgeListSchema).and(
    type('unknown').describe(
      'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
    ),
  ),
  'minimumViableContactDurationSeconds?': type(PositiveDurationInSecondsSchema).and(
    type('unknown').describe(
      'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
    ),
  ),
  'missionProfileArn?': type(MissionProfileArnSchema).and(
    type('unknown').describe('ARN of a mission profile.'),
  ),
  'missionProfileId?': type(UuidSchema).and(type('unknown').describe('UUID of a mission profile.')),
  'name?': type(SafeNameSchema).and(type('unknown').describe('Name of a mission profile.')),
  'region?': type(AWSRegionSchema).and(type('unknown').describe('Region of a mission profile.')),
  'streamsKmsKey?': type(KmsKeySchema).and(
    type('unknown').describe('KMS key to use for encrypting streams.'),
  ),
  'streamsKmsRole?': type(RoleArnSchema).and(
    type('unknown').describe('Role to use for encrypting streams with KMS key.'),
  ),
  'tags?': type(TagsMapSchema).and(type('unknown').describe('Tags assigned to a mission profile.')),
  'trackingConfigArn?': type(ConfigArnSchema).and(
    type('unknown').describe('ARN of a tracking <code>Config</code>.'),
  ),
}).describe('<p/>')

export type GetMissionProfileResponse = typeof GetMissionProfileResponseSchema.infer

export const EphemerisSourceSchema = type("'CUSTOMER_PROVIDED' | 'SPACE_TRACK'")

export type EphemerisSource = typeof EphemerisSourceSchema.infer

export const EphemerisMetaDataSchema = type({
  'ephemerisId?': type(UuidSchema).and(
    type('unknown').describe(
      '<p>UUID of a customer-provided ephemeris.</p> <p>This field is not populated for default ephemerides from Space Track.</p>',
    ),
  ),
  'epoch?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The epoch of a default, ephemeris from Space Track in UTC.</p> <p>This field is not populated for customer-provided ephemerides.</p>',
    ),
  ),
  'name?': type(SafeNameSchema).and(
    type('unknown').describe(
      '<p>A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.</p> <p>A name is only returned for customer-provider ephemerides that have a name associated.</p>',
    ),
  ),
  source: type(EphemerisSourceSchema).and(
    type('unknown').describe('The <code>EphemerisSource</code> that generated a given ephemeris.'),
  ),
}).describe('Metadata describing a particular ephemeris.')

export type EphemerisMetaData = typeof EphemerisMetaDataSchema.infer

export const GroundStationNameSchema = type('string')
  .and(/^[ a-zA-Z0-9-._:=]{4,256}$/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type GroundStationName = typeof GroundStationNameSchema.infer

export const GroundStationIdListSchema = type(type(GroundStationNameSchema).array()).and(
  type('0 <= unknown[] <= 500'),
)

export type GroundStationIdList = typeof GroundStationIdListSchema.infer

export const NoradSatelliteIDSchema = type('number.integer >= 0 & number.integer <= 99999')

export type NoradSatelliteID = typeof NoradSatelliteIDSchema.infer

export const GetSatelliteResponseSchema = type({
  'currentEphemeris?': type(EphemerisMetaDataSchema).and(
    type('unknown').describe(
      'The current ephemeris being used to compute the trajectory of the satellite.',
    ),
  ),
  'groundStations?': type(GroundStationIdListSchema).and(
    type('unknown').describe('A list of ground stations to which the satellite is on-boarded.'),
  ),
  'noradSatelliteID?': type(NoradSatelliteIDSchema).and(
    type('unknown').describe('NORAD satellite ID number.'),
  ),
  'satelliteArn?': type(SatelliteArnSchema).and(type('unknown').describe('ARN of a satellite.')),
  'satelliteId?': type(UuidSchema).and(type('unknown').describe('UUID of a satellite.')),
}).describe('<p/>')

export type GetSatelliteResponse = typeof GetSatelliteResponseSchema.infer

export const ConfigListItemSchema = type({
  'configArn?': type(ConfigArnSchema).and(
    type('unknown').describe('ARN of a <code>Config</code>.'),
  ),
  'configId?': type(StringSchema).and(type('unknown').describe('UUID of a <code>Config</code>.')),
  'configType?': type(ConfigCapabilityTypeSchema).and(
    type('unknown').describe('Type of a <code>Config</code>.'),
  ),
  'name?': type(StringSchema).and(type('unknown').describe('Name of a <code>Config</code>.')),
}).describe('An item in a list of <code>Config</code> objects.')

export type ConfigListItem = typeof ConfigListItemSchema.infer

export const ConfigListSchema = type(ConfigListItemSchema).array()

export type ConfigList = typeof ConfigListSchema.infer

export const PaginationTokenSchema = type('string')
  .and(/^[A-Za-z0-9-\/+_.=]+$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type PaginationToken = typeof PaginationTokenSchema.infer

export const ListConfigsResponseSchema = type({
  'configList?': type(ConfigListSchema).and(
    type('unknown').describe('List of <code>Config</code> items.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'Next token returned in the response of a previous <code>ListConfigs</code> call. Used to get the next page of results.',
    ),
  ),
}).describe('<p/>')

export type ListConfigsResponse = typeof ListConfigsResponseSchema.infer

export const ContactDataSchema = type({
  'contactId?': type(UuidSchema).and(type('unknown').describe('UUID of a contact.')),
  'contactStatus?': type(ContactStatusSchema).and(type('unknown').describe('Status of a contact.')),
  'endTime?': type(TimestampSchema).and(type('unknown').describe('End time of a contact in UTC.')),
  'errorMessage?': type(StringSchema).and(type('unknown').describe('Error message of a contact.')),
  'groundStation?': type(StringSchema).and(type('unknown').describe('Name of a ground station.')),
  'maximumElevation?': type(ElevationSchema).and(
    type('unknown').describe('Maximum elevation angle of a contact.'),
  ),
  'missionProfileArn?': type(MissionProfileArnSchema).and(
    type('unknown').describe('ARN of a mission profile.'),
  ),
  'postPassEndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
    ),
  ),
  'prePassStartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
    ),
  ),
  'region?': type(StringSchema).and(type('unknown').describe('Region of a contact.')),
  'satelliteArn?': type(SatelliteArnSchema).and(type('unknown').describe('ARN of a satellite.')),
  'startTime?': type(TimestampSchema).and(
    type('unknown').describe('Start time of a contact in UTC.'),
  ),
  'tags?': type(TagsMapSchema).and(type('unknown').describe('Tags assigned to a contact.')),
}).describe('Data describing a contact.')

export type ContactData = typeof ContactDataSchema.infer

export const ContactListSchema = type(ContactDataSchema).array()

export type ContactList = typeof ContactListSchema.infer

export const ListContactsResponseSchema = type({
  'contactList?': type(ContactListSchema).and(type('unknown').describe('List of contacts.')),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'Next token returned in the response of a previous <code>ListContacts</code> call. Used to get the next page of results.',
    ),
  ),
}).describe('<p/>')

export type ListContactsResponse = typeof ListContactsResponseSchema.infer

export const DataflowEndpointListItemSchema = type({
  'dataflowEndpointGroupArn?': type(DataflowEndpointGroupArnSchema).and(
    type('unknown').describe('ARN of a dataflow endpoint group.'),
  ),
  'dataflowEndpointGroupId?': type(UuidSchema).and(
    type('unknown').describe('UUID of a dataflow endpoint group.'),
  ),
}).describe('Item in a list of <code>DataflowEndpoint</code> groups.')

export type DataflowEndpointListItem = typeof DataflowEndpointListItemSchema.infer

export const DataflowEndpointGroupListSchema = type(DataflowEndpointListItemSchema).array()

export type DataflowEndpointGroupList = typeof DataflowEndpointGroupListSchema.infer

export const ListDataflowEndpointGroupsResponseSchema = type({
  'dataflowEndpointGroupList?': type(DataflowEndpointGroupListSchema).and(
    type('unknown').describe('A list of dataflow endpoint groups.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'Next token returned in the response of a previous <code>ListDataflowEndpointGroups</code> call. Used to get the next page of results.',
    ),
  ),
}).describe('<p/>')

export type ListDataflowEndpointGroupsResponse =
  typeof ListDataflowEndpointGroupsResponseSchema.infer

export const EphemerisItemSchema = type({
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the ephemeris was uploaded in UTC.'),
  ),
  'enabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether or not the ephemeris is enabled.'),
  ),
  'ephemerisId?': type(UuidSchema).and(
    type('unknown').describe('The AWS Ground Station ephemeris ID.'),
  ),
  'name?': type(SafeNameSchema).and(
    type('unknown').describe(
      'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
    ),
  ),
  'priority?': type(EphemerisPrioritySchema).and(
    type('unknown').describe(
      '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
    ),
  ),
  'sourceS3Object?': type(S3ObjectSchema).and(
    type('unknown').describe('Source S3 object used for the ephemeris.'),
  ),
  'status?': type(EphemerisStatusSchema).and(
    type('unknown').describe('The status of the ephemeris.'),
  ),
}).describe('Ephemeris item.')

export type EphemerisItem = typeof EphemerisItemSchema.infer

export const EphemeridesListSchema = type(type(EphemerisItemSchema).array()).and(
  type('1 <= unknown[] <= 500'),
)

export type EphemeridesList = typeof EphemeridesListSchema.infer

export const ListEphemeridesResponseSchema = type({
  'ephemerides?': type(EphemeridesListSchema).and(type('unknown').describe('List of ephemerides.')),
  'nextToken?': type(PaginationTokenSchema).and(type('unknown').describe('Pagination token.')),
})

export type ListEphemeridesResponse = typeof ListEphemeridesResponseSchema.infer

export const GroundStationDataSchema = type({
  'groundStationId?': type(GroundStationNameSchema).and(
    type('unknown').describe('UUID of a ground station.'),
  ),
  'groundStationName?': type(GroundStationNameSchema).and(
    type('unknown').describe('Name of a ground station.'),
  ),
  'region?': type(AWSRegionSchema).and(type('unknown').describe('Ground station Region.')),
}).describe('Information about the ground station data.')

export type GroundStationData = typeof GroundStationDataSchema.infer

export const GroundStationListSchema = type(GroundStationDataSchema).array()

export type GroundStationList = typeof GroundStationListSchema.infer

export const ListGroundStationsResponseSchema = type({
  'groundStationList?': type(GroundStationListSchema).and(
    type('unknown').describe('List of ground stations.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'Next token that can be supplied in the next call to get the next page of ground stations.',
    ),
  ),
}).describe('<p/>')

export type ListGroundStationsResponse = typeof ListGroundStationsResponseSchema.infer

export const MissionProfileListItemSchema = type({
  'missionProfileArn?': type(MissionProfileArnSchema).and(
    type('unknown').describe('ARN of a mission profile.'),
  ),
  'missionProfileId?': type(UuidSchema).and(type('unknown').describe('UUID of a mission profile.')),
  'name?': type(SafeNameSchema).and(type('unknown').describe('Name of a mission profile.')),
  'region?': type(AWSRegionSchema).and(type('unknown').describe('Region of a mission profile.')),
}).describe('Item in a list of mission profiles.')

export type MissionProfileListItem = typeof MissionProfileListItemSchema.infer

export const MissionProfileListSchema = type(MissionProfileListItemSchema).array()

export type MissionProfileList = typeof MissionProfileListSchema.infer

export const ListMissionProfilesResponseSchema = type({
  'missionProfileList?': type(MissionProfileListSchema).and(
    type('unknown').describe('List of mission profiles.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'Next token returned in the response of a previous <code>ListMissionProfiles</code> call. Used to get the next page of results.',
    ),
  ),
}).describe('<p/>')

export type ListMissionProfilesResponse = typeof ListMissionProfilesResponseSchema.infer

export const SatelliteListItemSchema = type({
  'currentEphemeris?': type(EphemerisMetaDataSchema).and(
    type('unknown').describe(
      'The current ephemeris being used to compute the trajectory of the satellite.',
    ),
  ),
  'groundStations?': type(GroundStationIdListSchema).and(
    type('unknown').describe('A list of ground stations to which the satellite is on-boarded.'),
  ),
  'noradSatelliteID?': type(NoradSatelliteIDSchema).and(
    type('unknown').describe('NORAD satellite ID number.'),
  ),
  'satelliteArn?': type(SatelliteArnSchema).and(type('unknown').describe('ARN of a satellite.')),
  'satelliteId?': type(UuidSchema).and(type('unknown').describe('UUID of a satellite.')),
}).describe('Item in a list of satellites.')

export type SatelliteListItem = typeof SatelliteListItemSchema.infer

export const SatelliteListSchema = type(SatelliteListItemSchema).array()

export type SatelliteList = typeof SatelliteListSchema.infer

export const ListSatellitesResponseSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'Next token that can be supplied in the next call to get the next page of satellites.',
    ),
  ),
  'satellites?': type(SatelliteListSchema).and(type('unknown').describe('List of satellites.')),
}).describe('<p/>')

export type ListSatellitesResponse = typeof ListSatellitesResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagsMapSchema).and(type('unknown').describe('Tags assigned to a resource.')),
}).describe('<p/>')

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const RegisterAgentResponseSchema = type({
  'agentId?': type(UuidSchema).and(type('unknown').describe('UUID of registered agent.')),
})

export type RegisterAgentResponse = typeof RegisterAgentResponseSchema.infer

export const AgentCpuCoresListSchema = type(type(IntegerSchema).array()).and(
  type('0 <= unknown[] <= 256'),
)

export type AgentCpuCoresList = typeof AgentCpuCoresListSchema.infer

export const VersionStringSchema = type('string')
  .and(/^(0|[1-9]\d*)(\.(0|[1-9]\d*))*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type VersionString = typeof VersionStringSchema.infer

export const ComponentTypeStringSchema = type('string').and(/^[a-zA-Z0-9_]{1,64}$/)

export type ComponentTypeString = typeof ComponentTypeStringSchema.infer

export const VersionStringListSchema = type(type(VersionStringSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type VersionStringList = typeof VersionStringListSchema.infer

export const ComponentVersionSchema = type({
  componentType: type(ComponentTypeStringSchema).and(type('unknown').describe('Component type.')),
  versions: type(VersionStringListSchema).and(type('unknown').describe('List of versions.')),
}).describe('Version information for agent components.')

export type ComponentVersion = typeof ComponentVersionSchema.infer

export const ComponentVersionListSchema = type(type(ComponentVersionSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type ComponentVersionList = typeof ComponentVersionListSchema.infer

export const InstanceIdSchema = type('string')
  .and(/^[a-z0-9-]{10,64}$/)
  .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type InstanceId = typeof InstanceIdSchema.infer

export const InstanceTypeSchema = type('string')
  .and(/^[a-z0-9.-]{1,64}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type InstanceType = typeof InstanceTypeSchema.infer

export const CapabilityArnSchema = type('string')

export type CapabilityArn = typeof CapabilityArnSchema.infer

export const CapabilityArnListSchema = type(type(CapabilityArnSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type CapabilityArnList = typeof CapabilityArnListSchema.infer

export const IpAddressListSchema = type(type(IpV4AddressSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type IpAddressList = typeof IpAddressListSchema.infer

export const TagResourceResponseSchema = type({}).describe('<p/>')

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({}).describe('<p/>')

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const UpdateAgentStatusResponseSchema = type({
  agentId: type(UuidSchema).and(type('unknown').describe('UUID of updated agent.')),
})

export type UpdateAgentStatusResponse = typeof UpdateAgentStatusResponseSchema.infer

export const SignatureMapSchema = type({ '[string]': BooleanSchema })

export type SignatureMap = typeof SignatureMapSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const ComponentStatusDataSchema = type({
  'bytesReceived?': type(LongSchema).and(
    type('unknown').describe('Bytes received by the component.'),
  ),
  'bytesSent?': type(LongSchema).and(type('unknown').describe('Bytes sent by the component.')),
  capabilityArn: type(CapabilityArnSchema).and(
    type('unknown').describe('Capability ARN of the component.'),
  ),
  componentType: type(ComponentTypeStringSchema).and(
    type('unknown').describe('The Component type.'),
  ),
  dataflowId: type(UuidSchema).and(
    type('unknown').describe('Dataflow UUID associated with the component.'),
  ),
  'packetsDropped?': type(LongSchema).and(
    type('unknown').describe('Packets dropped by component.'),
  ),
  status: type(AgentStatusSchema).and(type('unknown').describe('Component status.')),
}).describe('Data on the status of agent components.')

export type ComponentStatusData = typeof ComponentStatusDataSchema.infer

export const AgentDetailsSchema = type({
  'agentCpuCores?': type(AgentCpuCoresListSchema).and(
    type('unknown').describe('List of CPU cores reserved for the agent.'),
  ),
  agentVersion: type(VersionStringSchema).and(type('unknown').describe('Current agent version.')),
  componentVersions: type(ComponentVersionListSchema).and(
    type('unknown').describe('List of versions being used by agent components.'),
  ),
  instanceId: type(InstanceIdSchema).and(
    type('unknown').describe('ID of EC2 instance agent is running on.'),
  ),
  instanceType: type(InstanceTypeSchema).and(
    type('unknown').describe('Type of EC2 instance agent is running on.'),
  ),
  'reservedCpuCores?': type(AgentCpuCoresListSchema).and(
    type('unknown').describe(
      '<note> <p>This field should not be used. Use agentCpuCores instead.</p> </note> <p>List of CPU cores reserved for processes other than the agent running on the EC2 instance.</p>',
    ),
  ),
}).describe('Detailed information about the agent.')

export type AgentDetails = typeof AgentDetailsSchema.infer

export const AggregateStatusSchema = type({
  'signatureMap?': type(SignatureMapSchema).and(
    type('unknown').describe('Sparse map of failure signatures.'),
  ),
  status: type(AgentStatusSchema).and(type('unknown').describe('Aggregate status.')),
}).describe('Aggregate status of Agent components.')

export type AggregateStatus = typeof AggregateStatusSchema.infer

export const AnyArnSchema = type('string')
  .and(/^(arn:aws:)[\s\S]{0,1024}$/)
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type AnyArn = typeof AnyArnSchema.infer

export const CancelContactRequestSchema = type({}).describe('<p/>')

export type CancelContactRequest = typeof CancelContactRequestSchema.infer

export const ComponentStatusListSchema = type(type(ComponentStatusDataSchema).array()).and(
  type('0 <= unknown[] <= 20'),
)

export type ComponentStatusList = typeof ComponentStatusListSchema.infer

export const CreateConfigRequestSchema = type({
  configData: type(ConfigTypeDataSchema).and(
    type('unknown').describe('Parameters of a <code>Config</code>.'),
  ),
  name: type(SafeNameSchema).and(type('unknown').describe('Name of a <code>Config</code>.')),
  'tags?': type(TagsMapSchema).and(
    type('unknown').describe('Tags assigned to a <code>Config</code>.'),
  ),
}).describe('<p/>')

export type CreateConfigRequest = typeof CreateConfigRequestSchema.infer

export const CreateDataflowEndpointGroupRequestSchema = type({
  'contactPostPassDurationSeconds?': type(DataflowEndpointGroupDurationInSecondsSchema).and(
    type('unknown').describe(
      'Amount of time, in seconds, after a contact ends that the Ground Station Dataflow Endpoint Group will be in a <code>POSTPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>POSTPASS</code> state.',
    ),
  ),
  'contactPrePassDurationSeconds?': type(DataflowEndpointGroupDurationInSecondsSchema).and(
    type('unknown').describe(
      'Amount of time, in seconds, before a contact starts that the Ground Station Dataflow Endpoint Group will be in a <code>PREPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>PREPASS</code> state.',
    ),
  ),
  endpointDetails: type(EndpointDetailsListSchema).and(
    type('unknown').describe('Endpoint details of each endpoint in the dataflow endpoint group.'),
  ),
  'tags?': type(TagsMapSchema).and(type('unknown').describe('Tags of a dataflow endpoint group.')),
}).describe('<p/>')

export type CreateDataflowEndpointGroupRequest =
  typeof CreateDataflowEndpointGroupRequestSchema.infer

export const EphemerisDataSchema = type({
  'oem?': OEMEphemerisSchema,
  'tle?': TLEEphemerisSchema,
}).describe('Ephemeris data.')

export type EphemerisData = typeof EphemerisDataSchema.infer

export const CustomerEphemerisPrioritySchema = type('number.integer >= 1 & number.integer <= 99999')

export type CustomerEphemerisPriority = typeof CustomerEphemerisPrioritySchema.infer

export const CreateEphemerisRequestSchema = type({
  'enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether to set the ephemeris status to <code>ENABLED</code> after validation.</p> <p>Setting this to false will set the ephemeris status to <code>DISABLED</code> after validation.</p>',
    ),
  ),
  'ephemeris?': type(EphemerisDataSchema).and(type('unknown').describe('Ephemeris data.')),
  'expirationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'An overall expiration time for the ephemeris in UTC, after which it will become <code>EXPIRED</code>.',
    ),
  ),
  'kmsKeyArn?': type(KeyArnSchema).and(
    type('unknown').describe(
      'The ARN of a KMS key used to encrypt the ephemeris in Ground Station.',
    ),
  ),
  name: type(SafeNameSchema).and(
    type('unknown').describe(
      'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
    ),
  ),
  'priority?': type(CustomerEphemerisPrioritySchema).and(
    type('unknown').describe(
      '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
    ),
  ),
  satelliteId: type(UuidSchema).and(
    type('unknown').describe('AWS Ground Station satellite ID for this ephemeris.'),
  ),
  'tags?': type(TagsMapSchema).and(type('unknown').describe('Tags assigned to an ephemeris.')),
})

export type CreateEphemerisRequest = typeof CreateEphemerisRequestSchema.infer

export const CreateMissionProfileRequestSchema = type({
  'contactPostPassDurationSeconds?': type(DurationInSecondsSchema).and(
    type('unknown').describe(
      'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
    ),
  ),
  'contactPrePassDurationSeconds?': type(DurationInSecondsSchema).and(
    type('unknown').describe(
      'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
    ),
  ),
  dataflowEdges: type(DataflowEdgeListSchema).and(
    type('unknown').describe(
      'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
    ),
  ),
  minimumViableContactDurationSeconds: type(PositiveDurationInSecondsSchema).and(
    type('unknown').describe(
      'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
    ),
  ),
  name: type(SafeNameSchema).and(type('unknown').describe('Name of a mission profile.')),
  'streamsKmsKey?': type(KmsKeySchema).and(
    type('unknown').describe('KMS key to use for encrypting streams.'),
  ),
  'streamsKmsRole?': type(RoleArnSchema).and(
    type('unknown').describe('Role to use for encrypting streams with KMS key.'),
  ),
  'tags?': type(TagsMapSchema).and(type('unknown').describe('Tags assigned to a mission profile.')),
  trackingConfigArn: type(ConfigArnSchema).and(
    type('unknown').describe('ARN of a tracking <code>Config</code>.'),
  ),
}).describe('<p/>')

export type CreateMissionProfileRequest = typeof CreateMissionProfileRequestSchema.infer

export const DeleteConfigRequestSchema = type({}).describe('<p/>')

export type DeleteConfigRequest = typeof DeleteConfigRequestSchema.infer

export const DeleteDataflowEndpointGroupRequestSchema = type({}).describe('<p/>')

export type DeleteDataflowEndpointGroupRequest =
  typeof DeleteDataflowEndpointGroupRequestSchema.infer

export const DeleteEphemerisRequestSchema = type({})

export type DeleteEphemerisRequest = typeof DeleteEphemerisRequestSchema.infer

export const DeleteMissionProfileRequestSchema = type({}).describe('<p/>')

export type DeleteMissionProfileRequest = typeof DeleteMissionProfileRequestSchema.infer

export const DescribeContactRequestSchema = type({}).describe('<p/>')

export type DescribeContactRequest = typeof DescribeContactRequestSchema.infer

export const DescribeEphemerisRequestSchema = type({})

export type DescribeEphemerisRequest = typeof DescribeEphemerisRequestSchema.infer

export const DiscoveryDataSchema = type({
  capabilityArns: type(CapabilityArnListSchema).and(
    type('unknown').describe('List of capabilities to associate with agent.'),
  ),
  privateIpAddresses: type(IpAddressListSchema).and(
    type('unknown').describe('List of private IP addresses to associate with agent.'),
  ),
  publicIpAddresses: type(IpAddressListSchema).and(
    type('unknown').describe('List of public IP addresses to associate with agent.'),
  ),
}).describe('Data for agent discovery.')

export type DiscoveryData = typeof DiscoveryDataSchema.infer

export const EphemerisStatusListSchema = type(type(EphemerisStatusSchema).array()).and(
  type('0 <= unknown[] <= 500'),
)

export type EphemerisStatusList = typeof EphemerisStatusListSchema.infer

export const GetAgentConfigurationRequestSchema = type({})

export type GetAgentConfigurationRequest = typeof GetAgentConfigurationRequestSchema.infer

export const GetConfigRequestSchema = type({}).describe('<p/>')

export type GetConfigRequest = typeof GetConfigRequestSchema.infer

export const GetDataflowEndpointGroupRequestSchema = type({}).describe('<p/>')

export type GetDataflowEndpointGroupRequest = typeof GetDataflowEndpointGroupRequestSchema.infer

export const MonthSchema = type('number.integer >= 1 & number.integer <= 12')

export type Month = typeof MonthSchema.infer

export const YearSchema = type('number.integer >= 2018 & number.integer <= 3000')

export type Year = typeof YearSchema.infer

export const GetMinuteUsageRequestSchema = type({
  month: type(MonthSchema).and(
    type('unknown').describe('The month being requested, with a value of 1-12.'),
  ),
  year: type(YearSchema).and(
    type('unknown').describe('The year being requested, in the format of YYYY.'),
  ),
}).describe('<p/>')

export type GetMinuteUsageRequest = typeof GetMinuteUsageRequestSchema.infer

export const GetMissionProfileRequestSchema = type({}).describe('<p/>')

export type GetMissionProfileRequest = typeof GetMissionProfileRequestSchema.infer

export const GetSatelliteRequestSchema = type({}).describe('<p/>')

export type GetSatelliteRequest = typeof GetSatelliteRequestSchema.infer

export const PaginationMaxResultsSchema = type('number.integer >= 0 & number.integer <= 100')

export type PaginationMaxResults = typeof PaginationMaxResultsSchema.infer

export const ListConfigsRequestSchema = type({}).describe('<p/>')

export type ListConfigsRequest = typeof ListConfigsRequestSchema.infer

export const StatusListSchema = type(type(ContactStatusSchema).array()).and(
  type('0 <= unknown[] <= 500'),
)

export type StatusList = typeof StatusListSchema.infer

export const ListContactsRequestSchema = type({
  endTime: type(TimestampSchema).and(type('unknown').describe('End time of a contact in UTC.')),
  'groundStation?': type(GroundStationNameSchema).and(
    type('unknown').describe('Name of a ground station.'),
  ),
  'maxResults?': type(PaginationMaxResultsSchema).and(
    type('unknown').describe('Maximum number of contacts returned.'),
  ),
  'missionProfileArn?': type(MissionProfileArnSchema).and(
    type('unknown').describe('ARN of a mission profile.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'Next token returned in the request of a previous <code>ListContacts</code> call. Used to get the next page of results.',
    ),
  ),
  'satelliteArn?': type(SatelliteArnSchema).and(type('unknown').describe('ARN of a satellite.')),
  startTime: type(TimestampSchema).and(type('unknown').describe('Start time of a contact in UTC.')),
  statusList: type(StatusListSchema).and(
    type('unknown').describe('Status of a contact reservation.'),
  ),
}).describe('<p/>')

export type ListContactsRequest = typeof ListContactsRequestSchema.infer

export const ListDataflowEndpointGroupsRequestSchema = type({}).describe('<p/>')

export type ListDataflowEndpointGroupsRequest = typeof ListDataflowEndpointGroupsRequestSchema.infer

export const ListEphemeridesRequestSchema = type({
  endTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The end time to list in UTC. The operation will return an ephemeris if its expiration time is within the time range defined by the <code>startTime</code> and <code>endTime</code>.',
    ),
  ),
  satelliteId: type(UuidSchema).and(
    type('unknown').describe('The AWS Ground Station satellite ID to list ephemeris for.'),
  ),
  startTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The start time to list in UTC. The operation will return an ephemeris if its expiration time is within the time range defined by the <code>startTime</code> and <code>endTime</code>.',
    ),
  ),
  'statusList?': type(EphemerisStatusListSchema).and(
    type('unknown').describe('The list of ephemeris status to return.'),
  ),
})

export type ListEphemeridesRequest = typeof ListEphemeridesRequestSchema.infer

export const ListGroundStationsRequestSchema = type({}).describe('<p/>')

export type ListGroundStationsRequest = typeof ListGroundStationsRequestSchema.infer

export const ListMissionProfilesRequestSchema = type({}).describe('<p/>')

export type ListMissionProfilesRequest = typeof ListMissionProfilesRequestSchema.infer

export const ListSatellitesRequestSchema = type({}).describe('<p/>')

export type ListSatellitesRequest = typeof ListSatellitesRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).describe('<p/>')

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const RegisterAgentRequestSchema = type({
  agentDetails: type(AgentDetailsSchema).and(
    type('unknown').describe('Detailed information about the agent being registered.'),
  ),
  discoveryData: type(DiscoveryDataSchema).and(
    type('unknown').describe('Data for associating an agent with the capabilities it is managing.'),
  ),
})

export type RegisterAgentRequest = typeof RegisterAgentRequestSchema.infer

export const ReserveContactRequestSchema = type({
  endTime: type(TimestampSchema).and(type('unknown').describe('End time of a contact in UTC.')),
  groundStation: type(GroundStationNameSchema).and(
    type('unknown').describe('Name of a ground station.'),
  ),
  missionProfileArn: type(MissionProfileArnSchema).and(
    type('unknown').describe('ARN of a mission profile.'),
  ),
  satelliteArn: type(SatelliteArnSchema).and(type('unknown').describe('ARN of a satellite')),
  startTime: type(TimestampSchema).and(type('unknown').describe('Start time of a contact in UTC.')),
  'tags?': type(TagsMapSchema).and(type('unknown').describe('Tags assigned to a contact.')),
}).describe('<p/>')

export type ReserveContactRequest = typeof ReserveContactRequestSchema.infer

export const TagKeysSchema = type(type(UnboundedStringSchema).array()).and(
  type('0 <= unknown[] <= 500'),
)

export type TagKeys = typeof TagKeysSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagsMapSchema).and(type('unknown').describe('Tags assigned to a resource.')),
}).describe('<p/>')

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({}).describe('<p/>')

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAgentStatusRequestSchema = type({
  aggregateStatus: type(AggregateStatusSchema).and(
    type('unknown').describe('Aggregate status for agent.'),
  ),
  componentStatuses: type(ComponentStatusListSchema).and(
    type('unknown').describe('List of component statuses for agent.'),
  ),
  taskId: type(UuidSchema).and(type('unknown').describe('GUID of agent task.')),
})

export type UpdateAgentStatusRequest = typeof UpdateAgentStatusRequestSchema.infer

export const UpdateConfigRequestSchema = type({
  configData: type(ConfigTypeDataSchema).and(
    type('unknown').describe('Parameters of a <code>Config</code>.'),
  ),
  name: type(SafeNameSchema).and(type('unknown').describe('Name of a <code>Config</code>.')),
}).describe('<p/>')

export type UpdateConfigRequest = typeof UpdateConfigRequestSchema.infer

export const UpdateEphemerisRequestSchema = type({
  enabled: type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the ephemeris is enabled or not. Changing this value will not require the ephemeris to be re-validated.',
    ),
  ),
  'name?': type(SafeNameSchema).and(
    type('unknown').describe(
      'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
    ),
  ),
  'priority?': type(EphemerisPrioritySchema).and(
    type('unknown').describe(
      '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
    ),
  ),
})

export type UpdateEphemerisRequest = typeof UpdateEphemerisRequestSchema.infer

export const UpdateMissionProfileRequestSchema = type({
  'contactPostPassDurationSeconds?': type(DurationInSecondsSchema).and(
    type('unknown').describe(
      'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
    ),
  ),
  'contactPrePassDurationSeconds?': type(DurationInSecondsSchema).and(
    type('unknown').describe(
      'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
    ),
  ),
  'dataflowEdges?': type(DataflowEdgeListSchema).and(
    type('unknown').describe(
      'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
    ),
  ),
  'minimumViableContactDurationSeconds?': type(PositiveDurationInSecondsSchema).and(
    type('unknown').describe(
      'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
    ),
  ),
  'name?': type(SafeNameSchema).and(type('unknown').describe('Name of a mission profile.')),
  'streamsKmsKey?': type(KmsKeySchema).and(
    type('unknown').describe('KMS key to use for encrypting streams.'),
  ),
  'streamsKmsRole?': type(RoleArnSchema).and(
    type('unknown').describe('Role to use for encrypting streams with KMS key.'),
  ),
  'trackingConfigArn?': type(ConfigArnSchema).and(
    type('unknown').describe('ARN of a tracking <code>Config</code>.'),
  ),
}).describe('<p/>')

export type UpdateMissionProfileRequest = typeof UpdateMissionProfileRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getContactContactIdHandler = defineHandler({
  param: {
    '~standard': type({
      contactId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeContactResponseSchema['~standard'] },
})

export const deleteContactContactIdHandler = defineHandler({
  param: {
    '~standard': type({
      contactId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ContactIdResponseSchema['~standard'] },
})

export const postContactHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      endTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('End time of a contact in UTC.'),
      groundStation: type('string')
        .and(/^[ a-zA-Z0-9-._:=]{4,256}$/)
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('Name of a ground station.'),
      missionProfileArn: type('string').describe('ARN of a mission profile.'),
      satelliteArn: type('string').describe('ARN of a satellite'),
      startTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Start time of a contact in UTC.'),
      'tags?': type({ '[string]': StringSchema }).describe('Tags assigned to a contact.'),
    })['~standard'],
  },
  response: { '~standard': ContactIdResponseSchema['~standard'] },
})

export const getConfigHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9-\/+_.=]+$/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListConfigsResponseSchema['~standard'] },
})

export const postConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      configData: type({
        'antennaDownlinkConfig?': type(AntennaDownlinkConfigSchema).and(
          type('unknown').describe(
            'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
          ),
        ),
        'antennaDownlinkDemodDecodeConfig?': type(AntennaDownlinkDemodDecodeConfigSchema).and(
          type('unknown').describe(
            'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
          ),
        ),
        'antennaUplinkConfig?': type(AntennaUplinkConfigSchema).and(
          type('unknown').describe(
            'Information about how AWS Ground Station should conﬁgure an antenna for uplink during a contact.',
          ),
        ),
        'dataflowEndpointConfig?': type(DataflowEndpointConfigSchema).and(
          type('unknown').describe('Information about the dataflow endpoint <code>Config</code>.'),
        ),
        's3RecordingConfig?': type(S3RecordingConfigSchema).and(
          type('unknown').describe('Information about an S3 recording <code>Config</code>.'),
        ),
        'trackingConfig?': type(TrackingConfigSchema).and(
          type('unknown').describe(
            'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile. ',
          ),
        ),
        'uplinkEchoConfig?': type(UplinkEchoConfigSchema).and(
          type('unknown').describe(
            '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
          ),
        ),
      }).describe(
        '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
      ),
      name: type('string')
        .and(/^[ a-zA-Z0-9_:-]{1,256}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Name of a <code>Config</code>.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'Tags assigned to a <code>Config</code>.',
      ),
    })['~standard'],
  },
  response: { '~standard': ConfigIdResponseSchema['~standard'] },
})

export const getConfigConfigTypeConfigIdHandler = defineHandler({
  param: {
    '~standard': type({
      configId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      configType:
        "'antenna-downlink' | 'antenna-downlink-demod-decode' | 'antenna-uplink' | 'dataflow-endpoint' | 'tracking' | 'uplink-echo' | 's3-recording'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetConfigResponseSchema['~standard'] },
})

export const putConfigConfigTypeConfigIdHandler = defineHandler({
  param: {
    '~standard': type({
      configId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      configType:
        "'antenna-downlink' | 'antenna-downlink-demod-decode' | 'antenna-uplink' | 'dataflow-endpoint' | 'tracking' | 'uplink-echo' | 's3-recording'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      configData: type({
        'antennaDownlinkConfig?': type(AntennaDownlinkConfigSchema).and(
          type('unknown').describe(
            'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
          ),
        ),
        'antennaDownlinkDemodDecodeConfig?': type(AntennaDownlinkDemodDecodeConfigSchema).and(
          type('unknown').describe(
            'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
          ),
        ),
        'antennaUplinkConfig?': type(AntennaUplinkConfigSchema).and(
          type('unknown').describe(
            'Information about how AWS Ground Station should conﬁgure an antenna for uplink during a contact.',
          ),
        ),
        'dataflowEndpointConfig?': type(DataflowEndpointConfigSchema).and(
          type('unknown').describe('Information about the dataflow endpoint <code>Config</code>.'),
        ),
        's3RecordingConfig?': type(S3RecordingConfigSchema).and(
          type('unknown').describe('Information about an S3 recording <code>Config</code>.'),
        ),
        'trackingConfig?': type(TrackingConfigSchema).and(
          type('unknown').describe(
            'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile. ',
          ),
        ),
        'uplinkEchoConfig?': type(UplinkEchoConfigSchema).and(
          type('unknown').describe(
            '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
          ),
        ),
      }).describe(
        '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
      ),
      name: type('string')
        .and(/^[ a-zA-Z0-9_:-]{1,256}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Name of a <code>Config</code>.'),
    })['~standard'],
  },
  response: { '~standard': ConfigIdResponseSchema['~standard'] },
})

export const deleteConfigConfigTypeConfigIdHandler = defineHandler({
  param: {
    '~standard': type({
      configId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      configType:
        "'antenna-downlink' | 'antenna-downlink-demod-decode' | 'antenna-uplink' | 'dataflow-endpoint' | 'tracking' | 'uplink-echo' | 's3-recording'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ConfigIdResponseSchema['~standard'] },
})

export const getDataflowEndpointGroupHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9-\/+_.=]+$/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDataflowEndpointGroupsResponseSchema['~standard'] },
})

export const postDataflowEndpointGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'contactPostPassDurationSeconds?': type(
        'number.integer >= 120 & number.integer <= 480',
      ).describe(
        'Amount of time, in seconds, after a contact ends that the Ground Station Dataflow Endpoint Group will be in a <code>POSTPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>POSTPASS</code> state.',
      ),
      'contactPrePassDurationSeconds?': type(
        'number.integer >= 120 & number.integer <= 480',
      ).describe(
        'Amount of time, in seconds, before a contact starts that the Ground Station Dataflow Endpoint Group will be in a <code>PREPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>PREPASS</code> state.',
      ),
      endpointDetails: type(type(EndpointDetailsSchema).array())
        .and(type('0 <= unknown[] <= 500'))
        .describe('Endpoint details of each endpoint in the dataflow endpoint group.'),
      'tags?': type({ '[string]': StringSchema }).describe('Tags of a dataflow endpoint group.'),
    })['~standard'],
  },
  response: { '~standard': DataflowEndpointGroupIdResponseSchema['~standard'] },
})

export const getDataflowEndpointGroupDataflowEndpointGroupIdHandler = defineHandler({
  param: {
    '~standard': type({
      dataflowEndpointGroupId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetDataflowEndpointGroupResponseSchema['~standard'] },
})

export const deleteDataflowEndpointGroupDataflowEndpointGroupIdHandler = defineHandler({
  param: {
    '~standard': type({
      dataflowEndpointGroupId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DataflowEndpointGroupIdResponseSchema['~standard'] },
})

export const postEphemerisHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'enabled?': type('boolean').describe(
        '<p>Whether to set the ephemeris status to <code>ENABLED</code> after validation.</p> <p>Setting this to false will set the ephemeris status to <code>DISABLED</code> after validation.</p>',
      ),
      'ephemeris?': type({ 'oem?': OEMEphemerisSchema, 'tle?': TLEEphemerisSchema }).describe(
        'Ephemeris data.',
      ),
      'expirationTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'An overall expiration time for the ephemeris in UTC, after which it will become <code>EXPIRED</code>.',
      ),
      'kmsKeyArn?': type('string').describe(
        'The ARN of a KMS key used to encrypt the ephemeris in Ground Station.',
      ),
      name: type('string')
        .and(/^[ a-zA-Z0-9_:-]{1,256}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
        ),
      'priority?': type('number.integer >= 1 & number.integer <= 99999').describe(
        '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
      ),
      satelliteId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('AWS Ground Station satellite ID for this ephemeris.'),
      'tags?': type({ '[string]': StringSchema }).describe('Tags assigned to an ephemeris.'),
    })['~standard'],
  },
  response: { '~standard': EphemerisIdResponseSchema['~standard'] },
})

export const getEphemerisEphemerisIdHandler = defineHandler({
  param: {
    '~standard': type({
      ephemerisId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeEphemerisResponseSchema['~standard'] },
})

export const putEphemerisEphemerisIdHandler = defineHandler({
  param: {
    '~standard': type({
      ephemerisId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      enabled: type('boolean').describe(
        'Whether the ephemeris is enabled or not. Changing this value will not require the ephemeris to be re-validated.',
      ),
      'name?': type('string')
        .and(/^[ a-zA-Z0-9_:-]{1,256}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
        ),
      'priority?': type('number.integer >= 0 & number.integer <= 99999').describe(
        '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': EphemerisIdResponseSchema['~standard'] },
})

export const deleteEphemerisEphemerisIdHandler = defineHandler({
  param: {
    '~standard': type({
      ephemerisId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': EphemerisIdResponseSchema['~standard'] },
})

export const getMissionprofileHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9-\/+_.=]+$/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListMissionProfilesResponseSchema['~standard'] },
})

export const postMissionprofileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'contactPostPassDurationSeconds?': type(
        'number.integer >= 0 & number.integer <= 21600',
      ).describe(
        'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
      ),
      'contactPrePassDurationSeconds?': type(
        'number.integer >= 0 & number.integer <= 21600',
      ).describe(
        'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
      ),
      dataflowEdges: type(type(DataflowEdgeSchema).array())
        .and(type('0 <= unknown[] <= 500'))
        .describe(
          'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
        ),
      minimumViableContactDurationSeconds: type(
        'number.integer >= 1 & number.integer <= 21600',
      ).describe(
        'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
      ),
      name: type('string')
        .and(/^[ a-zA-Z0-9_:-]{1,256}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Name of a mission profile.'),
      'streamsKmsKey?': type({
        'kmsAliasArn?': type(KeyAliasArnSchema).and(type('unknown').describe('KMS Alias Arn.')),
        'kmsKeyArn?': type(KeyArnSchema).and(type('unknown').describe('KMS Key Arn.')),
      }).describe('AWS Key Management Service (KMS) Key.'),
      'streamsKmsRole?': type('string').describe(
        'Role to use for encrypting streams with KMS key.',
      ),
      'tags?': type({ '[string]': StringSchema }).describe('Tags assigned to a mission profile.'),
      trackingConfigArn: type('string').describe('ARN of a tracking <code>Config</code>.'),
    })['~standard'],
  },
  response: { '~standard': MissionProfileIdResponseSchema['~standard'] },
})

export const getMissionprofileMissionProfileIdHandler = defineHandler({
  param: {
    '~standard': type({
      missionProfileId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetMissionProfileResponseSchema['~standard'] },
})

export const putMissionprofileMissionProfileIdHandler = defineHandler({
  param: {
    '~standard': type({
      missionProfileId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'contactPostPassDurationSeconds?': type(
        'number.integer >= 0 & number.integer <= 21600',
      ).describe(
        'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
      ),
      'contactPrePassDurationSeconds?': type(
        'number.integer >= 0 & number.integer <= 21600',
      ).describe(
        'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
      ),
      'dataflowEdges?': type(type(DataflowEdgeSchema).array())
        .and(type('0 <= unknown[] <= 500'))
        .describe(
          'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
        ),
      'minimumViableContactDurationSeconds?': type(
        'number.integer >= 1 & number.integer <= 21600',
      ).describe(
        'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
      ),
      'name?': type('string')
        .and(/^[ a-zA-Z0-9_:-]{1,256}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Name of a mission profile.'),
      'streamsKmsKey?': type({
        'kmsAliasArn?': type(KeyAliasArnSchema).and(type('unknown').describe('KMS Alias Arn.')),
        'kmsKeyArn?': type(KeyArnSchema).and(type('unknown').describe('KMS Key Arn.')),
      }).describe('AWS Key Management Service (KMS) Key.'),
      'streamsKmsRole?': type('string').describe(
        'Role to use for encrypting streams with KMS key.',
      ),
      'trackingConfigArn?': type('string').describe('ARN of a tracking <code>Config</code>.'),
    })['~standard'],
  },
  response: { '~standard': MissionProfileIdResponseSchema['~standard'] },
})

export const deleteMissionprofileMissionProfileIdHandler = defineHandler({
  param: {
    '~standard': type({
      missionProfileId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': MissionProfileIdResponseSchema['~standard'] },
})

export const getAgentAgentIdConfigurationHandler = defineHandler({
  param: {
    '~standard': type({
      agentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetAgentConfigurationResponseSchema['~standard'] },
})

export const postAgentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      agentDetails: type({
        'agentCpuCores?': type(AgentCpuCoresListSchema).and(
          type('unknown').describe('List of CPU cores reserved for the agent.'),
        ),
        'agentVersion?': type(VersionStringSchema).and(
          type('unknown').describe('Current agent version.'),
        ),
        'componentVersions?': type(ComponentVersionListSchema).and(
          type('unknown').describe('List of versions being used by agent components.'),
        ),
        'instanceId?': type(InstanceIdSchema).and(
          type('unknown').describe('ID of EC2 instance agent is running on.'),
        ),
        'instanceType?': type(InstanceTypeSchema).and(
          type('unknown').describe('Type of EC2 instance agent is running on.'),
        ),
        'reservedCpuCores?': type(AgentCpuCoresListSchema).and(
          type('unknown').describe(
            '<note> <p>This field should not be used. Use agentCpuCores instead.</p> </note> <p>List of CPU cores reserved for processes other than the agent running on the EC2 instance.</p>',
          ),
        ),
      }).describe('Detailed information about the agent.'),
      discoveryData: type({
        'capabilityArns?': type(CapabilityArnListSchema).and(
          type('unknown').describe('List of capabilities to associate with agent.'),
        ),
        'privateIpAddresses?': type(IpAddressListSchema).and(
          type('unknown').describe('List of private IP addresses to associate with agent.'),
        ),
        'publicIpAddresses?': type(IpAddressListSchema).and(
          type('unknown').describe('List of public IP addresses to associate with agent.'),
        ),
      }).describe('Data for agent discovery.'),
    })['~standard'],
  },
  response: { '~standard': RegisterAgentResponseSchema['~standard'] },
})

export const putAgentAgentIdHandler = defineHandler({
  param: {
    '~standard': type({
      agentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      aggregateStatus: type({
        'signatureMap?': type(SignatureMapSchema).and(
          type('unknown').describe('Sparse map of failure signatures.'),
        ),
        'status?': type(AgentStatusSchema).and(type('unknown').describe('Aggregate status.')),
      }).describe('Aggregate status of Agent components.'),
      componentStatuses: type(type(ComponentStatusDataSchema).array())
        .and(type('0 <= unknown[] <= 20'))
        .describe('List of component statuses for agent.'),
      taskId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('GUID of agent task.'),
    })['~standard'],
  },
  response: { '~standard': UpdateAgentStatusResponseSchema['~standard'] },
})

export const postMinuteUsageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      month: type('number.integer >= 1 & number.integer <= 12').describe(
        'The month being requested, with a value of 1-12.',
      ),
      year: type('number.integer >= 2018 & number.integer <= 3000').describe(
        'The year being requested, in the format of YYYY.',
      ),
    })['~standard'],
  },
  response: { '~standard': GetMinuteUsageResponseSchema['~standard'] },
})

export const getSatelliteSatelliteIdHandler = defineHandler({
  param: {
    '~standard': type({
      satelliteId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetSatelliteResponseSchema['~standard'] },
})

export const getSatelliteHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9-\/+_.=]+$/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSatellitesResponseSchema['~standard'] },
})

export const postContactsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      endTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('End time of a contact in UTC.'),
      'groundStation?': type('string')
        .and(/^[ a-zA-Z0-9-._:=]{4,256}$/)
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('Name of a ground station.'),
      'maxResults?': type('number.integer >= 0 & number.integer <= 100').describe(
        'Maximum number of contacts returned.',
      ),
      'missionProfileArn?': type('string').describe('ARN of a mission profile.'),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9-\/+_.=]+$/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'Next token returned in the request of a previous <code>ListContacts</code> call. Used to get the next page of results.',
        ),
      'satelliteArn?': type('string').describe('ARN of a satellite.'),
      startTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Start time of a contact in UTC.'),
      statusList: type(type(ContactStatusSchema).array())
        .and(type('0 <= unknown[] <= 500'))
        .describe('Status of a contact reservation.'),
    })['~standard'],
  },
  response: { '~standard': ListContactsResponseSchema['~standard'] },
})

export const postEphemeridesHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9-\/+_.=]+$/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      endTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The end time to list in UTC. The operation will return an ephemeris if its expiration time is within the time range defined by the <code>startTime</code> and <code>endTime</code>.',
      ),
      satelliteId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The AWS Ground Station satellite ID to list ephemeris for.'),
      startTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The start time to list in UTC. The operation will return an ephemeris if its expiration time is within the time range defined by the <code>startTime</code> and <code>endTime</code>.',
      ),
      'statusList?': type(type(EphemerisStatusSchema).array())
        .and(type('0 <= unknown[] <= 500'))
        .describe('The list of ephemeris status to return.'),
    })['~standard'],
  },
  response: { '~standard': ListEphemeridesResponseSchema['~standard'] },
})

export const getGroundstationHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9-\/+_.=]+$/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'satelliteId?': type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListGroundStationsResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^(arn:aws:)[\s\S]{0,1024}$/)
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^(arn:aws:)[\s\S]{0,1024}$/)
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type({ '[string]': StringSchema }).describe('Tags assigned to a resource.'),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^(arn:aws:)[\s\S]{0,1024}$/)
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(UnboundedStringSchema).array()).and(type('0 <= unknown[] <= 500')),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
