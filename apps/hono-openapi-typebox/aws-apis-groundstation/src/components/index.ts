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

export const UuidSchema = Type.String({
  ref: 'Uuid',
  pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
  minLength: 1,
  maxLength: 128,
})

export type Uuid = Static<typeof UuidSchema>

export const ContactIdResponseSchema = Type.Object(
  {
    contactId: Type.Optional(
      Type.Intersect([UuidSchema, Type.Any({ description: 'UUID of a contact.' })]),
    ),
  },
  { ref: 'ContactIdResponse', description: '<p/>' },
)

export type ContactIdResponse = Static<typeof ContactIdResponseSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const DependencyExceptionSchema = Type.Any({ ref: 'DependencyException' })

export type DependencyException = Static<typeof DependencyExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ConfigArnSchema = Type.String({ ref: 'ConfigArn' })

export type ConfigArn = Static<typeof ConfigArnSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const ConfigCapabilityTypeSchema = Type.Union(
  [
    Type.Literal('antenna-downlink'),
    Type.Literal('antenna-downlink-demod-decode'),
    Type.Literal('antenna-uplink'),
    Type.Literal('dataflow-endpoint'),
    Type.Literal('tracking'),
    Type.Literal('uplink-echo'),
    Type.Literal('s3-recording'),
  ],
  { ref: 'ConfigCapabilityType' },
)

export type ConfigCapabilityType = Static<typeof ConfigCapabilityTypeSchema>

export const ConfigIdResponseSchema = Type.Object(
  {
    configArn: Type.Optional(
      Type.Intersect([ConfigArnSchema, Type.Any({ description: 'ARN of a <code>Config</code>.' })]),
    ),
    configId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'UUID of a <code>Config</code>.' })]),
    ),
    configType: Type.Optional(
      Type.Intersect([
        ConfigCapabilityTypeSchema,
        Type.Any({ description: 'Type of a <code>Config</code>.' }),
      ]),
    ),
  },
  { ref: 'ConfigIdResponse', description: '<p/>' },
)

export type ConfigIdResponse = Static<typeof ConfigIdResponseSchema>

export const BandwidthUnitsSchema = Type.Union(
  [Type.Literal('GHz'), Type.Literal('MHz'), Type.Literal('kHz')],
  { ref: 'BandwidthUnits' },
)

export type BandwidthUnits = Static<typeof BandwidthUnitsSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const FrequencyBandwidthSchema = Type.Object(
  {
    units: Type.Intersect([
      BandwidthUnitsSchema,
      Type.Any({ description: 'Frequency bandwidth units.' }),
    ]),
    value: Type.Intersect([
      DoubleSchema,
      Type.Any({
        description:
          '<p>Frequency bandwidth value. AWS Ground Station currently has the following bandwidth limitations:</p> <ul> <li> <p>For <code>AntennaDownlinkDemodDecodeconfig</code>, valid values are between 125 kHz to 650 MHz.</p> </li> <li> <p>For <code>AntennaDownlinkconfig</code>, valid values are between 10 kHz to 54 MHz.</p> </li> <li> <p>For <code>AntennaUplinkConfig</code>, valid values are between 10 kHz to 54 MHz.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'FrequencyBandwidth', description: 'Object that describes the frequency bandwidth. ' },
)

export type FrequencyBandwidth = Static<typeof FrequencyBandwidthSchema>

export const FrequencyUnitsSchema = Type.Union(
  [Type.Literal('GHz'), Type.Literal('MHz'), Type.Literal('kHz')],
  { ref: 'FrequencyUnits' },
)

export type FrequencyUnits = Static<typeof FrequencyUnitsSchema>

export const FrequencySchema = Type.Object(
  {
    units: Type.Intersect([FrequencyUnitsSchema, Type.Any({ description: 'Frequency units.' })]),
    value: Type.Intersect([
      DoubleSchema,
      Type.Any({
        description:
          'Frequency value. Valid values are between 2200 to 2300 MHz and 7750 to 8400 MHz for downlink and 2025 to 2120 MHz for uplink.',
      }),
    ]),
  },
  { ref: 'Frequency', description: 'Object that describes the frequency.' },
)

export type Frequency = Static<typeof FrequencySchema>

export const PolarizationSchema = Type.Union(
  [Type.Literal('LEFT_HAND'), Type.Literal('NONE'), Type.Literal('RIGHT_HAND')],
  { ref: 'Polarization' },
)

export type Polarization = Static<typeof PolarizationSchema>

export const SpectrumConfigSchema = Type.Object(
  {
    bandwidth: Type.Intersect([
      FrequencyBandwidthSchema,
      Type.Any({
        description:
          '<p>Bandwidth of a spectral <code>Config</code>. AWS Ground Station currently has the following bandwidth limitations:</p> <ul> <li> <p>For <code>AntennaDownlinkDemodDecodeconfig</code>, valid values are between 125 kHz to 650 MHz.</p> </li> <li> <p>For <code>AntennaDownlinkconfig</code> valid values are between 10 kHz to 54 MHz.</p> </li> <li> <p>For <code>AntennaUplinkConfig</code>, valid values are between 10 kHz to 54 MHz.</p> </li> </ul>',
      }),
    ]),
    centerFrequency: Type.Intersect([
      FrequencySchema,
      Type.Any({
        description:
          'Center frequency of a spectral <code>Config</code>. Valid values are between 2200 to 2300 MHz and 7750 to 8400 MHz for downlink and 2025 to 2120 MHz for uplink.',
      }),
    ]),
    polarization: Type.Optional(
      Type.Intersect([
        PolarizationSchema,
        Type.Any({
          description:
            'Polarization of a spectral <code>Config</code>. Capturing both <code>"RIGHT_HAND"</code> and <code>"LEFT_HAND"</code> polarization requires two separate configs.',
        }),
      ]),
    ),
  },
  { ref: 'SpectrumConfig', description: 'Object that describes a spectral <code>Config</code>.' },
)

export type SpectrumConfig = Static<typeof SpectrumConfigSchema>

export const AntennaDownlinkConfigSchema = Type.Object(
  {
    spectrumConfig: Type.Intersect([
      SpectrumConfigSchema,
      Type.Any({ description: 'Object that describes a spectral <code>Config</code>.' }),
    ]),
  },
  {
    ref: 'AntennaDownlinkConfig',
    description:
      'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
  },
)

export type AntennaDownlinkConfig = Static<typeof AntennaDownlinkConfigSchema>

export const JsonStringSchema = Type.String({
  ref: 'JsonString',
  pattern: '^[{}\\[\\]:.,"0-9A-z\\-_\\s]{2,8192}$',
  minLength: 2,
  maxLength: 8192,
})

export type JsonString = Static<typeof JsonStringSchema>

export const DecodeConfigSchema = Type.Object(
  {
    unvalidatedJSON: Type.Intersect([
      JsonStringSchema,
      Type.Any({ description: 'Unvalidated JSON of a decode <code>Config</code>.' }),
    ]),
  },
  { ref: 'DecodeConfig', description: 'Information about the decode <code>Config</code>.' },
)

export type DecodeConfig = Static<typeof DecodeConfigSchema>

export const DemodulationConfigSchema = Type.Object(
  {
    unvalidatedJSON: Type.Intersect([
      JsonStringSchema,
      Type.Any({ description: 'Unvalidated JSON of a demodulation <code>Config</code>.' }),
    ]),
  },
  {
    ref: 'DemodulationConfig',
    description: 'Information about the demodulation <code>Config</code>.',
  },
)

export type DemodulationConfig = Static<typeof DemodulationConfigSchema>

export const AntennaDownlinkDemodDecodeConfigSchema = Type.Object(
  {
    decodeConfig: Type.Intersect([
      DecodeConfigSchema,
      Type.Any({ description: 'Information about the decode <code>Config</code>.' }),
    ]),
    demodulationConfig: Type.Intersect([
      DemodulationConfigSchema,
      Type.Any({ description: 'Information about the demodulation <code>Config</code>.' }),
    ]),
    spectrumConfig: Type.Intersect([
      SpectrumConfigSchema,
      Type.Any({ description: 'Information about the spectral <code>Config</code>.' }),
    ]),
  },
  {
    ref: 'AntennaDownlinkDemodDecodeConfig',
    description:
      'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
  },
)

export type AntennaDownlinkDemodDecodeConfig = Static<typeof AntennaDownlinkDemodDecodeConfigSchema>

export const UplinkSpectrumConfigSchema = Type.Object(
  {
    centerFrequency: Type.Intersect([
      FrequencySchema,
      Type.Any({
        description:
          'Center frequency of an uplink spectral <code>Config</code>. Valid values are between 2025 to 2120 MHz.',
      }),
    ]),
    polarization: Type.Optional(
      Type.Intersect([
        PolarizationSchema,
        Type.Any({
          description:
            'Polarization of an uplink spectral <code>Config</code>. Capturing both <code>"RIGHT_HAND"</code> and <code>"LEFT_HAND"</code> polarization requires two separate configs.',
        }),
      ]),
    ),
  },
  {
    ref: 'UplinkSpectrumConfig',
    description: 'Information about the uplink spectral <code>Config</code>.',
  },
)

export type UplinkSpectrumConfig = Static<typeof UplinkSpectrumConfigSchema>

export const EirpUnitsSchema = Type.Literal('dBW', { ref: 'EirpUnits' })

export type EirpUnits = Static<typeof EirpUnitsSchema>

export const EirpSchema = Type.Object(
  {
    units: Type.Intersect([EirpUnitsSchema, Type.Any({ description: 'Units of an EIRP.' })]),
    value: Type.Intersect([
      DoubleSchema,
      Type.Any({ description: 'Value of an EIRP. Valid values are between 20.0 to 50.0 dBW.' }),
    ]),
  },
  { ref: 'Eirp', description: 'Object that represents EIRP.' },
)

export type Eirp = Static<typeof EirpSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const AntennaUplinkConfigSchema = Type.Object(
  {
    spectrumConfig: Type.Intersect([
      UplinkSpectrumConfigSchema,
      Type.Any({ description: 'Information about the uplink spectral <code>Config</code>.' }),
    ]),
    targetEirp: Type.Intersect([EirpSchema, Type.Any({ description: 'EIRP of the target.' })]),
    transmitDisabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether or not uplink transmit is disabled.' }),
      ]),
    ),
  },
  {
    ref: 'AntennaUplinkConfig',
    description: 'Information about the uplink <code>Config</code> of an antenna.',
  },
)

export type AntennaUplinkConfig = Static<typeof AntennaUplinkConfigSchema>

export const DataflowEndpointConfigSchema = Type.Object(
  {
    dataflowEndpointName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Name of a dataflow endpoint.' }),
    ]),
    dataflowEndpointRegion: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Region of a dataflow endpoint.' })]),
    ),
  },
  {
    ref: 'DataflowEndpointConfig',
    description: 'Information about the dataflow endpoint <code>Config</code>.',
  },
)

export type DataflowEndpointConfig = Static<typeof DataflowEndpointConfigSchema>

export const BucketArnSchema = Type.String({ ref: 'BucketArn' })

export type BucketArn = Static<typeof BucketArnSchema>

export const S3KeyPrefixSchema = Type.String({
  ref: 'S3KeyPrefix',
  pattern:
    '^([a-zA-Z0-9_\\-=/]|\\{satellite_id\\}|\\{config\\-name}|\\{s3\\-config-id}|\\{year\\}|\\{month\\}|\\{day\\}){1,900}$',
  minLength: 1,
  maxLength: 900,
})

export type S3KeyPrefix = Static<typeof S3KeyPrefixSchema>

export const RoleArnSchema = Type.String({ ref: 'RoleArn' })

