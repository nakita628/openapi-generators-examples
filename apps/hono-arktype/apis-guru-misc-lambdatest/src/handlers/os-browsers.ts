import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const osBrowsersHandler = new Hono().get(
  '/os-browsers',
  sValidator('query', type({ 'os?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
