import { Hono } from 'hono'
import { getActionListMFADevicesHandler, postActionListMFADevicesHandler } from '../routes'

export const actionListMfaDevicesHandler = new Hono()
  .get(
    '/#Action=ListMFADevices',
    getActionListMFADevicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListMFADevices',
    postActionListMFADevicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
