import { Hono } from 'hono'
import { getActionCreateDBInstanceHandler, postActionCreateDBInstanceHandler } from '../routes'

export const actionCreateDbInstanceHandler = new Hono()
  .get(
    '/#Action=CreateDBInstance',
    getActionCreateDBInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateDBInstance',
    postActionCreateDBInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
