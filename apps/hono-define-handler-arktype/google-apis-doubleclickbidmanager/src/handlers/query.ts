import { Hono } from 'hono'
import {
  postQueryHandler,
  getQueryQueryIdHandler,
  postQueryQueryIdHandler,
  deleteQueryQueryIdHandler,
} from '../routes'

export const queryHandler = new Hono()
  .post(
    '/query',
    postQueryHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/query/:queryId',
    getQueryQueryIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/query/:queryId',
    postQueryQueryIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/query/:queryId',
    deleteQueryQueryIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
