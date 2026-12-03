import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const domainsHandler = new Hono()
  .get(
    '/domains/:domain/check',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:domain/rank',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:domain/whois',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['raw', 'formatted', 'json'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
