import { Hono } from 'hono'
import {
  getServiceInventoriesHandler,
  getServiceInventoriesIdHandler,
  postServiceInventoriesIdTagHandler,
  getServiceInventoriesIdTagsHandler,
  postServiceInventoriesIdUntagHandler,
} from '../routes'

export const serviceInventoriesHandler = new Hono()
  .get(
    '/service_inventories',
    getServiceInventoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/service_inventories/:id',
    getServiceInventoriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/service_inventories/:id/tag',
    postServiceInventoriesIdTagHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/service_inventories/:id/tags',
    getServiceInventoriesIdTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/service_inventories/:id/untag',
    postServiceInventoriesIdUntagHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
