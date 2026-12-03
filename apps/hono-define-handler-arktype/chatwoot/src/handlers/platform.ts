import { Hono } from 'hono'
import {
  postPlatformApiV1AccountsHandler,
  getPlatformApiV1AccountsAccountIdHandler,
  deletePlatformApiV1AccountsAccountIdHandler,
  patchPlatformApiV1AccountsAccountIdHandler,
  getPlatformApiV1AccountsAccountIdAccountUsersHandler,
  postPlatformApiV1AccountsAccountIdAccountUsersHandler,
  deletePlatformApiV1AccountsAccountIdAccountUsersHandler,
  getPlatformApiV1AgentBotsHandler,
  postPlatformApiV1AgentBotsHandler,
  getPlatformApiV1AgentBotsIdHandler,
  deletePlatformApiV1AgentBotsIdHandler,
  patchPlatformApiV1AgentBotsIdHandler,
  postPlatformApiV1UsersHandler,
  getPlatformApiV1UsersIdHandler,
  deletePlatformApiV1UsersIdHandler,
  patchPlatformApiV1UsersIdHandler,
  getPlatformApiV1UsersIdLoginHandler,
  postPlatformApiV1UsersIdTokenHandler,
} from '../routes'

export const platformHandler = new Hono()
  .post(
    '/platform/api/v1/accounts',
    postPlatformApiV1AccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/api/v1/accounts/:account_id',
    getPlatformApiV1AccountsAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/platform/api/v1/accounts/:account_id',
    deletePlatformApiV1AccountsAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/platform/api/v1/accounts/:account_id',
    patchPlatformApiV1AccountsAccountIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/api/v1/accounts/:account_id/account_users',
    getPlatformApiV1AccountsAccountIdAccountUsersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/platform/api/v1/accounts/:account_id/account_users',
    postPlatformApiV1AccountsAccountIdAccountUsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/platform/api/v1/accounts/:account_id/account_users',
    deletePlatformApiV1AccountsAccountIdAccountUsersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/api/v1/agent_bots',
    getPlatformApiV1AgentBotsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/platform/api/v1/agent_bots',
    postPlatformApiV1AgentBotsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/api/v1/agent_bots/:id',
    getPlatformApiV1AgentBotsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/platform/api/v1/agent_bots/:id',
    deletePlatformApiV1AgentBotsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/platform/api/v1/agent_bots/:id',
    patchPlatformApiV1AgentBotsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/platform/api/v1/users',
    postPlatformApiV1UsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/api/v1/users/:id',
    getPlatformApiV1UsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/platform/api/v1/users/:id',
    deletePlatformApiV1UsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/platform/api/v1/users/:id',
    patchPlatformApiV1UsersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platform/api/v1/users/:id/login',
    getPlatformApiV1UsersIdLoginHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/platform/api/v1/users/:id/token',
    postPlatformApiV1UsersIdTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
