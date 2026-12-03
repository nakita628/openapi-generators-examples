import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const rankingsHandler = new Hono().get(
  '/rankings',
  tbValidator('query', Type.Object({ hero_id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
