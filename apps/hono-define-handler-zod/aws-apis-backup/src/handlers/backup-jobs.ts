import { Hono } from 'hono'
import {
  getBackupJobsBackupJobIdHandler,
  postBackupJobsBackupJobIdHandler,
  getBackupJobsIndexHandler,
  putBackupJobsHandler,
} from '../routes'

export const backupJobsHandler = new Hono()
  .get(
    '/backup-jobs/:backupJobId',
    getBackupJobsBackupJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/backup-jobs/:backupJobId',
    postBackupJobsBackupJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/backup-jobs/',
    getBackupJobsIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/backup-jobs',
    putBackupJobsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
