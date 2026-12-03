import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { MultipleComponentsListSchema, IntlVerificationsPayloadSchema } from '../components'

export const bulkHandler = new Hono()
  .post(
    '/bulk/us_verifications',
    tbValidator(
      'query',
      Type.Object({
        case: Type.Optional(
          Type.Union([Type.Literal('upper'), Type.Literal('proper')], { default: 'upper' }),
        ),
      }),
    ),
    tbValidator('json', MultipleComponentsListSchema),
    tbValidator('form', MultipleComponentsListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bulk/intl_verifications',
    tbValidator('json', IntlVerificationsPayloadSchema),
    tbValidator('form', IntlVerificationsPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
