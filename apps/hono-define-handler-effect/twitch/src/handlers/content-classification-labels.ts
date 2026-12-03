import { Hono } from 'hono'
import { getContentClassificationLabelsHandler } from '../routes'

export const contentClassificationLabelsHandler = new Hono().get(
  '/content_classification_labels',
  getContentClassificationLabelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
