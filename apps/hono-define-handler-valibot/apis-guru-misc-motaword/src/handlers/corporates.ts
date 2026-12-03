import { Hono } from 'hono'
import {
  getCorporatesAllHandler,
  getCorporatesCorporateIdHandler,
  getCorporatesCorporateIdPermissionsHandler,
  getCorporatesCorporateIdUserGroupsHandler,
  postCorporatesCorporateIdUserGroupsHandler,
  getCorporatesCorporateIdUsersHandler,
} from '../routes'

export const corporatesHandler = new Hono()
  .get(
    '/corporates/all',
    getCorporatesAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/corporates/:corporateId',
    getCorporatesCorporateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/corporates/:corporateId/permissions',
    getCorporatesCorporateIdPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/corporates/:corporateId/user-groups',
    getCorporatesCorporateIdUserGroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/corporates/:corporateId/user-groups',
    postCorporatesCorporateIdUserGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/corporates/:corporateId/users',
    getCorporatesCorporateIdUsersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
