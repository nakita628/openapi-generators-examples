import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pluginsHandler = new Hono().get(
  '/plugins/:slug',
  sValidator('param', type({ slug: 'string' })),
  sValidator('query', type({ 'version?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
