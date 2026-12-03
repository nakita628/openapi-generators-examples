import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const factorsHandler = new Hono()
  .post(
    '/factors',
    sValidator(
      'json',
      z.object({
        factor_type: z.enum(['totp', 'phone', 'webauthn']),
        friendly_name: z.string().exactOptional(),
        issuer: z.url().exactOptional(),
        phone: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/factors/:factorId/challenge',
    sValidator('param', z.object({ factorId: z.uuid() })),
    sValidator('json', z.object({ channel: z.enum(['sms', 'whatsapp']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/factors/:factorId/verify',
    sValidator('param', z.object({ factorId: z.uuid() })),
    sValidator(
      'json',
      z.object({
        challenge_id: z.uuid(),
        code: z.string().exactOptional(),
        webauthn: z
          .object({
            type: z.enum(['create', 'request']).meta({ description: 'Type of WebAuthn operation' }),
            credential_response: z
              .object({})
              .meta({ description: 'WebAuthn credential response from the client' }),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/factors/:factorId', sValidator('param', z.object({ factorId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/factors/recovery-codes', (c) => { throw new Error('Not implemented') })
  .post(
    '/factors/recovery-codes',
    sValidator(
      'json',
      z.object({
        friendly_name: z
          .string()
          .meta({
            description:
              "Name shown in the user's factor list. Subject to the same per-user uniqueness rule as any other factor. Defaults to `Recovery codes` when omitted or blank.\n",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/factors/recovery-codes', (c) => { throw new Error('Not implemented') })
  .post(
    '/factors/recovery-codes/verify',
    sValidator(
      'json',
      z.object({
        code: z
          .string()
          .meta({
            description:
              'The recovery code to redeem. Separators, whitespace and letter case are ignored.',
            examples: ['K4M9-X7QP-2AB8-HT3Z'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/factors/recovery-codes/regenerate', (c) => { throw new Error('Not implemented') })
