import { Hono } from 'hono'
import {
  getDeveloperAccountsHandler,
  getDeveloperAccountsDeveloperAccountIdHandler,
  postDeveloperAccountsDeveloperAccountIdHandler,
  deleteDeveloperAccountsDeveloperAccountIdHandler,
  patchDeveloperAccountsDeveloperAccountIdHandler,
} from '../routes'

export const developerAccountsHandler = new Hono()
  .get(
    '/developerAccounts',
    getDeveloperAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/developerAccounts/:developerAccountId',
    getDeveloperAccountsDeveloperAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/developerAccounts/:developerAccountId',
    postDeveloperAccountsDeveloperAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/developerAccounts/:developerAccountId',
    deleteDeveloperAccountsDeveloperAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/developerAccounts/:developerAccountId',
    patchDeveloperAccountsDeveloperAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
