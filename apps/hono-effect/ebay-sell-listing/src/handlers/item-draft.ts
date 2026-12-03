import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ItemDraftSchema } from '../components'

export const itemDraftHandler = new Hono().post(
  '/item_draft/',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-language': Schema.optionalKey(Schema.String),
        'x-ebay-c-marketplace-id': Schema.String,
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ItemDraftSchema)),
  (c) => { throw new Error('Not implemented') },
)
