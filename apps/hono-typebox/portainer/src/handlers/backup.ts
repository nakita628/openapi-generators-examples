import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { BackupBackupPayloadSchema } from '../components'

export const backupHandler = new Hono().post(
  '/backup',
  tbValidator('json', BackupBackupPayloadSchema),
  (c) => { throw new Error('Not implemented') },
)
