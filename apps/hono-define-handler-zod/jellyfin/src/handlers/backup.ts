import { Hono } from 'hono'
import {
  getBackupHandler,
  postBackupCreateHandler,
  getBackupManifestHandler,
  postBackupRestoreHandler,
} from '../routes'

export const backupHandler = new Hono()
  .get(
    '/Backup',
    getBackupHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Backup/Create',
    postBackupCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Backup/Manifest',
    getBackupManifestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Backup/Restore',
    postBackupRestoreHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
