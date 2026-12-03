import { Hono } from 'hono'
import { postFindSimilarHandler } from '../routes'

export const findSimilarHandler = new Hono().post(
  '/findSimilar',
  postFindSimilarHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
