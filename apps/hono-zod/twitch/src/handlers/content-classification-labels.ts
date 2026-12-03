import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const contentClassificationLabelsHandler = new Hono().get(
  '/content_classification_labels',
  sValidator('query', z.object({ locale: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
