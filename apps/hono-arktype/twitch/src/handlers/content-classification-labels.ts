import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const contentClassificationLabelsHandler = new Hono().get(
  '/content_classification_labels',
  sValidator('query', type({ 'locale?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
