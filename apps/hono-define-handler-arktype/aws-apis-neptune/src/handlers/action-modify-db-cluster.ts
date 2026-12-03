import { Hono } from 'hono'
import { getActionModifyDBClusterHandler, postActionModifyDBClusterHandler } from '../routes'

export const actionModifyDbClusterHandler = new Hono()
  .get(
    '/#Action=ModifyDBCluster',
    getActionModifyDBClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyDBCluster',
    postActionModifyDBClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
