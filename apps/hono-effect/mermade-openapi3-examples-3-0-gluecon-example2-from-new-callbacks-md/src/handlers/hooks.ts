import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const hooksHandler = new Hono()
  .post('/hooks', (c) => { throw new Error('Not implemented') })
  .delete(
    '/hooks/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
