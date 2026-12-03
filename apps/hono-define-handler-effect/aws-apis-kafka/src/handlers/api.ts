import { Hono } from 'hono'
import {
  getApiV2ClustersHandler,
  postApiV2ClustersHandler,
  getApiV2ClustersClusterArnHandler,
  getApiV2OperationsClusterOperationArnHandler,
  getApiV2ClustersClusterArnOperationsHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v2/clusters',
    getApiV2ClustersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/clusters',
    postApiV2ClustersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/clusters/:clusterArn',
    getApiV2ClustersClusterArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/operations/:clusterOperationArn',
    getApiV2OperationsClusterOperationArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/clusters/:clusterArn/operations',
    getApiV2ClustersClusterArnOperationsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
