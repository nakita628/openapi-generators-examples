import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const labelsHandler = new Hono().get(
  '/labels',
  sValidator('query', v.object({ camera: v.optional(v.string(), '') })),
  (c) => { throw new Error('Not implemented') },
)
