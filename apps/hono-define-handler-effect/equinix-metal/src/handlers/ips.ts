import { Hono } from 'hono'
import {
  getIpsIdHandler,
  deleteIpsIdHandler,
  patchIpsIdHandler,
  getIpsIdAvailableHandler,
  getIpsIdCustomdataHandler,
} from '../routes'

export const ipsHandler = new Hono()
  .get(
    '/ips/:id',
    getIpsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ips/:id',
    deleteIpsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ips/:id',
    patchIpsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ips/:id/available',
    getIpsIdAvailableHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ips/:id/customdata',
    getIpsIdCustomdataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
