import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { BackupOptionsDtoSchema, BackupRestoreRequestDtoSchema } from '../components'

export const backupHandler = new Hono()
  .get('/Backup', (c) => { throw new Error('Not implemented') })
  .post('/Backup/Create', tbValidator('json', BackupOptionsDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/Backup/Manifest', tbValidator('query', Type.Object({ path: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post('/Backup/Restore', tbValidator('json', BackupRestoreRequestDtoSchema), (c) => { throw new Error('Not implemented') })
