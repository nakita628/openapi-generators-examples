import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { FDXNotificationSchema } from '../components'

export const fdxHandler = new Hono().post(
  '/fdx/notifications',
  tbValidator('json', FDXNotificationSchema),
  (c) => { throw new Error('Not implemented') },
)
