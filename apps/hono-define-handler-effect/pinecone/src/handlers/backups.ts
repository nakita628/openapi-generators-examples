import { Hono } from 'hono'
import {
  getBackupsHandler,
  getBackupsBackupIdHandler,
  deleteBackupsBackupIdHandler,
  postBackupsBackupIdCreateIndexHandler,
} from '../routes'

export const backupsHandler = new Hono()
  .get(
    '/backups',
    getBackupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/backups/:backup_id',
    getBackupsBackupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/backups/:backup_id',
    deleteBackupsBackupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/backups/:backup_id/create-index',
    postBackupsBackupIdCreateIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
