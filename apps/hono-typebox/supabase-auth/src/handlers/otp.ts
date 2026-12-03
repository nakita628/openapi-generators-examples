import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GoTrueSecuritySchema } from '../components'

export const otpHandler = new Hono().post(
  '/otp',
  tbValidator(
    'json',
    Type.Object({
      email: Type.Optional(Type.String({ format: 'email' })),
      phone: Type.Optional(Type.String()),
      channel: Type.Optional(Type.Union([Type.Literal('sms'), Type.Literal('whatsapp')])),
      create_user: Type.Optional(Type.Boolean()),
      data: Type.Optional(Type.Object({})),
      code_challenge_method: Type.Optional(
        Type.Union([Type.Literal('s256'), Type.Literal('plain')]),
      ),
      code_challenge: Type.Optional(Type.String()),
      gotrue_meta_security: Type.Optional(GoTrueSecuritySchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
