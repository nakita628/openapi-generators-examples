import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ImageEmbeddingInputSchema } from '../components'

export const embeddingsImageHandler = new Hono().post(
  '/embeddings_image',
  sValidator('json', Schema.toStandardSchemaV1(ImageEmbeddingInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
