import { Hono } from 'hono'
import { postAddLFTagsToResourceHandler } from '../routes'

export const addLfTagsToResourceHandler = new Hono().post(
  '/AddLFTagsToResource',
  postAddLFTagsToResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
