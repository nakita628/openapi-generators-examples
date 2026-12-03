import { Hono } from 'hono'
import { getActionRebootCacheClusterHandler, postActionRebootCacheClusterHandler } from '../routes'

export const actionRebootCacheClusterHandler = new Hono()
  .get(
    '/#Action=RebootCacheCluster',
    getActionRebootCacheClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RebootCacheCluster',
    postActionRebootCacheClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
