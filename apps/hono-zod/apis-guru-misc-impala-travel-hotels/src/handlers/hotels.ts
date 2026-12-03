import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const hotelsHandler = new Hono()
  .get(
    '/hotels',
    sValidator(
      'query',
      z.object({
        name: z.object({}).exactOptional(),
        starRating: z.object({}).exactOptional(),
        country: z.object({}).exactOptional(),
        start: z
          .string()
          .meta({ examples: ['2021-05-20'] })
          .exactOptional(),
        end: z
          .string()
          .meta({ examples: ['2021-05-22'] })
          .exactOptional(),
        latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(-90).max(90),
          )
          .meta({ examples: [58.386186] })
          .exactOptional(),
        longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(-180).max(180),
          )
          .meta({ examples: [-9.952549] })
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .meta({ examples: [25000] })
          .exactOptional(),
        hotelIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: ['8a39290a-bcd0-461e-92c6-38e71a06d2f7'] })),
          )
          .meta({
            examples: [
              ['0e25533a-2db2-4894-9db1-4c1ff92d798c,77c272b6-18e6-4036-b9c3-7fc5454e3f6a'],
            ],
          })
          .exactOptional(),
        created: z.object({}).exactOptional(),
        updated: z.object({}).exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(300),
          )
          .default(25)
          .meta({ examples: [40] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .meta({ examples: [25] })
          .exactOptional(),
        sortBy: z
          .string()
          .default('createdAt:desc')
          .meta({ examples: ['name:asc,distance_m:desc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hotels/:hotelId',
    sValidator('param', z.object({ hotelId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        start: z
          .string()
          .meta({ examples: ['2021-05-20'] })
          .exactOptional(),
        end: z
          .string()
          .meta({ examples: ['2021-05-22'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hotels/:hotelId/rate-plans',
    sValidator('param', z.object({ hotelId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        updatedAt: z.object({}).exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(300),
          )
          .default(25)
          .meta({ examples: [40] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .meta({ examples: [25] })
          .exactOptional(),
        start: z
          .string()
          .meta({ examples: ['2022-05-12'] })
          .exactOptional(),
        end: z
          .string()
          .meta({ examples: ['2022-05-12'] })
          .exactOptional(),
        roomId: z
          .uuid()
          .meta({ examples: ['6d3a255d-3b22-48a4-8076-3ae3d0ade3d7'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hotels/:hotelId/rate-plans/:ratePlanId',
    sValidator(
      'param',
      z.object({
        hotelId: z.uuid(),
        ratePlanId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        updatedAt: z.object({}).exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(300),
          )
          .default(25)
          .meta({ examples: [40] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .meta({ examples: [25] })
          .exactOptional(),
        start: z
          .string()
          .meta({ examples: ['2022-05-12'] })
          .exactOptional(),
        end: z
          .string()
          .meta({ examples: ['2022-05-12'] })
          .exactOptional(),
        roomTypeId: z
          .uuid()
          .meta({ examples: ['6d3a255d-3b22-48a4-8076-3ae3d0ade3d7'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
