import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const organizationsHandler = new Hono().get(
  '/organizations/:orgId/audit-logs',
  sValidator('param', z.object({ orgId: z.string() })),
  sValidator(
    'query',
    z.object({
      startTime: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2023-01-01T00:00:00Z'] })
        .exactOptional(),
      endTime: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2023-12-31T23:59:59Z'] })
        .exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
