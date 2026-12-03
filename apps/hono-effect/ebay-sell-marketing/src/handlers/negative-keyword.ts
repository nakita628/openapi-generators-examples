import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  CreateNegativeKeywordRequestSchema,
  UpdateNegativeKeywordRequestSchema,
} from '../components'

export const negativeKeywordHandler = new Hono()
  .get(
    '/negative_keyword',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_group_ids: Schema.optionalKey(Schema.String),
          campaign_ids: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          negative_keyword_status: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/negative_keyword',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        CreateNegativeKeywordRequestSchema.annotate({
          description:
            'A type that defines the fields for the request to create a negative keyword.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/negative_keyword/:negative_keyword_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ negative_keyword_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/negative_keyword/:negative_keyword_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ negative_keyword_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        UpdateNegativeKeywordRequestSchema.annotate({
          description:
            'A type that defines the fields for the request to update a negative keyword.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
