import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const teamIntegrationLogsHandler = new Hono().get(
  '/team.integrationLogs',
  sValidator(
    'query',
    z.object({
      token: z.string(),
      app_id: z.string().exactOptional(),
      change_type: z.string().exactOptional(),
      count: z.string().exactOptional(),
      page: z.string().exactOptional(),
      service_id: z.string().exactOptional(),
      user: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
