import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ItemDraftSchema } from '../components'

export const itemDraftHandler = new Hono().post(
  '/item_draft/',
  tbValidator(
    'header',
    Type.Object({
      'content-language': Type.Optional(Type.String()),
      'x-ebay-c-marketplace-id': Type.String(),
    }),
  ),
  tbValidator('json', ItemDraftSchema),
  (c) => { throw new Error('Not implemented') },
)
