import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const stagesHandler = new Hono()
  .get('/stages', (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/:stage',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ stage: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
