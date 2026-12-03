import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  data: v.array(NotificationSchema),
                  pagination: PaginationSchema,
                  policies: v.array(PolicySchema),
                }),
              ),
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
    v.intersect([
      PaginationSchema,
      v.partial(
        v.object({
          eventType: v.pipe(
            v.string(),
            v.description('Filter to notifications of a specific event type.'),
          ),
          archived: v.pipe(
            v.boolean(),
            v.description('When true, only archived notifications are returned.'),
          ),
        }),
      ),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
