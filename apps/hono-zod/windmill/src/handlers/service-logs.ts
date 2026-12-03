import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const serviceLogsHandler = new Hono()
  .get(
    '/service_logs/list_files',
    sValidator(
      'query',
      z.object({
        before: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        with_error: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_logs/get_log_file/:path',
    sValidator('param', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
