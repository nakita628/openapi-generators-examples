import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  E164PhoneNumberSchema,
  CapabilitySchema,
  CountrySchema,
  AreaCodeSchema,
  SensitiveStringSchema,
  BooleanSchema,
  DNISEmergencyCallingConfigurationListSchema,
  OriginationRouteListSchema,
  DataRetentionInHoursSchema,
  StreamingNotificationTargetListSchema,
  CpsLimitSchema,
  CallingRegionListSchema,
  StringListSchema,
  CredentialSchema,
} from '../components'

export const voiceConnectorsHandler = new Hono()
  .post(
    '/voice-connectors/:voiceConnectorId#operation=associate-phone-numbers',
    sValidator('param', type({ voiceConnectorId: type('string').and(/.*\S.*/) })),
    sValidator('query', type({ operation: "'associate-phone-numbers'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        E164PhoneNumbers: type(E164PhoneNumberSchema)
          .array()
          .describe('List of phone numbers, in E.164 format.'),
        'ForceAssociate?': type('boolean').describe(
          'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/proxy-sessions',
    sValidator(
      'param',
      type({
        voiceConnectorId: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'status?': "'Open' | 'InProgress' | 'Closed'",
        'next-token?': type('string').narrow(
          (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
        ),
        'max-results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 99'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice-connectors/:voiceConnectorId/proxy-sessions',
    sValidator(
      'param',
      type({
        voiceConnectorId: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors',
    sValidator(
      'query',
      type({
        'next-token?': 'string',
        'max-results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 99'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice-connectors',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/proxy-sessions/:proxySessionId',
    sValidator(
      'param',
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
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice-connectors/:voiceConnectorId/proxy-sessions/:proxySessionId',
    sValidator(
      'param',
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
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        Capabilities: type(CapabilitySchema).array().describe('The proxy session capabilities.'),
        'ExpiryMinutes?': type('number.integer >= 1').describe(
          'The number of minutes allowed for the proxy session.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/proxy-sessions/:proxySessionId',
    sValidator(
      'param',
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
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId',
    sValidator('param', type({ voiceConnectorId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice-connectors/:voiceConnectorId',
    sValidator('param', type({ voiceConnectorId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the Amazon Chime Voice Connector.'),
        RequireEncryption: type('boolean').describe(
          'When enabled, requires encryption for the Amazon Chime Voice Connector.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId',
    sValidator('param', type({ voiceConnectorId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/emergency-calling-configuration',
    sValidator('param', type({ voiceConnectorId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice-connectors/:voiceConnectorId/emergency-calling-configuration',
    sValidator('param', type({ voiceConnectorId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/emergency-calling-configuration',
    sValidator('param', type({ voiceConnectorId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/origination',
    sValidator('param', type({ voiceConnectorId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice-connectors/:voiceConnectorId/origination',
    sValidator('param', type({ voiceConnectorId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/origination',
    sValidator('param', type({ voiceConnectorId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/programmable-numbers/proxy',
    sValidator(
      'param',
      type({
        voiceConnectorId: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice-connectors/:voiceConnectorId/programmable-numbers/proxy',
    sValidator(
      'param',
      type({
        voiceConnectorId: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/programmable-numbers/proxy',
    sValidator(
      'param',
      type({
        voiceConnectorId: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/streaming-configuration',
    sValidator('param', type({ voiceConnectorId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice-connectors/:voiceConnectorId/streaming-configuration',
    sValidator('param', type({ voiceConnectorId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/streaming-configuration',
    sValidator('param', type({ voiceConnectorId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/termination',
    sValidator('param', type({ voiceConnectorId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice-connectors/:voiceConnectorId/termination',
    sValidator('param', type({ voiceConnectorId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/termination',
    sValidator('param', type({ voiceConnectorId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice-connectors/:voiceConnectorId/termination/credentials#operation=delete',
    sValidator('param', type({ voiceConnectorId: type('string').and(/.*\S.*/) })),
    sValidator('query', type({ operation: "'delete'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        Usernames: type(SensitiveStringSchema)
          .array()
          .describe(
            'The RFC2617 compliant username associated with the SIP credentials, in US-ASCII format.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice-connectors/:voiceConnectorId#operation=disassociate-phone-numbers',
    sValidator('param', type({ voiceConnectorId: type('string').and(/.*\S.*/) })),
    sValidator('query', type({ operation: "'disassociate-phone-numbers'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        E164PhoneNumbers: type(E164PhoneNumberSchema)
          .array()
          .describe('List of phone numbers, in E.164 format.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/logging-configuration',
    sValidator('param', type({ voiceConnectorId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice-connectors/:voiceConnectorId/logging-configuration',
    sValidator('param', type({ voiceConnectorId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/termination/health',
    sValidator('param', type({ voiceConnectorId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/termination/credentials',
    sValidator('param', type({ voiceConnectorId: type('string').and(/.*\S.*/) })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice-connectors/:voiceConnectorId/termination/credentials#operation=put',
    sValidator('param', type({ voiceConnectorId: type('string').and(/.*\S.*/) })),
    sValidator('query', type({ operation: "'put'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'Credentials?': type(CredentialSchema).array().describe('The termination SIP credentials.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
