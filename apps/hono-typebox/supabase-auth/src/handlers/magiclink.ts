import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GoTrueSecuritySchema } from '../components'

export const magiclinkHandler = new Hono().post(
  '/magiclink',
  tbValidator(
    'json',
    Type.Object({
      email: Type.String({ format: 'email' }),
      data: Type.Optional(Type.Object({})),
      gotrue_meta_security: Type.Optional(GoTrueSecuritySchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
