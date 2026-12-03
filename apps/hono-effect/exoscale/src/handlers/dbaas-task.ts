import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DbaasServiceNameSchema } from '../components'

export const dbaasTaskHandler = new Hono().get(
  '/dbaas-task/:service/:id',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ service: DbaasServiceNameSchema, id: Schema.String.check(Schema.isUUID()) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
