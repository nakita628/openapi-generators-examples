import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const webhooksHandler = new Hono().post(
  '/webhooks',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        workspace: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{{workspace_id}}'] }),
        ),
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        webhook: Schema.optionalKey(
          Schema.Struct({
            collection: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['{{collection_id}}'] }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['{{webhook_name}}'] }),
            ),
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
