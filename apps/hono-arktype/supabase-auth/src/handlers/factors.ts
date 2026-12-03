import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const factorsHandler = new Hono()
  .post(
    '/factors',
    sValidator(
      'json',
      type({
        factor_type: "'totp' | 'phone' | 'webauthn'",
        'friendly_name?': 'string',
        'issuer?': 'string.url',
        'phone?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/factors/:factorId/challenge',
    sValidator('param', type({ factorId: 'string.uuid' })),
    sValidator('json', type({ 'channel?': "'sms' | 'whatsapp'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/factors/:factorId/verify',
    sValidator('param', type({ factorId: 'string.uuid' })),
    sValidator(
      'json',
      type({
        challenge_id: 'string.uuid',
        'code?': 'string',
        'webauthn?': type({
          type: type("'create' | 'request'").describe('Type of WebAuthn operation'),
          credential_response: type({}).describe('WebAuthn credential response from the client'),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/factors/:factorId', sValidator('param', type({ factorId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/factors/recovery-codes', (c) => { throw new Error('Not implemented') })
  .post(
    '/factors/recovery-codes',
    sValidator(
      'json',
      type({
        'friendly_name?': type('string').describe(
          "Name shown in the user's factor list. Subject to the same per-user uniqueness rule as any other factor. Defaults to `Recovery codes` when omitted or blank.\n",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/factors/recovery-codes', (c) => { throw new Error('Not implemented') })
  .post(
    '/factors/recovery-codes/verify',
    sValidator(
      'json',
      type({
        code: type('string').describe(
          'The recovery code to redeem. Separators, whitespace and letter case are ignored.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/factors/recovery-codes/regenerate', (c) => { throw new Error('Not implemented') })
