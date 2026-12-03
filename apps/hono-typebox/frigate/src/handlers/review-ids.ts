import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const reviewIdsHandler = new Hono().get(
  '/review_ids',
  tbValidator('query', Type.Object({ ids: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
