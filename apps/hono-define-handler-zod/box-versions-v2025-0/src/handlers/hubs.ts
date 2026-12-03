import { Hono } from 'hono'
import {
  getHubsHandler,
  postHubsHandler,
  getHubsHubIdHandler,
  putHubsHubIdHandler,
  deleteHubsHubIdHandler,
  postHubsHubIdCopyHandler,
  postHubsHubIdManageItemsHandler,
} from '../routes'

export const hubsHandler = new Hono()
  .get(
    '/hubs',
    getHubsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hubs',
    postHubsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hubs/:hub_id',
    getHubsHubIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/hubs/:hub_id',
    putHubsHubIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/hubs/:hub_id',
    deleteHubsHubIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hubs/:hub_id/copy',
    postHubsHubIdCopyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hubs/:hub_id/manage_items',
    postHubsHubIdManageItemsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
