import { Hono } from 'hono'
import { postEmbeddingsAudioHandler } from '../routes'

export const embeddingsAudioHandler = new Hono().post(
  '/embeddings_audio',
  postEmbeddingsAudioHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
