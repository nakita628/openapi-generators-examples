import { Hono } from 'hono'
import { postItemDraftIndexHandler } from '../routes'

export const itemDraftHandler = new Hono().post(
  '/item_draft/',
  postItemDraftIndexHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
