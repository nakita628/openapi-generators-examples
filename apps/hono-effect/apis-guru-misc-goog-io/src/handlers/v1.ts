import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SerpDataSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/crawl/:query',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/images/:query',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/news/:query',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/search/:query',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/serp/', sValidator('json', Schema.toStandardSchemaV1(SerpDataSchema)), (c) => { throw new Error('Not implemented') })
