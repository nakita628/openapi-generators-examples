import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const foodHandler = new Hono()
  .get(
    '/food',
    sValidator('query', z.object({ uid: z.string(), apiKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/search',
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/food/search',
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        name: z.string().meta({ description: 'Food name' }).exactOptional(),
        earthlyOrigin: z
          .stringbool()
          .meta({ description: 'Whether it should be of earthly origin' })
          .exactOptional(),
        dessert: z
          .stringbool()
          .meta({ description: 'Whether it should be a dessert' })
          .exactOptional(),
        fruit: z.stringbool().meta({ description: 'Whether it should be a fruit' }).exactOptional(),
        herbOrSpice: z
          .stringbool()
          .meta({ description: 'Whether it should be an herb or a spice' })
          .exactOptional(),
        sauce: z.stringbool().meta({ description: 'Whether it should be a sauce' }).exactOptional(),
        soup: z.stringbool().meta({ description: 'Whether it should be a soup' }).exactOptional(),
        beverage: z
          .stringbool()
          .meta({ description: 'Whether it should be a beverage' })
          .exactOptional(),
        alcoholicBeverage: z
          .stringbool()
          .meta({ description: 'Whether it should be an alcoholic beverage' })
          .exactOptional(),
        juice: z.stringbool().meta({ description: 'Whether it should be a juice' }).exactOptional(),
        tea: z.stringbool().meta({ description: 'Whether it should be a tea' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
