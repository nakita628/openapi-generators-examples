import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BackupIdSchema } from '../components'

export const backupsHandler = new Hono()
  .get('/backups', (c) => { throw new Error('Not implemented') })
  .post('/backups', (c) => { throw new Error('Not implemented') })
  .get('/backups/:backupId', sValidator('param', type({ backupId: BackupIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/backups/:backupId', sValidator('param', type({ backupId: BackupIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/backups/:backupId/download',
    sValidator('param', type({ backupId: BackupIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
