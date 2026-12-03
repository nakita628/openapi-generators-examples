import { Hono } from 'hono'
import { postV1EmbeddingsHandler } from '../routes'

export const v1Handler = new Hono().post(
  '/v1/embeddings',
  postV1EmbeddingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
