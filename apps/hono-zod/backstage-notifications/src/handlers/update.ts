import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { UpdateNotificationsRequestSchema } from '../components'

export const updateHandler = new Hono().post(
  '/update',
  sValidator('json', UpdateNotificationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
