import { Hono } from 'hono'
import { postPostHandler } from '../routes'

export const postHandler = new Hono().post(
  '/post',
  postPostHandler(async (c) => { throw new Error('Not implemented') }),
)
