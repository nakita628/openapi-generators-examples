import { Hono } from 'hono'
import {
  postQuickConnectAuthorizeHandler,
  getQuickConnectConnectHandler,
  getQuickConnectEnabledHandler,
  postQuickConnectInitiateHandler,
} from '../routes'

export const quickConnectHandler = new Hono()
  .post(
    '/QuickConnect/Authorize',
    postQuickConnectAuthorizeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/QuickConnect/Connect',
    getQuickConnectConnectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/QuickConnect/Enabled',
    getQuickConnectEnabledHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/QuickConnect/Initiate',
    postQuickConnectInitiateHandler(async (c) => { throw new Error('Not implemented') }),
  )
