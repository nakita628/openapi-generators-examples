import { Hono } from 'hono'
import {
  getUsersHandler,
  postUsersHandler,
  getUsersIdHandler,
  deleteUsersIdHandler,
  patchUsersIdHandler,
  postUsersId2faResetHandler,
  postUsersIdResendWelcomeEmailHandler,
  postUsersIdUnlockHandler,
  getUsersUserIdApiKeysHandler,
  postUsersUserIdApiKeysHandler,
  getUsersUserIdCipherUsesHandler,
  getUsersUserIdGroupsHandler,
  getUsersUserIdPermissionsHandler,
  getUsersUserIdPublicKeysHandler,
  postUsersUserIdPublicKeysHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users',
    postUsersHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id',
    getUsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id',
    deleteUsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:id',
    patchUsersIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/2fa/reset',
    postUsersId2faResetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/resend_welcome_email',
    postUsersIdResendWelcomeEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/unlock',
    postUsersIdUnlockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/api_keys',
    getUsersUserIdApiKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/api_keys',
    postUsersUserIdApiKeysHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/cipher_uses',
    getUsersUserIdCipherUsesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/groups',
    getUsersUserIdGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/permissions',
    getUsersUserIdPermissionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/public_keys',
    getUsersUserIdPublicKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/public_keys',
    postUsersUserIdPublicKeysHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
