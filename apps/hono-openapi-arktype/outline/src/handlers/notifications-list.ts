import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaginationSchema,
  PolicySchema,
  NotificationSchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const notificationsListHandler = new Hono().post(
  '/notifications.list',
  describeRoute({
    tags: ['Notifications'],
    summary: 'List notifications',
    description:
      "List the authenticated user's notifications, most recent first, optionally filtered by event type or archived status.",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'data?': type(NotificationSchema).array(),
                'pagination?': PaginationSchema,
                'policies?': type(PolicySchema).array(),
              }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'notificationsList',
  }),
  validator(
    'json',
    type(PaginationSchema).and(
      type({
        'eventType?': type('string').describe('Filter to notifications of a specific event type.'),
        'archived?': type('boolean').describe(
          'When true, only archived notifications are returned.',
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
