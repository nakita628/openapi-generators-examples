import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BackupIdSchema } from '../components'

export const backupsHandler = new Hono()
  .get('/backups', (c) => { throw new Error('Not implemented') })
  .post('/backups', (c) => { throw new Error('Not implemented') })
  .get('/backups/:backupId', sValidator('param', z.object({ backupId: BackupIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/backups/:backupId',
    sValidator('param', z.object({ backupId: BackupIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backups/:backupId/download',
    sValidator('param', z.object({ backupId: BackupIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
