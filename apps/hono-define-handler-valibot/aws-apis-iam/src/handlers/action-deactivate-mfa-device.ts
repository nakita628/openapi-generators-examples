import { Hono } from 'hono'
import {
  getActionDeactivateMFADeviceHandler,
  postActionDeactivateMFADeviceHandler,
} from '../routes'

export const actionDeactivateMfaDeviceHandler = new Hono()
  .get(
    '/#Action=DeactivateMFADevice',
    getActionDeactivateMFADeviceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeactivateMFADevice',
    postActionDeactivateMFADeviceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
