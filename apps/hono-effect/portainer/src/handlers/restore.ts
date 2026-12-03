import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { BackupRestorePayloadSchema } from '../components'

export const restoreHandler = new Hono().post(
  '/restore',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-setup-token': Schema.optionalKey(Schema.String) }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(BackupRestorePayloadSchema)),
  (c) => { throw new Error('Not implemented') },
)
