import { Hono } from 'hono'
import {
  getAppsAppIdKeysHandler,
  postAppsAppIdKeysHandler,
  patchAppsAppIdKeysKeyIdHandler,
  postAppsAppIdKeysKeyIdRevokeHandler,
  getAppsAppIdNamespacesHandler,
  postAppsAppIdNamespacesHandler,
  deleteAppsAppIdNamespacesNamespaceIdHandler,
  patchAppsAppIdNamespacesNamespaceIdHandler,
  getAppsAppIdQueuesHandler,
  postAppsAppIdQueuesHandler,
  deleteAppsAppIdQueuesQueueIdHandler,
  getAppsAppIdRulesHandler,
  postAppsAppIdRulesHandler,
  getAppsAppIdRulesRuleIdHandler,
  deleteAppsAppIdRulesRuleIdHandler,
  patchAppsAppIdRulesRuleIdHandler,
  deleteAppsIdHandler,
  patchAppsIdHandler,
  postAppsIdPkcs12Handler,
} from '../routes'

export const appsHandler = new Hono()
  .get(
    '/apps/:app_id/keys',
    getAppsAppIdKeysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:app_id/keys',
    postAppsAppIdKeysHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apps/:app_id/keys/:key_id',
    patchAppsAppIdKeysKeyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:app_id/keys/:key_id/revoke',
    postAppsAppIdKeysKeyIdRevokeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:app_id/namespaces',
    getAppsAppIdNamespacesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:app_id/namespaces',
    postAppsAppIdNamespacesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:app_id/namespaces/:namespace_id',
    deleteAppsAppIdNamespacesNamespaceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apps/:app_id/namespaces/:namespace_id',
    patchAppsAppIdNamespacesNamespaceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:app_id/queues',
    getAppsAppIdQueuesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:app_id/queues',
    postAppsAppIdQueuesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:app_id/queues/:queue_id',
    deleteAppsAppIdQueuesQueueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:app_id/rules',
    getAppsAppIdRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:app_id/rules',
    postAppsAppIdRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:app_id/rules/:rule_id',
    getAppsAppIdRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:app_id/rules/:rule_id',
    deleteAppsAppIdRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apps/:app_id/rules/:rule_id',
    patchAppsAppIdRulesRuleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:id',
    deleteAppsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apps/:id',
    patchAppsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:id/pkcs12',
    postAppsIdPkcs12Handler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
