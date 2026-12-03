import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const lookupHandler = new Hono()
  .get(
    '/lookup/md5/:md5',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ md5: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/sha1/:sha1',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sha1: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/sha256/:sha256',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sha256: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
