import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const featureClassesHandler = new Hono().get(
  '/featureClasses',
  sValidator('query', type({ outputFormat: "'json' | 'xml'" })),
  (c) => { throw new Error('Not implemented') },
)
