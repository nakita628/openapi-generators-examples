import { Hono } from 'hono'
import {
  getUsersHandler,
  getUsersMeHandler,
  getUsersMeTimeZoneHandler,
  getUsersUserIdHandler,
  putUsersUserIdHandler,
  getUsersUserIdCustomFieldsHandler,
  putUsersUserIdCustomFieldsHandler,
  getUsersUserIdCustomFieldsCustomFieldKeyHandler,
  putUsersUserIdCustomFieldsCustomFieldKeyHandler,
  putUsersUserIdPasswordHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me',
    getUsersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me/timeZone',
    getUsersMeTimeZoneHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId',
    getUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:userId',
    putUsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/customFields',
    getUsersUserIdCustomFieldsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:userId/customFields',
    putUsersUserIdCustomFieldsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/customFields/:customFieldKey',
    getUsersUserIdCustomFieldsCustomFieldKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:userId/customFields/:customFieldKey',
    putUsersUserIdCustomFieldsCustomFieldKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:userId/password',
    putUsersUserIdPasswordHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
