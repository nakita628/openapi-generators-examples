import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const authHandler = new Hono()
  .get('/auth', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth',
    tbValidator(
      'json',
      Type.Object(
        {
          password: Type.Optional(
            Type.String({ description: 'Password to be used for login', examples: ['abcdef'] }),
          ),
          totp: Type.Optional(
            Type.Integer({
              description:
                'Time-based one-time password (TOTP) token, required when 2FA is enabled',
              examples: [123456],
            }),
          ),
        },
        { description: 'Password to be sent to the API' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/auth', (c) => { throw new Error('Not implemented') })
  .delete(
    '/auth/session/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/sessions', (c) => { throw new Error('Not implemented') })
  .get('/auth/totp', (c) => { throw new Error('Not implemented') })
  .get('/auth/app', (c) => { throw new Error('Not implemented') })
