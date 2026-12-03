import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const batchHandler = new Hono()
  .get('/batch', (c) => { throw new Error('Not implemented') })
  .post(
    '/batch',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domains: Schema.Array(Schema.String).annotate({
            jsonSchemaExamples: [['foo.com', 'foo.net', 'foo.io']],
          }),
          operation: Schema.Literals(['whois', 'check']),
          options: Schema.optionalKey(
            Schema.Struct({
              format: Schema.optionalKey(Schema.Literals(['raw', 'formatted', 'json'])),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/batch/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/batch/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
