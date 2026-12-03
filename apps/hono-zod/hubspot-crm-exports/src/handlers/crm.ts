import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PublicExportRequestSchema } from '../components'

export const crmHandler = new Hono()
  .post(
    '/crm/exports/2026-09/export/async',
    sValidator('json', PublicExportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/exports/2026-09/export/async/tasks/:taskId/status',
    sValidator(
      'param',
      z.object({
        taskId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/exports/2026-09/export/:exportId',
    sValidator(
      'param',
      z.object({
        exportId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
