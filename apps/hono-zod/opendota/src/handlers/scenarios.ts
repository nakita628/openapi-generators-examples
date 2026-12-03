import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const scenariosHandler = new Hono()
  .get(
    '/scenarios/itemTimings',
    sValidator(
      'query',
      z.object({
        item: z.string().exactOptional(),
        hero_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scenarios/laneRoles',
    sValidator(
      'query',
      z.object({
        lane_role: z.string().exactOptional(),
        hero_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scenarios/misc',
    sValidator('query', z.object({ scenario: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
