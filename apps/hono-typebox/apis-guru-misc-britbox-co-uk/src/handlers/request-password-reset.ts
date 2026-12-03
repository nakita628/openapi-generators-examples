import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PasswordResetEmailRequestSchema } from '../components'

export const requestPasswordResetHandler = new Hono().post(
  '/request-password-reset',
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
  tbValidator('json', PasswordResetEmailRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
