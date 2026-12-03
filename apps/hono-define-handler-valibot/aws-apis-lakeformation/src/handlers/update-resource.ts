import { Hono } from 'hono'
import { postUpdateResourceHandler } from '../routes'

export const updateResourceHandler = new Hono().post(
  '/UpdateResource',
  postUpdateResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
