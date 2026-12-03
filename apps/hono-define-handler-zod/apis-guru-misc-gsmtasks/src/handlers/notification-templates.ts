import { Hono } from 'hono'
import {
  getNotificationTemplatesIndexHandler,
  postNotificationTemplatesIndexHandler,
  getNotificationTemplatesIdIndexHandler,
  putNotificationTemplatesIdIndexHandler,
  deleteNotificationTemplatesIdIndexHandler,
  patchNotificationTemplatesIdIndexHandler,
  postNotificationTemplatesIdRenderIndexHandler,
} from '../routes'

export const notificationTemplatesHandler = new Hono()
  .get(
    '/notification_templates/',
    getNotificationTemplatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notification_templates/',
    postNotificationTemplatesIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notification_templates/:id/',
    getNotificationTemplatesIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/notification_templates/:id/',
    putNotificationTemplatesIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notification_templates/:id/',
    deleteNotificationTemplatesIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/notification_templates/:id/',
    patchNotificationTemplatesIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notification_templates/:id/render/',
    postNotificationTemplatesIdRenderIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
