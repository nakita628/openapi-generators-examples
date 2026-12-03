import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const featureCategoriesHandler = new Hono().get(
  '/featureCategories',
  sValidator('query', type({ outputFormat: "'json' | 'xml'" })),
  (c) => { throw new Error('Not implemented') },
)
