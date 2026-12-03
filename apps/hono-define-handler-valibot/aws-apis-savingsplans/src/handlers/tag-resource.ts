import { Hono } from 'hono'
import { postTagResourceHandler } from '../routes'

export const tagResourceHandler = new Hono().post(
  '/TagResource',
  postTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
