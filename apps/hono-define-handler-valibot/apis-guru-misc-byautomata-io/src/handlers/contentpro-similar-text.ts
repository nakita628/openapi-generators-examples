import { Hono } from 'hono'
import { postContentproSimilarTextHandler } from '../routes'

export const contentproSimilarTextHandler = new Hono().post(
  '/contentpro-similar-text',
  postContentproSimilarTextHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
