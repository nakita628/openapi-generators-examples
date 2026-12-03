import { Hono } from 'hono'
import {
  postOauth2DeviceApproveHandler,
  postOauth2DeviceUserCodeHandler,
  getOauth2DeviceValidateHandler,
  postOauth2DeviceAuthorizeHandler,
  postOauth2IntrospectHandler,
  postOauth2TokenHandler,
  getOauth2UserinfoHandler,
} from '../routes'

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/device/approve',
    postOauth2DeviceApproveHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth2/device/user-code',
    postOauth2DeviceUserCodeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth2/device/validate',
    getOauth2DeviceValidateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth2/device_authorize',
    postOauth2DeviceAuthorizeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth2/introspect',
    postOauth2IntrospectHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth2/token',
    postOauth2TokenHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth2/userinfo',
    getOauth2UserinfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
