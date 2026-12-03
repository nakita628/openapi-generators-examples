import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const viewHandler = new Hono()
  .get(
    '/view/folder',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/view/folder/unique-paths', (c) => { throw new Error('Not implemented') })
