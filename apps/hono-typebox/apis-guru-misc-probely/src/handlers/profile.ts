import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PasswordSchema } from '../components'

export const profileHandler = new Hono()
  .get(
    '/profile/',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        length: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ordering: Type.Optional(Type.String({ examples: ['-changed'] })),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/profile/change_password/',
    tbValidator(
      'json',
      Type.Object({
        confpassword: Type.Intersect([
          Type.Any({ description: 'New user password (confirmation)' }),
          PasswordSchema,
        ]),
        current_password: Type.Intersect([
          Type.Any({ description: 'Current user password' }),
          PasswordSchema,
        ]),
        password: Type.Intersect([Type.Any({ description: 'New user password' }), PasswordSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
