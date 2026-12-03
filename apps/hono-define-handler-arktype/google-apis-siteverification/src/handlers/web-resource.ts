import { Hono } from 'hono'
import {
  getWebResourceHandler,
  postWebResourceHandler,
  getWebResourceIdHandler,
  putWebResourceIdHandler,
  deleteWebResourceIdHandler,
  patchWebResourceIdHandler,
} from '../routes'

export const webResourceHandler = new Hono()
  .get(
    '/webResource',
    getWebResourceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webResource',
    postWebResourceHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webResource/:id',
    getWebResourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webResource/:id',
    putWebResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webResource/:id',
    deleteWebResourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/webResource/:id',
    patchWebResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
