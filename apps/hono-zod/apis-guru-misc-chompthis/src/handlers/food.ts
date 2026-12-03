import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const foodHandler = new Hono()
  .get('/food/branded/barcode.php', sValidator('query', z.object({ code: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/food/branded/name.php',
    sValidator(
      'query',
      z.object({
        name: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
              z.literal(7),
              z.literal(8),
              z.literal(9),
              z.literal(10),
            ]),
          )
          .exactOptional(),
        page: z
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
    '/food/branded/search.php',
    sValidator(
      'query',
      z.object({
        allergen: z.string().exactOptional(),
        brand: z.string().exactOptional(),
        category: z.string().exactOptional(),
        country: z.string().exactOptional(),
        diet: z.enum(['Vegan', 'Vegetarian', 'Gluten Free']).exactOptional(),
        ingredient: z.string().exactOptional(),
        keyword: z.string().exactOptional(),
        mineral: z.string().exactOptional(),
        nutrient: z.string().exactOptional(),
        palm_oil: z.string().exactOptional(),
        trace: z.string().exactOptional(),
        vitamin: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
              z.literal(7),
              z.literal(8),
              z.literal(9),
              z.literal(10),
            ]),
          )
          .exactOptional(),
        page: z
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
    '/food/ingredient/search.php',
    sValidator(
      'query',
      z.object({
        find: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
