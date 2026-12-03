import { Hono } from 'hono'
import { getActionStopDBClusterHandler, postActionStopDBClusterHandler } from '../routes'

export const actionStopDbClusterHandler = new Hono()
  .get(
    '/#Action=StopDBCluster',
    getActionStopDBClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=StopDBCluster',
    postActionStopDBClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
