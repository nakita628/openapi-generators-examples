import { Hono } from 'hono'
import {
  getEdgeConfigHandler,
  postEdgeConfigHandler,
  getEdgeConfigEdgeConfigIdHandler,
  putEdgeConfigEdgeConfigIdHandler,
  deleteEdgeConfigEdgeConfigIdHandler,
  getEdgeConfigEdgeConfigIdItemEdgeConfigItemKeyHandler,
  getEdgeConfigEdgeConfigIdItemsHandler,
  patchEdgeConfigEdgeConfigIdItemsHandler,
  postEdgeConfigEdgeConfigIdTokenHandler,
  getEdgeConfigEdgeConfigIdTokenTokenHandler,
  getEdgeConfigEdgeConfigIdTokensHandler,
  deleteEdgeConfigEdgeConfigIdTokensHandler,
} from '../routes'

export const edgeConfigHandler = new Hono()
  .get(
    '/edge-config',
    getEdgeConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/edge-config',
    postEdgeConfigHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/edge-config/:edgeConfigId',
    getEdgeConfigEdgeConfigIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/edge-config/:edgeConfigId',
    putEdgeConfigEdgeConfigIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/edge-config/:edgeConfigId',
    deleteEdgeConfigEdgeConfigIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/edge-config/:edgeConfigId/item/:edgeConfigItemKey',
    getEdgeConfigEdgeConfigIdItemEdgeConfigItemKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/edge-config/:edgeConfigId/items',
    getEdgeConfigEdgeConfigIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/edge-config/:edgeConfigId/items',
    patchEdgeConfigEdgeConfigIdItemsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/edge-config/:edgeConfigId/token',
    postEdgeConfigEdgeConfigIdTokenHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/edge-config/:edgeConfigId/token/:token',
    getEdgeConfigEdgeConfigIdTokenTokenHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/edge-config/:edgeConfigId/tokens',
    getEdgeConfigEdgeConfigIdTokensHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/edge-config/:edgeConfigId/tokens',
    deleteEdgeConfigEdgeConfigIdTokensHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
