import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const teamAccessLogsHandler = new Hono().get(
  '/team.accessLogs',
  sValidator(
    'query',
    z.object({
      token: z.string(),
      before: z.string().exactOptional(),
      count: z.string().exactOptional(),
      page: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
