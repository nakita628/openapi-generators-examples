import { Hono } from 'hono'
import { postTagResourceHandler } from '../routes'

export const tagResourceHandler = new Hono().post(
  '/tagResource',
  postTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
