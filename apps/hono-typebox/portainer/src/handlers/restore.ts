import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { BackupRestorePayloadSchema } from '../components'

export const restoreHandler = new Hono().post(
  '/restore',
  tbValidator('header', Type.Object({ 'x-setup-token': Type.Optional(Type.String()) })),
  tbValidator('json', BackupRestorePayloadSchema),
  (c) => { throw new Error('Not implemented') },
)
