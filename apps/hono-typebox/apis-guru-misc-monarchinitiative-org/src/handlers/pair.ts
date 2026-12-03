import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const pairHandler = new Hono().get(
  '/pair/sim/jaccard/:id1/:id2',
  tbValidator('param', Type.Object({ id2: Type.String(), id1: Type.String() })),
  tbValidator('query', Type.Object({ object_category: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
