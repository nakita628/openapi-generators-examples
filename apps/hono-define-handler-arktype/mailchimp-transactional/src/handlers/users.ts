import { Hono } from 'hono'
import {
  postUsersInfoHandler,
  postUsersPingHandler,
  postUsersPing2Handler,
  postUsersSendersHandler,
} from '../routes'

export const usersHandler = new Hono()
  .post(
    '/users/info',
    postUsersInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/ping',
    postUsersPingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/ping2',
    postUsersPing2Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/senders',
    postUsersSendersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
