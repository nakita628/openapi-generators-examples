import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const contentBlocksHandler = new Hono()
  .get(
    '/content_blocks/info',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content_block_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{content_block_id}}'] }),
          ),
          include_inclusion_data: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['No'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/content_blocks/list',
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
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['100'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
