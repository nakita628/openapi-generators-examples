import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const spellcheckHandler = new Hono().get(
  '/spellcheck',
  sValidator('query', type({ q: 'string' })),
  sValidator('header', type({ 'x-listenapi-key': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
