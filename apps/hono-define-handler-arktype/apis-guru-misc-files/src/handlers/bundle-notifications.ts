import { Hono } from 'hono'
import {
  getBundleNotificationsHandler,
  postBundleNotificationsHandler,
  getBundleNotificationsIdHandler,
  deleteBundleNotificationsIdHandler,
  patchBundleNotificationsIdHandler,
} from '../routes'

export const bundleNotificationsHandler = new Hono()
  .get(
    '/bundle_notifications',
    getBundleNotificationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bundle_notifications',
    postBundleNotificationsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bundle_notifications/:id',
    getBundleNotificationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bundle_notifications/:id',
    deleteBundleNotificationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/bundle_notifications/:id',
    patchBundleNotificationsIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
