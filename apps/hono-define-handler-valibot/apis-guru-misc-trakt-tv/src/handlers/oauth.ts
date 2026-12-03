import { Hono } from 'hono'
import {
  getOauthAuthorizeHandler,
  postOauthDeviceCodeHandler,
  postOauthDeviceTokenHandler,
  postOauthRevokeHandler,
  postOauthTokenHandler,
} from '../routes'

export const oauthHandler = new Hono()
  .get(
    '/oauth/authorize',
    getOauthAuthorizeHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/device/code',
    postOauthDeviceCodeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/device/token',
    postOauthDeviceTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/revoke',
    postOauthRevokeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/token',
    postOauthTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
