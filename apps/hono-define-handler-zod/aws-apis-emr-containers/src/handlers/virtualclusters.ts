import { Hono } from 'hono'
import {
  getVirtualclustersVirtualClusterIdJobrunsJobRunIdHandler,
  deleteVirtualclustersVirtualClusterIdJobrunsJobRunIdHandler,
  getVirtualclustersVirtualClusterIdEndpointsHandler,
  postVirtualclustersVirtualClusterIdEndpointsHandler,
  getVirtualclustersHandler,
  postVirtualclustersHandler,
  getVirtualclustersVirtualClusterIdEndpointsEndpointIdHandler,
  deleteVirtualclustersVirtualClusterIdEndpointsEndpointIdHandler,
  getVirtualclustersVirtualClusterIdHandler,
  deleteVirtualclustersVirtualClusterIdHandler,
  getVirtualclustersVirtualClusterIdJobrunsHandler,
  postVirtualclustersVirtualClusterIdJobrunsHandler,
} from '../routes'

export const virtualclustersHandler = new Hono()
  .get(
    '/virtualclusters/:virtualClusterId/jobruns/:jobRunId',
    getVirtualclustersVirtualClusterIdJobrunsJobRunIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/virtualclusters/:virtualClusterId/jobruns/:jobRunId',
    deleteVirtualclustersVirtualClusterIdJobrunsJobRunIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/virtualclusters/:virtualClusterId/endpoints',
    getVirtualclustersVirtualClusterIdEndpointsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/virtualclusters/:virtualClusterId/endpoints',
    postVirtualclustersVirtualClusterIdEndpointsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/virtualclusters',
    getVirtualclustersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/virtualclusters',
    postVirtualclustersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/virtualclusters/:virtualClusterId/endpoints/:endpointId',
    getVirtualclustersVirtualClusterIdEndpointsEndpointIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/virtualclusters/:virtualClusterId/endpoints/:endpointId',
    deleteVirtualclustersVirtualClusterIdEndpointsEndpointIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/virtualclusters/:virtualClusterId',
    getVirtualclustersVirtualClusterIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/virtualclusters/:virtualClusterId',
    deleteVirtualclustersVirtualClusterIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/virtualclusters/:virtualClusterId/jobruns',
    getVirtualclustersVirtualClusterIdJobrunsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/virtualclusters/:virtualClusterId/jobruns',
    postVirtualclustersVirtualClusterIdJobrunsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
