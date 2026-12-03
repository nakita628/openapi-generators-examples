import { Hono } from 'hono'
import {
  getActionDeregisterInstanceEventNotificationAttributesHandler,
  postActionDeregisterInstanceEventNotificationAttributesHandler,
} from '../routes'

export const actionDeregisterInstanceEventNotificationAttributesHandler = new Hono()
  .get(
    '/#Action=DeregisterInstanceEventNotificationAttributes',
    getActionDeregisterInstanceEventNotificationAttributesHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/#Action=DeregisterInstanceEventNotificationAttributes',
    postActionDeregisterInstanceEventNotificationAttributesHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
