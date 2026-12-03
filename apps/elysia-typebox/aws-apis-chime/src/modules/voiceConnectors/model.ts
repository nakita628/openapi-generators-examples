import { t, type UnwrapSchema } from 'elysia'
import {
  AreaCodeSchema,
  BooleanSchema,
  CallingRegionListSchema,
  CapabilitySchema,
  CountrySchema,
  CpsLimitSchema,
  CredentialSchema,
  DNISEmergencyCallingConfigurationListSchema,
  DataRetentionInHoursSchema,
  E164PhoneNumberSchema,
  OriginationRouteListSchema,
  SensitiveStringSchema,
  StreamingNotificationTargetListSchema,
  StringListSchema,
} from '../../components/schemas'

export const VoiceConnectorsModel = {
  ListProxySessionsParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 128 }),
  }),
  ListProxySessionsQuery: t.Object({
    status: t.Optional(t.UnionEnum(['Open', 'InProgress', 'Closed'], { default: undefined })),
    'next-token': t.Optional(t.String({ maxLength: 65535 })),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 99 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListProxySessionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateProxySessionParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 128 }),
  }),
  CreateProxySessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateProxySessionBody: t.Object({
    ParticipantPhoneNumbers: t.Array(E164PhoneNumberSchema, {
      minItems: 2,
      maxItems: 2,
      description: 'The participant phone numbers.',
    }),
    Name: t.Optional(
      t.String({
        pattern: '^$|^[a-zA-Z0-9 ]{0,30}$',
        description: 'The name of the proxy session.',
      }),
    ),
    ExpiryMinutes: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'The number of minutes allowed for the proxy session.',
      }),
    ),
    Capabilities: t.Array(CapabilitySchema, { description: 'The proxy session capabilities.' }),
    NumberSelectionBehavior: t.Optional(
      t.UnionEnum(['PreferSticky', 'AvoidSticky'], {
        description:
          'The preference for proxy phone number reuse, or stickiness, between the same participants across sessions.',
        default: undefined,
      }),
    ),
    GeoMatchLevel: t.Optional(
      t.UnionEnum(['Country', 'AreaCode'], {
        description:
          'The preference for matching the country or area code of the proxy phone number with that of the first participant.',
        default: undefined,
      }),
    ),
    GeoMatchParams: t.Optional(
      t.Object(
        {
          Country: t.Optional(t.Intersect([CountrySchema, t.Unknown()])),
          AreaCode: t.Optional(t.Intersect([AreaCodeSchema, t.Unknown()])),
        },
        {
          description:
            'The country and area code for a proxy phone number in a proxy phone session.',
        },
      ),
    ),
  }),
  ListVoiceConnectorsQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 99 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListVoiceConnectorsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateVoiceConnectorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateVoiceConnectorBody: t.Object({
    Name: t.String({
      minLength: 1,
      maxLength: 256,
      description: 'The name of the Amazon Chime Voice Connector.',
    }),
    AwsRegion: t.Optional(
      t.UnionEnum(['us-east-1', 'us-west-2'], {
        description:
          ' The AWS Region in which the Amazon Chime Voice Connector is created. Default value: <code>us-east-1</code> . ',
        default: undefined,
      }),
    ),
    RequireEncryption: t.Boolean({
      description: 'When enabled, requires encryption for the Amazon Chime Voice Connector.',
    }),
  }),
  GetProxySessionParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 128 }),
    proxySessionId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 128 }),
  }),
  GetProxySessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateProxySessionParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 128 }),
    proxySessionId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 128 }),
  }),
  UpdateProxySessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateProxySessionBody: t.Object({
    Capabilities: t.Array(CapabilitySchema, { description: 'The proxy session capabilities.' }),
    ExpiryMinutes: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'The number of minutes allowed for the proxy session.',
      }),
    ),
  }),
  DeleteProxySessionParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 128 }),
    proxySessionId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 128 }),
  }),
  DeleteProxySessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetVoiceConnectorParams: t.Object({ voiceConnectorId: t.String({ pattern: '.*\\S.*' }) }),
  GetVoiceConnectorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateVoiceConnectorParams: t.Object({ voiceConnectorId: t.String({ pattern: '.*\\S.*' }) }),
  UpdateVoiceConnectorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateVoiceConnectorBody: t.Object({
    Name: t.String({
      minLength: 1,
      maxLength: 256,
      description: 'The name of the Amazon Chime Voice Connector.',
    }),
    RequireEncryption: t.Boolean({
      description: 'When enabled, requires encryption for the Amazon Chime Voice Connector.',
    }),
  }),
  DeleteVoiceConnectorParams: t.Object({ voiceConnectorId: t.String({ pattern: '.*\\S.*' }) }),
  DeleteVoiceConnectorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetVoiceConnectorEmergencyCallingConfigurationParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*' }),
  }),
  GetVoiceConnectorEmergencyCallingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutVoiceConnectorEmergencyCallingConfigurationParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*' }),
  }),
  PutVoiceConnectorEmergencyCallingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutVoiceConnectorEmergencyCallingConfigurationBody: t.Object({
    EmergencyCallingConfiguration: t.Object(
      { DNIS: t.Optional(t.Intersect([DNISEmergencyCallingConfigurationListSchema, t.Unknown()])) },
      {
        description:
          'The emergency calling configuration details associated with an Amazon Chime Voice Connector.',
      },
    ),
  }),
  DeleteVoiceConnectorEmergencyCallingConfigurationParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*' }),
  }),
  DeleteVoiceConnectorEmergencyCallingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetVoiceConnectorOriginationParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*' }),
  }),
  GetVoiceConnectorOriginationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutVoiceConnectorOriginationParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*' }),
  }),
  PutVoiceConnectorOriginationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutVoiceConnectorOriginationBody: t.Object({
    Origination: t.Object(
      {
        Routes: t.Optional(t.Intersect([OriginationRouteListSchema, t.Unknown()])),
        Disabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
      },
      {
        description:
          '<p>Origination settings enable your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
      },
    ),
  }),
  DeleteVoiceConnectorOriginationParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*' }),
  }),
  DeleteVoiceConnectorOriginationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetVoiceConnectorProxyParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 128 }),
  }),
  GetVoiceConnectorProxyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutVoiceConnectorProxyParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 128 }),
  }),
  PutVoiceConnectorProxyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutVoiceConnectorProxyBody: t.Object({
    DefaultSessionExpiryMinutes: t.Integer({
      maximum: 9007199254740991,
      description: 'The default number of minutes allowed for proxy sessions.',
    }),
    PhoneNumberPoolCountries: t.Array(CountrySchema, {
      minItems: 1,
      maxItems: 100,
      description: 'The countries for proxy phone numbers to be selected from.',
    }),
    FallBackPhoneNumber: t.Optional(
      t.String({
        pattern: '^\\+?[1-9]\\d{1,14}$',
        description: 'The phone number to route calls to after a proxy session expires.',
      }),
    ),
    Disabled: t.Optional(
      t.Boolean({
        description:
          'When true, stops proxy sessions from being created on the specified Amazon Chime Voice Connector.',
      }),
    ),
  }),
  DeleteVoiceConnectorProxyParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 128 }),
  }),
  DeleteVoiceConnectorProxyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetVoiceConnectorStreamingConfigurationParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*' }),
  }),
  GetVoiceConnectorStreamingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutVoiceConnectorStreamingConfigurationParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*' }),
  }),
  PutVoiceConnectorStreamingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutVoiceConnectorStreamingConfigurationBody: t.Object({
    StreamingConfiguration: t.Object(
      {
        DataRetentionInHours: t.Optional(t.Intersect([DataRetentionInHoursSchema, t.Unknown()])),
        Disabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        StreamingNotificationTargets: t.Optional(
          t.Intersect([StreamingNotificationTargetListSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'The streaming configuration associated with an Amazon Chime Voice Connector. Specifies whether media streaming is enabled for sending to Amazon Kinesis, and shows the retention period for the Amazon Kinesis data, in hours.',
      },
    ),
  }),
  DeleteVoiceConnectorStreamingConfigurationParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*' }),
  }),
  DeleteVoiceConnectorStreamingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetVoiceConnectorTerminationParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*' }),
  }),
  GetVoiceConnectorTerminationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutVoiceConnectorTerminationParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*' }),
  }),
  PutVoiceConnectorTerminationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutVoiceConnectorTerminationBody: t.Object({
    Termination: t.Object(
      {
        CpsLimit: t.Optional(t.Intersect([CpsLimitSchema, t.Unknown()])),
        DefaultPhoneNumber: t.Optional(t.Intersect([E164PhoneNumberSchema, t.Unknown()])),
        CallingRegions: t.Optional(t.Intersect([CallingRegionListSchema, t.Unknown()])),
        CidrAllowedList: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
        Disabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
      },
      {
        description:
          'Termination settings enable your SIP hosts to make outbound calls using your Amazon Chime Voice Connector.',
      },
    ),
  }),
  DeleteVoiceConnectorTerminationParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*' }),
  }),
  DeleteVoiceConnectorTerminationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteVoiceConnectorTerminationCredentialsParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*' }),
  }),
  DeleteVoiceConnectorTerminationCredentialsQuery: t.Object({ operation: t.Literal('delete') }),
  DeleteVoiceConnectorTerminationCredentialsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteVoiceConnectorTerminationCredentialsBody: t.Object({
    Usernames: t.Array(SensitiveStringSchema, {
      description:
        'The RFC2617 compliant username associated with the SIP credentials, in US-ASCII format.',
    }),
  }),
  GetVoiceConnectorLoggingConfigurationParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*' }),
  }),
  GetVoiceConnectorLoggingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutVoiceConnectorLoggingConfigurationParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*' }),
  }),
  PutVoiceConnectorLoggingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutVoiceConnectorLoggingConfigurationBody: t.Object({
    LoggingConfiguration: t.Object(
      {
        EnableSIPLogs: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        EnableMediaMetricLogs: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
      },
      {
        description:
          'The logging configuration associated with an Amazon Chime Voice Connector. Specifies whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
      },
    ),
  }),
  GetVoiceConnectorTerminationHealthParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*' }),
  }),
  GetVoiceConnectorTerminationHealthHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListVoiceConnectorTerminationCredentialsParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*' }),
  }),
  ListVoiceConnectorTerminationCredentialsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutVoiceConnectorTerminationCredentialsParams: t.Object({
    voiceConnectorId: t.String({ pattern: '.*\\S.*' }),
  }),
  PutVoiceConnectorTerminationCredentialsQuery: t.Object({ operation: t.Literal('put') }),
  PutVoiceConnectorTerminationCredentialsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutVoiceConnectorTerminationCredentialsBody: t.Object({
    Credentials: t.Optional(
      t.Array(CredentialSchema, { description: 'The termination SIP credentials.' }),
    ),
  }),
} as const

export type VoiceConnectorsModel = {
  [k in keyof typeof VoiceConnectorsModel]: UnwrapSchema<(typeof VoiceConnectorsModel)[k]>
}
