import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { MultiModalOpenAIEmbeddingSchema } from '../components'

export const embeddingsHandler = new Hono().post(
  '/embeddings',
  sValidator('json', Schema.toStandardSchemaV1(MultiModalOpenAIEmbeddingSchema)),
  (c) => { throw new Error('Not implemented') },
)
