import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  UserAccountSessionGetRequestSchema,
  UserAccountSessionEventSendRequestSchema,
} from '../components'

export const userAccountHandler = new Hono()
  .post(
    '/user_account/session/get',
    sValidator('json', UserAccountSessionGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_account/session/event/send',
    sValidator('json', UserAccountSessionEventSendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
