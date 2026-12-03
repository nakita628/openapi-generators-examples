import { Hono } from 'hono'
import {
  postQuickConnectActivateHandler,
  postQuickConnectAuthorizeHandler,
  postQuickConnectAvailableHandler,
  getQuickConnectConnectHandler,
  postQuickConnectDeauthorizeHandler,
  getQuickConnectInitiateHandler,
  getQuickConnectStatusHandler,
} from '../routes'

export const quickConnectHandler = new Hono()
  .post(
    '/QuickConnect/Activate',
    postQuickConnectActivateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/QuickConnect/Authorize',
    postQuickConnectAuthorizeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/QuickConnect/Available',
    postQuickConnectAvailableHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/QuickConnect/Connect',
    getQuickConnectConnectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/QuickConnect/Deauthorize',
    postQuickConnectDeauthorizeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/QuickConnect/Initiate',
    getQuickConnectInitiateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/QuickConnect/Status',
    getQuickConnectStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
