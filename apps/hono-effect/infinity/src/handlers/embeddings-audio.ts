import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AudioEmbeddingInputSchema } from '../components'

export const embeddingsAudioHandler = new Hono().post(
  '/embeddings_audio',
  sValidator('json', Schema.toStandardSchemaV1(AudioEmbeddingInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
