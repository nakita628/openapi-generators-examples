import { Hono } from 'hono'
import {
  getUsersHandler,
  getUsersUserIdHandler,
  putUsersUserIdChangePasswordHandler,
  postUsersUserIdCheckPermissionsHandler,
  getUsersUserIdDutyStatusHandler,
  getUsersUserIdImageHandler,
  postUsersUserIdImageHandler,
  putUsersUserIdProfileHandler,
  postUsersUserIdPunchInHandler,
  postUsersUserIdPunchInAsManagerHandler,
  postUsersUserIdPunchOutHandler,
  getUsersUserIdSetupProgressHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId',
    getUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:userId/changePassword',
    putUsersUserIdChangePasswordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userId/checkPermissions',
    postUsersUserIdCheckPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/dutyStatus',
    getUsersUserIdDutyStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/image',
    getUsersUserIdImageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userId/image',
    postUsersUserIdImageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:userId/profile',
    putUsersUserIdProfileHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userId/punchIn',
    postUsersUserIdPunchInHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userId/punchInAsManager',
    postUsersUserIdPunchInAsManagerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userId/punchOut',
    postUsersUserIdPunchOutHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/setupProgress',
    getUsersUserIdSetupProgressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
