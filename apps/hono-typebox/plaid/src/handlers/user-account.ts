import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  UserAccountSessionGetRequestSchema,
  UserAccountSessionEventSendRequestSchema,
} from '../components'

export const userAccountHandler = new Hono()
  .post(
    '/user_account/session/get',
    tbValidator('json', UserAccountSessionGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_account/session/event/send',
    tbValidator('json', UserAccountSessionEventSendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
