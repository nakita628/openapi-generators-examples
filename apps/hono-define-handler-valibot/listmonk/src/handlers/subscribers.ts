import { Hono } from 'hono'
import {
  getSubscribersHandler,
  postSubscribersHandler,
  deleteSubscribersHandler,
  getSubscribersIdHandler,
  putSubscribersIdHandler,
  deleteSubscribersIdHandler,
  putSubscribersListsHandler,
  putSubscribersListsIdHandler,
  putSubscribersBlocklistHandler,
  putSubscribersIdBlocklistHandler,
  getSubscribersIdExportHandler,
  getSubscribersIdBouncesHandler,
  deleteSubscribersIdBouncesHandler,
  postSubscribersIdOptinHandler,
  postSubscribersQueryDeleteHandler,
  putSubscribersQueryBlocklistHandler,
  putSubscribersQueryListsHandler,
} from '../routes'

export const subscribersHandler = new Hono()
  .get(
    '/subscribers',
    getSubscribersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscribers',
    postSubscribersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/subscribers',
    deleteSubscribersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscribers/:id',
    getSubscribersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subscribers/:id',
    putSubscribersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/subscribers/:id',
    deleteSubscribersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subscribers/lists',
    putSubscribersListsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subscribers/lists/:id',
    putSubscribersListsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subscribers/blocklist',
    putSubscribersBlocklistHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subscribers/:id/blocklist',
    putSubscribersIdBlocklistHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscribers/:id/export',
    getSubscribersIdExportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscribers/:id/bounces',
    getSubscribersIdBouncesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/subscribers/:id/bounces',
    deleteSubscribersIdBouncesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscribers/:id/optin',
    postSubscribersIdOptinHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscribers/query/delete',
    postSubscribersQueryDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subscribers/query/blocklist',
    putSubscribersQueryBlocklistHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subscribers/query/lists',
    putSubscribersQueryListsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
