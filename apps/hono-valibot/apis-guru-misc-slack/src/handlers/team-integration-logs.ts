import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const teamIntegrationLogsHandler = new Hono().get(
  '/team.integrationLogs',
  sValidator(
    'query',
    v.object({
      token: v.string(),
      app_id: v.optional(v.string()),
      change_type: v.optional(v.string()),
      count: v.optional(v.string()),
      page: v.optional(v.string()),
      service_id: v.optional(v.string()),
      user: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
