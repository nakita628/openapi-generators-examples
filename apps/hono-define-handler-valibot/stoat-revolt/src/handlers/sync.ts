import { Hono } from 'hono'
import {
  postSyncSettingsFetchHandler,
  postSyncSettingsSetHandler,
  getSyncUnreadsHandler,
} from '../routes'

export const syncHandler = new Hono()
  .post(
    '/sync/settings/fetch',
    postSyncSettingsFetchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sync/settings/set',
    postSyncSettingsSetHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sync/unreads',
    getSyncUnreadsHandler(async (c) => { throw new Error('Not implemented') }),
  )
