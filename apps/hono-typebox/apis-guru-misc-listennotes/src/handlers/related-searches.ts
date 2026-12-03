import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const relatedSearchesHandler = new Hono().get(
  '/related_searches',
  tbValidator('query', Type.Object({ q: Type.String({ examples: ['evergrande'] }) })),
  tbValidator('header', Type.Object({ 'x-listenapi-key': Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
