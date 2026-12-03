import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SnapshotUploadSchema } from '../components'

export const importHandler = new Hono().post(
  '/import',
  sValidator('form', Schema.toStandardSchemaV1(SnapshotUploadSchema)),
  (c) => { throw new Error('Not implemented') },
)
