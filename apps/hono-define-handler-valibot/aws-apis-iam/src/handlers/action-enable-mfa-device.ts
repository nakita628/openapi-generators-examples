import { Hono } from 'hono'
import { getActionEnableMFADeviceHandler, postActionEnableMFADeviceHandler } from '../routes'

export const actionEnableMfaDeviceHandler = new Hono()
  .get(
    '/#Action=EnableMFADevice',
    getActionEnableMFADeviceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=EnableMFADevice',
    postActionEnableMFADeviceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
