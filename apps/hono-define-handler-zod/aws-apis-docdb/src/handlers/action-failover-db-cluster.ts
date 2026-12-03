import { Hono } from 'hono'
import { getActionFailoverDBClusterHandler, postActionFailoverDBClusterHandler } from '../routes'

export const actionFailoverDbClusterHandler = new Hono()
  .get(
    '/#Action=FailoverDBCluster',
    getActionFailoverDBClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=FailoverDBCluster',
    postActionFailoverDBClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
