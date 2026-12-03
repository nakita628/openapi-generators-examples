import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const templatesHandler = new Hono()
  .get(
    '/templates/email/info',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_template_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{email_template_id}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/email/list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modified_after: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2020-01-01T01:01:01.000000'] }),
          ),
          modified_before: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2020-02-01T01:01:01.000000'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
