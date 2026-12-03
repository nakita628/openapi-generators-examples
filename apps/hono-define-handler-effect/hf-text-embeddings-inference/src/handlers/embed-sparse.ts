import { Hono } from 'hono'
import { postEmbedSparseHandler } from '../routes'

export const embedSparseHandler = new Hono().post(
  '/embed_sparse',
  postEmbedSparseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
