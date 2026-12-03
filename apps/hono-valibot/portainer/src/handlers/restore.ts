import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BackupRestorePayloadSchema } from '../components'

export const restoreHandler = new Hono().post(
  '/restore',
  sValidator('header', v.partial(v.object({ 'x-setup-token': v.string() }))),
  sValidator('json', BackupRestorePayloadSchema),
  (c) => { throw new Error('Not implemented') },
)
