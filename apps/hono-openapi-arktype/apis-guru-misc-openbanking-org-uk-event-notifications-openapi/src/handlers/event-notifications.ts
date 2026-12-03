import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
    type({ 'x-fapi-financial-id': 'string', 'x-fapi-interaction-id?': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
