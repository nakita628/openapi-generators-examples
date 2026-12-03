import { Hono } from 'hono'
import {
  getFqdnsHandler,
  postFqdnsHandler,
  getFqdnsIdHandler,
  deleteFqdnsIdHandler,
  patchFqdnsIdHandler,
} from '../routes'

export const fqdnsHandler = new Hono()
  .get(
    '/fqdns',
    getFqdnsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/fqdns',
    postFqdnsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fqdns/:id',
    getFqdnsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/fqdns/:id',
    deleteFqdnsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/fqdns/:id',
    patchFqdnsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
