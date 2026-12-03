import { Hono } from 'hono'
import { getActionStartDBClusterHandler, postActionStartDBClusterHandler } from '../routes'

export const actionStartDbClusterHandler = new Hono()
  .get(
    '/#Action=StartDBCluster',
    getActionStartDBClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=StartDBCluster',
    postActionStartDBClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
