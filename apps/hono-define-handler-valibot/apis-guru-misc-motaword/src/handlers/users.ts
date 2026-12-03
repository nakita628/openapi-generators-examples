import { Hono } from 'hono'
import {
  getUsersHandler,
  postUsersHandler,
  postUsersAvailableVendorsHandler,
  postUsersFilterHandler,
  postUsersSendPasswordReminderHandler,
  getUsersTagsHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users',
    postUsersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/available-vendors',
    postUsersAvailableVendorsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/filter',
    postUsersFilterHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/send-password-reminder',
    postUsersSendPasswordReminderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/tags',
    getUsersTagsHandler(async (c) => { throw new Error('Not implemented') }),
  )
