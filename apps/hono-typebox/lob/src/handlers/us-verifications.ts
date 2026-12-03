import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UsVerificationsWritableSchema } from '../components'

export const usVerificationsHandler = new Hono().post(
  '/us_verifications',
  tbValidator(
    'query',
    Type.Object({
      case: Type.Optional(
        Type.Union([Type.Literal('upper'), Type.Literal('proper')], { default: 'upper' }),
      ),
    }),
  ),
  tbValidator('json', UsVerificationsWritableSchema),
  tbValidator('form', UsVerificationsWritableSchema),
  (c) => { throw new Error('Not implemented') },
)
