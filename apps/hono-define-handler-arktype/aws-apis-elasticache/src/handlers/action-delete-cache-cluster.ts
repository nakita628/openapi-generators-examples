import { Hono } from 'hono'
import { getActionDeleteCacheClusterHandler, postActionDeleteCacheClusterHandler } from '../routes'

export const actionDeleteCacheClusterHandler = new Hono()
  .get(
    '/#Action=DeleteCacheCluster',
    getActionDeleteCacheClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteCacheCluster',
    postActionDeleteCacheClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
