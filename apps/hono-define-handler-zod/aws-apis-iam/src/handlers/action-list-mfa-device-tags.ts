import { Hono } from 'hono'
import { getActionListMFADeviceTagsHandler, postActionListMFADeviceTagsHandler } from '../routes'

export const actionListMfaDeviceTagsHandler = new Hono()
  .get(
    '/#Action=ListMFADeviceTags',
    getActionListMFADeviceTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListMFADeviceTags',
    postActionListMFADeviceTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
