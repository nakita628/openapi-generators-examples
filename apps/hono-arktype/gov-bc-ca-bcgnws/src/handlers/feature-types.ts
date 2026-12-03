import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const featureTypesHandler = new Hono().get(
  '/featureTypes',
  sValidator('query', type({ outputFormat: "'json' | 'xml'" })),
  (c) => { throw new Error('Not implemented') },
)
