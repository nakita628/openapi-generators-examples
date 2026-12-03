import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.object({ accessToken: v.string() })),
  validator(
    'json',
    v.partial(
      v.object({
        channel: v.pipe(v.string(), v.description('Name of notification channel')),
        destination: v.pipe(v.string(), v.description('Target of the notification in the channel')),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
