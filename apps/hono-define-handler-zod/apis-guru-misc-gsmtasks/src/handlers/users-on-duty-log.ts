import { Hono } from 'hono'
import {
  getUsersOnDutyLogIndexHandler,
  postUsersOnDutyLogIndexHandler,
  getUsersOnDutyLogIdIndexHandler,
} from '../routes'

export const usersOnDutyLogHandler = new Hono()
  .get(
    '/users_on_duty_log/',
    getUsersOnDutyLogIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users_on_duty_log/',
    postUsersOnDutyLogIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users_on_duty_log/:id/',
    getUsersOnDutyLogIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
