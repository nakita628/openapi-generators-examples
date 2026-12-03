import { Hono } from 'hono'
import { getActionAddRoleToDBClusterHandler, postActionAddRoleToDBClusterHandler } from '../routes'

export const actionAddRoleToDbClusterHandler = new Hono()
  .get(
    '/#Action=AddRoleToDBCluster',
    getActionAddRoleToDBClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AddRoleToDBCluster',
    postActionAddRoleToDBClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
