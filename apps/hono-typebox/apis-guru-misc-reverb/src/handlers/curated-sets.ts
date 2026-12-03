import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const curatedSetsHandler = new Hono().get(
  '/curated_sets/:slug',
  tbValidator('param', Type.Object({ slug: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
