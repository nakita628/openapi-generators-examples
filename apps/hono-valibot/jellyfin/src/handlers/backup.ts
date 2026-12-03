import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BackupOptionsDtoSchema, BackupRestoreRequestDtoSchema } from '../components'

export const backupHandler = new Hono()
  .get('/Backup', (c) => { throw new Error('Not implemented') })
  .post(
    '/Backup/Create',
    sValidator(
      'json',
      v.pipe(
        BackupOptionsDtoSchema,
        v.description('Defines the optional contents of the backup archive.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Backup/Manifest', sValidator('query', v.object({ path: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/Backup/Restore',
    sValidator(
      'json',
      v.pipe(
        BackupRestoreRequestDtoSchema,
        v.description('Defines properties used to start a restore process.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
