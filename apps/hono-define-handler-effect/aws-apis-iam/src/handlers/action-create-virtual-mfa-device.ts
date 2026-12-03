import { Hono } from 'hono'
import {
  getActionCreateVirtualMFADeviceHandler,
  postActionCreateVirtualMFADeviceHandler,
} from '../routes'

export const actionCreateVirtualMfaDeviceHandler = new Hono()
  .get(
    '/#Action=CreateVirtualMFADevice',
    getActionCreateVirtualMFADeviceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateVirtualMFADevice',
    postActionCreateVirtualMFADeviceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
