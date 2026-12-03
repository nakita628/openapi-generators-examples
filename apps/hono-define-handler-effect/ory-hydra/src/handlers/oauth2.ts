import { Hono } from 'hono'
import {
  getOauth2AuthHandler,
  postOauth2DeviceAuthHandler,
  getOauth2DeviceVerifyHandler,
  postOauth2RegisterHandler,
  getOauth2RegisterIdHandler,
  putOauth2RegisterIdHandler,
  deleteOauth2RegisterIdHandler,
  postOauth2RevokeHandler,
  getOauth2SessionsLogoutHandler,
  postOauth2TokenHandler,
} from '../routes'

export const oauth2Handler = new Hono()
  .get(
    '/oauth2/auth',
    getOauth2AuthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth2/device/auth',
    postOauth2DeviceAuthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth2/device/verify',
    getOauth2DeviceVerifyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth2/register',
    postOauth2RegisterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth2/register/:id',
    getOauth2RegisterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/oauth2/register/:id',
    putOauth2RegisterIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/oauth2/register/:id',
    deleteOauth2RegisterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth2/revoke',
    postOauth2RevokeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth2/sessions/logout',
    getOauth2SessionsLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth2/token',
    postOauth2TokenHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
