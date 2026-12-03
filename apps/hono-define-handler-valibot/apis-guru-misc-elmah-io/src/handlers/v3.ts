import { Hono } from 'hono'
import {
  getV3DeploymentsHandler,
  postV3DeploymentsHandler,
  getV3DeploymentsIdHandler,
  deleteV3DeploymentsIdHandler,
  postV3HeartbeatsLogIdIdHandler,
  getV3LogsHandler,
  postV3LogsHandler,
  getV3LogsIdHandler,
  getV3LogsIdDiagnoseHandler,
  postV3LogsIdDisableHandler,
  postV3LogsIdEnableHandler,
  getV3MessagesLogIdHandler,
  postV3MessagesLogIdHandler,
  deleteV3MessagesLogIdHandler,
  postV3MessagesLogIdBulkHandler,
  postV3MessagesLogIdFixHandler,
  getV3MessagesLogIdIdHandler,
  deleteV3MessagesLogIdIdHandler,
  postV3MessagesLogIdIdFixHandler,
  postV3MessagesLogIdIdHideHandler,
  postV3SourcemapsLogIdHandler,
  getV3UptimechecksHandler,
} from '../routes'

export const v3Handler = new Hono()
  .get(
    '/v3/deployments',
    getV3DeploymentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/deployments',
    postV3DeploymentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/deployments/:id',
    getV3DeploymentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/deployments/:id',
    deleteV3DeploymentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/heartbeats/:logId/:id',
    postV3HeartbeatsLogIdIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/logs',
    getV3LogsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/logs',
    postV3LogsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/logs/:id',
    getV3LogsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/logs/:id/_diagnose',
    getV3LogsIdDiagnoseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/logs/:id/_disable',
    postV3LogsIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/logs/:id/_enable',
    postV3LogsIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/messages/:logId',
    getV3MessagesLogIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/messages/:logId',
    postV3MessagesLogIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/messages/:logId',
    deleteV3MessagesLogIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/messages/:logId/_bulk',
    postV3MessagesLogIdBulkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/messages/:logId/_fix',
    postV3MessagesLogIdFixHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/messages/:logId/:id',
    getV3MessagesLogIdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/messages/:logId/:id',
    deleteV3MessagesLogIdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/messages/:logId/:id/_fix',
    postV3MessagesLogIdIdFixHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/messages/:logId/:id/_hide',
    postV3MessagesLogIdIdHideHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/sourcemaps/:logId',
    postV3SourcemapsLogIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/uptimechecks',
    getV3UptimechecksHandler(async (c) => { throw new Error('Not implemented') }),
  )
