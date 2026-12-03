import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const mealplannerHandler = new Hono()
  .get(
    '/mealplanner/generate',
    sValidator(
      'query',
      z.object({
        timeFrame: z
          .string()
          .meta({ examples: ['day'] })
          .exactOptional(),
        targetCalories: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [2000] })
          .exactOptional(),
        diet: z
          .string()
          .meta({ examples: ['vegetarian'] })
          .exactOptional(),
        exclude: z
          .string()
          .meta({ examples: ['shellfish, olives'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/day/:date',
    sValidator(
      'param',
      z.object({
        username: z.string().meta({ examples: ['dsky'] }),
        date: z.string().meta({ examples: ['2020-06-01'] }),
      }),
    ),
    sValidator('query', z.object({ hash: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/items',
    sValidator('param', z.object({ username: z.string().meta({ examples: ['dsky'] }) })),
    sValidator('query', z.object({ hash: z.string() })),
    sValidator(
      'json',
      z
        .object({
          date: z.number(),
          position: z.int(),
          slot: z.int(),
          type: z.string().min(1),
          value: z.object({
            ingredients: z
              .array(z.object({ name: z.string().min(1) }))
              .min(0)
              .refine((val) => new Set(val).size === val.length),
          }),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/items/:id',
    sValidator(
      'param',
      z.object({
        username: z.string().meta({ examples: ['dsky'] }),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [15678] }),
      }),
    ),
    sValidator('query', z.object({ hash: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/shopping-list',
    sValidator('param', z.object({ username: z.string().meta({ examples: ['dsky'] }) })),
    sValidator('query', z.object({ hash: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/shopping-list/items',
    sValidator('param', z.object({ username: z.string().meta({ examples: ['dsky'] }) })),
    sValidator('query', z.object({ hash: z.string() })),
    sValidator(
      'json',
      z
        .object({ aisle: z.string().min(1), item: z.string().min(1), parse: z.boolean() })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/shopping-list/items/:id',
    sValidator(
      'param',
      z.object({
        username: z.string().meta({ examples: ['dsky'] }),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [15678] }),
      }),
    ),
    sValidator('query', z.object({ hash: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/shopping-list/:start-date/:end-date',
    sValidator(
      'param',
      z.object({
        username: z.string().meta({ examples: ['dsky'] }),
        'start-date': z.string().meta({ examples: ['2020-06-01'] }),
        'end-date': z.string().meta({ examples: ['2020-06-07'] }),
      }),
    ),
    sValidator('query', z.object({ hash: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/templates',
    sValidator('param', z.object({ username: z.string().meta({ examples: ['dsky'] }) })),
    sValidator('query', z.object({ hash: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/templates',
    sValidator('param', z.object({ username: z.string().meta({ examples: ['dsky'] }) })),
    sValidator('query', z.object({ hash: z.string().meta({ examples: ['4b5v4398573406'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/templates/:id',
    sValidator(
      'param',
      z.object({
        username: z.string().meta({ examples: ['dsky'] }),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [15678] }),
      }),
    ),
    sValidator('query', z.object({ hash: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/templates/:id',
    sValidator(
      'param',
      z.object({
        username: z.string().meta({ examples: ['dsky'] }),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [15678] }),
      }),
    ),
    sValidator('query', z.object({ hash: z.string().meta({ examples: ['4b5v4398573406'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/week/:start-date',
    sValidator(
      'param',
      z.object({
        username: z.string().meta({ examples: ['dsky'] }),
        'start-date': z.string().meta({ examples: ['2020-06-01'] }),
      }),
    ),
    sValidator('query', z.object({ hash: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
