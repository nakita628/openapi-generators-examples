import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  UsersInfoRequestSchema,
  UsersPing2RequestSchema,
  UsersPingRequestSchema,
  UsersSendersRequestSchema,
} from '../components'

export const usersHandler = new Hono()
  .post('/users/info', sValidator('json', UsersInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/ping', sValidator('json', UsersPingRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/ping2', sValidator('json', UsersPing2RequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/senders', sValidator('json', UsersSendersRequestSchema), (c) => { throw new Error('Not implemented') })
