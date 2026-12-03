import { Hono } from 'hono'
import { getStoresHandler, getStoresIdHandler } from '../routes'

export const storesHandler = new Hono()
  .get(
    '/stores',
    getStoresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stores/:id',
    getStoresIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
