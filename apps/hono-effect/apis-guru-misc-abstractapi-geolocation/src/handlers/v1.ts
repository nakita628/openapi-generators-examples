import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const v1Handler = new Hono().get(
  '/v1/',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: Schema.String,
        ip_address: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['195.154.25.40'] }),
        ),
        fields: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['country,city,timezone'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
