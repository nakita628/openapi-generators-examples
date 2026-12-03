import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SnapshotUploadSchema } from '../components'

export const importHandler = new Hono().post(
  '/import',
  tbValidator('form', SnapshotUploadSchema),
  (c) => { throw new Error('Not implemented') },
)
