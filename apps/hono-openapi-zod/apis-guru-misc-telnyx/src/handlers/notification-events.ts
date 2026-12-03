import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotificationEventSchema,
  PaginationMetaSchema,
  GenericErrorResponseResponse,
} from '../components'

export const notificationEventsHandler = new Hono().get(
  '/notification_events',
  describeRoute({
    description: 'Returns a list of your notifications events.',
    operationId: 'findNotificationsEvents',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: z.array(NotificationEventSchema).exactOptional(),
                meta: PaginationMetaSchema.exactOptional(),
              }),
            ),
          },
        },
        description: 'Returns a list of notification events available.',
      },
      default: GenericErrorResponseResponse,
    },
    summary: 'List all Notifications Events',
    tags: ['Notifications'],
  }),
  validator(
    'query',
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
