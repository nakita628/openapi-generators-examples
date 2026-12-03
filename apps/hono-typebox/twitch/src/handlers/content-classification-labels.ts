import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const contentClassificationLabelsHandler = new Hono().get(
  '/content_classification_labels',
  tbValidator('query', Type.Object({ locale: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
