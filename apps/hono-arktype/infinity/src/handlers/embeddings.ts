import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { MultiModalOpenAIEmbeddingSchema } from '../components'

export const embeddingsHandler = new Hono().post(
  '/embeddings',
  sValidator('json', MultiModalOpenAIEmbeddingSchema),
  (c) => { throw new Error('Not implemented') },
)
