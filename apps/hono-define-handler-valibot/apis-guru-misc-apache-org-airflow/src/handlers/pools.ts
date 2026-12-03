import { Hono } from 'hono'
import {
  getPoolsHandler,
  postPoolsHandler,
  getPoolsPoolNameHandler,
  deletePoolsPoolNameHandler,
  patchPoolsPoolNameHandler,
} from '../routes'

export const poolsHandler = new Hono()
  .get(
    '/pools',
    getPoolsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pools',
    postPoolsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pools/:pool_name',
    getPoolsPoolNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/pools/:pool_name',
    deletePoolsPoolNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/pools/:pool_name',
    patchPoolsPoolNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
