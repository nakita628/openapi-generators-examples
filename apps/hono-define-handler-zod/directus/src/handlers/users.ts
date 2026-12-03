import { Hono } from 'hono'
import {
  getUsersHandler,
  postUsersHandler,
  deleteUsersHandler,
  patchUsersHandler,
  getUsersIdHandler,
  deleteUsersIdHandler,
  patchUsersIdHandler,
  postUsersIdTfaDisableHandler,
  postUsersInviteHandler,
  postUsersInviteAcceptHandler,
  getUsersMeHandler,
  patchUsersMeHandler,
  postUsersMeTfaDisableHandler,
  postUsersMeTfaEnableHandler,
  postUsersMeTfaGenerateHandler,
  patchUsersMeTrackPageHandler,
  postUsersRegisterHandler,
  getUsersRegisterVerifyEmailHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users',
    postUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users',
    deleteUsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users',
    patchUsersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id',
    getUsersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id',
    deleteUsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:id',
    patchUsersIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/tfa/disable',
    postUsersIdTfaDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/invite',
    postUsersInviteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/invite/accept',
    postUsersInviteAcceptHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me',
    getUsersMeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/me',
    patchUsersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/me/tfa/disable',
    postUsersMeTfaDisableHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/me/tfa/enable',
    postUsersMeTfaEnableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/me/tfa/generate',
    postUsersMeTfaGenerateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/me/track/page',
    patchUsersMeTrackPageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/register',
    postUsersRegisterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/register/verify-email',
    getUsersRegisterVerifyEmailHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
