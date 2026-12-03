import { Hono } from 'hono'
import { getActionModifyDBInstanceHandler, postActionModifyDBInstanceHandler } from '../routes'

export const actionModifyDbInstanceHandler = new Hono()
  .get(
    '/#Action=ModifyDBInstance',
    getActionModifyDBInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyDBInstance',
    postActionModifyDBInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
