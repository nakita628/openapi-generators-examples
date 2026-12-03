import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  UserAccountSessionGetRequestSchema,
  UserAccountSessionEventSendRequestSchema,
} from '../components'

export const userAccountHandler = new Hono()
  .post(
    '/user_account/session/get',
    sValidator('json', Schema.toStandardSchemaV1(UserAccountSessionGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_account/session/event/send',
    sValidator('json', Schema.toStandardSchemaV1(UserAccountSessionEventSendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
