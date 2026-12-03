import { Hono } from 'hono'
import { getActionReleaseAddressHandler, postActionReleaseAddressHandler } from '../routes'

export const actionReleaseAddressHandler = new Hono()
  .get(
    '/#Action=ReleaseAddress',
    getActionReleaseAddressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ReleaseAddress',
    postActionReleaseAddressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
