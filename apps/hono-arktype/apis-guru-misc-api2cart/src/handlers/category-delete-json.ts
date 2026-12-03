import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const categoryDeleteJsonHandler = new Hono().delete(
  '/category.delete.json',
  sValidator('query', type({ id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
