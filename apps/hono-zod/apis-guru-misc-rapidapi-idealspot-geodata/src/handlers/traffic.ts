import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const trafficHandler = new Hono()
  .get(
    '/traffic/counts/:segment_id',
    sValidator(
      'param',
      z.object({
        segment_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-rapidapi-key': z.string(), 'x-rapidapi-host': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/traffic/roads/nearest/:latitude/:longitude',
    sValidator(
      'param',
      z.object({
        latitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        longitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        n: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-rapidapi-key': z.string(), 'x-rapidapi-host': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
