import { Hono } from 'hono'
import {
  getClustersClusterIDRigsHandler,
  putClustersClusterIDRigsRigIDCapacityHandler,
  deleteClustersClusterIDRigsInstancesInstanceIDHandler,
  getClustersClusterIDRigsRigIDInstancesHandler,
  getClustersClusterIDRigsRigIDErrorsHandler,
} from '../routes'

export const clustersHandler = new Hono()
  .get(
    '/clusters/:clusterID/rigs',
    getClustersClusterIDRigsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/clusters/:clusterID/rigs/:rigID/capacity',
    putClustersClusterIDRigsRigIDCapacityHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/clusters/:clusterID/rigs/instances/:instanceID',
    deleteClustersClusterIDRigsInstancesInstanceIDHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:clusterID/rigs/:rigID/instances',
    getClustersClusterIDRigsRigIDInstancesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clusters/:clusterID/rigs/:rigID/errors',
    getClustersClusterIDRigsRigIDErrorsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
