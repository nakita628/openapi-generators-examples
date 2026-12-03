import { Hono } from 'hono'
import { getActionCreateCacheClusterHandler, postActionCreateCacheClusterHandler } from '../routes'

export const actionCreateCacheClusterHandler = new Hono()
  .get(
    '/#Action=CreateCacheCluster',
    getActionCreateCacheClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateCacheCluster',
    postActionCreateCacheClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
