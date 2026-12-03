import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const institutionsHandler = new Hono().get(
  '/institutions/:institution_string_id/articles/filter-by',
  tbValidator('param', Type.Object({ institution_string_id: Type.String() })),
  tbValidator('query', Type.Object({ resource_id: Type.String(), filename: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
