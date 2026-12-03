import { Hono } from 'hono'
import {
  postAppInstanceUsersHandler,
  getAppInstanceUsersAppInstanceUserArnHandler,
  putAppInstanceUsersAppInstanceUserArnHandler,
  deleteAppInstanceUsersAppInstanceUserArnHandler,
} from '../routes'

export const appInstanceUsersHandler = new Hono()
  .post(
    '/app-instance-users',
    postAppInstanceUsersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app-instance-users/:appInstanceUserArn',
    getAppInstanceUsersAppInstanceUserArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/app-instance-users/:appInstanceUserArn',
    putAppInstanceUsersAppInstanceUserArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/app-instance-users/:appInstanceUserArn',
    deleteAppInstanceUsersAppInstanceUserArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
