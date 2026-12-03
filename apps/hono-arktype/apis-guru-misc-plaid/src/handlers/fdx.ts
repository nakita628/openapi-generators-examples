import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { FDXNotificationSchema } from '../components'

export const fdxHandler = new Hono().post(
  '/fdx/notifications',
  sValidator('json', FDXNotificationSchema),
  (c) => { throw new Error('Not implemented') },
)
