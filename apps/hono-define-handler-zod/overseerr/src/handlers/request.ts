import { Hono } from 'hono'
import {
  getRequestHandler,
  postRequestHandler,
  getRequestCountHandler,
  getRequestRequestIdHandler,
  putRequestRequestIdHandler,
  deleteRequestRequestIdHandler,
  postRequestRequestIdRetryHandler,
  postRequestRequestIdStatusHandler,
} from '../routes'

export const requestHandler = new Hono()
  .get(
    '/request',
    getRequestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/request',
    postRequestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/request/count',
    getRequestCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/request/:requestId',
    getRequestRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/request/:requestId',
    putRequestRequestIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/request/:requestId',
    deleteRequestRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/request/:requestId/retry',
    postRequestRequestIdRetryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/request/:requestId/:status',
    postRequestRequestIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
