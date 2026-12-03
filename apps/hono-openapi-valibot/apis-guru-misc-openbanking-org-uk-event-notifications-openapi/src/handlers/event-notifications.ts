import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    v.object({
      'x-fapi-financial-id': v.string(),
      'x-fapi-interaction-id': v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
