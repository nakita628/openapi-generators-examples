import { Hono } from 'hono'
import {
  postOauthLoginCallbackClientNameHandler,
  postOauthConnectSlackCallbackHandler,
  postOauthConnectSlackInstanceHandler,
  postOauthConnectCallbackClientNameHandler,
  getOauthListLoginsHandler,
  getOauthListConnectsHandler,
  getOauthGetConnectClientHandler,
  postOauthTestClientCredentialsHandler,
} from '../routes'

export const oauthHandler = new Hono()
  .post(
    '/oauth/login_callback/:client_name',
    postOauthLoginCallbackClientNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/connect_slack_callback',
    postOauthConnectSlackCallbackHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/connect_slack_instance',
    postOauthConnectSlackInstanceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/connect_callback/:client_name',
    postOauthConnectCallbackClientNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth/list_logins',
    getOauthListLoginsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth/list_connects',
    getOauthListConnectsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth/get_connect/:client',
    getOauthGetConnectClientHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/test_client_credentials',
    postOauthTestClientCredentialsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
