import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getareacodeHandler = new Hono().get(
  '/getareacode',
  sValidator('query', type({ license: 'string', areacode: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
