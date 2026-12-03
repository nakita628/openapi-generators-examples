import { Hono } from 'hono'
import {
  getUsersHandler,
  postUsersHandler,
  getUsersUserIdHandler,
  deleteUsersUserIdHandler,
  postUsersUserIdPolicyHandler,
  postUsersAuthenticateByNameHandler,
  postUsersAuthenticateWithQuickConnectHandler,
  postUsersConfigurationHandler,
  postUsersForgotPasswordHandler,
  postUsersForgotPasswordPinHandler,
  getUsersMeHandler,
  postUsersNewHandler,
  postUsersPasswordHandler,
  getUsersPublicHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/Users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users',
    postUsersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Users/:userId',
    getUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Users/:userId',
    deleteUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/:userId/Policy',
    postUsersUserIdPolicyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/AuthenticateByName',
    postUsersAuthenticateByNameHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/AuthenticateWithQuickConnect',
    postUsersAuthenticateWithQuickConnectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/Configuration',
    postUsersConfigurationHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/ForgotPassword',
    postUsersForgotPasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/ForgotPassword/Pin',
    postUsersForgotPasswordPinHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Users/Me',
    getUsersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/New',
    postUsersNewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Users/Password',
    postUsersPasswordHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Users/Public',
    getUsersPublicHandler(async (c) => { throw new Error('Not implemented') }),
  )
