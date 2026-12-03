import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BackupRestorePayloadSchema } from '../components'

export const restoreHandler = new Hono().post(
  '/restore',
  sValidator('header', z.object({ 'x-setup-token': z.string().exactOptional() })),
  sValidator('json', BackupRestorePayloadSchema),
  (c) => { throw new Error('Not implemented') },
)
