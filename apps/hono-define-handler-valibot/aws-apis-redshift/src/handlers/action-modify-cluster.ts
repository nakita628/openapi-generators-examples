import { Hono } from 'hono'
import { getActionModifyClusterHandler, postActionModifyClusterHandler } from '../routes'

export const actionModifyClusterHandler = new Hono()
  .get(
    '/#Action=ModifyCluster',
    getActionModifyClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyCluster',
    postActionModifyClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
