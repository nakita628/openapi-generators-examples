import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { MultiModalOpenAIEmbeddingSchema } from '../components'

export const embeddingsHandler = new Hono().post(
  '/embeddings',
  tbValidator('json', MultiModalOpenAIEmbeddingSchema),
  (c) => { throw new Error('Not implemented') },
)
