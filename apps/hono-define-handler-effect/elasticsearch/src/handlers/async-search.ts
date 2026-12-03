import { Hono } from 'hono'
import {
  getAsyncSearchIdHandler,
  deleteAsyncSearchIdHandler,
  getAsyncSearchStatusIdHandler,
  postAsyncSearchHandler,
} from '../routes'

export const asyncSearchHandler = new Hono()
  .get(
    '/_async_search/:id',
    getAsyncSearchIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_async_search/:id',
    deleteAsyncSearchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_async_search/status/:id',
    getAsyncSearchStatusIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_async_search',
    postAsyncSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
