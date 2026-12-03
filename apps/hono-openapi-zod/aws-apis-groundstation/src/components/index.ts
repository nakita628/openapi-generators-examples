import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const UuidSchema = z
  .string()
  .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
  .min(1)
  .max(128)
  .meta({ ref: 'Uuid' })

export type Uuid = z.infer<typeof UuidSchema>

export const ContactIdResponseSchema = z
  .object({
    contactId: z
      .intersection(UuidSchema, z.any().meta({ description: 'UUID of a contact.' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'ContactIdResponse' })

export type ContactIdResponse = z.infer<typeof ContactIdResponseSchema>

export const InvalidParameterExceptionSchema = z.any().meta({ ref: 'InvalidParameterException' })

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const DependencyExceptionSchema = z.any().meta({ ref: 'DependencyException' })

export type DependencyException = z.infer<typeof DependencyExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ConfigArnSchema = z.string().meta({ ref: 'ConfigArn' })

export type ConfigArn = z.infer<typeof ConfigArnSchema>

export const StringSchema = z.string().meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const ConfigCapabilityTypeSchema = z
  .enum([
    'antenna-downlink',
    'antenna-downlink-demod-decode',
    'antenna-uplink',
    'dataflow-endpoint',
    'tracking',
    'uplink-echo',
    's3-recording',
  ])
  .meta({ ref: 'ConfigCapabilityType' })

export type ConfigCapabilityType = z.infer<typeof ConfigCapabilityTypeSchema>

export const ConfigIdResponseSchema = z
  .object({
    configArn: z
      .intersection(ConfigArnSchema, z.any().meta({ description: 'ARN of a <code>Config</code>.' }))
      .exactOptional(),
    configId: z
      .intersection(StringSchema, z.any().meta({ description: 'UUID of a <code>Config</code>.' }))
      .exactOptional(),
    configType: z
      .intersection(
        ConfigCapabilityTypeSchema,
        z.any().meta({ description: 'Type of a <code>Config</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'ConfigIdResponse' })

export type ConfigIdResponse = z.infer<typeof ConfigIdResponseSchema>

export const BandwidthUnitsSchema = z.enum(['GHz', 'MHz', 'kHz']).meta({ ref: 'BandwidthUnits' })

export type BandwidthUnits = z.infer<typeof BandwidthUnitsSchema>

export const DoubleSchema = z.number().meta({ ref: 'Double' })

export type Double = z.infer<typeof DoubleSchema>

export const FrequencyBandwidthSchema = z
  .object({
    units: z.intersection(
      BandwidthUnitsSchema,
      z.any().meta({ description: 'Frequency bandwidth units.' }),
    ),
    value: z.intersection(
      DoubleSchema,
      z
        .any()
        .meta({
          description:
            '<p>Frequency bandwidth value. AWS Ground Station currently has the following bandwidth limitations:</p> <ul> <li> <p>For <code>AntennaDownlinkDemodDecodeconfig</code>, valid values are between 125 kHz to 650 MHz.</p> </li> <li> <p>For <code>AntennaDownlinkconfig</code>, valid values are between 10 kHz to 54 MHz.</p> </li> <li> <p>For <code>AntennaUplinkConfig</code>, valid values are between 10 kHz to 54 MHz.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'Object that describes the frequency bandwidth. ' })
  .meta({ ref: 'FrequencyBandwidth' })

export type FrequencyBandwidth = z.infer<typeof FrequencyBandwidthSchema>

export const FrequencyUnitsSchema = z.enum(['GHz', 'MHz', 'kHz']).meta({ ref: 'FrequencyUnits' })

export type FrequencyUnits = z.infer<typeof FrequencyUnitsSchema>

export const FrequencySchema = z
  .object({
    units: z.intersection(FrequencyUnitsSchema, z.any().meta({ description: 'Frequency units.' })),
    value: z.intersection(
      DoubleSchema,
      z
        .any()
        .meta({
          description:
            'Frequency value. Valid values are between 2200 to 2300 MHz and 7750 to 8400 MHz for downlink and 2025 to 2120 MHz for uplink.',
        }),
    ),
  })
  .meta({ description: 'Object that describes the frequency.' })
  .meta({ ref: 'Frequency' })

export type Frequency = z.infer<typeof FrequencySchema>

export const PolarizationSchema = z
  .enum(['LEFT_HAND', 'NONE', 'RIGHT_HAND'])
  .meta({ ref: 'Polarization' })

export type Polarization = z.infer<typeof PolarizationSchema>

export const SpectrumConfigSchema = z
  .object({
    bandwidth: z.intersection(
      FrequencyBandwidthSchema,
      z
        .any()
        .meta({
          description:
            '<p>Bandwidth of a spectral <code>Config</code>. AWS Ground Station currently has the following bandwidth limitations:</p> <ul> <li> <p>For <code>AntennaDownlinkDemodDecodeconfig</code>, valid values are between 125 kHz to 650 MHz.</p> </li> <li> <p>For <code>AntennaDownlinkconfig</code> valid values are between 10 kHz to 54 MHz.</p> </li> <li> <p>For <code>AntennaUplinkConfig</code>, valid values are between 10 kHz to 54 MHz.</p> </li> </ul>',
        }),
    ),
    centerFrequency: z.intersection(
      FrequencySchema,
      z
        .any()
        .meta({
          description:
            'Center frequency of a spectral <code>Config</code>. Valid values are between 2200 to 2300 MHz and 7750 to 8400 MHz for downlink and 2025 to 2120 MHz for uplink.',
        }),
    ),
    polarization: z
      .intersection(
        PolarizationSchema,
        z
          .any()
          .meta({
            description:
              'Polarization of a spectral <code>Config</code>. Capturing both <code>"RIGHT_HAND"</code> and <code>"LEFT_HAND"</code> polarization requires two separate configs.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Object that describes a spectral <code>Config</code>.' })
  .meta({ ref: 'SpectrumConfig' })

export type SpectrumConfig = z.infer<typeof SpectrumConfigSchema>

export const AntennaDownlinkConfigSchema = z
  .object({
    spectrumConfig: z.intersection(
      SpectrumConfigSchema,
      z.any().meta({ description: 'Object that describes a spectral <code>Config</code>.' }),
    ),
  })
  .meta({
    description:
      'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
  })
  .meta({ ref: 'AntennaDownlinkConfig' })

export type AntennaDownlinkConfig = z.infer<typeof AntennaDownlinkConfigSchema>

export const JsonStringSchema = z
  .string()
  .regex(/^[{}\[\]:.,"0-9A-z\-_\s]{2,8192}$/)
  .min(2)
  .max(8192)
  .meta({ ref: 'JsonString' })

export type JsonString = z.infer<typeof JsonStringSchema>

export const DecodeConfigSchema = z
  .object({
    unvalidatedJSON: z.intersection(
      JsonStringSchema,
      z.any().meta({ description: 'Unvalidated JSON of a decode <code>Config</code>.' }),
    ),
  })
  .meta({ description: 'Information about the decode <code>Config</code>.' })
  .meta({ ref: 'DecodeConfig' })

export type DecodeConfig = z.infer<typeof DecodeConfigSchema>

export const DemodulationConfigSchema = z
  .object({
    unvalidatedJSON: z.intersection(
      JsonStringSchema,
      z.any().meta({ description: 'Unvalidated JSON of a demodulation <code>Config</code>.' }),
    ),
  })
  .meta({ description: 'Information about the demodulation <code>Config</code>.' })
  .meta({ ref: 'DemodulationConfig' })

export type DemodulationConfig = z.infer<typeof DemodulationConfigSchema>

export const AntennaDownlinkDemodDecodeConfigSchema = z
  .object({
    decodeConfig: z.intersection(
      DecodeConfigSchema,
      z.any().meta({ description: 'Information about the decode <code>Config</code>.' }),
    ),
    demodulationConfig: z.intersection(
      DemodulationConfigSchema,
      z.any().meta({ description: 'Information about the demodulation <code>Config</code>.' }),
    ),
    spectrumConfig: z.intersection(
      SpectrumConfigSchema,
      z.any().meta({ description: 'Information about the spectral <code>Config</code>.' }),
    ),
  })
  .meta({
    description:
      'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
  })
  .meta({ ref: 'AntennaDownlinkDemodDecodeConfig' })

export type AntennaDownlinkDemodDecodeConfig = z.infer<
  typeof AntennaDownlinkDemodDecodeConfigSchema
>

export const UplinkSpectrumConfigSchema = z
  .object({
    centerFrequency: z.intersection(
      FrequencySchema,
      z
        .any()
        .meta({
          description:
            'Center frequency of an uplink spectral <code>Config</code>. Valid values are between 2025 to 2120 MHz.',
        }),
    ),
    polarization: z
      .intersection(
        PolarizationSchema,
        z
          .any()
          .meta({
            description:
              'Polarization of an uplink spectral <code>Config</code>. Capturing both <code>"RIGHT_HAND"</code> and <code>"LEFT_HAND"</code> polarization requires two separate configs.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the uplink spectral <code>Config</code>.' })
  .meta({ ref: 'UplinkSpectrumConfig' })

export type UplinkSpectrumConfig = z.infer<typeof UplinkSpectrumConfigSchema>

export const EirpUnitsSchema = z.literal('dBW').meta({ ref: 'EirpUnits' })

export type EirpUnits = z.infer<typeof EirpUnitsSchema>

export const EirpSchema = z
  .object({
    units: z.intersection(EirpUnitsSchema, z.any().meta({ description: 'Units of an EIRP.' })),
    value: z.intersection(
      DoubleSchema,
      z.any().meta({ description: 'Value of an EIRP. Valid values are between 20.0 to 50.0 dBW.' }),
    ),
  })
  .meta({ description: 'Object that represents EIRP.' })
  .meta({ ref: 'Eirp' })

export type Eirp = z.infer<typeof EirpSchema>

export const BooleanSchema = z.boolean().meta({ ref: 'Boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const AntennaUplinkConfigSchema = z
  .object({
    spectrumConfig: z.intersection(
      UplinkSpectrumConfigSchema,
      z.any().meta({ description: 'Information about the uplink spectral <code>Config</code>.' }),
    ),
    targetEirp: z.intersection(EirpSchema, z.any().meta({ description: 'EIRP of the target.' })),
    transmitDisabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether or not uplink transmit is disabled.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the uplink <code>Config</code> of an antenna.' })
  .meta({ ref: 'AntennaUplinkConfig' })

export type AntennaUplinkConfig = z.infer<typeof AntennaUplinkConfigSchema>

export const DataflowEndpointConfigSchema = z
  .object({
    dataflowEndpointName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Name of a dataflow endpoint.' }),
    ),
    dataflowEndpointRegion: z
      .intersection(StringSchema, z.any().meta({ description: 'Region of a dataflow endpoint.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about the dataflow endpoint <code>Config</code>.' })
  .meta({ ref: 'DataflowEndpointConfig' })

export type DataflowEndpointConfig = z.infer<typeof DataflowEndpointConfigSchema>

export const BucketArnSchema = z.string().meta({ ref: 'BucketArn' })

export type BucketArn = z.infer<typeof BucketArnSchema>

export const S3KeyPrefixSchema = z
  .string()
  .regex(
    /^([a-zA-Z0-9_\-=\/]|\{satellite_id\}|\{config\-name}|\{s3\-config-id}|\{year\}|\{month\}|\{day\}){1,900}$/,
  )
  .min(1)
  .max(900)
  .meta({ ref: 'S3KeyPrefix' })

export type S3KeyPrefix = z.infer<typeof S3KeyPrefixSchema>

export const RoleArnSchema = z.string().meta({ ref: 'RoleArn' })

export type RoleArn = z.infer<typeof RoleArnSchema>

export const S3RecordingConfigSchema = z
  .object({
    bucketArn: z.intersection(
      BucketArnSchema,
      z.any().meta({ description: 'ARN of the bucket to record to.' }),
    ),
    prefix: z
      .intersection(
        S3KeyPrefixSchema,
        z.any().meta({ description: 'S3 Key prefix to prefice data files.' }),
      )
      .exactOptional(),
    roleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description: 'ARN of the role Ground Station assumes to write data to the bucket.',
        }),
    ),
  })
  .meta({ description: 'Information about an S3 recording <code>Config</code>.' })
  .meta({ ref: 'S3RecordingConfig' })

export type S3RecordingConfig = z.infer<typeof S3RecordingConfigSchema>

export const CriticalitySchema = z
  .enum(['PREFERRED', 'REMOVED', 'REQUIRED'])
  .meta({ ref: 'Criticality' })

export type Criticality = z.infer<typeof CriticalitySchema>

export const TrackingConfigSchema = z
  .object({
    autotrack: z.intersection(
      CriticalitySchema,
      z.any().meta({ description: 'Current setting for autotrack.' }),
    ),
  })
  .meta({
    description:
      'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile.',
  })
  .meta({ ref: 'TrackingConfig' })

export type TrackingConfig = z.infer<typeof TrackingConfigSchema>

export const UplinkEchoConfigSchema = z
  .object({
    antennaUplinkConfigArn: z.intersection(
      ConfigArnSchema,
      z.any().meta({ description: 'ARN of an uplink <code>Config</code>.' }),
    ),
    enabled: z.intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether or not an uplink <code>Config</code> is enabled.' }),
    ),
  })
  .meta({
    description:
      '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
  })
  .meta({ ref: 'UplinkEchoConfig' })

export type UplinkEchoConfig = z.infer<typeof UplinkEchoConfigSchema>

export const ResourceLimitExceededExceptionSchema = z
  .any()
  .meta({ ref: 'ResourceLimitExceededException' })

export type ResourceLimitExceededException = z.infer<typeof ResourceLimitExceededExceptionSchema>

export const DataflowEndpointGroupIdResponseSchema = z
  .object({
    dataflowEndpointGroupId: z
      .intersection(UuidSchema, z.any().meta({ description: 'UUID of a dataflow endpoint group.' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DataflowEndpointGroupIdResponse' })

export type DataflowEndpointGroupIdResponse = z.infer<typeof DataflowEndpointGroupIdResponseSchema>

export const AgentStatusSchema = z
  .enum(['SUCCESS', 'FAILED', 'ACTIVE', 'INACTIVE'])
  .meta({ ref: 'AgentStatus' })

export type AgentStatus = z.infer<typeof AgentStatusSchema>

export const AuditResultsSchema = z.enum(['HEALTHY', 'UNHEALTHY']).meta({ ref: 'AuditResults' })

export type AuditResults = z.infer<typeof AuditResultsSchema>

export const IntegerSchema = z.int().meta({ ref: 'Integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const SocketAddressSchema = z
  .object({
    name: z.intersection(StringSchema, z.any().meta({ description: 'Name of a socket address.' })),
    port: z.intersection(IntegerSchema, z.any().meta({ description: 'Port of a socket address.' })),
  })
  .meta({ description: 'Information about the socket address.' })
  .meta({ ref: 'SocketAddress' })

export type SocketAddress = z.infer<typeof SocketAddressSchema>

export const ConnectionDetailsSchema = z
  .object({
    mtu: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'Maximum transmission unit (MTU) size in bytes of a dataflow endpoint.',
          }),
      )
      .exactOptional(),
    socketAddress: z.intersection(
      SocketAddressSchema,
      z.any().meta({ description: 'A socket address.' }),
    ),
  })
  .meta({ description: 'Egress address of AgentEndpoint with an optional mtu.' })
  .meta({ ref: 'ConnectionDetails' })

export type ConnectionDetails = z.infer<typeof ConnectionDetailsSchema>

export const RangedConnectionDetailsMtuIntegerSchema = z
  .int()
  .min(1400)
  .max(1500)
  .meta({ ref: 'RangedConnectionDetailsMtuInteger' })

export type RangedConnectionDetailsMtuInteger = z.infer<
  typeof RangedConnectionDetailsMtuIntegerSchema
>

export const IpV4AddressSchema = z
  .string()
  .regex(/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/)
  .min(7)
  .max(16)
  .meta({ ref: 'IpV4Address' })

export type IpV4Address = z.infer<typeof IpV4AddressSchema>

export const IntegerRangeSchema = z
  .object({
    maximum: z.intersection(IntegerSchema, z.any().meta({ description: 'A maximum value.' })),
    minimum: z.intersection(IntegerSchema, z.any().meta({ description: 'A minimum value.' })),
  })
  .meta({ description: 'An integer range that has a minimum and maximum value.' })
  .meta({ ref: 'IntegerRange' })

export type IntegerRange = z.infer<typeof IntegerRangeSchema>

export const RangedSocketAddressSchema = z
  .object({
    name: z.intersection(IpV4AddressSchema, z.any().meta({ description: 'IPv4 socket address.' })),
    portRange: z.intersection(
      IntegerRangeSchema,
      z.any().meta({ description: 'Port range of a socket address.' }),
    ),
  })
  .meta({ description: 'A socket address with a port range.' })
  .meta({ ref: 'RangedSocketAddress' })

export type RangedSocketAddress = z.infer<typeof RangedSocketAddressSchema>

export const RangedConnectionDetailsSchema = z
  .object({
    mtu: z
      .intersection(
        RangedConnectionDetailsMtuIntegerSchema,
        z
          .any()
          .meta({
            description: 'Maximum transmission unit (MTU) size in bytes of a dataflow endpoint.',
          }),
      )
      .exactOptional(),
    socketAddress: z.intersection(
      RangedSocketAddressSchema,
      z.any().meta({ description: 'A ranged socket address.' }),
    ),
  })
  .meta({ description: 'Ingress address of AgentEndpoint with a port range and an optional mtu.' })
  .meta({ ref: 'RangedConnectionDetails' })

export type RangedConnectionDetails = z.infer<typeof RangedConnectionDetailsSchema>

export const SafeNameSchema = z
  .string()
  .regex(/^[ a-zA-Z0-9_:-]{1,256}$/)
  .min(1)
  .max(256)
  .meta({ ref: 'SafeName' })

export type SafeName = z.infer<typeof SafeNameSchema>

export const AwsGroundStationAgentEndpointSchema = z
  .object({
    agentStatus: z
      .intersection(
        AgentStatusSchema,
        z.any().meta({ description: 'The status of AgentEndpoint.' }),
      )
      .exactOptional(),
    auditResults: z
      .intersection(AuditResultsSchema, z.any().meta({ description: 'The results of the audit.' }))
      .exactOptional(),
    egressAddress: z.intersection(
      ConnectionDetailsSchema,
      z.any().meta({ description: 'The egress address of AgentEndpoint.' }),
    ),
    ingressAddress: z.intersection(
      RangedConnectionDetailsSchema,
      z.any().meta({ description: 'The ingress address of AgentEndpoint.' }),
    ),
    name: z.intersection(
      SafeNameSchema,
      z
        .any()
        .meta({
          description:
            'Name string associated with AgentEndpoint. Used as a human-readable identifier for AgentEndpoint.',
        }),
    ),
  })
  .meta({ description: 'Information about AwsGroundStationAgentEndpoint.' })
  .meta({ ref: 'AwsGroundStationAgentEndpoint' })

export type AwsGroundStationAgentEndpoint = z.infer<typeof AwsGroundStationAgentEndpointSchema>

export const DataflowEndpointMtuIntegerSchema = z
  .int()
  .min(1400)
  .max(1500)
  .meta({ ref: 'DataflowEndpointMtuInteger' })

export type DataflowEndpointMtuInteger = z.infer<typeof DataflowEndpointMtuIntegerSchema>

export const EndpointStatusSchema = z
  .enum(['created', 'creating', 'deleted', 'deleting', 'failed'])
  .meta({ ref: 'EndpointStatus' })

export type EndpointStatus = z.infer<typeof EndpointStatusSchema>

export const DataflowEndpointSchema = z
  .object({
    address: z
      .intersection(
        SocketAddressSchema,
        z.any().meta({ description: 'Socket address of a dataflow endpoint.' }),
      )
      .exactOptional(),
    mtu: z
      .intersection(
        DataflowEndpointMtuIntegerSchema,
        z
          .any()
          .meta({
            description: 'Maximum transmission unit (MTU) size in bytes of a dataflow endpoint.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(SafeNameSchema, z.any().meta({ description: 'Name of a dataflow endpoint.' }))
      .exactOptional(),
    status: z
      .intersection(
        EndpointStatusSchema,
        z.any().meta({ description: 'Status of a dataflow endpoint.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a dataflow endpoint.' })
  .meta({ ref: 'DataflowEndpoint' })

export type DataflowEndpoint = z.infer<typeof DataflowEndpointSchema>

export const CapabilityHealthReasonSchema = z
  .enum([
    'NO_REGISTERED_AGENT',
    'INVALID_IP_OWNERSHIP',
    'NOT_AUTHORIZED_TO_CREATE_SLR',
    'UNVERIFIED_IP_OWNERSHIP',
    'INITIALIZING_DATAPLANE',
    'DATAPLANE_FAILURE',
    'HEALTHY',
  ])
  .meta({ ref: 'CapabilityHealthReason' })

export type CapabilityHealthReason = z.infer<typeof CapabilityHealthReasonSchema>

export const CapabilityHealthReasonListSchema = z
  .array(CapabilityHealthReasonSchema)
  .min(0)
  .max(500)
  .meta({ ref: 'CapabilityHealthReasonList' })

export type CapabilityHealthReasonList = z.infer<typeof CapabilityHealthReasonListSchema>

export const CapabilityHealthSchema = z
  .enum(['UNHEALTHY', 'HEALTHY'])
  .meta({ ref: 'CapabilityHealth' })

export type CapabilityHealth = z.infer<typeof CapabilityHealthSchema>

export const SecurityGroupIdListSchema = z.array(StringSchema).meta({ ref: 'SecurityGroupIdList' })

export type SecurityGroupIdList = z.infer<typeof SecurityGroupIdListSchema>

export const SubnetListSchema = z.array(StringSchema).meta({ ref: 'SubnetList' })

export type SubnetList = z.infer<typeof SubnetListSchema>

export const SecurityDetailsSchema = z
  .object({
    roleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({ description: 'ARN to a role needed for connecting streams to your instances. ' }),
    ),
    securityGroupIds: z.intersection(
      SecurityGroupIdListSchema,
      z
        .any()
        .meta({ description: 'The security groups to attach to the elastic network interfaces.' }),
    ),
    subnetIds: z.intersection(
      SubnetListSchema,
      z
        .any()
        .meta({
          description:
            'A list of subnets where AWS Ground Station places elastic network interfaces to send streams to your instances.',
        }),
    ),
  })
  .meta({ description: 'Information about endpoints.' })
  .meta({ ref: 'SecurityDetails' })

export type SecurityDetails = z.infer<typeof SecurityDetailsSchema>

export const EndpointDetailsSchema = z
  .object({
    awsGroundStationAgentEndpoint: z
      .intersection(
        AwsGroundStationAgentEndpointSchema,
        z.any().meta({ description: 'An agent endpoint.' }),
      )
      .exactOptional(),
    endpoint: z
      .intersection(DataflowEndpointSchema, z.any().meta({ description: 'A dataflow endpoint.' }))
      .exactOptional(),
    healthReasons: z
      .intersection(
        CapabilityHealthReasonListSchema,
        z
          .any()
          .meta({
            description:
              'Health reasons for a dataflow endpoint. This field is ignored when calling <code>CreateDataflowEndpointGroup</code>.',
          }),
      )
      .exactOptional(),
    healthStatus: z
      .intersection(
        CapabilityHealthSchema,
        z
          .any()
          .meta({
            description:
              'A dataflow endpoint health status. This field is ignored when calling <code>CreateDataflowEndpointGroup</code>.',
          }),
      )
      .exactOptional(),
    securityDetails: z
      .intersection(
        SecurityDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Endpoint security details including a list of subnets, a list of security groups and a role to connect streams to instances.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the endpoint details.' })
  .meta({ ref: 'EndpointDetails' })

export type EndpointDetails = z.infer<typeof EndpointDetailsSchema>

export const EphemerisIdResponseSchema = z
  .object({
    ephemerisId: z
      .intersection(
        UuidSchema,
        z.any().meta({ description: 'The AWS Ground Station ephemeris ID.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'EphemerisIdResponse' })

export type EphemerisIdResponse = z.infer<typeof EphemerisIdResponseSchema>

export const UnboundedStringSchema = z
  .string()
  .regex(/^[\s\S]+$/)
  .min(1)
  .meta({ ref: 'UnboundedString' })

export type UnboundedString = z.infer<typeof UnboundedStringSchema>

export const S3BucketNameSchema = z
  .string()
  .regex(/^[a-z0-9.-]{3,63}$/)
  .min(3)
  .max(63)
  .meta({ ref: 'S3BucketName' })

export type S3BucketName = z.infer<typeof S3BucketNameSchema>

export const S3ObjectKeySchema = z
  .string()
  .regex(/^[a-zA-Z0-9!*'\)\(.\/_-]{1,1024}$/)
  .min(1)
  .max(1024)
  .meta({ ref: 'S3ObjectKey' })

export type S3ObjectKey = z.infer<typeof S3ObjectKeySchema>

export const S3VersionIdSchema = z
  .string()
  .regex(/^[\s\S]{1,1024}$/)
  .min(1)
  .max(1024)
  .meta({ ref: 'S3VersionId' })

export type S3VersionId = z.infer<typeof S3VersionIdSchema>

export const S3ObjectSchema = z
  .object({
    bucket: z
      .intersection(S3BucketNameSchema, z.any().meta({ description: 'An Amazon S3 Bucket name.' }))
      .exactOptional(),
    key: z
      .intersection(
        S3ObjectKeySchema,
        z.any().meta({ description: 'An Amazon S3 key for the ephemeris.' }),
      )
      .exactOptional(),
    version: z
      .intersection(
        S3VersionIdSchema,
        z
          .any()
          .meta({ description: 'For versioned S3 objects, the version to use for the ephemeris.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Object stored in S3 containing ephemeris data.' })
  .meta({ ref: 'S3Object' })

export type S3Object = z.infer<typeof S3ObjectSchema>

export const OEMEphemerisSchema = z
  .object({
    oemData: z
      .intersection(
        UnboundedStringSchema,
        z
          .any()
          .meta({
            description:
              'The data for an OEM ephemeris, supplied directly in the request rather than through an S3 object.',
          }),
      )
      .exactOptional(),
    s3Object: z
      .intersection(
        S3ObjectSchema,
        z.any().meta({ description: 'Identifies the S3 object to be used as the ephemeris.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Ephemeris data in Orbit Ephemeris Message (OEM) format.' })
  .meta({ ref: 'OEMEphemeris' })

export type OEMEphemeris = z.infer<typeof OEMEphemerisSchema>

export const TleLineOneSchema = z
  .string()
  .regex(
    /^1 [ 0-9]{5}[A-Z] [ 0-9]{5}[ A-Z]{3} [ 0-9]{5}[.][ 0-9]{8} (?:(?:[ 0+-][.][ 0-9]{8})|(?: [ +-][.][ 0-9]{7})) [ +-][ 0-9]{5}[+-][ 0-9] [ +-][ 0-9]{5}[+-][ 0-9] [ 0-9] [ 0-9]{4}[ 0-9]$/,
  )
  .length(69)
  .meta({ ref: 'TleLineOne' })

export type TleLineOne = z.infer<typeof TleLineOneSchema>

export const TleLineTwoSchema = z
  .string()
  .regex(
    /^2 [ 0-9]{5} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{7} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{2}[.][ 0-9]{13}[ 0-9]$/,
  )
  .length(69)
  .meta({ ref: 'TleLineTwo' })

export type TleLineTwo = z.infer<typeof TleLineTwoSchema>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const TimeRangeSchema = z
  .object({
    endTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'Time in UTC at which the time range ends.' }),
    ),
    startTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'Time in UTC at which the time range starts.' }),
    ),
  })
  .meta({ description: 'A time range with a start and end time.' })
  .meta({ ref: 'TimeRange' })

export type TimeRange = z.infer<typeof TimeRangeSchema>

export const TLEDataSchema = z
  .object({
    tleLine1: z.intersection(
      TleLineOneSchema,
      z.any().meta({ description: 'First line of two-line element set (TLE) data.' }),
    ),
    tleLine2: z.intersection(
      TleLineTwoSchema,
      z.any().meta({ description: 'Second line of two-line element set (TLE) data.' }),
    ),
    validTimeRange: z.intersection(
      TimeRangeSchema,
      z
        .any()
        .meta({
          description: 'The valid time range for the TLE. Gaps or overlap are not permitted.',
        }),
    ),
  })
  .meta({ description: 'Two-line element set (TLE) data.' })
  .meta({ ref: 'TLEData' })

export type TLEData = z.infer<typeof TLEDataSchema>

export const TLEDataListSchema = z.array(TLEDataSchema).min(1).max(500).meta({ ref: 'TLEDataList' })

export type TLEDataList = z.infer<typeof TLEDataListSchema>

export const TLEEphemerisSchema = z
  .object({
    s3Object: z
      .intersection(
        S3ObjectSchema,
        z.any().meta({ description: 'Identifies the S3 object to be used as the ephemeris.' }),
      )
      .exactOptional(),
    tleData: z
      .intersection(
        TLEDataListSchema,
        z
          .any()
          .meta({
            description:
              'The data for a TLE ephemeris, supplied directly in the request rather than through an S3 object.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Two-line element set (TLE) ephemeris.' })
  .meta({ ref: 'TLEEphemeris' })

export type TLEEphemeris = z.infer<typeof TLEEphemerisSchema>

export const MissionProfileIdResponseSchema = z
  .object({
    missionProfileId: z
      .intersection(UuidSchema, z.any().meta({ description: 'UUID of a mission profile.' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'MissionProfileIdResponse' })

export type MissionProfileIdResponse = z.infer<typeof MissionProfileIdResponseSchema>

export const DataflowEdgeSchema = z.array(ConfigArnSchema).length(2).meta({ ref: 'DataflowEdge' })

export type DataflowEdge = z.infer<typeof DataflowEdgeSchema>

export const KeyAliasArnSchema = z
  .string()
  .regex(
    /^arn:aws[a-zA-Z-]{0,16}:kms:[a-z]{2}(-[a-z]{1,16}){1,3}-\d{1}:\d{12}:((alias\/[a-zA-Z0-9:\/_-]{1,256}))$/,
  )
  .min(1)
  .max(512)
  .meta({ ref: 'KeyAliasArn' })

export type KeyAliasArn = z.infer<typeof KeyAliasArnSchema>

export const KeyArnSchema = z.string().meta({ ref: 'KeyArn' })

export type KeyArn = z.infer<typeof KeyArnSchema>

export const ContactStatusSchema = z
  .enum([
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
  ])
  .meta({ ref: 'ContactStatus' })

export type ContactStatus = z.infer<typeof ContactStatusSchema>

export const AntennaDemodDecodeDetailsSchema = z
  .object({
    outputNode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Name of an antenna demod decode output node used in a contact.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Details about an antenna demod decode <code>Config</code> used in a contact.',
  })
  .meta({ ref: 'AntennaDemodDecodeDetails' })

export type AntennaDemodDecodeDetails = z.infer<typeof AntennaDemodDecodeDetailsSchema>

export const S3RecordingDetailsSchema = z
  .object({
    bucketArn: z
      .intersection(BucketArnSchema, z.any().meta({ description: 'ARN of the bucket used.' }))
      .exactOptional(),
    keyTemplate: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Key template used for the S3 Recording Configuration' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about an S3 recording <code>Config</code> used in a contact.' })
  .meta({ ref: 'S3RecordingDetails' })

export type S3RecordingDetails = z.infer<typeof S3RecordingDetailsSchema>

export const ConfigDetailsSchema = z
  .object({
    antennaDemodDecodeDetails: z
      .intersection(
        AntennaDemodDecodeDetailsSchema,
        z
          .any()
          .meta({
            description: 'Details for antenna demod decode <code>Config</code> in a contact.',
          }),
      )
      .exactOptional(),
    endpointDetails: EndpointDetailsSchema.exactOptional(),
    s3RecordingDetails: z
      .intersection(
        S3RecordingDetailsSchema,
        z
          .any()
          .meta({ description: 'Details for an S3 recording <code>Config</code> in a contact.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details for certain <code>Config</code> object types in a contact.' })
  .meta({ ref: 'ConfigDetails' })

export type ConfigDetails = z.infer<typeof ConfigDetailsSchema>

export const DestinationSchema = z
  .object({
    configDetails: z
      .intersection(
        ConfigDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Additional details for a <code>Config</code>, if type is dataflow endpoint or antenna demod decode.',
          }),
      )
      .exactOptional(),
    configId: z
      .intersection(UuidSchema, z.any().meta({ description: 'UUID of a <code>Config</code>.' }))
      .exactOptional(),
    configType: z
      .intersection(
        ConfigCapabilityTypeSchema,
        z.any().meta({ description: 'Type of a <code>Config</code>.' }),
      )
      .exactOptional(),
    dataflowDestinationRegion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Region of a dataflow destination.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Dataflow details for the destination side.' })
  .meta({ ref: 'Destination' })

export type Destination = z.infer<typeof DestinationSchema>

export const SourceSchema = z
  .object({
    configDetails: z
      .intersection(
        ConfigDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Additional details for a <code>Config</code>, if type is <code>dataflow-endpoint</code> or <code>antenna-downlink-demod-decode</code> ',
          }),
      )
      .exactOptional(),
    configId: z
      .intersection(StringSchema, z.any().meta({ description: 'UUID of a <code>Config</code>.' }))
      .exactOptional(),
    configType: z
      .intersection(
        ConfigCapabilityTypeSchema,
        z.any().meta({ description: 'Type of a <code>Config</code>.' }),
      )
      .exactOptional(),
    dataflowSourceRegion: z
      .intersection(StringSchema, z.any().meta({ description: 'Region of a dataflow source.' }))
      .exactOptional(),
  })
  .meta({ description: 'Dataflow details for the source side.' })
  .meta({ ref: 'Source' })

export type Source = z.infer<typeof SourceSchema>

export const DataflowDetailSchema = z
  .object({
    destination: DestinationSchema.exactOptional(),
    errorMessage: z
      .intersection(StringSchema, z.any().meta({ description: 'Error message for a dataflow.' }))
      .exactOptional(),
    source: SourceSchema.exactOptional(),
  })
  .meta({ description: 'Information about a dataflow edge used in a contact.' })
  .meta({ ref: 'DataflowDetail' })

export type DataflowDetail = z.infer<typeof DataflowDetailSchema>

export const DataflowListSchema = z.array(DataflowDetailSchema).meta({ ref: 'DataflowList' })

export type DataflowList = z.infer<typeof DataflowListSchema>

export const AngleUnitsSchema = z.enum(['DEGREE_ANGLE', 'RADIAN']).meta({ ref: 'AngleUnits' })

export type AngleUnits = z.infer<typeof AngleUnitsSchema>

export const ElevationSchema = z
  .object({
    unit: z.intersection(AngleUnitsSchema, z.any().meta({ description: 'Elevation angle units.' })),
    value: z.intersection(DoubleSchema, z.any().meta({ description: 'Elevation angle value.' })),
  })
  .meta({ description: 'Elevation angle of the satellite in the sky during a contact.' })
  .meta({ ref: 'Elevation' })

export type Elevation = z.infer<typeof ElevationSchema>

export const MissionProfileArnSchema = z.string().meta({ ref: 'MissionProfileArn' })

export type MissionProfileArn = z.infer<typeof MissionProfileArnSchema>

export const SatelliteArnSchema = z.string().meta({ ref: 'satelliteArn' })

export type SatelliteArn = z.infer<typeof SatelliteArnSchema>

export const TagsMapSchema = z.record(z.string(), StringSchema).meta({ ref: 'TagsMap' })

export type TagsMap = z.infer<typeof TagsMapSchema>

export const DescribeContactResponseSchema = z
  .object({
    contactId: z
      .intersection(UuidSchema, z.any().meta({ description: 'UUID of a contact.' }))
      .exactOptional(),
    contactStatus: z
      .intersection(ContactStatusSchema, z.any().meta({ description: 'Status of a contact.' }))
      .exactOptional(),
    dataflowList: z
      .intersection(
        DataflowListSchema,
        z
          .any()
          .meta({
            description: 'List describing source and destination details for each dataflow edge.',
          }),
      )
      .exactOptional(),
    endTime: z
      .intersection(TimestampSchema, z.any().meta({ description: 'End time of a contact in UTC.' }))
      .exactOptional(),
    errorMessage: z
      .intersection(StringSchema, z.any().meta({ description: 'Error message for a contact.' }))
      .exactOptional(),
    groundStation: z
      .intersection(StringSchema, z.any().meta({ description: 'Ground station for a contact.' }))
      .exactOptional(),
    maximumElevation: z
      .intersection(
        ElevationSchema,
        z.any().meta({ description: 'Maximum elevation angle of a contact.' }),
      )
      .exactOptional(),
    missionProfileArn: z
      .intersection(
        MissionProfileArnSchema,
        z.any().meta({ description: 'ARN of a mission profile.' }),
      )
      .exactOptional(),
    postPassEndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          }),
      )
      .exactOptional(),
    prePassStartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
          }),
      )
      .exactOptional(),
    region: z
      .intersection(StringSchema, z.any().meta({ description: 'Region of a contact.' }))
      .exactOptional(),
    satelliteArn: z
      .intersection(SatelliteArnSchema, z.any().meta({ description: 'ARN of a satellite.' }))
      .exactOptional(),
    startTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Start time of a contact in UTC.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(TagsMapSchema, z.any().meta({ description: 'Tags assigned to a contact.' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeContactResponse' })

export type DescribeContactResponse = z.infer<typeof DescribeContactResponseSchema>

export const EphemerisInvalidReasonSchema = z
  .enum([
    'METADATA_INVALID',
    'TIME_RANGE_INVALID',
    'TRAJECTORY_INVALID',
    'KMS_KEY_INVALID',
    'VALIDATION_ERROR',
  ])
  .meta({ ref: 'EphemerisInvalidReason' })

export type EphemerisInvalidReason = z.infer<typeof EphemerisInvalidReasonSchema>

export const EphemerisPrioritySchema = z.int().min(0).max(99999).meta({ ref: 'EphemerisPriority' })

export type EphemerisPriority = z.infer<typeof EphemerisPrioritySchema>

export const EphemerisStatusSchema = z
  .enum(['VALIDATING', 'INVALID', 'ERROR', 'ENABLED', 'DISABLED', 'EXPIRED'])
  .meta({ ref: 'EphemerisStatus' })

export type EphemerisStatus = z.infer<typeof EphemerisStatusSchema>

export const EphemerisDescriptionSchema = z
  .object({
    ephemerisData: z
      .intersection(
        UnboundedStringSchema,
        z.any().meta({ description: 'Supplied ephemeris data.' }),
      )
      .exactOptional(),
    sourceS3Object: z
      .intersection(
        S3ObjectSchema,
        z.any().meta({ description: 'Source S3 object used for the ephemeris.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Description of ephemeris.' })
  .meta({ ref: 'EphemerisDescription' })

export type EphemerisDescription = z.infer<typeof EphemerisDescriptionSchema>

export const EphemerisTypeDescriptionSchema = z
  .object({
    oem: EphemerisDescriptionSchema.exactOptional(),
    tle: EphemerisDescriptionSchema.exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'EphemerisTypeDescription' })

export type EphemerisTypeDescription = z.infer<typeof EphemerisTypeDescriptionSchema>

export const DescribeEphemerisResponseSchema = z
  .object({
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the ephemeris was uploaded in UTC.' }),
      )
      .exactOptional(),
    enabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether or not the ephemeris is enabled.' }),
      )
      .exactOptional(),
    ephemerisId: z
      .intersection(
        UuidSchema,
        z.any().meta({ description: 'The AWS Ground Station ephemeris ID.' }),
      )
      .exactOptional(),
    invalidReason: z
      .intersection(
        EphemerisInvalidReasonSchema,
        z
          .any()
          .meta({
            description:
              'Reason that an ephemeris failed validation. Only provided for ephemerides with <code>INVALID</code> status.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        SafeNameSchema,
        z
          .any()
          .meta({
            description:
              'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
          }),
      )
      .exactOptional(),
    priority: z
      .intersection(
        EphemerisPrioritySchema,
        z
          .any()
          .meta({
            description:
              '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
          }),
      )
      .exactOptional(),
    satelliteId: z
      .intersection(
        UuidSchema,
        z
          .any()
          .meta({ description: 'The AWS Ground Station satellite ID associated with ephemeris.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        EphemerisStatusSchema,
        z.any().meta({ description: 'The status of the ephemeris.' }),
      )
      .exactOptional(),
    suppliedData: z
      .intersection(
        EphemerisTypeDescriptionSchema,
        z.any().meta({ description: 'Supplied ephemeris data.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(TagsMapSchema, z.any().meta({ description: 'Tags assigned to an ephemeris.' }))
      .exactOptional(),
  })
  .meta({ ref: 'DescribeEphemerisResponse' })

export type DescribeEphemerisResponse = z.infer<typeof DescribeEphemerisResponseSchema>

export const GetAgentConfigurationResponseSchema = z
  .object({
    agentId: z
      .intersection(UuidSchema, z.any().meta({ description: 'UUID of agent.' }))
      .exactOptional(),
    taskingDocument: z
      .intersection(StringSchema, z.any().meta({ description: 'Tasking document for agent.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetAgentConfigurationResponse' })

export type GetAgentConfigurationResponse = z.infer<typeof GetAgentConfigurationResponseSchema>

export const ConfigTypeDataSchema = z
  .object({
    antennaDownlinkConfig: z
      .intersection(
        AntennaDownlinkConfigSchema,
        z
          .any()
          .meta({
            description:
              'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
          }),
      )
      .exactOptional(),
    antennaDownlinkDemodDecodeConfig: z
      .intersection(
        AntennaDownlinkDemodDecodeConfigSchema,
        z
          .any()
          .meta({
            description:
              'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
          }),
      )
      .exactOptional(),
    antennaUplinkConfig: z
      .intersection(
        AntennaUplinkConfigSchema,
        z
          .any()
          .meta({
            description:
              'Information about how AWS Ground Station should conﬁgure an antenna for uplink during a contact.',
          }),
      )
      .exactOptional(),
    dataflowEndpointConfig: z
      .intersection(
        DataflowEndpointConfigSchema,
        z
          .any()
          .meta({ description: 'Information about the dataflow endpoint <code>Config</code>.' }),
      )
      .exactOptional(),
    s3RecordingConfig: z
      .intersection(
        S3RecordingConfigSchema,
        z.any().meta({ description: 'Information about an S3 recording <code>Config</code>.' }),
      )
      .exactOptional(),
    trackingConfig: z
      .intersection(
        TrackingConfigSchema,
        z
          .any()
          .meta({
            description:
              'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile. ',
          }),
      )
      .exactOptional(),
    uplinkEchoConfig: z
      .intersection(
        UplinkEchoConfigSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
  })
  .meta({ ref: 'ConfigTypeData' })

export type ConfigTypeData = z.infer<typeof ConfigTypeDataSchema>

export const GetConfigResponseSchema = z
  .object({
    configArn: z.intersection(
      ConfigArnSchema,
      z.any().meta({ description: 'ARN of a <code>Config</code> ' }),
    ),
    configData: z.intersection(
      ConfigTypeDataSchema,
      z.any().meta({ description: 'Data elements in a <code>Config</code>.' }),
    ),
    configId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'UUID of a <code>Config</code>.' }),
    ),
    configType: z
      .intersection(
        ConfigCapabilityTypeSchema,
        z.any().meta({ description: 'Type of a <code>Config</code>.' }),
      )
      .exactOptional(),
    name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Name of a <code>Config</code>.' }),
    ),
    tags: z
      .intersection(
        TagsMapSchema,
        z.any().meta({ description: 'Tags assigned to a <code>Config</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'GetConfigResponse' })

export type GetConfigResponse = z.infer<typeof GetConfigResponseSchema>

export const DataflowEndpointGroupDurationInSecondsSchema = z
  .int()
  .min(120)
  .max(480)
  .meta({ ref: 'DataflowEndpointGroupDurationInSeconds' })

export type DataflowEndpointGroupDurationInSeconds = z.infer<
  typeof DataflowEndpointGroupDurationInSecondsSchema
>

export const DataflowEndpointGroupArnSchema = z.string().meta({ ref: 'DataflowEndpointGroupArn' })

export type DataflowEndpointGroupArn = z.infer<typeof DataflowEndpointGroupArnSchema>

export const EndpointDetailsListSchema = z
  .array(EndpointDetailsSchema)
  .min(0)
  .max(500)
  .meta({ ref: 'EndpointDetailsList' })

export type EndpointDetailsList = z.infer<typeof EndpointDetailsListSchema>

export const GetDataflowEndpointGroupResponseSchema = z
  .object({
    contactPostPassDurationSeconds: z
      .intersection(
        DataflowEndpointGroupDurationInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'Amount of time, in seconds, after a contact ends that the Ground Station Dataflow Endpoint Group will be in a <code>POSTPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>POSTPASS</code> state.',
          }),
      )
      .exactOptional(),
    contactPrePassDurationSeconds: z
      .intersection(
        DataflowEndpointGroupDurationInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'Amount of time, in seconds, before a contact starts that the Ground Station Dataflow Endpoint Group will be in a <code>PREPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>PREPASS</code> state.',
          }),
      )
      .exactOptional(),
    dataflowEndpointGroupArn: z
      .intersection(
        DataflowEndpointGroupArnSchema,
        z.any().meta({ description: 'ARN of a dataflow endpoint group.' }),
      )
      .exactOptional(),
    dataflowEndpointGroupId: z
      .intersection(UuidSchema, z.any().meta({ description: 'UUID of a dataflow endpoint group.' }))
      .exactOptional(),
    endpointsDetails: z
      .intersection(
        EndpointDetailsListSchema,
        z.any().meta({ description: 'Details of a dataflow endpoint.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagsMapSchema,
        z.any().meta({ description: 'Tags assigned to a dataflow endpoint group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'GetDataflowEndpointGroupResponse' })

export type GetDataflowEndpointGroupResponse = z.infer<
  typeof GetDataflowEndpointGroupResponseSchema
>

export const GetMinuteUsageResponseSchema = z
  .object({
    estimatedMinutesRemaining: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Estimated number of minutes remaining for an account, specific to the month being requested.',
          }),
      )
      .exactOptional(),
    isReservedMinutesCustomer: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Returns whether or not an account has signed up for the reserved minutes pricing plan, specific to the month being requested.',
          }),
      )
      .exactOptional(),
    totalReservedMinuteAllocation: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Total number of reserved minutes allocated, specific to the month being requested.',
          }),
      )
      .exactOptional(),
    totalScheduledMinutes: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Total scheduled minutes for an account, specific to the month being requested.',
          }),
      )
      .exactOptional(),
    upcomingMinutesScheduled: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Upcoming minutes scheduled for an account, specific to the month being requested.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'GetMinuteUsageResponse' })

export type GetMinuteUsageResponse = z.infer<typeof GetMinuteUsageResponseSchema>

export const DurationInSecondsSchema = z.int().min(0).max(21600).meta({ ref: 'DurationInSeconds' })

export type DurationInSeconds = z.infer<typeof DurationInSecondsSchema>

export const DataflowEdgeListSchema = z
  .array(DataflowEdgeSchema)
  .min(0)
  .max(500)
  .meta({ ref: 'DataflowEdgeList' })

export type DataflowEdgeList = z.infer<typeof DataflowEdgeListSchema>

export const PositiveDurationInSecondsSchema = z
  .int()
  .min(1)
  .max(21600)
  .meta({ ref: 'PositiveDurationInSeconds' })

export type PositiveDurationInSeconds = z.infer<typeof PositiveDurationInSecondsSchema>

export const AWSRegionSchema = z
  .string()
  .regex(/^[\w-]+$/)
  .min(1)
  .max(128)
  .meta({ ref: 'AWSRegion' })

export type AWSRegion = z.infer<typeof AWSRegionSchema>

export const KmsKeySchema = z
  .object({
    kmsAliasArn: z
      .intersection(KeyAliasArnSchema, z.any().meta({ description: 'KMS Alias Arn.' }))
      .exactOptional(),
    kmsKeyArn: z
      .intersection(KeyArnSchema, z.any().meta({ description: 'KMS Key Arn.' }))
      .exactOptional(),
  })
  .meta({ description: 'AWS Key Management Service (KMS) Key.' })
  .meta({ ref: 'KmsKey' })

export type KmsKey = z.infer<typeof KmsKeySchema>

export const GetMissionProfileResponseSchema = z
  .object({
    contactPostPassDurationSeconds: z
      .intersection(
        DurationInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          }),
      )
      .exactOptional(),
    contactPrePassDurationSeconds: z
      .intersection(
        DurationInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
          }),
      )
      .exactOptional(),
    dataflowEdges: z
      .intersection(
        DataflowEdgeListSchema,
        z
          .any()
          .meta({
            description:
              'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
          }),
      )
      .exactOptional(),
    minimumViableContactDurationSeconds: z
      .intersection(
        PositiveDurationInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
          }),
      )
      .exactOptional(),
    missionProfileArn: z
      .intersection(
        MissionProfileArnSchema,
        z.any().meta({ description: 'ARN of a mission profile.' }),
      )
      .exactOptional(),
    missionProfileId: z
      .intersection(UuidSchema, z.any().meta({ description: 'UUID of a mission profile.' }))
      .exactOptional(),
    name: z
      .intersection(SafeNameSchema, z.any().meta({ description: 'Name of a mission profile.' }))
      .exactOptional(),
    region: z
      .intersection(AWSRegionSchema, z.any().meta({ description: 'Region of a mission profile.' }))
      .exactOptional(),
    streamsKmsKey: z
      .intersection(
        KmsKeySchema,
        z.any().meta({ description: 'KMS key to use for encrypting streams.' }),
      )
      .exactOptional(),
    streamsKmsRole: z
      .intersection(
        RoleArnSchema,
        z.any().meta({ description: 'Role to use for encrypting streams with KMS key.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagsMapSchema,
        z.any().meta({ description: 'Tags assigned to a mission profile.' }),
      )
      .exactOptional(),
    trackingConfigArn: z
      .intersection(
        ConfigArnSchema,
        z.any().meta({ description: 'ARN of a tracking <code>Config</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'GetMissionProfileResponse' })

export type GetMissionProfileResponse = z.infer<typeof GetMissionProfileResponseSchema>

export const EphemerisSourceSchema = z
  .enum(['CUSTOMER_PROVIDED', 'SPACE_TRACK'])
  .meta({ ref: 'EphemerisSource' })

export type EphemerisSource = z.infer<typeof EphemerisSourceSchema>

export const EphemerisMetaDataSchema = z
  .object({
    ephemerisId: z
      .intersection(
        UuidSchema,
        z
          .any()
          .meta({
            description:
              '<p>UUID of a customer-provided ephemeris.</p> <p>This field is not populated for default ephemerides from Space Track.</p>',
          }),
      )
      .exactOptional(),
    epoch: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The epoch of a default, ephemeris from Space Track in UTC.</p> <p>This field is not populated for customer-provided ephemerides.</p>',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        SafeNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.</p> <p>A name is only returned for customer-provider ephemerides that have a name associated.</p>',
          }),
      )
      .exactOptional(),
    source: z.intersection(
      EphemerisSourceSchema,
      z
        .any()
        .meta({
          description: 'The <code>EphemerisSource</code> that generated a given ephemeris.',
        }),
    ),
  })
  .meta({ description: 'Metadata describing a particular ephemeris.' })
  .meta({ ref: 'EphemerisMetaData' })

export type EphemerisMetaData = z.infer<typeof EphemerisMetaDataSchema>

export const GroundStationNameSchema = z
  .string()
  .regex(/^[ a-zA-Z0-9-._:=]{4,256}$/)
  .min(4)
  .max(500)
  .meta({ ref: 'GroundStationName' })

export type GroundStationName = z.infer<typeof GroundStationNameSchema>

export const GroundStationIdListSchema = z
  .array(GroundStationNameSchema)
  .min(0)
  .max(500)
  .meta({ ref: 'GroundStationIdList' })

export type GroundStationIdList = z.infer<typeof GroundStationIdListSchema>

export const NoradSatelliteIDSchema = z.int().min(0).max(99999).meta({ ref: 'noradSatelliteID' })

export type NoradSatelliteID = z.infer<typeof NoradSatelliteIDSchema>

export const GetSatelliteResponseSchema = z
  .object({
    currentEphemeris: z
      .intersection(
        EphemerisMetaDataSchema,
        z
          .any()
          .meta({
            description:
              'The current ephemeris being used to compute the trajectory of the satellite.',
          }),
      )
      .exactOptional(),
    groundStations: z
      .intersection(
        GroundStationIdListSchema,
        z
          .any()
          .meta({ description: 'A list of ground stations to which the satellite is on-boarded.' }),
      )
      .exactOptional(),
    noradSatelliteID: z
      .intersection(
        NoradSatelliteIDSchema,
        z.any().meta({ description: 'NORAD satellite ID number.' }),
      )
      .exactOptional(),
    satelliteArn: z
      .intersection(SatelliteArnSchema, z.any().meta({ description: 'ARN of a satellite.' }))
      .exactOptional(),
    satelliteId: z
      .intersection(UuidSchema, z.any().meta({ description: 'UUID of a satellite.' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'GetSatelliteResponse' })

export type GetSatelliteResponse = z.infer<typeof GetSatelliteResponseSchema>

export const ConfigListItemSchema = z
  .object({
    configArn: z
      .intersection(ConfigArnSchema, z.any().meta({ description: 'ARN of a <code>Config</code>.' }))
      .exactOptional(),
    configId: z
      .intersection(StringSchema, z.any().meta({ description: 'UUID of a <code>Config</code>.' }))
      .exactOptional(),
    configType: z
      .intersection(
        ConfigCapabilityTypeSchema,
        z.any().meta({ description: 'Type of a <code>Config</code>.' }),
      )
      .exactOptional(),
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'Name of a <code>Config</code>.' }))
      .exactOptional(),
  })
  .meta({ description: 'An item in a list of <code>Config</code> objects.' })
  .meta({ ref: 'ConfigListItem' })

export type ConfigListItem = z.infer<typeof ConfigListItemSchema>

export const ConfigListSchema = z.array(ConfigListItemSchema).meta({ ref: 'ConfigList' })

export type ConfigList = z.infer<typeof ConfigListSchema>

export const PaginationTokenSchema = z
  .string()
  .regex(/^[A-Za-z0-9-\/+_.=]+$/)
  .min(3)
  .max(1000)
  .meta({ ref: 'PaginationToken' })

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const ListConfigsResponseSchema = z
  .object({
    configList: z
      .intersection(
        ConfigListSchema,
        z.any().meta({ description: 'List of <code>Config</code> items.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'Next token returned in the response of a previous <code>ListConfigs</code> call. Used to get the next page of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'ListConfigsResponse' })

export type ListConfigsResponse = z.infer<typeof ListConfigsResponseSchema>

export const ContactDataSchema = z
  .object({
    contactId: z
      .intersection(UuidSchema, z.any().meta({ description: 'UUID of a contact.' }))
      .exactOptional(),
    contactStatus: z
      .intersection(ContactStatusSchema, z.any().meta({ description: 'Status of a contact.' }))
      .exactOptional(),
    endTime: z
      .intersection(TimestampSchema, z.any().meta({ description: 'End time of a contact in UTC.' }))
      .exactOptional(),
    errorMessage: z
      .intersection(StringSchema, z.any().meta({ description: 'Error message of a contact.' }))
      .exactOptional(),
    groundStation: z
      .intersection(StringSchema, z.any().meta({ description: 'Name of a ground station.' }))
      .exactOptional(),
    maximumElevation: z
      .intersection(
        ElevationSchema,
        z.any().meta({ description: 'Maximum elevation angle of a contact.' }),
      )
      .exactOptional(),
    missionProfileArn: z
      .intersection(
        MissionProfileArnSchema,
        z.any().meta({ description: 'ARN of a mission profile.' }),
      )
      .exactOptional(),
    postPassEndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          }),
      )
      .exactOptional(),
    prePassStartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
          }),
      )
      .exactOptional(),
    region: z
      .intersection(StringSchema, z.any().meta({ description: 'Region of a contact.' }))
      .exactOptional(),
    satelliteArn: z
      .intersection(SatelliteArnSchema, z.any().meta({ description: 'ARN of a satellite.' }))
      .exactOptional(),
    startTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Start time of a contact in UTC.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(TagsMapSchema, z.any().meta({ description: 'Tags assigned to a contact.' }))
      .exactOptional(),
  })
  .meta({ description: 'Data describing a contact.' })
  .meta({ ref: 'ContactData' })

export type ContactData = z.infer<typeof ContactDataSchema>

export const ContactListSchema = z.array(ContactDataSchema).meta({ ref: 'ContactList' })

export type ContactList = z.infer<typeof ContactListSchema>

export const ListContactsResponseSchema = z
  .object({
    contactList: z
      .intersection(ContactListSchema, z.any().meta({ description: 'List of contacts.' }))
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'Next token returned in the response of a previous <code>ListContacts</code> call. Used to get the next page of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'ListContactsResponse' })

export type ListContactsResponse = z.infer<typeof ListContactsResponseSchema>

export const DataflowEndpointListItemSchema = z
  .object({
    dataflowEndpointGroupArn: z
      .intersection(
        DataflowEndpointGroupArnSchema,
        z.any().meta({ description: 'ARN of a dataflow endpoint group.' }),
      )
      .exactOptional(),
    dataflowEndpointGroupId: z
      .intersection(UuidSchema, z.any().meta({ description: 'UUID of a dataflow endpoint group.' }))
      .exactOptional(),
  })
  .meta({ description: 'Item in a list of <code>DataflowEndpoint</code> groups.' })
  .meta({ ref: 'DataflowEndpointListItem' })

export type DataflowEndpointListItem = z.infer<typeof DataflowEndpointListItemSchema>

export const DataflowEndpointGroupListSchema = z
  .array(DataflowEndpointListItemSchema)
  .meta({ ref: 'DataflowEndpointGroupList' })

export type DataflowEndpointGroupList = z.infer<typeof DataflowEndpointGroupListSchema>

export const ListDataflowEndpointGroupsResponseSchema = z
  .object({
    dataflowEndpointGroupList: z
      .intersection(
        DataflowEndpointGroupListSchema,
        z.any().meta({ description: 'A list of dataflow endpoint groups.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'Next token returned in the response of a previous <code>ListDataflowEndpointGroups</code> call. Used to get the next page of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'ListDataflowEndpointGroupsResponse' })

export type ListDataflowEndpointGroupsResponse = z.infer<
  typeof ListDataflowEndpointGroupsResponseSchema
>

export const EphemerisItemSchema = z
  .object({
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the ephemeris was uploaded in UTC.' }),
      )
      .exactOptional(),
    enabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether or not the ephemeris is enabled.' }),
      )
      .exactOptional(),
    ephemerisId: z
      .intersection(
        UuidSchema,
        z.any().meta({ description: 'The AWS Ground Station ephemeris ID.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        SafeNameSchema,
        z
          .any()
          .meta({
            description:
              'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
          }),
      )
      .exactOptional(),
    priority: z
      .intersection(
        EphemerisPrioritySchema,
        z
          .any()
          .meta({
            description:
              '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
          }),
      )
      .exactOptional(),
    sourceS3Object: z
      .intersection(
        S3ObjectSchema,
        z.any().meta({ description: 'Source S3 object used for the ephemeris.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        EphemerisStatusSchema,
        z.any().meta({ description: 'The status of the ephemeris.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Ephemeris item.' })
  .meta({ ref: 'EphemerisItem' })

export type EphemerisItem = z.infer<typeof EphemerisItemSchema>

export const EphemeridesListSchema = z
  .array(EphemerisItemSchema)
  .min(1)
  .max(500)
  .meta({ ref: 'EphemeridesList' })

export type EphemeridesList = z.infer<typeof EphemeridesListSchema>

export const ListEphemeridesResponseSchema = z
  .object({
    ephemerides: z
      .intersection(EphemeridesListSchema, z.any().meta({ description: 'List of ephemerides.' }))
      .exactOptional(),
    nextToken: z
      .intersection(PaginationTokenSchema, z.any().meta({ description: 'Pagination token.' }))
      .exactOptional(),
  })
  .meta({ ref: 'ListEphemeridesResponse' })

export type ListEphemeridesResponse = z.infer<typeof ListEphemeridesResponseSchema>

export const GroundStationDataSchema = z
  .object({
    groundStationId: z
      .intersection(
        GroundStationNameSchema,
        z.any().meta({ description: 'UUID of a ground station.' }),
      )
      .exactOptional(),
    groundStationName: z
      .intersection(
        GroundStationNameSchema,
        z.any().meta({ description: 'Name of a ground station.' }),
      )
      .exactOptional(),
    region: z
      .intersection(AWSRegionSchema, z.any().meta({ description: 'Ground station Region.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about the ground station data.' })
  .meta({ ref: 'GroundStationData' })

export type GroundStationData = z.infer<typeof GroundStationDataSchema>

export const GroundStationListSchema = z
  .array(GroundStationDataSchema)
  .meta({ ref: 'GroundStationList' })

export type GroundStationList = z.infer<typeof GroundStationListSchema>

export const ListGroundStationsResponseSchema = z
  .object({
    groundStationList: z
      .intersection(
        GroundStationListSchema,
        z.any().meta({ description: 'List of ground stations.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'Next token that can be supplied in the next call to get the next page of ground stations.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'ListGroundStationsResponse' })

export type ListGroundStationsResponse = z.infer<typeof ListGroundStationsResponseSchema>

export const MissionProfileListItemSchema = z
  .object({
    missionProfileArn: z
      .intersection(
        MissionProfileArnSchema,
        z.any().meta({ description: 'ARN of a mission profile.' }),
      )
      .exactOptional(),
    missionProfileId: z
      .intersection(UuidSchema, z.any().meta({ description: 'UUID of a mission profile.' }))
      .exactOptional(),
    name: z
      .intersection(SafeNameSchema, z.any().meta({ description: 'Name of a mission profile.' }))
      .exactOptional(),
    region: z
      .intersection(AWSRegionSchema, z.any().meta({ description: 'Region of a mission profile.' }))
      .exactOptional(),
  })
  .meta({ description: 'Item in a list of mission profiles.' })
  .meta({ ref: 'MissionProfileListItem' })

export type MissionProfileListItem = z.infer<typeof MissionProfileListItemSchema>

export const MissionProfileListSchema = z
  .array(MissionProfileListItemSchema)
  .meta({ ref: 'MissionProfileList' })

export type MissionProfileList = z.infer<typeof MissionProfileListSchema>

export const ListMissionProfilesResponseSchema = z
  .object({
    missionProfileList: z
      .intersection(
        MissionProfileListSchema,
        z.any().meta({ description: 'List of mission profiles.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'Next token returned in the response of a previous <code>ListMissionProfiles</code> call. Used to get the next page of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'ListMissionProfilesResponse' })

export type ListMissionProfilesResponse = z.infer<typeof ListMissionProfilesResponseSchema>

export const SatelliteListItemSchema = z
  .object({
    currentEphemeris: z
      .intersection(
        EphemerisMetaDataSchema,
        z
          .any()
          .meta({
            description:
              'The current ephemeris being used to compute the trajectory of the satellite.',
          }),
      )
      .exactOptional(),
    groundStations: z
      .intersection(
        GroundStationIdListSchema,
        z
          .any()
          .meta({ description: 'A list of ground stations to which the satellite is on-boarded.' }),
      )
      .exactOptional(),
    noradSatelliteID: z
      .intersection(
        NoradSatelliteIDSchema,
        z.any().meta({ description: 'NORAD satellite ID number.' }),
      )
      .exactOptional(),
    satelliteArn: z
      .intersection(SatelliteArnSchema, z.any().meta({ description: 'ARN of a satellite.' }))
      .exactOptional(),
    satelliteId: z
      .intersection(UuidSchema, z.any().meta({ description: 'UUID of a satellite.' }))
      .exactOptional(),
  })
  .meta({ description: 'Item in a list of satellites.' })
  .meta({ ref: 'SatelliteListItem' })

export type SatelliteListItem = z.infer<typeof SatelliteListItemSchema>

export const SatelliteListSchema = z.array(SatelliteListItemSchema).meta({ ref: 'SatelliteList' })

export type SatelliteList = z.infer<typeof SatelliteListSchema>

export const ListSatellitesResponseSchema = z
  .object({
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'Next token that can be supplied in the next call to get the next page of satellites.',
          }),
      )
      .exactOptional(),
    satellites: z
      .intersection(SatelliteListSchema, z.any().meta({ description: 'List of satellites.' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'ListSatellitesResponse' })

export type ListSatellitesResponse = z.infer<typeof ListSatellitesResponseSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    tags: z
      .intersection(TagsMapSchema, z.any().meta({ description: 'Tags assigned to a resource.' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const RegisterAgentResponseSchema = z
  .object({
    agentId: z
      .intersection(UuidSchema, z.any().meta({ description: 'UUID of registered agent.' }))
      .exactOptional(),
  })
  .meta({ ref: 'RegisterAgentResponse' })

export type RegisterAgentResponse = z.infer<typeof RegisterAgentResponseSchema>

export const AgentCpuCoresListSchema = z
  .array(IntegerSchema)
  .min(0)
  .max(256)
  .meta({ ref: 'AgentCpuCoresList' })

export type AgentCpuCoresList = z.infer<typeof AgentCpuCoresListSchema>

export const VersionStringSchema = z
  .string()
  .regex(/^(0|[1-9]\d*)(\.(0|[1-9]\d*))*$/)
  .min(1)
  .max(64)
  .meta({ ref: 'VersionString' })

export type VersionString = z.infer<typeof VersionStringSchema>

export const ComponentTypeStringSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_]{1,64}$/)
  .meta({ ref: 'ComponentTypeString' })

export type ComponentTypeString = z.infer<typeof ComponentTypeStringSchema>

export const VersionStringListSchema = z
  .array(VersionStringSchema)
  .min(1)
  .max(20)
  .meta({ ref: 'VersionStringList' })

export type VersionStringList = z.infer<typeof VersionStringListSchema>

export const ComponentVersionSchema = z
  .object({
    componentType: z.intersection(
      ComponentTypeStringSchema,
      z.any().meta({ description: 'Component type.' }),
    ),
    versions: z.intersection(
      VersionStringListSchema,
      z.any().meta({ description: 'List of versions.' }),
    ),
  })
  .meta({ description: 'Version information for agent components.' })
  .meta({ ref: 'ComponentVersion' })

export type ComponentVersion = z.infer<typeof ComponentVersionSchema>

export const ComponentVersionListSchema = z
  .array(ComponentVersionSchema)
  .min(1)
  .max(20)
  .meta({ ref: 'ComponentVersionList' })

export type ComponentVersionList = z.infer<typeof ComponentVersionListSchema>

export const InstanceIdSchema = z
  .string()
  .regex(/^[a-z0-9-]{10,64}$/)
  .min(10)
  .max(64)
  .meta({ ref: 'InstanceId' })

export type InstanceId = z.infer<typeof InstanceIdSchema>

export const InstanceTypeSchema = z
  .string()
  .regex(/^[a-z0-9.-]{1,64}$/)
  .min(1)
  .max(64)
  .meta({ ref: 'InstanceType' })

export type InstanceType = z.infer<typeof InstanceTypeSchema>

export const CapabilityArnSchema = z.string().meta({ ref: 'CapabilityArn' })

export type CapabilityArn = z.infer<typeof CapabilityArnSchema>

export const CapabilityArnListSchema = z
  .array(CapabilityArnSchema)
  .min(1)
  .max(20)
  .meta({ ref: 'CapabilityArnList' })

export type CapabilityArnList = z.infer<typeof CapabilityArnListSchema>

export const IpAddressListSchema = z
  .array(IpV4AddressSchema)
  .min(1)
  .max(20)
  .meta({ ref: 'IpAddressList' })

export type IpAddressList = z.infer<typeof IpAddressListSchema>

export const TagResourceResponseSchema = z
  .object({})
  .meta({ description: '<p/>' })
  .meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z
  .object({})
  .meta({ description: '<p/>' })
  .meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const UpdateAgentStatusResponseSchema = z
  .object({
    agentId: z.intersection(UuidSchema, z.any().meta({ description: 'UUID of updated agent.' })),
  })
  .meta({ ref: 'UpdateAgentStatusResponse' })

export type UpdateAgentStatusResponse = z.infer<typeof UpdateAgentStatusResponseSchema>

export const SignatureMapSchema = z.record(z.string(), BooleanSchema).meta({ ref: 'SignatureMap' })

export type SignatureMap = z.infer<typeof SignatureMapSchema>

export const LongSchema = z.int().meta({ ref: 'Long' })

export type Long = z.infer<typeof LongSchema>

export const ComponentStatusDataSchema = z
  .object({
    bytesReceived: z
      .intersection(LongSchema, z.any().meta({ description: 'Bytes received by the component.' }))
      .exactOptional(),
    bytesSent: z
      .intersection(LongSchema, z.any().meta({ description: 'Bytes sent by the component.' }))
      .exactOptional(),
    capabilityArn: z.intersection(
      CapabilityArnSchema,
      z.any().meta({ description: 'Capability ARN of the component.' }),
    ),
    componentType: z.intersection(
      ComponentTypeStringSchema,
      z.any().meta({ description: 'The Component type.' }),
    ),
    dataflowId: z.intersection(
      UuidSchema,
      z.any().meta({ description: 'Dataflow UUID associated with the component.' }),
    ),
    packetsDropped: z
      .intersection(LongSchema, z.any().meta({ description: 'Packets dropped by component.' }))
      .exactOptional(),
    status: z.intersection(AgentStatusSchema, z.any().meta({ description: 'Component status.' })),
  })
  .meta({ description: 'Data on the status of agent components.' })
  .meta({ ref: 'ComponentStatusData' })

export type ComponentStatusData = z.infer<typeof ComponentStatusDataSchema>

export const AgentDetailsSchema = z
  .object({
    agentCpuCores: z
      .intersection(
        AgentCpuCoresListSchema,
        z.any().meta({ description: 'List of CPU cores reserved for the agent.' }),
      )
      .exactOptional(),
    agentVersion: z.intersection(
      VersionStringSchema,
      z.any().meta({ description: 'Current agent version.' }),
    ),
    componentVersions: z.intersection(
      ComponentVersionListSchema,
      z.any().meta({ description: 'List of versions being used by agent components.' }),
    ),
    instanceId: z.intersection(
      InstanceIdSchema,
      z.any().meta({ description: 'ID of EC2 instance agent is running on.' }),
    ),
    instanceType: z.intersection(
      InstanceTypeSchema,
      z.any().meta({ description: 'Type of EC2 instance agent is running on.' }),
    ),
    reservedCpuCores: z
      .intersection(
        AgentCpuCoresListSchema,
        z
          .any()
          .meta({
            description:
              '<note> <p>This field should not be used. Use agentCpuCores instead.</p> </note> <p>List of CPU cores reserved for processes other than the agent running on the EC2 instance.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Detailed information about the agent.' })
  .meta({ ref: 'AgentDetails' })

export type AgentDetails = z.infer<typeof AgentDetailsSchema>

export const AggregateStatusSchema = z
  .object({
    signatureMap: z
      .intersection(
        SignatureMapSchema,
        z.any().meta({ description: 'Sparse map of failure signatures.' }),
      )
      .exactOptional(),
    status: z.intersection(AgentStatusSchema, z.any().meta({ description: 'Aggregate status.' })),
  })
  .meta({ description: 'Aggregate status of Agent components.' })
  .meta({ ref: 'AggregateStatus' })

export type AggregateStatus = z.infer<typeof AggregateStatusSchema>

export const AnyArnSchema = z
  .string()
  .regex(/^(arn:aws:)[\s\S]{0,1024}$/)
  .min(5)
  .max(1024)
  .meta({ ref: 'AnyArn' })

export type AnyArn = z.infer<typeof AnyArnSchema>

export const CancelContactRequestSchema = z
  .object({})
  .meta({ description: '<p/>' })
  .meta({ ref: 'CancelContactRequest' })

export type CancelContactRequest = z.infer<typeof CancelContactRequestSchema>

export const ComponentStatusListSchema = z
  .array(ComponentStatusDataSchema)
  .min(0)
  .max(20)
  .meta({ ref: 'ComponentStatusList' })

export type ComponentStatusList = z.infer<typeof ComponentStatusListSchema>

export const CreateConfigRequestSchema = z
  .object({
    configData: z.intersection(
      ConfigTypeDataSchema,
      z.any().meta({ description: 'Parameters of a <code>Config</code>.' }),
    ),
    name: z.intersection(
      SafeNameSchema,
      z.any().meta({ description: 'Name of a <code>Config</code>.' }),
    ),
    tags: z
      .intersection(
        TagsMapSchema,
        z.any().meta({ description: 'Tags assigned to a <code>Config</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'CreateConfigRequest' })

export type CreateConfigRequest = z.infer<typeof CreateConfigRequestSchema>

export const CreateDataflowEndpointGroupRequestSchema = z
  .object({
    contactPostPassDurationSeconds: z
      .intersection(
        DataflowEndpointGroupDurationInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'Amount of time, in seconds, after a contact ends that the Ground Station Dataflow Endpoint Group will be in a <code>POSTPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>POSTPASS</code> state.',
          }),
      )
      .exactOptional(),
    contactPrePassDurationSeconds: z
      .intersection(
        DataflowEndpointGroupDurationInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'Amount of time, in seconds, before a contact starts that the Ground Station Dataflow Endpoint Group will be in a <code>PREPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>PREPASS</code> state.',
          }),
      )
      .exactOptional(),
    endpointDetails: z.intersection(
      EndpointDetailsListSchema,
      z
        .any()
        .meta({ description: 'Endpoint details of each endpoint in the dataflow endpoint group.' }),
    ),
    tags: z
      .intersection(
        TagsMapSchema,
        z.any().meta({ description: 'Tags of a dataflow endpoint group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'CreateDataflowEndpointGroupRequest' })

export type CreateDataflowEndpointGroupRequest = z.infer<
  typeof CreateDataflowEndpointGroupRequestSchema
>

export const EphemerisDataSchema = z
  .object({ oem: OEMEphemerisSchema.exactOptional(), tle: TLEEphemerisSchema.exactOptional() })
  .meta({ description: 'Ephemeris data.' })
  .meta({ ref: 'EphemerisData' })

export type EphemerisData = z.infer<typeof EphemerisDataSchema>

export const CustomerEphemerisPrioritySchema = z
  .int()
  .min(1)
  .max(99999)
  .meta({ ref: 'CustomerEphemerisPriority' })

export type CustomerEphemerisPriority = z.infer<typeof CustomerEphemerisPrioritySchema>

export const CreateEphemerisRequestSchema = z
  .object({
    enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether to set the ephemeris status to <code>ENABLED</code> after validation.</p> <p>Setting this to false will set the ephemeris status to <code>DISABLED</code> after validation.</p>',
          }),
      )
      .exactOptional(),
    ephemeris: z
      .intersection(EphemerisDataSchema, z.any().meta({ description: 'Ephemeris data.' }))
      .exactOptional(),
    expirationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'An overall expiration time for the ephemeris in UTC, after which it will become <code>EXPIRED</code>.',
          }),
      )
      .exactOptional(),
    kmsKeyArn: z
      .intersection(
        KeyArnSchema,
        z
          .any()
          .meta({
            description: 'The ARN of a KMS key used to encrypt the ephemeris in Ground Station.',
          }),
      )
      .exactOptional(),
    name: z.intersection(
      SafeNameSchema,
      z
        .any()
        .meta({
          description:
            'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
        }),
    ),
    priority: z
      .intersection(
        CustomerEphemerisPrioritySchema,
        z
          .any()
          .meta({
            description:
              '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
          }),
      )
      .exactOptional(),
    satelliteId: z.intersection(
      UuidSchema,
      z.any().meta({ description: 'AWS Ground Station satellite ID for this ephemeris.' }),
    ),
    tags: z
      .intersection(TagsMapSchema, z.any().meta({ description: 'Tags assigned to an ephemeris.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateEphemerisRequest' })

export type CreateEphemerisRequest = z.infer<typeof CreateEphemerisRequestSchema>

export const CreateMissionProfileRequestSchema = z
  .object({
    contactPostPassDurationSeconds: z
      .intersection(
        DurationInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          }),
      )
      .exactOptional(),
    contactPrePassDurationSeconds: z
      .intersection(
        DurationInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
          }),
      )
      .exactOptional(),
    dataflowEdges: z.intersection(
      DataflowEdgeListSchema,
      z
        .any()
        .meta({
          description:
            'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
        }),
    ),
    minimumViableContactDurationSeconds: z.intersection(
      PositiveDurationInSecondsSchema,
      z
        .any()
        .meta({
          description:
            'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
        }),
    ),
    name: z.intersection(
      SafeNameSchema,
      z.any().meta({ description: 'Name of a mission profile.' }),
    ),
    streamsKmsKey: z
      .intersection(
        KmsKeySchema,
        z.any().meta({ description: 'KMS key to use for encrypting streams.' }),
      )
      .exactOptional(),
    streamsKmsRole: z
      .intersection(
        RoleArnSchema,
        z.any().meta({ description: 'Role to use for encrypting streams with KMS key.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagsMapSchema,
        z.any().meta({ description: 'Tags assigned to a mission profile.' }),
      )
      .exactOptional(),
    trackingConfigArn: z.intersection(
      ConfigArnSchema,
      z.any().meta({ description: 'ARN of a tracking <code>Config</code>.' }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'CreateMissionProfileRequest' })

export type CreateMissionProfileRequest = z.infer<typeof CreateMissionProfileRequestSchema>

export const DeleteConfigRequestSchema = z
  .object({})
  .meta({ description: '<p/>' })
  .meta({ ref: 'DeleteConfigRequest' })

export type DeleteConfigRequest = z.infer<typeof DeleteConfigRequestSchema>

export const DeleteDataflowEndpointGroupRequestSchema = z
  .object({})
  .meta({ description: '<p/>' })
  .meta({ ref: 'DeleteDataflowEndpointGroupRequest' })

export type DeleteDataflowEndpointGroupRequest = z.infer<
  typeof DeleteDataflowEndpointGroupRequestSchema
>

export const DeleteEphemerisRequestSchema = z.object({}).meta({ ref: 'DeleteEphemerisRequest' })

export type DeleteEphemerisRequest = z.infer<typeof DeleteEphemerisRequestSchema>

export const DeleteMissionProfileRequestSchema = z
  .object({})
  .meta({ description: '<p/>' })
  .meta({ ref: 'DeleteMissionProfileRequest' })

export type DeleteMissionProfileRequest = z.infer<typeof DeleteMissionProfileRequestSchema>

export const DescribeContactRequestSchema = z
  .object({})
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeContactRequest' })

export type DescribeContactRequest = z.infer<typeof DescribeContactRequestSchema>

export const DescribeEphemerisRequestSchema = z.object({}).meta({ ref: 'DescribeEphemerisRequest' })

export type DescribeEphemerisRequest = z.infer<typeof DescribeEphemerisRequestSchema>

export const DiscoveryDataSchema = z
  .object({
    capabilityArns: z.intersection(
      CapabilityArnListSchema,
      z.any().meta({ description: 'List of capabilities to associate with agent.' }),
    ),
    privateIpAddresses: z.intersection(
      IpAddressListSchema,
      z.any().meta({ description: 'List of private IP addresses to associate with agent.' }),
    ),
    publicIpAddresses: z.intersection(
      IpAddressListSchema,
      z.any().meta({ description: 'List of public IP addresses to associate with agent.' }),
    ),
  })
  .meta({ description: 'Data for agent discovery.' })
  .meta({ ref: 'DiscoveryData' })

export type DiscoveryData = z.infer<typeof DiscoveryDataSchema>

export const EphemerisStatusListSchema = z
  .array(EphemerisStatusSchema)
  .min(0)
  .max(500)
  .meta({ ref: 'EphemerisStatusList' })

export type EphemerisStatusList = z.infer<typeof EphemerisStatusListSchema>

export const GetAgentConfigurationRequestSchema = z
  .object({})
  .meta({ ref: 'GetAgentConfigurationRequest' })

export type GetAgentConfigurationRequest = z.infer<typeof GetAgentConfigurationRequestSchema>

export const GetConfigRequestSchema = z
  .object({})
  .meta({ description: '<p/>' })
  .meta({ ref: 'GetConfigRequest' })

export type GetConfigRequest = z.infer<typeof GetConfigRequestSchema>

export const GetDataflowEndpointGroupRequestSchema = z
  .object({})
  .meta({ description: '<p/>' })
  .meta({ ref: 'GetDataflowEndpointGroupRequest' })

export type GetDataflowEndpointGroupRequest = z.infer<typeof GetDataflowEndpointGroupRequestSchema>

export const MonthSchema = z.int().min(1).max(12).meta({ ref: 'Month' })

export type Month = z.infer<typeof MonthSchema>

export const YearSchema = z.int().min(2018).max(3000).meta({ ref: 'Year' })

export type Year = z.infer<typeof YearSchema>

export const GetMinuteUsageRequestSchema = z
  .object({
    month: z.intersection(
      MonthSchema,
      z.any().meta({ description: 'The month being requested, with a value of 1-12.' }),
    ),
    year: z.intersection(
      YearSchema,
      z.any().meta({ description: 'The year being requested, in the format of YYYY.' }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'GetMinuteUsageRequest' })

export type GetMinuteUsageRequest = z.infer<typeof GetMinuteUsageRequestSchema>

export const GetMissionProfileRequestSchema = z
  .object({})
  .meta({ description: '<p/>' })
  .meta({ ref: 'GetMissionProfileRequest' })

export type GetMissionProfileRequest = z.infer<typeof GetMissionProfileRequestSchema>

export const GetSatelliteRequestSchema = z
  .object({})
  .meta({ description: '<p/>' })
  .meta({ ref: 'GetSatelliteRequest' })

export type GetSatelliteRequest = z.infer<typeof GetSatelliteRequestSchema>

export const PaginationMaxResultsSchema = z
  .int()
  .min(0)
  .max(100)
  .meta({ ref: 'PaginationMaxResults' })

export type PaginationMaxResults = z.infer<typeof PaginationMaxResultsSchema>

export const ListConfigsRequestSchema = z
  .object({})
  .meta({ description: '<p/>' })
  .meta({ ref: 'ListConfigsRequest' })

export type ListConfigsRequest = z.infer<typeof ListConfigsRequestSchema>

export const StatusListSchema = z
  .array(ContactStatusSchema)
  .min(0)
  .max(500)
  .meta({ ref: 'StatusList' })

export type StatusList = z.infer<typeof StatusListSchema>

export const ListContactsRequestSchema = z
  .object({
    endTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'End time of a contact in UTC.' }),
    ),
    groundStation: z
      .intersection(
        GroundStationNameSchema,
        z.any().meta({ description: 'Name of a ground station.' }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        PaginationMaxResultsSchema,
        z.any().meta({ description: 'Maximum number of contacts returned.' }),
      )
      .exactOptional(),
    missionProfileArn: z
      .intersection(
        MissionProfileArnSchema,
        z.any().meta({ description: 'ARN of a mission profile.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'Next token returned in the request of a previous <code>ListContacts</code> call. Used to get the next page of results.',
          }),
      )
      .exactOptional(),
    satelliteArn: z
      .intersection(SatelliteArnSchema, z.any().meta({ description: 'ARN of a satellite.' }))
      .exactOptional(),
    startTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'Start time of a contact in UTC.' }),
    ),
    statusList: z.intersection(
      StatusListSchema,
      z.any().meta({ description: 'Status of a contact reservation.' }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'ListContactsRequest' })

export type ListContactsRequest = z.infer<typeof ListContactsRequestSchema>

export const ListDataflowEndpointGroupsRequestSchema = z
  .object({})
  .meta({ description: '<p/>' })
  .meta({ ref: 'ListDataflowEndpointGroupsRequest' })

export type ListDataflowEndpointGroupsRequest = z.infer<
  typeof ListDataflowEndpointGroupsRequestSchema
>

export const ListEphemeridesRequestSchema = z
  .object({
    endTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The end time to list in UTC. The operation will return an ephemeris if its expiration time is within the time range defined by the <code>startTime</code> and <code>endTime</code>.',
        }),
    ),
    satelliteId: z.intersection(
      UuidSchema,
      z.any().meta({ description: 'The AWS Ground Station satellite ID to list ephemeris for.' }),
    ),
    startTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The start time to list in UTC. The operation will return an ephemeris if its expiration time is within the time range defined by the <code>startTime</code> and <code>endTime</code>.',
        }),
    ),
    statusList: z
      .intersection(
        EphemerisStatusListSchema,
        z.any().meta({ description: 'The list of ephemeris status to return.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListEphemeridesRequest' })

export type ListEphemeridesRequest = z.infer<typeof ListEphemeridesRequestSchema>

export const ListGroundStationsRequestSchema = z
  .object({})
  .meta({ description: '<p/>' })
  .meta({ ref: 'ListGroundStationsRequest' })

export type ListGroundStationsRequest = z.infer<typeof ListGroundStationsRequestSchema>

export const ListMissionProfilesRequestSchema = z
  .object({})
  .meta({ description: '<p/>' })
  .meta({ ref: 'ListMissionProfilesRequest' })

export type ListMissionProfilesRequest = z.infer<typeof ListMissionProfilesRequestSchema>

export const ListSatellitesRequestSchema = z
  .object({})
  .meta({ description: '<p/>' })
  .meta({ ref: 'ListSatellitesRequest' })

export type ListSatellitesRequest = z.infer<typeof ListSatellitesRequestSchema>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ description: '<p/>' })
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const RegisterAgentRequestSchema = z
  .object({
    agentDetails: z.intersection(
      AgentDetailsSchema,
      z.any().meta({ description: 'Detailed information about the agent being registered.' }),
    ),
    discoveryData: z.intersection(
      DiscoveryDataSchema,
      z
        .any()
        .meta({
          description: 'Data for associating an agent with the capabilities it is managing.',
        }),
    ),
  })
  .meta({ ref: 'RegisterAgentRequest' })

export type RegisterAgentRequest = z.infer<typeof RegisterAgentRequestSchema>

export const ReserveContactRequestSchema = z
  .object({
    endTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'End time of a contact in UTC.' }),
    ),
    groundStation: z.intersection(
      GroundStationNameSchema,
      z.any().meta({ description: 'Name of a ground station.' }),
    ),
    missionProfileArn: z.intersection(
      MissionProfileArnSchema,
      z.any().meta({ description: 'ARN of a mission profile.' }),
    ),
    satelliteArn: z.intersection(
      SatelliteArnSchema,
      z.any().meta({ description: 'ARN of a satellite' }),
    ),
    startTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'Start time of a contact in UTC.' }),
    ),
    tags: z
      .intersection(TagsMapSchema, z.any().meta({ description: 'Tags assigned to a contact.' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'ReserveContactRequest' })

export type ReserveContactRequest = z.infer<typeof ReserveContactRequestSchema>

export const TagKeysSchema = z.array(UnboundedStringSchema).min(0).max(500).meta({ ref: 'TagKeys' })

export type TagKeys = z.infer<typeof TagKeysSchema>

export const TagResourceRequestSchema = z
  .object({
    tags: z.intersection(
      TagsMapSchema,
      z.any().meta({ description: 'Tags assigned to a resource.' }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z
  .object({})
  .meta({ description: '<p/>' })
  .meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAgentStatusRequestSchema = z
  .object({
    aggregateStatus: z.intersection(
      AggregateStatusSchema,
      z.any().meta({ description: 'Aggregate status for agent.' }),
    ),
    componentStatuses: z.intersection(
      ComponentStatusListSchema,
      z.any().meta({ description: 'List of component statuses for agent.' }),
    ),
    taskId: z.intersection(UuidSchema, z.any().meta({ description: 'GUID of agent task.' })),
  })
  .meta({ ref: 'UpdateAgentStatusRequest' })

export type UpdateAgentStatusRequest = z.infer<typeof UpdateAgentStatusRequestSchema>

export const UpdateConfigRequestSchema = z
  .object({
    configData: z.intersection(
      ConfigTypeDataSchema,
      z.any().meta({ description: 'Parameters of a <code>Config</code>.' }),
    ),
    name: z.intersection(
      SafeNameSchema,
      z.any().meta({ description: 'Name of a <code>Config</code>.' }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'UpdateConfigRequest' })

export type UpdateConfigRequest = z.infer<typeof UpdateConfigRequestSchema>

export const UpdateEphemerisRequestSchema = z
  .object({
    enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Whether the ephemeris is enabled or not. Changing this value will not require the ephemeris to be re-validated.',
        }),
    ),
    name: z
      .intersection(
        SafeNameSchema,
        z
          .any()
          .meta({
            description:
              'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
          }),
      )
      .exactOptional(),
    priority: z
      .intersection(
        EphemerisPrioritySchema,
        z
          .any()
          .meta({
            description:
              '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateEphemerisRequest' })

export type UpdateEphemerisRequest = z.infer<typeof UpdateEphemerisRequestSchema>

export const UpdateMissionProfileRequestSchema = z
  .object({
    contactPostPassDurationSeconds: z
      .intersection(
        DurationInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          }),
      )
      .exactOptional(),
    contactPrePassDurationSeconds: z
      .intersection(
        DurationInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          }),
      )
      .exactOptional(),
    dataflowEdges: z
      .intersection(
        DataflowEdgeListSchema,
        z
          .any()
          .meta({
            description:
              'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
          }),
      )
      .exactOptional(),
    minimumViableContactDurationSeconds: z
      .intersection(
        PositiveDurationInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(SafeNameSchema, z.any().meta({ description: 'Name of a mission profile.' }))
      .exactOptional(),
    streamsKmsKey: z
      .intersection(
        KmsKeySchema,
        z.any().meta({ description: 'KMS key to use for encrypting streams.' }),
      )
      .exactOptional(),
    streamsKmsRole: z
      .intersection(
        RoleArnSchema,
        z.any().meta({ description: 'Role to use for encrypting streams with KMS key.' }),
      )
      .exactOptional(),
    trackingConfigArn: z
      .intersection(
        ConfigArnSchema,
        z.any().meta({ description: 'ARN of a tracking <code>Config</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'UpdateMissionProfileRequest' })

export type UpdateMissionProfileRequest = z.infer<typeof UpdateMissionProfileRequestSchema>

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
