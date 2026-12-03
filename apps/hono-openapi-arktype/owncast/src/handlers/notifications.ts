import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ accessToken: 'string' })),
  validator(
    'json',
    type({
      'channel?': type('string').describe('Name of notification channel'),
      'destination?': type('string').describe('Target of the notification in the channel'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
