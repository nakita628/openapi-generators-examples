import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ItemDraftSchema } from '../components'

export const itemDraftHandler = new Hono().post(
  '/item_draft/',
  sValidator(
    'header',
    v.object({ 'content-language': v.optional(v.string()), 'x-ebay-c-marketplace-id': v.string() }),
  ),
  sValidator('json', ItemDraftSchema),
  (c) => { throw new Error('Not implemented') },
)