export type RoleArn = Static<typeof RoleArnSchema>

export const S3RecordingConfigSchema = Type.Object(
  {
    bucketArn: Type.Intersect([
      BucketArnSchema,
      Type.Any({ description: 'ARN of the bucket to record to.' }),
    ]),
    prefix: Type.Optional(
      Type.Intersect([
        S3KeyPrefixSchema,
        Type.Any({ description: 'S3 Key prefix to prefice data files.' }),
      ]),
    ),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description: 'ARN of the role Ground Station assumes to write data to the bucket.',
      }),
    ]),
  },
  {
    ref: 'S3RecordingConfig',
    description: 'Information about an S3 recording <code>Config</code>.',
  },
)

export type S3RecordingConfig = Static<typeof S3RecordingConfigSchema>

export const CriticalitySchema = Type.Union(
  [Type.Literal('PREFERRED'), Type.Literal('REMOVED'), Type.Literal('REQUIRED')],
  { ref: 'Criticality' },
)

export type Criticality = Static<typeof CriticalitySchema>

export const TrackingConfigSchema = Type.Object(
  {
    autotrack: Type.Intersect([
      CriticalitySchema,
      Type.Any({ description: 'Current setting for autotrack.' }),
    ]),
  },
  {
    ref: 'TrackingConfig',
    description:
      'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile.',
  },
)

export type TrackingConfig = Static<typeof TrackingConfigSchema>

export const UplinkEchoConfigSchema = Type.Object(
  {
    antennaUplinkConfigArn: Type.Intersect([
      ConfigArnSchema,
      Type.Any({ description: 'ARN of an uplink <code>Config</code>.' }),
    ]),
    enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Whether or not an uplink <code>Config</code> is enabled.' }),
    ]),
  },
  {
    ref: 'UplinkEchoConfig',
    description:
      '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
  },
)

export type UplinkEchoConfig = Static<typeof UplinkEchoConfigSchema>

export const ResourceLimitExceededExceptionSchema = Type.Any({
  ref: 'ResourceLimitExceededException',
})

export type ResourceLimitExceededException = Static<typeof ResourceLimitExceededExceptionSchema>

export const DataflowEndpointGroupIdResponseSchema = Type.Object(
  {
    dataflowEndpointGroupId: Type.Optional(
      Type.Intersect([UuidSchema, Type.Any({ description: 'UUID of a dataflow endpoint group.' })]),
    ),
  },
  { ref: 'DataflowEndpointGroupIdResponse', description: '<p/>' },
)

export type DataflowEndpointGroupIdResponse = Static<typeof DataflowEndpointGroupIdResponseSchema>

export const AgentStatusSchema = Type.Union(
  [
    Type.Literal('SUCCESS'),
    Type.Literal('FAILED'),
    Type.Literal('ACTIVE'),
    Type.Literal('INACTIVE'),
  ],
  { ref: 'AgentStatus' },
)

export type AgentStatus = Static<typeof AgentStatusSchema>

export const AuditResultsSchema = Type.Union([Type.Literal('HEALTHY'), Type.Literal('UNHEALTHY')], {
  ref: 'AuditResults',
})

export type AuditResults = Static<typeof AuditResultsSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const SocketAddressSchema = Type.Object(
  {
    name: Type.Intersect([StringSchema, Type.Any({ description: 'Name of a socket address.' })]),
    port: Type.Intersect([IntegerSchema, Type.Any({ description: 'Port of a socket address.' })]),
  },
  { ref: 'SocketAddress', description: 'Information about the socket address.' },
)

export type SocketAddress = Static<typeof SocketAddressSchema>

export const ConnectionDetailsSchema = Type.Object(
  {
    mtu: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'Maximum transmission unit (MTU) size in bytes of a dataflow endpoint.',
        }),
      ]),
    ),
    socketAddress: Type.Intersect([
      SocketAddressSchema,
      Type.Any({ description: 'A socket address.' }),
    ]),
  },
  {
    ref: 'ConnectionDetails',
    description: 'Egress address of AgentEndpoint with an optional mtu.',
  },
)

export type ConnectionDetails = Static<typeof ConnectionDetailsSchema>

export const RangedConnectionDetailsMtuIntegerSchema = Type.Integer({
  ref: 'RangedConnectionDetailsMtuInteger',
  minimum: 1400,
  maximum: 1500,
})

export type RangedConnectionDetailsMtuInteger = Static<
  typeof RangedConnectionDetailsMtuIntegerSchema
>

export const IpV4AddressSchema = Type.String({
  ref: 'IpV4Address',
  pattern: '^\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}$',
  minLength: 7,
  maxLength: 16,
})

export type IpV4Address = Static<typeof IpV4AddressSchema>

export const IntegerRangeSchema = Type.Object(
  {
    maximum: Type.Intersect([IntegerSchema, Type.Any({ description: 'A maximum value.' })]),
    minimum: Type.Intersect([IntegerSchema, Type.Any({ description: 'A minimum value.' })]),
  },
  { ref: 'IntegerRange', description: 'An integer range that has a minimum and maximum value.' },
)

export type IntegerRange = Static<typeof IntegerRangeSchema>

export const RangedSocketAddressSchema = Type.Object(
  {
    name: Type.Intersect([IpV4AddressSchema, Type.Any({ description: 'IPv4 socket address.' })]),
    portRange: Type.Intersect([
      IntegerRangeSchema,
      Type.Any({ description: 'Port range of a socket address.' }),
    ]),
  },
  { ref: 'RangedSocketAddress', description: 'A socket address with a port range.' },
)

export type RangedSocketAddress = Static<typeof RangedSocketAddressSchema>

export const RangedConnectionDetailsSchema = Type.Object(
  {
    mtu: Type.Optional(
      Type.Intersect([
        RangedConnectionDetailsMtuIntegerSchema,
        Type.Any({
          description: 'Maximum transmission unit (MTU) size in bytes of a dataflow endpoint.',
        }),
      ]),
    ),
    socketAddress: Type.Intersect([
      RangedSocketAddressSchema,
      Type.Any({ description: 'A ranged socket address.' }),
    ]),
  },
  {
    ref: 'RangedConnectionDetails',
    description: 'Ingress address of AgentEndpoint with a port range and an optional mtu.',
  },
)

export type RangedConnectionDetails = Static<typeof RangedConnectionDetailsSchema>

export const SafeNameSchema = Type.String({
  ref: 'SafeName',
  pattern: '^[ a-zA-Z0-9_:-]{1,256}$',
  minLength: 1,
  maxLength: 256,
})

export type SafeName = Static<typeof SafeNameSchema>

export const AwsGroundStationAgentEndpointSchema = Type.Object(
  {
    agentStatus: Type.Optional(
      Type.Intersect([
        AgentStatusSchema,
        Type.Any({ description: 'The status of AgentEndpoint.' }),
      ]),
    ),
    auditResults: Type.Optional(
      Type.Intersect([AuditResultsSchema, Type.Any({ description: 'The results of the audit.' })]),
    ),
    egressAddress: Type.Intersect([
      ConnectionDetailsSchema,
      Type.Any({ description: 'The egress address of AgentEndpoint.' }),
    ]),
    ingressAddress: Type.Intersect([
      RangedConnectionDetailsSchema,
      Type.Any({ description: 'The ingress address of AgentEndpoint.' }),
    ]),
    name: Type.Intersect([
      SafeNameSchema,
      Type.Any({
        description:
          'Name string associated with AgentEndpoint. Used as a human-readable identifier for AgentEndpoint.',
      }),
    ]),
  },
  {
    ref: 'AwsGroundStationAgentEndpoint',
    description: 'Information about AwsGroundStationAgentEndpoint.',
  },
)

export type AwsGroundStationAgentEndpoint = Static<typeof AwsGroundStationAgentEndpointSchema>

export const DataflowEndpointMtuIntegerSchema = Type.Integer({
  ref: 'DataflowEndpointMtuInteger',
  minimum: 1400,
  maximum: 1500,
})

export type DataflowEndpointMtuInteger = Static<typeof DataflowEndpointMtuIntegerSchema>

export const EndpointStatusSchema = Type.Union(
  [
    Type.Literal('created'),
    Type.Literal('creating'),
    Type.Literal('deleted'),
    Type.Literal('deleting'),
    Type.Literal('failed'),
  ],
  { ref: 'EndpointStatus' },
)

export type EndpointStatus = Static<typeof EndpointStatusSchema>

export const DataflowEndpointSchema = Type.Object(
  {
    address: Type.Optional(
      Type.Intersect([
        SocketAddressSchema,
        Type.Any({ description: 'Socket address of a dataflow endpoint.' }),
      ]),
    ),
    mtu: Type.Optional(
      Type.Intersect([
        DataflowEndpointMtuIntegerSchema,
        Type.Any({
          description: 'Maximum transmission unit (MTU) size in bytes of a dataflow endpoint.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([SafeNameSchema, Type.Any({ description: 'Name of a dataflow endpoint.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        EndpointStatusSchema,
        Type.Any({ description: 'Status of a dataflow endpoint.' }),
      ]),
    ),
  },
  { ref: 'DataflowEndpoint', description: 'Information about a dataflow endpoint.' },
)

export type DataflowEndpoint = Static<typeof DataflowEndpointSchema>

export const CapabilityHealthReasonSchema = Type.Union(
  [
    Type.Literal('NO_REGISTERED_AGENT'),
    Type.Literal('INVALID_IP_OWNERSHIP'),
    Type.Literal('NOT_AUTHORIZED_TO_CREATE_SLR'),
    Type.Literal('UNVERIFIED_IP_OWNERSHIP'),
    Type.Literal('INITIALIZING_DATAPLANE'),
    Type.Literal('DATAPLANE_FAILURE'),
    Type.Literal('HEALTHY'),
  ],
  { ref: 'CapabilityHealthReason' },
)

export type CapabilityHealthReason = Static<typeof CapabilityHealthReasonSchema>

export const CapabilityHealthReasonListSchema = Type.Array(CapabilityHealthReasonSchema, {
  ref: 'CapabilityHealthReasonList',
  minItems: 0,
  maxItems: 500,
})

export type CapabilityHealthReasonList = Static<typeof CapabilityHealthReasonListSchema>

export const CapabilityHealthSchema = Type.Union(
  [Type.Literal('UNHEALTHY'), Type.Literal('HEALTHY')],
  { ref: 'CapabilityHealth' },
)

export type CapabilityHealth = Static<typeof CapabilityHealthSchema>

export const SecurityGroupIdListSchema = Type.Array(StringSchema, { ref: 'SecurityGroupIdList' })

export type SecurityGroupIdList = Static<typeof SecurityGroupIdListSchema>

export const SubnetListSchema = Type.Array(StringSchema, { ref: 'SubnetList' })

export type SubnetList = Static<typeof SubnetListSchema>

export const SecurityDetailsSchema = Type.Object(
  {
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({ description: 'ARN to a role needed for connecting streams to your instances. ' }),
    ]),
    securityGroupIds: Type.Intersect([
      SecurityGroupIdListSchema,
      Type.Any({ description: 'The security groups to attach to the elastic network interfaces.' }),
    ]),
    subnetIds: Type.Intersect([
      SubnetListSchema,
      Type.Any({
        description:
          'A list of subnets where AWS Ground Station places elastic network interfaces to send streams to your instances.',
      }),
    ]),
  },
  { ref: 'SecurityDetails', description: 'Information about endpoints.' },
)

export type SecurityDetails = Static<typeof SecurityDetailsSchema>

