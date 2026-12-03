import { Hono } from 'hono'
import { getActionTagMFADeviceHandler, postActionTagMFADeviceHandler } from '../routes'

export const actionTagMfaDeviceHandler = new Hono()
  .get(
    '/#Action=TagMFADevice',
    getActionTagMFADeviceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=TagMFADevice',
    postActionTagMFADeviceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
