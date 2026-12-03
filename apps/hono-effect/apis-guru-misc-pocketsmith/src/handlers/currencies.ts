import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const currenciesHandler = new Hono()
  .get('/currencies', (c) => { throw new Error('Not implemented') })
  .get(
    '/currencies/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
