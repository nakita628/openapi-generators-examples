import { Hono } from 'hono'
import { getActionBacktrackDBClusterHandler, postActionBacktrackDBClusterHandler } from '../routes'

export const actionBacktrackDbClusterHandler = new Hono()
  .get(
    '/#Action=BacktrackDBCluster',
    getActionBacktrackDBClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=BacktrackDBCluster',
    postActionBacktrackDBClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
