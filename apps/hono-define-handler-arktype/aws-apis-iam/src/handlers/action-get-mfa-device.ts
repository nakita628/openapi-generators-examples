import { Hono } from 'hono'
import { getActionGetMFADeviceHandler, postActionGetMFADeviceHandler } from '../routes'

export const actionGetMfaDeviceHandler = new Hono()
  .get(
    '/#Action=GetMFADevice',
    getActionGetMFADeviceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetMFADevice',
    postActionGetMFADeviceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
