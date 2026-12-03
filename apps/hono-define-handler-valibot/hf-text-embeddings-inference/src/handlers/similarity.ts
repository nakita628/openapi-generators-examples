import { Hono } from 'hono'
import { postSimilarityHandler } from '../routes'

export const similarityHandler = new Hono().post(
  '/similarity',
  postSimilarityHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
