import { Hono } from 'hono'
import { postEmbedHandler } from '../routes'

export const embedHandler = new Hono().post(
  '/embed',
  postEmbedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
