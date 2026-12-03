import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { UnauthorizedResponse, UnauthenticatedResponse, RateLimitedResponse } from '../components'

export const notificationsUpdateAllHandler = new Hono().post(
  '/notifications.update_all',
  describeRoute({
    tags: ['Notifications'],
    summary: 'Update all notifications',
    description:
      "Update all of the authenticated user's notifications at once, for example to mark them all as viewed or archived.",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                success: z
                  .boolean()
                  .meta({ examples: [true] })
                  .exactOptional(),
              }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'notificationsUpdateAll',
  }),
  validator(
    'json',
    z.object({
      viewedAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The date and time to mark notifications viewed, or `null` to mark them unviewed.',
        })
        .exactOptional(),
      archivedAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'The date and time to archive notifications, or `null` to unarchive them.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
