import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BackupOptionsDtoSchema, BackupRestoreRequestDtoSchema } from '../components'

export const backupHandler = new Hono()
  .get('/Backup', (c) => { throw new Error('Not implemented') })
  .post(
    '/Backup/Create',
    sValidator(
      'json',
      BackupOptionsDtoSchema.meta({
        description: 'Defines the optional contents of the backup archive.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Backup/Manifest', sValidator('query', z.object({ path: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/Backup/Restore',
    sValidator(
      'json',
      BackupRestoreRequestDtoSchema.meta({
        description: 'Defines properties used to start a restore process.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
