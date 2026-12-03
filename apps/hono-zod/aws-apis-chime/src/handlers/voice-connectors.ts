import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    sValidator('query', z.object({ operation: z.literal('associate-phone-numbers') })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        E164PhoneNumbers: z
          .array(E164PhoneNumberSchema)
          .meta({ description: 'List of phone numbers, in E.164 format.' }),
        ForceAssociate: z
          .boolean()
          .meta({
            description:
              'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/proxy-sessions',
    sValidator(
      'param',
      z.object({
        voiceConnectorId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'query',
      z.object({
        status: z.enum(['Open', 'InProgress', 'Closed']).exactOptional(),
        'next-token': z.string().max(65535).exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(99),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice-connectors/:voiceConnectorId/proxy-sessions',
    sValidator(
      'param',
      z.object({
        voiceConnectorId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ParticipantPhoneNumbers: z
          .array(E164PhoneNumberSchema)
          .length(2)
          .meta({ description: 'The participant phone numbers.' }),
        Name: z
          .string()
          .regex(/^$|^[a-zA-Z0-9 ]{0,30}$/)
          .meta({ description: 'The name of the proxy session.' })
          .exactOptional(),
        ExpiryMinutes: z
          .int()
          .min(1)
          .meta({ description: 'The number of minutes allowed for the proxy session.' })
          .exactOptional(),
        Capabilities: z
          .array(CapabilitySchema)
          .meta({ description: 'The proxy session capabilities.' }),
        NumberSelectionBehavior: z
          .enum(['PreferSticky', 'AvoidSticky'])
          .meta({
            description:
              'The preference for proxy phone number reuse, or stickiness, between the same participants across sessions.',
          })
          .exactOptional(),
        GeoMatchLevel: z
          .enum(['Country', 'AreaCode'])
          .meta({
            description:
              'The preference for matching the country or area code of the proxy phone number with that of the first participant.',
          })
          .exactOptional(),
        GeoMatchParams: z
          .object({
            Country: z
              .intersection(CountrySchema, z.any().meta({ description: 'The country.' }))
              .exactOptional(),
            AreaCode: z
              .intersection(AreaCodeSchema, z.any().meta({ description: 'The area code.' }))
              .exactOptional(),
          })
          .meta({
            description:
              'The country and area code for a proxy phone number in a proxy phone session.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors',
    sValidator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(99),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice-connectors',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The name of the Amazon Chime Voice Connector.' }),
        AwsRegion: z
          .enum(['us-east-1', 'us-west-2'])
          .meta({
            description:
              ' The AWS Region in which the Amazon Chime Voice Connector is created. Default value: <code>us-east-1</code> . ',
          })
          .exactOptional(),
        RequireEncryption: z
          .boolean()
          .meta({
            description: 'When enabled, requires encryption for the Amazon Chime Voice Connector.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/proxy-sessions/:proxySessionId',
    sValidator(
      'param',
      z.object({
        voiceConnectorId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128),
        proxySessionId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice-connectors/:voiceConnectorId/proxy-sessions/:proxySessionId',
    sValidator(
      'param',
      z.object({
        voiceConnectorId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128),
        proxySessionId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Capabilities: z
          .array(CapabilitySchema)
          .meta({ description: 'The proxy session capabilities.' }),
        ExpiryMinutes: z
          .int()
          .min(1)
          .meta({ description: 'The number of minutes allowed for the proxy session.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/proxy-sessions/:proxySessionId',
    sValidator(
      'param',
      z.object({
        voiceConnectorId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128),
        proxySessionId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId',
    sValidator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice-connectors/:voiceConnectorId',
    sValidator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The name of the Amazon Chime Voice Connector.' }),
        RequireEncryption: z
          .boolean()
          .meta({
            description: 'When enabled, requires encryption for the Amazon Chime Voice Connector.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId',
    sValidator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/emergency-calling-configuration',
    sValidator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice-connectors/:voiceConnectorId/emergency-calling-configuration',
    sValidator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        EmergencyCallingConfiguration: z
          .object({
            DNIS: z
              .intersection(
                DNISEmergencyCallingConfigurationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Dialed Number Identification Service (DNIS) emergency calling configuration details.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The emergency calling configuration details associated with an Amazon Chime Voice Connector.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/emergency-calling-configuration',
    sValidator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/origination',
    sValidator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice-connectors/:voiceConnectorId/origination',
    sValidator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Origination: z
          .object({
            Routes: z
              .intersection(
                OriginationRouteListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The call distribution properties defined for your SIP hosts. Valid range: Minimum value of 1. Maximum value of 20. This parameter is not required, but you must specify this parameter or <code>Disabled</code>.',
                  }),
              )
              .exactOptional(),
            Disabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'When origination settings are disabled, inbound calls are not enabled for your Amazon Chime Voice Connector. This parameter is not required, but you must specify this parameter or <code>Routes</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Origination settings enable your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/origination',
    sValidator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/programmable-numbers/proxy',
    sValidator(
      'param',
      z.object({
        voiceConnectorId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice-connectors/:voiceConnectorId/programmable-numbers/proxy',
    sValidator(
      'param',
      z.object({
        voiceConnectorId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        DefaultSessionExpiryMinutes: z
          .int()
          .meta({ description: 'The default number of minutes allowed for proxy sessions.' }),
        PhoneNumberPoolCountries: z
          .array(CountrySchema)
          .min(1)
          .max(100)
          .meta({ description: 'The countries for proxy phone numbers to be selected from.' }),
        FallBackPhoneNumber: z
          .string()
          .regex(/^\+?[1-9]\d{1,14}$/)
          .meta({
            description: 'The phone number to route calls to after a proxy session expires.',
          })
          .exactOptional(),
        Disabled: z
          .boolean()
          .meta({
            description:
              'When true, stops proxy sessions from being created on the specified Amazon Chime Voice Connector.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/programmable-numbers/proxy',
    sValidator(
      'param',
      z.object({
        voiceConnectorId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/streaming-configuration',
    sValidator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice-connectors/:voiceConnectorId/streaming-configuration',
    sValidator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        StreamingConfiguration: z
          .object({
            DataRetentionInHours: z
              .intersection(
                DataRetentionInHoursSchema,
                z
                  .any()
                  .meta({
                    description: 'The retention period, in hours, for the Amazon Kinesis data.',
                  }),
              )
              .exactOptional(),
            Disabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description: 'When true, media streaming to Amazon Kinesis is turned off.',
                  }),
              )
              .exactOptional(),
            StreamingNotificationTargets: z
              .intersection(
                StreamingNotificationTargetListSchema,
                z.any().meta({ description: 'The streaming notification targets.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The streaming configuration associated with an Amazon Chime Voice Connector. Specifies whether media streaming is enabled for sending to Amazon Kinesis, and shows the retention period for the Amazon Kinesis data, in hours.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/streaming-configuration',
    sValidator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/termination',
    sValidator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice-connectors/:voiceConnectorId/termination',
    sValidator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Termination: z
          .object({
            CpsLimit: z
              .intersection(
                CpsLimitSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The limit on calls per second. Max value based on account service quota. Default value of 1.',
                  }),
              )
              .exactOptional(),
            DefaultPhoneNumber: z
              .intersection(
                E164PhoneNumberSchema,
                z.any().meta({ description: 'The default caller ID phone number.' }),
              )
              .exactOptional(),
            CallingRegions: z
              .intersection(
                CallingRegionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The countries to which calls are allowed, in ISO 3166-1 alpha-2 format. Required.',
                  }),
              )
              .exactOptional(),
            CidrAllowedList: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The IP addresses allowed to make calls, in CIDR format. Required.',
                  }),
              )
              .exactOptional(),
            Disabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'When termination settings are disabled, outbound calls can not be made.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Termination settings enable your SIP hosts to make outbound calls using your Amazon Chime Voice Connector.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/termination',
    sValidator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice-connectors/:voiceConnectorId/termination/credentials#operation=delete',
    sValidator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    sValidator('query', z.object({ operation: z.literal('delete') })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Usernames: z
          .array(SensitiveStringSchema)
          .meta({
            description:
              'The RFC2617 compliant username associated with the SIP credentials, in US-ASCII format.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice-connectors/:voiceConnectorId#operation=disassociate-phone-numbers',
    sValidator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    sValidator('query', z.object({ operation: z.literal('disassociate-phone-numbers') })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        E164PhoneNumbers: z
          .array(E164PhoneNumberSchema)
          .meta({ description: 'List of phone numbers, in E.164 format.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/logging-configuration',
    sValidator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice-connectors/:voiceConnectorId/logging-configuration',
    sValidator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        LoggingConfiguration: z
          .object({
            EnableSIPLogs: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description: 'Boolean that enables SIP message logs to Amazon CloudWatch logs.',
                  }),
              )
              .exactOptional(),
            EnableMediaMetricLogs: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Boolean that enables logging of detailed media metrics for Voice Connectors to Amazon CloudWatch logs.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The logging configuration associated with an Amazon Chime Voice Connector. Specifies whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/termination/health',
    sValidator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/termination/credentials',
    sValidator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice-connectors/:voiceConnectorId/termination/credentials#operation=put',
    sValidator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    sValidator('query', z.object({ operation: z.literal('put') })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Credentials: z
          .array(CredentialSchema)
          .meta({ description: 'The termination SIP credentials.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
