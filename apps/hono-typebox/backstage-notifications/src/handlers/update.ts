import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { UpdateNotificationsRequestSchema } from '../components'

export const updateHandler = new Hono().post(
  '/update',
  tbValidator('json', UpdateNotificationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
