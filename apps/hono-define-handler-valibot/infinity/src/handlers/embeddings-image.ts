import { Hono } from 'hono'
import { postEmbeddingsImageHandler } from '../routes'

export const embeddingsImageHandler = new Hono().post(
  '/embeddings_image',
  postEmbeddingsImageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
