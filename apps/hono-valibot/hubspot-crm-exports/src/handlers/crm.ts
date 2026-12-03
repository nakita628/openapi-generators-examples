import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        taskId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/exports/2026-09/export/:exportId',
    sValidator(
      'param',
      v.object({
        exportId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
