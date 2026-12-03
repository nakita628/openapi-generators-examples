import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const spellcheckHandler = new Hono().get(
  '/spellcheck',
  tbValidator('query', Type.Object({ q: Type.String({ examples: ['evergrand stok'] }) })),
  tbValidator('header', Type.Object({ 'x-listenapi-key': Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