export const EndpointDetailsSchema = Type.Object(
  {
    awsGroundStationAgentEndpoint: Type.Optional(
      Type.Intersect([
        AwsGroundStationAgentEndpointSchema,
        Type.Any({ description: 'An agent endpoint.' }),
      ]),
    ),
    endpoint: Type.Optional(
      Type.Intersect([DataflowEndpointSchema, Type.Any({ description: 'A dataflow endpoint.' })]),
    ),
    healthReasons: Type.Optional(
      Type.Intersect([
        CapabilityHealthReasonListSchema,
        Type.Any({
          description:
            'Health reasons for a dataflow endpoint. This field is ignored when calling <code>CreateDataflowEndpointGroup</code>.',
        }),
      ]),
    ),
    healthStatus: Type.Optional(
      Type.Intersect([
        CapabilityHealthSchema,
        Type.Any({
          description:
            'A dataflow endpoint health status. This field is ignored when calling <code>CreateDataflowEndpointGroup</code>.',
        }),
      ]),
    ),
    securityDetails: Type.Optional(
      Type.Intersect([
        SecurityDetailsSchema,
        Type.Any({
          description:
            'Endpoint security details including a list of subnets, a list of security groups and a role to connect streams to instances.',
        }),
      ]),
    ),
  },
  { ref: 'EndpointDetails', description: 'Information about the endpoint details.' },
)

export type EndpointDetails = Static<typeof EndpointDetailsSchema>

export const EphemerisIdResponseSchema = Type.Object(
  {
    ephemerisId: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({ description: 'The AWS Ground Station ephemeris ID.' }),
      ]),
    ),
  },
  { ref: 'EphemerisIdResponse' },
)

export type EphemerisIdResponse = Static<typeof EphemerisIdResponseSchema>

export const UnboundedStringSchema = Type.String({
  ref: 'UnboundedString',
  pattern: '^[\\s\\S]+$',
  minLength: 1,
})

export type UnboundedString = Static<typeof UnboundedStringSchema>

export const S3BucketNameSchema = Type.String({
  ref: 'S3BucketName',
  pattern: '^[a-z0-9.-]{3,63}$',
  minLength: 3,
  maxLength: 63,
})

export type S3BucketName = Static<typeof S3BucketNameSchema>

export const S3ObjectKeySchema = Type.String({
  ref: 'S3ObjectKey',
  pattern: "^[a-zA-Z0-9!*'\\)\\(./_-]{1,1024}$",
  minLength: 1,
  maxLength: 1024,
})

export type S3ObjectKey = Static<typeof S3ObjectKeySchema>

export const S3VersionIdSchema = Type.String({
  ref: 'S3VersionId',
  pattern: '^[\\s\\S]{1,1024}$',
  minLength: 1,
  maxLength: 1024,
})

export type S3VersionId = Static<typeof S3VersionIdSchema>

export const S3ObjectSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.Intersect([S3BucketNameSchema, Type.Any({ description: 'An Amazon S3 Bucket name.' })]),
    ),
    key: Type.Optional(
      Type.Intersect([
        S3ObjectKeySchema,
        Type.Any({ description: 'An Amazon S3 key for the ephemeris.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        S3VersionIdSchema,
        Type.Any({
          description: 'For versioned S3 objects, the version to use for the ephemeris.',
        }),
      ]),
    ),
  },
  { ref: 'S3Object', description: 'Object stored in S3 containing ephemeris data.' },
)

export type S3Object = Static<typeof S3ObjectSchema>

export const OEMEphemerisSchema = Type.Object(
  {
    oemData: Type.Optional(
      Type.Intersect([
        UnboundedStringSchema,
        Type.Any({
          description:
            'The data for an OEM ephemeris, supplied directly in the request rather than through an S3 object.',
        }),
      ]),
    ),
    s3Object: Type.Optional(
      Type.Intersect([
        S3ObjectSchema,
        Type.Any({ description: 'Identifies the S3 object to be used as the ephemeris.' }),
      ]),
    ),
  },
  { ref: 'OEMEphemeris', description: 'Ephemeris data in Orbit Ephemeris Message (OEM) format.' },
)

export type OEMEphemeris = Static<typeof OEMEphemerisSchema>

export const TleLineOneSchema = Type.String({
  ref: 'TleLineOne',
  pattern:
    '^1 [ 0-9]{5}[A-Z] [ 0-9]{5}[ A-Z]{3} [ 0-9]{5}[.][ 0-9]{8} (?:(?:[ 0+-][.][ 0-9]{8})|(?: [ +-][.][ 0-9]{7})) [ +-][ 0-9]{5}[+-][ 0-9] [ +-][ 0-9]{5}[+-][ 0-9] [ 0-9] [ 0-9]{4}[ 0-9]$',
  minLength: 69,
  maxLength: 69,
})

export type TleLineOne = Static<typeof TleLineOneSchema>

export const TleLineTwoSchema = Type.String({
  ref: 'TleLineTwo',
  pattern:
    '^2 [ 0-9]{5} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{7} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{2}[.][ 0-9]{13}[ 0-9]$',
  minLength: 69,
  maxLength: 69,
})

export type TleLineTwo = Static<typeof TleLineTwoSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const TimeRangeSchema = Type.Object(
  {
    endTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'Time in UTC at which the time range ends.' }),
    ]),
    startTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'Time in UTC at which the time range starts.' }),
    ]),
  },
  { ref: 'TimeRange', description: 'A time range with a start and end time.' },
)

export type TimeRange = Static<typeof TimeRangeSchema>

export const TLEDataSchema = Type.Object(
  {
    tleLine1: Type.Intersect([
      TleLineOneSchema,
      Type.Any({ description: 'First line of two-line element set (TLE) data.' }),
    ]),
    tleLine2: Type.Intersect([
      TleLineTwoSchema,
      Type.Any({ description: 'Second line of two-line element set (TLE) data.' }),
    ]),
    validTimeRange: Type.Intersect([
      TimeRangeSchema,
      Type.Any({
        description: 'The valid time range for the TLE. Gaps or overlap are not permitted.',
      }),
    ]),
  },
  { ref: 'TLEData', description: 'Two-line element set (TLE) data.' },
)

export type TLEData = Static<typeof TLEDataSchema>

export const TLEDataListSchema = Type.Array(TLEDataSchema, {
  ref: 'TLEDataList',
  minItems: 1,
  maxItems: 500,
})

export type TLEDataList = Static<typeof TLEDataListSchema>

export const TLEEphemerisSchema = Type.Object(
  {
    s3Object: Type.Optional(
      Type.Intersect([
        S3ObjectSchema,
        Type.Any({ description: 'Identifies the S3 object to be used as the ephemeris.' }),
      ]),
    ),
    tleData: Type.Optional(
      Type.Intersect([
        TLEDataListSchema,
        Type.Any({
          description:
            'The data for a TLE ephemeris, supplied directly in the request rather than through an S3 object.',
        }),
      ]),
    ),
  },
  { ref: 'TLEEphemeris', description: 'Two-line element set (TLE) ephemeris.' },
)

export type TLEEphemeris = Static<typeof TLEEphemerisSchema>

export const MissionProfileIdResponseSchema = Type.Object(
  {
    missionProfileId: Type.Optional(
      Type.Intersect([UuidSchema, Type.Any({ description: 'UUID of a mission profile.' })]),
    ),
  },
  { ref: 'MissionProfileIdResponse', description: '<p/>' },
)

export type MissionProfileIdResponse = Static<typeof MissionProfileIdResponseSchema>

export const DataflowEdgeSchema = Type.Array(ConfigArnSchema, {
  ref: 'DataflowEdge',
  minItems: 2,
  maxItems: 2,
})

export type DataflowEdge = Static<typeof DataflowEdgeSchema>

export const KeyAliasArnSchema = Type.String({
  ref: 'KeyAliasArn',
  pattern:
    '^arn:aws[a-zA-Z-]{0,16}:kms:[a-z]{2}(-[a-z]{1,16}){1,3}-\\d{1}:\\d{12}:((alias/[a-zA-Z0-9:/_-]{1,256}))$',
  minLength: 1,
  maxLength: 512,
})

export type KeyAliasArn = Static<typeof KeyAliasArnSchema>

export const KeyArnSchema = Type.String({ ref: 'KeyArn' })

export type KeyArn = Static<typeof KeyArnSchema>

export const ContactStatusSchema = Type.Union(
  [
    Type.Literal('AVAILABLE'),
    Type.Literal('AWS_CANCELLED'),
    Type.Literal('AWS_FAILED'),
    Type.Literal('CANCELLED'),
    Type.Literal('CANCELLING'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
    Type.Literal('FAILED_TO_SCHEDULE'),
    Type.Literal('PASS'),
    Type.Literal('POSTPASS'),
    Type.Literal('PREPASS'),
    Type.Literal('SCHEDULED'),
    Type.Literal('SCHEDULING'),
  ],
  { ref: 'ContactStatus' },
)

export type ContactStatus = Static<typeof ContactStatusSchema>

export const AntennaDemodDecodeDetailsSchema = Type.Object(
  {
    outputNode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Name of an antenna demod decode output node used in a contact.' }),
      ]),
    ),
  },
  {
    ref: 'AntennaDemodDecodeDetails',
    description: 'Details about an antenna demod decode <code>Config</code> used in a contact.',
  },
)

export type AntennaDemodDecodeDetails = Static<typeof AntennaDemodDecodeDetailsSchema>

export const S3RecordingDetailsSchema = Type.Object(
  {
    bucketArn: Type.Optional(
      Type.Intersect([BucketArnSchema, Type.Any({ description: 'ARN of the bucket used.' })]),
    ),
    keyTemplate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Key template used for the S3 Recording Configuration' }),
      ]),
    ),
  },
  {
    ref: 'S3RecordingDetails',
    description: 'Details about an S3 recording <code>Config</code> used in a contact.',
  },
)

export type S3RecordingDetails = Static<typeof S3RecordingDetailsSchema>

export const ConfigDetailsSchema = Type.Object(
  {
    antennaDemodDecodeDetails: Type.Optional(
      Type.Intersect([
        AntennaDemodDecodeDetailsSchema,
        Type.Any({
          description: 'Details for antenna demod decode <code>Config</code> in a contact.',
        }),
      ]),
    ),
    endpointDetails: Type.Optional(EndpointDetailsSchema),
    s3RecordingDetails: Type.Optional(
      Type.Intersect([
        S3RecordingDetailsSchema,
        Type.Any({ description: 'Details for an S3 recording <code>Config</code> in a contact.' }),
      ]),
    ),
  },
  {
    ref: 'ConfigDetails',
    description: 'Details for certain <code>Config</code> object types in a contact.',
  },
)

export type ConfigDetails = Static<typeof ConfigDetailsSchema>

export const DestinationSchema = Type.Object(
  {
    configDetails: Type.Optional(
      Type.Intersect([
        ConfigDetailsSchema,
        Type.Any({
          description:
            'Additional details for a <code>Config</code>, if type is dataflow endpoint or antenna demod decode.',
        }),
      ]),
    ),
    configId: Type.Optional(
      Type.Intersect([UuidSchema, Type.Any({ description: 'UUID of a <code>Config</code>.' })]),
    ),
    configType: Type.Optional(
      Type.Intersect([
        ConfigCapabilityTypeSchema,
        Type.Any({ description: 'Type of a <code>Config</code>.' }),
      ]),
    ),
    dataflowDestinationRegion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Region of a dataflow destination.' }),
      ]),
    ),
  },
  { ref: 'Destination', description: 'Dataflow details for the destination side.' },
)

export type Destination = Static<typeof DestinationSchema>

