import { Hono } from 'hono'
import {
  getListListIdHandler,
  getListListIdArticlesHandler,
  getListListIdResponsesHandler,
} from '../routes'

export const listHandler = new Hono()
  .get(
    '/list/:list_id',
    getListListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/list/:list_id/articles',
    getListListIdArticlesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/list/:list_id/responses',
    getListListIdResponsesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
