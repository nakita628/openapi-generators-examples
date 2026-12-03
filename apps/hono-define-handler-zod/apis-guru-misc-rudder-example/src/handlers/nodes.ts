import { Hono } from 'hono'
import {
  getNodesHandler,
  putNodesHandler,
  postNodesApplyPolicyHandler,
  getNodesPendingHandler,
  postNodesPendingNodeIdHandler,
  getNodesStatusHandler,
  getNodesNodeIdHandler,
  postNodesNodeIdHandler,
  deleteNodesNodeIdHandler,
  postNodesNodeIdApplyPolicyHandler,
  postNodesNodeIdFetchDataHandler,
  postNodesNodeIdFetchDataDatasourceIdHandler,
  getNodesNodeIdInheritedPropertiesHandler,
} from '../routes'

export const nodesHandler = new Hono()
  .get(
    '/nodes',
    getNodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/nodes',
    putNodesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/nodes/applyPolicy',
    postNodesApplyPolicyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/pending',
    getNodesPendingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/nodes/pending/:nodeId',
    postNodesPendingNodeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/status',
    getNodesStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:nodeId',
    getNodesNodeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/nodes/:nodeId',
    postNodesNodeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/nodes/:nodeId',
    deleteNodesNodeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/nodes/:nodeId/applyPolicy',
    postNodesNodeIdApplyPolicyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/nodes/:nodeId/fetchData',
    postNodesNodeIdFetchDataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/nodes/:nodeId/fetchData/:datasourceId',
    postNodesNodeIdFetchDataDatasourceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:nodeId/inheritedProperties',
    getNodesNodeIdInheritedPropertiesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
