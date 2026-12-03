import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { E164PhoneNumberSchema, VoiceConnectorItemSchema } from '../components'

export const voiceConnectorGroupsHandler = new Hono()
  .post(
    '/voice-connector-groups/:voiceConnectorGroupId#operation=associate-phone-numbers',
    sValidator('param', z.object({ voiceConnectorGroupId: z.string().regex(/.*\S.*/) })),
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
              'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector Group and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connector-groups',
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
    '/voice-connector-groups',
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
          .meta({ description: 'The name of the Amazon Chime Voice Connector group.' }),
        VoiceConnectorItems: z
          .array(VoiceConnectorItemSchema)
          .meta({ description: 'The Amazon Chime Voice Connectors to route inbound calls to.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connector-groups/:voiceConnectorGroupId',
    sValidator('param', z.object({ voiceConnectorGroupId: z.string().regex(/.*\S.*/) })),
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
    '/voice-connector-groups/:voiceConnectorGroupId',
    sValidator('param', z.object({ voiceConnectorGroupId: z.string().regex(/.*\S.*/) })),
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
          .meta({ description: 'The name of the Amazon Chime Voice Connector group.' }),
        VoiceConnectorItems: z
          .array(VoiceConnectorItemSchema)
          .meta({
            description: 'The <code>VoiceConnectorItems</code> to associate with the group.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connector-groups/:voiceConnectorGroupId',
    sValidator('param', z.object({ voiceConnectorGroupId: z.string().regex(/.*\S.*/) })),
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
    '/voice-connector-groups/:voiceConnectorGroupId#operation=disassociate-phone-numbers',
    sValidator('param', z.object({ voiceConnectorGroupId: z.string().regex(/.*\S.*/) })),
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