export const SourceSchema = Type.Object(
  {
    configDetails: Type.Optional(
      Type.Intersect([
        ConfigDetailsSchema,
        Type.Any({
          description:
            'Additional details for a <code>Config</code>, if type is <code>dataflow-endpoint</code> or <code>antenna-downlink-demod-decode</code> ',
        }),
      ]),
    ),
    configId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'UUID of a <code>Config</code>.' })]),
    ),
    configType: Type.Optional(
      Type.Intersect([
        ConfigCapabilityTypeSchema,
        Type.Any({ description: 'Type of a <code>Config</code>.' }),
      ]),
    ),
    dataflowSourceRegion: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Region of a dataflow source.' })]),
    ),
  },
  { ref: 'Source', description: 'Dataflow details for the source side.' },
)

export type Source = Static<typeof SourceSchema>

export const DataflowDetailSchema = Type.Object(
  {
    destination: Type.Optional(DestinationSchema),
    errorMessage: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Error message for a dataflow.' })]),
    ),
    source: Type.Optional(SourceSchema),
  },
  { ref: 'DataflowDetail', description: 'Information about a dataflow edge used in a contact.' },
)

export type DataflowDetail = Static<typeof DataflowDetailSchema>

export const DataflowListSchema = Type.Array(DataflowDetailSchema, { ref: 'DataflowList' })

export type DataflowList = Static<typeof DataflowListSchema>

export const AngleUnitsSchema = Type.Union([Type.Literal('DEGREE_ANGLE'), Type.Literal('RADIAN')], {
  ref: 'AngleUnits',
})

export type AngleUnits = Static<typeof AngleUnitsSchema>

export const ElevationSchema = Type.Object(
  {
    unit: Type.Intersect([AngleUnitsSchema, Type.Any({ description: 'Elevation angle units.' })]),
    value: Type.Intersect([DoubleSchema, Type.Any({ description: 'Elevation angle value.' })]),
  },
  {
    ref: 'Elevation',
    description: 'Elevation angle of the satellite in the sky during a contact.',
  },
)

export type Elevation = Static<typeof ElevationSchema>

export const MissionProfileArnSchema = Type.String({ ref: 'MissionProfileArn' })

export type MissionProfileArn = Static<typeof MissionProfileArnSchema>

export const SatelliteArnSchema = Type.String({ ref: 'satelliteArn' })

export type SatelliteArn = Static<typeof SatelliteArnSchema>

export const TagsMapSchema = Type.Record(Type.String(), StringSchema, { ref: 'TagsMap' })

export type TagsMap = Static<typeof TagsMapSchema>

export const DescribeContactResponseSchema = Type.Object(
  {
    contactId: Type.Optional(
      Type.Intersect([UuidSchema, Type.Any({ description: 'UUID of a contact.' })]),
    ),
    contactStatus: Type.Optional(
      Type.Intersect([ContactStatusSchema, Type.Any({ description: 'Status of a contact.' })]),
    ),
    dataflowList: Type.Optional(
      Type.Intersect([
        DataflowListSchema,
        Type.Any({
          description: 'List describing source and destination details for each dataflow edge.',
        }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: 'End time of a contact in UTC.' })]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Error message for a contact.' })]),
    ),
    groundStation: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Ground station for a contact.' })]),
    ),
    maximumElevation: Type.Optional(
      Type.Intersect([
        ElevationSchema,
        Type.Any({ description: 'Maximum elevation angle of a contact.' }),
      ]),
    ),
    missionProfileArn: Type.Optional(
      Type.Intersect([
        MissionProfileArnSchema,
        Type.Any({ description: 'ARN of a mission profile.' }),
      ]),
    ),
    postPassEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
        }),
      ]),
    ),
    prePassStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
        }),
      ]),
    ),
    region: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Region of a contact.' })]),
    ),
    satelliteArn: Type.Optional(
      Type.Intersect([SatelliteArnSchema, Type.Any({ description: 'ARN of a satellite.' })]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Start time of a contact in UTC.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagsMapSchema, Type.Any({ description: 'Tags assigned to a contact.' })]),
    ),
  },
  { ref: 'DescribeContactResponse', description: '<p/>' },
)

export type DescribeContactResponse = Static<typeof DescribeContactResponseSchema>

export const EphemerisInvalidReasonSchema = Type.Union(
  [
    Type.Literal('METADATA_INVALID'),
    Type.Literal('TIME_RANGE_INVALID'),
    Type.Literal('TRAJECTORY_INVALID'),
    Type.Literal('KMS_KEY_INVALID'),
    Type.Literal('VALIDATION_ERROR'),
  ],
  { ref: 'EphemerisInvalidReason' },
)

export type EphemerisInvalidReason = Static<typeof EphemerisInvalidReasonSchema>

export const EphemerisPrioritySchema = Type.Integer({
  ref: 'EphemerisPriority',
  minimum: 0,
  maximum: 99999,
})

export type EphemerisPriority = Static<typeof EphemerisPrioritySchema>

export const EphemerisStatusSchema = Type.Union(
  [
    Type.Literal('VALIDATING'),
    Type.Literal('INVALID'),
    Type.Literal('ERROR'),
    Type.Literal('ENABLED'),
    Type.Literal('DISABLED'),
    Type.Literal('EXPIRED'),
  ],
  { ref: 'EphemerisStatus' },
)

export type EphemerisStatus = Static<typeof EphemerisStatusSchema>

export const EphemerisDescriptionSchema = Type.Object(
  {
    ephemerisData: Type.Optional(
      Type.Intersect([
        UnboundedStringSchema,
        Type.Any({ description: 'Supplied ephemeris data.' }),
      ]),
    ),
    sourceS3Object: Type.Optional(
      Type.Intersect([
        S3ObjectSchema,
        Type.Any({ description: 'Source S3 object used for the ephemeris.' }),
      ]),
    ),
  },
  { ref: 'EphemerisDescription', description: 'Description of ephemeris.' },
)

export type EphemerisDescription = Static<typeof EphemerisDescriptionSchema>

export const EphemerisTypeDescriptionSchema = Type.Object(
  {
    oem: Type.Optional(EphemerisDescriptionSchema),
    tle: Type.Optional(EphemerisDescriptionSchema),
  },
  { ref: 'EphemerisTypeDescription', description: '<p/>' },
)

export type EphemerisTypeDescription = Static<typeof EphemerisTypeDescriptionSchema>

export const DescribeEphemerisResponseSchema = Type.Object(
  {
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the ephemeris was uploaded in UTC.' }),
      ]),
    ),
    enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether or not the ephemeris is enabled.' }),
      ]),
    ),
    ephemerisId: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({ description: 'The AWS Ground Station ephemeris ID.' }),
      ]),
    ),
    invalidReason: Type.Optional(
      Type.Intersect([
        EphemerisInvalidReasonSchema,
        Type.Any({
          description:
            'Reason that an ephemeris failed validation. Only provided for ephemerides with <code>INVALID</code> status.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        SafeNameSchema,
        Type.Any({
          description:
            'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
        }),
      ]),
    ),
    priority: Type.Optional(
      Type.Intersect([
        EphemerisPrioritySchema,
        Type.Any({
          description:
            '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
        }),
      ]),
    ),
    satelliteId: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({ description: 'The AWS Ground Station satellite ID associated with ephemeris.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        EphemerisStatusSchema,
        Type.Any({ description: 'The status of the ephemeris.' }),
      ]),
    ),
    suppliedData: Type.Optional(
      Type.Intersect([
        EphemerisTypeDescriptionSchema,
        Type.Any({ description: 'Supplied ephemeris data.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagsMapSchema, Type.Any({ description: 'Tags assigned to an ephemeris.' })]),
    ),
  },
  { ref: 'DescribeEphemerisResponse' },
)

export type DescribeEphemerisResponse = Static<typeof DescribeEphemerisResponseSchema>

export const GetAgentConfigurationResponseSchema = Type.Object(
  {
    agentId: Type.Optional(
      Type.Intersect([UuidSchema, Type.Any({ description: 'UUID of agent.' })]),
    ),
    taskingDocument: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Tasking document for agent.' })]),
    ),
  },
  { ref: 'GetAgentConfigurationResponse' },
)

export type GetAgentConfigurationResponse = Static<typeof GetAgentConfigurationResponseSchema>

export const ConfigTypeDataSchema = Type.Object(
  {
    antennaDownlinkConfig: Type.Optional(
      Type.Intersect([
        AntennaDownlinkConfigSchema,
        Type.Any({
          description:
            'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
        }),
      ]),
    ),
    antennaDownlinkDemodDecodeConfig: Type.Optional(
      Type.Intersect([
        AntennaDownlinkDemodDecodeConfigSchema,
        Type.Any({
          description:
            'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
        }),
      ]),
    ),
    antennaUplinkConfig: Type.Optional(
      Type.Intersect([
        AntennaUplinkConfigSchema,
        Type.Any({
          description:
            'Information about how AWS Ground Station should conﬁgure an antenna for uplink during a contact.',
        }),
      ]),
    ),
    dataflowEndpointConfig: Type.Optional(
      Type.Intersect([
        DataflowEndpointConfigSchema,
        Type.Any({ description: 'Information about the dataflow endpoint <code>Config</code>.' }),
      ]),
    ),
    s3RecordingConfig: Type.Optional(
      Type.Intersect([
        S3RecordingConfigSchema,
        Type.Any({ description: 'Information about an S3 recording <code>Config</code>.' }),
      ]),
    ),
    trackingConfig: Type.Optional(
      Type.Intersect([
        TrackingConfigSchema,
        Type.Any({
          description:
            'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile. ',
        }),
      ]),
    ),
    uplinkEchoConfig: Type.Optional(
      Type.Intersect([
        UplinkEchoConfigSchema,
        Type.Any({
          description:
            '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ConfigTypeData',
    description:
      '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
  },
)

export type ConfigTypeData = Static<typeof ConfigTypeDataSchema>

export const GetConfigResponseSchema = Type.Object(
  {
    configArn: Type.Intersect([
      ConfigArnSchema,
      Type.Any({ description: 'ARN of a <code>Config</code> ' }),
    ]),
    configData: Type.Intersect([
      ConfigTypeDataSchema,
      Type.Any({ description: 'Data elements in a <code>Config</code>.' }),
    ]),
    configId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'UUID of a <code>Config</code>.' }),
    ]),
    configType: Type.Optional(
      Type.Intersect([
        ConfigCapabilityTypeSchema,
        Type.Any({ description: 'Type of a <code>Config</code>.' }),
      ]),
    ),
    name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Name of a <code>Config</code>.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'Tags assigned to a <code>Config</code>.' }),
      ]),
    ),
  },
  { ref: 'GetConfigResponse', description: '<p/>' },
)

export type GetConfigResponse = Static<typeof GetConfigResponseSchema>

export const DataflowEndpointGroupDurationInSecondsSchema = Type.Integer({
  ref: 'DataflowEndpointGroupDurationInSeconds',
  minimum: 120,
  maximum: 480,
})

export type DataflowEndpointGroupDurationInSeconds = Static<
  typeof DataflowEndpointGroupDurationInSecondsSchema
>

export const DataflowEndpointGroupArnSchema = Type.String({ ref: 'DataflowEndpointGroupArn' })

export type DataflowEndpointGroupArn = Static<typeof DataflowEndpointGroupArnSchema>

export const EndpointDetailsListSchema = Type.Array(EndpointDetailsSchema, {
  ref: 'EndpointDetailsList',
  minItems: 0,
  maxItems: 500,
})

export type EndpointDetailsList = Static<typeof EndpointDetailsListSchema>

