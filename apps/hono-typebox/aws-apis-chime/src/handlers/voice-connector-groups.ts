import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { E164PhoneNumberSchema, VoiceConnectorItemSchema } from '../components'

export const voiceConnectorGroupsHandler = new Hono()
  .post(
    '/voice-connector-groups/:voiceConnectorGroupId#operation=associate-phone-numbers',
    tbValidator(
      'param',
      Type.Object({ voiceConnectorGroupId: Type.String({ pattern: '.*\\S.*' }) }),
    ),
    tbValidator('query', Type.Object({ operation: Type.Literal('associate-phone-numbers') })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        E164PhoneNumbers: Type.Array(E164PhoneNumberSchema, {
          description: 'List of phone numbers, in E.164 format.',
        }),
        ForceAssociate: Type.Optional(
          Type.Boolean({
            description:
              'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector Group and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connector-groups',
    tbValidator(
      'query',
      Type.Object({
        'next-token': Type.Optional(Type.String()),
        'max-results': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 99,
              () => 'must be <= 99',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice-connector-groups',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({
          minLength: 1,
          maxLength: 256,
          description: 'The name of the Amazon Chime Voice Connector group.',
        }),
        VoiceConnectorItems: Type.Optional(
          Type.Array(VoiceConnectorItemSchema, {
            description: 'The Amazon Chime Voice Connectors to route inbound calls to.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connector-groups/:voiceConnectorGroupId',
    tbValidator(
      'param',
      Type.Object({ voiceConnectorGroupId: Type.String({ pattern: '.*\\S.*' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice-connector-groups/:voiceConnectorGroupId',
    tbValidator(
      'param',
      Type.Object({ voiceConnectorGroupId: Type.String({ pattern: '.*\\S.*' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({
          minLength: 1,
          maxLength: 256,
          description: 'The name of the Amazon Chime Voice Connector group.',
        }),
        VoiceConnectorItems: Type.Array(VoiceConnectorItemSchema, {
          description: 'The <code>VoiceConnectorItems</code> to associate with the group.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connector-groups/:voiceConnectorGroupId',
    tbValidator(
      'param',
      Type.Object({ voiceConnectorGroupId: Type.String({ pattern: '.*\\S.*' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice-connector-groups/:voiceConnectorGroupId#operation=disassociate-phone-numbers',
    tbValidator(
      'param',
      Type.Object({ voiceConnectorGroupId: Type.String({ pattern: '.*\\S.*' }) }),
    ),
    tbValidator('query', Type.Object({ operation: Type.Literal('disassociate-phone-numbers') })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        E164PhoneNumbers: Type.Array(E164PhoneNumberSchema, {
          description: 'List of phone numbers, in E.164 format.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
