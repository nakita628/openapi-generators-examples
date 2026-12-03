import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const illustratorsHandler = new Hono()
  .get('/illustrators', (c) => { throw new Error('Not implemented') })
  .get(
    '/illustrators/:illustrator',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ illustrator: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
