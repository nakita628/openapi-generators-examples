import { Hono } from 'hono'
import {
  getTopicsHandler,
  postTopicsHandler,
  getTopicsIdHandler,
  deleteTopicsIdHandler,
  patchTopicsIdHandler,
} from '../routes'

export const topicsHandler = new Hono()
  .get(
    '/topics',
    getTopicsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/topics',
    postTopicsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/topics/:id',
    getTopicsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/topics/:id',
    deleteTopicsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/topics/:id',
    patchTopicsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
