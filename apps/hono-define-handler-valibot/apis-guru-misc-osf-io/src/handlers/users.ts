import { Hono } from 'hono'
import {
  getUsersIndexHandler,
  getUsersUserIdIndexHandler,
  patchUsersUserIdIndexHandler,
  getUsersUserIdAddonsIndexHandler,
  getUsersUserIdAddonsProviderIndexHandler,
  getUsersUserIdAddonsProviderAccountsIndexHandler,
  getUsersUserIdAddonsProviderAccountsAccountIdIndexHandler,
  getUsersUserIdInstitutionsIndexHandler,
  getUsersUserIdNodesIndexHandler,
  getUsersUserIdPreprintsIndexHandler,
  getUsersUserIdRegistrationsIndexHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users/',
    getUsersIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/',
    getUsersUserIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:user_id/',
    patchUsersUserIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/addons/',
    getUsersUserIdAddonsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/addons/:provider/',
    getUsersUserIdAddonsProviderIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/addons/:provider/accounts/',
    getUsersUserIdAddonsProviderAccountsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/addons/:provider/accounts/:account_id/',
    getUsersUserIdAddonsProviderAccountsAccountIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/institutions/',
    getUsersUserIdInstitutionsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/nodes/',
    getUsersUserIdNodesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/preprints/',
    getUsersUserIdPreprintsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/registrations/',
    getUsersUserIdRegistrationsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
