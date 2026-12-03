import { Hono } from 'hono'
import {
  getActionRegisterInstanceEventNotificationAttributesHandler,
  postActionRegisterInstanceEventNotificationAttributesHandler,
} from '../routes'

export const actionRegisterInstanceEventNotificationAttributesHandler = new Hono()
  .get(
    '/#Action=RegisterInstanceEventNotificationAttributes',
    getActionRegisterInstanceEventNotificationAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RegisterInstanceEventNotificationAttributes',
    postActionRegisterInstanceEventNotificationAttributesHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
