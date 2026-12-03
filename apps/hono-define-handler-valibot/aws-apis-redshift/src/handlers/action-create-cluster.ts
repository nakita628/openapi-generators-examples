import { Hono } from 'hono'
import { getActionCreateClusterHandler, postActionCreateClusterHandler } from '../routes'

export const actionCreateClusterHandler = new Hono()
  .get(
    '/#Action=CreateCluster',
    getActionCreateClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateCluster',
    postActionCreateClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
