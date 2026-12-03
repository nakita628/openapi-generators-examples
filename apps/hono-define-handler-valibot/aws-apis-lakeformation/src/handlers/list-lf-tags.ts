import { Hono } from 'hono'
import { postListLFTagsHandler } from '../routes'

export const listLfTagsHandler = new Hono().post(
  '/ListLFTags',
  postListLFTagsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
