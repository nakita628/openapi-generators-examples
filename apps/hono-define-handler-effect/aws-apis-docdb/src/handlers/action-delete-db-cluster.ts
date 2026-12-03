import { Hono } from 'hono'
import { getActionDeleteDBClusterHandler, postActionDeleteDBClusterHandler } from '../routes'

export const actionDeleteDbClusterHandler = new Hono()
  .get(
    '/#Action=DeleteDBCluster',
    getActionDeleteDBClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteDBCluster',
    postActionDeleteDBClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
