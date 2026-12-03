import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GoTrueSecuritySchema } from '../components'

export const signupHandler = new Hono().post(
  '/signup',
  tbValidator(
    'json',
    Type.Object({
      email: Type.Optional(Type.String({ format: 'email' })),
      phone: Type.Optional(Type.String()),
      channel: Type.Optional(Type.Union([Type.Literal('sms'), Type.Literal('whatsapp')])),
      password: Type.Optional(Type.String()),
      data: Type.Optional(Type.Object({})),
      code_challenge: Type.Optional(Type.String()),
      code_challenge_method: Type.Optional(
        Type.Union([Type.Literal('plain'), Type.Literal('s256')]),
      ),
      gotrue_meta_security: Type.Optional(GoTrueSecuritySchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
