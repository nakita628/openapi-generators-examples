import { Hono } from 'hono'
import { postPostHandler } from '../routes'

export const postHandler = new Hono().post(
  '/post',
  postPostHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
