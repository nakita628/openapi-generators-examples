import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BackupRestorePayloadSchema } from '../components'

export const restoreHandler = new Hono().post(
  '/restore',
  sValidator('header', type({ 'x-setup-token?': 'string' })),
  sValidator('json', BackupRestorePayloadSchema),
  (c) => { throw new Error('Not implemented') },
)
