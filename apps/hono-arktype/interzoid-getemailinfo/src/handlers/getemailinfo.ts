import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getemailinfoHandler = new Hono().get(
  '/getemailinfo',
  sValidator('query', type({ license: 'string', email: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
