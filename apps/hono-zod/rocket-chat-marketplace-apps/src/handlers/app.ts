import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const appHandler = new Hono().get(
  '/app/:id/logs',
  sValidator(
    'param',
    z.object({ id: z.string().meta({ examples: ['fc96e832-5472-49e4-aace-1521a7ebeaa6'] }) }),
  ),
  sValidator(
    'query',
    z.object({
      method: z
        .string()
        .meta({ examples: ['app:construct'] })
        .exactOptional(),
      logLevel: z
        .string()
        .meta({ examples: ['1'] })
        .exactOptional(),
      startDate: z
        .string()
        .meta({ examples: ['2025-05-25T06:06:45.954Z'] })
        .exactOptional(),
      endDate: z
        .string()
        .meta({ examples: ['2025-05-25T06:06:45.954Z'] })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [50] })
        .exactOptional(),
      count: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      sort: z.string().exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
  (c) => { throw new Error('Not implemented') },
)
