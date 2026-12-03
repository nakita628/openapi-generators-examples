import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const authHandler = new Hono()
  .get('/auth', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth',
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            password: v.pipe(
              v.string(),
              v.description('Password to be used for login'),
              v.metadata({ examples: ['abcdef'] }),
            ),
            totp: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Time-based one-time password (TOTP) token, required when 2FA is enabled',
              ),
              v.metadata({ examples: [123456] }),
            ),
          }),
        ),
        v.description('Password to be sent to the API'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/auth', (c) => { throw new Error('Not implemented') })
  .delete(
    '/auth/session/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/sessions', (c) => { throw new Error('Not implemented') })
  .get('/auth/totp', (c) => { throw new Error('Not implemented') })
  .get('/auth/app', (c) => { throw new Error('Not implemented') })
