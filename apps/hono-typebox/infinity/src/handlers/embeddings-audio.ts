import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AudioEmbeddingInputSchema } from '../components'

export const embeddingsAudioHandler = new Hono().post(
  '/embeddings_audio',
  tbValidator('json', AudioEmbeddingInputSchema),
  (c) => { throw new Error('Not implemented') },
)
