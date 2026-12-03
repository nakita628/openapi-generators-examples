import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dataHandler = new Hono()
  .get(
    '/data/v1/availability/',
    sValidator('query', z.object({ entity_id: z.string(), app_token: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-app-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/v1/constraint/:variable',
    sValidator('param', z.object({ variable: z.string() })),
    sValidator(
      'query',
      z.object({
        entity_id: z.string(),
        constraint: z.string(),
        app_token: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-app-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/v1/map/new',
    sValidator(
      'query',
      z.object({
        variable: z.string(),
        entity_id: z.string(),
        constraint: z.string().exactOptional(),
        app_token: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-app-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/v1/values',
    sValidator(
      'query',
      z.object({
        variable: z.string(),
        entity_id: z.string().exactOptional(),
        forecast: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        describe: z.stringbool().exactOptional(),
        format: z.literal('google').exactOptional(),
        app_token: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-app-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
