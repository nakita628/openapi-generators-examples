import { Hono } from 'hono'
import {
  getActionAddRoleToDBInstanceHandler,
  postActionAddRoleToDBInstanceHandler,
} from '../routes'

export const actionAddRoleToDbInstanceHandler = new Hono()
  .get(
    '/#Action=AddRoleToDBInstance',
    getActionAddRoleToDBInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AddRoleToDBInstance',
    postActionAddRoleToDBInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
