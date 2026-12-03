import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UrlMappingSchema } from '../components'

export const urlMappingsHandler = new Hono()
  .get('/url-mappings/2026-09/url-mappings', (c) => { throw new Error('Not implemented') })
  .post(
    '/url-mappings/2026-09/url-mappings',
    sValidator('json', Schema.toStandardSchemaV1(UrlMappingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/url-mappings/2026-09/url-mappings/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/url-mappings/2026-09/url-mappings/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
