import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/get_profile',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your-member-id}}'] }),
          ),
          service: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{service-identifier}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/request_token',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your-member-id}}'] }),
          ),
          service: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{service-identifier}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
