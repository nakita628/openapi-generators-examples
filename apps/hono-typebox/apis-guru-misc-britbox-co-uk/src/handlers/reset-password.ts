import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PasswordResetRequestSchema } from '../components'

export const resetPasswordHandler = new Hono().post(
  '/reset-password',
  tbValidator(
    'query',
    Type.Object({
      ff: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('all'),
            Type.Literal('idp'),
            Type.Literal('ldp'),
            Type.Literal('hb'),
            Type.Literal('rpt'),
            Type.Literal('cas'),
            Type.Literal('lrl'),
            Type.Literal('cd'),
          ]),
        ),
      ),
      lang: Type.Optional(Type.String()),
    }),
  ),
  tbValidator('json', PasswordResetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
