import { Hono } from 'hono'
import {
  getActionStartDBInstanceAutomatedBackupsReplicationHandler,
  postActionStartDBInstanceAutomatedBackupsReplicationHandler,
} from '../routes'

export const actionStartDbInstanceAutomatedBackupsReplicationHandler = new Hono()
  .get(
    '/#Action=StartDBInstanceAutomatedBackupsReplication',
    getActionStartDBInstanceAutomatedBackupsReplicationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=StartDBInstanceAutomatedBackupsReplication',
    postActionStartDBInstanceAutomatedBackupsReplicationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
