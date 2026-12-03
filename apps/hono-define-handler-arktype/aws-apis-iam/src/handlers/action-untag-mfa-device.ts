import { Hono } from 'hono'
import { getActionUntagMFADeviceHandler, postActionUntagMFADeviceHandler } from '../routes'

export const actionUntagMfaDeviceHandler = new Hono()
  .get(
    '/#Action=UntagMFADevice',
    getActionUntagMFADeviceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UntagMFADevice',
    postActionUntagMFADeviceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
