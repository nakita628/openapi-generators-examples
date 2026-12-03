import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getInactiveModelsHandler = new Hono().get(
  '/getInactiveModels',
  sValidator('query', v.object({ jwt: v.string(), brandName: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
