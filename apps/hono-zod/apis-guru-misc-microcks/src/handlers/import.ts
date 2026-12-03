import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SnapshotUploadSchema } from '../components'

export const importHandler = new Hono().post(
  '/import',
  sValidator('form', SnapshotUploadSchema),
  (c) => { throw new Error('Not implemented') },
)
