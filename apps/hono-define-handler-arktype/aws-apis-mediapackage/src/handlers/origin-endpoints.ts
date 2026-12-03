import { Hono } from 'hono'
import {
  getOriginEndpointsHandler,
  postOriginEndpointsHandler,
  getOriginEndpointsIdHandler,
  putOriginEndpointsIdHandler,
  deleteOriginEndpointsIdHandler,
} from '../routes'

export const originEndpointsHandler = new Hono()
  .get(
    '/origin_endpoints',
    getOriginEndpointsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/origin_endpoints',
    postOriginEndpointsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/origin_endpoints/:id',
    getOriginEndpointsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/origin_endpoints/:id',
    putOriginEndpointsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/origin_endpoints/:id',
    deleteOriginEndpointsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
