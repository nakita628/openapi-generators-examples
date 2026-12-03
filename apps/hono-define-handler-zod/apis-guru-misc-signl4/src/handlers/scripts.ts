import { Hono } from 'hono'
import {
  getScriptsInstancesHandler,
  postScriptsInstancesHandler,
  getScriptsInstancesInstanceIdHandler,
  putScriptsInstancesInstanceIdHandler,
  deleteScriptsInstancesInstanceIdHandler,
  putScriptsInstancesInstanceIdDataHandler,
  postScriptsInstancesInstanceIdDisableHandler,
  postScriptsInstancesInstanceIdEnableHandler,
  getScriptsInventoryHandler,
  getScriptsInventoryParsedHandler,
  getScriptsInventoryParsedScriptIdHandler,
} from '../routes'

export const scriptsHandler = new Hono()
  .get(
    '/scripts/instances',
    getScriptsInstancesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scripts/instances',
    postScriptsInstancesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scripts/instances/:instanceId',
    getScriptsInstancesInstanceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/scripts/instances/:instanceId',
    putScriptsInstancesInstanceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/scripts/instances/:instanceId',
    deleteScriptsInstancesInstanceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/scripts/instances/:instanceId/data',
    putScriptsInstancesInstanceIdDataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scripts/instances/:instanceId/disable',
    postScriptsInstancesInstanceIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scripts/instances/:instanceId/enable',
    postScriptsInstancesInstanceIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scripts/inventory',
    getScriptsInventoryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scripts/inventory/parsed',
    getScriptsInventoryParsedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scripts/inventory/parsed/:scriptId',
    getScriptsInventoryParsedScriptIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
