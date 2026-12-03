import { Hono } from 'hono'
import { getActionResizeClusterHandler, postActionResizeClusterHandler } from '../routes'

export const actionResizeClusterHandler = new Hono()
  .get(
    '/#Action=ResizeCluster',
    getActionResizeClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ResizeCluster',
    postActionResizeClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
