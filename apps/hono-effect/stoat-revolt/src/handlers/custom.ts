import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { IdSchema, DataCreateEmojiSchema, DataEditEmojiSchema } from '../components'

export const customHandler = new Hono()
  .get(
    '/custom/emoji/:emoji_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ emoji_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custom/emoji/:emoji_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ emoji_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DataCreateEmojiSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom/emoji/:emoji_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ emoji_id: IdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/custom/emoji/:emoji_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ emoji_id: IdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DataEditEmojiSchema)),
    (c) => { throw new Error('Not implemented') },
  )
