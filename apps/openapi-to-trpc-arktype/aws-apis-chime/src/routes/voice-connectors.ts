import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AreaCodeSchema,
  AssociatePhoneNumbersWithVoiceConnectorResponseSchema,
  BooleanSchema,
  CallingRegionListSchema,
  CapabilitySchema,
  CountrySchema,
  CpsLimitSchema,
  CreateProxySessionResponseSchema,
  CreateVoiceConnectorResponseSchema,
  CredentialSchema,
  DNISEmergencyCallingConfigurationListSchema,
  DataRetentionInHoursSchema,
  DisassociatePhoneNumbersFromVoiceConnectorResponseSchema,
  E164PhoneNumberSchema,
  GetProxySessionResponseSchema,
  GetVoiceConnectorEmergencyCallingConfigurationResponseSchema,
  GetVoiceConnectorLoggingConfigurationResponseSchema,
  GetVoiceConnectorOriginationResponseSchema,
  GetVoiceConnectorProxyResponseSchema,
  GetVoiceConnectorResponseSchema,
  GetVoiceConnectorStreamingConfigurationResponseSchema,
  GetVoiceConnectorTerminationHealthResponseSchema,
  GetVoiceConnectorTerminationResponseSchema,
  ListProxySessionsResponseSchema,
  ListVoiceConnectorTerminationCredentialsResponseSchema,
  ListVoiceConnectorsResponseSchema,
  OriginationRouteListSchema,
  PutVoiceConnectorEmergencyCallingConfigurationResponseSchema,
  PutVoiceConnectorLoggingConfigurationResponseSchema,
  PutVoiceConnectorOriginationResponseSchema,
  PutVoiceConnectorProxyResponseSchema,
  PutVoiceConnectorStreamingConfigurationResponseSchema,
  PutVoiceConnectorTerminationResponseSchema,
  SensitiveStringSchema,
  StreamingNotificationTargetListSchema,
  StringListSchema,
  UpdateProxySessionResponseSchema,
  UpdateVoiceConnectorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const voiceConnectorsRouter = t.router({
  postVoiceConnectorsVoiceConnectorIdOperationAssociatePhoneNumbers: t.procedure
    .input(
      type({
        voiceConnectorId: type('string').and(/.*\S.*/),
        operation: "'associate-phone-numbers'",
        E164PhoneNumbers: type(E164PhoneNumberSchema)
          .array()
          .describe('List of phone numbers, in E.164 format.'),
        'ForceAssociate?': type('boolean').describe(
          'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
        ),
      }),
    )
    .output(AssociatePhoneNumbersWithVoiceConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdProxySessions: t.procedure
    .input(
      type({
        voiceConnectorId: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'status?': "'Open' | 'InProgress' | 'Closed'",
        'next-token?': type('string').narrow(
          (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
        ),
        'max-results?': 'number.integer >= 1 & number.integer <= 99',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListProxySessionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectorsVoiceConnectorIdProxySessions: t.procedure
    .input(
      type({
        voiceConnectorId: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        ParticipantPhoneNumbers: type(type(E164PhoneNumberSchema).array())
          .and(type('unknown[] == 2'))
          .describe('The participant phone numbers.'),
        'Name?': type('string')
          .and(/^$|^[a-zA-Z0-9 ]{0,30}$/)
          .describe('The name of the proxy session.'),
        'ExpiryMinutes?': type('number.integer >= 1').describe(
          'The number of minutes allowed for the proxy session.',
        ),
        Capabilities: type(CapabilitySchema).array().describe('The proxy session capabilities.'),
        'NumberSelectionBehavior?': type("'PreferSticky' | 'AvoidSticky'").describe(
          'The preference for proxy phone number reuse, or stickiness, between the same participants across sessions.',
        ),
        'GeoMatchLevel?': type("'Country' | 'AreaCode'").describe(
          'The preference for matching the country or area code of the proxy phone number with that of the first participant.',
        ),
        'GeoMatchParams?': type({
          'Country?': type(CountrySchema).and(type('unknown').describe('The country.')),
          'AreaCode?': type(AreaCodeSchema).and(type('unknown').describe('The area code.')),
        }).describe('The country and area code for a proxy phone number in a proxy phone session.'),
      }),
    )
    .output(CreateProxySessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectors: t.procedure
    .input(
      type({
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 99',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListVoiceConnectorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectors: t.procedure
    .input(
      type({
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the Amazon Chime Voice Connector.'),
        'AwsRegion?': type("'us-east-1' | 'us-west-2'").describe(
          ' The AWS Region in which the Amazon Chime Voice Connector is created. Default value: <code>us-east-1</code> . ',
        ),
        RequireEncryption: type('boolean').describe(
          'When enabled, requires encryption for the Amazon Chime Voice Connector.',
        ),
      }),
    )
    .output(CreateVoiceConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionId: t.procedure
    .input(
      type({
        voiceConnectorId: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        proxySessionId: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(GetProxySessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionId: t.procedure
    .input(
      type({
        voiceConnectorId: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        proxySessionId: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        Capabilities: type(CapabilitySchema).array().describe('The proxy session capabilities.'),
        'ExpiryMinutes?': type('number.integer >= 1').describe(
          'The number of minutes allowed for the proxy session.',
        ),
      }),
    )
    .output(UpdateProxySessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionId: t.procedure
    .input(
      type({
        voiceConnectorId: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        proxySessionId: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorId: t.procedure
    .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
    .output(GetVoiceConnectorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorsVoiceConnectorId: t.procedure
    .input(
      type({
        voiceConnectorId: type('string').and(/.*\S.*/),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the Amazon Chime Voice Connector.'),
        RequireEncryption: type('boolean').describe(
          'When enabled, requires encryption for the Amazon Chime Voice Connector.',
        ),
      }),
    )
    .output(UpdateVoiceConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorsVoiceConnectorId: t.procedure
    .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdEmergencyCallingConfiguration: t.procedure
    .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
    .output(GetVoiceConnectorEmergencyCallingConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorsVoiceConnectorIdEmergencyCallingConfiguration: t.procedure
    .input(
      type({
        voiceConnectorId: type('string').and(/.*\S.*/),
        EmergencyCallingConfiguration: type({
          'DNIS?': type(DNISEmergencyCallingConfigurationListSchema).and(
            type('unknown').describe(
              'The Dialed Number Identification Service (DNIS) emergency calling configuration details.',
            ),
          ),
        }).describe(
          'The emergency calling configuration details associated with an Amazon Chime Voice Connector.',
        ),
      }),
    )
    .output(PutVoiceConnectorEmergencyCallingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorsVoiceConnectorIdEmergencyCallingConfiguration: t.procedure
    .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdOrigination: t.procedure
    .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
    .output(GetVoiceConnectorOriginationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorsVoiceConnectorIdOrigination: t.procedure
    .input(
      type({
        voiceConnectorId: type('string').and(/.*\S.*/),
        Origination: type({
          'Routes?': type(OriginationRouteListSchema).and(
            type('unknown').describe(
              'The call distribution properties defined for your SIP hosts. Valid range: Minimum value of 1. Maximum value of 20. This parameter is not required, but you must specify this parameter or <code>Disabled</code>.',
            ),
          ),
          'Disabled?': type(BooleanSchema).and(
            type('unknown').describe(
              'When origination settings are disabled, inbound calls are not enabled for your Amazon Chime Voice Connector. This parameter is not required, but you must specify this parameter or <code>Routes</code>.',
            ),
          ),
        }).describe(
          '<p>Origination settings enable your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
        ),
      }),
    )
    .output(PutVoiceConnectorOriginationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorsVoiceConnectorIdOrigination: t.procedure
    .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxy: t.procedure
    .input(
      type({
        voiceConnectorId: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(GetVoiceConnectorProxyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxy: t.procedure
    .input(
      type({
        voiceConnectorId: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        DefaultSessionExpiryMinutes: type('number.integer').describe(
          'The default number of minutes allowed for proxy sessions.',
        ),
        PhoneNumberPoolCountries: type(type(CountrySchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe('The countries for proxy phone numbers to be selected from.'),
        'FallBackPhoneNumber?': type('string')
          .and(/^\+?[1-9]\d{1,14}$/)
          .describe('The phone number to route calls to after a proxy session expires.'),
        'Disabled?': type('boolean').describe(
          'When true, stops proxy sessions from being created on the specified Amazon Chime Voice Connector.',
        ),
      }),
    )
    .output(PutVoiceConnectorProxyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxy: t.procedure
    .input(
      type({
        voiceConnectorId: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdStreamingConfiguration: t.procedure
    .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
    .output(GetVoiceConnectorStreamingConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorsVoiceConnectorIdStreamingConfiguration: t.procedure
    .input(
      type({
        voiceConnectorId: type('string').and(/.*\S.*/),
        StreamingConfiguration: type({
          'DataRetentionInHours?': type(DataRetentionInHoursSchema).and(
            type('unknown').describe(
              'The retention period, in hours, for the Amazon Kinesis data.',
            ),
          ),
          'Disabled?': type(BooleanSchema).and(
            type('unknown').describe('When true, media streaming to Amazon Kinesis is turned off.'),
          ),
          'StreamingNotificationTargets?': type(StreamingNotificationTargetListSchema).and(
            type('unknown').describe('The streaming notification targets.'),
          ),
        }).describe(
          'The streaming configuration associated with an Amazon Chime Voice Connector. Specifies whether media streaming is enabled for sending to Amazon Kinesis, and shows the retention period for the Amazon Kinesis data, in hours.',
        ),
      }),
    )
    .output(PutVoiceConnectorStreamingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorsVoiceConnectorIdStreamingConfiguration: t.procedure
    .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdTermination: t.procedure
    .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
    .output(GetVoiceConnectorTerminationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorsVoiceConnectorIdTermination: t.procedure
    .input(
      type({
        voiceConnectorId: type('string').and(/.*\S.*/),
        Termination: type({
          'CpsLimit?': type(CpsLimitSchema).and(
            type('unknown').describe(
              'The limit on calls per second. Max value based on account service quota. Default value of 1.',
            ),
          ),
          'DefaultPhoneNumber?': type(E164PhoneNumberSchema).and(
            type('unknown').describe('The default caller ID phone number.'),
          ),
          'CallingRegions?': type(CallingRegionListSchema).and(
            type('unknown').describe(
              'The countries to which calls are allowed, in ISO 3166-1 alpha-2 format. Required.',
            ),
          ),
          'CidrAllowedList?': type(StringListSchema).and(
            type('unknown').describe(
              'The IP addresses allowed to make calls, in CIDR format. Required.',
            ),
          ),
          'Disabled?': type(BooleanSchema).and(
            type('unknown').describe(
              'When termination settings are disabled, outbound calls can not be made.',
            ),
          ),
        }).describe(
          'Termination settings enable your SIP hosts to make outbound calls using your Amazon Chime Voice Connector.',
        ),
      }),
    )
    .output(PutVoiceConnectorTerminationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVoiceConnectorsVoiceConnectorIdTermination: t.procedure
    .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationDelete: t.procedure
    .input(
      type({
        voiceConnectorId: type('string').and(/.*\S.*/),
        operation: "'delete'",
        Usernames: type(SensitiveStringSchema)
          .array()
          .describe(
            'The RFC2617 compliant username associated with the SIP credentials, in US-ASCII format.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectorsVoiceConnectorIdOperationDisassociatePhoneNumbers: t.procedure
    .input(
      type({
        voiceConnectorId: type('string').and(/.*\S.*/),
        operation: "'disassociate-phone-numbers'",
        E164PhoneNumbers: type(E164PhoneNumberSchema)
          .array()
          .describe('List of phone numbers, in E.164 format.'),
      }),
    )
    .output(DisassociatePhoneNumbersFromVoiceConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdLoggingConfiguration: t.procedure
    .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
    .output(GetVoiceConnectorLoggingConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceConnectorsVoiceConnectorIdLoggingConfiguration: t.procedure
    .input(
      type({
        voiceConnectorId: type('string').and(/.*\S.*/),
        LoggingConfiguration: type({
          'EnableSIPLogs?': type(BooleanSchema).and(
            type('unknown').describe(
              'Boolean that enables SIP message logs to Amazon CloudWatch logs.',
            ),
          ),
          'EnableMediaMetricLogs?': type(BooleanSchema).and(
            type('unknown').describe(
              'Boolean that enables logging of detailed media metrics for Voice Connectors to Amazon CloudWatch logs.',
            ),
          ),
        }).describe(
          'The logging configuration associated with an Amazon Chime Voice Connector. Specifies whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
        ),
      }),
    )
    .output(PutVoiceConnectorLoggingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdTerminationHealth: t.procedure
    .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
    .output(GetVoiceConnectorTerminationHealthResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceConnectorsVoiceConnectorIdTerminationCredentials: t.procedure
    .input(type({ voiceConnectorId: type('string').and(/.*\S.*/) }))
    .output(ListVoiceConnectorTerminationCredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationPut: t.procedure
    .input(
      type({
        voiceConnectorId: type('string').and(/.*\S.*/),
        operation: "'put'",
        'Credentials?': type(CredentialSchema).array().describe('The termination SIP credentials.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
