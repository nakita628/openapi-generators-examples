import { Hono } from 'hono'
import { getActionDeleteDBInstanceHandler, postActionDeleteDBInstanceHandler } from '../routes'

export const actionDeleteDbInstanceHandler = new Hono()
  .get(
    '/#Action=DeleteDBInstance',
    getActionDeleteDBInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteDBInstance',
    postActionDeleteDBInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
