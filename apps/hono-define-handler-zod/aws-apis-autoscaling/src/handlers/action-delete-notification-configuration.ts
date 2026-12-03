import { Hono } from 'hono'
import {
  getActionDeleteNotificationConfigurationHandler,
  postActionDeleteNotificationConfigurationHandler,
} from '../routes'

export const actionDeleteNotificationConfigurationHandler = new Hono()
  .get(
    '/#Action=DeleteNotificationConfiguration',
    getActionDeleteNotificationConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteNotificationConfiguration',
    postActionDeleteNotificationConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
