import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const contentClassificationLabelsHandler = new Hono().get(
  '/content_classification_labels',
  sValidator('query', v.partial(v.object({ locale: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
