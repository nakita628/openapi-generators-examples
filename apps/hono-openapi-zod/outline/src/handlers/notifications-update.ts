import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PolicySchema,
  NotificationSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const notificationsUpdateHandler = new Hono().post(
  '/notifications.update',
  describeRoute({
    tags: ['Notifications'],
    summary: 'Update a notification',
    description:
      'Update a single notification, for example to mark it as viewed or archived by setting the relevant timestamp.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: NotificationSchema.exactOptional(),
                policies: z.array(PolicySchema).exactOptional(),
              }),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'notificationsUpdate',
  }),
  validator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the notification.' }),
      viewedAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The date and time the notification was viewed, or `null` to mark it unviewed.',
        })
        .exactOptional(),
      archivedAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The date and time the notification was archived, or `null` to unarchive it.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
