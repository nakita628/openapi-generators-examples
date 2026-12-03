import { Hono } from 'hono'
import {
  getActionDeleteDBClusterAutomatedBackupHandler,
  postActionDeleteDBClusterAutomatedBackupHandler,
} from '../routes'

export const actionDeleteDbClusterAutomatedBackupHandler = new Hono()
  .get(
    '/#Action=DeleteDBClusterAutomatedBackup',
    getActionDeleteDBClusterAutomatedBackupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteDBClusterAutomatedBackup',
    postActionDeleteDBClusterAutomatedBackupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
