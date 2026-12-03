import { Hono } from 'hono'
import {
  getVrfsIdHandler,
  putVrfsIdHandler,
  deleteVrfsIdHandler,
  getVrfsIdIpsHandler,
  getVrfsVrfIdIpsIdHandler,
  getVrfsIdRoutesHandler,
  postVrfsIdRoutesHandler,
} from '../routes'

export const vrfsHandler = new Hono()
  .get(
    '/vrfs/:id',
    getVrfsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/vrfs/:id',
    putVrfsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/vrfs/:id',
    deleteVrfsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vrfs/:id/ips',
    getVrfsIdIpsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vrfs/:vrf_id/ips/:id',
    getVrfsVrfIdIpsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vrfs/:id/routes',
    getVrfsIdRoutesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vrfs/:id/routes',
    postVrfsIdRoutesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
