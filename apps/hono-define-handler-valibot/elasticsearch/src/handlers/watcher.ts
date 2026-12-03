import { Hono } from 'hono'
import {
  putWatcherWatchWatchIdAckHandler,
  postWatcherWatchWatchIdAckHandler,
  putWatcherWatchWatchIdAckActionIdHandler,
  postWatcherWatchWatchIdAckActionIdHandler,
  putWatcherWatchWatchIdActivateHandler,
  postWatcherWatchWatchIdActivateHandler,
  putWatcherWatchWatchIdDeactivateHandler,
  postWatcherWatchWatchIdDeactivateHandler,
  getWatcherWatchIdHandler,
  putWatcherWatchIdHandler,
  postWatcherWatchIdHandler,
  deleteWatcherWatchIdHandler,
  putWatcherWatchIdExecuteHandler,
  postWatcherWatchIdExecuteHandler,
  putWatcherWatchExecuteHandler,
  postWatcherWatchExecuteHandler,
  getWatcherSettingsHandler,
  putWatcherSettingsHandler,
  getWatcherQueryWatchesHandler,
  postWatcherQueryWatchesHandler,
  postWatcherStartHandler,
  getWatcherStatsHandler,
  getWatcherStatsMetricHandler,
  postWatcherStopHandler,
} from '../routes'

export const watcherHandler = new Hono()
  .put(
    '/_watcher/watch/:watch_id/_ack',
    putWatcherWatchWatchIdAckHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_watcher/watch/:watch_id/_ack',
    postWatcherWatchWatchIdAckHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_watcher/watch/:watch_id/_ack/:action_id',
    putWatcherWatchWatchIdAckActionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_watcher/watch/:watch_id/_ack/:action_id',
    postWatcherWatchWatchIdAckActionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_watcher/watch/:watch_id/_activate',
    putWatcherWatchWatchIdActivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_watcher/watch/:watch_id/_activate',
    postWatcherWatchWatchIdActivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_watcher/watch/:watch_id/_deactivate',
    putWatcherWatchWatchIdDeactivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_watcher/watch/:watch_id/_deactivate',
    postWatcherWatchWatchIdDeactivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_watcher/watch/:id',
    getWatcherWatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_watcher/watch/:id',
    putWatcherWatchIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_watcher/watch/:id',
    postWatcherWatchIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_watcher/watch/:id',
    deleteWatcherWatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_watcher/watch/:id/_execute',
    putWatcherWatchIdExecuteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_watcher/watch/:id/_execute',
    postWatcherWatchIdExecuteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_watcher/watch/_execute',
    putWatcherWatchExecuteHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_watcher/watch/_execute',
    postWatcherWatchExecuteHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_watcher/settings',
    getWatcherSettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_watcher/settings',
    putWatcherSettingsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_watcher/_query/watches',
    getWatcherQueryWatchesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_watcher/_query/watches',
    postWatcherQueryWatchesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_watcher/_start',
    postWatcherStartHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_watcher/stats',
    getWatcherStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_watcher/stats/:metric',
    getWatcherStatsMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_watcher/_stop',
    postWatcherStopHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
