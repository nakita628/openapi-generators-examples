import { Hono } from 'hono'
import { getActionStartDBInstanceHandler, postActionStartDBInstanceHandler } from '../routes'

export const actionStartDbInstanceHandler = new Hono()
  .get(
    '/#Action=StartDBInstance',
    getActionStartDBInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=StartDBInstance',
    postActionStartDBInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
