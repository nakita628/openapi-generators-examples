import { Hono } from 'hono'
import {
  getSsoConfigHandler,
  postSsoConfigHandler,
  deleteSsoConfigSsoConfigIdHandler,
  postSsoLoginHandler,
} from '../routes'

export const ssoHandler = new Hono()
  .get(
    '/sso/config',
    getSsoConfigHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sso/config',
    postSsoConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sso/config/:sso_config_id',
    deleteSsoConfigSsoConfigIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sso/login',
    postSsoLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
