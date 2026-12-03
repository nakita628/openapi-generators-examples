import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const gitignoreHandler = new Hono()
  .get('/gitignore/templates', (c) => { throw new Error('Not implemented') })
  .get(
    '/gitignore/templates/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
