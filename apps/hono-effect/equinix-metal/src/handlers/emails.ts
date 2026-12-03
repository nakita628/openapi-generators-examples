import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateEmailInputSchema, UpdateEmailInputSchema } from '../components'

export const emailsHandler = new Hono()
  .post('/emails', sValidator('json', Schema.toStandardSchemaV1(CreateEmailInputSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/emails/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/emails/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateEmailInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/emails/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
