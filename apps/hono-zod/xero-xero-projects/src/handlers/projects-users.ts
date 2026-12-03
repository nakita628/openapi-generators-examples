import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const projectsUsersHandler = new Hono().get(
  '/ProjectsUsers',
  sValidator(
    'query',
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .meta({ examples: [1] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(50)
        .meta({ examples: [100] })
        .exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
  (c) => { throw new Error('Not implemented') },
)
