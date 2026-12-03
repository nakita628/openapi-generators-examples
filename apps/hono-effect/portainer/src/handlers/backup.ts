import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { BackupBackupPayloadSchema } from '../components'

export const backupHandler = new Hono().post(
  '/backup',
  sValidator('json', Schema.toStandardSchemaV1(BackupBackupPayloadSchema)),
  (c) => { throw new Error('Not implemented') },
)
