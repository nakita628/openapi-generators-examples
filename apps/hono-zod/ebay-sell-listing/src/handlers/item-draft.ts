import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ItemDraftSchema } from '../components'

export const itemDraftHandler = new Hono().post(
  '/item_draft/',
  sValidator(
    'header',
    z.object({
      'content-language': z.string().exactOptional(),
      'x-ebay-c-marketplace-id': z.string(),
    }),
  ),
  sValidator('json', ItemDraftSchema),
  (c) => { throw new Error('Not implemented') },
)
