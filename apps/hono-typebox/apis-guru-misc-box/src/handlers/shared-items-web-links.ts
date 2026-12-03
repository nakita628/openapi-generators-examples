import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sharedItemsWebLinksHandler = new Hono().get(
  '/shared_items#web_links',
  tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
  tbValidator(
    'header',
    Type.Object({ 'if-none-match': Type.Optional(Type.String()), boxapi: Type.String() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
