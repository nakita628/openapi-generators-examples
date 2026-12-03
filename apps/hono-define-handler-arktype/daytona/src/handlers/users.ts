import { Hono } from 'hono'
import {
  getUsersMeHandler,
  getUsersAccountProvidersHandler,
  postUsersLinkedAccountsHandler,
  deleteUsersLinkedAccountsProviderProviderUserIdHandler,
  postUsersMfaSmsEnrollHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users/me',
    getUsersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/account-providers',
    getUsersAccountProvidersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/linked-accounts',
    postUsersLinkedAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/linked-accounts/:provider/:providerUserId',
    deleteUsersLinkedAccountsProviderProviderUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/mfa/sms/enroll',
    postUsersMfaSmsEnrollHandler(async (c) => { throw new Error('Not implemented') }),
  )
