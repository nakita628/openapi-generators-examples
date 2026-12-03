import { Hono } from 'hono'
import { postTagsOperationTagResourceHandler } from '../routes'

export const tagsOperationTagResourceHandler = new Hono().post(
  '/tags#operation=tag-resource',
  postTagsOperationTagResourceHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
