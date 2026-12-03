import { Hono } from 'hono'
import {
  getFlowsBindingsIndexHandler,
  postFlowsBindingsIndexHandler,
  getFlowsBindingsFsbUuidIndexHandler,
  putFlowsBindingsFsbUuidIndexHandler,
  deleteFlowsBindingsFsbUuidIndexHandler,
  patchFlowsBindingsFsbUuidIndexHandler,
  getFlowsBindingsFsbUuidUsedByIndexHandler,
  getFlowsExecutorFlowSlugIndexHandler,
  postFlowsExecutorFlowSlugIndexHandler,
  getFlowsInspectorFlowSlugIndexHandler,
  getFlowsInstancesIndexHandler,
  postFlowsInstancesIndexHandler,
  getFlowsInstancesSlugIndexHandler,
  putFlowsInstancesSlugIndexHandler,
  deleteFlowsInstancesSlugIndexHandler,
  patchFlowsInstancesSlugIndexHandler,
  getFlowsInstancesSlugDiagramIndexHandler,
  getFlowsInstancesSlugExecuteIndexHandler,
  getFlowsInstancesSlugExportIndexHandler,
  getFlowsInstancesSlugUsedByIndexHandler,
  postFlowsInstancesCacheClearIndexHandler,
  getFlowsInstancesCacheInfoIndexHandler,
} from '../routes'

export const flowsHandler = new Hono()
  .get(
    '/flows/bindings/',
    getFlowsBindingsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/flows/bindings/',
    postFlowsBindingsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/flows/bindings/:fsb_uuid/',
    getFlowsBindingsFsbUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/flows/bindings/:fsb_uuid/',
    putFlowsBindingsFsbUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/flows/bindings/:fsb_uuid/',
    deleteFlowsBindingsFsbUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/flows/bindings/:fsb_uuid/',
    patchFlowsBindingsFsbUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/flows/bindings/:fsb_uuid/used_by/',
    getFlowsBindingsFsbUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/flows/executor/:flow_slug/',
    getFlowsExecutorFlowSlugIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/flows/executor/:flow_slug/',
    postFlowsExecutorFlowSlugIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/flows/inspector/:flow_slug/',
    getFlowsInspectorFlowSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/flows/instances/',
    getFlowsInstancesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/flows/instances/',
    postFlowsInstancesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/flows/instances/:slug/',
    getFlowsInstancesSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/flows/instances/:slug/',
    putFlowsInstancesSlugIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/flows/instances/:slug/',
    deleteFlowsInstancesSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/flows/instances/:slug/',
    patchFlowsInstancesSlugIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/flows/instances/:slug/diagram/',
    getFlowsInstancesSlugDiagramIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/flows/instances/:slug/execute/',
    getFlowsInstancesSlugExecuteIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/flows/instances/:slug/export/',
    getFlowsInstancesSlugExportIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/flows/instances/:slug/used_by/',
    getFlowsInstancesSlugUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/flows/instances/cache_clear/',
    postFlowsInstancesCacheClearIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/flows/instances/cache_info/',
    getFlowsInstancesCacheInfoIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
