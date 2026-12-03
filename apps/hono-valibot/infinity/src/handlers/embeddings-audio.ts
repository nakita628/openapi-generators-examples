import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AudioEmbeddingInputSchema } from '../components'

export const embeddingsAudioHandler = new Hono().post(
  '/embeddings_audio',
  sValidator('json', AudioEmbeddingInputSchema),
  (c) => { throw new Error('Not implemented') },
)
