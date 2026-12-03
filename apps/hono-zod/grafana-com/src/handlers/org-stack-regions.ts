import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const orgStackRegionsHandler = new Hono().get(
  '/org-stack-regions',
  sValidator(
    'query',
    z.object({
      orgId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      regionSlugOrId: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
