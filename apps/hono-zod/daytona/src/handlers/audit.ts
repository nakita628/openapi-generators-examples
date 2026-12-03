import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const auditHandler = new Hono().get(
  '/audit/organizations/:organizationId',
  sValidator('param', z.object({ organizationId: z.string() })),
  sValidator(
    'query',
    z.object({
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .default(1)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(200),
        )
        .default(100)
        .exactOptional(),
      from: z.iso.datetime({ offset: true }).exactOptional(),
      to: z.iso.datetime({ offset: true }).exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
