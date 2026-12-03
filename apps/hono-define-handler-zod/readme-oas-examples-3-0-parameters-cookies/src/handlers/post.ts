import { Hono } from 'hono'
import { postPostHandler } from '../routes'

export const postHandler = new Hono().post(
  '/post',
  postPostHandler(async (c, { cookie }) => { throw new Error('Not implemented') }),
)