export const GetDataflowEndpointGroupResponseSchema = Type.Object(
  {
    contactPostPassDurationSeconds: Type.Optional(
      Type.Intersect([
        DataflowEndpointGroupDurationInSecondsSchema,
        Type.Any({
          description:
            'Amount of time, in seconds, after a contact ends that the Ground Station Dataflow Endpoint Group will be in a <code>POSTPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>POSTPASS</code> state.',
        }),
      ]),
    ),
    contactPrePassDurationSeconds: Type.Optional(
      Type.Intersect([
        DataflowEndpointGroupDurationInSecondsSchema,
        Type.Any({
          description:
            'Amount of time, in seconds, before a contact starts that the Ground Station Dataflow Endpoint Group will be in a <code>PREPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>PREPASS</code> state.',
        }),
      ]),
    ),
    dataflowEndpointGroupArn: Type.Optional(
      Type.Intersect([
        DataflowEndpointGroupArnSchema,
        Type.Any({ description: 'ARN of a dataflow endpoint group.' }),
      ]),
    ),
    dataflowEndpointGroupId: Type.Optional(
      Type.Intersect([UuidSchema, Type.Any({ description: 'UUID of a dataflow endpoint group.' })]),
    ),
    endpointsDetails: Type.Optional(
      Type.Intersect([
        EndpointDetailsListSchema,
        Type.Any({ description: 'Details of a dataflow endpoint.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'Tags assigned to a dataflow endpoint group.' }),
      ]),
    ),
  },
  { ref: 'GetDataflowEndpointGroupResponse', description: '<p/>' },
)

export type GetDataflowEndpointGroupResponse = Static<typeof GetDataflowEndpointGroupResponseSchema>

export const GetMinuteUsageResponseSchema = Type.Object(
  {
    estimatedMinutesRemaining: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Estimated number of minutes remaining for an account, specific to the month being requested.',
        }),
      ]),
    ),
    isReservedMinutesCustomer: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Returns whether or not an account has signed up for the reserved minutes pricing plan, specific to the month being requested.',
        }),
      ]),
    ),
    totalReservedMinuteAllocation: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Total number of reserved minutes allocated, specific to the month being requested.',
        }),
      ]),
    ),
    totalScheduledMinutes: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Total scheduled minutes for an account, specific to the month being requested.',
        }),
      ]),
    ),
    upcomingMinutesScheduled: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Upcoming minutes scheduled for an account, specific to the month being requested.',
        }),
      ]),
    ),
  },
  { ref: 'GetMinuteUsageResponse', description: '<p/>' },
)

export type GetMinuteUsageResponse = Static<typeof GetMinuteUsageResponseSchema>

export const DurationInSecondsSchema = Type.Integer({
  ref: 'DurationInSeconds',
  minimum: 0,
  maximum: 21600,
})

export type DurationInSeconds = Static<typeof DurationInSecondsSchema>

export const DataflowEdgeListSchema = Type.Array(DataflowEdgeSchema, {
  ref: 'DataflowEdgeList',
  minItems: 0,
  maxItems: 500,
})

export type DataflowEdgeList = Static<typeof DataflowEdgeListSchema>

export const PositiveDurationInSecondsSchema = Type.Integer({
  ref: 'PositiveDurationInSeconds',
  minimum: 1,
  maximum: 21600,
})

export type PositiveDurationInSeconds = Static<typeof PositiveDurationInSecondsSchema>

export const AWSRegionSchema = Type.String({
  ref: 'AWSRegion',
  pattern: '^[\\w-]+$',
  minLength: 1,
  maxLength: 128,
})

export type AWSRegion = Static<typeof AWSRegionSchema>

export const KmsKeySchema = Type.Object(
  {
    kmsAliasArn: Type.Optional(
      Type.Intersect([KeyAliasArnSchema, Type.Any({ description: 'KMS Alias Arn.' })]),
    ),
    kmsKeyArn: Type.Optional(
      Type.Intersect([KeyArnSchema, Type.Any({ description: 'KMS Key Arn.' })]),
    ),
  },
  { ref: 'KmsKey', description: 'AWS Key Management Service (KMS) Key.' },
)

export type KmsKey = Static<typeof KmsKeySchema>

export const GetMissionProfileResponseSchema = Type.Object(
  {
    contactPostPassDurationSeconds: Type.Optional(
      Type.Intersect([
        DurationInSecondsSchema,
        Type.Any({
          description:
            'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
        }),
      ]),
    ),
    contactPrePassDurationSeconds: Type.Optional(
      Type.Intersect([
        DurationInSecondsSchema,
        Type.Any({
          description:
            'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
        }),
      ]),
    ),
    dataflowEdges: Type.Optional(
      Type.Intersect([
        DataflowEdgeListSchema,
        Type.Any({
          description:
            'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
        }),
      ]),
    ),
    minimumViableContactDurationSeconds: Type.Optional(
      Type.Intersect([
        PositiveDurationInSecondsSchema,
        Type.Any({
          description:
            'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
        }),
      ]),
    ),
    missionProfileArn: Type.Optional(
      Type.Intersect([
        MissionProfileArnSchema,
        Type.Any({ description: 'ARN of a mission profile.' }),
      ]),
    ),
    missionProfileId: Type.Optional(
      Type.Intersect([UuidSchema, Type.Any({ description: 'UUID of a mission profile.' })]),
    ),
    name: Type.Optional(
      Type.Intersect([SafeNameSchema, Type.Any({ description: 'Name of a mission profile.' })]),
    ),
    region: Type.Optional(
      Type.Intersect([AWSRegionSchema, Type.Any({ description: 'Region of a mission profile.' })]),
    ),
    streamsKmsKey: Type.Optional(
      Type.Intersect([
        KmsKeySchema,
        Type.Any({ description: 'KMS key to use for encrypting streams.' }),
      ]),
    ),
    streamsKmsRole: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({ description: 'Role to use for encrypting streams with KMS key.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'Tags assigned to a mission profile.' }),
      ]),
    ),
    trackingConfigArn: Type.Optional(
      Type.Intersect([
        ConfigArnSchema,
        Type.Any({ description: 'ARN of a tracking <code>Config</code>.' }),
      ]),
    ),
  },
  { ref: 'GetMissionProfileResponse', description: '<p/>' },
)

export type GetMissionProfileResponse = Static<typeof GetMissionProfileResponseSchema>

export const EphemerisSourceSchema = Type.Union(
  [Type.Literal('CUSTOMER_PROVIDED'), Type.Literal('SPACE_TRACK')],
  { ref: 'EphemerisSource' },
)

export type EphemerisSource = Static<typeof EphemerisSourceSchema>

export const EphemerisMetaDataSchema = Type.Object(
  {
    ephemerisId: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({
          description:
            '<p>UUID of a customer-provided ephemeris.</p> <p>This field is not populated for default ephemerides from Space Track.</p>',
        }),
      ]),
    ),
    epoch: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The epoch of a default, ephemeris from Space Track in UTC.</p> <p>This field is not populated for customer-provided ephemerides.</p>',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        SafeNameSchema,
        Type.Any({
          description:
            '<p>A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.</p> <p>A name is only returned for customer-provider ephemerides that have a name associated.</p>',
        }),
      ]),
    ),
    source: Type.Intersect([
      EphemerisSourceSchema,
      Type.Any({
        description: 'The <code>EphemerisSource</code> that generated a given ephemeris.',
      }),
    ]),
  },
  { ref: 'EphemerisMetaData', description: 'Metadata describing a particular ephemeris.' },
)

export type EphemerisMetaData = Static<typeof EphemerisMetaDataSchema>

export const GroundStationNameSchema = Type.String({
  ref: 'GroundStationName',
  pattern: '^[ a-zA-Z0-9-._:=]{4,256}$',
  minLength: 4,
  maxLength: 500,
})

export type GroundStationName = Static<typeof GroundStationNameSchema>

export const GroundStationIdListSchema = Type.Array(GroundStationNameSchema, {
  ref: 'GroundStationIdList',
  minItems: 0,
  maxItems: 500,
})

export type GroundStationIdList = Static<typeof GroundStationIdListSchema>

export const NoradSatelliteIDSchema = Type.Integer({
  ref: 'noradSatelliteID',
  minimum: 0,
  maximum: 99999,
})

export type NoradSatelliteID = Static<typeof NoradSatelliteIDSchema>

export const GetSatelliteResponseSchema = Type.Object(
  {
    currentEphemeris: Type.Optional(
      Type.Intersect([
        EphemerisMetaDataSchema,
        Type.Any({
          description:
            'The current ephemeris being used to compute the trajectory of the satellite.',
        }),
      ]),
    ),
    groundStations: Type.Optional(
      Type.Intersect([
        GroundStationIdListSchema,
        Type.Any({
          description: 'A list of ground stations to which the satellite is on-boarded.',
        }),
      ]),
    ),
    noradSatelliteID: Type.Optional(
      Type.Intersect([
        NoradSatelliteIDSchema,
        Type.Any({ description: 'NORAD satellite ID number.' }),
      ]),
    ),
    satelliteArn: Type.Optional(
      Type.Intersect([SatelliteArnSchema, Type.Any({ description: 'ARN of a satellite.' })]),
    ),
    satelliteId: Type.Optional(
      Type.Intersect([UuidSchema, Type.Any({ description: 'UUID of a satellite.' })]),
    ),
  },
  { ref: 'GetSatelliteResponse', description: '<p/>' },
)

export type GetSatelliteResponse = Static<typeof GetSatelliteResponseSchema>

export const ConfigListItemSchema = Type.Object(
  {
    configArn: Type.Optional(
      Type.Intersect([ConfigArnSchema, Type.Any({ description: 'ARN of a <code>Config</code>.' })]),
    ),
    configId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'UUID of a <code>Config</code>.' })]),
    ),
    configType: Type.Optional(
      Type.Intersect([
        ConfigCapabilityTypeSchema,
        Type.Any({ description: 'Type of a <code>Config</code>.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Name of a <code>Config</code>.' })]),
    ),
  },
  { ref: 'ConfigListItem', description: 'An item in a list of <code>Config</code> objects.' },
)

export type ConfigListItem = Static<typeof ConfigListItemSchema>

export const ConfigListSchema = Type.Array(ConfigListItemSchema, { ref: 'ConfigList' })

export type ConfigList = Static<typeof ConfigListSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  pattern: '^[A-Za-z0-9-/+_.=]+$',
  minLength: 3,
  maxLength: 1000,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const ListConfigsResponseSchema = Type.Object(
  {
    configList: Type.Optional(
      Type.Intersect([
        ConfigListSchema,
        Type.Any({ description: 'List of <code>Config</code> items.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'Next token returned in the response of a previous <code>ListConfigs</code> call. Used to get the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListConfigsResponse', description: '<p/>' },
)

export type ListConfigsResponse = Static<typeof ListConfigsResponseSchema>

export const ContactDataSchema = Type.Object(
  {
    contactId: Type.Optional(
      Type.Intersect([UuidSchema, Type.Any({ description: 'UUID of a contact.' })]),
    ),
    contactStatus: Type.Optional(
      Type.Intersect([ContactStatusSchema, Type.Any({ description: 'Status of a contact.' })]),
    ),
    endTime: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: 'End time of a contact in UTC.' })]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Error message of a contact.' })]),
    ),
    groundStation: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Name of a ground station.' })]),
    ),
    maximumElevation: Type.Optional(
      Type.Intersect([
        ElevationSchema,
        Type.Any({ description: 'Maximum elevation angle of a contact.' }),
      ]),
    ),
    missionProfileArn: Type.Optional(
      Type.Intersect([
        MissionProfileArnSchema,
        Type.Any({ description: 'ARN of a mission profile.' }),
      ]),
    ),
    postPassEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
        }),
      ]),
    ),
    prePassStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
        }),
      ]),
    ),
    region: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Region of a contact.' })]),
    ),
    satelliteArn: Type.Optional(
      Type.Intersect([SatelliteArnSchema, Type.Any({ description: 'ARN of a satellite.' })]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Start time of a contact in UTC.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagsMapSchema, Type.Any({ description: 'Tags assigned to a contact.' })]),
    ),
  },
  { ref: 'ContactData', description: 'Data describing a contact.' },
)

