import { Hono } from 'hono'
import {
  getActionRemoveRoleFromDBInstanceHandler,
  postActionRemoveRoleFromDBInstanceHandler,
} from '../routes'

export const actionRemoveRoleFromDbInstanceHandler = new Hono()
  .get(
    '/#Action=RemoveRoleFromDBInstance',
    getActionRemoveRoleFromDBInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RemoveRoleFromDBInstance',
    postActionRemoveRoleFromDBInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
