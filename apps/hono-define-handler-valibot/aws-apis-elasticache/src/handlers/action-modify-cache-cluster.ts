import { Hono } from 'hono'
import { getActionModifyCacheClusterHandler, postActionModifyCacheClusterHandler } from '../routes'

export const actionModifyCacheClusterHandler = new Hono()
  .get(
    '/#Action=ModifyCacheCluster',
    getActionModifyCacheClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyCacheCluster',
    postActionModifyCacheClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