export type ContactData = Static<typeof ContactDataSchema>

export const ContactListSchema = Type.Array(ContactDataSchema, { ref: 'ContactList' })

export type ContactList = Static<typeof ContactListSchema>

export const ListContactsResponseSchema = Type.Object(
  {
    contactList: Type.Optional(
      Type.Intersect([ContactListSchema, Type.Any({ description: 'List of contacts.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'Next token returned in the response of a previous <code>ListContacts</code> call. Used to get the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListContactsResponse', description: '<p/>' },
)

export type ListContactsResponse = Static<typeof ListContactsResponseSchema>

export const DataflowEndpointListItemSchema = Type.Object(
  {
    dataflowEndpointGroupArn: Type.Optional(
      Type.Intersect([
        DataflowEndpointGroupArnSchema,
        Type.Any({ description: 'ARN of a dataflow endpoint group.' }),
      ]),
    ),
    dataflowEndpointGroupId: Type.Optional(
      Type.Intersect([UuidSchema, Type.Any({ description: 'UUID of a dataflow endpoint group.' })]),
    ),
  },
  {
    ref: 'DataflowEndpointListItem',
    description: 'Item in a list of <code>DataflowEndpoint</code> groups.',
  },
)

export type DataflowEndpointListItem = Static<typeof DataflowEndpointListItemSchema>

export const DataflowEndpointGroupListSchema = Type.Array(DataflowEndpointListItemSchema, {
  ref: 'DataflowEndpointGroupList',
})

export type DataflowEndpointGroupList = Static<typeof DataflowEndpointGroupListSchema>

export const ListDataflowEndpointGroupsResponseSchema = Type.Object(
  {
    dataflowEndpointGroupList: Type.Optional(
      Type.Intersect([
        DataflowEndpointGroupListSchema,
        Type.Any({ description: 'A list of dataflow endpoint groups.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'Next token returned in the response of a previous <code>ListDataflowEndpointGroups</code> call. Used to get the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListDataflowEndpointGroupsResponse', description: '<p/>' },
)

export type ListDataflowEndpointGroupsResponse = Static<
  typeof ListDataflowEndpointGroupsResponseSchema
>

export const EphemerisItemSchema = Type.Object(
  {
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the ephemeris was uploaded in UTC.' }),
      ]),
    ),
    enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether or not the ephemeris is enabled.' }),
      ]),
    ),
    ephemerisId: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({ description: 'The AWS Ground Station ephemeris ID.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        SafeNameSchema,
        Type.Any({
          description:
            'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
        }),
      ]),
    ),
    priority: Type.Optional(
      Type.Intersect([
        EphemerisPrioritySchema,
        Type.Any({
          description:
            '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
        }),
      ]),
    ),
    sourceS3Object: Type.Optional(
      Type.Intersect([
        S3ObjectSchema,
        Type.Any({ description: 'Source S3 object used for the ephemeris.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        EphemerisStatusSchema,
        Type.Any({ description: 'The status of the ephemeris.' }),
      ]),
    ),
  },
  { ref: 'EphemerisItem', description: 'Ephemeris item.' },
)

export type EphemerisItem = Static<typeof EphemerisItemSchema>

export const EphemeridesListSchema = Type.Array(EphemerisItemSchema, {
  ref: 'EphemeridesList',
  minItems: 1,
  maxItems: 500,
})

export type EphemeridesList = Static<typeof EphemeridesListSchema>

export const ListEphemeridesResponseSchema = Type.Object(
  {
    ephemerides: Type.Optional(
      Type.Intersect([EphemeridesListSchema, Type.Any({ description: 'List of ephemerides.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([PaginationTokenSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'ListEphemeridesResponse' },
)

export type ListEphemeridesResponse = Static<typeof ListEphemeridesResponseSchema>

export const GroundStationDataSchema = Type.Object(
  {
    groundStationId: Type.Optional(
      Type.Intersect([
        GroundStationNameSchema,
        Type.Any({ description: 'UUID of a ground station.' }),
      ]),
    ),
    groundStationName: Type.Optional(
      Type.Intersect([
        GroundStationNameSchema,
        Type.Any({ description: 'Name of a ground station.' }),
      ]),
    ),
    region: Type.Optional(
      Type.Intersect([AWSRegionSchema, Type.Any({ description: 'Ground station Region.' })]),
    ),
  },
  { ref: 'GroundStationData', description: 'Information about the ground station data.' },
)

export type GroundStationData = Static<typeof GroundStationDataSchema>

export const GroundStationListSchema = Type.Array(GroundStationDataSchema, {
  ref: 'GroundStationList',
})

export type GroundStationList = Static<typeof GroundStationListSchema>

export const ListGroundStationsResponseSchema = Type.Object(
  {
    groundStationList: Type.Optional(
      Type.Intersect([
        GroundStationListSchema,
        Type.Any({ description: 'List of ground stations.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'Next token that can be supplied in the next call to get the next page of ground stations.',
        }),
      ]),
    ),
  },
  { ref: 'ListGroundStationsResponse', description: '<p/>' },
)

export type ListGroundStationsResponse = Static<typeof ListGroundStationsResponseSchema>

export const MissionProfileListItemSchema = Type.Object(
  {
    missionProfileArn: Type.Optional(
      Type.Intersect([
        MissionProfileArnSchema,
        Type.Any({ description: 'ARN of a mission profile.' }),
      ]),
    ),
    missionProfileId: Type.Optional(
      Type.Intersect([UuidSchema, Type.Any({ description: 'UUID of a mission profile.' })]),
    ),
    name: Type.Optional(
      Type.Intersect([SafeNameSchema, Type.Any({ description: 'Name of a mission profile.' })]),
    ),
    region: Type.Optional(
      Type.Intersect([AWSRegionSchema, Type.Any({ description: 'Region of a mission profile.' })]),
    ),
  },
  { ref: 'MissionProfileListItem', description: 'Item in a list of mission profiles.' },
)

export type MissionProfileListItem = Static<typeof MissionProfileListItemSchema>

export const MissionProfileListSchema = Type.Array(MissionProfileListItemSchema, {
  ref: 'MissionProfileList',
})

export type MissionProfileList = Static<typeof MissionProfileListSchema>

export const ListMissionProfilesResponseSchema = Type.Object(
  {
    missionProfileList: Type.Optional(
      Type.Intersect([
        MissionProfileListSchema,
        Type.Any({ description: 'List of mission profiles.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'Next token returned in the response of a previous <code>ListMissionProfiles</code> call. Used to get the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListMissionProfilesResponse', description: '<p/>' },
)

export type ListMissionProfilesResponse = Static<typeof ListMissionProfilesResponseSchema>

export const SatelliteListItemSchema = Type.Object(
  {
    currentEphemeris: Type.Optional(
      Type.Intersect([
        EphemerisMetaDataSchema,
        Type.Any({
          description:
            'The current ephemeris being used to compute the trajectory of the satellite.',
        }),
      ]),
    ),
    groundStations: Type.Optional(
      Type.Intersect([
        GroundStationIdListSchema,
        Type.Any({
          description: 'A list of ground stations to which the satellite is on-boarded.',
        }),
      ]),
    ),
    noradSatelliteID: Type.Optional(
      Type.Intersect([
        NoradSatelliteIDSchema,
        Type.Any({ description: 'NORAD satellite ID number.' }),
      ]),
    ),
    satelliteArn: Type.Optional(
      Type.Intersect([SatelliteArnSchema, Type.Any({ description: 'ARN of a satellite.' })]),
    ),
    satelliteId: Type.Optional(
      Type.Intersect([UuidSchema, Type.Any({ description: 'UUID of a satellite.' })]),
    ),
  },
  { ref: 'SatelliteListItem', description: 'Item in a list of satellites.' },
)

export type SatelliteListItem = Static<typeof SatelliteListItemSchema>

export const SatelliteListSchema = Type.Array(SatelliteListItemSchema, { ref: 'SatelliteList' })

export type SatelliteList = Static<typeof SatelliteListSchema>

export const ListSatellitesResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'Next token that can be supplied in the next call to get the next page of satellites.',
        }),
      ]),
    ),
    satellites: Type.Optional(
      Type.Intersect([SatelliteListSchema, Type.Any({ description: 'List of satellites.' })]),
    ),
  },
  { ref: 'ListSatellitesResponse', description: '<p/>' },
)

export type ListSatellitesResponse = Static<typeof ListSatellitesResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([TagsMapSchema, Type.Any({ description: 'Tags assigned to a resource.' })]),
    ),
  },
  { ref: 'ListTagsForResourceResponse', description: '<p/>' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const RegisterAgentResponseSchema = Type.Object(
  {
    agentId: Type.Optional(
      Type.Intersect([UuidSchema, Type.Any({ description: 'UUID of registered agent.' })]),
    ),
  },
  { ref: 'RegisterAgentResponse' },
)

export type RegisterAgentResponse = Static<typeof RegisterAgentResponseSchema>

export const AgentCpuCoresListSchema = Type.Array(IntegerSchema, {
  ref: 'AgentCpuCoresList',
  minItems: 0,
  maxItems: 256,
})

export type AgentCpuCoresList = Static<typeof AgentCpuCoresListSchema>

export const VersionStringSchema = Type.String({
  ref: 'VersionString',
  pattern: '^(0|[1-9]\\d*)(\\.(0|[1-9]\\d*))*$',
  minLength: 1,
  maxLength: 64,
})

export type VersionString = Static<typeof VersionStringSchema>

export const ComponentTypeStringSchema = Type.String({
  ref: 'ComponentTypeString',
  pattern: '^[a-zA-Z0-9_]{1,64}$',
})

export type ComponentTypeString = Static<typeof ComponentTypeStringSchema>

export const VersionStringListSchema = Type.Array(VersionStringSchema, {
  ref: 'VersionStringList',
  minItems: 1,
  maxItems: 20,
})

export type VersionStringList = Static<typeof VersionStringListSchema>

export const ComponentVersionSchema = Type.Object(
  {
    componentType: Type.Intersect([
      ComponentTypeStringSchema,
      Type.Any({ description: 'Component type.' }),
    ]),
    versions: Type.Intersect([
      VersionStringListSchema,
      Type.Any({ description: 'List of versions.' }),
    ]),
  },
  { ref: 'ComponentVersion', description: 'Version information for agent components.' },
)

export type ComponentVersion = Static<typeof ComponentVersionSchema>

export const ComponentVersionListSchema = Type.Array(ComponentVersionSchema, {
  ref: 'ComponentVersionList',
  minItems: 1,
  maxItems: 20,
})

export type ComponentVersionList = Static<typeof ComponentVersionListSchema>

export const InstanceIdSchema = Type.String({
  ref: 'InstanceId',
  pattern: '^[a-z0-9-]{10,64}$',
  minLength: 10,
  maxLength: 64,
})

export type InstanceId = Static<typeof InstanceIdSchema>

export const InstanceTypeSchema = Type.String({
  ref: 'InstanceType',
  pattern: '^[a-z0-9.-]{1,64}$',
  minLength: 1,
  maxLength: 64,
})

export type InstanceType = Static<typeof InstanceTypeSchema>

export const CapabilityArnSchema = Type.String({ ref: 'CapabilityArn' })

export type CapabilityArn = Static<typeof CapabilityArnSchema>

export const CapabilityArnListSchema = Type.Array(CapabilityArnSchema, {
  ref: 'CapabilityArnList',
  minItems: 1,
  maxItems: 20,
})

export type CapabilityArnList = Static<typeof CapabilityArnListSchema>

export const IpAddressListSchema = Type.Array(IpV4AddressSchema, {
  ref: 'IpAddressList',
  minItems: 1,
  maxItems: 20,
})

export type IpAddressList = Static<typeof IpAddressListSchema>

export const TagResourceResponseSchema = Type.Object(
  {},
  { ref: 'TagResourceResponse', description: '<p/>' },
)

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object(
  {},
  { ref: 'UntagResourceResponse', description: '<p/>' },
)

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const UpdateAgentStatusResponseSchema = Type.Object(
  { agentId: Type.Intersect([UuidSchema, Type.Any({ description: 'UUID of updated agent.' })]) },
  { ref: 'UpdateAgentStatusResponse' },
)

export type UpdateAgentStatusResponse = Static<typeof UpdateAgentStatusResponseSchema>

export const SignatureMapSchema = Type.Record(Type.String(), BooleanSchema, { ref: 'SignatureMap' })

export type SignatureMap = Static<typeof SignatureMapSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const ComponentStatusDataSchema = Type.Object(
  {
    bytesReceived: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'Bytes received by the component.' })]),
    ),
    bytesSent: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'Bytes sent by the component.' })]),
    ),
    capabilityArn: Type.Intersect([
      CapabilityArnSchema,
      Type.Any({ description: 'Capability ARN of the component.' }),
    ]),
    componentType: Type.Intersect([
      ComponentTypeStringSchema,
      Type.Any({ description: 'The Component type.' }),
    ]),
    dataflowId: Type.Intersect([
      UuidSchema,
      Type.Any({ description: 'Dataflow UUID associated with the component.' }),
    ]),
    packetsDropped: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'Packets dropped by component.' })]),
    ),
    status: Type.Intersect([AgentStatusSchema, Type.Any({ description: 'Component status.' })]),
  },
  { ref: 'ComponentStatusData', description: 'Data on the status of agent components.' },
)

