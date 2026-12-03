import { Hono } from 'hono'
import {
  postOauthRegisterHandler,
  postOauthDeviceHandler,
  getOauthUserinfoHandler,
  postOauthUserinfoHandler,
} from '../routes'

export const oauthHandler = new Hono()
  .post(
    '/oauth/register',
    postOauthRegisterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/device',
    postOauthDeviceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth/userinfo',
    getOauthUserinfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/userinfo',
    postOauthUserinfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
