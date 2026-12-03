import { Hono } from 'hono'
import { postGetResourceLFTagsHandler } from '../routes'

export const getResourceLfTagsHandler = new Hono().post(
  '/GetResourceLFTags',
  postGetResourceLFTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
