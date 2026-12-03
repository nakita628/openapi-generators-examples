import { Hono } from 'hono'
import {
  getCorporateHandler,
  getCorporatePermissionsHandler,
  getCorporateUserGroupsHandler,
  postCorporateUserGroupsHandler,
  getCorporateUsersHandler,
  postCorporateUsersHandler,
} from '../routes'

export const corporateHandler = new Hono()
  .get(
    '/corporate',
    getCorporateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/corporate/permissions',
    getCorporatePermissionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/corporate/user-groups',
    getCorporateUserGroupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/corporate/user-groups',
    postCorporateUserGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/corporate/users',
    getCorporateUsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/corporate/users',
    postCorporateUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
