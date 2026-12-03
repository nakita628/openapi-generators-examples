import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TypesIndexNameSchema, IndicesCreateFromCreateFromSchema } from '../components'

export const createFromHandler = new Hono()
  .put(
    '/_create_from/:source/:dest',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ source: TypesIndexNameSchema, dest: TypesIndexNameSchema }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IndicesCreateFromCreateFromSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_create_from/:source/:dest',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ source: TypesIndexNameSchema, dest: TypesIndexNameSchema }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IndicesCreateFromCreateFromSchema)),
    (c) => { throw new Error('Not implemented') },
  )
