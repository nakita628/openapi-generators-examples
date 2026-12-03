import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GoTrueSecuritySchema } from '../components'

export const recoverHandler = new Hono().post(
  '/recover',
  tbValidator(
    'json',
    Type.Object({
      email: Type.String({ format: 'email' }),
      code_challenge: Type.Optional(Type.String()),
      code_challenge_method: Type.Optional(
        Type.Union([Type.Literal('plain'), Type.Literal('s256')]),
      ),
      gotrue_meta_security: Type.Optional(GoTrueSecuritySchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
