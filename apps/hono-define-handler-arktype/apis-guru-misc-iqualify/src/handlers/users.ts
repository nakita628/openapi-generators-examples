import { Hono } from 'hono'
import {
  postUsersHandler,
  getUsersAllProgressHandler,
  getUsersUserEmailHandler,
  patchUsersUserEmailHandler,
  getUsersUserEmailBadgesHandler,
  postUsersUserEmailInviteEmailHandler,
  getUsersUserEmailOfferingsHandler,
  postUsersUserEmailOfferingsHandler,
  getUsersUserEmailOfferingsOfferingIdProgressHandler,
  postUsersUserEmailPermissionsPermissionNameHandler,
  getUsersUserEmailProgressHandler,
  putUsersUserEmailSuspendHandler,
  patchUsersUserEmailTransferHandler,
} from '../routes'

export const usersHandler = new Hono()
  .post(
    '/users',
    postUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/all/progress',
    getUsersAllProgressHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userEmail',
    getUsersUserEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:userEmail',
    patchUsersUserEmailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userEmail/badges',
    getUsersUserEmailBadgesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userEmail/invite-email',
    postUsersUserEmailInviteEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userEmail/offerings',
    getUsersUserEmailOfferingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userEmail/offerings',
    postUsersUserEmailOfferingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userEmail/offerings/:offeringId/progress',
    getUsersUserEmailOfferingsOfferingIdProgressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userEmail/permissions/:permissionName',
    postUsersUserEmailPermissionsPermissionNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userEmail/progress',
    getUsersUserEmailProgressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:userEmail/suspend',
    putUsersUserEmailSuspendHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:userEmail/transfer',
    patchUsersUserEmailTransferHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
