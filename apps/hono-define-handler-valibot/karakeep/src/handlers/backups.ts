import { Hono } from 'hono'
import {
  getBackupsHandler,
  postBackupsHandler,
  getBackupsBackupIdHandler,
  deleteBackupsBackupIdHandler,
  getBackupsBackupIdDownloadHandler,
} from '../routes'

export const backupsHandler = new Hono()
  .get(
    '/backups',
    getBackupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/backups',
    postBackupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/backups/:backupId',
    getBackupsBackupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/backups/:backupId',
    deleteBackupsBackupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/backups/:backupId/download',
    getBackupsBackupIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
