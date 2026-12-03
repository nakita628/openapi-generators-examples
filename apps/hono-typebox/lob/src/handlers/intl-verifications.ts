import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { IntlVerificationWritableSchema } from '../components'

export const intlVerificationsHandler = new Hono().post(
  '/intl_verifications',
  tbValidator(
    'header',
    Type.Object({
      'x-lang-output': Type.Optional(Type.Union([Type.Literal('native'), Type.Literal('match')])),
    }),
  ),
  tbValidator('json', IntlVerificationWritableSchema),
  tbValidator('form', IntlVerificationWritableSchema),
  (c) => { throw new Error('Not implemented') },
)
