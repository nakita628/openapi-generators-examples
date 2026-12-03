import { Hono } from 'hono'
import {
  postV1TenantRestaurantsEventOfflineHandler,
  deleteV1TenantRestaurantsIdEventOfflineHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/:tenant/restaurants/event/offline',
    postV1TenantRestaurantsEventOfflineHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:tenant/restaurants/:id/event/offline',
    deleteV1TenantRestaurantsIdEventOfflineHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
