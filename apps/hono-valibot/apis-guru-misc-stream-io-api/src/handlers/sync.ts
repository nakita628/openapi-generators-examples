import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SyncRequestSchema } from '../components'

export const syncHandler = new Hono().post(
  '/sync',
  sValidator('json', SyncRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
