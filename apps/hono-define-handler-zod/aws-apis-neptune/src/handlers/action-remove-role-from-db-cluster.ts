import { Hono } from 'hono'
import {
  getActionRemoveRoleFromDBClusterHandler,
  postActionRemoveRoleFromDBClusterHandler,
} from '../routes'

export const actionRemoveRoleFromDbClusterHandler = new Hono()
  .get(
    '/#Action=RemoveRoleFromDBCluster',
    getActionRemoveRoleFromDBClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RemoveRoleFromDBCluster',
    postActionRemoveRoleFromDBClusterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
