import { Hono } from 'hono'
import { postTagsOperationUntagResourceHandler } from '../routes'

export const tagsOperationUntagResourceHandler = new Hono().post(
  '/tags#operation=untag-resource',
  postTagsOperationUntagResourceHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
