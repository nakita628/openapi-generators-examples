import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const foodHandler = new Hono()
  .get('/food/branded/barcode.php', sValidator('query', v.object({ code: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/food/branded/name.php',
    sValidator(
      'query',
      v.object({
        name: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(1),
              v.literal(2),
              v.literal(3),
              v.literal(4),
              v.literal(5),
              v.literal(6),
              v.literal(7),
              v.literal(8),
              v.literal(9),
              v.literal(10),
            ]),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/branded/search.php',
    sValidator(
      'query',
      v.partial(
        v.object({
          allergen: v.string(),
          brand: v.string(),
          category: v.string(),
          country: v.string(),
          diet: v.picklist(['Vegan', 'Vegetarian', 'Gluten Free']),
          ingredient: v.string(),
          keyword: v.string(),
          mineral: v.string(),
          nutrient: v.string(),
          palm_oil: v.string(),
          trace: v.string(),
          vitamin: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(1),
              v.literal(2),
              v.literal(3),
              v.literal(4),
              v.literal(5),
              v.literal(6),
              v.literal(7),
              v.literal(8),
              v.literal(9),
              v.literal(10),
            ]),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/ingredient/search.php',
    sValidator(
      'query',
      v.object({
        find: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3)]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
