import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const factorsHandler = new Hono()
  .post(
    '/factors',
    tbValidator(
      'json',
      Type.Object({
        factor_type: Type.Union([
          Type.Literal('totp'),
          Type.Literal('phone'),
          Type.Literal('webauthn'),
        ]),
        friendly_name: Type.Optional(Type.String()),
        issuer: Type.Optional(Type.String({ format: 'uri' })),
        phone: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/factors/:factorId/challenge',
    tbValidator('param', Type.Object({ factorId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        channel: Type.Optional(Type.Union([Type.Literal('sms'), Type.Literal('whatsapp')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/factors/:factorId/verify',
    tbValidator('param', Type.Object({ factorId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        challenge_id: Type.String({ format: 'uuid' }),
        code: Type.Optional(Type.String()),
        webauthn: Type.Optional(
          Type.Object({
            type: Type.Union([Type.Literal('create'), Type.Literal('request')], {
              description: 'Type of WebAuthn operation',
            }),
            credential_response: Type.Object(
              {},
              { description: 'WebAuthn credential response from the client' },
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/factors/:factorId',
    tbValidator('param', Type.Object({ factorId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/factors/recovery-codes', (c) => { throw new Error('Not implemented') })
  .post(
    '/factors/recovery-codes',
    tbValidator(
      'json',
      Type.Object({
        friendly_name: Type.Optional(
          Type.String({
            description:
              "Name shown in the user's factor list. Subject to the same per-user uniqueness rule as any other factor. Defaults to `Recovery codes` when omitted or blank.\n",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/factors/recovery-codes', (c) => { throw new Error('Not implemented') })
  .post(
    '/factors/recovery-codes/verify',
    tbValidator(
      'json',
      Type.Object({
        code: Type.String({
          description:
            'The recovery code to redeem. Separators, whitespace and letter case are ignored.',
          examples: ['K4M9-X7QP-2AB8-HT3Z'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/factors/recovery-codes/regenerate', (c) => { throw new Error('Not implemented') })
