import { Hono } from 'hono'
import {
  getActionListVirtualMFADevicesHandler,
  postActionListVirtualMFADevicesHandler,
} from '../routes'

export const actionListVirtualMfaDevicesHandler = new Hono()
  .get(
    '/#Action=ListVirtualMFADevices',
    getActionListVirtualMFADevicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListVirtualMFADevices',
    postActionListVirtualMFADevicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
