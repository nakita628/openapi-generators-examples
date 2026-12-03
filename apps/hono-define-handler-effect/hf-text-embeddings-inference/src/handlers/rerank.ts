import { Hono } from 'hono'
import { postRerankHandler } from '../routes'

export const rerankHandler = new Hono().post(
  '/rerank',
  postRerankHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
