import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ImageEmbeddingInputSchema } from '../components'

export const embeddingsImageHandler = new Hono().post(
  '/embeddings_image',
  sValidator('json', ImageEmbeddingInputSchema),
  (c) => { throw new Error('Not implemented') },
)
