import { Hono } from 'hono'
import {
  postUserTokenHandler,
  postUserDeviceQuitHandler,
  postUserOnlinestatusHandler,
  getUserSystemuidsHandler,
  postUserSystemuidsAddHandler,
  postUserSystemuidsRemoveHandler,
  postUserSystemuidsAddToCacheHandler,
  postUserSystemuidsRemoveFromCacheHandler,
  postUserUpdatePluginNoHandler,
} from '../routes'

export const userHandler = new Hono()
  .post(
    '/user/token',
    postUserTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/device_quit',
    postUserDeviceQuitHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/onlinestatus',
    postUserOnlinestatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/systemuids',
    getUserSystemuidsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/systemuids_add',
    postUserSystemuidsAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/systemuids_remove',
    postUserSystemuidsRemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/systemuids_add_to_cache',
    postUserSystemuidsAddToCacheHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/systemuids_remove_from_cache',
    postUserSystemuidsRemoveFromCacheHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/update_plugin_no',
    postUserUpdatePluginNoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
