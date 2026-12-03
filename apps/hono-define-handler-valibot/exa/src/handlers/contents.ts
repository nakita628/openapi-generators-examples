import { Hono } from 'hono'
import { postContentsHandler } from '../routes'

export const contentsHandler = new Hono().post(
  '/contents',
  postContentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
