import { Hono } from 'hono'
import { getActionRebootDBInstanceHandler, postActionRebootDBInstanceHandler } from '../routes'

export const actionRebootDbInstanceHandler = new Hono()
  .get(
    '/#Action=RebootDBInstance',
    getActionRebootDBInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RebootDBInstance',
    postActionRebootDBInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
