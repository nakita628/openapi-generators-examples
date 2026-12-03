import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BackupOptionsDtoSchema, BackupRestoreRequestDtoSchema } from '../components'

export const backupHandler = new Hono()
  .get('/Backup', (c) => { throw new Error('Not implemented') })
  .post(
    '/Backup/Create',
    sValidator(
      'json',
      BackupOptionsDtoSchema.describe('Defines the optional contents of the backup archive.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Backup/Manifest', sValidator('query', type({ path: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/Backup/Restore',
    sValidator(
      'json',
      BackupRestoreRequestDtoSchema.describe('Defines properties used to start a restore process.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
