import { Hono } from 'hono'
import {
  getActionPutNotificationConfigurationHandler,
  postActionPutNotificationConfigurationHandler,
} from '../routes'

export const actionPutNotificationConfigurationHandler = new Hono()
  .get(
    '/#Action=PutNotificationConfiguration',
    getActionPutNotificationConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PutNotificationConfiguration',
    postActionPutNotificationConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
