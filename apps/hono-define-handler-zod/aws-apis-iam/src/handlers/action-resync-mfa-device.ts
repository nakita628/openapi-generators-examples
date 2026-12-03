import { Hono } from 'hono'
import { getActionResyncMFADeviceHandler, postActionResyncMFADeviceHandler } from '../routes'

export const actionResyncMfaDeviceHandler = new Hono()
  .get(
    '/#Action=ResyncMFADevice',
    getActionResyncMFADeviceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ResyncMFADevice',
    postActionResyncMFADeviceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
