import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const hpHandler = new Hono()
  .get('/hp', (c) => { throw new Error('Not implemented') })
  .get(
    '/hp/:hp',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hp: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
