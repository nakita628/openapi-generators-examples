import { Hono } from 'hono'
import {
  getInventoriesInfoHandler,
  postInventoriesUploadHandler,
  postInventoriesWatcherRestartHandler,
  postInventoriesWatcherStartHandler,
  postInventoriesWatcherStopHandler,
} from '../routes'

export const inventoriesHandler = new Hono()
  .get(
    '/inventories/info',
    getInventoriesInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inventories/upload',
    postInventoriesUploadHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inventories/watcher/restart',
    postInventoriesWatcherRestartHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inventories/watcher/start',
    postInventoriesWatcherStartHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inventories/watcher/stop',
    postInventoriesWatcherStopHandler(async (c) => { throw new Error('Not implemented') }),
  )
