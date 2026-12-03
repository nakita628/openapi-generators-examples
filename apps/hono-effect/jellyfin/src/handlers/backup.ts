import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { BackupOptionsDtoSchema, BackupRestoreRequestDtoSchema } from '../components'

export const backupHandler = new Hono()
  .get('/Backup', (c) => { throw new Error('Not implemented') })
  .post(
    '/Backup/Create',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BackupOptionsDtoSchema.annotate({
          description: 'Defines the optional contents of the backup archive.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Backup/Manifest',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Backup/Restore',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BackupRestoreRequestDtoSchema.annotate({
          description: 'Defines properties used to start a restore process.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
