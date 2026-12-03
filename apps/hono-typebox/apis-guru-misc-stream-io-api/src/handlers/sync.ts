import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SyncRequestSchema } from '../components'

export const syncHandler = new Hono().post(
  '/sync',
  tbValidator('json', SyncRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
