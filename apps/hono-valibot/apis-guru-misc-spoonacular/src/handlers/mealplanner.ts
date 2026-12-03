import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const mealplannerHandler = new Hono()
  .get(
    '/mealplanner/generate',
    sValidator(
      'query',
      v.partial(
        v.object({
          timeFrame: v.pipe(v.string(), v.metadata({ examples: ['day'] })),
          targetCalories: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [2000] }),
          ),
          diet: v.pipe(v.string(), v.metadata({ examples: ['vegetarian'] })),
          exclude: v.pipe(v.string(), v.metadata({ examples: ['shellfish, olives'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/day/:date',
    sValidator(
      'param',
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        date: v.pipe(v.string(), v.metadata({ examples: ['2020-06-01'] })),
      }),
    ),
    sValidator('query', v.object({ hash: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/items',
    sValidator(
      'param',
      v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })) }),
    ),
    sValidator('query', v.object({ hash: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          date: v.number(),
          position: v.pipe(v.number(), v.integer()),
          slot: v.pipe(v.number(), v.integer()),
          type: v.pipe(v.string(), v.minCodePoints(1)),
          value: v.object({
            ingredients: v.pipe(
              v.array(v.object({ name: v.pipe(v.string(), v.minCodePoints(1)) })),
              v.minLength(0),
              v.check((input) => new Set(input).size === input.length),
            ),
          }),
        }),
        v.description(''),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/items/:id',
    sValidator(
      'param',
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [15678] }),
        ),
      }),
    ),
    sValidator('query', v.object({ hash: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/shopping-list',
    sValidator(
      'param',
      v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })) }),
    ),
    sValidator('query', v.object({ hash: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/shopping-list/items',
    sValidator(
      'param',
      v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })) }),
    ),
    sValidator('query', v.object({ hash: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          aisle: v.pipe(v.string(), v.minCodePoints(1)),
          item: v.pipe(v.string(), v.minCodePoints(1)),
          parse: v.boolean(),
        }),
        v.description(''),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/shopping-list/items/:id',
    sValidator(
      'param',
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [15678] }),
        ),
      }),
    ),
    sValidator('query', v.object({ hash: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/shopping-list/:start-date/:end-date',
    sValidator(
      'param',
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        'start-date': v.pipe(v.string(), v.metadata({ examples: ['2020-06-01'] })),
        'end-date': v.pipe(v.string(), v.metadata({ examples: ['2020-06-07'] })),
      }),
    ),
    sValidator('query', v.object({ hash: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/templates',
    sValidator(
      'param',
      v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })) }),
    ),
    sValidator('query', v.object({ hash: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/templates',
    sValidator(
      'param',
      v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })) }),
    ),
    sValidator(
      'query',
      v.object({ hash: v.pipe(v.string(), v.metadata({ examples: ['4b5v4398573406'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/templates/:id',
    sValidator(
      'param',
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [15678] }),
        ),
      }),
    ),
    sValidator('query', v.object({ hash: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/templates/:id',
    sValidator(
      'param',
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [15678] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({ hash: v.pipe(v.string(), v.metadata({ examples: ['4b5v4398573406'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/week/:start-date',
    sValidator(
      'param',
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        'start-date': v.pipe(v.string(), v.metadata({ examples: ['2020-06-01'] })),
      }),
    ),
    sValidator('query', v.object({ hash: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
