import { Hono } from 'hono'
import {
  postAuthorizationHandler,
  deleteAuthorizationHandler,
  postAuthorizationDeviceHandler,
  postAuthorizationDeviceCodeHandler,
  postAuthorizationProfileHandler,
  postAuthorizationRefreshHandler,
  postAuthorizationSsoHandler,
} from '../routes'

export const authorizationHandler = new Hono()
  .post(
    '/authorization',
    postAuthorizationHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/authorization',
    deleteAuthorizationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authorization/device',
    postAuthorizationDeviceHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authorization/device/code',
    postAuthorizationDeviceCodeHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authorization/profile',
    postAuthorizationProfileHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authorization/refresh',
    postAuthorizationRefreshHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authorization/sso',
    postAuthorizationSsoHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
