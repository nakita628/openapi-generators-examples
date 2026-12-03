import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const configHandler = new Hono().get(
  '/config',
  sValidator('query', type({ 'pid?': 'string' })),
  sValidator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
