import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const factorsHandler = new Hono()
  .post(
    '/factors',
    sValidator(
      'json',
      v.object({
        factor_type: v.picklist(['totp', 'phone', 'webauthn']),
        friendly_name: v.optional(v.string()),
        issuer: v.optional(v.pipe(v.string(), v.url())),
        phone: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/factors/:factorId/challenge',
    sValidator(
      'param',
      v.object({
        factorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', v.partial(v.object({ channel: v.picklist(['sms', 'whatsapp']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/factors/:factorId/verify',
    sValidator(
      'param',
      v.object({
        factorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        challenge_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        code: v.optional(v.string()),
        webauthn: v.optional(
          v.object({
            type: v.pipe(
              v.picklist(['create', 'request']),
              v.description('Type of WebAuthn operation'),
            ),
            credential_response: v.pipe(
              v.object({}),
              v.description('WebAuthn credential response from the client'),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/factors/:factorId',
    sValidator(
      'param',
      v.object({
        factorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/factors/recovery-codes', (c) => { throw new Error('Not implemented') })
  .post(
    '/factors/recovery-codes',
    sValidator(
      'json',
      v.partial(
        v.object({
          friendly_name: v.pipe(
            v.string(),
            v.description(
              "Name shown in the user's factor list. Subject to the same per-user uniqueness rule as any other factor. Defaults to `Recovery codes` when omitted or blank.\n",
            ),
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
      v.object({
        code: v.pipe(
          v.string(),
          v.description(
            'The recovery code to redeem. Separators, whitespace and letter case are ignored.',
          ),
          v.metadata({ examples: ['K4M9-X7QP-2AB8-HT3Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/factors/recovery-codes/regenerate', (c) => { throw new Error('Not implemented') })
