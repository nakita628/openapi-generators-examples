import { Hono } from 'hono'
import {
  getActionCreateLBCookieStickinessPolicyHandler,
  postActionCreateLBCookieStickinessPolicyHandler,
} from '../routes'

export const actionCreateLbCookieStickinessPolicyHandler = new Hono()
  .get(
    '/#Action=CreateLBCookieStickinessPolicy',
    getActionCreateLBCookieStickinessPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateLBCookieStickinessPolicy',
    postActionCreateLBCookieStickinessPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