export type ComponentStatusData = Static<typeof ComponentStatusDataSchema>

export const AgentDetailsSchema = Type.Object(
  {
    agentCpuCores: Type.Optional(
      Type.Intersect([
        AgentCpuCoresListSchema,
        Type.Any({ description: 'List of CPU cores reserved for the agent.' }),
      ]),
    ),
    agentVersion: Type.Intersect([
      VersionStringSchema,
      Type.Any({ description: 'Current agent version.' }),
    ]),
    componentVersions: Type.Intersect([
      ComponentVersionListSchema,
      Type.Any({ description: 'List of versions being used by agent components.' }),
    ]),
    instanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({ description: 'ID of EC2 instance agent is running on.' }),
    ]),
    instanceType: Type.Intersect([
      InstanceTypeSchema,
      Type.Any({ description: 'Type of EC2 instance agent is running on.' }),
    ]),
    reservedCpuCores: Type.Optional(
      Type.Intersect([
        AgentCpuCoresListSchema,
        Type.Any({
          description:
            '<note> <p>This field should not be used. Use agentCpuCores instead.</p> </note> <p>List of CPU cores reserved for processes other than the agent running on the EC2 instance.</p>',
        }),
      ]),
    ),
  },
  { ref: 'AgentDetails', description: 'Detailed information about the agent.' },
)

export type AgentDetails = Static<typeof AgentDetailsSchema>

export const AggregateStatusSchema = Type.Object(
  {
    signatureMap: Type.Optional(
      Type.Intersect([
        SignatureMapSchema,
        Type.Any({ description: 'Sparse map of failure signatures.' }),
      ]),
    ),
    status: Type.Intersect([AgentStatusSchema, Type.Any({ description: 'Aggregate status.' })]),
  },
  { ref: 'AggregateStatus', description: 'Aggregate status of Agent components.' },
)

export type AggregateStatus = Static<typeof AggregateStatusSchema>

export const AnyArnSchema = Type.String({
  ref: 'AnyArn',
  pattern: '^(arn:aws:)[\\s\\S]{0,1024}$',
  minLength: 5,
  maxLength: 1024,
})

export type AnyArn = Static<typeof AnyArnSchema>

export const CancelContactRequestSchema = Type.Object(
  {},
  { ref: 'CancelContactRequest', description: '<p/>' },
)

export type CancelContactRequest = Static<typeof CancelContactRequestSchema>

export const ComponentStatusListSchema = Type.Array(ComponentStatusDataSchema, {
  ref: 'ComponentStatusList',
  minItems: 0,
  maxItems: 20,
})

export type ComponentStatusList = Static<typeof ComponentStatusListSchema>

export const CreateConfigRequestSchema = Type.Object(
  {
    configData: Type.Intersect([
      ConfigTypeDataSchema,
      Type.Any({ description: 'Parameters of a <code>Config</code>.' }),
    ]),
    name: Type.Intersect([
      SafeNameSchema,
      Type.Any({ description: 'Name of a <code>Config</code>.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'Tags assigned to a <code>Config</code>.' }),
      ]),
    ),
  },
  { ref: 'CreateConfigRequest', description: '<p/>' },
)

export type CreateConfigRequest = Static<typeof CreateConfigRequestSchema>

export const CreateDataflowEndpointGroupRequestSchema = Type.Object(
  {
    contactPostPassDurationSeconds: Type.Optional(
      Type.Intersect([
        DataflowEndpointGroupDurationInSecondsSchema,
        Type.Any({
          description:
            'Amount of time, in seconds, after a contact ends that the Ground Station Dataflow Endpoint Group will be in a <code>POSTPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>POSTPASS</code> state.',
        }),
      ]),
    ),
    contactPrePassDurationSeconds: Type.Optional(
      Type.Intersect([
        DataflowEndpointGroupDurationInSecondsSchema,
        Type.Any({
          description:
            'Amount of time, in seconds, before a contact starts that the Ground Station Dataflow Endpoint Group will be in a <code>PREPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>PREPASS</code> state.',
        }),
      ]),
    ),
    endpointDetails: Type.Intersect([
      EndpointDetailsListSchema,
      Type.Any({
        description: 'Endpoint details of each endpoint in the dataflow endpoint group.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'Tags of a dataflow endpoint group.' }),
      ]),
    ),
  },
  { ref: 'CreateDataflowEndpointGroupRequest', description: '<p/>' },
)

export type CreateDataflowEndpointGroupRequest = Static<
  typeof CreateDataflowEndpointGroupRequestSchema
>

export const EphemerisDataSchema = Type.Object(
  { oem: Type.Optional(OEMEphemerisSchema), tle: Type.Optional(TLEEphemerisSchema) },
  { ref: 'EphemerisData', description: 'Ephemeris data.' },
)

export type EphemerisData = Static<typeof EphemerisDataSchema>

export const CustomerEphemerisPrioritySchema = Type.Integer({
  ref: 'CustomerEphemerisPriority',
  minimum: 1,
  maximum: 99999,
})

export type CustomerEphemerisPriority = Static<typeof CustomerEphemerisPrioritySchema>

export const CreateEphemerisRequestSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Whether to set the ephemeris status to <code>ENABLED</code> after validation.</p> <p>Setting this to false will set the ephemeris status to <code>DISABLED</code> after validation.</p>',
        }),
      ]),
    ),
    ephemeris: Type.Optional(
      Type.Intersect([EphemerisDataSchema, Type.Any({ description: 'Ephemeris data.' })]),
    ),
    expirationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'An overall expiration time for the ephemeris in UTC, after which it will become <code>EXPIRED</code>.',
        }),
      ]),
    ),
    kmsKeyArn: Type.Optional(
      Type.Intersect([
        KeyArnSchema,
        Type.Any({
          description: 'The ARN of a KMS key used to encrypt the ephemeris in Ground Station.',
        }),
      ]),
    ),
    name: Type.Intersect([
      SafeNameSchema,
      Type.Any({
        description:
          'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
      }),
    ]),
    priority: Type.Optional(
      Type.Intersect([
        CustomerEphemerisPrioritySchema,
        Type.Any({
          description:
            '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
        }),
      ]),
    ),
    satelliteId: Type.Intersect([
      UuidSchema,
      Type.Any({ description: 'AWS Ground Station satellite ID for this ephemeris.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([TagsMapSchema, Type.Any({ description: 'Tags assigned to an ephemeris.' })]),
    ),
  },
  { ref: 'CreateEphemerisRequest' },
)

export type CreateEphemerisRequest = Static<typeof CreateEphemerisRequestSchema>

export const CreateMissionProfileRequestSchema = Type.Object(
  {
    contactPostPassDurationSeconds: Type.Optional(
      Type.Intersect([
        DurationInSecondsSchema,
        Type.Any({
          description:
            'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
        }),
      ]),
    ),
    contactPrePassDurationSeconds: Type.Optional(
      Type.Intersect([
        DurationInSecondsSchema,
        Type.Any({
          description:
            'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
        }),
      ]),
    ),
    dataflowEdges: Type.Intersect([
      DataflowEdgeListSchema,
      Type.Any({
        description:
          'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
      }),
    ]),
    minimumViableContactDurationSeconds: Type.Intersect([
      PositiveDurationInSecondsSchema,
      Type.Any({
        description:
          'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
      }),
    ]),
    name: Type.Intersect([SafeNameSchema, Type.Any({ description: 'Name of a mission profile.' })]),
    streamsKmsKey: Type.Optional(
      Type.Intersect([
        KmsKeySchema,
        Type.Any({ description: 'KMS key to use for encrypting streams.' }),
      ]),
    ),
    streamsKmsRole: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({ description: 'Role to use for encrypting streams with KMS key.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'Tags assigned to a mission profile.' }),
      ]),
    ),
    trackingConfigArn: Type.Intersect([
      ConfigArnSchema,
      Type.Any({ description: 'ARN of a tracking <code>Config</code>.' }),
    ]),
  },
  { ref: 'CreateMissionProfileRequest', description: '<p/>' },
)

export type CreateMissionProfileRequest = Static<typeof CreateMissionProfileRequestSchema>

export const DeleteConfigRequestSchema = Type.Object(
  {},
  { ref: 'DeleteConfigRequest', description: '<p/>' },
)

export type DeleteConfigRequest = Static<typeof DeleteConfigRequestSchema>

export const DeleteDataflowEndpointGroupRequestSchema = Type.Object(
  {},
  { ref: 'DeleteDataflowEndpointGroupRequest', description: '<p/>' },
)

export type DeleteDataflowEndpointGroupRequest = Static<
  typeof DeleteDataflowEndpointGroupRequestSchema
>

export const DeleteEphemerisRequestSchema = Type.Object({}, { ref: 'DeleteEphemerisRequest' })

export type DeleteEphemerisRequest = Static<typeof DeleteEphemerisRequestSchema>

export const DeleteMissionProfileRequestSchema = Type.Object(
  {},
  { ref: 'DeleteMissionProfileRequest', description: '<p/>' },
)

export type DeleteMissionProfileRequest = Static<typeof DeleteMissionProfileRequestSchema>

export const DescribeContactRequestSchema = Type.Object(
  {},
  { ref: 'DescribeContactRequest', description: '<p/>' },
)

export type DescribeContactRequest = Static<typeof DescribeContactRequestSchema>

export const DescribeEphemerisRequestSchema = Type.Object({}, { ref: 'DescribeEphemerisRequest' })

export type DescribeEphemerisRequest = Static<typeof DescribeEphemerisRequestSchema>

