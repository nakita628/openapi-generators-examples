import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CachePostRequestSchema } from '../components'

export const cacheHandler = new Hono()
  .post('/cache', sValidator('json', Schema.toStandardSchemaV1(CachePostRequestSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/cache/:nonce',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ nonce: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
