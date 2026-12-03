import { Hono } from 'hono'
import {
  getActionDeleteDBInstanceAutomatedBackupHandler,
  postActionDeleteDBInstanceAutomatedBackupHandler,
} from '../routes'

export const actionDeleteDbInstanceAutomatedBackupHandler = new Hono()
  .get(
    '/#Action=DeleteDBInstanceAutomatedBackup',
    getActionDeleteDBInstanceAutomatedBackupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteDBInstanceAutomatedBackup',
    postActionDeleteDBInstanceAutomatedBackupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
