import { Hono } from 'hono'
import {
  getActionStopDBInstanceAutomatedBackupsReplicationHandler,
  postActionStopDBInstanceAutomatedBackupsReplicationHandler,
} from '../routes'

export const actionStopDbInstanceAutomatedBackupsReplicationHandler = new Hono()
  .get(
    '/#Action=StopDBInstanceAutomatedBackupsReplication',
    getActionStopDBInstanceAutomatedBackupsReplicationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=StopDBInstanceAutomatedBackupsReplication',
    postActionStopDBInstanceAutomatedBackupsReplicationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
