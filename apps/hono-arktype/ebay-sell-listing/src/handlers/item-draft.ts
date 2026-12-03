import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ItemDraftSchema } from '../components'

export const itemDraftHandler = new Hono().post(
  '/item_draft/',
  sValidator(
    'header',
    type({ 'content-language?': 'string', 'x-ebay-c-marketplace-id': 'string' }),
  ),
  sValidator('json', ItemDraftSchema),
  (c) => { throw new Error('Not implemented') },
)
