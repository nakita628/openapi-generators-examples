import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { E164PhoneNumberSchema, VoiceConnectorItemSchema } from '../components'

export const voiceConnectorGroupsHandler = new Hono()
  .post(
    '/voice-connector-groups/:voiceConnectorGroupId#operation=associate-phone-numbers',
    sValidator('param', v.object({ voiceConnectorGroupId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator('query', v.object({ operation: v.literal('associate-phone-numbers') })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        E164PhoneNumbers: v.pipe(
          v.array(E164PhoneNumberSchema),
          v.description('List of phone numbers, in E.164 format.'),
        ),
        ForceAssociate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector Group and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connector-groups',
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(99),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice-connector-groups',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The name of the Amazon Chime Voice Connector group.'),
        ),
        VoiceConnectorItems: v.optional(
          v.pipe(
            v.array(VoiceConnectorItemSchema),
            v.description('The Amazon Chime Voice Connectors to route inbound calls to.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connector-groups/:voiceConnectorGroupId',
    sValidator('param', v.object({ voiceConnectorGroupId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice-connector-groups/:voiceConnectorGroupId',
    sValidator('param', v.object({ voiceConnectorGroupId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The name of the Amazon Chime Voice Connector group.'),
        ),
        VoiceConnectorItems: v.pipe(
          v.array(VoiceConnectorItemSchema),
          v.description('The <code>VoiceConnectorItems</code> to associate with the group.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connector-groups/:voiceConnectorGroupId',
    sValidator('param', v.object({ voiceConnectorGroupId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice-connector-groups/:voiceConnectorGroupId#operation=disassociate-phone-numbers',
    sValidator('param', v.object({ voiceConnectorGroupId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator('query', v.object({ operation: v.literal('disassociate-phone-numbers') })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        E164PhoneNumbers: v.pipe(
          v.array(E164PhoneNumberSchema),
          v.description('List of phone numbers, in E.164 format.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
