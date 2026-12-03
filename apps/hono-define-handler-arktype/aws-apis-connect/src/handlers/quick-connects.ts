import { Hono } from 'hono'
import {
  getQuickConnectsInstanceIdHandler,
  putQuickConnectsInstanceIdHandler,
  getQuickConnectsInstanceIdQuickConnectIdHandler,
  deleteQuickConnectsInstanceIdQuickConnectIdHandler,
  postQuickConnectsInstanceIdQuickConnectIdConfigHandler,
  postQuickConnectsInstanceIdQuickConnectIdNameHandler,
} from '../routes'

export const quickConnectsHandler = new Hono()
  .get(
    '/quick-connects/:InstanceId',
    getQuickConnectsInstanceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/quick-connects/:InstanceId',
    putQuickConnectsInstanceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quick-connects/:InstanceId/:QuickConnectId',
    getQuickConnectsInstanceIdQuickConnectIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/quick-connects/:InstanceId/:QuickConnectId',
    deleteQuickConnectsInstanceIdQuickConnectIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quick-connects/:InstanceId/:QuickConnectId/config',
    postQuickConnectsInstanceIdQuickConnectIdConfigHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/quick-connects/:InstanceId/:QuickConnectId/name',
    postQuickConnectsInstanceIdQuickConnectIdNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
