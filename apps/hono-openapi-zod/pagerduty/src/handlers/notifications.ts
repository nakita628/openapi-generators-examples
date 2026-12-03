import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotificationSchema,
  PaginationSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const notificationsHandler = new Hono().get(
  '/notifications',
  describeRoute({
    tags: ['Notifications'],
    operationId: 'listNotifications',
    description:
      'List notifications for a given time range, optionally filtered by type (sms_notification, email_notification, phone_notification, or push_notification).\n\nA Notification is created when an Incident is triggered or escalated.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#notifications)\n\nScoped OAuth requires: `users:notifications.read`\n',
    summary: 'List notifications',
    responses: {
      '200': {
        description: 'A paginated array of notifications.',
        content: {
          'application/json': {
            schema: resolver(
              z.intersection(
                PaginationSchema,
                z.object({ notifications: z.array(NotificationSchema) }),
              ),
            ),
            examples: {
              response: {
                summary: 'Response Example',
                value: {
                  notifications: [
                    {
                      id: 'PWL7QXS',
                      type: 'phone_notification',
                      started_at: '2013-03-06T15:28:51-05:00',
                      address: '+15555551234',
                      user: {
                        id: 'PT23IWX',
                        type: 'user_reference',
                        summary: 'Tim Wright',
                        self: 'https://api.pagerduty.com/users/PT23IWX',
                        html_url: 'https://subdomain.pagerduty.com/users/PT23IWX',
                      },
                    },
                    {
                      id: 'PKN7NBH',
                      type: 'push_notification',
                      started_at: '2013-03-06T15:28:51-05:00',
                      user: {
                        id: 'PT23IWX',
                        type: 'user_reference',
                        summary: 'Tim Wright',
                        self: 'https://api.pagerduty.com/users/PT23IWX',
                        html_url: 'https://subdomain.pagerduty.com/users/PT23IWX',
                      },
                    },
                  ],
                  limit: 100,
                  offset: 0,
                  more: false,
                  total: null,
                },
              },
            },
          },
        },
      },
      '400': ArgumentErrorResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '429': TooManyRequestsResponse,
    },
  }),
  validator(
    'query',
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
      time_zone: z.string().exactOptional(),
      since: z.iso.datetime({ offset: true }),
      until: z.iso.datetime({ offset: true }),
      filter: z
        .enum(['sms_notification', 'email_notification', 'phone_notification', 'push_notification'])
        .exactOptional(),
      'include[]': z.literal('users').exactOptional(),
    }),
  ),
  validator(
    'header',
    z.object({
      accept: z.string().default('application/vnd.pagerduty+json;version=2'),
      'content-type': z.literal('application/json').default('application/json'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
