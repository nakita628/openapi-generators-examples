import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const factorsHandler = new Hono()
  .post(
    '/factors',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          factor_type: Schema.Literals(['totp', 'phone', 'webauthn']),
          friendly_name: Schema.optionalKey(Schema.String),
          issuer: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          phone: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/factors/:factorId/challenge',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ factorId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ channel: Schema.optionalKey(Schema.Literals(['sms', 'whatsapp'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/factors/:factorId/verify',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ factorId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          challenge_id: Schema.String.check(Schema.isUUID()),
          code: Schema.optionalKey(Schema.String),
          webauthn: Schema.optionalKey(
            Schema.Struct({
              type: Schema.Literals(['create', 'request']).annotate({
                description: 'Type of WebAuthn operation',
              }),
              credential_response: Schema.Struct({}).annotate({
                description: 'WebAuthn credential response from the client',
              }),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/factors/:factorId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ factorId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/factors/recovery-codes', (c) => { throw new Error('Not implemented') })
  .post(
    '/factors/recovery-codes',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          friendly_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Name shown in the user's factor list. Subject to the same per-user uniqueness rule as any other factor. Defaults to `Recovery codes` when omitted or blank.\n",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/factors/recovery-codes', (c) => { throw new Error('Not implemented') })
  .post(
    '/factors/recovery-codes/verify',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              'The recovery code to redeem. Separators, whitespace and letter case are ignored.',
            jsonSchemaExamples: ['K4M9-X7QP-2AB8-HT3Z'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/factors/recovery-codes/regenerate', (c) => { throw new Error('Not implemented') })
