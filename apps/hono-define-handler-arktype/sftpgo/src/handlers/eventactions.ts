import { Hono } from 'hono'
import {
  getEventactionsHandler,
  postEventactionsHandler,
  getEventactionsNameHandler,
  putEventactionsNameHandler,
  deleteEventactionsNameHandler,
} from '../routes'

export const eventactionsHandler = new Hono()
  .get(
    '/eventactions',
    getEventactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eventactions',
    postEventactionsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eventactions/:name',
    getEventactionsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/eventactions/:name',
    putEventactionsNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/eventactions/:name',
    deleteEventactionsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
