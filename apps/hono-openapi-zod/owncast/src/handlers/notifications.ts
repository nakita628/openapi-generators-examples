import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { _400Response, _401Response } from '../components'

export const notificationsHandler = new Hono().post(
  '/notifications/register',
  describeRoute({
    summary: 'Register for notifications',
    operationId: 'RegisterForLiveNotifications',
    tags: ['Internal'],
    responses: {
      '200': { description: 'Successfully added notification channel' },
      '400': _400Response,
      '401': _401Response,
    },
  }),
  validator('query', z.object({ accessToken: z.string() })),
  validator(
    'json',
    z.object({
      channel: z.string().meta({ description: 'Name of notification channel' }).exactOptional(),
      destination: z
        .string()
        .meta({ description: 'Target of the notification in the channel' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
