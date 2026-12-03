import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const blockTypeHandler = new Hono().get(
  '/:blockType/oauth/authorize',
  sValidator('param', type({ blockType: 'string' })),
  sValidator('query', type({ 'clientId?': 'string', 'state?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
