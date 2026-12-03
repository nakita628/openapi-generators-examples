import { Hono } from 'hono'
import {
  getActionCreateAppCookieStickinessPolicyHandler,
  postActionCreateAppCookieStickinessPolicyHandler,
} from '../routes'

export const actionCreateAppCookieStickinessPolicyHandler = new Hono()
  .get(
    '/#Action=CreateAppCookieStickinessPolicy',
    getActionCreateAppCookieStickinessPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateAppCookieStickinessPolicy',
    postActionCreateAppCookieStickinessPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
