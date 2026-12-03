import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { BackupBackupPayloadSchema } from '../components'

export const backupHandler = new Hono().post(
  '/backup',
  sValidator('json', BackupBackupPayloadSchema),
  (c) => { throw new Error('Not implemented') },
)
