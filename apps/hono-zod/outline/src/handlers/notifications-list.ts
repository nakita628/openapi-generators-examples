import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaginationSchema } from '../components'

export const notificationsListHandler = new Hono().post(
  '/notifications.list',
  sValidator(
    'json',
    z.intersection(
      PaginationSchema,
      z.object({
        eventType: z
          .string()
          .meta({ description: 'Filter to notifications of a specific event type.' })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'When true, only archived notifications are returned.' })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
