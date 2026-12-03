import { Hono } from 'hono'
import {
  postActionNotificationExportsHandler,
  getActionNotificationExportsIdHandler,
} from '../routes'

export const actionNotificationExportsHandler = new Hono()
  .post(
    '/action_notification_exports',
    postActionNotificationExportsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/action_notification_exports/:id',
    getActionNotificationExportsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
