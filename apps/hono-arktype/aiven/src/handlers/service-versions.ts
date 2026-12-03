import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const serviceVersionsHandler = new Hono().get(
  '/service_versions',
  sValidator('query', type({ 'visible_until?': "'end-of-availability' | 'end-of-life'" })),
  (c) => { throw new Error('Not implemented') },
)
