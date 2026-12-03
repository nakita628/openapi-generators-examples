import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { BackupIdSchema } from '../components'

export const backupsHandler = new Hono()
  .get('/backups', (c) => { throw new Error('Not implemented') })
  .post('/backups', (c) => { throw new Error('Not implemented') })
  .get(
    '/backups/:backupId',
    tbValidator('param', Type.Object({ backupId: BackupIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/backups/:backupId',
    tbValidator('param', Type.Object({ backupId: BackupIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backups/:backupId/download',
    tbValidator('param', Type.Object({ backupId: BackupIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
