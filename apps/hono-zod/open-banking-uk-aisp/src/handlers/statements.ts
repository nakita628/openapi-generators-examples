import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const statementsHandler = new Hono().get(
  '/statements',
  sValidator(
    'query',
    z.object({
      fromStatementDateTime: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2026-01-01T00:00:00'] })
        .exactOptional(),
      toStatementDateTime: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2026-12-31T23:59:59'] })
        .exactOptional(),
    }),
  ),
  sValidator(
    'header',
    z.object({
      'x-fapi-auth-date': z
        .string()
        .regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        )
        .exactOptional(),
      'x-fapi-customer-ip-address': z.string().exactOptional(),
      'x-fapi-interaction-id': z.string().exactOptional(),
      authorization: z.string(),
      'x-customer-user-agent': z.string().exactOptional(),
      'x-client-id': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
