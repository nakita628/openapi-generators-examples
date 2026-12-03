import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const teamAccessLogsHandler = new Hono().get(
  '/team.accessLogs',
  sValidator(
    'query',
    v.object({
      token: v.string(),
      before: v.optional(v.string()),
      count: v.optional(v.string()),
      page: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
