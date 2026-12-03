import { Hono } from 'hono'
import { getActionStopDBInstanceHandler, postActionStopDBInstanceHandler } from '../routes'

export const actionStopDbInstanceHandler = new Hono()
  .get(
    '/#Action=StopDBInstance',
    getActionStopDBInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=StopDBInstance',
    postActionStopDBInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
