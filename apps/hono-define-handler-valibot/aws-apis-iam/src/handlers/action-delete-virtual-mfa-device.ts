import { Hono } from 'hono'
import {
  getActionDeleteVirtualMFADeviceHandler,
  postActionDeleteVirtualMFADeviceHandler,
} from '../routes'

export const actionDeleteVirtualMfaDeviceHandler = new Hono()
  .get(
    '/#Action=DeleteVirtualMFADevice',
    getActionDeleteVirtualMFADeviceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteVirtualMFADevice',
    postActionDeleteVirtualMFADeviceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
