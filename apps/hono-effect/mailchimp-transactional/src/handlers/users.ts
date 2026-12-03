import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  UsersInfoRequestSchema,
  UsersPing2RequestSchema,
  UsersPingRequestSchema,
  UsersSendersRequestSchema,
} from '../components'

export const usersHandler = new Hono()
  .post(
    '/users/info',
    sValidator('json', Schema.toStandardSchemaV1(UsersInfoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/ping',
    sValidator('json', Schema.toStandardSchemaV1(UsersPingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/ping2',
    sValidator('json', Schema.toStandardSchemaV1(UsersPing2RequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/senders',
    sValidator('json', Schema.toStandardSchemaV1(UsersSendersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