export const DiscoveryDataSchema = Type.Object(
  {
    capabilityArns: Type.Intersect([
      CapabilityArnListSchema,
      Type.Any({ description: 'List of capabilities to associate with agent.' }),
    ]),
    privateIpAddresses: Type.Intersect([
      IpAddressListSchema,
      Type.Any({ description: 'List of private IP addresses to associate with agent.' }),
    ]),
    publicIpAddresses: Type.Intersect([
      IpAddressListSchema,
      Type.Any({ description: 'List of public IP addresses to associate with agent.' }),
    ]),
  },
  { ref: 'DiscoveryData', description: 'Data for agent discovery.' },
)

export type DiscoveryData = Static<typeof DiscoveryDataSchema>

export const EphemerisStatusListSchema = Type.Array(EphemerisStatusSchema, {
  ref: 'EphemerisStatusList',
  minItems: 0,
  maxItems: 500,
})

export type EphemerisStatusList = Static<typeof EphemerisStatusListSchema>

export const GetAgentConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetAgentConfigurationRequest' },
)

export type GetAgentConfigurationRequest = Static<typeof GetAgentConfigurationRequestSchema>

export const GetConfigRequestSchema = Type.Object(
  {},
  { ref: 'GetConfigRequest', description: '<p/>' },
)

export type GetConfigRequest = Static<typeof GetConfigRequestSchema>

export const GetDataflowEndpointGroupRequestSchema = Type.Object(
  {},
  { ref: 'GetDataflowEndpointGroupRequest', description: '<p/>' },
)

export type GetDataflowEndpointGroupRequest = Static<typeof GetDataflowEndpointGroupRequestSchema>

export const MonthSchema = Type.Integer({ ref: 'Month', minimum: 1, maximum: 12 })

export type Month = Static<typeof MonthSchema>

export const YearSchema = Type.Integer({ ref: 'Year', minimum: 2018, maximum: 3000 })

export type Year = Static<typeof YearSchema>

export const GetMinuteUsageRequestSchema = Type.Object(
  {
    month: Type.Intersect([
      MonthSchema,
      Type.Any({ description: 'The month being requested, with a value of 1-12.' }),
    ]),
    year: Type.Intersect([
      YearSchema,
      Type.Any({ description: 'The year being requested, in the format of YYYY.' }),
    ]),
  },
  { ref: 'GetMinuteUsageRequest', description: '<p/>' },
)

export type GetMinuteUsageRequest = Static<typeof GetMinuteUsageRequestSchema>

export const GetMissionProfileRequestSchema = Type.Object(
  {},
  { ref: 'GetMissionProfileRequest', description: '<p/>' },
)

export type GetMissionProfileRequest = Static<typeof GetMissionProfileRequestSchema>

export const GetSatelliteRequestSchema = Type.Object(
  {},
  { ref: 'GetSatelliteRequest', description: '<p/>' },
)

export type GetSatelliteRequest = Static<typeof GetSatelliteRequestSchema>

export const PaginationMaxResultsSchema = Type.Integer({
  ref: 'PaginationMaxResults',
  minimum: 0,
  maximum: 100,
})

export type PaginationMaxResults = Static<typeof PaginationMaxResultsSchema>

export const ListConfigsRequestSchema = Type.Object(
  {},
  { ref: 'ListConfigsRequest', description: '<p/>' },
)

export type ListConfigsRequest = Static<typeof ListConfigsRequestSchema>

export const StatusListSchema = Type.Array(ContactStatusSchema, {
  ref: 'StatusList',
  minItems: 0,
  maxItems: 500,
})

export type StatusList = Static<typeof StatusListSchema>

export const ListContactsRequestSchema = Type.Object(
  {
    endTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'End time of a contact in UTC.' }),
    ]),
    groundStation: Type.Optional(
      Type.Intersect([
        GroundStationNameSchema,
        Type.Any({ description: 'Name of a ground station.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        PaginationMaxResultsSchema,
        Type.Any({ description: 'Maximum number of contacts returned.' }),
      ]),
    ),
    missionProfileArn: Type.Optional(
      Type.Intersect([
        MissionProfileArnSchema,
        Type.Any({ description: 'ARN of a mission profile.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'Next token returned in the request of a previous <code>ListContacts</code> call. Used to get the next page of results.',
        }),
      ]),
    ),
    satelliteArn: Type.Optional(
      Type.Intersect([SatelliteArnSchema, Type.Any({ description: 'ARN of a satellite.' })]),
    ),
    startTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'Start time of a contact in UTC.' }),
    ]),
    statusList: Type.Intersect([
      StatusListSchema,
      Type.Any({ description: 'Status of a contact reservation.' }),
    ]),
  },
  { ref: 'ListContactsRequest', description: '<p/>' },
)

export type ListContactsRequest = Static<typeof ListContactsRequestSchema>

export const ListDataflowEndpointGroupsRequestSchema = Type.Object(
  {},
  { ref: 'ListDataflowEndpointGroupsRequest', description: '<p/>' },
)

export type ListDataflowEndpointGroupsRequest = Static<
  typeof ListDataflowEndpointGroupsRequestSchema
>

export const ListEphemeridesRequestSchema = Type.Object(
  {
    endTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The end time to list in UTC. The operation will return an ephemeris if its expiration time is within the time range defined by the <code>startTime</code> and <code>endTime</code>.',
      }),
    ]),
    satelliteId: Type.Intersect([
      UuidSchema,
      Type.Any({ description: 'The AWS Ground Station satellite ID to list ephemeris for.' }),
    ]),
    startTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The start time to list in UTC. The operation will return an ephemeris if its expiration time is within the time range defined by the <code>startTime</code> and <code>endTime</code>.',
      }),
    ]),
    statusList: Type.Optional(
      Type.Intersect([
        EphemerisStatusListSchema,
        Type.Any({ description: 'The list of ephemeris status to return.' }),
      ]),
    ),
  },
  { ref: 'ListEphemeridesRequest' },
)

export type ListEphemeridesRequest = Static<typeof ListEphemeridesRequestSchema>

export const ListGroundStationsRequestSchema = Type.Object(
  {},
  { ref: 'ListGroundStationsRequest', description: '<p/>' },
)

export type ListGroundStationsRequest = Static<typeof ListGroundStationsRequestSchema>

export const ListMissionProfilesRequestSchema = Type.Object(
  {},
  { ref: 'ListMissionProfilesRequest', description: '<p/>' },
)

export type ListMissionProfilesRequest = Static<typeof ListMissionProfilesRequestSchema>

export const ListSatellitesRequestSchema = Type.Object(
  {},
  { ref: 'ListSatellitesRequest', description: '<p/>' },
)

export type ListSatellitesRequest = Static<typeof ListSatellitesRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest', description: '<p/>' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const RegisterAgentRequestSchema = Type.Object(
  {
    agentDetails: Type.Intersect([
      AgentDetailsSchema,
      Type.Any({ description: 'Detailed information about the agent being registered.' }),
    ]),
    discoveryData: Type.Intersect([
      DiscoveryDataSchema,
      Type.Any({
        description: 'Data for associating an agent with the capabilities it is managing.',
      }),
    ]),
  },
  { ref: 'RegisterAgentRequest' },
)

export type RegisterAgentRequest = Static<typeof RegisterAgentRequestSchema>

export const ReserveContactRequestSchema = Type.Object(
  {
    endTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'End time of a contact in UTC.' }),
    ]),
    groundStation: Type.Intersect([
      GroundStationNameSchema,
      Type.Any({ description: 'Name of a ground station.' }),
    ]),
    missionProfileArn: Type.Intersect([
      MissionProfileArnSchema,
      Type.Any({ description: 'ARN of a mission profile.' }),
    ]),
    satelliteArn: Type.Intersect([
      SatelliteArnSchema,
      Type.Any({ description: 'ARN of a satellite' }),
    ]),
    startTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'Start time of a contact in UTC.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([TagsMapSchema, Type.Any({ description: 'Tags assigned to a contact.' })]),
    ),
  },
  { ref: 'ReserveContactRequest', description: '<p/>' },
)

export type ReserveContactRequest = Static<typeof ReserveContactRequestSchema>

export const TagKeysSchema = Type.Array(UnboundedStringSchema, {
  ref: 'TagKeys',
  minItems: 0,
  maxItems: 500,
})

export type TagKeys = Static<typeof TagKeysSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagsMapSchema,
      Type.Any({ description: 'Tags assigned to a resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest', description: '<p/>' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object(
  {},
  { ref: 'UntagResourceRequest', description: '<p/>' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAgentStatusRequestSchema = Type.Object(
  {
    aggregateStatus: Type.Intersect([
      AggregateStatusSchema,
      Type.Any({ description: 'Aggregate status for agent.' }),
    ]),
    componentStatuses: Type.Intersect([
      ComponentStatusListSchema,
      Type.Any({ description: 'List of component statuses for agent.' }),
    ]),
    taskId: Type.Intersect([UuidSchema, Type.Any({ description: 'GUID of agent task.' })]),
  },
  { ref: 'UpdateAgentStatusRequest' },
)

export type UpdateAgentStatusRequest = Static<typeof UpdateAgentStatusRequestSchema>

export const UpdateConfigRequestSchema = Type.Object(
  {
    configData: Type.Intersect([
      ConfigTypeDataSchema,
      Type.Any({ description: 'Parameters of a <code>Config</code>.' }),
    ]),
    name: Type.Intersect([
      SafeNameSchema,
      Type.Any({ description: 'Name of a <code>Config</code>.' }),
    ]),
  },
  { ref: 'UpdateConfigRequest', description: '<p/>' },
)

export type UpdateConfigRequest = Static<typeof UpdateConfigRequestSchema>

export const UpdateEphemerisRequestSchema = Type.Object(
  {
    enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Whether the ephemeris is enabled or not. Changing this value will not require the ephemeris to be re-validated.',
      }),
    ]),
    name: Type.Optional(
      Type.Intersect([
        SafeNameSchema,
        Type.Any({
          description:
            'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
        }),
      ]),
    ),
    priority: Type.Optional(
      Type.Intersect([
        EphemerisPrioritySchema,
        Type.Any({
          description:
            '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateEphemerisRequest' },
)

export type UpdateEphemerisRequest = Static<typeof UpdateEphemerisRequestSchema>

export const UpdateMissionProfileRequestSchema = Type.Object(
  {
    contactPostPassDurationSeconds: Type.Optional(
      Type.Intersect([
        DurationInSecondsSchema,
        Type.Any({
          description:
            'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
        }),
      ]),
    ),
    contactPrePassDurationSeconds: Type.Optional(
      Type.Intersect([
        DurationInSecondsSchema,
        Type.Any({
          description:
            'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
        }),
      ]),
    ),
    dataflowEdges: Type.Optional(
      Type.Intersect([
        DataflowEdgeListSchema,
        Type.Any({
          description:
            'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
        }),
      ]),
    ),
    minimumViableContactDurationSeconds: Type.Optional(
      Type.Intersect([
        PositiveDurationInSecondsSchema,
        Type.Any({
          description:
            'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([SafeNameSchema, Type.Any({ description: 'Name of a mission profile.' })]),
    ),
    streamsKmsKey: Type.Optional(
      Type.Intersect([
        KmsKeySchema,
        Type.Any({ description: 'KMS key to use for encrypting streams.' }),
      ]),
    ),
    streamsKmsRole: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({ description: 'Role to use for encrypting streams with KMS key.' }),
      ]),
    ),
    trackingConfigArn: Type.Optional(
      Type.Intersect([
        ConfigArnSchema,
        Type.Any({ description: 'ARN of a tracking <code>Config</code>.' }),
      ]),
    ),
  },
  { ref: 'UpdateMissionProfileRequest', description: '<p/>' },
)

export type UpdateMissionProfileRequest = Static<typeof UpdateMissionProfileRequestSchema>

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
