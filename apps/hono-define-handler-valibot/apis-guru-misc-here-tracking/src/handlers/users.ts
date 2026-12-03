import { Hono } from 'hono'
import {
  getUsersV2DevicesHandler,
  getUsersV2HealthHandler,
  postUsersV2LoginHandler,
  postUsersV2RefreshHandler,
  postUsersV2TokenExchangeHandler,
  getUsersV2VersionHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users/v2/devices',
    getUsersV2DevicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/v2/health',
    getUsersV2HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/v2/login',
    postUsersV2LoginHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/v2/refresh',
    postUsersV2RefreshHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/v2/tokenExchange',
    postUsersV2TokenExchangeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/v2/version',
    getUsersV2VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
