import { Hono } from 'hono'
import { getBundleRegistrationsHandler } from '../routes'

export const bundleRegistrationsHandler = new Hono().get(
  '/bundle_registrations',
  getBundleRegistrationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
