import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ImageEmbeddingInputSchema } from '../components'

export const embeddingsImageHandler = new Hono().post(
  '/embeddings_image',
  tbValidator('json', ImageEmbeddingInputSchema),
  (c) => { throw new Error('Not implemented') },
)
