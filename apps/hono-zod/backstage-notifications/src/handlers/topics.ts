import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { NotificationSeveritySchema } from '../components'

export const topicsHandler = new Hono().get(
  '/topics',
  sValidator(
    'query',
    z.object({
      search: z.string().exactOptional(),
      read: z.enum(['true', 'false']).exactOptional(),
      saved: z.enum(['true', 'false']).exactOptional(),
      createdAfter: z.string().exactOptional(),
      minimumSeverity: NotificationSeveritySchema.exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
