import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const ipHandler = new Hono()
  .get('/ip', (c) => { throw new Error('Not implemented') })
  .get(
    '/ip/:ipv4',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ipv4: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ip/:ipv4.txt',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ipv4: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
