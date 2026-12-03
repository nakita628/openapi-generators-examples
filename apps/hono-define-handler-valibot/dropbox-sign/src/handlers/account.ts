import { Hono } from 'hono'
import {
  postAccountCreateHandler,
  getAccountHandler,
  putAccountHandler,
  getAccountSettingsHandler,
  postAccountSettingsHandler,
  postAccountVerifyHandler,
} from '../routes'

export const accountHandler = new Hono()
  .post(
    '/account/create',
    postAccountCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account',
    getAccountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account',
    putAccountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/settings',
    getAccountSettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/settings',
    postAccountSettingsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/verify',
    postAccountVerifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
