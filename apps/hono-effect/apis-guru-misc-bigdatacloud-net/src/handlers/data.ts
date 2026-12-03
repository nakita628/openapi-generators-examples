import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const dataHandler = new Hono()
  .get(
    '/data/ip-geolocation-full',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['193.114.112.122'] }),
          ),
          localityLanguage: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
          ),
          key: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{API KEY}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/ip-geolocation-with-confidence',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['193.114.112.122'] }),
          ),
          localityLanguage: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
          ),
          key: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{API KEY}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
