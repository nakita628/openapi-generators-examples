import { Hono } from 'hono'
import {
  getIpsHandler,
  postIpsHandler,
  getIpsIdHandler,
  deleteIpsIdHandler,
  patchIpsIdHandler,
} from '../routes'

export const ipsHandler = new Hono()
  .get(
    '/ips',
    getIpsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ips',
    postIpsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ips/:id',
    getIpsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ips/:id',
    deleteIpsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ips/:id',
    patchIpsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
