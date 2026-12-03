import { Hono } from 'hono'
import { postRemoveLFTagsFromResourceHandler } from '../routes'

export const removeLfTagsFromResourceHandler = new Hono().post(
  '/RemoveLFTagsFromResource',
  postRemoveLFTagsFromResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
