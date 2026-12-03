import { Hono } from 'hono'
import { getActionCreateDBClusterHandler, postActionCreateDBClusterHandler } from '../routes'

export const actionCreateDbClusterHandler = new Hono()
  .get(
    '/#Action=CreateDBCluster',
    getActionCreateDBClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateDBCluster',
    postActionCreateDBClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
