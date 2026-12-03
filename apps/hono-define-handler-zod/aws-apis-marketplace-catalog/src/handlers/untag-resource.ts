import { Hono } from 'hono'
import { postUntagResourceHandler } from '../routes'

export const untagResourceHandler = new Hono().post(
  '/UntagResource',
  postUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
