import { Hono } from 'hono'
import { getActionDeleteClusterHandler, postActionDeleteClusterHandler } from '../routes'

export const actionDeleteClusterHandler = new Hono()
  .get(
    '/#Action=DeleteCluster',
    getActionDeleteClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteCluster',
    postActionDeleteClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
