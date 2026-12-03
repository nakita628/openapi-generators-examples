import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const eventNotificationsHandler = new Hono().post(
  '/event-notifications',
  describeRoute({
    operationId: 'CreateEventNotification',
    responses: { '202': { description: 'Accepted' } },
    summary: 'Send an event notification',
    tags: ['Event Notification'],
  }),
  validator(
    'header',
    z.object({
      'x-fapi-financial-id': z.string(),
      'x-fapi-interaction-id': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
