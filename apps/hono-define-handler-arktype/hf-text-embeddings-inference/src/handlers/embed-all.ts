import { Hono } from 'hono'
import { postEmbedAllHandler } from '../routes'

export const embedAllHandler = new Hono().post(
  '/embed_all',
  postEmbedAllHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
