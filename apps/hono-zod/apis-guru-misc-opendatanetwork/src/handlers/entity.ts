import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const entityHandler = new Hono()
  .get(
    '/entity/v1',
    sValidator(
      'query',
      z.object({
        entity_id: z.string().exactOptional(),
        entity_name: z.string().exactOptional(),
        entity_type: z.string().exactOptional(),
        app_token: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-app-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entity/v1/:relation',
    sValidator('param', z.object({ relation: z.enum(['parent', 'child', 'sibling', 'peer']) })),
    sValidator(
      'query',
      z.object({
        entity_id: z.string(),
        variable_id: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(10)
          .exactOptional(),
        app_token: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-app-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
