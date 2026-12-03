import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  UsersInfoRequestSchema,
  UsersPing2RequestSchema,
  UsersPingRequestSchema,
  UsersSendersRequestSchema,
} from '../components'

export const usersHandler = new Hono()
  .post('/users/info', tbValidator('json', UsersInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/ping', tbValidator('json', UsersPingRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/ping2', tbValidator('json', UsersPing2RequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/senders', tbValidator('json', UsersSendersRequestSchema), (c) => { throw new Error('Not implemented') })
